/* Gmail 連携：公式の Gmail API を使う（閲覧・検索・送信・添付・新着通知）。
   ログインは chrome.identity の OAuth。パスワードは扱わず、トークンはバックアップに含めない。 */
(() => {
    const $ = (selector) => document.querySelector(selector);
    const CFG_KEY = "myChromeHome.gmailApi";
    const SEEN_KEY = "lhGmailSeen";          // 'myChromeHome.' で始めない＝バックアップに入らない
    const TOKEN_PREFIX = "lhGmailToken.";
    const SCOPES = "https://www.googleapis.com/auth/gmail.modify https://www.googleapis.com/auth/gmail.send";
    // 配布する人（開発者）が一度だけ Google Cloud で作ったクライアント ID をここに入れると、
    // 使う人は「Google でログイン」を押すだけになります（個人でクライアント ID を作る必要がなくなります）。
    const BUILT_IN_CLIENT_ID = "";
    const API = "https://gmail.googleapis.com/gmail/v1/users/me/";
    const FOLDERS = [
        { id: "INBOX", label: "受信トレイ", icon: "inbox", count: "unread" },
        { id: "STARRED", label: "スター付き", icon: "starOn" },
        { id: "SENT", label: "送信済み", icon: "send" },
        { id: "DRAFT", label: "下書き", icon: "draft", count: "total" },
        { id: "SPAM", label: "迷惑メール", icon: "spam", count: "total" },
        { id: "TRASH", label: "ゴミ箱", icon: "trash" },
        { id: "ALL", label: "すべてのメール", icon: "all" }
    ];
    const SYSTEM_LABELS = { INBOX: "受信トレイ", SENT: "送信済み", DRAFT: "下書き", SPAM: "迷惑メール", TRASH: "ゴミ箱", STARRED: "スター付き" };

    let cfg = { clientId: "", accounts: [], enabled: false, interval: 3 };
    try {
        const saved = JSON.parse(localStorage.getItem(CFG_KEY) || "{}");
        cfg = { ...cfg, ...saved, accounts: Array.isArray(saved.accounts) ? saved.accounts.filter((a) => typeof a === "string") : [] };
    } catch {}
    const saveCfg = () => { try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch {} };
    const readJson = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key) || "") ?? fallback; } catch { return fallback; } };

    const icon = (name, extra = "") => globalThis.lhIcon(name, extra);
    const fillIcons = (root) => { for (const el of root.querySelectorAll("[data-bx]")) if (!el.firstChild) el.append(icon(el.dataset.bx)); };
    const el = (tag, className = "", text = "") => { const node = document.createElement(tag); if (className) node.className = className; if (text) node.textContent = text; return node; };
    const emailOk = (value) => /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(value);

    /* ---------- ログイン（OAuth） ---------- */
    const redirectUri = () => { try { return chrome.identity.getRedirectURL(); } catch { return ""; } };
    const tokenKey = (email) => TOKEN_PREFIX + email.toLowerCase();
    const cachedToken = (email) => { const t = readJson(tokenKey(email), null); return t && t.exp > Date.now() ? t.value : ""; };

    const clientId = () => BUILT_IN_CLIENT_ID || cfg.clientId;
    async function authorize(email, interactive, chooser = false) {
        if (!clientId()) throw new Error("noclient");
        if (!chrome?.identity?.launchWebAuthFlow) throw new Error("noidentity");
        const params = new URLSearchParams({ client_id: clientId(), response_type: "token", redirect_uri: redirectUri(), scope: SCOPES });
        if (email) params.set("login_hint", email);
        if (!interactive) params.set("prompt", "none"); else if (chooser) params.set("prompt", "select_account");
        const finalUrl = await new Promise((resolve, reject) => {
            chrome.identity.launchWebAuthFlow({ url: `https://accounts.google.com/o/oauth2/v2/auth?${params}`, interactive }, (url) => {
                if (chrome.runtime.lastError || !url) reject(new Error("auth")); else resolve(url);
            });
        });
        const fragment = new URLSearchParams(new URL(finalUrl).hash.slice(1));
        const value = fragment.get("access_token");
        if (!value) throw new Error("auth");
        const exp = Date.now() + (Number(fragment.get("expires_in")) || 3600) * 1000 - 60000;
        if (email) { try { localStorage.setItem(tokenKey(email), JSON.stringify({ value, exp })); } catch {} }
        return value;
    }
    async function getToken(email, interactive = false) {
        return cachedToken(email) || authorize(email, false).catch((error) => { if (interactive) return authorize(email, true); throw error; });
    }

    async function api(email, path, { method = "GET", query = null, body = null, interactive = false, raw = false } = {}) {
        const url = new URL(API + path);
        if (query) for (const [key, value] of Object.entries(query)) {
            if (Array.isArray(value)) value.forEach((v) => url.searchParams.append(key, v)); else if (value !== "" && value != null) url.searchParams.set(key, value);
        }
        for (let attempt = 0; attempt < 2; attempt += 1) {
            const token = await getToken(email, interactive);
            const response = await fetch(url, { method, headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) }, body: body ? JSON.stringify(body) : undefined });
            if (response.status === 401 && attempt === 0) { try { localStorage.removeItem(tokenKey(email)); } catch {} continue; }
            if (!response.ok) { const error = new Error(`http ${response.status}`); error.status = response.status; throw error; }
            return raw ? response : (response.status === 204 ? {} : response.json());
        }
        throw new Error("auth");
    }

    /* ---------- メール文面の読み取り ---------- */
    const headerOf = (message, name) => (message.payload?.headers || []).find((h) => h.name.toLowerCase() === name.toLowerCase())?.value || "";
    const nameOf = (from) => (from.match(/^\s*"?([^"<]*?)"?\s*</)?.[1] || "").trim() || from.replace(/[<>]/g, "").trim();
    const addressOf = (from) => (from.match(/<([^>]+)>/)?.[1] || from).trim();
    function b64urlToBytes(data) {
        const text = atob(String(data).replace(/-/g, "+").replace(/_/g, "/"));
        const bytes = new Uint8Array(text.length);
        for (let i = 0; i < text.length; i += 1) bytes[i] = text.charCodeAt(i);
        return bytes;
    }
    function decodePart(part) {
        const bytes = b64urlToBytes(part.body?.data || "");
        const charset = (part.headers || []).find((h) => h.name.toLowerCase() === "content-type")?.value?.match(/charset="?([\w-]+)/i)?.[1] || "utf-8";
        try { return new TextDecoder(charset).decode(bytes); } catch { return new TextDecoder("utf-8").decode(bytes); }
    }
    function collect(payload, out = { html: "", text: "", files: [] }) {
        if (!payload) return out;
        if (payload.filename && payload.body?.attachmentId) out.files.push({ name: payload.filename, id: payload.body.attachmentId, size: payload.body.size || 0, type: payload.mimeType });
        else if (payload.mimeType === "text/html" && payload.body?.data && !out.html) out.html = decodePart(payload);
        else if (payload.mimeType === "text/plain" && payload.body?.data && !out.text) out.text = decodePart(payload);
        for (const part of payload.parts || []) collect(part, out);
        return out;
    }
    const shortDate = (ms) => {
        const d = new Date(Number(ms)); const now = new Date();
        if (d.toDateString() === now.toDateString()) return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
        return d.getFullYear() === now.getFullYear() ? `${d.getMonth() + 1}月${d.getDate()}日` : `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
    };

    /* ---------- 状態 ---------- */
    const state = { account: "", folder: "INBOX", chips: new Set(), from: "", query: "", period: "", token: "", messages: [], next: "", busy: false, current: null };
    const say = (text, bad = false) => { const node = $("#gmStatus"); node.textContent = text; node.classList.toggle("is-error", bad); };
    const authMessage = (error) => error.message === "noclient" ? "Google ログインの準備がまだです（通知 → 通知の設定 → Gmail の「ログインの準備」）。"
        : error.message === "noidentity" ? "この環境ではログインできません（拡張機能として読み込んでください）。"
        : error.message === "auth" ? "ログインが必要です。「ログイン」を押してください。"
        : error.status === 403 ? "権限がありません。Gmail API の有効化とテストユーザーの登録を確認してください。"
        : "うまくいきませんでした。もう一度試してください。";

    function buildQuery() {
        const parts = [];
        if (state.chips.has("unread")) parts.push("is:unread");
        if (state.chips.has("attach")) parts.push("has:attachment");
        if (state.chips.has("nopromo")) parts.push("-category:promotions");
        if (state.from) parts.push(`from:${state.from}`);
        if (state.period) parts.push(`newer_than:${state.period}`);
        if (state.query) parts.push(state.query);
        return parts.join(" ");
    }

    async function mapLimit(items, limit, task) {
        const results = new Array(items.length); let next = 0;
        await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => { while (next < items.length) { const i = next++; results[i] = await task(items[i]); } }));
        return results;
    }

    /* ---------- 一覧 ---------- */
    function renderFolders() {
        const nav = $("#gmFolders"); nav.replaceChildren();
        for (const folder of FOLDERS) {
            const button = el("button", `gm-folder${state.folder === folder.id ? " is-current" : ""}`); button.type = "button"; button.dataset.folder = folder.id;
            button.append(icon(folder.icon), el("span", "gm-folder-name", folder.label), el("span", "gm-folder-count"));
            button.addEventListener("click", () => { state.folder = folder.id; closeRead(); renderFolders(); loadList(true); loadCounts(); });
            nav.append(button);
        }
    }
    async function loadCounts() {
        if (!state.account) return;
        for (const folder of FOLDERS.filter((f) => f.count)) {
            try {
                const info = await api(state.account, `labels/${folder.id}`);
                const value = folder.count === "unread" ? info.messagesUnread : info.messagesTotal;
                const node = document.querySelector(`.gm-folder[data-folder="${folder.id}"] .gm-folder-count`);
                if (node) node.textContent = value ? String(value) : "";
            } catch {}
        }
    }
    function labelChip(message) {
        const id = ["INBOX", "SENT", "DRAFT", "SPAM", "TRASH"].find((l) => (message.labelIds || []).includes(l));
        return id ? el("span", "gm-row-label", SYSTEM_LABELS[id]) : null;
    }
    function renderRows(append) {
        const list = $("#gmList"); if (!append) list.replaceChildren();
        const start = append ? list.querySelectorAll(".gm-row").length : 0;
        for (const message of state.messages.slice(start)) {
            const unread = (message.labelIds || []).includes("UNREAD"), starred = (message.labelIds || []).includes("STARRED");
            const row = el("div", `gm-row${unread ? " is-unread" : ""}`); row.tabIndex = 0; row.dataset.id = message.id;
            const star = el("button", `gm-star${starred ? " is-on" : ""}`); star.type = "button"; star.setAttribute("aria-label", "スター"); star.append(icon(starred ? "starOn" : "starOff"));
            star.addEventListener("click", async (event) => {
                event.stopPropagation(); const on = !star.classList.contains("is-on");
                try { await modify(message.id, on ? { addLabelIds: ["STARRED"] } : { removeLabelIds: ["STARRED"] }); star.classList.toggle("is-on", on); star.replaceChildren(icon(on ? "starOn" : "starOff")); } catch (error) { say(authMessage(error), true); }
            });
            const from = headerOf(message, "From");
            row.append(star, el("span", "gm-row-from", nameOf(from) || "（不明）"));
            const chip = labelChip(message); if (chip) row.append(chip);
            const text = el("span", "gm-row-text"); text.append(el("strong", "", headerOf(message, "Subject") || "（件名なし）"), el("span", "gm-row-snippet", ` - ${message.snippet || ""}`));
            row.append(text, el("span", "gm-row-date", shortDate(message.internalDate)));
            const open = () => openMessage(message.id);
            row.addEventListener("click", open); row.addEventListener("keydown", (event) => { if (event.key === "Enter") open(); });
            list.append(row);
        }
        if (state.next) {
            const more = el("button", "gm-more subtle-button", "さらに読み込む"); more.type = "button";
            more.addEventListener("click", () => { more.remove(); loadList(false); }); list.append(more);
        }
        if (!state.messages.length) list.append(el("p", "gm-empty", "メールはありません。"));
    }
    async function loadList(reset) {
        if (state.busy) return;
        if (!state.account) { renderSetup(); return; }
        state.busy = true; say("読み込み中…");
        try {
            if (reset) { state.messages = []; state.next = ""; }
            const q = buildQuery();
            const query = { maxResults: 25, q, pageToken: reset ? "" : state.next };
            if (state.folder !== "ALL") query.labelIds = [state.folder];
            if (state.folder === "SPAM" || state.folder === "TRASH") query.includeSpamTrash = "true";
            const list = await api(state.account, "messages", { query });
            state.next = list.nextPageToken || "";
            const details = await mapLimit(list.messages || [], 6, (m) => api(state.account, `messages/${m.id}`, { query: { format: "metadata", metadataHeaders: ["From", "Subject", "Date"] } }));
            const had = state.messages.length; state.messages.push(...details.filter(Boolean));
            renderRows(!reset && had > 0);
            say(state.messages.length ? "" : "");
        } catch (error) { say(authMessage(error), true); if (reset) $("#gmList").replaceChildren(); showLoginButton(error); }
        state.busy = false;
    }
    function showLoginButton(error) {
        if (error.message !== "auth") return;
        const button = el("button", "gm-login subtle-button", "ログイン"); button.type = "button";
        button.addEventListener("click", async () => { try { await getToken(state.account, true); loadList(true); loadCounts(); } catch (e) { say(authMessage(e), true); } });
        $("#gmList").replaceChildren(button);
    }
    function renderSetup() {
        const box = el("div", "gm-setup");
        box.append(el("p", "", cfg.clientId ? "Gmail アドレスを追加してください。" : "最初に、Google のクライアント ID を設定します。"));
        const go = el("button", "subtle-button", "設定を開く"); go.type = "button";
        go.addEventListener("click", () => { $("#gmailDialog").close(); globalThis.openNotifications?.(); document.getElementById("notifSettingsToggle")?.click(); });
        box.append(go); $("#gmList").replaceChildren(box);
    }
    const modify = (id, body) => api(state.account, `messages/${id}/modify`, { method: "POST", body });

    /* ---------- 読む ---------- */
    function closeRead() { $("#gmRead").hidden = true; $("#gmList").hidden = false; $("#gmChips").hidden = false; state.current = null; }
    async function openMessage(id) {
        const panel = $("#gmRead"); say("読み込み中…");
        try {
            const message = await api(state.account, `messages/${id}`, { query: { format: "full" } });
            state.current = message; say("");
            const parts = collect(message.payload);
            panel.replaceChildren(); panel.hidden = false; $("#gmList").hidden = true; $("#gmChips").hidden = true;
            const bar = el("div", "gm-read-bar");
            const mk = (name, label, fn) => { const b = el("button", "gm-icon-button"); b.type = "button"; b.title = label; b.setAttribute("aria-label", label); b.append(icon(name)); b.addEventListener("click", fn); return b; };
            bar.append(
                mk("back", "戻る", () => { closeRead(); loadList(true); loadCounts(); }),
                mk("reply", "返信", () => openCompose({ reply: message })),
                mk("archive", "アーカイブ", async () => { try { await modify(id, { removeLabelIds: ["INBOX"] }); closeRead(); loadList(true); loadCounts(); } catch (e) { say(authMessage(e), true); } }),
                mk("trash", "ゴミ箱へ", async () => { try { await api(state.account, `messages/${id}/trash`, { method: "POST" }); closeRead(); loadList(true); loadCounts(); } catch (e) { say(authMessage(e), true); } }),
                mk("download", "Gmail で開く", () => window.open(`https://mail.google.com/mail/u/${encodeURIComponent(state.account)}/#all/${id}`, "_blank", "noopener"))
            );
            panel.append(bar, el("h3", "gm-read-subject", headerOf(message, "Subject") || "（件名なし）"));
            const meta = el("div", "gm-read-meta"); meta.append(el("strong", "", nameOf(headerOf(message, "From"))), el("span", "", ` <${addressOf(headerOf(message, "From"))}>`), el("span", "gm-read-date", ` ${new Date(Number(message.internalDate)).toLocaleString()}`)); panel.append(meta);
            const to = headerOf(message, "To"); if (to) panel.append(el("div", "gm-read-to", `宛先：${to}`));
            const frame = document.createElement("iframe"); frame.className = "gm-read-frame"; frame.setAttribute("sandbox", "allow-popups allow-popups-to-escape-sandbox");
            let images = false;
            const draw = () => {
                const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: ${images ? "https: http:" : ""}; style-src 'unsafe-inline'">`;
                const style = "<style>body{font:14px/1.6 -apple-system,'Hiragino Sans',sans-serif;color:#202124;background:#fff;margin:14px;word-break:break-word}img{max-width:100%;height:auto}pre{white-space:pre-wrap;font:inherit}</style><base target=\"_blank\">";
                const esc = (t) => t.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
                frame.srcdoc = `<!doctype html><meta charset="utf-8">${csp}${style}${parts.html || `<pre>${esc(parts.text || message.snippet || "")}</pre>`}`;
            };
            draw();
            if (parts.html) { const img = el("button", "subtle-button gm-images", "画像を表示"); img.type = "button"; img.addEventListener("click", () => { images = true; draw(); img.remove(); }); panel.append(img); }
            panel.append(frame);
            if (parts.files.length) {
                const files = el("ul", "gm-attachments");
                for (const file of parts.files) {
                    const li = el("li"); const link = el("button", "subtle-button"); link.type = "button"; link.append(icon("clip", "inline"), document.createTextNode(`${file.name}（${Math.max(1, Math.round(file.size / 1024))}KB）`));
                    link.addEventListener("click", async () => {
                        try {
                            const data = await api(state.account, `messages/${id}/attachments/${file.id}`);
                            const blob = new Blob([b64urlToBytes(data.data)], { type: file.type || "application/octet-stream" });
                            const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
                        } catch (e) { say(authMessage(e), true); }
                    });
                    li.append(link); files.append(li);
                }
                panel.append(files);
            }
            if ((message.labelIds || []).includes("UNREAD")) { modify(id, { removeLabelIds: ["UNREAD"] }).then(loadCounts).catch(() => {}); }
        } catch (error) { say(authMessage(error), true); }
    }

    /* ---------- 作成・送信 ---------- */
    const compose = { files: [], reply: null };
    const b64 = (bytes) => { let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(s); };
    const wrap = (text) => text.replace(/(.{76})/g, "$1\r\n");
    const encodeText = (text) => b64(new TextEncoder().encode(text));
    const encodeHeader = (text) => /^[\x20-\x7e]*$/.test(text) ? text : `=?UTF-8?B?${encodeText(text)}?=`;
    const toUrlSafe = (text) => text.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    const splitAddresses = (value) => value.match(/(?:"[^"]*"|[^,;、])+/g)?.map((s) => s.trim()).filter(Boolean) || [];
    const encodeAddress = (entry) => { const name = nameOf(entry).replace(/^"|"$/g, ""); const address = addressOf(entry); return entry.includes("<") && name ? `${encodeHeader(name)} <${address}>` : address; };

    async function buildRaw() {
        const to = splitAddresses($("#gmTo").value), cc = splitAddresses($("#gmCc").value), bcc = splitAddresses($("#gmBcc").value);
        const bad = [...to, ...cc, ...bcc].find((a) => !emailOk(addressOf(a)));
        if (bad) throw new Error(`宛先が正しくありません：${bad}`);
        const boundary = `lh_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
        const lines = [];
        if (to.length) lines.push(`To: ${to.map(encodeAddress).join(", ")}`);
        if (cc.length) lines.push(`Cc: ${cc.map(encodeAddress).join(", ")}`);
        if (bcc.length) lines.push(`Bcc: ${bcc.join(", ")}`);
        lines.push(`Subject: ${encodeHeader($("#gmSubject").value)}`, "MIME-Version: 1.0");
        if (compose.reply) {
            const id = headerOf(compose.reply, "Message-ID") || headerOf(compose.reply, "Message-Id");
            if (id) lines.push(`In-Reply-To: ${id}`, `References: ${id}`);
        }
        lines.push(`Content-Type: multipart/mixed; boundary="${boundary}"`, "", `--${boundary}`, 'Content-Type: text/plain; charset="UTF-8"', "Content-Transfer-Encoding: base64", "", wrap(encodeText($("#gmBody").value)));
        for (const file of compose.files) {
            const data = b64(new Uint8Array(await file.arrayBuffer()));
            const name = encodeHeader(file.name).replace(/"/g, "");
            lines.push(`--${boundary}`, `Content-Type: ${file.type || "application/octet-stream"}; name="${name}"`, `Content-Disposition: attachment; filename="${name}"`, "Content-Transfer-Encoding: base64", "", wrap(data));
        }
        lines.push(`--${boundary}--`, "");
        return { raw: toUrlSafe(b64(new TextEncoder().encode(lines.join("\r\n")))), recipients: to.length + cc.length + bcc.length };
    }
    const composeSay = (text, bad = false) => { const node = $("#gmComposeStatus"); node.textContent = text; node.classList.toggle("is-error", bad); };
    function renderAttachments() {
        const list = $("#gmAttachList"); list.replaceChildren();
        compose.files.forEach((file, index) => {
            const li = el("li"); li.append(icon("clip", "inline"), el("span", "", `${file.name}（${Math.max(1, Math.round(file.size / 1024))}KB）`));
            const remove = el("button", "gm-icon-button"); remove.type = "button"; remove.setAttribute("aria-label", "外す"); remove.append(icon("close"));
            remove.addEventListener("click", () => { compose.files.splice(index, 1); renderAttachments(); }); li.append(remove); list.append(li);
        });
    }
    function openCompose({ reply = null } = {}) {
        compose.files = []; compose.reply = reply; renderAttachments(); composeSay("");
        for (const id of ["#gmTo", "#gmCc", "#gmBcc", "#gmSubject", "#gmBody"]) $(id).value = "";
        $("#gmComposeTitle").textContent = reply ? "返信" : "新規メッセージ";
        if (reply) {
            const from = headerOf(reply, "Reply-To") || headerOf(reply, "From"); const subject = headerOf(reply, "Subject");
            $("#gmTo").value = from; $("#gmSubject").value = /^re:/i.test(subject) ? subject : `Re: ${subject}`;
            const quoted = (collect(reply.payload).text || reply.snippet || "").split("\n").map((l) => `> ${l}`).join("\n");
            $("#gmBody").value = `\n\n${nameOf(headerOf(reply, "From"))} さんが書きました：\n${quoted}`;
        }
        $("#gmComposePanel").hidden = false; $("#gmTo").focus();
    }
    async function submit(kind) {
        const button = kind === "send" ? $("#gmSendButton") : $("#gmDraftButton"); button.disabled = true;
        try {
            const total = compose.files.reduce((sum, f) => sum + f.size, 0);
            if (total > 20 * 1024 * 1024) throw new Error("添付の合計が 20MB を超えています");
            const { raw, recipients } = await buildRaw();
            if (kind === "send" && !recipients) throw new Error("宛先を入れてください");
            composeSay(kind === "send" ? "送信中…" : "保存中…");
            const threadId = compose.reply?.threadId;
            if (kind === "send") await api(state.account, "messages/send", { method: "POST", body: { raw, ...(threadId ? { threadId } : {}) }, interactive: true });
            else await api(state.account, "drafts", { method: "POST", body: { message: { raw, ...(threadId ? { threadId } : {}) } }, interactive: true });
            composeSay(kind === "send" ? "送信しました" : "下書きに保存しました");
            setTimeout(() => { $("#gmComposePanel").hidden = true; loadList(true); loadCounts(); }, 700);
        } catch (error) { composeSay(error.status ? authMessage(error) : (error.message.startsWith("http") ? "送信できませんでした" : error.message === "auth" ? authMessage(error) : error.message), true); }
        button.disabled = false;
    }

    /* ---------- ダイアログ ---------- */
    function renderAccountSelect() {
        const select = $("#gmAccount"); select.replaceChildren();
        for (const email of cfg.accounts) { const o = el("option", "", email); o.value = email; select.append(o); }
        if (!cfg.accounts.includes(state.account)) state.account = cfg.accounts[0] || "";
        select.value = state.account; select.hidden = cfg.accounts.length < 1;
    }
    function openGmail() {
        document.getElementById("notifDialog")?.close();
        renderAccountSelect(); renderFolders(); closeRead(); $("#gmComposePanel").hidden = true;
        const dialog = $("#gmailDialog"); if (!dialog.open) dialog.showModal();
        loadList(true); loadCounts();
    }
    globalThis.openGmail = openGmail;

    function init() {
        fillIcons($("#gmailDialog"));
        $("#gmComposeButton").addEventListener("click", () => { if (!state.account) { renderSetup(); return; } openCompose(); });
        $("#gmComposeClose").addEventListener("click", () => { $("#gmComposePanel").hidden = true; });
        $("#gmSendButton").addEventListener("click", () => submit("send"));
        $("#gmDraftButton").addEventListener("click", () => submit("draft"));
        $("#gmAttachInput").addEventListener("change", (event) => { compose.files.push(...event.target.files); event.target.value = ""; renderAttachments(); });
        $("#gmAccount").addEventListener("change", (event) => { state.account = event.target.value; closeRead(); loadList(true); loadCounts(); });
        $("#gmRefresh").addEventListener("click", () => { closeRead(); loadList(true); loadCounts(); });
        $("#gmSearchForm").addEventListener("submit", (event) => { event.preventDefault(); state.query = $("#gmSearch").value.trim(); closeRead(); loadList(true); });
        $("#gmPeriod").addEventListener("change", (event) => { state.period = event.target.value; closeRead(); loadList(true); });
        for (const chip of document.querySelectorAll("#gmChips .gm-chip[data-chip]")) {
            chip.addEventListener("click", () => {
                const key = chip.dataset.chip;
                if (key === "from") {
                    if (state.from) { state.from = ""; chip.classList.remove("is-on"); chip.textContent = "差出人"; }
                    else { const value = (window.prompt("差出人（メールアドレスや名前）") || "").trim(); if (!value) return; state.from = value; chip.classList.add("is-on"); chip.textContent = `差出人：${value}`; }
                } else { chip.classList.toggle("is-on", !state.chips.has(key)); state.chips.has(key) ? state.chips.delete(key) : state.chips.add(key); }
                closeRead(); loadList(true);
            });
        }
        $("#gmailDialog").addEventListener("close", () => { $("#gmComposePanel").hidden = true; });
        $("#gmailOpenButton")?.addEventListener("click", openGmail);
        initSettings();
    }

    /* ---------- 設定（通知ダイアログ内）と新着通知 ---------- */
    const accountStatus = {};
    function renderAccounts() {
        const list = $("#gmailAccounts"); if (!list) return; list.replaceChildren();
        for (const email of cfg.accounts) {
            const li = el("li");
            const name = el("span", "gmail-account-name", email); const stateText = el("small", "", cachedToken(email) ? "ログイン済み" : "未ログイン"); name.append(" ", stateText);
            const login = el("button", "subtle-button", "ログイン"); login.type = "button";
            login.addEventListener("click", async () => { try { await getToken(email, true); setStatus(`${email} にログインしました`); renderAccounts(); checkAll(true); } catch (e) { setStatus(authMessage(e), true); } });
            const remove = el("button", "subtle-button danger-text", "外す"); remove.type = "button";
            remove.addEventListener("click", () => { cfg.accounts = cfg.accounts.filter((a) => a !== email); try { localStorage.removeItem(tokenKey(email)); } catch {} const seen = readJson(SEEN_KEY, {}); delete seen[email]; try { localStorage.setItem(SEEN_KEY, JSON.stringify(seen)); } catch {} saveCfg(); renderAccounts(); });
            li.append(name, login, remove); list.append(li);
        }
    }
    function setStatus(text, bad = false) { const node = $("#gmailStatus"); if (node) { node.textContent = text; node.classList.toggle("is-error", bad); } }
    async function checkAll(manual) {
        if (!cfg.accounts.length) { if (manual) setStatus("Gmail アドレスを追加してください。", true); return; }
        const seenAll = readJson(SEEN_KEY, {}); const parts = [];
        for (const email of cfg.accounts) {
            try {
                if (!manual && !cachedToken(email)) await authorize(email, false);
                const list = await api(email, "messages", { query: { labelIds: ["INBOX"], q: "is:unread", maxResults: 15 }, interactive: manual });
                const ids = (list.messages || []).map((m) => m.id); const known = new Set(seenAll[email] || []); const first = !seenAll[email];
                const fresh = ids.filter((id) => !known.has(id));
                seenAll[email] = ids.concat([...known]).slice(0, 300);
                if (!first) {
                    const details = await mapLimit(fresh.slice(0, 5), 3, (id) => api(email, `messages/${id}`, { query: { format: "metadata", metadataHeaders: ["From", "Subject"] } }));
                    for (const message of details) globalThis.loveNotify?.({ title: headerOf(message, "Subject") || "（件名なし）", body: `${nameOf(headerOf(message, "From"))}（${email}）`, color: "#ea4335", source: "gmail", url: `https://mail.google.com/mail/u/${encodeURIComponent(email)}/#inbox/${message.id}` });
                    if (fresh.length > 5) globalThis.loveNotify?.({ title: `Gmail：ほかに ${fresh.length - 5} 件の新着`, body: email, color: "#ea4335", source: "gmail", url: `https://mail.google.com/mail/u/${encodeURIComponent(email)}/#inbox` });
                }
                parts.push(`${email}：未読 ${list.resultSizeEstimate ?? ids.length} 件`);
            } catch (error) { parts.push(`${email}：${error.message === "auth" ? "再ログインが必要です" : "確認できませんでした"}`); }
        }
        try { localStorage.setItem(SEEN_KEY, JSON.stringify(seenAll)); } catch {}
        setStatus(`${parts.join(" / ")}（${new Date().toLocaleTimeString()} 確認）`); renderAccounts();
    }
    let timer = 0;
    const schedule = () => { clearInterval(timer); if (cfg.enabled) timer = setInterval(() => checkAll(false), Math.max(1, cfg.interval) * 60000); };
    function initSettings() {
        const client = $("#gmailClientId"), redirect = $("#gmailRedirect"), enabled = $("#gmailEnabled"), interval = $("#gmailInterval"), body = $("#gmailBody");
        if (!enabled) return;
        client.value = cfg.clientId; if (BUILT_IN_CLIENT_ID) $(".gmail-setup")?.remove(); redirect.value = redirectUri() || "（拡張機能として読み込むと表示されます）";
        redirect?.addEventListener("focus", () => redirect.select());
        client?.addEventListener("change", () => { cfg.clientId = client.value.trim(); saveCfg(); });
        enabled.checked = cfg.enabled; interval.value = String(cfg.interval); body.hidden = !cfg.enabled;
        const showInterval = () => { $("#gmailIntervalValue").textContent = `${interval.value}分`; }; showInterval();
        enabled.addEventListener("change", () => { cfg.enabled = enabled.checked; body.hidden = !cfg.enabled; saveCfg(); schedule(); if (cfg.enabled) checkAll(true); });
        interval.addEventListener("input", () => { cfg.interval = Number(interval.value); showInterval(); saveCfg(); schedule(); });
        $("#gmailAddButton").addEventListener("click", async () => {
            const hint = $("#gmailAccountInput").value.trim().toLowerCase();
            if (hint && !emailOk(hint)) { setStatus("メールアドレスの形式が正しくありません。", true); return; }
            cfg.clientId = client.value.trim(); saveCfg();
            try {
                const value = await authorize(hint, true, !hint);
                const profile = await (await fetch(`${API}profile`, { headers: { Authorization: `Bearer ${value}` } })).json();
                const email = String(profile.emailAddress || hint).toLowerCase();
                if (!emailOk(email)) throw new Error("auth");
                try { localStorage.setItem(tokenKey(email), JSON.stringify({ value, exp: Date.now() + 3300000 })); } catch {}
                if (!cfg.accounts.includes(email)) cfg.accounts.push(email);
                saveCfg(); $("#gmailAccountInput").value = ""; renderAccounts(); renderAccountSelect();
                setStatus(`${email} にログインしました`); checkAll(true);
            } catch (error) { setStatus(authMessage(error), true); }
        });
        $("#gmailCheckButton").addEventListener("click", () => checkAll(true));
        renderAccounts(); schedule();
        if (cfg.enabled) setTimeout(() => checkAll(false), 4000);
    }

    init();
})();
