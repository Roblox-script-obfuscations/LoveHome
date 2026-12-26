const $ = (selector) => document.querySelector(selector);

const timeElement = $("#time");
const timeSecondsToggle = $("#timeSecondsToggle");
const dateElement = $("#date");
const searchForm = $("#searchForm");
const searchInput = $("#searchInput");
const dock = $("#favoritesDock");
const favoriteEditor = $("#favoriteEditor");
const favoriteForm = $("#favoriteForm");
const favoriteEmpty = $("#favoriteEmpty");
const settingsDialog = $("#spotifySettingsDialog");
const settingsFeedback = $("#settingsFeedback");
const playerMessage = $("#playerMessage");
const backgroundVideo = $("#background-video");
const backgroundImage = $("#background-image");
const backgroundPreviewVideo = $("#backgroundPreviewVideo");
const backgroundPreviewImage = $("#backgroundPreviewImage");
const backgroundPreviewEmpty = $("#backgroundPreviewEmpty");
const backgroundFileName = $("#backgroundFileName");
const backgroundBlurInput = $("#backgroundBlurInput");
const backgroundSoundInput = $("#backgroundSoundInput");
const favoriteImageInput = $("#favoriteImageInput");
const favoriteIconPreview = $("#favoriteIconPreview");
const favoriteIconFallback = $("#favoriteIconFallback");
const notchMiniImage = $("#notchMiniImage");
const notchMiniFallback = $("#notchMiniFallback");
const taskListElement = $("#taskList");
const taskInput = $("#taskInput");
const dailyNote = $("#dailyNote");

const ASSET_DATABASE = "myChromeHomeAssets";
const ASSET_STORE = "assets";
const BACKGROUND_ASSET_ID = "background-video";
const IMAGE_WIDGET_TYPE = "image";
const IMAGE_WIDGET_ASSET_PREFIX = "home-image:";
const DEFAULT_FAVORITES = [
    { id: "youtube", icon: "▶", name: "YouTube", url: "https://www.youtube.com", siteIcon: true },
    { id: "discord", icon: "☁", name: "Discord", url: "https://discord.com/app", siteIcon: true },
    { id: "spotify", icon: "♫", name: "Spotify", url: "https://open.spotify.com", siteIcon: true },
    { id: "chatgpt", icon: "✦", name: "ChatGPT", url: "https://chatgpt.com", siteIcon: true }
];
const FAVORITE_TEMPLATES = [
    { name: "Google Calendar", icon: "▦", url: "https://calendar.google.com", category: "daily" },
    { name: "Gmail", icon: "✉", url: "https://mail.google.com", category: "daily" },
    { name: "Google Drive", icon: "△", url: "https://drive.google.com", category: "daily" },
    { name: "Notion", icon: "N", url: "https://www.notion.so", category: "daily" },
    { name: "GitHub", icon: "⌘", url: "https://github.com", category: "create" },
    { name: "Canva", icon: "✿", url: "https://www.canva.com", category: "create" },
    { name: "Figma", icon: "◈", url: "https://www.figma.com", category: "create" },
    { name: "ChatGPT", icon: "✳", url: "https://chatgpt.com", category: "create" },
    { name: "Spotify", icon: "♫", url: "https://open.spotify.com", category: "watch" },
    { name: "YouTube", icon: "▶", url: "https://www.youtube.com", category: "watch" },
    { name: "Netflix", icon: "N", url: "https://www.netflix.com", category: "watch" },
    { name: "TVer", icon: "▸", url: "https://tver.jp", category: "watch" },
    { name: "X", icon: "✕", url: "https://x.com", category: "daily" },
    { name: "Instagram", icon: "◎", url: "https://www.instagram.com", category: "daily" },
    { name: "LINE", icon: "☺", url: "https://line.me", category: "daily" },
    { name: "Discord", icon: "☁", url: "https://discord.com/app", category: "daily" },
    { name: "Slack", icon: "#", url: "https://slack.com", category: "daily" },
    { name: "Outlook", icon: "✉", url: "https://outlook.live.com", category: "daily" },
    { name: "Google Maps", icon: "⌖", url: "https://maps.google.com", category: "daily" },
    { name: "Google 翻訳", icon: "文", url: "https://translate.google.com", category: "daily" },
    { name: "Yahoo! JAPAN", icon: "Y", url: "https://www.yahoo.co.jp", category: "daily" },
    { name: "Amazon", icon: "a", url: "https://www.amazon.co.jp", category: "daily" },
    { name: "楽天市場", icon: "R", url: "https://www.rakuten.co.jp", category: "daily" },
    { name: "メルカリ", icon: "M", url: "https://jp.mercari.com", category: "daily" },
    { name: "Wikipedia", icon: "W", url: "https://ja.wikipedia.org", category: "daily" },
    { name: "Google Docs", icon: "▤", url: "https://docs.google.com", category: "create" },
    { name: "Google Sheets", icon: "▦", url: "https://sheets.google.com", category: "create" },
    { name: "Google Slides", icon: "▭", url: "https://slides.google.com", category: "create" },
    { name: "Claude", icon: "✺", url: "https://claude.ai", category: "create" },
    { name: "Gemini", icon: "✧", url: "https://gemini.google.com", category: "create" },
    { name: "Perplexity", icon: "⌕", url: "https://www.perplexity.ai", category: "create" },
    { name: "Stack Overflow", icon: "≡", url: "https://stackoverflow.com", category: "create" },
    { name: "Qiita", icon: "Q", url: "https://qiita.com", category: "create" },
    { name: "Zenn", icon: "Z", url: "https://zenn.dev", category: "create" },
    { name: "Pinterest", icon: "P", url: "https://www.pinterest.com", category: "create" },
    { name: "Twitch", icon: "▣", url: "https://www.twitch.tv", category: "watch" },
    { name: "ニコニコ動画", icon: "◔", url: "https://www.nicovideo.jp", category: "watch" },
    { name: "Amazon Prime Video", icon: "▷", url: "https://www.primevideo.com", category: "watch" },
    { name: "Disney+", icon: "D", url: "https://www.disneyplus.com", category: "watch" },
    { name: "U-NEXT", icon: "U", url: "https://video.unext.jp", category: "watch" },
    { name: "Apple Music", icon: "♪", url: "https://music.apple.com", category: "watch" },
    { name: "YouTube Music", icon: "♫", url: "https://music.youtube.com", category: "watch" },
    { name: "SoundCloud", icon: "☁", url: "https://soundcloud.com", category: "watch" },
];
FAVORITE_TEMPLATES.push(
    { name: "Microsoft Copilot", icon: "✦", url: "https://copilot.microsoft.com", category: "create" },
    { name: "Grok", icon: "✕", url: "https://grok.com", category: "create" },
    { name: "DeepSeek", icon: "◈", url: "https://chat.deepseek.com", category: "create" },
    { name: "Le Chat (Mistral)", icon: "M", url: "https://chat.mistral.ai", category: "create" },
    { name: "NotebookLM", icon: "▤", url: "https://notebooklm.google.com", category: "create" },
    { name: "Google AI Studio", icon: "◇", url: "https://aistudio.google.com", category: "create" },
    { name: "Hugging Face", icon: "☺", url: "https://huggingface.co", category: "create" },
    { name: "Poe", icon: "P", url: "https://poe.com", category: "create" },
    { name: "Character.AI", icon: "C", url: "https://character.ai", category: "create" },
    { name: "Midjourney", icon: "◭", url: "https://www.midjourney.com", category: "create" },
    { name: "Leonardo.Ai", icon: "L", url: "https://leonardo.ai", category: "create" },
    { name: "Ideogram", icon: "I", url: "https://ideogram.ai", category: "create" },
    { name: "Adobe Firefly", icon: "F", url: "https://firefly.adobe.com", category: "create" },
    { name: "Runway", icon: "R", url: "https://runwayml.com", category: "create" },
    { name: "Suno", icon: "♪", url: "https://suno.com", category: "create" },
    { name: "ElevenLabs", icon: "11", url: "https://elevenlabs.io", category: "create" },
    { name: "Kimi", icon: "K", url: "https://www.kimi.com", category: "create" },
    { name: "Qwen", icon: "Q", url: "https://chat.qwen.ai", category: "create" },
    { name: "OpenRouter", icon: "⇄", url: "https://openrouter.ai", category: "create" },
    { name: "Cursor", icon: "▷", url: "https://cursor.com", category: "create" },
    { name: "v0", icon: "v", url: "https://v0.dev", category: "create" },
    { name: "Genspark", icon: "G", url: "https://www.genspark.ai", category: "create" },
    { name: "Felo", icon: "F", url: "https://felo.ai", category: "create" },
    { name: "Sora", icon: "◎", url: "https://sora.com", category: "create" },
    { name: "Reddit", icon: "r", url: "https://www.reddit.com", category: "watch" },
    { name: "TikTok", icon: "♪", url: "https://www.tiktok.com", category: "watch" },
    { name: "ABEMA", icon: "A", url: "https://abema.tv", category: "watch" },
    { name: "Hulu", icon: "h", url: "https://www.hulu.jp", category: "watch" },
    { name: "dアニメストア", icon: "d", url: "https://animestore.docomo.ne.jp", category: "watch" },
    { name: "Crunchyroll", icon: "C", url: "https://www.crunchyroll.com", category: "watch" },
    { name: "Steam", icon: "S", url: "https://store.steampowered.com", category: "watch" },
    { name: "Epic Games", icon: "E", url: "https://store.epicgames.com", category: "watch" },
    { name: "pixiv", icon: "p", url: "https://www.pixiv.net", category: "watch" },
    { name: "Kick", icon: "K", url: "https://kick.com", category: "watch" },
    { name: "bilibili", icon: "B", url: "https://www.bilibili.com", category: "watch" },
    { name: "Google 管理コンソール", icon: "⚙", url: "https://admin.google.com", category: "create" },
    { name: "Microsoft 365 管理センター", icon: "⚙", url: "https://admin.microsoft.com", category: "create" },
    { name: "AWS コンソール", icon: "A", url: "https://console.aws.amazon.com", category: "create" },
    { name: "Google Cloud", icon: "☁", url: "https://console.cloud.google.com", category: "create" },
    { name: "Azure Portal", icon: "△", url: "https://portal.azure.com", category: "create" },
    { name: "Cloudflare", icon: "☁", url: "https://dash.cloudflare.com", category: "create" },
    { name: "Vercel", icon: "▲", url: "https://vercel.com/dashboard", category: "create" },
    { name: "Netlify", icon: "N", url: "https://app.netlify.com", category: "create" },
    { name: "Firebase", icon: "F", url: "https://console.firebase.google.com", category: "create" },
    { name: "GitLab", icon: "G", url: "https://gitlab.com", category: "create" },
    { name: "Docker Hub", icon: "D", url: "https://hub.docker.com", category: "create" },
    { name: "Google Analytics", icon: "▥", url: "https://analytics.google.com", category: "create" },
    { name: "Search Console", icon: "⌕", url: "https://search.google.com/search-console", category: "create" },
    { name: "Sentry", icon: "S", url: "https://sentry.io", category: "create" },
    { name: "Datadog", icon: "D", url: "https://app.datadoghq.com", category: "create" },
    { name: "Jira", icon: "J", url: "https://www.atlassian.com/software/jira", category: "create" },
    { name: "Supabase", icon: "S", url: "https://supabase.com/dashboard", category: "create" },
    { name: "Chrome ウェブストア", icon: "◉", url: "https://chromewebstore.google.com", category: "create" }
);
const TEMPLATE_TAGS = {
    ai: ["ChatGPT", "Claude", "Gemini", "Perplexity", "Microsoft Copilot", "Grok", "DeepSeek", "Le Chat (Mistral)", "NotebookLM",
        "Google AI Studio", "Hugging Face", "Poe", "Character.AI", "Midjourney", "Leonardo.Ai", "Ideogram", "Adobe Firefly", "Runway",
        "Suno", "ElevenLabs", "Kimi", "Qwen", "OpenRouter", "Cursor", "v0", "Genspark", "Felo", "Sora", "Canva"],
    ent: ["Spotify", "YouTube", "Netflix", "TVer", "Twitch", "ニコニコ動画", "Amazon Prime Video", "Disney+", "U-NEXT", "Apple Music",
        "YouTube Music", "SoundCloud", "Reddit", "TikTok", "ABEMA", "Hulu", "dアニメストア", "Crunchyroll", "Steam", "Epic Games",
        "pixiv", "Kick", "bilibili", "Instagram", "X", "Pinterest", "Discord", "LINE", "Suno"],
    admin: ["Google 管理コンソール", "Microsoft 365 管理センター", "AWS コンソール", "Google Cloud", "Azure Portal", "Cloudflare", "Vercel",
        "Netlify", "Firebase", "GitHub", "GitLab", "Docker Hub", "Google Analytics", "Search Console", "Sentry", "Datadog", "Jira",
        "Supabase", "Chrome ウェブストア", "Google Drive", "Notion", "Slack", "OpenRouter", "Google AI Studio", "Hugging Face"]
};
for (const template of FAVORITE_TEMPLATES) {
    template.tags = [template.category];
    for (const [tag, names] of Object.entries(TEMPLATE_TAGS)) {
        if (names.includes(template.name)) template.tags.push(tag);
    }
}
const FAVORITES_KEY = "myChromeHome.favorites";
const DISPLAY_NAME_KEY = "myChromeHome.displayName";
const PERSONAL_MOTTO_KEY = "myChromeHome.personalMotto";
const PERSONAL_THEME_KEY = "myChromeHome.personalTheme";
const CARD_STYLE_KEY = "myChromeHome.cardStyle";
const DAILY_PLANNER_KEY = "myChromeHome.dailyPlanner";
const HOME_WIDGETS_KEY = "myChromeHome.homeWidgets";
const GEMINI_API_KEY_STORAGE = "myChromeHome.geminiApiKey";
const OPENROUTER_API_KEY_STORAGE = "myChromeHome.openRouterApiKey";
const AI_PROVIDER_STORAGE = "myChromeHome.aiProvider";
const DAILY_PROMPT_STORAGE = "myChromeHome.geminiDailyPrompt";
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";
const AI_PROVIDERS = {
    gemini: {
        name: "Gemini",
        keyStorage: GEMINI_API_KEY_STORAGE
    },
    openrouter: {
        name: "OpenRouter",
        keyStorage: OPENROUTER_API_KEY_STORAGE
    }
};
let favorites = loadFavorites();
let homeWidgets = loadHomeWidgets();
/* ================= ゴミ箱（お気に入り・ホームカード） ================= */
const TRASH_KEY = "myChromeHome.trash";
const TRASH_DAYS = 30;
let trashItems = loadTrash();

function loadTrash() {
    try {
        const parsed = JSON.parse(localStorage.getItem(TRASH_KEY) || "[]");
        const limit = Date.now() - TRASH_DAYS * 86400000;
        return Array.isArray(parsed)
            ? parsed.filter((item) => item && typeof item.tid === "string" && item.payload && (item.kind === "favorite" || item.kind === "widget") && Number(item.at) > limit)
            : [];
    } catch {
        return [];
    }
}

function saveTrash() {
    try {
        localStorage.setItem(TRASH_KEY, JSON.stringify(trashItems));
    } catch (error) {
        console.error("ゴミ箱を保存できませんでした。", error);
    }
    updateTrashIcon();
}

function trashId() {
    return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const WIDGET_TYPE_NAMES = {
    custom: "カスタム", weather: "天気", calendar: "カレンダー", memo: "メモ", timer: "集中タイマー", links: "お気に入り",
    textGenerator: "ひとことメーカー", action: "アクション", mood: "気分チェックイン", image: "画像"
};

function trashLabel(item) {
    if (item.kind === "page") return `ページ「${item.payload.title}」`;
    return item.kind === "favorite"
        ? item.payload.name || "お気に入り"
        : `${WIDGET_TYPE_NAMES[item.payload.type] || "カード"}カード`;
}

function updateTrashIcon() {
    const image = document.querySelector("#trashButton .trash-image");
    const button = document.querySelector("#trashButton");
    if (!image || !button) return;
    image.src = trashItems.length ? "assets/trash-full.png" : "assets/trash-empty.png";
    button.classList.toggle("has-trash", trashItems.length > 0);
    button.title = trashItems.length ? `ゴミ箱（${trashItems.length}件）` : "ゴミ箱（空）";
    button.setAttribute("aria-label", button.title);
}

function bumpTrash() {
    const button = document.querySelector("#trashButton");
    if (!button) return;
    button.classList.remove("trash-bump");
    void button.offsetWidth;
    button.classList.add("trash-bump");
}

function trashFavorite(id) {
    const index = favorites.findIndex((entry) => entry.id === id);
    if (index < 0) return;
    const favorite = favorites[index];
    const previous = favorites;
    favorites = favorites.filter((entry) => entry.id !== id);
    if (!saveFavorites()) {
        favorites = previous;
        return;
    }
    trashItems.push({ tid: trashId(), kind: "favorite", at: Date.now(), index, payload: favorite });
    saveTrash();
    renderFavorites();
    renderHomeWidgets();
    bumpTrash();
}

function trashWidget(id) {
    const widget = homeWidgets.find((entry) => entry.id === id);
    if (!widget) return;
    const previous = homeWidgets;
    homeWidgets = homeWidgets.filter((entry) => entry.id !== id);
    if (!saveHomeWidgets()) {
        homeWidgets = previous;
        return;
    }
    trashItems.push({ tid: trashId(), kind: "widget", at: Date.now(), payload: widget });
    saveTrash();
    renderHomeWidgets();
    bumpTrash();
}

function restoreTrashItem(tid) {
    const item = trashItems.find((entry) => entry.tid === tid);
    if (!item) return "";
    if (item.kind === "favorite") {
        if (favorites.some((entry) => entry.id === item.payload.id)) item.payload.id = trashId();
        const previous = favorites;
        favorites = [...favorites];
        favorites.splice(Math.min(Math.max(0, Number(item.index) || 0), favorites.length), 0, item.payload);
        if (!saveFavorites()) {
            favorites = previous;
            return "保存できませんでした";
        }
    } else if (item.kind === "page") {
        if (pageCount >= MAX_PAGES) return `ページは最大${MAX_PAGES}つまでのため復元できません`;
        const newIndex = pageCount;
        const previous = homeWidgets;
        homeWidgets = [...homeWidgets, ...item.payload.widgets.map((w) => ({ ...w, page: newIndex }))];
        if (!saveHomeWidgets()) {
            homeWidgets = previous;
            return "保存できませんでした";
        }
        pageTitles[newIndex] = item.payload.title;
        pageCount += 1;
        savePages();
        renderPageDots();
    } else {
        const type = item.payload.type;
        if (["weather", "calendar", "memo", "timer", "links", "action", "mood"].includes(type) && homeWidgets.some((entry) => entry.type === type && (entry.page || 0) === (item.payload.page || 0))) {
            return `${WIDGET_TYPE_NAMES[type]}カードはすでにホームにあるため復元できません`;
        }
        if ((item.payload.page || 0) >= pageCount) item.payload.page = currentPage;
        const previous = homeWidgets;
        homeWidgets = [...homeWidgets, item.payload];
        if (!saveHomeWidgets()) {
            homeWidgets = previous;
            return "保存できませんでした";
        }
    }
    trashItems = trashItems.filter((entry) => entry.tid !== tid);
    saveTrash();
    renderFavorites();
    renderHomeWidgets();
    return "";
}

async function purgeTrashItem(item) {
    try {
        if (item.kind === "page") {
            for (const w of item.payload.widgets) await purgeTrashItem({ kind: "widget", payload: w });
        } else if (item.kind === "favorite") {
            await deleteAsset(`favorite:${item.payload.id}`);
        } else {
            if (item.payload.type === IMAGE_WIDGET_TYPE) await deleteAsset(`${IMAGE_WIDGET_ASSET_PREFIX}${item.payload.id}`);
            const prefix = `myChromeHome.widget.${item.payload.id}.`;
            for (const key of Object.keys(localStorage)) if (key.startsWith(prefix)) localStorage.removeItem(key);
        }
    } catch (error) {
        console.error("ゴミ箱の中身の後片付けに失敗しました。", error);
    }
}

function renderTrashList() {
    const list = $("#trashList");
    list.replaceChildren();
    $("#trashRestoreAllButton").disabled = !trashItems.length;
    $("#trashEmptyButton").disabled = !trashItems.length;
    if (!trashItems.length) {
        const empty = document.createElement("li");
        empty.className = "trash-empty";
        empty.textContent = "ゴミ箱は空です。お気に入りやカードをドラッグして、右下のゴミ箱に入れられます。";
        list.append(empty);
        return;
    }
    for (const item of [...trashItems].reverse()) {
        const row = document.createElement("li");
        row.className = "trash-row";
        const icon = document.createElement("span");
        icon.className = "trash-row-icon";
        icon.textContent = item.kind === "favorite" ? (item.payload.icon || "✦") : item.kind === "page" ? "▤" : "▣";
        const text = document.createElement("span");
        text.className = "trash-row-text";
        const name = document.createElement("strong");
        name.textContent = trashLabel(item);
        const meta = document.createElement("small");
        const daysLeft = Math.max(1, Math.ceil((item.at + TRASH_DAYS * 86400000 - Date.now()) / 86400000));
        meta.textContent = `${item.kind === "favorite" ? "お気に入り" : item.kind === "page" ? `ページ（カード${item.payload.widgets.length}枚）` : "ホームカード"} · ${new Date(item.at).toLocaleString(uiLocale(), { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })} · 残り${daysLeft}日`;
        text.append(name, meta);
        const restore = document.createElement("button");
        restore.type = "button";
        restore.className = "subtle-button";
        restore.textContent = "復元";
        restore.addEventListener("click", () => {
            const problem = restoreTrashItem(item.tid);
            $("#trashFeedback").textContent = problem || `「${trashLabel(item)}」を復元しました。`;
            $("#trashFeedback").classList.toggle("is-error", Boolean(problem));
            renderTrashList();
        });
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "subtle-button danger-text";
        remove.textContent = "完全に削除";
        remove.addEventListener("click", async () => {
            trashItems = trashItems.filter((entry) => entry.tid !== item.tid);
            saveTrash();
            await purgeTrashItem(item);
            renderTrashList();
        });
        row.append(icon, text, restore, remove);
        list.append(row);
    }
}

function openTrash() {
    $("#trashFeedback").textContent = "";
    renderTrashList();
    $("#trashDialog").showModal();
}

$("#trashRestoreAllButton").addEventListener("click", () => {
    let failed = 0;
    for (const item of [...trashItems]) if (restoreTrashItem(item.tid)) failed += 1;
    $("#trashFeedback").textContent = failed ? `${failed}件は復元できませんでした。` : "すべて復元しました。";
    $("#trashFeedback").classList.toggle("is-error", failed > 0);
    renderTrashList();
});

$("#trashEmptyButton").addEventListener("click", async () => {
    if (!confirm("ゴミ箱を空にします。元に戻せません。よろしいですか？")) return;
    const items = trashItems;
    trashItems = [];
    saveTrash();
    for (const item of items) await purgeTrashItem(item);
    renderTrashList();
});

/* ドロップ先の判定（ポインター座標がゴミ箱の上か） */
function isOverTrash(x, y) {
    const button = document.querySelector("#trashButton");
    if (!button) return false;
    const rect = button.getBoundingClientRect();
    const pad = 14;
    return x >= rect.left - pad && x <= rect.right + pad && y >= rect.top - pad && y <= rect.bottom + pad;
}

function setTrashHot(hot) {
    document.querySelector("#trashButton")?.classList.toggle("is-hot", hot);
}

function appendTrashToDock() {
    const divider = document.createElement("span");
    divider.className = "dock-divider";
    divider.setAttribute("aria-hidden", "true");
    const button = document.createElement("button");
    button.type = "button";
    button.id = "trashButton";
    button.className = "trash-button";
    const image = document.createElement("img");
    image.className = "trash-image";
    image.alt = "";
    image.draggable = false;
    button.append(image);
    button.addEventListener("click", openTrash);
    button.addEventListener("dragover", (event) => {
        if (!draggedFavoriteId) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        button.classList.add("is-hot");
    });
    button.addEventListener("dragleave", () => button.classList.remove("is-hot"));
    button.addEventListener("drop", (event) => {
        if (!draggedFavoriteId) return;
        event.preventDefault();
        const id = draggedFavoriteId;
        draggedFavoriteId = null;
        button.classList.remove("is-hot");
        trashFavorite(id);
    });
    dock.append(divider, button);
    updateTrashIcon();
}

/* ================= 通知（ポップアップ＋通知センター） ================= */
const NOTIF_KEY = "myChromeHome.notifications";
const NOTIF_SETTINGS_KEY = "myChromeHome.notifySettings";
const DEFAULT_NOTIF_SETTINGS = { toast: true, sound: true, calendar: true, quiet: false, duration: 8, keep: 100, retainDays: 0 };
let notifSettings = loadNotifSettings();
let notifications = loadNotifications();
let notifFilter = "all";
let notifAudio = null;

function loadNotifSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem(NOTIF_SETTINGS_KEY) || "{}");
        const d = DEFAULT_NOTIF_SETTINGS;
        return {
            toast: saved.toast !== false,
            sound: saved.sound !== false,
            calendar: saved.calendar !== false,
            quiet: saved.quiet === true,
            duration: clampNumber(saved.duration, 3, 30, d.duration),
            keep: clampNumber(saved.keep, 20, 300, d.keep),
            retainDays: clampNumber(saved.retainDays, 0, 30, 0)
        };
    } catch {
        return { ...DEFAULT_NOTIF_SETTINGS };
    }
}

function saveNotifSettings(patch) {
    notifSettings = { ...notifSettings, ...patch };
    try {
        localStorage.setItem(NOTIF_SETTINGS_KEY, JSON.stringify(notifSettings));
    } catch (error) {
        console.error("通知の設定を保存できませんでした。", error);
    }
    trimNotifications();
    renderNotifications();
}

function loadNotifications() {
    try {
        const parsed = JSON.parse(localStorage.getItem(NOTIF_KEY) || "[]");
        return Array.isArray(parsed) ? parsed.filter((item) => item && typeof item.id === "string" && typeof item.title === "string") : [];
    } catch {
        return [];
    }
}

function saveNotifications() {
    try {
        localStorage.setItem(NOTIF_KEY, JSON.stringify(notifications));
    } catch (error) {
        console.error("通知の履歴を保存できませんでした。", error);
    }
}

function pruneOldNotifications() {
    const days = notifSettings.retainDays;
    if (!days) return false;
    const limit = Date.now() - days * 86400000;
    const before = notifications.length;
    notifications = notifications.filter((item) => (item.at || 0) >= limit);
    return notifications.length !== before;
}

function trimNotifications() {
    pruneOldNotifications();
    if (notifications.length > notifSettings.keep) notifications = notifications.slice(-notifSettings.keep);
    saveNotifications();
}

function playNotifySound() {
    try {
        notifAudio = notifAudio || new (window.AudioContext || window.webkitAudioContext)();
        const ctx = notifAudio;
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        const start = ctx.currentTime + 0.01;
        [[880, 0], [1318.5, 0.11]].forEach(([freq, delay]) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.0001, start + delay);
            gain.gain.exponentialRampToValueAtTime(0.16, start + delay + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + delay + 0.28);
            osc.connect(gain).connect(ctx.destination);
            osc.start(start + delay);
            osc.stop(start + delay + 0.3);
        });
    } catch {
        /* 自動再生が許可されていない場合は無音 */
    }
}

function showToast(item) {
    let stack = document.querySelector(".notif-toast-stack");
    if (!stack) {
        stack = document.createElement("div");
        stack.className = "notif-toast-stack";
        stack.setAttribute("role", "status");
        stack.setAttribute("aria-live", "polite");
        document.body.append(stack);
    }
    const toast = document.createElement("div");
    toast.className = "notif-toast";
    toast.style.setProperty("--ev-color", item.color || "#8ccaff");
    const bell = document.createElement("span");
    bell.className = "notif-toast-bell";
    bell.append(lhIcon("bell"));
    const body = document.createElement("div");
    body.className = "notif-toast-body";
    const title = document.createElement("strong");
    title.textContent = item.title;
    const text = document.createElement("span");
    text.textContent = item.body || "";
    body.append(title, text);
    const close = document.createElement("button");
    close.type = "button";
    close.className = "notif-toast-close";
    close.textContent = "×";
    close.setAttribute("aria-label", "閉じる");
    toast.append(bell, body, close);
    stack.prepend(toast);
    let closed = false;
    const leave = () => {
        if (closed) return;
        closed = true;
        toast.classList.add("is-leaving");
        setTimeout(() => toast.remove(), 520);
    };
    close.addEventListener("click", (event) => {
        event.stopPropagation();
        leave();
    });
    toast.addEventListener("click", () => {
        leave();
        openNotifications();
    });
    setTimeout(leave, notifSettings.duration * 1000);
}

function loveNotify({ title, body = "", color = "", source = "app", url = "" }) {
    if (source === "calendar" && !notifSettings.calendar) return;
    const item = { id: trashId(), title: String(title || "通知").slice(0, 120), body: String(body).slice(0, 240), color, source, url: /^https:\/\//.test(url) ? url : "", at: Date.now(), read: false };
    notifications.push(item);
    trimNotifications();
    renderNotifications();
    if (!notifSettings.quiet) {
        if (notifSettings.toast) showToast(item);
        if (notifSettings.sound) playNotifySound();
    }
}
globalThis.loveNotify = loveNotify;

function relativeTime(at) {
    const minutes = Math.round((Date.now() - at) / 60000);
    if (minutes < 1) return "たった今";
    if (minutes < 60) return `${minutes}分前`;
    if (minutes < 1440) return `${Math.floor(minutes / 60)}時間前`;
    return new Date(at).toLocaleDateString(uiLocale(), { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

function renderNotifications() {
    const unread = notifications.filter((item) => !item.read).length;
    const badge = $("#notifBadge");
    badge.hidden = unread === 0;
    badge.textContent = unread > 99 ? "99+" : String(unread);
    $("#notifButton").classList.toggle("has-unread", unread > 0);
    $("#notifUnreadCount").textContent = String(unread);
    const list = $("#notifList");
    list.replaceChildren();
    const shown = notifications.filter((item) => notifFilter === "all" || !item.read).reverse();
    if (!shown.length) {
        const empty = document.createElement("li");
        empty.className = "trash-empty";
        empty.textContent = notifFilter === "unread" ? "未読の通知はありません。" : "通知はまだありません。カレンダーの予定に「通知」を設定すると、ここに届きます。";
        list.append(empty);
    }
    for (const item of shown) {
        const row = document.createElement("li");
        row.className = `notif-row${item.read ? "" : " is-unread"}`;
        row.style.setProperty("--ev-color", item.color || "#8ccaff");
        const dot = document.createElement("span");
        dot.className = "notif-dot";
        const text = document.createElement("span");
        text.className = "notif-row-text";
        const title = document.createElement("strong");
        title.textContent = item.title;
        const meta = document.createElement("small");
        meta.textContent = [item.body, relativeTime(item.at)].filter(Boolean).join(" · ");
        text.append(title, meta);
        if (item.url) {
            text.classList.add("is-link");
            text.addEventListener("click", () => { window.open(item.url, "_blank", "noopener"); if (!item.read) { item.read = true; saveNotifications(); renderNotifications(); } });
        }
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "subtle-button";
        toggle.textContent = item.read ? "未読に" : "既読に";
        toggle.addEventListener("click", () => {
            item.read = !item.read;
            saveNotifications();
            renderNotifications();
        });
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "subtle-button danger-text";
        remove.textContent = "削除";
        remove.addEventListener("click", () => {
            notifications = notifications.filter((entry) => entry.id !== item.id);
            saveNotifications();
            renderNotifications();
        });
        row.append(dot, text, toggle, remove);
        list.append(row);
    }
    $("#notifReadAllButton").disabled = unread === 0;
    $("#notifClearReadButton").disabled = !notifications.some((item) => item.read);
    $("#notifClearAllButton").disabled = notifications.length === 0;
}

function syncNotifControls() {
    $("#notifToastInput").checked = notifSettings.toast;
    $("#notifSoundInput").checked = notifSettings.sound;
    $("#notifCalendarInput").checked = notifSettings.calendar;
    $("#notifQuietInput").checked = notifSettings.quiet;
    $("#notifDurationInput").value = notifSettings.duration;
    $("#notifDurationValue").textContent = `${notifSettings.duration}秒`;
    $("#notifKeepInput").value = notifSettings.keep;
    $("#notifKeepValue").textContent = `${notifSettings.keep}件`;
}

function openNotifications() {
    syncNotifControls();
    renderNotifications();
    if (!$("#notifDialog").open) $("#notifDialog").showModal();
}

$("#notifButton").addEventListener("click", openNotifications);
$("#notifTabs").addEventListener("click", (event) => {
    const tab = event.target.closest("[data-notif-filter]");
    if (!tab) return;
    notifFilter = tab.dataset.notifFilter;
    $("#notifTabs").querySelectorAll("[data-notif-filter]").forEach((button) => button.setAttribute("aria-selected", String(button === tab)));
    renderNotifications();
});
$("#notifReadAllButton").addEventListener("click", () => {
    notifications.forEach((item) => { item.read = true; });
    saveNotifications();
    renderNotifications();
});
$("#notifClearReadButton").addEventListener("click", () => {
    notifications = notifications.filter((item) => !item.read);
    saveNotifications();
    renderNotifications();
});
$("#notifClearAllButton").addEventListener("click", () => {
    if (!confirm("通知をすべて削除します。よろしいですか？")) return;
    notifications = [];
    saveNotifications();
    renderNotifications();
});
for (const [selector, key] of [["#notifToastInput", "toast"], ["#notifSoundInput", "sound"], ["#notifCalendarInput", "calendar"], ["#notifQuietInput", "quiet"]]) {
    $(selector).addEventListener("change", (event) => saveNotifSettings({ [key]: event.target.checked }));
}
$("#notifDurationInput").addEventListener("input", (event) => {
    $("#notifDurationValue").textContent = `${event.target.value}秒`;
    saveNotifSettings({ duration: Number(event.target.value) });
});
$("#notifKeepInput").addEventListener("input", (event) => {
    $("#notifKeepValue").textContent = `${event.target.value}件`;
    saveNotifSettings({ keep: Number(event.target.value) });
});
$("#notifTestButton").addEventListener("click", () => {
    loveNotify({ title: "テスト通知", body: "ここに予定の通知が届きます", color: "#b8a9ff", source: "test" });
});
renderNotifications();

let editingFavorites = false;
let databasePromise;
let widgetImageUrls = new Map();
let widgetCardResizeObserver = null;
let pendingWidgetImage = null;
let pendingWidgetImageUrl = null;
let favoriteRenderVersion = 0;
let favoriteImageUrls = [];
let pendingFavoriteImage = null;
let pendingFavoriteImageUrl = null;
let backgroundMediaUrl = null;
let backgroundSoundEnabled = false;
const BACKGROUND_BLUR_KEY = "myChromeHome.backgroundBlur";
const BACKGROUND_SOUND_KEY = "myChromeHome.backgroundSound";
const CARD_OPACITY_KEY = "myChromeHome.cardOpacity";
const GHOST_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.49 2 2 5.81 2 10.5c0 2.28 1.09 4.47 3 6.06V20c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.44c1.91-1.6 3-3.78 3-6.06C22 5.81 17.51 2 12 2m5.4 13.28c-.25.19-.4.49-.4.8V19h-2v-3h-2v3h-2v-3H9v3H7v-2.92a1 1 0 0 0-.4-.8C4.95 14.05 4 12.3 4 10.5 4 6.92 7.59 4 12 4s8 2.92 8 6.5c0 1.8-.95 3.54-2.6 4.78"></path><path d="M8 8a2 2.5 0 1 0 0 5 2 2.5 0 1 0 0-5m8 0a2 2.5 0 1 0 0 5 2 2.5 0 1 0 0-5"></path></svg>';   // 何も流していないときのアイコン（Boxicons）
const MUSIC_SITES = {
    spotify: {
        origin: "https://open.spotify.com/*",
        host: "open.spotify.com",
        url: "https://open.spotify.com",
        name: "Spotify"
    },
    youtube: {
        origin: "https://music.youtube.com/*",
        host: "music.youtube.com",
        url: "https://music.youtube.com",
        name: "YouTube Music"
    }
};
const ALL_SITES = ["https://*/*", "http://*/*"];
MUSIC_SITES.web = { origin: ALL_SITES[0], host: "", url: "https://www.youtube.com", name: "Web" };
const siteMusicTracks = { spotify: null, youtube: null, web: null };
let activeMediaTab = null;          // いま読み取っているタブ
let webScanAt = 0;
let siteMusicTrack = null;
let musicMode = "web";
let dailyPlanner = loadDailyPlanner();
let dailyPlannerDateKey = localDateKey();
const PREFS_KEY = "myChromeHome.prefs";
const DEFAULT_PREFS = {
    clock24: true, clockSeconds: false, clockSize: "m", showDate: true, showGreeting: true,
    searchNewTab: false, urlSuggest: true, showKbd: true,
    favNewTab: true, favNames: true, reduceMotion: false,
    toolPrivate: false, toolDownloads: false, toolHistory: false, toolHide: false,
    privateMode: false, privateNoRecord: true, privateWindow: false,
    hideTopIcons: false
};

function loadPrefs() {
    try {
        const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
        const value = saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
        const merged = { ...DEFAULT_PREFS };
        for (const key of Object.keys(DEFAULT_PREFS)) {
            if (typeof value[key] === typeof DEFAULT_PREFS[key]) merged[key] = value[key];
        }
        if (!["s", "m", "l"].includes(merged.clockSize)) merged.clockSize = "m";
        return merged;
    } catch {
        return { ...DEFAULT_PREFS };
    }
}

let generalPrefs = loadPrefs();
let timeSecondsEnabled = generalPrefs.clockSeconds;
let activeMemoWidgetId = null;
let activeMemoNoteId = null;
let activeMemoColor = "silver";
let memoSaveTimeout = null;
let memoSelectionRange = null;
const DAILY_PROMPTS = [
    "今日もちょっとずつでいいじゃん。何からやる？",
    "なんか気分転換する？小さいことでも十分だよ。",
    "今日はどんな感じ？無理せずひとつだけやってみよ。",
    "暇なら、気になってたことに5分だけ手をつけてみる？",
    "今日の自分にやさしめでいこ。まず何する？",
    "ひとつ片づけたら今日はもうえらい。何にする？",
    "ちょっと休憩してからでいいよ。今日は何したい？"
];
let dailyPromptRequestId = 0;
const widgetTimerIntervals = new Map();
const APPEARANCE_EXTRA_KEY = "myChromeHome.appearanceExtra";
const DEFAULT_APPEARANCE_EXTRA = {
    volume: 52, speed: 1, brightness: 100, saturation: 200, overlay: 0,
    applyAll: false, liquid: false, refraction: 40, highlight: 0, lgBlur: 14
};
let appearanceExtra = loadAppearanceExtra();

function clampNumber(value, min, max, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
}

function normalizeAppearanceExtra(value = {}) {
    const d = DEFAULT_APPEARANCE_EXTRA;
    return {
        volume: clampNumber(value.volume, 0, 100, d.volume),
        speed: clampNumber(value.speed, 0.25, 2, d.speed),
        brightness: clampNumber(value.brightness, 20, 100, d.brightness),
        saturation: clampNumber(value.saturation, 0, 200, d.saturation),
        overlay: clampNumber(value.overlay, 0, 100, d.overlay),
        applyAll: value.applyAll === true,
        liquid: typeof value.liquid === "boolean" ? value.liquid : d.liquid,
        refraction: clampNumber(value.refraction, 0, 100, d.refraction),
        highlight: clampNumber(value.highlight, 0, 100, d.highlight),
        lgBlur: clampNumber(value.lgBlur, 0, 30, d.lgBlur)
    };
}

function loadAppearanceExtra() {
    try {
        const saved = JSON.parse(localStorage.getItem(APPEARANCE_EXTRA_KEY) || "{}");
        const value = saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
        // v2: Liquid Glass を初期ONに変更。旧バージョンで保存された値は一度だけONに切り替える
        if (value.v !== 2 && Object.keys(value).length) value.liquid = true;   // 保存済みの設定がある人だけ（初めて使う人は、初期設定のまま）
        return normalizeAppearanceExtra(value);
    } catch (error) {
        console.error("見た目の追加設定を読み込めませんでした。", error);
        return normalizeAppearanceExtra({});
    }
}

function applyVideoTuning() {
    backgroundVideo.volume = appearanceExtra.volume / 100;
    backgroundVideo.defaultPlaybackRate = appearanceExtra.speed;
    backgroundVideo.playbackRate = appearanceExtra.speed;
    backgroundVideo.muted = !backgroundSoundEnabled || appearanceExtra.volume === 0;
}

function updateClock() {
    const now = new Date();
    timeElement.textContent = now.toLocaleTimeString(uiLocale(), {
        hour: "2-digit",
        minute: "2-digit",
        ...(timeSecondsEnabled ? { second: "2-digit" } : {}),
        hour12: !generalPrefs.clock24
    });
    dateElement.textContent = now.toLocaleDateString(uiLocale(), {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
    updateAnalogClock(now);
    const previewTime = $("#appearancePreviewTime");
    if (previewTime) previewTime.textContent = timeElement.textContent;
    if (bannerMode) {
        $("#bannerTime").textContent = timeElement.textContent;
        $("#bannerDate").textContent = now.toLocaleDateString(uiLocale(), { month: "long", day: "numeric", weekday: "short" });
    }
    if (localDateKey(now) !== dailyPlannerDateKey) {
        dailyPlannerDateKey = localDateKey(now);
        dailyPlanner = loadDailyPlanner();
        renderDailyPlanner();
        updatePersonalGreeting();
        refreshDailyPrompt();
    }

}

/* ================= BANNER MODE ================= */
const BANNER_KEY = "myChromeHome.bannerMode";
let bannerMode = false;
try { bannerMode = localStorage.getItem(BANNER_KEY) === "1"; } catch { /* 無視 */ }

function applyBannerMode(enabled, persist = true) {
    bannerMode = enabled;
    if (persist) {
        try { localStorage.setItem(BANNER_KEY, enabled ? "1" : "0"); } catch { /* 無視 */ }
    }
    const form = $("#searchForm");
    const slot = $(".topbar-actions");
    if (enabled) slot.prepend(form);
    else {
        const marker = [...document.body.querySelector("main").childNodes].find((n) => n.nodeType === 8 && n.data === "search-home");
        if (marker) marker.after(form);
    }
    document.body.classList.toggle("banner-mode", enabled);
    $("#bannerClock").hidden = !enabled;
    $("#bannerModeInput").checked = enabled;
    if (typeof applyClockCfg === "function" && typeof timeSecondsToggle !== "undefined") {
        applyClockCfg();
        updateClock();
    }
    requestAnimationFrame(placeBannerClock);
}

$("#bannerModeInput").addEventListener("change", (event) => applyBannerMode(event.target.checked));

/* ================= アナログ時計 ================= */
const CLOCK_KEY = "myChromeHome.clock";
const DEFAULT_CLOCK = { style: "digital", numbers: true, ticks: true, sweep: false, both: false };
let clockCfg = loadClockCfg();
let analogFrame = 0;

function loadClockCfg() {
    try {
        const saved = JSON.parse(localStorage.getItem(CLOCK_KEY) || "{}");
        return {
            style: saved.style === "analog" ? "analog" : "digital",
            numbers: saved.numbers !== false,
            ticks: saved.ticks !== false,
            sweep: saved.sweep === true,
            both: saved.both === true
        };
    } catch {
        return { ...DEFAULT_CLOCK };
    }
}

function saveClockCfg(patch) {
    clockCfg = { ...clockCfg, ...patch };
    try {
        localStorage.setItem(CLOCK_KEY, JSON.stringify(clockCfg));
    } catch (error) {
        console.error("時計の設定を保存できませんでした。", error);
    }
    applyClockCfg();
}

function buildAnalogClock(root) {
    const face = document.createElement("div");
    face.className = "ac-face";
    for (let n = 0; n < 60; n += 1) {
        const mark = document.createElement("span");
        mark.className = n % 5 === 0 ? "ac-mark ac-mark-hour" : "ac-mark ac-mark-minute";
        mark.style.setProperty("--j", n);
        face.append(mark);
    }
    for (let n = 1; n <= 12; n += 1) {
        const num = document.createElement("span");
        num.className = "ac-num";
        num.style.setProperty("--i", n);
        num.textContent = n;
        face.append(num);
    }
    const ampm = document.createElement("span");
    ampm.className = "ac-ampm";
    face.append(ampm);
    for (const name of ["hour", "minute", "second"]) {
        const hand = document.createElement("span");
        hand.className = `ac-hand ac-${name}`;
        face.append(hand);
    }
    const cap = document.createElement("span");
    cap.className = "ac-cap";
    face.append(cap);
    root.replaceChildren(face);
}

function updateAnalogClock(now = new Date()) {
    if (clockCfg.style !== "analog") return;
    const smooth = clockCfg.sweep && timeSecondsEnabled;
    const sec = now.getSeconds() + (smooth ? now.getMilliseconds() / 1000 : 0);
    const min = now.getMinutes() + now.getSeconds() / 60;
    const hour = (now.getHours() % 12) + min / 60;
    const ampm = now.getHours() >= 12 ? "午後" : "午前";
    document.querySelectorAll(".analog-clock").forEach((clock) => {
        clock.style.setProperty("--ac-s", `${sec * 6}deg`);
        clock.style.setProperty("--ac-m", `${min * 6}deg`);
        clock.style.setProperty("--ac-h", `${hour * 30}deg`);
        const label = clock.querySelector(".ac-ampm");
        if (label && label.textContent !== ampm) label.textContent = ampm;
    });
}

function analogSweepLoop() {
    analogFrame = 0;
    if (clockCfg.style !== "analog" || !clockCfg.sweep || !timeSecondsEnabled || document.hidden) return;
    updateAnalogClock();
    analogFrame = requestAnimationFrame(analogSweepLoop);
}

document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !analogFrame) analogSweepLoop();
});

function applyClockCfg() {
    const analog = clockCfg.style === "analog" && !bannerMode;
    const body = document.body;
    body.classList.toggle("clock-analog", analog);
    body.classList.toggle("clock-both", analog && clockCfg.both);
    body.classList.toggle("ac-no-numbers", !clockCfg.numbers);
    body.classList.toggle("ac-no-ticks", !clockCfg.ticks);
    body.classList.toggle("ac-no-second", !timeSecondsEnabled);
    $("#analogClock").hidden = !analog;
    $("#previewAnalog").hidden = !analog;
    $("#appearancePreviewTime").hidden = analog;
    document.querySelectorAll("#clockStyleGroup .clock-option").forEach((button) => {
        button.setAttribute("aria-checked", String(button.dataset.clock === (analog ? "analog" : "digital")));
        if (button.dataset.clock === "analog") {
            button.classList.toggle("is-banner-locked", bannerMode);
            setBlocked(button, bannerMode ? "#bannerModeInput" : "");
        }
    });
    $("#clockAnalogOptions").classList.toggle("is-off", !analog);
    setBlocked($("#clockAnalogOptions"), analog ? "" : (bannerMode ? "#bannerModeInput" : '#clockStyleGroup [data-clock="digital"]'));
    setBlocked($("#clockSweepInput").closest("label"), analog && !timeSecondsEnabled ? "#clockSecondHandInput" : "");
    $("#clockAnalogOptions").querySelectorAll("input").forEach((input) => { input.disabled = !analog; });
    $("#clockSecondHandInput").checked = timeSecondsEnabled;
    $("#clockSweepInput").checked = clockCfg.sweep;
    $("#clockSweepInput").disabled = !analog || !timeSecondsEnabled;
    $("#clockNumbersInput").checked = clockCfg.numbers;
    $("#clockTicksInput").checked = clockCfg.ticks;
    $("#clockBothInput").checked = clockCfg.both;
    updateAnalogClock();
    cancelAnimationFrame(analogFrame);
    analogFrame = 0;
    analogSweepLoop();
}

buildAnalogClock($("#analogClock"));
buildAnalogClock($("#previewAnalog"));

$("#clockStyleGroup").addEventListener("click", (event) => {
    const button = event.target.closest(".clock-option");
    if (!button) return;
    if (bannerMode && button.dataset.clock === "analog") {
        warnBlocked($("#bannerModeInput").closest("label"), button);
        return;
    }
    saveClockCfg({ style: button.dataset.clock });
});
$("#clockSecondHandInput").addEventListener("change", (event) => {
    setClockSeconds(event.target.checked);
    savePrefs({ clockSeconds: timeSecondsEnabled });
    const pref = $("#prefClockSeconds");
    if (pref) pref.checked = timeSecondsEnabled;
});
$("#clockSweepInput").addEventListener("change", (event) => saveClockCfg({ sweep: event.target.checked }));
$("#clockNumbersInput").addEventListener("change", (event) => saveClockCfg({ numbers: event.target.checked }));
$("#clockTicksInput").addEventListener("change", (event) => saveClockCfg({ ticks: event.target.checked }));
$("#clockBothInput").addEventListener("change", (event) => saveClockCfg({ both: event.target.checked }));

function setClockSeconds(enabled) {
    timeSecondsEnabled = enabled;
    timeSecondsToggle.setAttribute("aria-pressed", String(timeSecondsEnabled));
    timeSecondsToggle.setAttribute("aria-label", timeSecondsEnabled ? "分まで表示" : "秒まで表示");
    timeSecondsToggle.title = timeSecondsEnabled ? "分まで表示" : "秒まで表示";
    timeSecondsToggle.innerHTML = timeSecondsEnabled
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
    const bs = $("#bannerSecondsToggle");
    bs.setAttribute("aria-pressed", String(timeSecondsEnabled));
    bs.setAttribute("aria-label", timeSecondsEnabled ? "分まで表示" : "秒まで表示");
    bs.title = timeSecondsEnabled ? "分まで表示" : "秒まで表示";
    bs.innerHTML = timeSecondsToggle.innerHTML;
    applyClockCfg();
    updateClock();
}

$("#bannerSecondsToggle").addEventListener("click", () => {
    setClockSeconds(!timeSecondsEnabled);
    savePrefs({ clockSeconds: timeSecondsEnabled });
});

timeSecondsToggle.addEventListener("click", () => {
    setClockSeconds(!timeSecondsEnabled);
    savePrefs({ clockSeconds: timeSecondsEnabled });
});

function localDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function loadDailyPlanner() {
    try {
        const saved = localStorage.getItem(`${DAILY_PLANNER_KEY}.${localDateKey()}`);
        if (!saved) {
            return { tasks: [], note: "" };
        }
        const parsed = JSON.parse(saved);
        return {
            tasks: Array.isArray(parsed.tasks)
                ? parsed.tasks.filter((task) =>
                    task &&
                    typeof task.id === "string" &&
                    typeof task.text === "string" &&
                    typeof task.done === "boolean")
                : [],
            note: typeof parsed.note === "string" ? parsed.note.slice(0, 500) : ""
        };
    } catch (error) {
        console.error("今日の予定を読み込めませんでした。", error);
        $("#noteSaveStatus").textContent = "予定を読み込めませんでした";
        $("#noteSaveStatus").classList.add("is-error");
        return { tasks: [], note: "" };
    }
}

function saveDailyPlanner() {
    try {
        localStorage.setItem(`${DAILY_PLANNER_KEY}.${localDateKey()}`, JSON.stringify(dailyPlanner));
        $("#noteSaveStatus").textContent = "保存しました";
        $("#noteSaveStatus").classList.remove("is-error");
        return true;
    } catch (error) {
        console.error("今日の予定を保存できませんでした。", error);
        $("#noteSaveStatus").textContent = "保存できませんでした";
        $("#noteSaveStatus").classList.add("is-error");
        return false;
    }
}

function renderDailyPlanner() {
    const date = new Date();
    $("#plannerDate").textContent = date.toLocaleDateString(uiLocale(), {
        month: "long",
        day: "numeric",
        weekday: "short"
    });
    const completedCount = dailyPlanner.tasks.filter((task) => task.done).length;
    $("#plannerCount").textContent = dailyPlanner.tasks.length
        ? `${completedCount}/${dailyPlanner.tasks.length} 完了`
        : "のんびり始めよう";
    taskListElement.replaceChildren();

    for (const task of dailyPlanner.tasks) {
        const item = document.createElement("li");
        item.className = "task-item";
        item.classList.toggle("is-done", task.done);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.setAttribute("aria-label", `${task.text}を完了`);
        checkbox.addEventListener("change", () => {
            const previous = dailyPlanner;
            dailyPlanner = {
                ...dailyPlanner,
                tasks: dailyPlanner.tasks.map((entry) =>
                    entry.id === task.id ? { ...entry, done: checkbox.checked } : entry)
            };
            if (!saveDailyPlanner()) {
                dailyPlanner = previous;
            }
            renderDailyPlanner();
        });

        const text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task.text;

        const remove = document.createElement("button");
        remove.className = "task-remove";
        remove.type = "button";
        remove.textContent = "×";
        remove.setAttribute("aria-label", `${task.text}を削除`);
        remove.addEventListener("click", () => {
            const previous = dailyPlanner;
            dailyPlanner = {
                ...dailyPlanner,
                tasks: dailyPlanner.tasks.filter((entry) => entry.id !== task.id)
            };
            if (!saveDailyPlanner()) {
                dailyPlanner = previous;
            }
            renderDailyPlanner();
        });
        item.append(checkbox, text, remove);
        taskListElement.append(item);
    }
    dailyNote.value = dailyPlanner.note;
}

function updatePersonalGreeting() {
    const name = localStorage.getItem(DISPLAY_NAME_KEY)?.trim();
    $("#personalGreeting").textContent = name
        ? `${name}さん、今日はなにをする？`
        : "今日はなにをする？";
    $("#personalMotto").textContent = localStorage.getItem(PERSONAL_MOTTO_KEY)?.trim() || "";
    applyPersonalTheme(localStorage.getItem(PERSONAL_THEME_KEY) || "glass");
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86_400_000);
    $("#dailyPrompt").textContent = DAILY_PROMPTS[dayOfYear % DAILY_PROMPTS.length];
}

function applyPersonalTheme(theme) {
    const allowedThemes = new Set(["glass", "lavender", "rose", "ocean", "mint"]);
    document.body.dataset.personalTheme = allowedThemes.has(theme) ? theme : "glass";
}

function apiKeyStorage() {
    const storage = globalThis.chrome?.storage?.local;
    if (!storage) {
        throw new Error("Chrome拡張機能として読み込むとAI APIキーを設定できます。");
    }
    return storage;
}

function setDailyPromptStatus(message, isError = false) {
    const status = $("#dailyPromptStatus");
    status.textContent = message;
    status.classList.toggle("is-error", isError);
}

async function refreshDailyPrompt(force = false) {
    const requestId = ++dailyPromptRequestId;
    const today = localDateKey();
    const fallback = $("#dailyPrompt").textContent;
    try {
        const storage = apiKeyStorage();
        const saved = await storage.get([
            AI_PROVIDER_STORAGE,
            GEMINI_API_KEY_STORAGE,
            OPENROUTER_API_KEY_STORAGE,
            DAILY_PROMPT_STORAGE
        ]);
        if (requestId !== dailyPromptRequestId) return;
        const providerId = Object.hasOwn(AI_PROVIDERS, saved[AI_PROVIDER_STORAGE])
            ? saved[AI_PROVIDER_STORAGE]
            : "gemini";
        const provider = AI_PROVIDERS[providerId];
        const cached = saved[DAILY_PROMPT_STORAGE];
        if (!force &&
            cached?.date === today &&
            (cached?.provider === providerId || (providerId === "gemini" && !cached?.provider)) &&
            typeof cached.text === "string" &&
            cached.text.trim()) {
            $("#dailyPrompt").textContent = cached.text;
            setDailyPromptStatus(`${provider.name}が今日のひとことを考えたよ`);
            return;
        }
        const apiKey = typeof saved[provider.keyStorage] === "string"
            ? saved[provider.keyStorage].trim()
            : "";
        if (!apiKey) {
            setDailyPromptStatus(`設定から${provider.name} APIキーを保存すると、今日のひとことをつくるよ`);
            return;
        }

        setDailyPromptStatus("今日のひとことを考え中…");
        const generated = await generateAiText(
            LH_I18N.t("日本語で、親しい友だちが気軽に声をかけるような短い一言を1つだけ書いて。25文字前後で、質問や軽い提案を自然に含めてもよい。説教、絵文字、引用符、前置きは不要。予定や個人情報を尋ねたり推測したりしない。"),
            60,
            0.9,
            apiKey,
            providerId
        );
        if (!generated) {
            throw new Error(`${provider.name}からひとことを取得できませんでした。`);
        }
        if (requestId !== dailyPromptRequestId) return;
        const text = generated.slice(0, 80);
        await storage.set({ [DAILY_PROMPT_STORAGE]: { date: today, text, provider: providerId } });
        if (requestId !== dailyPromptRequestId) return;
        $("#dailyPrompt").textContent = text;
        setDailyPromptStatus(`${provider.name}が今日のひとことを考えたよ`);
    } catch (error) {
        if (requestId !== dailyPromptRequestId) return;
        console.error("AIのひとことを生成できませんでした。", error);
        $("#dailyPrompt").textContent = fallback;
        setDailyPromptStatus(error.message || "AIのひとことを生成できませんでした。", true);
    }
}

async function generateAiText(prompt, maxOutputTokens = 120, temperature = 0.85, savedApiKey = "", providerId = "") {
    const saved = savedApiKey
        ? null
        : await apiKeyStorage().get([AI_PROVIDER_STORAGE, GEMINI_API_KEY_STORAGE, OPENROUTER_API_KEY_STORAGE]);
    const selectedProviderId = providerId ||
        (Object.hasOwn(AI_PROVIDERS, saved?.[AI_PROVIDER_STORAGE]) ? saved[AI_PROVIDER_STORAGE] : "gemini");
    const provider = AI_PROVIDERS[selectedProviderId];
    if (!provider) throw new Error("AIプロバイダーの設定が正しくありません。");
    const apiKey = savedApiKey || (typeof saved?.[provider.keyStorage] === "string"
        ? saved[provider.keyStorage].trim()
        : "");
    if (!apiKey) {
        throw new Error(`設定から${provider.name} APIキーを保存してください。`);
    }
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);
    let response;
    try {
        response = selectedProviderId === "openrouter"
            ? await fetch(OPENROUTER_API_URL, {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    authorization: `Bearer ${apiKey}`,
                    "X-Title": "My Chrome Home"
                },
                body: JSON.stringify({
                    model: "openrouter/auto",
                    messages: [{ role: "user", content: prompt }],
                    temperature,
                    max_tokens: maxOutputTokens
                }),
                signal: controller.signal
            })
            : await fetch(GEMINI_API_URL, {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    "x-goog-api-key": apiKey
                },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: { temperature, maxOutputTokens }
                }),
                signal: controller.signal
            });
    } finally {
        clearTimeout(timeoutId);
    }
    if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        const apiMessage = errorBody?.error?.message || errorBody?.message;
        throw new Error(typeof apiMessage === "string"
            ? `${provider.name} APIエラー: ${apiMessage}`
            : `${provider.name} APIから応答がありませんでした (${response.status})`);
    }
    const result = await response.json();
    const generatedText = selectedProviderId === "openrouter"
        ? result?.choices?.[0]?.message?.content
        : result?.candidates?.[0]?.content?.parts
            ?.map((part) => typeof part.text === "string" ? part.text : "")
            .join("");
    const text = (typeof generatedText === "string" ? generatedText : "")
        .replace(/\s+/g, " ")
        .replace(/^[「『"'`]+|[」』"'`]+$/g, "")
        .trim();
    if (!text) throw new Error(`${provider.name}から文章を取得できませんでした。`);
    return text;
}

/* ---- 公式サイトのアイコン ---- */
function siteHostname(url) {
    try {
        return new URL(url).hostname;
    } catch {
        return "";
    }
}

function siteIconUrl(url) {
    const host = siteHostname(url);
    return host ? `https://www.google.com/s2/favicons?sz=128&domain=${encodeURIComponent(host)}` : "";
}

/* 読み込めたときだけ絵文字から公式アイコンへ差し替える（読み込めなければ絵文字のまま） */
function mountSiteIcon(container, url, className = "site-icon-image") {
    const src = siteIconUrl(url);
    if (!src) return;
    const image = new Image();
    image.className = className;
    image.alt = "";
    image.decoding = "async";
    image.referrerPolicy = "no-referrer";
    image.addEventListener("load", () => {
        if (!container.isConnected || container.querySelector(".favorite-custom-image")) return;
        container.classList.add("has-site-icon");
        container.replaceChildren(image);
    });
    image.src = src;
}

const KNOWN_SITE_HOSTS = new Set([...DEFAULT_FAVORITES, ...FAVORITE_TEMPLATES].map((entry) => siteHostname(entry.url)));

function loadFavorites() {
    try {
        const saved = localStorage.getItem(FAVORITES_KEY);
        if (saved === null) {
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(DEFAULT_FAVORITES));
            return [...DEFAULT_FAVORITES];
        }
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed)
            ? parsed.filter(isFavorite).map((entry) => (
                entry.siteIcon === undefined && KNOWN_SITE_HOSTS.has(siteHostname(entry.url))
                    ? { ...entry, siteIcon: true }
                    : entry
            ))
            : [];
    } catch (error) {
        console.error("お気に入りの読み込みに失敗しました。", error);
        favoriteEmpty.textContent = "お気に入りを読み込めませんでした。ブラウザーの保存領域を確認してください。";
        favoriteEmpty.hidden = false;
        return [];
    }
}

function isFavorite(item) {
    return item &&
        typeof item.id === "string" &&
        typeof item.icon === "string" &&
        typeof item.name === "string" &&
        typeof item.url === "string" &&
        isSafeUrl(item.url);
}

function isSafeUrl(value) {
    try {
        const parsed = new URL(value);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
        return false;
    }
}

function saveFavorites() {
    try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        return true;
    } catch (error) {
        console.error("お気に入りを保存できませんでした。", error);
        setPlayerMessage("お気に入りを保存できませんでした。ブラウザーの保存領域を確認してください。", true);
        return false;
    }
}

function openAssetDatabase() {
    if (!databasePromise) {
        databasePromise = new Promise((resolve, reject) => {
            const request = indexedDB.open(ASSET_DATABASE, 1);
            request.onupgradeneeded = () => {
                request.result.createObjectStore(ASSET_STORE, { keyPath: "id" });
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error || new Error("画像・動画の保存領域を開けませんでした。"));
            request.onblocked = () => reject(new Error("画像・動画の保存領域が別のタブで使用中です。ほかの新しいタブを閉じてからお試しください。"));
        });
    }
    return databasePromise;
}

async function getAsset(id) {
    const database = await openAssetDatabase();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(ASSET_STORE, "readonly");
        const request = transaction.objectStore(ASSET_STORE).get(id);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error || new Error("保存した画像・動画を読み込めませんでした。"));
        transaction.onabort = () => reject(transaction.error || new Error("保存した画像・動画の読み込みに失敗しました。"));
    });
}

async function putAsset(id, blob, name) {
    const database = await openAssetDatabase();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(ASSET_STORE, "readwrite");
        transaction.objectStore(ASSET_STORE).put({ id, blob, name, type: blob.type });
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error || new Error("画像・動画を保存できませんでした。"));
        transaction.onabort = () => reject(transaction.error || new Error("画像・動画を保存できませんでした。"));
    });
}

async function getAllAssets() {
    const database = await openAssetDatabase();
    return new Promise((resolve, reject) => {
        const request = database.transaction(ASSET_STORE, "readonly").objectStore(ASSET_STORE).getAll();
        request.onsuccess = () => resolve(request.result || []);
        request.onerror = () => reject(request.error || new Error("画像・動画を読み込めませんでした。"));
    });
}

async function deleteAsset(id) {
    const database = await openAssetDatabase();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(ASSET_STORE, "readwrite");
        transaction.objectStore(ASSET_STORE).delete(id);
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error || new Error("保存した画像・動画を削除できませんでした。"));
        transaction.onabort = () => reject(transaction.error || new Error("保存した画像・動画を削除できませんでした。"));
    });
}

function revokePendingFavoriteImage() {
    if (pendingFavoriteImageUrl) {
        URL.revokeObjectURL(pendingFavoriteImageUrl);
        pendingFavoriteImageUrl = null;
    }
}

function clearPendingFavoriteImage() {
    pendingFavoriteImage = null;
    revokePendingFavoriteImage();
    favoriteIconPreview.removeAttribute("src");
    favoriteIconPreview.hidden = true;
    favoriteIconFallback.hidden = false;
    $("#removeFavoriteImageButton").hidden = true;
    favoriteImageInput.value = "";
    refreshAutoIconPreview();
}

/* URLから自動でアイコンを取得（ONで、画像を選んでいないとき） */
function refreshAutoIconPreview() {
    if (pendingFavoriteImage) return;
    const auto = $("#favoriteAutoIcon")?.checked;
    const url = $("#favoriteUrl")?.value.trim();
    if (auto && url && isSafeUrl(url)) {
        favoriteIconPreview.src = siteIconUrl(url);
        favoriteIconPreview.hidden = false;
        favoriteIconFallback.hidden = true;
    } else {
        favoriteIconPreview.removeAttribute("src");
        favoriteIconPreview.hidden = true;
        favoriteIconFallback.hidden = false;
    }
}

function setFavoriteImagePreview(file) {
    revokePendingFavoriteImage();
    pendingFavoriteImage = file;
    pendingFavoriteImageUrl = URL.createObjectURL(file);
    favoriteIconPreview.src = pendingFavoriteImageUrl;
    favoriteIconPreview.hidden = false;
    favoriteIconFallback.hidden = true;
    $("#removeFavoriteImageButton").hidden = false;
}

function setBackgroundStatus(message, isError = false) {
    backgroundFileName.textContent = message;
    backgroundFileName.classList.toggle("is-error", isError);
}

function applyBackgroundBlur(value) {
    const blur = Math.max(0, Math.min(20, Number(value) || 0));
    document.documentElement.style.setProperty("--background-blur", `${blur}px`);
    backgroundBlurInput.value = String(blur);
    $("#backgroundBlurValue").value = `${blur}px`;
    $("#backgroundBlurValue").textContent = `${blur}px`;
}

function applyCardOpacity(value) {
    const opacity = Math.max(4, Math.min(40, Number(value) || 14));
    document.body.style.setProperty("--widget-glass-opacity", String(opacity / 100));
    $(".appearance-preview-card").style.setProperty("--widget-glass-opacity", String(opacity / 100));
}

const DEFAULT_CARD_STYLE = {
    tint: "#000000",
    radius: 20,
    blur: 25,
    glow: 35,
    shadow: 35,
    border: 0,
    saturation: 130
};

function applyCardStyle(style = {}) {
    const current = { ...DEFAULT_CARD_STYLE, ...style };
    const tint = /^#[\da-f]{6}$/iu.test(current.tint) ? current.tint : DEFAULT_CARD_STYLE.tint;
    const radius = Math.max(8, Math.min(36, Number(current.radius) || DEFAULT_CARD_STYLE.radius));
    const blur = Math.max(0, Math.min(40, Number(current.blur) || 0));
    const glow = Math.max(0, Math.min(100, Number(current.glow) || 0));
    const shadow = Math.max(0, Math.min(100, Number(current.shadow) || 0));
    const border = Math.max(0, Math.min(3, Number(current.border) || 0));
    const saturation = Math.max(70, Math.min(200, Number(current.saturation) || DEFAULT_CARD_STYLE.saturation));
    const root = document.body.style;
    root.setProperty("--widget-tint", tint);
    root.setProperty("--widget-radius", `${radius}px`);
    root.setProperty("--widget-blur", `${blur}px`);
    root.setProperty("--lg-blur", `${Math.round(blur * 0.56)}px`);   // Liquid Glass のぼかしも同じスライダーで（標準25px→14px）
    root.setProperty("--widget-glow", String(glow / 100));
    root.setProperty("--widget-shadow", String(shadow / 100));
    root.setProperty("--widget-border-width", `${border}px`);
    root.setProperty("--widget-saturation", `${saturation}%`);
    root.setProperty("--widget-sat-n", String(saturation / 100));
    root.setProperty("--widget-tint-wash", tint.toLowerCase() === "#ffffff" ? "0%" : "22%");   // 白以外の色を選んだときだけ、ガラス全体に色をのせる
    const outputs = {
        cardRadiusValue: `${radius}px`,
        cardBlurValue: `${blur}px`,
        cardGlowValue: `${glow}%`,
        cardShadowValue: `${shadow}%`,
        cardBorderValue: `${border}px`,
        cardSaturationValue: `${saturation}%`
    };
    for (const [id, output] of Object.entries(outputs)) $(`#${id}`).textContent = output;
    $("#cardTintInput").value = tint;
    $("#cardRadiusInput").value = String(radius);
    $("#cardBlurInput").value = String(blur);
    $("#cardGlowInput").value = String(glow);
    $("#cardShadowInput").value = String(shadow);
    $("#cardBorderInput").value = String(border);
    $("#cardSaturationInput").value = String(saturation);
    const previewCard = $(".appearance-preview-card");
    previewCard.style.borderRadius = `${radius}px`;
    previewCard.style.borderColor = `color-mix(in srgb, ${tint} 45%, rgba(255, 255, 255, 0.25))`;
    previewCard.style.boxShadow = `0 0 ${Math.round(glow * 0.2)}px color-mix(in srgb, ${tint} 30%, transparent)`;
}

function readCardStyle() {
    try {
        const saved = JSON.parse(localStorage.getItem(CARD_STYLE_KEY) || "{}");
        return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    } catch (error) {
        console.error("カードのスタイルを読み込めませんでした。", error);
        return {};
    }
}

function saveCardStyle() {
    const style = {
        tint: $("#cardTintInput").value,
        radius: $("#cardRadiusInput").value,
        blur: $("#cardBlurInput").value,
        glow: $("#cardGlowInput").value,
        shadow: $("#cardShadowInput").value,
        border: $("#cardBorderInput").value,
        saturation: $("#cardSaturationInput").value
    };
    applyCardStyle(style);
    try {
        localStorage.setItem(CARD_STYLE_KEY, JSON.stringify(style));
        $("#appearanceFeedback").textContent = "カードのスタイルを保存しました。";
        $("#appearanceFeedback").classList.remove("is-error");
    } catch (error) {
        console.error("カードのスタイルを保存できませんでした。", error);
        $("#appearanceFeedback").textContent = "スタイルを保存できませんでした。ブラウザーの保存領域を確認してください。";
        $("#appearanceFeedback").classList.add("is-error");
    }
}

function setBackgroundSound(enabled) {
    backgroundSoundEnabled = enabled;
    backgroundVideo.muted = !enabled;
    backgroundSoundInput.checked = enabled;
    try {
        localStorage.setItem(BACKGROUND_SOUND_KEY, String(enabled));
    } catch (error) {
        console.error("壁紙の音声設定を保存できませんでした。", error);
        setBackgroundStatus("音声設定を保存できませんでした。", true);
    }
}

function setBackgroundPreview(type, source) {
    if (!source) {
        backgroundPreviewVideo.pause();
        backgroundPreviewVideo.removeAttribute("src");
        backgroundPreviewImage.removeAttribute("src");
        backgroundPreviewVideo.hidden = true;
        backgroundPreviewImage.hidden = true;
        backgroundPreviewEmpty.hidden = false;
        return;
    }
    const isImage = type.startsWith("image/");
    backgroundPreviewImage.hidden = !isImage;
    backgroundPreviewVideo.hidden = isImage;
    backgroundPreviewEmpty.hidden = true;
    if (isImage) {
        backgroundPreviewVideo.pause();
        backgroundPreviewImage.src = source;
    } else {
        backgroundPreviewImage.removeAttribute("src");
        backgroundPreviewVideo.muted = true;
        if (!$("#appearanceDialog").open) {
            // 見た目の画面を開くまでは、プレビュー用の動画を読み込まない（背景の動画と二重に読み込むと遅くなる）
            backgroundPreviewVideo.pause();
            backgroundPreviewVideo.removeAttribute("src");
            backgroundPreviewVideo.dataset.pendingSrc = source;
            return;
        }
        delete backgroundPreviewVideo.dataset.pendingSrc;
        backgroundPreviewVideo.src = source;
        backgroundPreviewVideo.load();
        if ($("#appearanceDialog").open) {
            backgroundPreviewVideo.play().catch((error) => {
                if (error.name !== "AbortError") {
                    console.error("壁紙プレビューを再生できませんでした。", error);
                }
            });
        } else {
            backgroundPreviewVideo.pause();
        }
    }
}

/* ---- 起動を速くする：前回の背景の静止画を保存しておき、次回は先に表示する ---- */
const BG_POSTER_KEY = "myChromeHome.bgPoster";
const backgroundPoster = $("#background-poster");
let currentBgKey = "";
let posterTimer = 0;
function readPosterKey() {
    try { return (p => (p && p.v === 2 ? p.key : ""))(JSON.parse(localStorage.getItem(BG_POSTER_KEY) || "null")); } catch { return ""; }
}
function hideBackgroundPoster(immediate = false) {
    clearTimeout(posterTimer);
    if (backgroundPoster.hidden) return;
    if (immediate) { backgroundPoster.hidden = true; return; }
    backgroundPoster.classList.add("is-leaving");
    setTimeout(() => { backgroundPoster.hidden = true; backgroundPoster.classList.remove("is-leaving"); }, 500);
}
function savePoster(source, key) {
    try {
        const width = source.videoWidth || source.naturalWidth;
        const height = source.videoHeight || source.naturalHeight;
        if (!width || !height) return false;
        const canvas = document.createElement("canvas");
        canvas.width = Math.min(2560, width);
        canvas.height = Math.max(1, Math.round(canvas.width * height / width));
        canvas.getContext("2d").drawImage(source, 0, 0, canvas.width, canvas.height);
        localStorage.setItem(BG_POSTER_KEY, JSON.stringify({ v: 2, key, url: canvas.toDataURL("image/jpeg", 1) }));
        return true;
    } catch { return false; }   // 他のサイトの動画・画像は、画面から取り出せないことがある
}
/* 他のサイトの動画は、CORS付きの小さな別の読み込みで1コマだけ取り出す（使えなければ何もしない） */
function savePosterViaProbe(url, kind, key) {
    const element = kind === "image" ? new Image() : document.createElement("video");
    element.crossOrigin = "anonymous";
    element.referrerPolicy = "no-referrer";
    const stop = () => { if (kind !== "image") { element.removeAttribute("src"); element.load(); } };
    const timer = setTimeout(stop, 20000);
    const done = () => { clearTimeout(timer); if (currentBgKey === key) savePoster(element, key); stop(); };
    if (kind === "image") { element.onload = done; element.onerror = () => clearTimeout(timer); }
    else {
        element.muted = true; element.preload = "auto";
        element.onloadeddata = () => { try { element.currentTime = Math.min(1, (element.duration || 2) / 2); } catch { done(); } };
        element.onseeked = done;
        element.onerror = () => clearTimeout(timer);
    }
    element.src = url;
}
/* 背景を切り替えたときに呼ぶ。同じ背景なら、保存済みの静止画をそのまま使う */
function noteBackground(key, kind, remoteUrl = "") {
    currentBgKey = key;
    const stored = readPosterKey();
    if (stored && stored !== key) {
        try { localStorage.removeItem(BG_POSTER_KEY); } catch { /* 無視 */ }
        hideBackgroundPoster(true);
    }
    if (stored === key) return;
    const capture = () => {
        if (currentBgKey !== key) return;
        const element = kind === "image" ? backgroundImage : backgroundVideo;
        if (!savePoster(element, key) && remoteUrl) savePosterViaProbe(remoteUrl, kind, key);
    };
    if (kind === "image") {
        if (backgroundImage.complete && backgroundImage.naturalWidth) capture();
        else backgroundImage.addEventListener("load", capture, { once: true });
    } else {
        backgroundVideo.addEventListener("playing", () => setTimeout(capture, 1200), { once: true });
    }
}
backgroundVideo.addEventListener("playing", () => hideBackgroundPoster());
backgroundVideo.addEventListener("loadeddata", () => { if (!backgroundVideo.paused) hideBackgroundPoster(); });
backgroundImage.addEventListener("load", () => hideBackgroundPoster());
backgroundImage.addEventListener("error", () => hideBackgroundPoster(true));
posterTimer = setTimeout(() => hideBackgroundPoster(), 9000);   // 何も届かなくても、静止画を出しっぱなしにしない
$("#appearanceButton").addEventListener("click", () => {
    const pending = backgroundPreviewVideo.dataset.pendingSrc;
    if (pending) { delete backgroundPreviewVideo.dataset.pendingSrc; setBackgroundPreview("video/mp4", pending); }
}, true);

const BG_CUSTOM_FLAG = "myChromeHome.backgroundCustom";   // early.js が、起動直後に「自分のファイルの背景か」を知るための印
function setBgCustomFlag(on) { try { if (on) localStorage.setItem(BG_CUSTOM_FLAG, "1"); else localStorage.removeItem(BG_CUSTOM_FLAG); } catch { /* 無視 */ } }
async function applyBackgroundMedia(blob, fileName, type = blob.type) {
    setBgCustomFlag(true);
    if (!type.startsWith("image/") && !type.startsWith("video/")) {
        throw new Error("画像または動画ファイルを選択してください。");
    }
    if (backgroundMediaUrl) {
        URL.revokeObjectURL(backgroundMediaUrl);
    }
    backgroundMediaUrl = URL.createObjectURL(blob);
    await applyBackgroundSource(backgroundMediaUrl, fileName, type);
}

async function applyBackgroundSource(source, label, type) {
    const isBlob = source.startsWith("blob:");
    noteBackground(`${type.startsWith("image/") ? "image" : "video"}|${label}|${isBlob ? "" : source}`, type.startsWith("image/") ? "image" : "video", isBlob ? "" : source);
    if (type.startsWith("image/")) {
        backgroundVideo.pause();
        backgroundVideo.hidden = true;
        backgroundImage.src = source;
        backgroundImage.hidden = false;
    } else {
        backgroundImage.removeAttribute("src");
        backgroundImage.hidden = true;
        const alreadyLoading = backgroundVideo.getAttribute("src") === source && !backgroundVideo.error;   // early.js がすでに読み込みを始めている
        if (!alreadyLoading) backgroundVideo.src = source;
        backgroundVideo.hidden = false;
        backgroundVideo.muted = !backgroundSoundEnabled;
        if (!alreadyLoading) backgroundVideo.load();
        applyVideoTuning();
        try {
            await backgroundVideo.play();
        } catch (error) {
            if (error.name !== "AbortError") {
                console.error("選択した背景動画を再生できませんでした。", error);
                setBackgroundStatus("動画は設定されました。音声をオンにするには再生ボタンを押してください。", true);
            }
        }
    }
    setBackgroundPreview(type, source);
    setBackgroundStatus(`${label} を使用中`);
}

const BACKGROUND_URL_KEY = "myChromeHome.backgroundUrl";

function readBackgroundUrl() {
    try {
        const saved = JSON.parse(localStorage.getItem(BACKGROUND_URL_KEY) || "null");
        return saved && typeof saved.url === "string" && /^https:\/\//iu.test(saved.url) && (saved.type === "image" || saved.type === "video")
            ? saved
            : null;
    } catch {
        return null;
    }
}

function clearBackgroundUrl() {
    try {
        localStorage.removeItem(BACKGROUND_URL_KEY);
    } catch (error) {
        console.error("壁紙URLの設定を消せませんでした。", error);
    }
    markSampleVideos();
}

function guessMediaKind(url) {
    const path = new URL(url).pathname.toLowerCase();
    if (/\.(mp4|webm|m4v|ogv|mov)$/u.test(path)) return "video";
    if (/\.(jpe?g|png|gif|webp|avif|bmp|svg)$/u.test(path)) return "image";
    return "";
}

function probeImage(url) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.referrerPolicy = "no-referrer";
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("画像を読み込めませんでした。"));
        image.src = url;
    });
}

function probeVideo(url) {
    return new Promise((resolve, reject) => {
        const video = document.createElement("video");
        video.preload = "metadata";
        video.muted = true;
        video.referrerPolicy = "no-referrer";
        const timer = setTimeout(() => done(new Error("動画の読み込みがタイムアウトしました。")), 15000);
        function done(error) {
            clearTimeout(timer);
            video.removeAttribute("src");
            video.load();
            if (error) reject(error);
            else resolve();
        }
        video.onloadedmetadata = () => done();
        video.onerror = () => done(new Error("動画を読み込めませんでした。"));
        video.src = url;
    });
}

/* URLが画像か動画かを調べる（拡張子が分からないURLは、両方で試す） */
async function detectBackgroundKind(url) {
    const guess = guessMediaKind(url);
    const order = guess === "video" ? ["video", "image"] : ["image", "video"];
    for (const kind of (guess ? [guess] : order)) {
        try {
            await (kind === "image" ? probeImage(url) : probeVideo(url));
            return kind;
        } catch {
            /* 次の種類を試す */
        }
    }
    throw new Error("このURLの画像・動画を読み込めませんでした。メディア本体のURL（https）か確認してください。");
}

async function applyBackgroundFromUrl(url, kind) {
    setBgCustomFlag(false);
    if (backgroundMediaUrl) {
        URL.revokeObjectURL(backgroundMediaUrl);
        backgroundMediaUrl = null;
    }
    const host = new URL(url).hostname;
    await applyBackgroundSource(url, `${host}（URL）`, kind === "image" ? "image/*" : "video/*");
}

const DEFAULT_BACKGROUND_URL = "https://i.imgur.com/11VyJCg.jpeg";   // 初期の背景（画像）。early.js にも同じURLがあります
const DEFAULT_NOTCH_IMAGE = "";      // ノッチの初期の背景（画像）

/* 画像を読み込めないとき（オフラインなど）は、背景なし（暗い背景）にする */
function showFallbackBackground() {
    backgroundVideo.pause();
    backgroundVideo.removeAttribute("src");
    backgroundVideo.hidden = true;
    backgroundVideo.load();
    backgroundImage.removeAttribute("src");
    backgroundImage.hidden = true;
    setBackgroundPreview("", "");
    setBackgroundStatus("背景を読み込めませんでした。", true);
}

/* 初期の背景：指定の画像（「元の背景に戻す」もこの画像に戻ります） */
async function showDefaultBackground() {
    setBgCustomFlag(false);
    if (backgroundMediaUrl) {
        URL.revokeObjectURL(backgroundMediaUrl);
        backgroundMediaUrl = null;
    }
    backgroundVideo.pause();
    backgroundVideo.removeAttribute("src");
    backgroundVideo.hidden = true;
    backgroundVideo.load();
    backgroundImage.onerror = () => { if (backgroundImage.getAttribute("src") === DEFAULT_BACKGROUND_URL) showFallbackBackground(); };
    noteBackground(`image|default|${DEFAULT_BACKGROUND_URL}`, "image", DEFAULT_BACKGROUND_URL);
    if (backgroundImage.getAttribute("src") !== DEFAULT_BACKGROUND_URL) backgroundImage.src = DEFAULT_BACKGROUND_URL;   // early.js がすでに読み込みを始めている場合は、そのまま使う
    backgroundImage.hidden = false;
    setBackgroundPreview("image/jpeg", DEFAULT_BACKGROUND_URL);
    setBackgroundStatus("標準の背景（画像）を使用中");
}

async function restoreCustomBackground() {
    applyBackgroundBlur(localStorage.getItem(BACKGROUND_BLUR_KEY) || "0");
    setBackgroundSound(localStorage.getItem(BACKGROUND_SOUND_KEY) === "true");
    setBackgroundPreview("", "");
    try {
        const savedUrl = readBackgroundUrl();
        if (savedUrl) {
            await applyBackgroundFromUrl(savedUrl.url, savedUrl.type);
            return;
        }
        const saved = await getAsset(BACKGROUND_ASSET_ID);
        if (saved?.blob) {
            await applyBackgroundMedia(saved.blob, saved.name || "カスタム壁紙", saved.type || saved.blob.type);
            return;
        }
        await showDefaultBackground();
    } catch (error) {
        console.error("保存済みの壁紙を復元できませんでした。", error);
        setBackgroundStatus("保存した壁紙を読み込めませんでした。元の背景を表示しています。", true);
    }
}

function renderFavorites() {
    favoriteRenderVersion += 1;
    const renderVersion = favoriteRenderVersion;
    for (const objectUrl of favoriteImageUrls) {
        URL.revokeObjectURL(objectUrl);
    }
    favoriteImageUrls = [];
    dock.replaceChildren();
    dock.classList.toggle("is-editing", editingFavorites);
    favoriteEmpty.hidden = favorites.length !== 0;

    for (const favorite of favorites) {
        const item = document.createElement("div");
        item.className = "favorite-item";

        const link = document.createElement("a");
        link.className = "favorite-item-link";
        link.href = favorite.url;
        link.target = generalPrefs.favNewTab ? "_blank" : "_self";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", favorite.name);

        const icon = document.createElement("span");
        icon.className = "favorite-icon";
        icon.textContent = favorite.icon || "✦";
        if (favorite.siteIcon) mountSiteIcon(icon, favorite.url);

        link.title = favorite.name;
        link.append(icon);
        item.append(link);

        getAsset(`favorite:${favorite.id}`).then((savedImage) => {
            if (!savedImage?.blob || renderVersion !== favoriteRenderVersion || !icon.isConnected) {
                return;
            }
            const imageUrl = URL.createObjectURL(savedImage.blob);
            favoriteImageUrls.push(imageUrl);
            const image = document.createElement("img");
            image.className = "favorite-custom-image";
            image.alt = "";
            image.src = imageUrl;
            icon.classList.remove("has-site-icon");
            icon.replaceChildren(image);
        }).catch((error) => {
            console.error(`「${favorite.name}」のアイコン画像を読み込めませんでした。`, error);
            setPlayerMessage("お気に入り画像を読み込めませんでした。設定を開いて保存領域を確認してください。", true);
        });

        const removeButton = document.createElement("button");
        removeButton.className = "remove-favorite";
        removeButton.type = "button";
        removeButton.textContent = "×";
        removeButton.setAttribute("aria-label", `${favorite.name}をゴミ箱へ`);
        removeButton.addEventListener("click", () => trashFavorite(favorite.id));
        item.append(removeButton);

        /* 並べ替え：ドラッグ、または編集中は ◀ ▶ ボタン */
        item.draggable = true;
        link.draggable = false;
        item.dataset.favoriteId = favorite.id;
        item.addEventListener("dragstart", (event) => {
            draggedFavoriteId = favorite.id;
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", favorite.id);
            requestAnimationFrame(() => item.classList.add("is-dragging"));
        });
        item.addEventListener("dragend", () => {
            draggedFavoriteId = null;
            dock.querySelectorAll(".is-dragging, .drop-before, .drop-after").forEach((node) => node.classList.remove("is-dragging", "drop-before", "drop-after"));
        });
        item.addEventListener("dragover", (event) => {
            if (!draggedFavoriteId || draggedFavoriteId === favorite.id) return;
            event.preventDefault();
            event.dataTransfer.dropEffect = "move";
            const rect = item.getBoundingClientRect();
            const after = event.clientX > rect.left + rect.width / 2;
            item.classList.toggle("drop-after", after);
            item.classList.toggle("drop-before", !after);
        });
        item.addEventListener("dragleave", () => item.classList.remove("drop-before", "drop-after"));
        item.addEventListener("drop", (event) => {
            if (!draggedFavoriteId || draggedFavoriteId === favorite.id) return;
            event.preventDefault();
            const rect = item.getBoundingClientRect();
            moveFavorite(draggedFavoriteId, favorite.id, event.clientX > rect.left + rect.width / 2);
        });

        const moveControls = document.createElement("span");
        moveControls.className = "move-favorite-controls";
        for (const [label, glyph, offset] of [["左へ移動", "‹", -1], ["右へ移動", "›", 1]]) {
            const moveButton = document.createElement("button");
            moveButton.type = "button";
            moveButton.className = "move-favorite";
            moveButton.textContent = glyph;
            moveButton.setAttribute("aria-label", LH_I18N.lang === "ja" ? `${favorite.name}を${label}` : `${LH_I18N.t(label)}: ${favorite.name}`);
            moveButton.addEventListener("click", () => {
                const index = favorites.findIndex((entry) => entry.id === favorite.id);
                const target = favorites[index + offset];
                if (target) moveFavorite(favorite.id, target.id, offset > 0);
            });
            moveControls.append(moveButton);
        }
        item.append(moveControls);
        dock.append(item);
    }
    appendTrashToDock();
}

let draggedFavoriteId = null;

function moveFavorite(sourceId, targetId, placeAfter) {
    const previous = favorites;
    const moving = favorites.find((entry) => entry.id === sourceId);
    if (!moving || sourceId === targetId) return;
    const rest = favorites.filter((entry) => entry.id !== sourceId);
    const targetIndex = rest.findIndex((entry) => entry.id === targetId);
    if (targetIndex < 0) return;
    rest.splice(targetIndex + (placeAfter ? 1 : 0), 0, moving);
    favorites = rest;
    if (!saveFavorites()) {
        favorites = previous;
        return;
    }
    renderFavorites();
    renderHomeWidgets();
}

function loadHomeWidgets() {
    try {
        const saved = localStorage.getItem(HOME_WIDGETS_KEY);
        if (saved === null) {
            /* 初めて開いたとき：カレンダーとひとことメーカーを最初から置く */
            const initial = ["calendar", "textGenerator"].map((type) => ({ id: crypto.randomUUID(), type, size: "medium" }));
            try {
                localStorage.setItem(HOME_WIDGETS_KEY, JSON.stringify(initial));
            } catch (error) {
                console.error("初期カードを保存できませんでした。", error);
            }
            return initial;
        }
        if (!saved) return [];
        const parsed = JSON.parse(saved);
        const uniqueTypes = new Set(["weather", "calendar", "memo", "timer", "links", "action", "mood"]);
        const seenTypes = new Set();
        return Array.isArray(parsed)
            ? parsed.filter((widget) => {
                const validTypes = ["weather", "calendar", "memo", "timer", "links", "textGenerator", "action", "mood", "custom", IMAGE_WIDGET_TYPE];
                if (!widget || typeof widget.id !== "string") return false;
                widget.page = Math.max(0, Math.floor(Number(widget.page)) || 0);
                const typeKey = `${widget.page}:${widget.type}`;
                if (!validTypes.includes(widget.type) || (uniqueTypes.has(widget.type) && seenTypes.has(typeKey))) {
                    return false;
                }
                seenTypes.add(typeKey);
                if (!["small", "medium", "large"].includes(widget.size)) {
                    widget.size = "medium";
                }
                return true;
            })
            : [];
    } catch (error) {
        console.error("ホームカードを読み込めませんでした。", error);
        return [];
    }
}

function saveHomeWidgets() {
    try {
        localStorage.setItem(HOME_WIDGETS_KEY, JSON.stringify(homeWidgets));
        return true;
    } catch (error) {
        console.error("ホームカードを保存できませんでした。", error);
        setPlayerMessage("ホームカードを保存できませんでした。ブラウザーの保存領域を確認してください。", true);
        return false;
    }
}

/* ================= カスタムカード（タイトルを自分で決めて、サイトを最大10個） ================= */
const CUSTOM_SITE_LIMIT = 10;

function renderCustomWidget(widget, content, titleElement) {
    const raw = readWidgetData(widget.id, "custom", {});
    const data = {
        title: typeof raw?.title === "string" ? raw.title : "",
        sites: Array.isArray(raw?.sites) ? raw.sites.filter((site) => site && typeof site.url === "string").slice(0, CUSTOM_SITE_LIMIT) : []
    };
    const persist = () => saveWidgetData(widget.id, "custom", data);

    const titleInput = widgetElement("input", "widget-input generator-title custom-title");
    titleInput.type = "text";
    titleInput.maxLength = 24;
    titleInput.placeholder = "カードのタイトルを決めよう";
    titleInput.value = data.title;
    titleInput.setAttribute("aria-label", "カスタムカードのタイトル");
    titleInput.addEventListener("input", () => {
        data.title = titleInput.value;
        titleElement.textContent = data.title.trim() || "カスタム";
        persist();
    });

    const list = widgetElement("div", "custom-site-list");
    const count = widgetElement("span", "custom-site-count");
    const form = widgetElement("form", "custom-site-form");
    form.hidden = true;
    const nameInput = widgetElement("input", "widget-input");
    nameInput.type = "text";
    nameInput.maxLength = 20;
    nameInput.placeholder = "サイトの名前（空なら自動）";
    const urlInput = widgetElement("input", "widget-input");
    urlInput.type = "url";
    urlInput.placeholder = "https://example.com";
    urlInput.required = true;
    const submit = widgetElement("button", "subtle-button", "追加");
    submit.type = "submit";
    form.append(nameInput, urlInput, submit);
    const addToggle = widgetElement("button", "widget-edit-links custom-add-button", "＋ サイトを追加");
    addToggle.type = "button";

    const renderList = () => {
        list.replaceChildren();
        count.textContent = `${data.sites.length} / ${CUSTOM_SITE_LIMIT}`;
        addToggle.disabled = data.sites.length >= CUSTOM_SITE_LIMIT;
        if (!data.sites.length) list.append(widgetElement("p", "widget-empty", "サイトを足してみよう"));
        data.sites.forEach((site, index) => {
            const row = widgetElement("div", "custom-site-row");
            const link = widgetElement("a", "widget-site-link");
            link.href = site.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            const icon = widgetElement("span", "widget-site-icon", (site.name || "•").slice(0, 1).toUpperCase());
            mountSiteIcon(icon, site.url);
            link.append(icon, widgetElement("span", "", site.name));
            const remove = widgetElement("button", "custom-site-remove", "×");
            remove.type = "button";
            remove.title = "このサイトを外す";
            remove.setAttribute("aria-label", `${site.name}を外す`);
            remove.addEventListener("click", () => {
                data.sites.splice(index, 1);
                persist();
                renderList();
            });
            row.append(link, remove);
            list.append(row);
        });
    };
    addToggle.addEventListener("click", () => {
        form.hidden = !form.hidden;
        if (!form.hidden) urlInput.focus();
    });
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (data.sites.length >= CUSTOM_SITE_LIMIT) return;
        let url = urlInput.value.trim();
        if (url && !/^https?:\/\//i.test(url)) url = `https://${url}`;
        if (!isSafeUrl(url)) {
            urlInput.setCustomValidity("http:// または https:// のURLを入力してください。");
            urlInput.reportValidity();
            urlInput.setCustomValidity("");
            return;
        }
        const parsed = new URL(url);
        const name = nameInput.value.trim() || parsed.hostname.replace(/^www\./, "");
        data.sites.push({ id: crypto.randomUUID(), name, url: parsed.href });
        persist();
        nameInput.value = "";
        urlInput.value = "";
        form.hidden = true;
        renderList();
    });
    renderList();
    content.append(titleInput, list, count, form, addToggle);
}

/* ================= ページ（⚪︎⚪︎⚫︎）：カードはページごと、お気に入りは共通 ================= */
const PAGES_KEY = "myChromeHome.pages";
const MAX_PAGES = 8;
let pageCount = 1;
let currentPage = 0;
let pageTitles = [];
try {
    const saved = JSON.parse(localStorage.getItem(PAGES_KEY) || "{}");
    if (Array.isArray(saved.titles)) pageTitles = saved.titles.map((t) => String(t || "").slice(0, 20));
    pageCount = Math.min(MAX_PAGES, Math.max(1, Math.floor(Number(saved.count)) || 1));
    currentPage = Math.min(pageCount - 1, Math.max(0, Math.floor(Number(saved.current)) || 0));
} catch { /* 無視 */ }
pageCount = Math.max(pageCount, Math.min(MAX_PAGES, Math.max(0, ...homeWidgets.map((widget) => (widget.page || 0) + 1))));

function savePages() {
    try { localStorage.setItem(PAGES_KEY, JSON.stringify({ count: pageCount, current: currentPage, titles: pageTitles })); } catch { /* 無視 */ }
}

function goToPage(index) {
    currentPage = Math.min(pageCount - 1, Math.max(0, index));
    savePages();
    renderHomeWidgets();
    renderPageDots();
}

const PAGE_ICONS = ["m21.743 12.331-9-10c-.379-.422-1.107-.422-1.486 0l-9 10a.998.998 0 0 0-.17 1.076c.16.361.518.593.913.593h2v7a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-4h4v4a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-7h2a.998.998 0 0 0 .743-1.669z", "M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm3 13-8 2 2-8 8-2-2 8z", "M21.947 9.179a1.001 1.001 0 0 0-.868-.676l-5.701-.453-2.467-5.461a.998.998 0 0 0-1.822-.001L8.622 8.05l-5.701.453a1 1 0 0 0-.619 1.713l4.213 4.107-1.49 6.452a1 1 0 0 0 1.53 1.057L12 18.202l5.445 3.63a1.001 1.001 0 0 0 1.517-1.106l-1.829-6.4 4.536-4.082c.297-.268.406-.686.278-1.065z", "M20.205 4.791a5.938 5.938 0 0 0-4.209-1.754A5.906 5.906 0 0 0 12 4.595a5.904 5.904 0 0 0-3.996-1.558 5.942 5.942 0 0 0-4.213 1.758c-2.353 2.363-2.352 6.059.002 8.412L12 21.414l8.207-8.207c2.354-2.353 2.355-6.049-.002-8.416z", "M19 10.132v-6c0-1.103-.897-2-2-2H7c-1.103 0-2 .897-2 2V22l7-4.666L19 22V10.132z", "M20 5h-9.586L8.707 3.293A.997.997 0 0 0 8 3H4c-1.103 0-2 .897-2 2v14c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V7c0-1.103-.897-2-2-2z", "M6 18.573c2.206 0 4-1.794 4-4V4.428L19 7.7v7.43a3.953 3.953 0 0 0-2-.557c-2.206 0-4 1.794-4 4s1.794 4 4 4 4-1.794 4-4V7a.998.998 0 0 0-.658-.939l-11-4A.999.999 0 0 0 8 3v8.13a3.953 3.953 0 0 0-2-.557c-2.206 0-4 1.794-4 4s1.794 4 4 4z", "M17.168 8H13l.806-4.835A1 1 0 0 0 12.819 2H7.667a1 1 0 0 0-.986.835l-1.667 10A1 1 0 0 0 6 14h4v8l8.01-12.459A1 1 0 0 0 17.168 8z"];
const PAGE_DEFAULT_TITLES = ["Home", "Initial site"];
function pageTitle(index) { return (pageTitles[index] || "").trim() || PAGE_DEFAULT_TITLES[index] || `ページ ${index + 1}`; }
function pageIconSvg(index) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="${PAGE_ICONS[index % PAGE_ICONS.length]}"/></svg>`;
}

function addPage() {
    if (pageCount >= MAX_PAGES) return;
    const entered = window.prompt("新しいページのタイトル（空でもOK）", "");
    if (entered === null) return;
    pageTitles[pageCount] = entered.trim().slice(0, 20);
    pageCount += 1;
    goToPage(pageCount - 1);
}

function deleteCurrentPage() {
    if (pageCount <= 1) return;
    pageTitles.splice(currentPage, 1);
    for (const widget of homeWidgets.filter((entry) => (entry.page || 0) === currentPage)) trashWidget(widget.id);
    for (const widget of homeWidgets) if ((widget.page || 0) > currentPage) widget.page -= 1;
    saveHomeWidgets();
    pageCount -= 1;
    goToPage(Math.min(currentPage, pageCount - 1));
}

function renderPageDots() {
    const nav = $("#pageDots");
    nav.replaceChildren();
    for (let index = 0; index < pageCount; index += 1) {
        const dot = widgetElement("button", `page-dot${index === currentPage ? " is-current" : ""}`);
        dot.type = "button";
        dot.title = `ページ ${index + 1}`;
        dot.setAttribute("aria-label", `ページ ${index + 1}`);
        dot.setAttribute("aria-current", String(index === currentPage));
        dot.addEventListener("click", () => goToPage(index));
        nav.append(dot);
    }
    const add = widgetElement("button", "page-dot page-add", "＋");
    add.type = "button";
    add.title = "ページを追加";
    add.setAttribute("aria-label", "ページを追加");
    add.hidden = pageCount >= MAX_PAGES;
    add.addEventListener("click", addPage);
    nav.append(add);
    renderPageTabs();
    const label = $("#pageSettingsInfo");
    if (label) label.textContent = `${pageTitle(currentPage)}（${currentPage + 1} / ${pageCount}）`;
    const del = $("#pageDeleteButton");
    if (del) del.disabled = pageCount <= 1;
    const addBtn = $("#pageAddButton");
    if (addBtn) addBtn.disabled = pageCount >= MAX_PAGES;
}

function trashPage(index) {
    if (pageCount <= 1 || index < 0 || index >= pageCount) return;
    const widgets = homeWidgets.filter((w) => (w.page || 0) === index);
    const previousWidgets = homeWidgets;
    homeWidgets = homeWidgets.filter((w) => (w.page || 0) !== index).map((w) => ((w.page || 0) > index ? { ...w, page: w.page - 1 } : w));
    if (!saveHomeWidgets()) { homeWidgets = previousWidgets; return; }
    trashItems.push({ tid: trashId(), kind: "page", at: Date.now(), payload: { title: pageTitle(index), widgets } });
    saveTrash();
    pageTitles.splice(index, 1);
    pageCount -= 1;
    currentPage = Math.min(currentPage > index ? currentPage - 1 : currentPage, pageCount - 1);
    savePages();
    renderHomeWidgets();
    renderPageDots();
    bumpTrash();
}

function enablePageTabDrag(tab, index) {
    tab.addEventListener("pointerdown", (event) => {
        if (event.button !== 0 || pageCount <= 1) return;
        const startX = event.clientX, startY = event.clientY;
        let ghost = null;
        const move = (e) => {
            if (!ghost) {
                if (Math.hypot(e.clientX - startX, e.clientY - startY) < 7) return;
                ghost = tab.cloneNode(true);
                ghost.classList.add("page-tab-ghost");
                document.body.append(ghost);
                tab.classList.add("is-dragging");
            }
            ghost.style.left = `${e.clientX - 20}px`;
            ghost.style.top = `${e.clientY - 15}px`;
            setTrashHot(isOverTrash(e.clientX, e.clientY));
        };
        const up = (e) => {
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
            window.removeEventListener("pointercancel", up);
            if (!ghost) return;
            ghost.remove();
            tab.classList.remove("is-dragging");
            setTrashHot(false);
            tab.addEventListener("click", (c) => c.stopImmediatePropagation(), { capture: true, once: true });
            if (e.type === "pointerup" && isOverTrash(e.clientX, e.clientY)) trashPage(index);
        };
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
        window.addEventListener("pointercancel", up);
    });
}

function renderPageTabs() {
    const nav = $("#pageTabs");
    if (!nav) return;
    nav.replaceChildren();
    for (let index = 0; index < pageCount; index += 1) {
        const tab = widgetElement("button", `page-tab${index === currentPage ? " is-current" : ""}`);
        tab.type = "button";
        tab.title = index === currentPage ? "ダブルクリックでタイトルを変更" : pageTitle(index);
        tab.setAttribute("aria-current", String(index === currentPage));
        const num = widgetElement("span", "page-tab-num");
        num.innerHTML = pageIconSvg(index);
        const label = widgetElement("span", "page-tab-label", pageTitle(index));
        tab.append(num, label);
        tab.addEventListener("click", () => { if (index !== currentPage) goToPage(index); });
        enablePageTabDrag(tab, index);
        tab.addEventListener("dblclick", () => {
            const entered = window.prompt("ページのタイトル", pageTitles[index] || "");
            if (entered === null) return;
            pageTitles[index] = entered.trim().slice(0, 20);
            savePages();
            renderPageDots();
        });
        nav.append(tab);
    }
    if (pageCount < MAX_PAGES) {
        const add = widgetElement("button", "page-tab page-tab-add", "＋");
        add.type = "button";
        add.title = "ページを追加";
        add.setAttribute("aria-label", "ページを追加");
        add.addEventListener("click", addPage);
        nav.append(add);
    }
    nav.querySelector(".is-current")?.scrollIntoView?.({ inline: "nearest", block: "nearest" });
}

$("#pageAddButton").addEventListener("click", addPage);
$("#pageDeleteButton").addEventListener("click", () => {
    if (pageCount <= 1) return;
    if (window.confirm(`ページ ${currentPage + 1} を削除しますか？ このページのカードはゴミ箱に入ります。`)) deleteCurrentPage();
});
document.addEventListener("keydown", (event) => {
    if (!event.altKey || event.target.closest?.("input, textarea, select")) return;
    if (event.key === "ArrowLeft") { event.preventDefault(); goToPage(currentPage - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); goToPage(currentPage + 1); }
});

function readWidgetData(widgetId, key, fallback) {
    try {
        const saved = localStorage.getItem(`myChromeHome.widget.${widgetId}.${key}`);
        return saved === null ? fallback : JSON.parse(saved);
    } catch (error) {
        console.error("カードのデータを読み込めませんでした。", error);
        return fallback;
    }
}

function saveWidgetData(widgetId, key, value) {
    try {
        localStorage.setItem(`myChromeHome.widget.${widgetId}.${key}`, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error("カードのデータを保存できませんでした。", error);
        setPlayerMessage("カードのデータを保存できませんでした。ブラウザーの保存領域を確認してください。", true);
        return false;
    }
}

function widgetElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

const HOME_WIDGET_POSITION_GAP = 12;

function getHomeWidgetWidth(widget) {
    const maxWidth = Math.max(160, document.documentElement.clientWidth - HOME_WIDGET_POSITION_GAP * 2);
    if (widget.type === IMAGE_WIDGET_TYPE) {
        return Math.min(Math.max(160, Number(widget.width) || 360), maxWidth);
    }
    const widthBySize = { small: 320, medium: 660, large: 1000 };
    return Math.min(widthBySize[widget.size] || widthBySize.medium, maxWidth);
}

function homeWidgetRectsOverlap(first, second) {
    return first.x < second.x + second.width + HOME_WIDGET_POSITION_GAP &&
        first.x + first.width + HOME_WIDGET_POSITION_GAP > second.x &&
        first.y < second.y + second.height + HOME_WIDGET_POSITION_GAP &&
        first.y + first.height + HOME_WIDGET_POSITION_GAP > second.y;
}

function homeWidgetPositionIsFree(position, size, placed) {
    const candidate = { ...position, ...size };
    return !placed.some((entry) => homeWidgetRectsOverlap(candidate, entry));
}

function updateHomeWidgetScale(grid) {
    const cards = [...grid.querySelectorAll(".home-widget")];
    const totalArea = cards.reduce((area, card) => area + card.offsetWidth * card.offsetHeight, 0);
    const viewportArea = document.documentElement.clientWidth * document.documentElement.clientHeight;
    const scale = totalArea > 0 ? Math.min(1, Math.sqrt(viewportArea * 0.72 / totalArea)) : 1;
    for (const card of cards) card.style.transform = `scale(${scale})`;
    grid.dataset.widgetScale = String(scale);
    return scale;
}

function moveHomeWidgetAlongAxis(current, target, size, placed, axis) {
    const start = current[axis];
    const destination = target[axis];
    if (start === destination) return current;

    const otherAxis = axis === "x" ? "y" : "x";
    const candidateAt = (progress) => ({
        ...current,
        [axis]: start + (destination - start) * progress,
        [otherAxis]: current[otherAxis]
    });
    if (homeWidgetPositionIsFree(candidateAt(1), size, placed)) return candidateAt(1);

    let freeProgress = 0;
    let blockedProgress = 1;
    for (let step = 0; step < 14; step += 1) {
        const progress = (freeProgress + blockedProgress) / 2;
        if (homeWidgetPositionIsFree(candidateAt(progress), size, placed)) freeProgress = progress;
        else blockedProgress = progress;
    }
    return candidateAt(freeProgress);
}

function resolveHomeWidgetDragPosition(current, target, size, placed) {
    if (homeWidgetPositionIsFree(target, size, placed)) return target;

    const horizontalThenVertical = moveHomeWidgetAlongAxis(current, target, size, placed, "x");
    const horizontalThenVerticalResult = moveHomeWidgetAlongAxis(
        horizontalThenVertical,
        target,
        size,
        placed,
        "y"
    );
    const verticalThenHorizontal = moveHomeWidgetAlongAxis(current, target, size, placed, "y");
    const verticalThenHorizontalResult = moveHomeWidgetAlongAxis(
        verticalThenHorizontal,
        target,
        size,
        placed,
        "x"
    );
    const candidates = [horizontalThenVerticalResult, verticalThenHorizontalResult];
    const best = candidates.reduce((result, candidate) => {
        const distance = Math.hypot(candidate.x - target.x, candidate.y - target.y);
        return distance < result.distance ? { position: candidate, distance } : result;
    }, { position: current, distance: Infinity }).position;
    if (homeWidgetPositionIsFree(best, size, placed)) return best;
    return findFreeHomeWidgetPosition(target, size, placed);
}

function clampHomeWidgetPosition(position, size) {
    return {
        x: Math.max(0, Math.min(document.documentElement.clientWidth - size.width, position.x)),
        y: Math.max(0, Math.min(document.documentElement.clientHeight - size.height, position.y))
    };
}

function findFreeHomeWidgetPosition(target, size, placed) {
    const preferred = clampHomeWidgetPosition(target, size);
    if (homeWidgetPositionIsFree(preferred, size, placed)) return preferred;

    const maxX = Math.max(0, document.documentElement.clientWidth - size.width);
    const maxY = Math.max(0, document.documentElement.clientHeight - size.height);
    const xCandidates = new Set([preferred.x, 0, maxX]);
    const yCandidates = new Set([preferred.y, 0, maxY]);
    for (const card of placed) {
        xCandidates.add(Math.max(0, card.x - size.width - HOME_WIDGET_POSITION_GAP));
        xCandidates.add(Math.min(maxX, card.x + card.width + HOME_WIDGET_POSITION_GAP));
        yCandidates.add(Math.max(0, card.y - size.height - HOME_WIDGET_POSITION_GAP));
        yCandidates.add(Math.min(maxY, card.y + card.height + HOME_WIDGET_POSITION_GAP));
    }

    const candidates = [];
    for (const y of yCandidates) {
        for (const x of xCandidates) {
            const position = { x, y };
            if (homeWidgetPositionIsFree(position, size, placed)) {
                candidates.push(position);
            }
        }
    }
    if (candidates.length) {
        return candidates.reduce((nearest, position) => {
            const distance = Math.hypot(position.x - preferred.x, position.y - preferred.y);
            return distance < nearest.distance ? { position, distance } : nearest;
        }, { position: candidates[0], distance: Infinity }).position;
    }

    for (let y = 0; y <= maxY; y += 16) {
        for (let x = 0; x <= maxX; x += 16) {
            const position = { x, y };
            if (homeWidgetPositionIsFree(position, size, placed)) return position;
        }
    }
    return preferred;
}

function updateHomeWidgetCanvasHeight(grid) {
    grid.style.height = `${document.documentElement.clientHeight}px`;
}

function normalizeHomeWidgetPositions(grid, widgets) {
    updateHomeWidgetScale(grid);
    const placed = [];
    for (const widget of widgets) {
        const card = grid.querySelector(`[data-widget-id="${CSS.escape(widget.id)}"]`);
        if (!card) continue;
        const bounds = card.getBoundingClientRect();
        const size = { width: bounds.width, height: bounds.height };
        const requestedPosition = widget.position &&
            Number.isFinite(widget.position.x) && Number.isFinite(widget.position.y)
            ? widget.position
            : { x: 24, y: 100 };
        const position = findFreeHomeWidgetPosition(requestedPosition, size, placed);
        card.style.left = `${position.x}px`;
        card.style.top = `${position.y}px`;
        placed.push({ ...position, ...size });
    }
    updateHomeWidgetCanvasHeight(grid);
}

function renderHomeWidgets() {
    const section = $("#homeWidgets");
    const grid = $("#homeWidgetGrid");
    widgetCardResizeObserver?.disconnect();
    for (const interval of widgetTimerIntervals.values()) clearInterval(interval);
    widgetTimerIntervals.clear();
    for (const url of widgetImageUrls.values()) URL.revokeObjectURL(url);
    widgetImageUrls.clear();
    grid.replaceChildren();
    const pageWidgets = homeWidgets.filter((entry) => (entry.page || 0) === currentPage);
    section.hidden = pageWidgets.length === 0;
    grid.style.height = `${document.documentElement.clientHeight}px`;
    grid.style.top = "0";

    const typeNames = {
        custom: "カスタム",
        weather: "天気",
        calendar: "カレンダー",
        memo: "メモ",
        timer: "集中タイマー",
        links: "お気に入り",
        textGenerator: "ひとことメーカー",
        action: "アクション",
        mood: "気分チェックイン",
        image: "画像"
    };

    for (const widget of pageWidgets) {
        const card = widgetElement("article", `home-widget size-${widget.size}`);
        card.dataset.widgetId = widget.id;
        card.dataset.widgetType = widget.type;
        card.style.width = `${getHomeWidgetWidth(widget)}px`;
        card.style.left = `${Math.max(0, Number(widget.position?.x) || 0)}px`;
        card.style.top = `${Number.isFinite(widget.position?.y) ? widget.position.y : 100}px`;
        const header = widgetElement("header", "home-widget-header");
        const dragHandle = widgetElement("button", "widget-drag-handle", "⠿");
        dragHandle.type = "button";
        dragHandle.title = "ドラッグして好きな場所に配置";
        dragHandle.setAttribute("aria-label", `${typeNames[widget.type]}カードをドラッグして好きな場所に配置`);
        const savedGenerator = widget.type === "textGenerator"
            ? readWidgetData(widget.id, "generator", {})
            : {};
        const generatorTitle = typeof savedGenerator?.title === "string" ? savedGenerator.title.trim() : "";
        const customData = widget.type === "custom" ? readWidgetData(widget.id, "custom", {}) : {};
        const customTitle = typeof customData?.title === "string" ? customData.title.trim() : "";
        const title = widgetElement("h3", "", generatorTitle || customTitle || typeNames[widget.type]);
        const controls = widgetElement("div", "widget-card-controls");
        const isFixedImage = widget.type === IMAGE_WIDGET_TYPE;
        const sizeButton = widgetElement("button", "widget-control-button", widget.size === "small" ? "↔" : widget.size === "medium" ? "⇔" : "⤢");
        sizeButton.type = "button";
        sizeButton.title = "カードの幅を変更";
        sizeButton.setAttribute("aria-label", `${typeNames[widget.type]}カードの幅を変更`);
        sizeButton.hidden = isFixedImage;
        sizeButton.addEventListener("click", () => {
            const sizes = ["small", "medium", "large"];
            const previousSize = widget.size;
            widget.size = sizes[(sizes.indexOf(widget.size) + 1) % sizes.length];
            if (!saveHomeWidgets()) {
                widget.size = previousSize;
                return;
            }
            renderHomeWidgets();
        });
        const removeButton = widgetElement("button", "widget-control-button widget-remove-button", "×");
        removeButton.type = "button";
        removeButton.title = "ゴミ箱へ";
        removeButton.setAttribute("aria-label", `${typeNames[widget.type]}カードをホームから削除`);
        removeButton.addEventListener("click", () => trashWidget(widget.id));
        controls.append(sizeButton, removeButton);
        if (isFixedImage) {
            card.style.setProperty("--image-card-width", `${Math.max(160, Number(widget.width) || 360)}px`);
            card.style.setProperty("--image-card-height", `${Math.max(120, Number(widget.height) || 240)}px`);
        }
        header.append(dragHandle, title, controls);
        const content = widgetElement("div", "home-widget-content");

        if (widget.type === "weather") renderWeatherWidget(widget, content);
        if (widget.type === "calendar") renderCalendarWidget(widget, content);
        if (widget.type === "memo") renderMemoWidget(widget, content);
        if (widget.type === "timer") renderTimerWidget(widget, content);
        if (widget.type === "links") renderLinksWidget(content);
        if (widget.type === "custom") renderCustomWidget(widget, content, title);
        if (widget.type === "textGenerator") renderTextGeneratorWidget(widget, content);
        if (widget.type === "action") renderActionWidget(widget, content);
        if (widget.type === "mood") renderMoodWidget(widget, content);
        if (widget.type === IMAGE_WIDGET_TYPE) renderImageWidget(widget, card, content);
        card.append(header, content);

        let dragPointerId = null;
        let dragOffsetX = 0;
        let dragOffsetY = 0;
        let savedPosition = null;
        const finishDrag = (event, cancelled = false) => {
            if (dragPointerId !== event.pointerId) return;
            dragPointerId = null;
            card.classList.remove("is-dragging");
            const dropOnTrash = !cancelled && isOverTrash(event.clientX, event.clientY);
            setTrashHot(false);
            if (dropOnTrash) {
                trashWidget(widget.id);
                return;
            }
            if (cancelled && savedPosition) {
                widget.position = savedPosition;
                card.style.left = `${savedPosition.x}px`;
                card.style.top = `${savedPosition.y}px`;
            } else {
                const bounds = card.getBoundingClientRect();
                const canvasBounds = grid.getBoundingClientRect();
                widget.position = {
                    x: bounds.left - canvasBounds.left,
                    y: bounds.top - canvasBounds.top
                };
                saveHomeWidgets();
            }
            updateHomeWidgetCanvasHeight(grid);
        };
        dragHandle.addEventListener("pointerdown", (event) => {
            if (event.button !== 0 || dragPointerId !== null) return;
            event.preventDefault();
            dragPointerId = event.pointerId;
            dragOffsetX = event.clientX - card.getBoundingClientRect().left;
            dragOffsetY = event.clientY - card.getBoundingClientRect().top;
            const bounds = card.getBoundingClientRect();
            const canvasBounds = grid.getBoundingClientRect();
            savedPosition = {
                x: bounds.left - canvasBounds.left,
                y: bounds.top - canvasBounds.top
            };
            dragHandle.setPointerCapture(event.pointerId);
            card.classList.add("is-dragging");
        });
        dragHandle.addEventListener("pointermove", (event) => {
            if (dragPointerId !== event.pointerId) return;
            const canvasBounds = grid.getBoundingClientRect();
            const targetPosition = {
                x: event.clientX - canvasBounds.left - dragOffsetX,
                y: event.clientY - canvasBounds.top - dragOffsetY
            };
            const boundedTarget = clampHomeWidgetPosition(targetPosition, {
                width: card.getBoundingClientRect().width,
                height: card.getBoundingClientRect().height
            });
            const occupied = [...grid.querySelectorAll(".home-widget")]
                .filter((otherCard) => otherCard !== card)
                .map((otherCard) => {
                    const bounds = otherCard.getBoundingClientRect();
                    return {
                        x: bounds.left - canvasBounds.left,
                        y: bounds.top - canvasBounds.top,
                        width: bounds.width,
                        height: bounds.height
                    };
                });
            const nextPosition = resolveHomeWidgetDragPosition(
                {
                    x: card.getBoundingClientRect().left - canvasBounds.left,
                    y: card.getBoundingClientRect().top - canvasBounds.top
                },
                boundedTarget,
                {
                    width: card.getBoundingClientRect().width,
                    height: card.getBoundingClientRect().height
                },
                occupied
            );
            setTrashHot(isOverTrash(event.clientX, event.clientY));
            widget.position = nextPosition;
            card.style.left = `${Math.round(nextPosition.x)}px`;
            card.style.top = `${Math.round(nextPosition.y)}px`;
            updateHomeWidgetCanvasHeight(grid);
        });
        dragHandle.addEventListener("pointerup", (event) => finishDrag(event));
        dragHandle.addEventListener("pointercancel", (event) => finishDrag(event, true));
        dragHandle.addEventListener("lostpointercapture", (event) => finishDrag(event));
        grid.append(card);
    }

    normalizeHomeWidgetPositions(grid, pageWidgets);
    widgetCardResizeObserver = new ResizeObserver(() => normalizeHomeWidgetPositions(grid, pageWidgets));
    grid.querySelectorAll(".home-widget").forEach((card) => widgetCardResizeObserver.observe(card));
}

function renderFavoriteTemplates() {
    const grid = $("#favoriteTemplateGrid");
    if (!grid) return;
    const query = $("#favoriteTemplateSearch").value.trim().toLocaleLowerCase("ja");
    const activeCategory = $(".template-filter.is-active")?.dataset.templateFilter || "all";
    grid.replaceChildren();
    const templates = FAVORITE_TEMPLATES.filter((template) => {
        const matchesCategory = activeCategory === "all" || template.tags.includes(activeCategory);
        const matchesSearch = !query || `${template.name} ${template.url}`.toLocaleLowerCase("ja").includes(query);
        return matchesCategory && matchesSearch;
    });
    if (!templates.length) {
        grid.append(widgetElement("p", "favorite-template-empty", "見つからないみたい。検索を変えてみてね。"));
        return;
    }
    for (const template of templates) {
        const existing = favorites.some((favorite) => {
            try {
                return new URL(favorite.url).hostname === new URL(template.url).hostname;
            } catch {
                return false;
            }
        });
        const button = widgetElement("button", `favorite-template-card${existing ? " is-added" : ""}`);
        button.type = "button";
        button.disabled = existing;
        button.title = existing ? `${template.name}は追加済み` : `${template.name}をお気に入りに追加`;
        const templateIcon = widgetElement("span", "favorite-template-icon", template.icon);
        mountSiteIcon(templateIcon, template.url);
        button.append(
            templateIcon,
            widgetElement("span", "favorite-template-name", template.name),
            widgetElement("span", "favorite-template-action", existing ? "✓" : "＋")
        );
        button.addEventListener("click", () => {
            if (favorites.length >= 40) {
                $("#widgetPickerFeedback").textContent = "お気に入りは40件まで登録できます。";
                return;
            }
            const favorite = {
                id: crypto.randomUUID(),
                icon: template.icon,
                name: template.name,
                url: template.url,
                siteIcon: true
            };
            favorites.push(favorite);
            if (!saveFavorites()) {
                favorites.pop();
                $("#widgetPickerFeedback").textContent = "お気に入りを保存できませんでした。";
                return;
            }
            renderFavorites();
            renderHomeWidgets();
            renderFavoriteTemplates();
            $("#widgetPickerFeedback").textContent = `${template.name}をお気に入りに追加しました。`;
        });
        grid.append(button);
    }
}

function openWidgetPicker() {
    $("#widgetPickerFeedback").textContent = "";
    $("#favoriteTemplateSearch").value = "";
    $("#widgetPickerDialog").querySelectorAll("[data-template-filter]").forEach((filter) => {
        const selected = filter.dataset.templateFilter === "all";
        filter.classList.toggle("is-active", selected);
        filter.setAttribute("aria-pressed", String(selected));
    });
    renderFavoriteTemplates();
    $("#widgetPickerDialog").showModal();
}

async function loadWeather(city, result, status, requestId, isLatestRequest) {
    status.textContent = "天気を調べています…";
    status.classList.remove("is-error");
    try {
        const geocodeUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
        geocodeUrl.search = new URLSearchParams({ name: city, count: "1", language: "ja", format: "json" });
        const geocodeResponse = await fetch(geocodeUrl);
        if (!geocodeResponse.ok) throw new Error(`地名を検索できませんでした (${geocodeResponse.status})`);
        const location = (await geocodeResponse.json()).results?.[0];
        if (!location) throw new Error("市区町村が見つかりませんでした。別の表記でお試しください。");
        if (!isLatestRequest(requestId)) return;

        const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
        forecastUrl.search = new URLSearchParams({
            latitude: String(location.latitude),
            longitude: String(location.longitude),
            current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
            hourly: "temperature_2m,precipitation_probability,weather_code",
            daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset",
            forecast_days: "1",
            timezone: location.timezone || "auto"
        });
        const forecastResponse = await fetch(forecastUrl);
        if (!forecastResponse.ok) throw new Error(`天気を取得できませんでした (${forecastResponse.status})`);
        const weather = await forecastResponse.json();
        const current = weather.current;
        if (!current) throw new Error("天気情報が見つかりませんでした。");
        if (!isLatestRequest(requestId)) return;
        const daily = weather.daily;
        const currentPanel = widgetElement("div", "weather-current");
        const icon = weatherIcon(current.weather_code, "weather-symbol");
        icon.setAttribute("aria-hidden", "true");
        const temperature = widgetElement("strong", "weather-temperature", `${Math.round(current.temperature_2m)}°`);
        const summary = widgetElement("div", "weather-summary");
        summary.append(
            widgetElement("span", "weather-description", weatherDescription(current.weather_code)),
            widgetElement("span", "weather-high-low", daily?.temperature_2m_max?.[0] !== undefined
                ? `最高 ${Math.round(daily.temperature_2m_max[0])}°　最低 ${Math.round(daily.temperature_2m_min[0])}°`
                : "")
        );
        currentPanel.append(icon, temperature, summary);

        const metrics = widgetElement("div", "weather-metrics");
        for (const [label, value, symbol] of [
            ["体感", `${Math.round(current.apparent_temperature)}°`, "◉"],
            ["湿度", `${current.relative_humidity_2m}%`, "◌"],
            ["風速", `${Math.round(current.wind_speed_10m)} km/h`, "↗"]
        ]) {
            const metric = widgetElement("div", "weather-metric");
            metric.append(
                widgetElement("span", "weather-metric-icon", symbol),
                widgetElement("span", "weather-metric-label", label),
                widgetElement("strong", "weather-metric-value", value)
            );
            metrics.append(metric);
        }
        if (daily?.sunrise?.[0] && daily?.sunset?.[0]) {
            const daylight = widgetElement("div", "weather-daylight");
            daylight.append(
                (() => { const e = widgetElement("span", "", `日の出 ${daily.sunrise[0].slice(11, 16)}`); e.prepend(lhIcon("sun", "inline")); return e; })(),
                (() => { const e = widgetElement("span", "", `日の入り ${daily.sunset[0].slice(11, 16)}`); e.prepend(lhIcon("moon", "inline")); return e; })()
            );
            metrics.append(daylight);
        }

        const nowHour = String(weather.current.time || "").slice(0, 13);
        const startIndex = Math.max(0, weather.hourly?.time?.findIndex((hour) => hour.slice(0, 13) >= nowHour) ?? 0);
        const hourly = widgetElement("div", "weather-hourly");
        for (const index of (weather.hourly?.time || []).slice(startIndex, startIndex + 6).map((_, offset) => startIndex + offset)) {
            const hour = widgetElement("div", "weather-hour");
            hour.append(
                widgetElement("span", "weather-hour-time", weather.hourly.time[index].slice(11, 16)),
                weatherIcon(weather.hourly.weather_code[index], "weather-hour-icon"),
                widgetElement("strong", "weather-hour-temperature", `${Math.round(weather.hourly.temperature_2m[index])}°`),
                (() => { const e = widgetElement("span", "weather-hour-rain", `${weather.hourly.precipitation_probability[index] ?? 0}%`); e.prepend(lhIcon("drop", "inline")); return e; })()
            );
            hourly.append(hour);
        }
        result.replaceChildren(currentPanel, metrics, hourly);
        status.textContent = `${location.name}${location.admin1 ? ` · ${location.admin1}` : ""}　${new Date().toLocaleTimeString(uiLocale(), { hour: "2-digit", minute: "2-digit" })} 更新`;
        status.classList.remove("is-error");
    } catch (error) {
        if (!isLatestRequest(requestId)) return;
        console.error("天気カードを更新できませんでした。", error);
        status.textContent = error.message || "天気を更新できませんでした。";
        status.classList.add("is-error");
    }
}

function weatherDescription(code) {
    if (code === 0) return "快晴";
    if ([1, 2].includes(code)) return "晴れ";
    if (code === 3) return "くもり";
    if ([45, 48].includes(code)) return "霧";
    if ([51, 53, 55, 56, 57].includes(code)) return "霧雨";
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "雨";
    if ([71, 73, 75, 77, 85, 86].includes(code)) return "雪";
    if ([95, 96, 99].includes(code)) return "雷雨";
    return "天気情報";
}

function weatherIcon(code, className = "") {
    let name = "rain";
    if (code === 0) name = "sun";
    else if ([1, 2, 3, 45, 48].includes(code)) name = "cloud";
    else if ([71, 73, 75, 77, 85, 86].includes(code)) name = "snow";
    else if ([95, 96, 99].includes(code)) name = "storm";
    return lhIcon(name, className);
}

function renderWeatherWidget(widget, content) {
    const form = widgetElement("form", "widget-city-form");
    const cityInput = widgetElement("input", "widget-input");
    cityInput.type = "text";
    cityInput.maxLength = 60;
    cityInput.placeholder = "市区町村を入力（例：横浜市）";
    cityInput.value = readWidgetData(widget.id, "city", "");
    cityInput.setAttribute("aria-label", "天気を表示する市区町村");
    const submit = widgetElement("button", "widget-action-button", "天気を見る");
    submit.type = "submit";
    submit.setAttribute("aria-label", "入力した市区町村の天気を見る");
    const refresh = widgetElement("button", "widget-control-button weather-refresh", "↻");
    refresh.type = "button";
    refresh.title = "天気を更新";
    refresh.setAttribute("aria-label", "天気を更新");
    form.append(cityInput, submit, refresh);
    const result = widgetElement("div", "weather-result");
    const status = widgetElement("p", "widget-status", "");
    let latestRequest = 0;
    const refreshWeather = () => {
        const city = cityInput.value.trim();
        if (!city) {
            cityInput.focus();
            return;
        }
        saveWidgetData(widget.id, "city", city);
        const requestId = ++latestRequest;
        result.replaceChildren(widgetElement("p", "weather-loading", "空模様を確認しています…"));
        loadWeather(city, result, status, requestId, (id) => id === latestRequest);
    };
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        refreshWeather();
    });
    refresh.addEventListener("click", refreshWeather);
    content.append(form, result, status);
    if (cityInput.value) {
        refreshWeather();
    } else {
        const empty = widgetElement("div", "weather-empty");
        empty.append(
            (() => { const e = widgetElement("span", "weather-empty-icon"); e.append(lhIcon("cloud")); return e; })(),
            widgetElement("span", "weather-empty-copy", "街の名前を入れると、今日の空模様をお届けします。")
        );
        result.append(empty);
        status.textContent = "位置情報は使わず、入力した地域の予報だけを取得します。";
    }
}

const MEMO_COLORS = [
    { id: "silver", label: "シルバー", color: "#dce4ef" },
    { id: "rose", label: "ローズ", color: "#ffb8cf" },
    { id: "mint", label: "ミント", color: "#a9e7c3" },
    { id: "sky", label: "スカイ", color: "#a9d8ff" },
    { id: "lavender", label: "ラベンダー", color: "#cbb7ff" },
    { id: "peach", label: "ピーチ", color: "#ffc99f" },
    { id: "lemon", label: "レモン", color: "#f5e58a" },
    { id: "ice", label: "アイスブルー", color: "#a9e8e8" }
];

function escapeMemoText(value) {
    const fragment = document.createDocumentFragment();
    const lines = String(value).split(/\r?\n/u);
    lines.forEach((line, index) => {
        if (index) fragment.append(document.createElement("br"));
        fragment.append(document.createTextNode(line));
    });
    const container = document.createElement("div");
    container.append(fragment);
    return container.innerHTML;
}

/* メモの編集欄の中のリンク：リンクの文字そのものをクリックしたときだけ、新しいタブで開く。
   リンクでない文字や行の空きをクリックしても開かない／文字を選んでいるときも開かない／Alt+クリックはリンクの文字を編集したいとき用 */
function openMemoLinkOnClick(event) {
    const link = event.target?.closest?.("a[href]");
    if (!link || !event.currentTarget.contains(link)) return;
    if (event.altKey || event.button !== 0) return;
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed) return;
    const href = link.href;
    if (!isSafeUrl(href)) return;
    event.preventDefault();
    window.open(href, "_blank", "noopener,noreferrer");
}

function sanitizeMemoHTML(value) {
    const parsed = new DOMParser().parseFromString(`<body>${value}</body>`, "text/html");
    const allowed = new Set(["B", "STRONG", "I", "EM", "U", "S", "UL", "OL", "LI", "P", "BR", "A", "BLOCKQUOTE", "H2", "H3", "CODE", "PRE", "SPAN", "DIV", "FONT"]);
    const safeCssColor = (value) => /^(#[\da-f]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\))$/iu.test(value.trim())
        ? value.trim()
        : "";
    const cleanChildren = (source, target) => {
        for (const child of source.childNodes) {
            if (child.nodeType === Node.TEXT_NODE) {
                target.append(document.createTextNode(child.textContent || ""));
                continue;
            }
            if (child.nodeType !== Node.ELEMENT_NODE) continue;
            const tag = child.tagName;
            if (!allowed.has(tag)) {
                cleanChildren(child, target);
                continue;
            }
            const outputTag = tag === "DIV" ? "p" : tag === "FONT" ? "span" : tag.toLowerCase();
            const element = document.createElement(outputTag);
            if (tag === "A") {
                const href = child.getAttribute("href") || "";
                if (!isSafeUrl(href)) {
                    cleanChildren(child, target);
                    continue;
                }
                element.href = new URL(href).href;
                element.target = "_blank";
                element.rel = "noopener noreferrer";
            }
            if (tag === "SPAN" || tag === "FONT") {
                const color = safeCssColor(child.style.color || child.getAttribute("color") || "");
                const highlight = safeCssColor(child.style.backgroundColor || "");
                const fontSize = child.style.fontSize.match(/^(?:[8-9]|1\d|2\d|3\d|4\d)px$/u)?.[0] ||
                    (tag === "FONT" ? ({ "1": "12px", "2": "14px", "3": "16px", "4": "20px", "5": "24px", "6": "28px", "7": "32px" }[child.getAttribute("size")] || "") : "");
                if (color) element.style.color = color;
                if (highlight) element.style.backgroundColor = highlight;
                if (fontSize) element.style.fontSize = fontSize;
            }
            if (["P", "H2", "H3", "BLOCKQUOTE", "DIV"].includes(tag)) {
                const alignment = child.style.textAlign || child.getAttribute("align") || "";
                if (["left", "center", "right", "justify"].includes(alignment)) {
                    element.style.textAlign = alignment;
                }
            }
            cleanChildren(child, element);
            target.append(element);
        }
    };
    const output = document.createElement("div");
    cleanChildren(parsed.body, output);
    return output.innerHTML;
}

function normalizeMemoNotes(widgetId) {
    const stored = readWidgetData(widgetId, "memo", null);
    if (stored && typeof stored === "object" && Array.isArray(stored.notes)) {
        return {
            notes: stored.notes.filter((note) => note && typeof note.id === "string")
                .map((note) => ({
                    id: note.id,
                    title: typeof note.title === "string" ? note.title.slice(0, 80) : "",
                    content: sanitizeMemoHTML(typeof note.content === "string" ? note.content : ""),
                    color: MEMO_COLORS.some((color) => color.id === note.color) ? note.color : "silver",
                    updatedAt: typeof note.updatedAt === "string" ? note.updatedAt : new Date().toISOString()
                })),
            activeId: typeof stored.activeId === "string" ? stored.activeId : ""
        };
    }
    const legacyText = typeof stored?.text === "string"
        ? stored.text
        : readWidgetData(widgetId, "text", "");
    const legacyTitle = typeof stored?.title === "string" ? stored.title : "";
    const notes = legacyText || legacyTitle
        ? [{
            id: crypto.randomUUID(),
            title: legacyTitle,
            content: escapeMemoText(legacyText),
            color: MEMO_COLORS.some((color) => color.id === stored?.color) ? stored.color : "silver",
            updatedAt: typeof stored?.updatedAt === "string" ? stored.updatedAt : new Date().toISOString()
        }]
        : [];
    return { notes, activeId: notes[0]?.id || "" };
}

function saveMemoNotes(widgetId, collection) {
    return saveWidgetData(widgetId, "memo", collection);
}

function addMemoNote(widgetId, openEditor = true) {
    const collection = normalizeMemoNotes(widgetId);
    const note = {
        id: crypto.randomUUID(),
        title: "",
        content: "",
        color: "silver",
        updatedAt: new Date().toISOString()
    };
    collection.notes.unshift(note);
    collection.activeId = note.id;
    if (!saveMemoNotes(widgetId, collection)) return "";
    renderHomeWidgets();
    if (openEditor) openMemoEditor(widgetId, note.id);
    return note.id;
}

function renderMemoWidget(widget, content) {
    const collection = normalizeMemoNotes(widget.id);
    if (collection.notes.length && !collection.notes.some((note) => note.id === collection.activeId)) {
        collection.activeId = collection.notes[0].id;
        saveMemoNotes(widget.id, collection);
    }
    const active = collection.notes.find((note) => note.id === collection.activeId);
    const toolbar = widgetElement("div", "memo-card-toolbar");
    const actions = [
        { label: "太字", title: "太字", text: "B", command: "bold", className: "is-bold" },
        { label: "斜体", title: "斜体", text: "I", command: "italic", className: "is-italic" },
        { label: "下線", title: "下線", text: "U", command: "underline", className: "is-underline" },
        { label: "リンクを挿入", title: "リンクを挿入", text: "↗", command: "link" },
        { label: "箇条書き", title: "箇条書き", text: "☷", command: "insertUnorderedList" }
    ];
    const editor = widgetElement("div", "memo-card-editor");
    editor.contentEditable = "true";
    editor.setAttribute("role", "textbox");
    editor.setAttribute("aria-label", "メモ本文のクイック編集");
    editor.setAttribute("aria-multiline", "true");
    editor.dataset.placeholder = "ここにメモを書いて、下の＋から保存しよう。";
    editor.addEventListener("click", openMemoLinkOnClick);
    if (active) editor.innerHTML = sanitizeMemoHTML(active.content);
    const status = widgetElement("span", "memo-card-save-status", "このブラウザーだけに保存");
    actions.forEach((action) => {
        const button = widgetElement("button", `memo-card-format-button ${action.className || ""}`, action.text);
        button.type = "button";
        button.title = action.title;
        button.setAttribute("aria-label", action.label);
        button.disabled = !active;
        button.addEventListener("mousedown", (event) => event.preventDefault());
        button.addEventListener("click", () => {
            if (!active) return;
            editor.focus();
            if (action.command === "link") {
                const url = window.prompt("リンク先URL（https:// または http://）");
                if (!url) return;
                if (!isSafeUrl(url)) {
                    status.textContent = "http:// または https:// から始まるURLを入力してください。";
                    return;
                }
                document.execCommand("createLink", false, new URL(url).href);
            } else {
                document.execCommand(action.command, false);
            }
            scheduleCardSave();
        });
        toolbar.append(button);
    });
    const expand = widgetElement("button", "memo-card-expand", "⤢");
    expand.type = "button";
    expand.title = "大きく編集";
    expand.setAttribute("aria-label", "メモを大きく編集");
    expand.addEventListener("click", () => openMemoEditor(widget.id, active?.id));
    toolbar.append(expand);

    const heading = widgetElement("div", "memo-card-list-heading");
    const headingLabel = widgetElement("span", "memo-card-list-label", "保存したメモ");
    const count = widgetElement("span", "memo-card-list-count", `${collection.notes.length}`);
    const add = widgetElement("button", "memo-card-add", "＋");
    add.type = "button";
    add.title = "新しいメモを追加";
    add.setAttribute("aria-label", "新しいメモを追加");
    add.addEventListener("click", () => addMemoNote(widget.id));
    heading.append(headingLabel, count, add);
    const noteList = widgetElement("div", "memo-card-note-list");
    const updateCardColor = () => {
        const color = MEMO_COLORS.find((entry) => entry.id === active?.color) || MEMO_COLORS[0];
        editor.style.setProperty("--memo-accent", color.color);
        content.style.setProperty("--memo-accent", color.color);
    };
    let saveTimeout;
    const saveCardNote = () => {
        clearTimeout(saveTimeout);
        if (!active) return;
        const latest = normalizeMemoNotes(widget.id);
        const now = new Date().toISOString();
        const updatedNotes = latest.notes.map((note) => note.id === active.id
            ? { ...note, content: sanitizeMemoHTML(editor.innerHTML), updatedAt: now }
            : note);
        if (saveMemoNotes(widget.id, { notes: updatedNotes, activeId: active.id })) {
            status.textContent = "保存しました";
            renderCardMemoList(noteList, widget.id, active.id);
        } else {
            status.textContent = "保存できませんでした";
        }
    };
    function scheduleCardSave() {
        clearTimeout(saveTimeout);
        status.textContent = "保存中…";
        saveTimeout = setTimeout(saveCardNote, 250);
    }
    editor.addEventListener("input", scheduleCardSave);
    editor.addEventListener("paste", (event) => {
        event.preventDefault();
        const text = event.clipboardData?.getData("text/plain") || "";
        document.execCommand("insertText", false, text);
    });
    if (!active) {
        editor.contentEditable = "false";
        editor.classList.add("is-empty");
    }
    updateCardColor();
    renderCardMemoList(noteList, widget.id, active?.id || "");
    content.append(toolbar, editor, status, heading, noteList);
}

function renderCardMemoList(list, widgetId, activeId) {
    const collection = normalizeMemoNotes(widgetId);
    list.replaceChildren();
    if (!collection.notes.length) {
        list.append(widgetElement("p", "memo-card-empty", "保存したメモはここに表示されます"));
        return;
    }
    for (const note of collection.notes.slice(0, 12)) {
        const item = widgetElement("button", `memo-card-note${note.id === activeId ? " is-active" : ""}`);
        item.type = "button";
        const title = widgetElement("span", "memo-card-note-title", note.title.trim() || "タイトルなし");
        const preview = widgetElement("span", "memo-card-note-preview");
        preview.textContent = new DOMParser().parseFromString(note.content, "text/html").body.textContent?.trim() || "メモを追加…";
        const date = widgetElement("time", "memo-card-note-date",
            Number.isFinite(Date.parse(note.updatedAt))
                ? new Date(note.updatedAt).toLocaleDateString(uiLocale(), { month: "numeric", day: "numeric" })
                : "");
        item.append(title, preview, date);
        item.addEventListener("click", () => openMemoEditor(widgetId, note.id));
        list.append(item);
    }
}

function openMemoEditor(widgetId, noteId = "") {
    const collection = normalizeMemoNotes(widgetId);
    const selectedId = noteId || collection.activeId || collection.notes[0]?.id;
    if (!selectedId) return;
    collection.activeId = selectedId;
    if (!saveMemoNotes(widgetId, collection)) return;
    activeMemoWidgetId = widgetId;
    activeMemoNoteId = selectedId;
    $("#memoSearchInput").value = "";
    loadMemoEditorNote(selectedId);
    $("#memoEditorDialog").showModal();
}

function loadMemoEditorNote(noteId) {
    const collection = normalizeMemoNotes(activeMemoWidgetId);
    const note = collection.notes.find((entry) => entry.id === noteId);
    if (!note) return;
    activeMemoNoteId = note.id;
    activeMemoColor = note.color;
    const memoAccent = MEMO_COLORS.find((entry) => entry.id === note.color)?.color || MEMO_COLORS[0].color;
    $("#memoEditorDialog").style.setProperty("--memo-accent", memoAccent);
    $("#memoEditorTitle").value = note.title;
    $("#memoEditorBody").innerHTML = sanitizeMemoHTML(note.content);
    renderMemoColorPalette();
    $("#memoEditorSaveStatus").textContent = "保存しました";
    updateMemoEditorCount();
    renderMemoEditorList();
}

function persistActiveMemo() {
    clearTimeout(memoSaveTimeout);
    if (!activeMemoWidgetId || !activeMemoNoteId) return;
    const collection = normalizeMemoNotes(activeMemoWidgetId);
    const title = $("#memoEditorTitle").value.trim();
    const content = sanitizeMemoHTML($("#memoEditorBody").innerHTML);
    const now = new Date().toISOString();
    const notes = collection.notes.map((note) => note.id === activeMemoNoteId
        ? { ...note, title, content, color: activeMemoColor, updatedAt: now }
        : note);
    if (saveMemoNotes(activeMemoWidgetId, { notes, activeId: activeMemoNoteId })) {
        $("#memoEditorSaveStatus").textContent = "すべて保存しました";
        renderMemoEditorList();
    } else {
        $("#memoEditorSaveStatus").textContent = "保存できませんでした";
    }
}

function scheduleMemoEditorSave() {
    clearTimeout(memoSaveTimeout);
    $("#memoEditorSaveStatus").textContent = "保存中…";
    updateMemoEditorCount();
    memoSaveTimeout = setTimeout(persistActiveMemo, 300);
}

function updateMemoEditorCount() {
    const body = $("#memoEditorBody");
    const text = body.innerText || "";
    const lines = text ? text.split(/\r?\n/u).length : 0;
    $("#memoEditorWordCount").textContent = `${text.length.toLocaleString(uiLocale())}文字 · ${lines}行`;
}

function renderMemoColorPalette() {
    const palette = $("#memoColorPalette");
    if (!palette) return;
    palette.replaceChildren();
    for (const color of MEMO_COLORS) {
        const button = widgetElement("button", `memo-color-swatch${color.id === activeMemoColor ? " is-active" : ""}`);
        button.type = "button";
        button.dataset.memoColor = color.id;
        button.title = color.label;
        button.setAttribute("aria-label", `${color.label}のテーマカラー`);
        button.setAttribute("aria-pressed", String(color.id === activeMemoColor));
        button.style.setProperty("--swatch-color", color.color);
        palette.append(button);
    }
    $("#memoEditorDialog").style.setProperty("--memo-accent",
        MEMO_COLORS.find((color) => color.id === activeMemoColor)?.color || MEMO_COLORS[0].color);
}

function rememberMemoSelection() {
    const editor = $("#memoEditorBody");
    const selection = window.getSelection();
    if (selection?.rangeCount && editor.contains(selection.anchorNode)) {
        memoSelectionRange = selection.getRangeAt(0).cloneRange();
    }
}

function focusMemoEditorAtSelection() {
    const editor = $("#memoEditorBody");
    editor.focus();
    const selection = window.getSelection();
    if (memoSelectionRange && editor.contains(memoSelectionRange.startContainer) &&
        editor.contains(memoSelectionRange.endContainer)) {
        selection.removeAllRanges();
        selection.addRange(memoSelectionRange);
    }
}

function applyMemoCommand(command, value = null) {
    focusMemoEditorAtSelection();
    document.execCommand("styleWithCSS", false, "true");
    document.execCommand(command, false, value);
    rememberMemoSelection();
    scheduleMemoEditorSave();
}

function renderMemoEditorList() {
    const list = $("#memoNoteList");
    const collection = normalizeMemoNotes(activeMemoWidgetId);
    const query = $("#memoSearchInput").value.trim().toLocaleLowerCase("ja");
    const notes = collection.notes.filter((note) => `${note.title} ${new DOMParser().parseFromString(note.content, "text/html").body.textContent}`
        .toLocaleLowerCase("ja").includes(query));
    list.replaceChildren();
    if (!notes.length) list.append(widgetElement("p", "memo-library-empty", query ? "一致するメモがありません" : "メモはまだありません"));
    for (const note of notes.sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))) {
        const button = widgetElement("button", `memo-library-note${note.id === activeMemoNoteId ? " is-active" : ""}`);
        button.type = "button";
        button.dataset.noteId = note.id;
        button.append(
            widgetElement("strong", "", note.title.trim() || "タイトルなし"),
            widgetElement("span", "memo-library-note-preview",
                new DOMParser().parseFromString(note.content, "text/html").body.textContent?.trim() || "メモを追加…"),
            widgetElement("time", "", Number.isFinite(Date.parse(note.updatedAt))
                ? new Date(note.updatedAt).toLocaleDateString(uiLocale(), { month: "short", day: "numeric" })
                : "")
        );
        list.append(button);
    }
    $("#memoLibraryCount").textContent = `${collection.notes.length}件のメモ`;
}

function exportMemo(title, content) {
    const text = new DOMParser().parseFromString(content, "text/html").body.innerText.trim();
    if (!text && !title.trim()) {
        $("#memoEditorSaveStatus").textContent = "書き出すメモを入力してください。";
        return;
    }
    const blob = new Blob([[title.trim(), text].filter(Boolean).join("\n\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${(title.trim() || "my-note").replace(/[\\/:*?"<>|]/g, "-")}.txt`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderTimerWidget(widget, content) {
    const modes = {
        focus: { label: "集中", defaultSeconds: 25 * 60, durations: [15, 25, 45, 60] },
        shortBreak: { label: "小休憩", defaultSeconds: 5 * 60, durations: [5, 10, 15] },
        longBreak: { label: "長い休憩", defaultSeconds: 15 * 60, durations: [15, 20, 30] }
    };
    const storedTimer = readWidgetData(widget.id, "timer", {});
    const saved = storedTimer && typeof storedTimer === "object" ? storedTimer : {};
    let mode = Object.hasOwn(modes, saved.mode) ? saved.mode : "focus";
    let duration = Number.isFinite(saved.duration) && saved.duration > 0
        ? saved.duration
        : modes[mode].defaultSeconds;
    let remaining = Number.isFinite(saved.remaining) ? Math.max(0, saved.remaining) : duration;
    let deadline = Number.isFinite(saved.deadline) ? saved.deadline : 0;
    let sessions = Number.isInteger(saved.sessions) ? Math.max(0, saved.sessions) : 0;
    let completed = saved.completed === true;

    const timer = widgetElement("div", "focus-timer");
    const modePicker = widgetElement("div", "timer-mode-picker");
    const modeButtons = new Map();
    for (const [key, config] of Object.entries(modes)) {
        const button = widgetElement("button", "timer-mode-button", config.label);
        button.type = "button";
        button.setAttribute("aria-pressed", String(key === mode));
        button.addEventListener("click", () => {
            stopTimerInterval();
            mode = key;
            duration = modes[mode].defaultSeconds;
            remaining = duration;
            deadline = 0;
            completed = false;
            setDurationOptions();
            update();
        });
        modeButtons.set(key, button);
        modePicker.append(button);
    }

    const dial = widgetElement("div", "timer-dial");
    dial.setAttribute("role", "timer");
    dial.setAttribute("aria-label", "集中タイマー");
    dial.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="timer-ring-track" cx="60" cy="60" r="52"></circle><circle class="timer-ring-progress" cx="60" cy="60" r="52"></circle></svg>';
    const display = widgetElement("span", "timer-display", "");
    const dialLabel = widgetElement("span", "timer-dial-label", modes[mode].label);
    dial.append(display, dialLabel);
    const details = widgetElement("div", "timer-details");
    const durationLabel = widgetElement("label", "timer-duration-label", "タイマー");
    const durationSelect = widgetElement("select", "timer-duration-select");
    durationLabel.append(durationSelect);
    const sessionCount = widgetElement("span", "timer-session-count");
    details.append(durationLabel, sessionCount);
    const status = widgetElement("p", "widget-status timer-status");
    status.setAttribute("role", "status");
    const controls = widgetElement("div", "timer-controls");
    const toggle = widgetElement("button", "widget-action-button timer-toggle");
    toggle.type = "button";
    const reset = widgetElement("button", "timer-reset", "リセット");
    reset.type = "button";
    controls.append(toggle, reset);
    timer.append(modePicker, dial, details, status, controls);
    content.append(timer);

    function persist() {
        saveWidgetData(widget.id, "timer", { mode, duration, remaining, deadline, sessions, completed });
    }

    function setDurationOptions() {
        if (!modes[mode].durations.includes(duration / 60)) {
            duration = modes[mode].defaultSeconds;
            remaining = duration;
        }
        durationSelect.replaceChildren(...modes[mode].durations.map((minutes) => {
            const option = widgetElement("option", "", `${minutes}分`);
            option.value = String(minutes * 60);
            option.selected = minutes * 60 === duration;
            return option;
        }));
    }

    function stopTimerInterval() {
        const interval = widgetTimerIntervals.get(widget.id);
        if (interval) clearInterval(interval);
        widgetTimerIntervals.delete(widget.id);
    }

    function completeTimer() {
        deadline = 0;
        remaining = 0;
        completed = true;
        if (mode === "focus") sessions += 1;
        stopTimerInterval();
        persist();
    }

    function update() {
        let seconds = deadline ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : remaining;
        if (deadline && seconds === 0) {
            completeTimer();
            seconds = 0;
        }
        remaining = seconds;
        const progress = duration > 0 ? Math.min(1, Math.max(0, 1 - seconds / duration)) : 0;
        const offset = 2 * Math.PI * 52 * (1 - progress);
        const progressRing = dial.querySelector(".timer-ring-progress");
        progressRing.style.strokeDasharray = String(2 * Math.PI * 52);
        progressRing.style.strokeDashoffset = String(offset);
        dial.classList.toggle("is-running", Boolean(deadline));
        display.textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
        dialLabel.textContent = modes[mode].label;
        for (const [key, button] of modeButtons) {
            button.setAttribute("aria-pressed", String(key === mode));
        }
        sessionCount.textContent = `集中 ${sessions} 回`;
        if (completed) {
            status.textContent = mode === "focus" ? "集中できたね。小休憩をどうぞ" : "休憩おしまい。次のペースを選ぼう";
            toggle.textContent = "もう一度";
        } else if (deadline) {
            status.textContent = mode === "focus" ? "いいペース。いまは目の前のことだけ。" : "ひと息ついて、ゆっくりしよう。";
            toggle.textContent = "一時停止";
        } else if (remaining < duration) {
            status.textContent = "一時停止中。準備ができたら続けよう。";
            toggle.textContent = "再開";
        } else {
            status.textContent = mode === "focus" ? "小さく始めよう。ここからで大丈夫。" : "自分のペースでひと休み。";
            toggle.textContent = "スタート";
        }
        if (!deadline) persist();
    }

    durationSelect.addEventListener("change", () => {
        stopTimerInterval();
        duration = Number(durationSelect.value);
        remaining = duration;
        deadline = 0;
        completed = false;
        update();
    });
    toggle.addEventListener("click", () => {
        if (deadline) {
            remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
            deadline = 0;
            stopTimerInterval();
            if (remaining === 0) completeTimer();
        } else {
            if (completed || remaining <= 0) remaining = duration;
            completed = false;
            deadline = Date.now() + remaining * 1000;
            stopTimerInterval();
            widgetTimerIntervals.set(widget.id, setInterval(update, 250));
        }
        persist();
        update();
    });
    reset.addEventListener("click", () => {
        stopTimerInterval();
        remaining = duration;
        deadline = 0;
        completed = false;
        update();
    });

    setDurationOptions();
    update();
    if (deadline) widgetTimerIntervals.set(widget.id, setInterval(update, 250));
}

function renderLinksWidget(content) {
    const list = widgetElement("div", "widget-link-list");
    if (!favorites.length) {
        list.append(widgetElement("p", "widget-empty", "お気に入りがまだありません"));
    }
    for (const favorite of favorites) {
        const link = widgetElement("a", "widget-site-link");
        link.href = favorite.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        const icon = widgetElement("span", "widget-site-icon", favorite.icon || "✦");
        if (favorite.siteIcon) mountSiteIcon(icon, favorite.url);
        const name = widgetElement("span", "", favorite.name);
        link.append(icon, name);
        list.append(link);
    }
    const edit = widgetElement("button", "widget-edit-links", "リンクを編集");
    edit.type = "button";
    edit.addEventListener("click", openFavoritesEditor);
    content.append(list, edit);
}

const ACTION_PATTERNS = [
    { id: "reset", label: "気分をリセット", items: ["窓を開けて深呼吸する", "好きな曲を1曲聴く", "水を飲んで肩を回す", "外の景色を1分眺める"] },
    { id: "focus", label: "集中スイッチ", items: ["机の上をひと区画だけ片づける", "気になる作業を5分だけ始める", "通知を15分だけオフにする", "次にやることを一行で書く"] },
    { id: "kindness", label: "やさしいアクション", items: ["誰かにありがとうを伝える", "自分にやさしい言葉をかける", "返事をひとつ返す", "小さな親切をひとつする"] },
    { id: "body", label: "からだを動かす", items: ["首と肩をゆっくり伸ばす", "その場で1分歩く", "背筋を伸ばして深呼吸する", "少し遠回りして歩く"] },
    { id: "creative", label: "ひらめき時間", items: ["目に入ったものを一つスケッチする", "思いつきを一行メモする", "新しいアイデアを3つ書く", "好きな色をひとつ見つける"] },
    { id: "tidy", label: "ちょこっと整理", items: ["不要なファイルを3つ整理する", "使ったものをひとつ元に戻す", "受信箱を1分だけ見る", "明日の準備をひとつ済ませる"] },
    { id: "learn", label: "ちいさく学ぶ", items: ["新しい言葉をひとつ調べる", "読みかけの本を1ページ読む", "気になることを3分だけ調べる", "今日知ったことを一行にする"] },
    { id: "outside", label: "外の空気", items: ["玄関の外まで出てみる", "空を見上げて天気を感じる", "近くを5分だけ散歩する", "日光の入る場所でひと息つく"] },
    { id: "calm", label: "ゆったり休憩", items: ["目を閉じてゆっくり10秒数える", "温かい飲み物を用意する", "好きな香りを楽しむ", "画面から少し目を離す"] },
    { id: "surprise", label: "おまかせ", items: ["好きな曲に合わせて少し動く", "最近の写真を一枚見返す", "普段と違う道を選んでみる", "気になっていたことを一つ試す"] }
];

function renderTextGeneratorWidget(widget, content) {
    const savedValue = readWidgetData(widget.id, "generator", {});
    const saved = savedValue && typeof savedValue === "object" ? savedValue : {};
    const titleInput = widgetElement("input", "widget-input generator-title");
    titleInput.type = "text";
    titleInput.maxLength = 36;
    titleInput.placeholder = "カードのタイトル";
    titleInput.value = typeof saved.title === "string" ? saved.title : "";
    titleInput.setAttribute("aria-label", "生成カードのタイトル");
    const promptInput = widgetElement("textarea", "generator-prompt");
    promptInput.maxLength = 240;
    promptInput.placeholder = "どんな文章をつくる？（例：今日の自分を励ます一言）";
    promptInput.value = typeof saved.prompt === "string" ? saved.prompt : "";
    promptInput.setAttribute("aria-label", "生成する文章のテーマ");
    const output = widgetElement("div", "generator-output");
    output.setAttribute("aria-live", "polite");
    output.textContent = typeof saved.output === "string" ? saved.output : "タイトルとテーマを決めて、文章をつくってみよう。";
    const generate = widgetElement("button", "widget-action-button generator-button", "✦　文章を生成");
    generate.type = "button";
    const status = widgetElement("p", "widget-status generator-status", "");
    const saveSettings = () => {
        const current = readWidgetData(widget.id, "generator", {});
        const savedSuccessfully = saveWidgetData(widget.id, "generator", {
            ...current,
            title: titleInput.value,
            prompt: promptInput.value,
            output: output.textContent
        });
        if (!savedSuccessfully) {
            status.textContent = "このカードの設定を保存できませんでした。";
            status.classList.add("is-error");
        } else {
            status.classList.remove("is-error");
        }
        return savedSuccessfully;
    };
    titleInput.addEventListener("input", () => {
        const customTitle = titleInput.value.trim();
        const cardTitle = titleInput.closest(".home-widget")?.querySelector(".home-widget-header h3");
        if (cardTitle) cardTitle.textContent = customTitle || "ひとことメーカー";
        saveSettings();
    });
    promptInput.addEventListener("input", saveSettings);
    generate.addEventListener("click", async () => {
        const prompt = promptInput.value.trim();
        if (!prompt) {
            status.textContent = "文章のテーマを入力してください。";
            promptInput.focus();
            return;
        }
        generate.disabled = true;
        status.textContent = "AIが文章を考えています…";
        try {
            const generated = await generateAiText(
                LH_I18N.t(`日本語で「${prompt}」というテーマの文章を作成してください。親しみやすく、自然で、読みやすい短い文章にしてください。タイトルは「${titleInput.value.trim() || "ひとことメーカー"}」です。文章だけを返してください。`),
                180
            );
            output.textContent = generated;
            if (saveSettings()) {
                status.textContent = "文章を保存しました";
                status.classList.remove("is-error");
            }
        } catch (error) {
            console.error("ひとことメーカーで文章を生成できませんでした。", error);
            status.textContent = error.message || "文章を生成できませんでした。";
            status.classList.add("is-error");
        } finally {
            generate.disabled = false;
        }
    });
    content.append(titleInput, promptInput, output, generate, status);
}

function renderActionWidget(widget, content) {
    const savedValue = readWidgetData(widget.id, "action", {});
    const saved = savedValue && typeof savedValue === "object" ? savedValue : {};
    const picker = widgetElement("select", "widget-input action-pattern-select");
    picker.setAttribute("aria-label", "アクションのテーマ");
    for (const pattern of ACTION_PATTERNS) {
        const option = widgetElement("option", "", pattern.label);
        option.value = pattern.id;
        picker.append(option);
    }
    picker.value = ACTION_PATTERNS.some((pattern) => pattern.id === saved.pattern) ? saved.pattern : "reset";
    const currentPattern = () => ACTION_PATTERNS.find((pattern) => pattern.id === picker.value) || ACTION_PATTERNS[0];
    const actionText = widgetElement("p", "action-suggestion", typeof saved.suggestion === "string" ? saved.suggestion : "小さな一歩を選んでみよう。");
    const generate = widgetElement("button", "widget-action-button", "別のアクション");
    generate.type = "button";
    let completedCount = Number.isInteger(saved.completed) ? Math.max(0, saved.completed) : 0;
    const done = widgetElement("button", "widget-control-button action-done", `できた ${completedCount}`);
    done.type = "button";
    const status = widgetElement("p", "widget-status action-status", "");
    const saveAction = (patch) => {
        const current = readWidgetData(widget.id, "action", {});
        const currentData = current && typeof current === "object" ? current : {};
        const savedSuccessfully = saveWidgetData(widget.id, "action", {
            ...currentData,
            pattern: picker.value,
            suggestion: actionText.textContent,
            completed: Number.isInteger(currentData.completed) ? currentData.completed : 0,
            ...patch
        });
        status.textContent = savedSuccessfully ? "" : "アクションを保存できませんでした。";
        status.classList.toggle("is-error", !savedSuccessfully);
        return savedSuccessfully;
    };
    picker.addEventListener("change", () => {
        actionText.textContent = "このテーマでアクションを選ぼう。";
        saveAction({ suggestion: actionText.textContent });
    });
    generate.addEventListener("click", () => {
        const options = currentPattern().items.filter((item) => item !== actionText.textContent);
        actionText.textContent = options[Math.floor(Math.random() * options.length)] || currentPattern().items[0];
        saveAction({ suggestion: actionText.textContent });
    });
    done.addEventListener("click", () => {
        const nextCount = completedCount + 1;
        if (!saveAction({ completed: nextCount })) return;
        completedCount = nextCount;
        done.textContent = `できた ${completedCount}`;
        actionText.textContent = "いいね、その一歩を積み重ねよう";
        saveAction({ suggestion: actionText.textContent, completed: completedCount });
    });
    const actions = widgetElement("div", "action-widget-buttons");
    actions.append(generate, done);
    content.append(picker, actionText, actions, status);
}

function renderMoodWidget(widget, content) {
    const moodKey = `moods:${widget.id}`;
    const moods = [
        { emoji: "mood1", legacy: "\u{1F604}", label: "最高" },
        { emoji: "mood2", legacy: "\u{1F642}", label: "いい感じ" },
        { emoji: "mood3", legacy: "\u{1F610}", label: "ふつう" },
        { emoji: "mood4", legacy: "\u{1F614}", label: "ちょっと疲れた" },
        { emoji: "mood5", legacy: "\u{1F623}", label: "しんどい" }
    ];
    const moodKeyOf = (value) => moods.find((mood) => mood.emoji === value || mood.legacy === value)?.emoji || value;
    const today = localDateKey();
    const history = readWidgetData(widget.id, "moods", []);
    const entries = Array.isArray(history) ? history.filter((entry) => typeof entry?.date === "string") : [];
    let currentMood = moodKeyOf(entries.find((entry) => entry.date === today)?.mood);
    const moodButtons = widgetElement("div", "mood-options");
    const status = widgetElement("p", "widget-status mood-status",
        moods.find((mood) => mood.emoji === currentMood)?.label || "今日の気分を残そう");
    const renderButtons = () => {
        moodButtons.replaceChildren();
        for (const mood of moods) {
            const button = widgetElement("button", `mood-option${currentMood === mood.emoji ? " is-selected" : ""}`);
            button.append(lhIcon(mood.emoji));
            button.type = "button";
            button.title = mood.label;
            button.setAttribute("aria-label", mood.label);
            button.setAttribute("aria-pressed", String(currentMood === mood.emoji));
            button.addEventListener("click", () => {
                const next = [...entries.filter((entry) => entry.date !== today), { date: today, mood: mood.emoji }]
                    .sort((a, b) => a.date.localeCompare(b.date)).slice(-30);
                if (!saveWidgetData(widget.id, "moods", next)) {
                    status.textContent = "気分を保存できませんでした。";
                    status.classList.add("is-error");
                    return;
                }
                entries.splice(0, entries.length, ...next);
                currentMood = mood.emoji;
                status.textContent = `${mood.label} · 今日の気分を記録しました`;
                status.classList.remove("is-error");
                renderButtons();
            });
            moodButtons.append(button);
        }
    };
    renderButtons();
    const historyLine = widgetElement("div", "mood-history");
    const recent = entries.slice(-7);
    for (const entry of recent) {
        const day = widgetElement("span", "mood-history-day");
        day.append(lhIcon(moodKeyOf(entry.mood)));
        day.title = entry.date;
        historyLine.append(day);
    }
    content.append(moodButtons, status, historyLine);
}

async function renderImageWidget(widget, card, content) {
    card.classList.add("home-widget-image");
    content.classList.add("image-widget-content");
    const image = widgetElement("img", "home-widget-image-media");
    image.alt = "";
    image.draggable = false;
    const status = widgetElement("p", "image-widget-error");
    status.textContent = "画像を読み込んでいます…";
    content.append(image, status);
    try {
        const asset = await getAsset(`${IMAGE_WIDGET_ASSET_PREFIX}${widget.id}`);
        if (!asset?.blob) throw new Error("画像ファイルが保存領域に見つかりません。カードを削除して作り直してください。");
        if (!card.isConnected) return;
        const url = URL.createObjectURL(asset.blob);
        widgetImageUrls.set(widget.id, url);
        image.src = url;
        image.alt = asset.name || "ホーム画像";
        image.addEventListener("load", () => { status.hidden = true; }, { once: true });
        image.addEventListener("error", () => {
            status.textContent = "画像を表示できません。画像カードを作り直してください。";
            status.classList.add("is-error");
        }, { once: true });
    } catch (error) {
        console.error("画像カードを表示できませんでした。", error);
        status.textContent = error.message || "画像を読み込めませんでした。";
        status.classList.add("is-error");
    }
}

function addHomeWidget(type) {
    const uniqueTypes = new Set(["weather", "calendar", "memo", "timer", "links", "action", "mood"]);
    const existing = uniqueTypes.has(type) && homeWidgets.find((widget) => widget.type === type && (widget.page || 0) === currentPage);
    if (existing) {
        $("#widgetPickerFeedback").textContent = "このカードはこのページに追加済みです。";
        return;
    }
    const widget = { id: crypto.randomUUID(), type, page: currentPage, size: type === "calendar" || type === "textGenerator" ? "medium" : "small" };
    homeWidgets.push(widget);
    if (!saveHomeWidgets()) {
        homeWidgets.pop();
        return;
    }
    $("#widgetPickerFeedback").textContent = `${type === "custom" ? "カスタム" : type === "links" ? "お気に入り" : type === "timer" ? "集中タイマー" : type === "weather" ? "天気" : type === "calendar" ? "カレンダー" : "メモ"}カードを追加しました。`;
    renderHomeWidgets();
}

function openFavoritesEditor() {
    if ($("#widgetPickerDialog").open) {
        $("#widgetPickerDialog").close();
    }
    favoriteEditor.hidden = false;
    editingFavorites = true;
    renderFavorites();
    renderHomeWidgets();
    $("#favoriteName").focus();
}

function setPlayerMessage(message, isError = false) {
    playerMessage.textContent = message;
    playerMessage.dataset.state = isError ? "error" : "normal";
    playerMessage.style.color = isError ? "#ffaaa8" : "";
}

function setSettingsFeedback(message, isError = false) {
    settingsFeedback.textContent = message;
    settingsFeedback.style.color = isError ? "#ffaaa8" : "";
}

function setYouTubeMessage(message, isError = false) {
    setPlayerMessage(message, isError);
}

/* ジャケット画像の色を、バーや文字の色にする */
const artColorCache = new Map();
async function artworkColor(url) {
    if (artColorCache.has(url)) return artColorCache.get(url);
    const draw = (source) => {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 24;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(source, 0, 0, 24, 24);
        const data = ctx.getImageData(0, 0, 24, 24).data;
        let r = 0, g = 0, b = 0, weight = 0;
        for (let i = 0; i < data.length; i += 4) {
            const max = Math.max(data[i], data[i + 1], data[i + 2]);
            const min = Math.min(data[i], data[i + 1], data[i + 2]);
            const w = 0.15 + (max - min) / 255 * (0.4 + max / 255);   // 鮮やかで明るい色を重く
            r += data[i] * w; g += data[i + 1] * w; b += data[i + 2] * w; weight += w;
        }
        return [r / weight, g / weight, b / weight];
    };
    let color = null;
    try {
        const image = new Image();
        image.crossOrigin = "anonymous";
        await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; image.src = url; });
        color = draw(image);
    } catch {
        try {
            const response = await fetch(url);
            const bitmap = await createImageBitmap(await response.blob());
            color = draw(bitmap);
        } catch { color = null; }
    }
    artColorCache.set(url, color);
    return color;
}
function accentFrom([r, g, b]) {
    // 暗い背景（ノッチ）で読めるように、明るさを持ち上げる
    const max = Math.max(r, g, b) || 1;
    let k = 1;
    const lum = (0.299 * r + 0.587 * g + 0.114 * b);
    k = Math.max(1, 190 / Math.max(lum, 1));
    k = Math.min(k, 255 / max * 1.0);
    const mix = (c) => Math.round(Math.min(255, c * k));
    const out = [mix(r), mix(g), mix(b)];
    // それでも暗ければ白に寄せる
    const l = 0.299 * out[0] + 0.587 * out[1] + 0.114 * out[2];
    if (l < 150) { const t = (150 - l) / 105; return out.map((c) => Math.round(c + (255 - c) * Math.min(1, t))); }
    return out;
}
let artAccentFor = "";
async function applyArtAccent(url) {
    artAccentFor = url || "";
    const root = document.body.style;
    if (!url) { root.removeProperty("--notch-accent"); root.removeProperty("--notch-accent-soft"); return; }
    const color = await artworkColor(url);
    if (artAccentFor !== url) return;
    if (!color) { root.removeProperty("--notch-accent"); root.removeProperty("--notch-accent-soft"); return; }
    const [r, g, b] = accentFrom(color);
    root.setProperty("--notch-accent", `rgb(${r}, ${g}, ${b})`);
    root.setProperty("--notch-accent-soft", `rgba(${r}, ${g}, ${b}, 0.28)`);
}

function setMiniArtwork(imageUrl) {
    applyArtAccent(imageUrl);
    if (!imageUrl) {
        notchMiniImage.onerror = null;
        notchMiniImage.removeAttribute("src");
        notchMiniImage.hidden = true;
        notchMiniFallback.hidden = false;
        return;
    }
    notchMiniImage.onerror = () => {
        console.warn("音楽サイトのジャケット画像を表示できませんでした。", imageUrl);
        notchMiniImage.onerror = null;
        notchMiniImage.removeAttribute("src");
        notchMiniImage.hidden = true;
        notchMiniFallback.hidden = false;
        $("#trackArt").style.backgroundImage = "";
        $("#trackArt").innerHTML = GHOST_ICON;
    };
    notchMiniImage.src = imageUrl;
    notchMiniImage.hidden = false;
    notchMiniFallback.hidden = true;
}

function setMusicMode() {
    $("#notchDetails").hidden = false;
    updateMusicSummary(true);
    refreshSiteMusicRead();
}

async function hasMusicSitePermission(service) {
    if (!globalThis.chrome?.permissions?.contains) return false;
    const has = (origin) => chrome.permissions.contains({ origins: [origin], permissions: ["scripting"] });
    if (await chrome.permissions.contains({ origins: ALL_SITES, permissions: ["scripting"] })) return true;
    if (service === "web") return (await has(MUSIC_SITES.spotify.origin)) || (await has(MUSIC_SITES.youtube.origin));
    return has(MUSIC_SITES[service].origin);
}

async function updateMusicPermissionStatus() {
    const allowed = await chrome.permissions.contains({ origins: ALL_SITES, permissions: ["scripting"] });
    const status = $("#spotifyPermissionStatus");
    status.textContent = allowed ? "許可済み" : "未許可";
    status.classList.toggle("is-granted", allowed);
    document.body.classList.toggle("music-allowed", allowed);   // 許可済みなら、ノッチの「読み取りを許可」ボタンは出さない
}

/* タイトルの下は「作者名」だけにする（「作者 • 曲名 • 年」のような表記は先頭だけ） */
function displayArtist(track) {
    return String(track?.artist || "").split(/\s*[•·|]\s*/u)[0].trim();
}

function updateMusicSummary(snapProgress = false) {
    updateRateControls();
    renderMiniNotch();
    const site = MUSIC_SITES[musicMode];
    $("#connectSpotifyButton").textContent = siteMusicTrack ? "読み取りを更新" : `${site.name}の読み取りを許可`;
    $("#playPauseButton").setAttribute("aria-label", siteMusicTrack?.isPlaying ? "一時停止" : "再生");
    $("#playPauseButton").setAttribute("title", siteMusicTrack?.isPlaying ? "一時停止" : "再生");
    $("#playPauseButton").innerHTML = siteMusicTrack?.isPlaying
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';
    $("#musicSourceName").textContent = siteMusicTrack ? site.name : "Web";
    $("#playingTrackTitle").textContent = siteMusicTrack?.title || (siteMusicTrack ? site.name : "再生中のものはありません");
    $("#playingTrackTitle").title = siteMusicTrack?.title || site.name;
    $("#playingTrackArtist").textContent = displayArtist(siteMusicTrack);
    $("#playbackStatus").textContent = siteMusicTrack
        ? (siteMusicTrack.isPlaying ? "再生中" : "一時停止中")
        : "読み取り許可後に再生情報を表示";
    renderMusicProgress(snapProgress);
    if (!siteMusicTrack) {
        $("#trackTitle").textContent = site.name;
        $("#trackArtist").textContent = "開いているサイトの再生情報を読み取る";
        $("#trackArt").style.backgroundImage = "";
        $("#trackArt").innerHTML = GHOST_ICON;
        $(".notch-indicator").classList.remove("is-playing");
        $("#musicNotch").classList.remove("is-playing");
        $("#musicNotch").classList.add("is-idle");
        $("#musicNotch").classList.remove("has-track");
        setMiniArtwork("");
        return;
    }
    $("#trackTitle").textContent = siteMusicTrack.title || site.name;
    $("#trackArtist").textContent = displayArtist(siteMusicTrack) || site.name;
    $("#playbackStatus").textContent = siteMusicTrack.isPlaying ? "再生中" : "一時停止中";
    $("#trackArt").style.backgroundImage = siteMusicTrack.artwork
        ? `url("${siteMusicTrack.artwork}")`
        : "";
    $("#trackArt").innerHTML = siteMusicTrack.artwork ? "" : GHOST_ICON;
    setMiniArtwork(siteMusicTrack.artwork);
    $(".notch-indicator").classList.toggle("is-playing", siteMusicTrack.isPlaying);
    $("#musicNotch").classList.toggle("is-playing", Boolean(siteMusicTrack.isPlaying));
    $("#musicNotch").classList.toggle("is-idle", !siteMusicTrack.isPlaying);
    $("#musicNotch").classList.add("has-track");
}

let seekDragging = false;
/* いまの再生位置（秒）。最後に読み取った位置から、経過時間ぶんだけ進めて推定する */
function playbackNow(track = siteMusicTrack) {
    if (!track) return 0;
    const duration = Number(track.duration) || 0;
    const base = Number(track.currentTime) || 0;
    const advanced = track.isPlaying && Number.isFinite(track.sampledAt) ? base + Math.max(0, Date.now() - track.sampledAt) / 1000 * (Number(track.rate) || 1) : base;
    return duration > 0 ? Math.min(duration, advanced) : advanced;
}

function renderMusicProgress(snap = false) {
    renderMiniNotch();
    if (seekDragging) return;
    const duration = Number(siteMusicTrack?.duration) || 0;
    const currentTime = playbackNow();
    const storedProgress = Number(siteMusicTrack?.progressPercent);
    const progress = duration > 0
        ? Math.min(100, Math.max(0, currentTime / duration * 100))
        : Number.isFinite(storedProgress) ? Math.min(100, Math.max(0, storedProgress)) : 0;
    $("#playbackElapsed").textContent = formatMusicTime(currentTime);
    $("#playbackDuration").textContent = formatMusicTime(duration);
    const progressBar = $("#playbackProgress");
    progressBar.style.transition = "none";   // 位置は毎フレーム計算するので、アニメーションを重ねない（遅れて見えるため）
    progressBar.style.width = `${progress}%`;
    if (snap) {
        void progressBar.offsetWidth;
    }
    $("#playbackProgressTrack").setAttribute("aria-valuenow", String(Math.round(progress)));
    updateLyricLine(currentTime);
}

function formatMusicTime(value) {
    const seconds = Math.max(0, Math.floor(Number(value) || 0));
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/* いま再生しているタブ（どのサイトでも）を探す */
function webMediaProbe() {
    const media = [...document.querySelectorAll("video, audio")].filter((element) => element.readyState > 0 || !element.paused);
    return {
        count: media.length,
        playing: media.some((element) => !element.paused && !element.ended),
        meta: Boolean(navigator.mediaSession?.metadata?.title)
    };
}

function siteServiceOf(url) {
    try {
        const host = new URL(url).hostname;
        if (host === MUSIC_SITES.spotify.host) return "spotify";
        if (host === MUSIC_SITES.youtube.host) return "youtube";
    } catch { /* 無視 */ }
    return "web";
}

async function findWebMediaTab(force = false) {
    if (!force && activeMediaTab?.id && Date.now() - webScanAt < 15000) {
        try {
            const tab = await chrome.tabs.get(activeMediaTab.id);
            const [probe] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: webMediaProbe });
            if (probe?.result?.count || probe?.result?.meta) {
                activeMediaTab = tab;
                if (probe.result.playing) return tab;   // 再生中ならそのまま。止まっているときは他のタブも見る
            }
        } catch { /* 閉じられた・読み取れない → 探し直す */ }
    }
    webScanAt = Date.now();
    const tabs = (await chrome.tabs.query({})).filter((tab) => /^https?:/i.test(tab.url || ""));
    const results = await Promise.all(tabs.slice(0, 40).map(async (tab) => {
        try {
            const [probe] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: webMediaProbe });
            return probe?.result ? { tab, ...probe.result } : null;
        } catch {
            return null;
        }
    }));
    const found = results.filter((entry) => entry && (entry.count || entry.meta));
    const score = (entry) => (entry.playing ? 4 : 0) + (entry.tab.audible ? 2 : 0) + (entry.meta ? 1 : 0);
    found.sort((x, y) => score(y) - score(x) || (y.tab.lastAccessed || 0) - (x.tab.lastAccessed || 0));
    activeMediaTab = found[0]?.tab || null;
    return activeMediaTab;
}

async function findMusicTab(service) {
    if (service === "web") return activeMediaTab || findWebMediaTab();
    const tabs = await chrome.tabs.query({ url: MUSIC_SITES[service].origin });
    return tabs.find((entry) => entry.audible) ||
        tabs.find((entry) => entry.active) ||
        tabs.at(-1);
}

async function readKnownMusicSite(service, givenTab) {
    const site = MUSIC_SITES[service];
    const previousTitle = siteMusicTracks[service]?.title;
    const tab = givenTab || await findMusicTab(service);
    if (!tab?.id) {
        const message = `${site.name}のタブが見つかりません。先にサイトを開いて再生してください。`;
        setPlayerMessage(message, true);
        return;
    }
    const [injected] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        args: [service],
        func: (musicService) => {
            const deepQueryAll = (root, selector) => {
                const found = [...root.querySelectorAll(selector)];
                for (const element of root.querySelectorAll("*")) {
                    if (element.shadowRoot) found.push(...deepQueryAll(element.shadowRoot, selector));
                }
                return found;
            };
            const firstText = (selectors) => {
                for (const selector of selectors) {
                    const element = document.querySelector(selector);
                    const text = element?.getAttribute("aria-label") ||
                        element?.getAttribute("title") ||
                        element?.textContent;
                    if (text?.trim()) return text.trim();
                }
                return "";
            };
            const firstImage = (selectors) => {
                const imageSource = (element) => {
                    const raw = element?.currentSrc ||
                        element?.src ||
                        element?.getAttribute("src") ||
                        element?.getAttribute("data-src") ||
                        element?.getAttribute("data-thumb") ||
                        element?.getAttribute("srcset")?.split(",")[0]?.trim().split(/\s+/)[0];
                    if (!raw || raw.startsWith("data:")) return "";
                    return raw.startsWith("//") ? `${location.protocol}${raw}` : raw;
                };
                for (const selector of selectors) {
                    for (const image of document.querySelectorAll(selector)) {
                        const source = imageSource(image);
                        if (source && !source.startsWith("data:")) return source;
                    }
                }
                if (musicService === "youtube") {
                    const candidates = [];
                    const collectImages = (root) => {
                        candidates.push(...root.querySelectorAll("img, yt-img-shadow, [id*='song-image'], [class*='thumbnail'], [class*='image']"));
                        for (const element of root.querySelectorAll("*")) {
                            if (element.shadowRoot) collectImages(element.shadowRoot);
                        }
                    };
                    const playerBar = document.querySelector("ytmusic-player-bar");
                    if (playerBar) collectImages(playerBar);
                    const preferred = candidates.filter((element) =>
                        /song-image|thumbnail|image/i.test(`${element.id} ${element.className?.baseVal || element.className || ""}`)
                    );
                    for (const element of [...preferred, ...candidates]) {
                        const source = imageSource(element) ||
                            imageSource(element.querySelector?.("img")) ||
                            element.style?.backgroundImage?.match(/url\(["']?(.*?)["']?\)/)?.[1] ||
                            element.getAttribute?.("src");
                        if (source && !source.startsWith("data:")) {
                            return source.startsWith("//") ? `${location.protocol}${source}` : source;
                        }
                    }
                }
                const metaImage = document.querySelector('meta[property="og:image"]')?.content;
                if (metaImage && !metaImage.startsWith("data:")) return metaImage;
                return "";
            };
            const titleSelectors = musicService === "spotify"
                ? ['[data-testid="nowplaying-track-link"]', '[data-testid="context-item-link"]', 'a[href*="/track/"]']
                : ['ytmusic-player-bar .title', 'ytmusic-player-bar [class*="title"]'];
            const artistSelectors = musicService === "spotify"
                ? ['[data-testid="nowplaying-artist"]', '[data-testid="context-item-info-artist"]', 'a[href*="/artist/"]']
                : ['ytmusic-player-bar .byline', 'ytmusic-player-bar [class*="byline"]'];
            const imageSelectors = musicService === "spotify"
                ? ['[data-testid="cover-art-image"]', 'img[alt*="album" i]', 'img[alt*="cover" i]']
                : [
                    'ytmusic-player-bar img#img',
                    'ytmusic-player-bar #song-image img',
                    'ytmusic-player-bar yt-img-shadow img',
                    'ytmusic-player-bar img',
                    'ytmusic-player-bar [class*="image"] img'
                ];
            let title = firstText(titleSelectors);
            let artist = firstText(artistSelectors);
            if (!title) {
                const pageTitle = document.title.replace(/\s*[-|]\s*(Spotify|YouTube Music).*$/i, "").trim();
                if (pageTitle && !/^(Spotify|YouTube Music|Web Player)$/i.test(pageTitle)) title = pageTitle;
            }
            const playButton = musicService === "spotify"
                ? document.querySelector('[data-testid="control-button-playpause"]')
                : document.querySelector("ytmusic-player-bar #play-pause-button");
            const playLabel = `${playButton?.getAttribute("aria-label") || ""} ${playButton?.getAttribute("title") || ""}`.toLowerCase();
            const videoId = new URL(location.href).searchParams.get("v") ||
                document.querySelector("[video-id]")?.getAttribute("video-id") ||
                document.querySelector("ytmusic-player-bar [href*='watch?v=']")?.getAttribute("href")?.match(/[?&]v=([\w-]{11})/)?.[1];
            const artwork = firstImage(imageSelectors);
            const mediaElements = deepQueryAll(document, "audio, video")
                .filter((element) => Number.isFinite(element.duration) && element.duration > 0);
            const media = mediaElements.find((element) => !element.paused && !element.ended) ||
                mediaElements.find((element) => element.readyState > 0) ||
                mediaElements[0];
            const progressSelectors = musicService === "spotify"
                ? [
                    '[data-testid="playback-progressbar"] [role="slider"]',
                    '[data-testid="progress-bar"]',
                    '[data-testid="progress-bar"] [role="slider"]',
                    '[data-testid="playback-progressbar"]',
                    '[data-testid*="progress"] [role="slider"]',
                    '[role="slider"][aria-valuetext]',
                    '[role="slider"][aria-valuenow]'
                ]
                : [
                    "ytmusic-player-bar #progress-bar",
                    "ytmusic-player-bar [role='slider']",
                    "ytmusic-player-bar [aria-valuetext]"
                ];
            const progressNodes = deepQueryAll(document, progressSelectors.join(","));
            const progressSlider = progressNodes.find((element) =>
                element.hasAttribute("aria-valuenow") || element.hasAttribute("aria-valuetext")
            ) || progressNodes[0];
            const progressText = progressNodes.flatMap((element) => [
                element.getAttribute("aria-valuetext"),
                element.getAttribute("aria-label"),
                element.textContent
            ]).filter(Boolean).join(" ");
            const parseTime = (value) => {
                const match = value.match(/(?:^|\D)(\d{1,3}):(\d{2})(?::(\d{2}))?(?:\D|$)/);
                if (!match) return 0;
                const parts = match.slice(1).filter(Boolean).map(Number);
                if (parts.length < 2 || parts.some((part) => !Number.isFinite(part))) return 0;
                return parts.reduce((total, part) => total * 60 + part, 0);
            };
            const readTimeText = (selector) => {
                const element = document.querySelector(selector);
                for (const value of [
                    element?.textContent,
                    element?.getAttribute("aria-valuetext"),
                    element?.getAttribute("aria-label"),
                    element?.getAttribute("title")
                ]) {
                    if (value && parseTime(value) > 0) return value;
                }
                return "";
            };
            const positionText = musicService === "spotify"
                ? readTimeText('[data-testid="playback-position"]')
                : "";
            const durationText = musicService === "spotify"
                ? readTimeText('[data-testid="playback-duration"]')
                : "";
            const formattedTimes = progressText.match(/(\d{1,2}:\d{2}(?::\d{2})?)\s*(?:of|\/|の)\s*(\d{1,2}:\d{2}(?::\d{2})?)/i);
            const duration = parseTime(durationText) ||
                media?.duration ||
                (formattedTimes ? parseTime(formattedTimes[2]) : 0);
            const sliderValue = Number(progressSlider?.getAttribute("aria-valuenow"));
            const sliderMax = Number(progressSlider?.getAttribute("aria-valuemax"));
            const currentTime = parseTime(positionText) ||
                (formattedTimes ? parseTime(formattedTimes[1]) : 0) ||
                (media ? media.currentTime : 0) ||
                (Number.isFinite(sliderValue) && sliderMax > 0 && duration
                    ? sliderValue / sliderMax * duration
                    : 0);
            const progressPercent = duration > 0 && currentTime > 0
                ? currentTime / duration * 100
                : Number.isFinite(sliderValue) && sliderMax > 0
                    ? sliderValue / sliderMax * 100
                    : 0;
            return {
                title,
                artist,
                artwork: artwork ||
                    (musicService === "youtube" && videoId && /^[\w-]{11}$/.test(videoId)
                        ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
                        : ""),
                isPlaying: /pause|一時停止/.test(playLabel) ||
                    Boolean(mediaElements.find((element) => !element.paused && !element.ended)),
                currentTime,
                duration,
                progressPercent
            };
        }
    });
    const track = injected?.result;
    if (!track?.title) {
        siteMusicTracks[service] = null;
        if (service === musicMode) {
            siteMusicTrack = null;
            updateMusicSummary(true);
        }
        const message = `${site.name}で再生中の曲が見つかりません。サイトで曲を再生してから更新してください。`;
        setPlayerMessage(message);
        return;
    }
    const updatedTrack = { ...track, sampledAt: Date.now() };
    siteMusicTracks[service] = updatedTrack;
    if (service === musicMode) {
        siteMusicTrack = updatedTrack;
        updateMusicSummary(previousTitle !== track.title);
    }
    if (service === musicMode && previousTitle !== track.title) updateLyricLine(Number(track.currentTime) || 0);
    const message = `${site.name}から再生情報を読み取りました。`;
    setPlayerMessage(message);
}

async function readGenericMedia(tab) {
    const [injected] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
            const media = [...document.querySelectorAll("video, audio")]
                .filter((element) => Number.isFinite(element.duration) && element.duration > 0 && (element.readyState > 0 || !element.paused));
            const playing = media.find((element) => !element.paused && !element.ended);
            const main = playing || media.sort((x, y) => (y.videoWidth * y.videoHeight) - (x.videoWidth * x.videoHeight))[0];
            const metadata = navigator.mediaSession?.metadata;
            const meta = metadata?.title ? metadata : null;
            if (!main && !meta) return null;
            const pick = (...values) => values.map((value) => String(value || "").trim()).find(Boolean) || "";
            const host = location.hostname;
            const isYouTube = /(^|\.)youtube\.com$/.test(host);
            const videoId = new URL(location.href).searchParams.get("v");
            let artwork = "";
            if (meta?.artwork?.length) artwork = [...meta.artwork].sort((x, y) => (parseInt(y.sizes) || 0) - (parseInt(x.sizes) || 0))[0].src;
            if (!artwork && isYouTube && videoId) artwork = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
            if (!artwork) artwork = document.querySelector('meta[property="og:image"]')?.content || "";
            const title = pick(meta?.title,
                isYouTube && document.querySelector("ytd-watch-metadata h1")?.innerText,
                document.querySelector('meta[property="og:title"]')?.content,
                document.title.replace(/\s*[-|–]\s*YouTube$/i, ""));
            const artist = pick(meta?.artist, meta?.album,
                isYouTube && document.querySelector("ytd-watch-metadata ytd-channel-name a, #owner ytd-channel-name a")?.innerText,
                document.querySelector('meta[property="og:site_name"]')?.content, host.replace(/^www\./, ""));
            const duration = main && Number.isFinite(main.duration) ? main.duration : 0;
            const currentTime = main ? main.currentTime : 0;
            return {
                title, artist, artwork: artwork.startsWith("data:") ? "" : artwork,
                isPlaying: Boolean(playing) || navigator.mediaSession?.playbackState === "playing",
                currentTime, duration,
                progressPercent: duration > 0 ? currentTime / duration * 100 : 0,
                host
            };
        }
    });
    return injected?.result || null;
}

function webSiteName(host) {
    const names = { "www.youtube.com": "YouTube", "youtube.com": "YouTube", "m.youtube.com": "YouTube", "www.nicovideo.jp": "ニコニコ動画", "www.twitch.tv": "Twitch", "soundcloud.com": "SoundCloud", "music.apple.com": "Apple Music", "www.netflix.com": "Netflix", "www.amazon.co.jp": "Prime Video", "tver.jp": "TVer" };
    return names[host] || String(host || "Web").replace(/^www\./, "");
}

async function readMusicSite(service = "web") {
    if (service !== "web") return readKnownMusicSite(service);
    const tab = await findWebMediaTab();
    if (!tab?.id) {
        siteMusicTracks.web = null;
        siteMusicTrack = null;
        musicMode = "web";
        MUSIC_SITES.web.name = "Web";
        updateMusicSummary(true);
        setPlayerMessage("再生中の動画・音楽が見つかりません。どこかのサイトで再生すると、ここに出ます。");
        return;
    }
    const known = siteServiceOf(tab.url);
    const previousKey = lyricsTrackInfo()?.key;
    if (known !== "web") {
        musicMode = known;
        await readKnownMusicSite(known, tab);
        return;
    }
    const track = await readGenericMedia(tab);
    musicMode = "web";
    if (!track) {
        siteMusicTrack = null;
        updateMusicSummary(true);
        return;
    }
    MUSIC_SITES.web.name = webSiteName(track.host);
    MUSIC_SITES.web.url = new URL(tab.url).origin;
    siteMusicTrack = { ...track, sampledAt: Date.now() };
    siteMusicTracks.web = siteMusicTrack;
    updateMusicSummary(lyricsTrackInfo()?.key !== previousKey);
    setPlayerMessage(`${MUSIC_SITES.web.name}から再生情報を読み取りました。`);
}

/* ================= 再生操作（15秒進む・戻る／前後の曲／再生／音量） =================
   ・iframeの中のプレイヤーや、Shadow DOMの中の動画も探します
   ・閉じた／切り替わったタブを使い続けず、失敗したら探し直して1回やり直します
   ・サイト側に巻き戻されたシークは、シークバーの操作に切り替えます */
function frameControlProbe(service) {
    const deepAll = (root, selector) => {
        const found = [...root.querySelectorAll(selector)];
        for (const element of root.querySelectorAll("*")) {
            if (element.shadowRoot) found.push(...deepAll(element.shadowRoot, selector));
        }
        return found;
    };
    const media = deepAll(document, "video, audio").filter((element) => element.readyState > 0 || !element.paused);
    const playing = media.some((element) => !element.paused && !element.ended);
    const seekable = media.some((element) => Number.isFinite(element.duration) && element.duration > 0);
    const probeSelector = service === "spotify" ? '[data-testid="control-button-playpause"]'
        : service === "web" ? ".ytp-play-button" : "ytmusic-player-bar #play-pause-button";
    const hasButtons = deepAll(document, probeSelector).length > 0;
    return {
        count: media.length,
        score: (playing ? 8 : 0) + (seekable ? 4 : 0) + (media.length ? 2 : 0) + (hasButtons ? 3 : 0) + (window === window.top ? 1 : 0)
    };
}

async function frameMediaCommand(service, command, arg) {
    const deepAll = (root, selector) => {
        const found = [...root.querySelectorAll(selector)];
        for (const element of root.querySelectorAll("*")) {
            if (element.shadowRoot) found.push(...deepAll(element.shadowRoot, selector));
        }
        return found;
    };
    const visible = (el) => el instanceof HTMLElement && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    const area = (element) => (element.videoWidth || 0) * (element.videoHeight || 0);
    const usable = (element) => element.readyState > 0 || !element.paused;
    const pickMedia = (needDuration) => {
        let pool = deepAll(document, "video, audio").filter(usable);
        if (needDuration) pool = pool.filter((element) => Number.isFinite(element.duration) && element.duration > 0);
        return pool.find((element) => !element.paused && !element.ended) || pool.sort((x, y) => area(y) - area(x))[0] || null;
    };
    const selectors = service === "spotify" ? {
        play: '[data-testid="control-button-playpause"]',
        previous: '[data-testid="control-button-skip-back"]',
        next: '[data-testid="control-button-skip-forward"]'
    } : service === "web" ? {
        play: ".ytp-play-button",
        previous: ".ytp-prev-button",
        next: ".ytp-next-button"
    } : {
        play: "ytmusic-player-bar #play-pause-button",
        previous: "ytmusic-player-bar #previous-button",
        next: "ytmusic-player-bar #next-button"
    };
    const findButton = (queries) => {
        for (const query of queries) {
            const hit = deepAll(document, query).find(visible);   // 最初の1つが非表示でも、見えているものを探す
            if (hit) return hit;
        }
        return null;
    };
    const labelButton = (matcher) => deepAll(document, 'button, [role="button"], tp-yt-paper-icon-button').find((element) => {
        if (!visible(element)) return false;
        const label = `${element.getAttribute("aria-label") || ""} ${element.title || ""} ${element.getAttribute("data-testid") || ""}`.toLowerCase();
        const full = `${label} ${typeof element.className === "string" ? element.className : ""}`.toLowerCase();
        return matcher.test(full) && !/秒|\bseconds?\b|\bsec\b|\b\d+\s?s\b|\b(10|15|30)\b/.test(label);
    });
    const delta = command === "forward" ? 15 : command === "back" ? -15 : 0;
    const host = location.hostname;
    const onYtMusic = host === "music.youtube.com";
    const onYouTube = /(^|\.)youtube\.com$/.test(host) && !onYtMusic;
    const onSpotify = /(^|\.)spotify\.com$/.test(host);
    const findIn = (root, queries) => {
        for (const query of queries) {
            const hit = deepAll(root, query).find(visible);
            if (hit) return hit;
        }
        return null;
    };

    /* ---- Spotify / YouTube Music のバーを直接操作する道具 ---- */
    const setRangeInput = (input, value) => {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
        setter.call(input, String(value));
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
    };
    const clickBarAt = (bar, ratio) => {
        const rect = bar.getBoundingClientRect();
        const base = { bubbles: true, cancelable: true, composed: true, clientX: rect.left + rect.width * clamp(ratio, 0, 1), clientY: rect.top + rect.height / 2, pointerId: 1, pointerType: "mouse", isPrimary: true, button: 0 };
        bar.dispatchEvent(new PointerEvent("pointerdown", { ...base, buttons: 1 }));
        bar.dispatchEvent(new MouseEvent("mousedown", { ...base, buttons: 1 }));
        bar.dispatchEvent(new PointerEvent("pointerup", { ...base, buttons: 0 }));
        bar.dispatchEvent(new MouseEvent("mouseup", { ...base, buttons: 0 }));
        bar.dispatchEvent(new MouseEvent("click", { ...base, buttons: 0 }));
    };
    const clockSeconds = (text) => {
        const match = String(text || "").match(/(\d{1,3}):(\d{2})(?::(\d{2}))?/);
        return match ? match.slice(1).filter(Boolean).map(Number).reduce((total, part) => total * 60 + part, 0) : 0;
    };
    /* Spotify：バー本体は「playback-progressbar」の中の「progress-bar」（外側の枠には時間の文字も含まれる） */
    const spotifyPlaybackBar = () => document.querySelector('[data-testid="playback-progressbar"] [data-testid="progress-bar"]') ||
        document.querySelector('[data-testid="playback-progressbar"]');
    const spotifyVolumeBar = () => document.querySelector('[data-testid="volume-bar"] [data-testid="progress-bar"]') ||
        document.querySelector('[data-testid="volume-bar"]');
    const spotifyTimes = () => ({
        current: clockSeconds(document.querySelector('[data-testid="playback-position"]')?.textContent),
        duration: clockSeconds(document.querySelector('[data-testid="playback-duration"]')?.textContent)
    });
    const seekSpotify = async (targetSeconds) => {
        const bar = spotifyPlaybackBar();
        const { duration } = spotifyTimes();
        if (!bar || !(duration > 0)) return null;
        const target = clamp(targetSeconds, 0, duration);
        const input = bar.querySelector('input[type="range"]');
        if (input && Number(input.max) > 0) {
            setRangeInput(input, Number(input.max) * (target / duration));
            await wait(400);
            if (Math.abs(spotifyTimes().current - target) <= 3) return { ok: true, currentTime: target, duration };
        }
        clickBarAt(bar, target / duration);   // 入力欄で動かなかったときは、バーをクリックしたのと同じ操作
        await wait(400);
        return { ok: true, currentTime: spotifyTimes().current || target, duration };
    };
    const setSpotifyVolume = (value) => {
        const bar = spotifyVolumeBar();
        if (!bar) return false;
        const input = bar.querySelector('input[type="range"]');
        if (input) {
            const max = Number(input.max) || 1;
            const min = Number(input.min) || 0;
            setRangeInput(input, min + (max - min) * value);
        } else {
            clickBarAt(bar, value);
        }
        return true;
    };
    const readSpotifyVolume = () => {
        const root = document.querySelector('[data-testid="volume-bar"]');
        const bar = spotifyVolumeBar();
        // サイトの音量バーは、見た目の長さを CSS変数（--progress-bar-transform: 52%）で持っている。入力欄の値より新しいので、先にこちらを読む
        const candidates = [bar, root, ...(root ? root.querySelectorAll('[style*="progress-bar-transform"], [data-testid="progress-bar"]') : [])].filter(Boolean);
        for (const element of candidates) {
            const raw = element.style?.getPropertyValue("--progress-bar-transform") || getComputedStyle(element).getPropertyValue("--progress-bar-transform");
            const percent = parseFloat(raw);
            if (Number.isFinite(percent)) return clamp(percent / 100, 0, 1);
        }
        const input = (bar || root)?.querySelector('input[type="range"]');
        if (input) {
            const max = Number(input.max) || 1;
            const min = Number(input.min) || 0;
            return clamp((Number(input.value) - min) / (max - min || 1), 0, 1);
        }
        return null;
    };
    const setYtMusicVolume = (value) => {
        const slider = document.querySelector("ytmusic-player-bar #volume-slider");
        if (!slider) return false;
        slider.value = Math.round(value * 100);
        slider.dispatchEvent(new CustomEvent("change", { bubbles: true, composed: true }));
        return true;
    };
    /* いいね／よくないねのボタンと、いまの状態（YouTube・YouTube Music・Spotify） */
    const ratingInfo = () => {
        let like = null, dislike = null, liked = false, disliked = false;
        if (onYtMusic) {
            const renderer = document.querySelector("ytmusic-player-bar ytmusic-like-button-renderer") || document.querySelector("ytmusic-like-button-renderer");
            const root = renderer || document;
            like = findIn(root, ["#button-shape-like button", ".like button", ".like"]);
            dislike = findIn(root, ["#button-shape-dislike button", ".dislike button", ".dislike"]);
            const status = renderer?.getAttribute("like-status") || "";
            liked = status === "LIKE";
            disliked = status === "DISLIKE";
        } else if (onYouTube) {
            like = findIn(document, ["like-button-view-model button", "#segmented-like-button button", "ytd-toggle-button-renderer#like-button button"]);
            dislike = findIn(document, ["dislike-button-view-model button", "#segmented-dislike-button button", "ytd-toggle-button-renderer#dislike-button button"]);
            liked = like?.getAttribute("aria-pressed") === "true";
            disliked = dislike?.getAttribute("aria-pressed") === "true";
        } else if (onSpotify) {
            const widget = document.querySelector('[data-testid="now-playing-widget"]') || document.querySelector('[data-testid="now-playing-bar"]') || document;
            const likeLabel = /liked songs|your library|favorite|favourite|お気に入り|ライブラリ|me gusta|favoris|gefällt|curtid|preferit|좋아요|喜欢|收藏/i;
            like = findIn(widget, ['[data-testid="add-button"]', '[data-testid="control-button-heart"]', 'button[aria-label*="Liked Songs"]', 'button[aria-label*="Your Library"]', 'button[aria-label*="お気に入り"]', 'button[aria-label*="ライブラリ"]'])
                || deepAll(widget, "button").find((element) => visible(element) && likeLabel.test(element.getAttribute("aria-label") || ""));
            const label = (like?.getAttribute("aria-label") || "").toLowerCase();
            liked = like?.getAttribute("aria-checked") === "true" || like?.getAttribute("aria-pressed") === "true" ||
                /remove from|から削除|削除|saved|added|quitar|retirer|entfernen|remover|삭제|移除/.test(label);
        }
        return { like, dislike, liked, disliked };
    };

    /* サイトのシークバーを直接操作する（動画の要素を触れないとき・巻き戻されたとき用） */
    const seekViaBar = () => {
        const timeInSeconds = (value) => {
            const match = value?.match(/(\d{1,3}):(\d{2})(?::(\d{2}))?/);
            if (!match) return 0;
            return match.slice(1).filter(Boolean).map(Number).reduce((total, part) => total * 60 + part, 0);
        };
        const readTime = (selector) => {
            const element = document.querySelector(selector);
            for (const value of [element?.textContent, element?.getAttribute("aria-valuetext"), element?.getAttribute("aria-label"), element?.getAttribute("title")]) {
                const parsed = timeInSeconds(value);
                if (parsed > 0) return parsed;
            }
            return 0;
        };
        const progress = service === "spotify"
            ? document.querySelector('[data-testid="playback-progressbar"]') ||
                document.querySelector('[data-testid="progress-bar"]') ||
                [...document.querySelectorAll('[role="slider"]')].find((element) => {
                    const label = `${element.getAttribute("aria-label") || ""} ${element.getAttribute("data-testid") || ""} ${element.getAttribute("aria-valuetext") || ""}`;
                    return /progress|playback|position|seek/i.test(label) || /\d{1,3}:\d{2}/.test(label);
                })
            : document.querySelector("ytmusic-player-bar #progress-bar") || document.querySelector("ytmusic-player-bar [role='slider']");
        const timePair = progress?.getAttribute("aria-valuetext")
            ?.match(/(\d{1,3}:\d{2}(?::\d{2})?)\s*(?:of|\/|の)\s*(\d{1,3}:\d{2}(?::\d{2})?)/i);
        const currentTime = readTime('[data-testid="playback-position"]') || (timePair ? timeInSeconds(timePair[1]) : 0);
        const duration = readTime('[data-testid="playback-duration"]') || (timePair ? timeInSeconds(timePair[2]) : 0);
        if (!(progress instanceof HTMLElement) || !(duration > 0)) return null;
        const rect = progress.getBoundingClientRect();
        if (!(rect.width > 0 && rect.height > 0)) return null;
        const targetTime = clamp(command === "seek" ? duration * arg : currentTime + delta, 0, duration);
        const options = {
            bubbles: true, cancelable: true,
            clientX: rect.left + rect.width * (targetTime / duration), clientY: rect.top + rect.height / 2,
            pointerId: 1, pointerType: "mouse", isPrimary: true
        };
        progress.dispatchEvent(new PointerEvent("pointerdown", options));
        progress.dispatchEvent(new MouseEvent("mousedown", options));
        progress.dispatchEvent(new PointerEvent("pointerup", options));
        progress.dispatchEvent(new MouseEvent("mouseup", options));
        progress.dispatchEvent(new MouseEvent("click", options));
        return { ok: true, currentTime: targetTime, duration };
    };

    try {
        if (command === "getTime") {
            const media = pickMedia(true);
            let currentTime = null;
            let duration = null;
            let playing = null;
            let precise = false;
            if (media) {
                currentTime = media.currentTime;
                duration = media.duration;
                playing = !media.paused && !media.ended;
                precise = true;
            }
            if (onSpotify) {
                const shown = spotifyTimes();
                // 動画の要素がSpotifyの表示とずれているときは、表示の文字（整数秒）を使う
                if (shown.duration > 0 && (!media || Math.abs(media.duration - shown.duration) > 3 || Math.abs(media.currentTime - shown.current) > 3)) {
                    currentTime = shown.current + 0.5;   // 表示は切り捨てなので、平均して半秒足す
                    duration = shown.duration;
                    precise = false;
                }
                const button = document.querySelector('[data-testid="control-button-playpause"]');
                const label = (button?.getAttribute("aria-label") || "").toLowerCase();
                if (button && label) playing = /pause|一時停止|stop/.test(label);
            } else if (onYtMusic && !media) {
                const parts = String(document.querySelector("ytmusic-player-bar .time-info")?.textContent || "").split("/");
                if (parts.length === 2 && clockSeconds(parts[1]) > 0) {
                    currentTime = clockSeconds(parts[0]) + 0.5;
                    duration = clockSeconds(parts[1]);
                    playing = document.querySelector("ytmusic-player-bar #play-pause-button")?.getAttribute("title")?.match(/pause|一時停止/i) ? true : false;
                }
            }
            if (currentTime === null) return { ok: false, error: "再生位置を読み取れませんでした。" };
            return { ok: true, currentTime, duration, playing: Boolean(playing), precise, rate: media ? media.playbackRate : 1 };
        }
        if (command === "rate") {
            const list = deepAll(document, "video, audio").filter(usable);
            if (!list.length) return { ok: false, error: "速度を変えられる動画・音楽が見つかりません。" };
            const value = clamp(Number(arg) || 1, 0.25, 4);
            for (const element of list) {
                element.defaultPlaybackRate = value;
                element.playbackRate = value;
            }
            return { ok: true, rate: value };
        }
        if (command === "like" || command === "dislike" || command === "getRating") {
            if (!onYtMusic && !onYouTube && !onSpotify) return { ok: false, error: "このサイトにはいいね／よくないねの操作がありません。" };
            const info = ratingInfo();
            if (command === "getRating") {
                if (!info.like && !info.dislike) return { ok: false, error: "いいね／よくないねのボタンが見つかりません。" };
                return { ok: true, liked: info.liked, disliked: info.disliked };
            }
            const target = command === "like" ? info.like : info.dislike;
            if (!target) {
                return { ok: false, error: command === "dislike" && onSpotify ? "Spotifyには「よくないね」はありません。" : "ボタンが見つかりません。曲や動画のページを開いてからお試しください。" };
            }
            target.click();
            await wait(350);
            const after = ratingInfo();
            return { ok: true, liked: after.liked, disliked: after.disliked };
        }
        if (command === "volume") {
            const value = clamp(Number(arg) || 0, 0, 1);
            // Spotify：サイトの音量バーを動かす（動画の要素だけを触ると、サイト側に戻されることがあるため）
            if (onSpotify && setSpotifyVolume(value)) return { ok: true, volume: value, muted: value === 0 };
            const list = deepAll(document, "video, audio").filter(usable);
            if (onYtMusic) setYtMusicVolume(value);
            if (!list.length) return onYtMusic ? { ok: true, volume: value, muted: value === 0 } : { ok: false, error: "音量を変えられる動画・音楽が見つかりません。" };
            for (const element of list) {
                element.volume = value;
                element.muted = value === 0;
            }
            return { ok: true, volume: value, muted: value === 0 };
        }
        if (command === "getVolume") {
            if (onSpotify) {
                const volume = readSpotifyVolume();
                if (volume !== null) return { ok: true, volume, muted: volume === 0 };
            }
            const element = pickMedia(false);
            return element ? { ok: true, volume: element.volume, muted: element.muted } : { ok: false, error: "音量を読み取れる動画・音楽が見つかりません。" };
        }

        if (command === "play") {
            const media = pickMedia(false);
            if (service === "web" && media) {
                try {
                    if (media.paused) await media.play(); else media.pause();
                    return { ok: true };
                } catch { /* 自動再生の制限など → ボタン操作に切り替え */ }
            }
            const button = findButton([selectors.play]) || labelButton(/play|pause|再生|一時停止/);
            if (button) {
                button.click();
                return { ok: true };
            }
            if (media) {
                if (media.paused) await media.play(); else media.pause();
                return { ok: true };
            }
            return { ok: false, error: "再生ボタンが見つかりません。曲を再生してからお試しください。" };
        }

        if (command === "back" || command === "forward" || command === "seek") {
            if (onSpotify) {
                const { current, duration } = spotifyTimes();
                if (duration > 0) {
                    const result = await seekSpotify(command === "seek" ? duration * arg : current + delta);
                    if (result) return result;
                }
            }
            const media = pickMedia(true);
            if (media) {
                const target = clamp(command === "seek" ? media.duration * arg : media.currentTime + delta, 0, media.duration);
                media.currentTime = target;
                await wait(350);
                if (Math.abs(media.currentTime - target) <= 3 || media.seeking) {
                    return { ok: true, currentTime: media.currentTime, duration: media.duration };
                }
                const viaBar = seekViaBar();   // サイト側に巻き戻されたとき
                if (viaBar) return viaBar;
                return { ok: true, currentTime: media.currentTime, duration: media.duration };
            }
            const viaBar = seekViaBar();
            if (viaBar) return viaBar;
            return { ok: false, error: "曲の進捗情報を取得できず、シークできません。各サイトのプレイヤーで曲を再生してからお試しください。" };
        }

        if (command === "next" || command === "previous") {
            const isNext = command === "next";
            const queries = isNext
                ? [selectors.next, ".ytp-next-button", "#navigation-button-down button", "ytmusic-player-bar .next-button"]
                : [selectors.previous, ".ytp-prev-button", "#navigation-button-up button", "ytmusic-player-bar .previous-button"];
            const button = findButton(queries) ||
                labelButton(isNext ? /next|skip-forward|skip forward|次の|次へ|次を|下一|siguiente|suivant/ : /prev|skip-back|skip back|前の|前へ|上一|anterior|précédent/);
            if (button) {
                button.click();
                return { ok: true };
            }
            if (/(^|\.)youtube\.com$/.test(location.hostname)) {
                // ボタンが見つからないとき：YouTubeのキー操作（Shift+N / Shift+P）
                const key = isNext ? "N" : "P";
                const target = document.querySelector(".html5-video-player") || document.body;
                for (const type of ["keydown", "keyup"]) {
                    target.dispatchEvent(new KeyboardEvent(type, { key, code: `Key${key}`, keyCode: key.charCodeAt(0), which: key.charCodeAt(0), shiftKey: true, bubbles: true, cancelable: true }));
                }
                return { ok: true };
            }
            const media = pickMedia(true);
            if (media) {
                media.currentTime = isNext ? Math.max(0, media.duration - 0.2) : 0;
                return { ok: true, currentTime: media.currentTime, duration: media.duration };
            }
        }
        return { ok: false, error: "再生操作のボタンが見つかりません。曲を再生してからお試しください。" };
    } catch (error) {
        return { ok: false, error: String(error?.message || error) };
    }
}

let controlFrame = { tabId: 0, frameId: 0, at: 0 };

async function probeControlFrames(tabId, service) {
    let probes = [];
    try {
        probes = await chrome.scripting.executeScript({ target: { tabId, allFrames: true }, args: [service], func: frameControlProbe });
    } catch {
        // 一部のiframeに権限がないときは、一番上のフレームだけで試す
        try {
            probes = await chrome.scripting.executeScript({ target: { tabId }, args: [service], func: frameControlProbe });
        } catch { probes = []; }
    }
    return probes.filter((probe) => probe?.result).sort((x, y) => y.result.score - x.result.score).map((probe) => probe.frameId);
}

async function resolveControlTab(refind) {
    if (!refind && activeMediaTab?.id) {
        try {
            return await chrome.tabs.get(activeMediaTab.id);
        } catch { activeMediaTab = null; }
    }
    return (musicMode === "web" ? await findWebMediaTab(true) : await findMusicTab(musicMode)) || await findWebMediaTab(true);
}

async function runMediaCommand(command, arg = 0) {
    let lastError = "再生中のタブが見つかりません。先にサイトで再生してください。";
    for (let attempt = 0; attempt < 2; attempt += 1) {
        const tab = await resolveControlTab(attempt > 0).catch(() => null);
        if (!tab?.id) continue;
        const service = siteServiceOf(tab.url);
        const run = async (frameId) => {
            const [entry] = await chrome.scripting.executeScript({
                target: { tabId: tab.id, frameIds: [frameId] },
                args: [service, command, arg],
                func: frameMediaCommand
            });
            return entry?.result || { ok: false, error: "このフレームでは操作できませんでした。" };
        };
        try {
            const tried = [];
            if (controlFrame.tabId === tab.id && Date.now() - controlFrame.at < 5000) {
                tried.push(controlFrame.frameId);
                const result = await run(controlFrame.frameId).catch(() => null);
                if (result?.ok) {
                    controlFrame.at = Date.now();
                    activeMediaTab = tab;
                    return result;
                }
            }
            for (const frameId of (await probeControlFrames(tab.id, service)).slice(0, 6)) {
                if (tried.includes(frameId)) continue;
                const result = await run(frameId).catch((error) => ({ ok: false, error: error?.message }));
                if (result.ok) {
                    controlFrame = { tabId: tab.id, frameId, at: Date.now() };
                    activeMediaTab = tab;
                    return result;
                }
                lastError = result.error || lastError;
            }
        } catch (error) {
            lastError = error?.message || lastError;
        }
        activeMediaTab = null;   // 次は探し直す
        controlFrame = { tabId: 0, frameId: 0, at: 0 };
    }
    throw new Error(lastError);
}

async function controlMusicSite(action, seekRatio = 0) {
    if (!(await hasMusicSitePermission(musicMode))) {
        setPlayerMessage(`${MUSIC_SITES[musicMode].name}の読み取りを先に許可してください。`, true);
        return;
    }
    const result = await runMediaCommand(action, seekRatio);
    if ((action === "back" || action === "forward" || action === "seek") &&
        Number.isFinite(result?.currentTime) &&
        siteMusicTrack) {
        siteMusicTrack = {
            ...siteMusicTrack,
            currentTime: result.currentTime,
            duration: result.duration || siteMusicTrack.duration,
            progressPercent: result.duration
                ? result.currentTime / result.duration * 100
                : siteMusicTrack.progressPercent,
            sampledAt: Date.now()
        };
        siteMusicTracks[musicMode] = siteMusicTrack;
        updateMusicSummary(true);
    }
    if (action === "play" && siteMusicTrack) {
        const sampledAt = Date.now();
        const duration = Number(siteMusicTrack.duration) || 0;
        const currentTime = siteMusicTrack.isPlaying && Number.isFinite(siteMusicTrack.sampledAt)
            ? siteMusicTrack.currentTime + Math.max(0, sampledAt - siteMusicTrack.sampledAt) / 1000
            : siteMusicTrack.currentTime;
        siteMusicTrack = {
            ...siteMusicTrack,
            currentTime: duration > 0 ? Math.min(duration, currentTime) : currentTime,
            isPlaying: !siteMusicTrack.isPlaying,
            sampledAt
        };
        siteMusicTracks[musicMode] = siteMusicTrack;
    }
    updateMusicSummary();
    setPlayerMessage("再生操作を送信しました。");
    if (action === "next" || action === "previous") {
        for (const wait of [500, 1500, 3000]) setTimeout(() => refreshSiteMusicRead().catch(() => {}), wait);
    }
}

/* ---- 音量（サイト名の右のトグル。カーソルを合わせるとスライダーが出る） ---- */
const VOLUME_ICONS = {
    mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z"/></svg>',
    low: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>',
    high: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>'
};
const volumeSlider = $("#volumeSlider");
const volumeButton = $("#volumeButton");
let notchVolume = 1;
let volumeBeforeMute = 0.6;
let volumeBusy = false;
let volumePending = null;
let volumeSyncedAt = 0;

function renderVolume(volume, muted = false) {
    notchVolume = muted ? 0 : Math.max(0, Math.min(1, Number(volume) || 0));
    const percent = Math.round(notchVolume * 100);
    volumeSlider.value = String(percent);
    volumeSlider.style.setProperty("--vol", `${percent}%`);
    volumeSlider.setAttribute("aria-valuetext", `${percent}%`);
    volumeButton.innerHTML = notchVolume === 0 ? VOLUME_ICONS.mute : notchVolume < 0.5 ? VOLUME_ICONS.low : VOLUME_ICONS.high;
    const label = notchVolume === 0 ? "ミュート中（押すと戻す）" : `音量 ${percent}%（押すとミュート）`;
    volumeButton.setAttribute("aria-label", label);
    volumeButton.title = label;
}

/* スライダーを動かしている間は、最新の値だけを送る */
async function pushVolume(value) {
    volumePending = value;
    if (volumeBusy) return;
    volumeBusy = true;
    try {
        while (volumePending !== null) {
            const next = volumePending;
            volumePending = null;
            try {
                if (!(await hasMusicSitePermission(musicMode))) throw new Error(`${MUSIC_SITES[musicMode].name}の読み取りを先に許可してください。`);
                await runMediaCommand("volume", next);
            } catch (error) {
                setPlayerMessage(error.message, true);
                volumePending = null;
            }
        }
    } finally {
        volumeBusy = false;
    }
}

async function syncVolumeFromSite() {
    if (volumeBusy || Date.now() - volumeSyncedAt < 1500) return;
    volumeSyncedAt = Date.now();
    try {
        if (!(await hasMusicSitePermission(musicMode))) return;
        const result = await runMediaCommand("getVolume");
        renderVolume(result.volume, result.muted);
    } catch { /* 読めないときは表示をそのまま */ }
}

volumeSlider.addEventListener("input", () => {
    const value = Number(volumeSlider.value) / 100;
    if (value > 0) volumeBeforeMute = value;
    renderVolume(value);
    pushVolume(value);
});
volumeButton.addEventListener("click", () => {
    const next = notchVolume === 0 ? (volumeBeforeMute || 0.6) : 0;
    if (notchVolume > 0) volumeBeforeMute = notchVolume;
    renderVolume(next);
    pushVolume(next);
});
$("#volumeControl").addEventListener("pointerenter", syncVolumeFromSite);
$("#volumeControl").addEventListener("focusin", syncVolumeFromSite);
renderVolume(1);

/* ---- いいね／よくないね（音量の右） ---- */
var ratingKey = "";
var ratingAt = 0;

function renderRating(state) {
    document.getElementById("likeButton")?.setAttribute("aria-pressed", String(Boolean(state?.liked)));
    document.getElementById("dislikeButton")?.setAttribute("aria-pressed", String(Boolean(state?.disliked)));
}

/* 対応するサイトの曲・動画のときだけ表示。曲が変わったら、サイト側の状態を読み直す */
function updateRateControls() {
    const controls = document.getElementById("rateControls");
    if (!controls) return;
    const host = siteMusicTrack?.host || "";
    const supported = Boolean(siteMusicTrack) && (musicMode === "spotify" || musicMode === "youtube" || /(^|\.)youtube\.com$/.test(host));
    controls.hidden = !supported;
    document.getElementById("dislikeButton").hidden = musicMode === "spotify";
    const key = supported ? `${musicMode}|${siteMusicTrack.title}|${siteMusicTrack.artist}` : "";
    if (key !== ratingKey) {
        ratingKey = key;
        renderRating(null);
        if (key) setTimeout(() => syncRating(), 900);
    }
}

async function syncRating() {
    if (Date.now() - ratingAt < 1200) return;
    ratingAt = Date.now();
    try {
        if (!(await hasMusicSitePermission(musicMode))) return;
        renderRating(await runMediaCommand("getRating"));
    } catch { renderRating(null); }
}

async function sendRating(kind) {
    try {
        if (!(await hasMusicSitePermission(musicMode))) throw new Error(`${MUSIC_SITES[musicMode].name}の読み取りを先に許可してください。`);
        renderRating(await runMediaCommand(kind));
        setPlayerMessage(kind === "like" ? "いいねの操作を送信しました。" : "よくないねの操作を送信しました。");
    } catch (error) {
        setPlayerMessage(error.message, true);
    }
}

$("#likeButton").addEventListener("click", () => sendRating("like"));
$("#dislikeButton").addEventListener("click", () => sendRating("dislike"));

/* ================= 歌詞（いま流れている行だけを表示） ================= */
let lyricsOn = true;
let lyricsKey = "";
let lyricsData = null;      // { synced: [{ t, text }], plain: [text], estimated: bool }
let lyricsLoading = false;
let lyricsLastIndex = -2;

function cleanLyricsText(value) {
    return String(value || "")
        .replace(/#\S+/g, " ")
        .replace(/[\(\[（【「『][^\)\]）】」』]*(?:official|lyrics?|lyric|mv|m\/v|audio|video|visualizer|hd|4k|live|ver\.?|version|歌詞|公式|フル|full|short|ショート)[^\)\]）】」』]*[\)\]）】」』]/gi, " ")
        .replace(/\s*[-–—]\s*topic\s*$/i, "")
        .replace(/\s*(?:vevo|official)\s*$/i, "")
        .replace(/\s+/g, " ")
        .trim();
}

function lyricsTrackInfo() {
    const track = siteMusicTrack;
    if (!track?.title) return null;
    const host = String(track.host || "");
    let artist = cleanLyricsText(String(track.artist || "").split(/[•·|]/)[0]);
    let title = cleanLyricsText(track.title);
    // 「アーティスト - 曲名」形式のタイトルは、YouTubeなどのウェブだけ分ける
    // （Spotify・YouTube Musicの「曲名 - Remastered」などを誤って分けないため）
    const knownService = musicMode === "spotify" || musicMode === "youtube" || /(^|\.)(spotify\.com|music\.youtube\.com)$/.test(host);
    const split = knownService ? null : title.match(/^(.+?)\s+[-–—]\s+(.+)$/);
    if (split) { artist = cleanLyricsText(split[1]); title = cleanLyricsText(split[2]); }
    return { title, artist, duration: Math.round(Number(track.duration) || 0), key: `${title}|${artist}` };
}

/* 比較用：記号・空白・大文字小文字をそろえる */
const lyricsNorm = (value) => String(value || "").normalize("NFKC").toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, "");

/* 検索に使う曲名の候補（「- Remastered」「(feat. …)」などを外したもの） */
function lyricsTitleVariants(title) {
    const variants = [];
    const push = (value) => {
        const cleaned = cleanLyricsText(value);
        if (cleaned && !variants.includes(cleaned)) variants.push(cleaned);
    };
    push(title);
    push(title.replace(/\s*[-–—]\s*(?:\d{4}\s*)?(?:remaster(?:ed)?|remix|live|radio edit|single version|album version|mono|stereo|deluxe|bonus|acoustic|instrumental|sped up|slowed|from\b).*$/i, ""));
    push(title.replace(/[\(\[（【][^\)\]）】]*[\)\]）】]/g, ""));
    push(title.replace(/\s*(?:feat\.?|ft\.?|featuring|with)\s+.*$/i, ""));
    return variants.slice(0, 3);
}

function lyricsArtistVariants(artist) {
    const variants = [];
    for (const value of [artist, String(artist || "").split(/\s*(?:,|&|\/|;|×|feat\.?|ft\.?)\s*/i)[0]]) {
        const cleaned = cleanLyricsText(value);
        if (cleaned && !variants.includes(cleaned)) variants.push(cleaned);
    }
    return variants;
}

function parseLrc(text) {
    const lines = [];
    for (const raw of String(text || "").split(/\r?\n/)) {
        const stamps = [...raw.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];
        if (!stamps.length) continue;
        const content = raw.replace(/\[[^\]]*\]/g, "").trim();
        for (const stamp of stamps) lines.push({ t: Number(stamp[1]) * 60 + Number(stamp[2]), text: content });
    }
    return lines.sort((x, y) => x.t - y.t);
}

async function fetchLrclib(info) {
    const get = async (url) => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);
        try {
            const response = await fetch(url, { signal: controller.signal });
            return response.ok ? await response.json() : null;
        } catch {
            return null;
        } finally {
            clearTimeout(timer);
        }
    };
    const titles = lyricsTitleVariants(info.title);
    const artists = lyricsArtistVariants(info.artist);
    const wantTitles = titles.map(lyricsNorm).filter((value) => value.length >= 2);
    const wantArtists = artists.map(lyricsNorm).filter(Boolean);
    const hasLyrics = (entry) => Boolean(entry && (entry.syncedLyrics || entry.plainLyrics));
    /* 検索結果から、曲名が合っていて、アーティストか長さも合うものだけを選ぶ（まったく別の曲の歌詞を出さないため） */
    const pickBest = (list) => {
        const matches = (Array.isArray(list) ? list : []).filter((entry) => {
            if (!hasLyrics(entry)) return false;
            const title = lyricsNorm(entry.trackName || entry.name);
            const artist = lyricsNorm(entry.artistName);
            const titleOk = wantTitles.some((want) => title === want || title.includes(want) || want.includes(title));
            const artistOk = !wantArtists.length || wantArtists.some((want) => artist.includes(want) || want.includes(artist));
            // 長さが合わない版（スロー再生版・短縮版など）は、歌詞のタイミングも合わないので使わない
            const durationOk = !info.duration || !entry.duration || Math.abs(entry.duration - info.duration) <= 5;
            return titleOk && artistOk && durationOk;
        });
        const gap = (entry) => (info.duration && entry.duration ? Math.abs(entry.duration - info.duration) : 0);
        return matches.sort((x, y) => (Boolean(y.syncedLyrics) - Boolean(x.syncedLyrics)) || (gap(x) - gap(y)))[0] || null;
    };
    let hit = null;
    const exact = new URLSearchParams({ track_name: titles[0], artist_name: artists[0] || "" });
    if (info.duration) exact.set("duration", String(info.duration));
    const first = await get(`https://lrclib.net/api/get?${exact}`);
    if (hasLyrics(first)) hit = first;
    for (const title of titles) {
        if (hit) break;
        for (const artist of artists.length ? artists : [""]) {
            const result = await get(`https://lrclib.net/api/search?${new URLSearchParams({ track_name: title, artist_name: artist })}`);
            hit = pickBest(result);
            if (hit) break;
        }
    }
    if (!hit) hit = pickBest(await get(`https://lrclib.net/api/search?${new URLSearchParams({ q: `${artists[0] || ""} ${titles[0]}`.trim() })}`));
    if (!hit) hit = pickBest(await get(`https://lrclib.net/api/search?${new URLSearchParams({ q: titles[0] })}`));
    if (hit) {
        const synced = parseLrc(hit.syncedLyrics);
        if (synced.length) return { synced, plain: [], estimated: false };
        const plain = String(hit.plainLyrics || "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
        if (plain.length) return { synced: [], plain, estimated: true };
    }
    // LRCLIBに無いときの予備（歌詞の文字だけ。曲の長さに合わせておおよその位置で表示）
    if (artists[0]) {
        const backup = await get(`https://api.lyrics.ovh/v1/${encodeURIComponent(artists[0])}/${encodeURIComponent(titles[0])}`);
        const plain = String(backup?.lyrics || "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
        if (plain.length > 2) return { synced: [], plain, estimated: true };
    }
    return null;
}

async function readLyricsFromSite() {
    if (!globalThis.chrome?.scripting || !(await hasMusicSitePermission(musicMode))) return null;
    const tab = activeMediaTab || await findMusicTab(musicMode);
    if (!tab?.id) return null;
    const [result] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        args: [musicMode],
        func: async (service) => {
            const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
            const selectors = service === "spotify"
                ? ['[data-testid="lyrics-lyricsContent"]', '[data-testid="lyrics-container"]', '[data-testid="fullscreen-lyric"]', '[data-testid="lyrics-line"]']
                : ['ytmusic-player-page #lyrics', 'ytmusic-player-page [class*="lyrics"]', 'ytmusic-description-shelf-renderer .description', 'ytmusic-description-shelf-renderer'];
            const read = () => {
                if (service === "spotify") {
                    const lines = [...document.querySelectorAll('[data-testid="lyrics-line"]')].map((element) => element.innerText.trim()).filter(Boolean);
                    if (lines.length > 2) return lines.join("\n");
                }
                for (const selector of selectors) {
                    const text = document.querySelector(selector)?.innerText?.trim();
                    if (text && text.length > 20) return text;
                }
                return "";
            };
            let text = read();
            // YouTube Music：歌詞タブが使えるなら、一瞬だけ開いて読み、元のタブに戻す
            if (!text && service !== "spotify") {
                const tabs = [...document.querySelectorAll("ytmusic-player-page tp-yt-paper-tab")];
                const lyricsTab = tabs.find((tab) => /lyrics|歌詞|가사|歌词|歌詞|letra|paroles|songtext/i.test(tab.textContent) && tab.getAttribute("aria-disabled") !== "true" && !tab.hasAttribute("disabled"));
                const current = tabs.find((tab) => tab.hasAttribute("selected") || tab.getAttribute("aria-selected") === "true");
                if (lyricsTab && lyricsTab !== current) {
                    lyricsTab.click();
                    for (let i = 0; i < 8 && !text; i += 1) {
                        await wait(250);
                        text = read();
                    }
                    current?.click();
                }
            }
            return text.split("\n").filter((line) => !/^(source|lyrics provided by|ソース|出典)\s*[:：]/i.test(line.trim())).join("\n");
        }
    });
    const plain = String(result?.result || "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const info = lyricsTrackInfo();
    const flat = (text) => String(text || "").replace(/\s+/g, "").toLowerCase();
    if (info && plain.length <= 2 && plain.join("").length < 160 && flat(plain.join("")).includes(flat(info.title))) return null;
    return plain.length ? { synced: [], plain, estimated: true } : null;
}

var lyricsLines = [];
var lyricsFollow = true;
var lyricsIdleTimer = 0;
var lyricsMoveUntil = 0;
var lyricsAnimId = 0;

function cancelLyricsAnim() {
    if (lyricsAnimId) cancelAnimationFrame(lyricsAnimId);
    lyricsAnimId = 0;
}

/* 状態のメッセージ（探しています／見つかりません）を出す */
function showLyricLine(text, status = "") {
    const box = $("#lyricsContent");
    cancelLyricsAnim();
    lyricsLines = [];
    box.replaceChildren();
    box.classList.remove("is-list");
    if (text) box.textContent = text;
    box.hidden = !text;
    $("#lyricsStatus").textContent = status;
    $("#lyricsStatus").hidden = !status;
}

/* 歌詞の全行を一覧にする（スクロールで前後の歌詞を見られる） */
function renderLyricsList(data) {
    const box = $("#lyricsContent");
    const items = data.synced.length ? data.synced.map((line) => line.text) : data.plain;
    box.replaceChildren(...items.map((text, index) => {
        const row = document.createElement("div");
        row.className = "lyric-line";
        row.dataset.index = String(index);
        row.setAttribute("role", "button");
        row.tabIndex = 0;
        row.textContent = text || "♪";
        return row;
    }));
    lyricsLines = [...box.children];
    box.classList.add("is-list");
    box.dataset.estimated = data.estimated ? "1" : "";
    box.hidden = false;
    $("#lyricsStatus").hidden = true;
    lyricsFollow = true;
    lyricsLastIndex = -2;
    lyricsMoveUntil = performance.now() + 150;
    box.scrollTop = 0;
}

/* 指定の行を真ん中へ。bounce のときは、行き過ぎてから戻る「ぽよん」とした動き */
function scrollToLyric(index, bounce = false) {
    const box = $("#lyricsContent");
    const row = lyricsLines[Math.max(0, index)];
    if (!row) return;
    const max = Math.max(0, box.scrollHeight - box.clientHeight);
    const target = Math.max(0, Math.min(max, row.offsetTop - (box.clientHeight - row.offsetHeight) / 2));
    const from = box.scrollTop;
    if (Math.abs(target - from) < 1) return;
    cancelLyricsAnim();
    const duration = bounce ? 760 : 260;
    const start = performance.now();
    const ease = bounce
        ? (t) => 1 + 3.4 * Math.pow(t - 1, 3) + 2.4 * Math.pow(t - 1, 2)
        : (t) => 1 - Math.pow(1 - t, 3);
    const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        lyricsMoveUntil = now + 120;
        box.scrollTop = from + (target - from) * ease(t);
        lyricsAnimId = t < 1 ? requestAnimationFrame(step) : 0;
    };
    lyricsAnimId = requestAnimationFrame(step);
}

/* 自分でスクロールしたら追従を止め、3秒操作がなければ、いま流れている行へ戻る */
function lyricsUserActive() {
    lyricsFollow = false;
    cancelLyricsAnim();
    clearTimeout(lyricsIdleTimer);
    lyricsIdleTimer = setTimeout(() => {
        lyricsFollow = true;
        scrollToLyric(lyricsLastIndex, true);
    }, 3000);
}

/* 歌詞の行をタップしたら、その行の時間へ移動する */
async function seekToLyric(index) {
    if (!lyricsData || !siteMusicTrack) return;
    const duration = Number(siteMusicTrack.duration) || 0;
    if (!(duration > 0)) {
        setPlayerMessage("曲の長さを読み取れないため、歌詞からは移動できません。", true);
        return;
    }
    const time = lyricsData.synced.length ? lyricsData.synced[index].t : duration * index / Math.max(1, lyricsData.plain.length);
    clearTimeout(lyricsIdleTimer);
    lyricsFollow = true;
    siteMusicTrack = { ...siteMusicTrack, currentTime: time, sampledAt: Date.now() };   // すぐ画面に反映
    renderMusicProgress(true);
    try {
        await controlMusicSite("seek", Math.min(0.999, time / duration));
    } catch (error) {
        setPlayerMessage(error.message, true);
    }
}

{
    const box = $("#lyricsContent");
    box.addEventListener("wheel", lyricsUserActive, { passive: true });
    box.addEventListener("touchmove", lyricsUserActive, { passive: true });
    box.addEventListener("pointerdown", (event) => { if (event.target === box) lyricsUserActive(); });
    box.addEventListener("scroll", () => { if (performance.now() > lyricsMoveUntil) lyricsUserActive(); }, { passive: true });
    // ノッチの開閉などで幅・高さが変わったら、いま流れている行を真ん中に戻す（行の折り返しで位置がずれるため）
    if (globalThis.ResizeObserver) {
        let lastWidth = 0;
        new ResizeObserver(() => {
            const width = box.clientWidth;
            if (width && width !== lastWidth && lyricsFollow && lyricsLines.length) {
                lastWidth = width;
                const row = lyricsLines[Math.max(0, lyricsLastIndex)];
                if (row) {
                    const max = Math.max(0, box.scrollHeight - box.clientHeight);
                    lyricsMoveUntil = performance.now() + 150;
                    box.scrollTop = Math.max(0, Math.min(max, row.offsetTop - (box.clientHeight - row.offsetHeight) / 2));
                }
            }
        }).observe(box);
    }
    box.addEventListener("click", (event) => {
        const row = event.target.closest(".lyric-line");
        if (row) seekToLyric(Number(row.dataset.index));
    });
    box.addEventListener("keydown", (event) => {
        const row = event.target.closest?.(".lyric-line");
        if (row && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            seekToLyric(Number(row.dataset.index));
        }
    });
}

async function loadLyrics() {
    const info = lyricsTrackInfo();
    if (!lyricsOn) return;
    if (!info) {
        lyricsKey = "";
        lyricsData = null;
        showLyricLine("", "曲が再生されると、ここに歌詞が出ます。");
        return;
    }
    if (info.key === lyricsKey && (lyricsData || lyricsLoading)) return;
    lyricsKey = info.key;
    lyricsData = null;
    lyricsLoading = true;
    lyricsLastIndex = -2;
    showLyricLine("", "歌詞を探しています…");
    let data = null;
    try { data = await fetchLrclib(info); } catch (error) { console.error("歌詞を取得できませんでした。", error); }
    if (!data) {
        try { data = await readLyricsFromSite(); } catch (error) { console.error("サイトから歌詞を読み取れませんでした。", error); }
    }
    if (info.key !== lyricsKey) return;   // 曲が変わった
    lyricsLoading = false;
    lyricsData = data;
    if (!data) {
        showLyricLine("", `歌詞が見つかりませんでした（${[info.title, info.artist].filter(Boolean).join(" / ")}）`);
    } else {
        renderLyricsList(data);
        updateLyricLine(playbackNow());
    }
}

/* 歌詞を少し早めに出す（読み取りと表示の遅れを打ち消す）。Spotifyのように整数秒でしか読めないときは、もう少し早める */
function lyricLead() {
    return siteMusicTrack?.precise === false ? 0.85 : 0.45;
}

function updateLyricLine(currentTime) {
    if (!lyricsOn) return;
    const info = lyricsTrackInfo();
    if ((info?.key || "") !== lyricsKey) {
        loadLyrics();
        return;
    }
    if (!lyricsData || !lyricsLines.length) return;
    let index = -1;
    if (lyricsData.synced.length) {
        const lines = lyricsData.synced;
        for (let i = 0; i < lines.length; i += 1) {
            if (lines[i].t <= currentTime + lyricLead()) index = i; else break;
        }
    } else {
        const lines = lyricsData.plain;
        const duration = Number(siteMusicTrack?.duration) || 0;
        index = duration > 0 ? Math.min(lines.length - 1, Math.floor(currentTime / duration * lines.length)) : 0;
    }
    if (index === lyricsLastIndex) return;
    lyricsLines[lyricsLastIndex]?.classList.remove("is-current");
    lyricsLines[index]?.classList.add("is-current");
    lyricsLastIndex = index;
    if (lyricsFollow) scrollToLyric(index, false);
}

async function refreshSiteMusicRead() {
    const service = "web";
    try {
        if (await hasMusicSitePermission(service)) {
            await readMusicSite(service);
        }
    } catch (error) {
        console.error(`${MUSIC_SITES[service].name}を読み取れませんでした。`, error);
        const message = error.message || "サイトの読み取りに失敗しました。";
        if (service === "youtube") setYouTubeMessage(message, true);
        else setPlayerMessage(message, true);
    }
}

async function requestMusicSitePermission(service) {
    const site = MUSIC_SITES[service];
    if (!globalThis.chrome?.permissions?.request) {
        const message = "Chrome拡張機能として読み込んでから許可してください。";
        if (service === "youtube") setYouTubeMessage(message, true);
        else setPlayerMessage(message, true);
        return;
    }
    try {
        const granted = await chrome.permissions.request({
            origins: ALL_SITES,
            permissions: ["scripting"]
        });
        await updateMusicPermissionStatus();
        if (!granted) {
            const message = `Chromeで${site.name}の読み取りが許可されませんでした。`;
            if (service === "youtube") setYouTubeMessage(message, true);
            else setPlayerMessage(message, true);
            return;
        }
        await readMusicSite("web");
    } catch (error) {
        console.error(`${site.name}の読み取り許可に失敗しました。`, error);
        const message = error.message || "サイトの読み取り許可に失敗しました。";
        if (service === "youtube") setYouTubeMessage(message, true);
        else setPlayerMessage(message, true);
    }
}

async function removeMusicSitePermission() {
    try {
        const removed = await chrome.permissions.remove({ origins: ALL_SITES });
        await chrome.permissions.remove({ permissions: ["scripting"] }).catch(() => false);
        siteMusicTracks.web = null;
        siteMusicTrack = null;
        activeMediaTab = null;
        updateMusicSummary(true);
        await updateMusicPermissionStatus();
        setSettingsFeedback(removed ? "すべてのサイトの読み取り許可を解除しました。" : "許可は解除されていません。", !removed);
    } catch (error) {
        console.error("読み取り許可を解除できませんでした。", error);
        setSettingsFeedback(error.message || "許可を解除できませんでした。", true);
    }
}

function openSettings() {
    $("#displayName").value = localStorage.getItem(DISPLAY_NAME_KEY) || "";
    $("#personalMottoInput").value = localStorage.getItem(PERSONAL_MOTTO_KEY) || "";
    $("#personalTheme").value = localStorage.getItem(PERSONAL_THEME_KEY) || "glass";
    setSettingsFeedback("");
    updateMusicPermissionStatus().catch((error) => {
        console.error("音楽サイトの許可状態を確認できませんでした。", error);
        setSettingsFeedback("音楽サイトの許可状態を確認できませんでした。", true);
    });
    settingsDialog.showModal();
}

function openAppearance() {
    applyCardStyle(readCardStyle());
    $("#appearancePreviewTime").textContent = timeElement.textContent;
    $("#appearanceFeedback").textContent = "";
    $("#appearanceFeedback").classList.remove("is-error");
    $("#appearanceDialog").showModal();
    if (!backgroundImage.hidden) {
        setBackgroundPreview("image/jpeg", backgroundImage.currentSrc || backgroundImage.src);
    } else if (!backgroundVideo.hidden && backgroundVideo.currentSrc) {
        setBackgroundPreview(backgroundVideo.currentSrc.endsWith(".webm") ? "video/webm" : "video/mp4", backgroundVideo.currentSrc);
    } else {
        setBackgroundPreview("", "");
    }
}

function openMusicTab(url) {
    if (globalThis.chrome?.tabs?.create) {
        chrome.tabs.create({ url });
    } else {
        window.open(url, "_blank", "noopener,noreferrer");
    }
}

updateClock();
setInterval(updateClock, 1000);
renderFavorites();
renderHomeWidgets();
window.addEventListener("resize", renderHomeWidgets);
renderFavoriteTemplates();
renderDailyPlanner();
updatePersonalGreeting();
refreshDailyPrompt();
Promise.resolve().then(() => apiKeyStorage().get(AI_PROVIDER_STORAGE)).then((saved) => {
    const providerId = Object.hasOwn(AI_PROVIDERS, saved[AI_PROVIDER_STORAGE])
        ? saved[AI_PROVIDER_STORAGE]
        : "gemini";
    $("#aiProvider").value = providerId;
    updateAiProviderSettings();
}).catch((error) => {
    console.error("AIプロバイダー設定を読み込めませんでした。", error);
    $("#aiSettingsFeedback").textContent = error.message || "AIプロバイダー設定を読み込めませんでした。";
});
restoreCustomBackground();
try { localStorage.removeItem(CARD_OPACITY_KEY); } catch { /* 古い透明度の設定を片付けるだけ */ }
applyCardOpacity(14);
applyCardStyle(readCardStyle());
setMusicMode();
updateMusicPermissionStatus().catch((error) => {
    console.error("音楽サイトの許可状態を確認できませんでした。", error);
});

try {
    localStorage.removeItem("myChromeHome.spotifyClientId");
    localStorage.removeItem("myChromeHome.spotifyTokens");
} catch (error) {
    console.error("以前のSpotify連携情報を削除できませんでした。", error);
}

$("#appearanceDialog").addEventListener("close", () => backgroundPreviewVideo.pause());

backgroundVideo.addEventListener("error", () => {
    if (!backgroundVideo.hidden) setBackgroundStatus("動画を読み込めません。別のMP4またはWebMをお試しください。", true);
});

setInterval(() => {
    if (!document.hidden) refreshSiteMusicRead();
}, 4000);
/* 再生位置：ノッチを開いているときは約0.2秒ごとに表示を進める（歌詞をリアルタイムに合わせるため） */
let renderTick = 0;
setInterval(() => {
    if (document.hidden || !siteMusicTrack?.isPlaying) return;
    renderTick += 1;
    if (!$("#musicNotch").classList.contains("is-collapsed") || renderTick % 5 === 0) renderMusicProgress();
}, 200);

/* サイト側の再生位置を1秒ごと（閉じているときは4秒ごと）に読み取り、時計を補正する */
let timePollBusy = false;
let timePollTick = 0;
let timePollSkipUntil = 0;
async function pollPlaybackTime() {
    if (timePollBusy || document.hidden || !siteMusicTrack || Date.now() < timePollSkipUntil) return;
    timePollTick += 1;
    if ($("#musicNotch").classList.contains("is-collapsed") && timePollTick % 8 !== 0) return;
    timePollBusy = true;
    try {
        const started = Date.now();
        const sample = await runMediaCommand("getTime");
        applyTimeSample(sample, (started + Date.now()) / 2);   // 往復の真ん中を、読み取った時刻とみなす
        renderMusicProgress();
    } catch {
        timePollSkipUntil = Date.now() + 3000;   // 読めないときは少し間をあける
    } finally {
        timePollBusy = false;
    }
}
setInterval(pollPlaybackTime, 500);   // 開いている間は0.5秒ごとに実際の位置を読み取って合わせる

/* 歌詞だけは、画面の描画に合わせてなめらかに（0.2秒おきだと最大0.2秒遅れて見えるため） */
/* 進捗バーと時間も、画面の描画に合わせて毎フレーム更新する */
(function progressFrameLoop() {
    if (!document.hidden && siteMusicTrack?.isPlaying && !seekDragging && !$("#musicNotch").classList.contains("is-collapsed")) {
        const duration = Number(siteMusicTrack.duration) || 0;
        if (duration > 0) {
            const now = playbackNow();
            $("#playbackProgress").style.width = `${Math.min(100, now / duration * 100)}%`;
            const text = formatMusicTime(now);
            const label = $("#playbackElapsed");
            if (label.textContent !== text) label.textContent = text;
        }
    }
    requestAnimationFrame(progressFrameLoop);
})();

(function lyricFrameLoop() {
    if (!document.hidden && siteMusicTrack?.isPlaying && lyricsOn && !$("#musicNotch").classList.contains("is-collapsed") && lyricsData) {
        updateLyricLine(playbackNow());
    }
    requestAnimationFrame(lyricFrameLoop);
})();

/* 読み取った位置を時計に反映する。誤差だけなら今の時計を少し寄せるだけ（表示がガタつかない）、大きくずれたら（シークなど）その場で合わせる */
function applyTimeSample(sample, at = Date.now()) {
    const track = siteMusicTrack;
    if (!track || !sample || !Number.isFinite(sample.currentTime)) return;
    const predicted = playbackNow({ ...track, sampledAt: track.sampledAt });
    const gap = Math.abs(sample.currentTime - predicted);
    const tolerance = sample.precise ? 0.35 : 1.4;
    let time = sample.currentTime + (track.isPlaying && sample.playing ? Math.max(0, Date.now() - at) / 1000 : 0);
    if (track.isPlaying && sample.playing && gap < tolerance) time = predicted + (time - predicted) * 0.6;
    const changedState = Boolean(sample.playing) !== Boolean(track.isPlaying);
    siteMusicTrack = {
        ...track,
        currentTime: time,
        duration: Number(sample.duration) > 0 ? Number(sample.duration) : track.duration,
        isPlaying: Boolean(sample.playing),
        rate: Number(sample.rate) > 0 ? Number(sample.rate) : (track.rate || 1),
        precise: sample.precise !== false,
        sampledAt: Date.now()
    };
    if (Number(sample.rate) > 0 && Number(sample.rate) !== playbackRateNow) { playbackRateNow = Number(sample.rate); renderSpeedButton(); }
    siteMusicTracks[musicMode] = siteMusicTrack;
    if (changedState) updateMusicSummary(true);
}

document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !backgroundVideo.hidden && backgroundVideo.paused) {
        backgroundVideo.play().catch((error) => {
            if (error.name !== "AbortError") {
                console.error("背景動画を再開できませんでした。", error);
                setBackgroundStatus("背景動画を再開できませんでした。", true);
            }
        });
    }
    if (!document.hidden) refreshSiteMusicRead();
});

/* 検索まわり（検索エンジンの切り替え・URLの先読み）は末尾のブロックに */

document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInput.focus();
        searchInput.select();
    }
});

$("#editFavoritesButton").addEventListener("click", () => {
    openWidgetPicker();
});

/* ================= ホームカードの編集モード（ドラッグ移動・カスタムカードのタイトルはこの間だけ） ================= */
function setCardEditMode(on) {
    document.body.classList.toggle("card-edit-mode", on);
    const toggle = $("#cardEditToggle");
    toggle.setAttribute("aria-pressed", String(on));
    toggle.textContent = on ? "編集中 ✓" : "編集";
    $("#cardEditDone").hidden = !on;
}

$("#cardEditToggle").addEventListener("click", () => {
    const next = !document.body.classList.contains("card-edit-mode");
    setCardEditMode(next);
    if (next) $("#widgetPickerDialog").close();   // 閉じて、そのままカードをドラッグできるように
});
$("#cardEditDone").addEventListener("click", () => setCardEditMode(false));
setCardEditMode(false);

$("#appearanceButton").addEventListener("click", openAppearance);
for (const id of ["cardTintInput", "cardRadiusInput", "cardBlurInput", "cardGlowInput", "cardShadowInput", "cardBorderInput", "cardSaturationInput"]) {
    $(`#${id}`).addEventListener("input", saveCardStyle);
}

$("#memoEditorNewButton").addEventListener("click", () => {
    if (!activeMemoWidgetId) return;
    persistActiveMemo();
    $("#memoSearchInput").value = "";
    const noteId = addMemoNote(activeMemoWidgetId, false);
    if (noteId) {
        activeMemoNoteId = noteId;
        loadMemoEditorNote(noteId);
        $("#memoEditorTitle").focus();
    }
});
$("#memoSearchInput").addEventListener("input", renderMemoEditorList);
$("#memoEditorTitle").addEventListener("input", scheduleMemoEditorSave);
$("#memoEditorBody").addEventListener("input", scheduleMemoEditorSave);
$("#memoEditorBody").addEventListener("click", openMemoLinkOnClick);
$("#memoEditorBody").addEventListener("paste", (event) => {
    event.preventDefault();
    const text = event.clipboardData?.getData("text/plain") || "";
    document.execCommand("insertText", false, text);
});
$("#memoEditorBody").addEventListener("keyup", rememberMemoSelection);
$("#memoEditorBody").addEventListener("mouseup", rememberMemoSelection);
document.addEventListener("selectionchange", rememberMemoSelection);
$("#memoNoteList").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    const targetId = button?.dataset.noteId;
    if (!targetId || targetId === activeMemoNoteId) return;
    persistActiveMemo();
    const collection = normalizeMemoNotes(activeMemoWidgetId);
    collection.activeId = targetId;
    if (!saveMemoNotes(activeMemoWidgetId, collection)) return;
    loadMemoEditorNote(targetId);
});
$("#memoEditorDialog").addEventListener("close", () => {
    persistActiveMemo();
    renderHomeWidgets();
    activeMemoWidgetId = "";
    activeMemoNoteId = "";
});
$("#closeMemoEditorButton").addEventListener("click", () => $("#memoEditorDialog").close());
$("#memoDeleteButton").addEventListener("click", () => {
    if (!activeMemoWidgetId || !activeMemoNoteId) return;
    if (!window.confirm("このメモを削除しますか？")) return;
    clearTimeout(memoSaveTimeout);
    const collection = normalizeMemoNotes(activeMemoWidgetId);
    const notes = collection.notes.filter((note) => note.id !== activeMemoNoteId);
    const nextId = notes[0]?.id || "";
    if (!saveMemoNotes(activeMemoWidgetId, { notes, activeId: nextId })) {
        $("#memoEditorSaveStatus").textContent = "削除を保存できませんでした";
        return;
    }
    if (nextId) {
        loadMemoEditorNote(nextId);
    } else {
        activeMemoNoteId = "";
        $("#memoEditorTitle").value = "";
        $("#memoEditorBody").replaceChildren();
        activeMemoColor = "silver";
        renderMemoColorPalette();
        $("#memoEditorSaveStatus").textContent = "メモを削除しました";
        updateMemoEditorCount();
        renderMemoEditorList();
    }
});
$("#memoExportButton").addEventListener("click", () => {
    persistActiveMemo();
    exportMemo($("#memoEditorTitle").value, $("#memoEditorBody").innerHTML);
});
$("#memoEditorDialog").querySelectorAll("[data-memo-command]").forEach((button) => {
    button.addEventListener("mousedown", (event) => event.preventDefault());
    button.addEventListener("click", () => {
        applyMemoCommand(button.dataset.memoCommand);
    });
});
$("#memoInsertLinkButton").addEventListener("mousedown", (event) => event.preventDefault());
$("#memoInsertLinkButton").addEventListener("click", () => {
    const value = window.prompt("リンク先URL（https:// または http://）");
    if (!value) return;
    if (!isSafeUrl(value)) {
        $("#memoEditorSaveStatus").textContent = "http:// または https:// から始まるURLを入力してください。";
        return;
    }
    applyMemoCommand("createLink", new URL(value).href);
});
$("#memoColorPalette").addEventListener("click", (event) => {
    const button = event.target.closest("[data-memo-color]");
    if (!button) return;
    activeMemoColor = button.dataset.memoColor;
    renderMemoColorPalette();
    scheduleMemoEditorSave();
});
$("#memoBlockStyle").addEventListener("change", (event) => {
    applyMemoCommand("formatBlock", `<${event.currentTarget.value}>`);
});
$("#memoFontSize").addEventListener("change", (event) => {
    const legacySize = ({ "12": "2", "14": "3", "16": "4", "20": "5", "28": "6" })[event.currentTarget.value];
    applyMemoCommand("fontSize", legacySize);
    event.currentTarget.value = "14";
});
$("#memoEditorDialog").querySelectorAll("[data-memo-align]").forEach((button) => {
    button.addEventListener("mousedown", (event) => event.preventDefault());
    button.addEventListener("click", () => applyMemoCommand(`justify${button.dataset.memoAlign[0].toUpperCase()}${button.dataset.memoAlign.slice(1)}`));
});
for (const [id, command] of [["memoTextColor", "foreColor"], ["memoHighlightColor", "hiliteColor"]]) {
    const input = $(`#${id}`);
    input.addEventListener("pointerdown", rememberMemoSelection);
    input.addEventListener("focus", rememberMemoSelection);
    input.addEventListener("input", () => applyMemoCommand(command, input.value));
}
$("#memoClearFormatButton").addEventListener("mousedown", (event) => event.preventDefault());
$("#memoClearFormatButton").addEventListener("click", () => {
    applyMemoCommand("removeFormat");
    applyMemoCommand("formatBlock", "<P>");
    applyMemoCommand("justifyLeft");
});

$("#closeEditorButton").addEventListener("click", () => {
    favoriteEditor.hidden = true;
    editingFavorites = false;
    renderFavorites();
});

$("#widgetPickerDialog").querySelectorAll("[data-widget-add]").forEach((button) => {
    button.addEventListener("click", () => addHomeWidget(button.dataset.widgetAdd));
});

function updateImageWidgetPreview() {
    const widthInput = $("#imageWidgetWidthInput");
    const heightInput = $("#imageWidgetHeightInput");
    const width = Number(widthInput.value);
    const height = Number(heightInput.value);
    const valid = Number.isInteger(width) && width >= 160 && width <= 1200 &&
        Number.isInteger(height) && height >= 120 && height <= 900;
    $("#confirmImageWidgetButton").disabled = !valid || !pendingWidgetImage;
    $("#imageWidgetSetupFeedback").textContent = valid
        ? `${width} × ${height}px · 追加後はこのサイズに固定されます`
        : "幅は160〜1200px、高さは120〜900pxで入力してください。";
    if (!valid) return;
    const scale = Math.min(1, 420 / width, 280 / height);
    const preview = $("#imageWidgetPreview");
    preview.style.width = `${Math.round(width * scale)}px`;
    preview.style.height = `${Math.round(height * scale)}px`;
    preview.setAttribute("aria-label", `画像カードのライブプレビュー ${width} × ${height}px`);
}

function clearPendingWidgetImage() {
    if (pendingWidgetImageUrl) URL.revokeObjectURL(pendingWidgetImageUrl);
    pendingWidgetImageUrl = null;
    pendingWidgetImage = null;
    $("#imageWidgetPreview").replaceChildren(widgetElement("span", "", "画像プレビュー"));
    updateImageWidgetPreview();
}

$("#addImageWidgetButton").addEventListener("click", () => {
    $("#widgetPickerDialog").close();
    clearPendingWidgetImage();
    $("#imageWidgetFileInput").value = "";
    $("#imageWidgetSetupDialog").showModal();
});
$("#chooseImageWidgetFileButton").addEventListener("click", () => $("#imageWidgetFileInput").click());
$("#imageWidgetFileInput").addEventListener("change", (event) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
        $("#imageWidgetSetupFeedback").textContent = "画像ファイルを選択してください。";
        $("#imageWidgetSetupFeedback").classList.add("is-error");
        event.currentTarget.value = "";
        return;
    }
    clearPendingWidgetImage();
    pendingWidgetImage = file;
    pendingWidgetImageUrl = URL.createObjectURL(file);
    const previewImage = widgetElement("img", "");
    previewImage.src = pendingWidgetImageUrl;
    previewImage.alt = "";
    $("#imageWidgetPreview").replaceChildren(previewImage);
    $("#imageWidgetSetupFeedback").classList.remove("is-error");
    updateImageWidgetPreview();
});
$("#imageWidgetWidthInput").addEventListener("input", updateImageWidgetPreview);
$("#imageWidgetHeightInput").addEventListener("input", updateImageWidgetPreview);
$("#cancelImageWidgetButton").addEventListener("click", () => $("#imageWidgetSetupDialog").close());
$("#imageWidgetSetupDialog").addEventListener("close", clearPendingWidgetImage);
$("#confirmImageWidgetButton").addEventListener("click", async () => {
    if (!pendingWidgetImage) return;
    const width = Number($("#imageWidgetWidthInput").value);
    const height = Number($("#imageWidgetHeightInput").value);
    const widget = {
        id: crypto.randomUUID(),
        type: IMAGE_WIDGET_TYPE,
        page: currentPage,
        size: "small",
        width,
        height
    };
    const assetId = `${IMAGE_WIDGET_ASSET_PREFIX}${widget.id}`;
    const button = $("#confirmImageWidgetButton");
    button.disabled = true;
    $("#imageWidgetSetupFeedback").textContent = "画像を保存しています…";
    try {
        await putAsset(assetId, pendingWidgetImage, pendingWidgetImage.name);
        homeWidgets.push(widget);
        if (!saveHomeWidgets()) {
            homeWidgets.pop();
            await deleteAsset(assetId);
            return;
        }
        renderHomeWidgets();
        $("#imageWidgetSetupDialog").close();
    } catch (error) {
        console.error("画像カードを追加できませんでした。", error);
        $("#imageWidgetSetupFeedback").textContent = error.message || "画像カードを追加できませんでした。";
        $("#imageWidgetSetupFeedback").classList.add("is-error");
        button.disabled = false;
    }
});

$("#favoriteTemplateSearch").addEventListener("input", renderFavoriteTemplates);
$("#widgetPickerDialog").querySelectorAll("[data-template-filter]").forEach((button) => {
    button.addEventListener("click", () => {
        $("#widgetPickerDialog").querySelectorAll("[data-template-filter]").forEach((filter) => {
            const selected = filter === button;
            filter.classList.toggle("is-active", selected);
            filter.setAttribute("aria-pressed", String(selected));
        });
        renderFavoriteTemplates();
    });
});

$("#openFavoritesEditorButton").addEventListener("click", openFavoritesEditor);

favoriteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = $("#favoriteName").value.trim();
    const url = $("#favoriteUrl").value.trim();
    if (!name || !isSafeUrl(url)) {
        $("#favoriteUrl").setCustomValidity("http:// または https:// から始まるURLを入力してください。");
        $("#favoriteUrl").reportValidity();
        $("#favoriteUrl").setCustomValidity("");
        return;
    }

    const favorite = { id: crypto.randomUUID(), icon: "✦", name, url: new URL(url).href, siteIcon: $("#favoriteAutoIcon").checked };
    try {
        if (pendingFavoriteImage) {
            await putAsset(`favorite:${favorite.id}`, pendingFavoriteImage, pendingFavoriteImage.name);
        }
    } catch (error) {
        console.error("お気に入り画像を保存できませんでした。", error);
        setPlayerMessage(error.message, true);
        return;
    }

    favorites.push(favorite);
    if (!saveFavorites()) {
        favorites.pop();
        if (pendingFavoriteImage) {
            await deleteAsset(`favorite:${favorite.id}`).catch((error) => {
                console.error("保存に失敗したお気に入り画像を削除できませんでした。", error);
            });
        }
        return;
    }
    renderFavorites();
    renderHomeWidgets();
    favoriteForm.reset();
    clearPendingFavoriteImage();
    favoriteIconFallback.textContent = "✦";
    $("#favoriteName").focus();
});

$("#chooseFavoriteImageButton").addEventListener("click", () => favoriteImageInput.click());
favoriteImageInput.addEventListener("change", () => {
    const file = favoriteImageInput.files?.[0];
    if (!file) {
        return;
    }
    if (!file.type.startsWith("image/")) {
        setPlayerMessage("アイコンには画像ファイルを選択してください。", true);
        favoriteImageInput.value = "";
        return;
    }
    setFavoriteImagePreview(file);
});

$("#removeFavoriteImageButton").addEventListener("click", () => {
    clearPendingFavoriteImage();
});

$("#favoriteUrl").addEventListener("input", refreshAutoIconPreview);
$("#favoriteAutoIcon").addEventListener("change", refreshAutoIconPreview);

$("#chooseBackgroundButton").addEventListener("click", () => {
    $("#backgroundVideoInput").click();
});

$("#backgroundVideoInput").addEventListener("change", async (event) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) {
        return;
    }
    const isImage = file.type.startsWith("image/");
    const hasSupportedVideoExtension = /\.(mp4|webm)$/i.test(file.name);
    const isSupportedVideo = file.type === "video/mp4" ||
        file.type === "video/webm" ||
        (!file.type && hasSupportedVideoExtension);
    if (!isImage && !isSupportedVideo) {
        setBackgroundStatus("画像、MP4またはWebM形式のファイルを選んでください。", true);
        return;
    }

    setBackgroundStatus("壁紙を保存しています…");
    try {
        await putAsset(BACKGROUND_ASSET_ID, file, file.name);
        clearBackgroundUrl();
        await applyBackgroundMedia(file, file.name, file.type || (isImage ? "image/jpeg" : "video/mp4"));
    } catch (error) {
        console.error("壁紙を保存できませんでした。", error);
        setBackgroundStatus(error.message, true);
    }
});

$("#resetBackgroundButton").addEventListener("click", async () => {
    try {
        await deleteAsset(BACKGROUND_ASSET_ID);
        clearBackgroundUrl();
        await showDefaultBackground();
        markSampleVideos();
    } catch (error) {
        console.error("元の背景に戻せませんでした。", error);
        setBackgroundStatus(error.message, true);
    }
});

$("#spotifySettingsButton").addEventListener("click", openSettings);
$("#connectSpotifyButton").addEventListener("click", async () => {
    if (await hasMusicSitePermission("web")) await refreshSiteMusicRead(); else await requestMusicSitePermission("web");
});
$("#requestSpotifyPermissionButton").addEventListener("click", () => requestMusicSitePermission("web"));
$("#removeSpotifyPermissionButton").addEventListener("click", () => removeMusicSitePermission());
$("#siteLinks").addEventListener("click", (event) => { const link = event.target.closest(".site-link"); if (link) openMusicTab(link.dataset.url); });
$("#openSpotifySettingsButton").addEventListener("click", () => openMusicTab("https://www.youtube.com"));

backgroundBlurInput.addEventListener("input", () => {
    applyBackgroundBlur(backgroundBlurInput.value);
    try {
        localStorage.setItem(BACKGROUND_BLUR_KEY, backgroundBlurInput.value);
    } catch (error) {
        console.error("壁紙のぼかし設定を保存できませんでした。", error);
        setBackgroundStatus("ぼかし設定を保存できませんでした。", true);
    }
});

backgroundSoundInput.addEventListener("change", async () => {
    setBackgroundSound(backgroundSoundInput.checked);
    if (!backgroundVideo.hidden) {
        try {
            if (backgroundSoundEnabled) await backgroundVideo.play();
            else backgroundVideo.muted = true;
        } catch (error) {
            console.error("壁紙動画の音声を再生できませんでした。", error);
            setBackgroundSound(false);
            setBackgroundStatus("ブラウザーが音声付き再生をブロックしました。動画上で再生を開始してください。", true);
        }
    }
});

/* ノッチの右側：今週のカレンダーと今日の予定、バッテリー */
function renderNotchWeek() {
    const now = new Date();
    $("#weekMonth").textContent = now.toLocaleDateString(uiLocale(), { month: "short" });
    $("#weekYear").textContent = String(now.getFullYear());
    const strip = $("#weekStrip");
    strip.replaceChildren();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    for (let i = 0; i < 7; i += 1) {
        const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        const cell = widgetElement("div", `week-day${day.toDateString() === now.toDateString() ? " is-today" : ""}`);
        cell.append(widgetElement("span", "", day.toLocaleDateString(uiLocale(), { weekday: "short" })), widgetElement("b", "", String(day.getDate())));
        strip.append(cell);
    }
    const box = $("#weekEvents");
    box.replaceChildren();
    let events = [];
    try {
        const calendar = homeWidgets.find((widget) => widget.type === "calendar");
        if (calendar && typeof calLoadEvents === "function") events = calEventsOn(calLoadEvents(calendar.id), localDateKey(now));
    } catch (error) {
        console.error("予定を読み込めませんでした。", error);
    }
    if (!events.length) {
        const empty = widgetElement("i", "week-empty-icon");
        empty.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm-2 7h14v10H5V9Zm9.700 1.700-3.200 3.200-1.500-1.500-1.200 1.200 2.700 2.700 4.400-4.400-1.200-1.200Z"/></svg>';
        box.append(empty, widgetElement("strong", "", "今日の予定はなし"), widgetElement("span", "", ""));
        return;
    }
    for (const event of events.slice(0, 3)) {
        const row = widgetElement("div", "week-event");
        row.append(widgetElement("em", "", typeof calTimeLabel === "function" ? calTimeLabel(event) : event.time), widgetElement("span", "", event.title));
        box.append(row);
    }
    if (events.length > 3) box.append(widgetElement("span", "week-more", `ほか${events.length - 3}件`));
}

function updateNotchBattery(battery) {
    const level = Math.round(battery.level * 100);
    $("#notchBattery").hidden = false;
    $("#notchBatteryText").textContent = `${level}%`;
    $("#notchBatteryFill").setAttribute("width", String(Math.max(1, 21 * battery.level)));
    $("#notchBattery").classList.toggle("is-charging", battery.charging);
    $("#notchBattery").classList.toggle("is-low", level <= 20 && !battery.charging);
}
if (navigator.getBattery) {
    navigator.getBattery().then((battery) => {
        updateNotchBattery(battery);
        for (const name of ["levelchange", "chargingchange"]) battery.addEventListener(name, () => updateNotchBattery(battery));
    }).catch(() => { /* バッテリー情報なし */ });
}
renderNotchWeek();

/* ノッチの設定（開く待ち時間・開く時間・大きさ・背景） */
const NOTCH_KEY = "myChromeHome.notchCfg";
const DEFAULT_NOTCH = { fade: true, fadeAmt: 26, bounce: true, delay: 350, speed: 550, size: 140, color: "#000000", opacity: 100, blur: 0, dim: 35, mediaUrl: DEFAULT_NOTCH_IMAGE, mediaFile: false, mediaType: "", radius: 24, edge: 0, shadow: 45, accent: "" };
const NOTCH_ASSET_ID = "notch-bg";
let notchMediaObjectUrl = "";
let notchCfg = { ...DEFAULT_NOTCH };
try {
    const saved = JSON.parse(localStorage.getItem(NOTCH_KEY) || "{}");
    for (const key of Object.keys(DEFAULT_NOTCH)) if (typeof saved[key] === typeof DEFAULT_NOTCH[key]) notchCfg[key] = saved[key];
} catch { /* 標準 */ }

function applyNotchCfg(persist = false) {
    const root = document.body.style;
    const savedHex = /^#[0-9a-f]{6}$/i.test(notchCfg.color) ? notchCfg.color : "#000000";
    // 無色の黒・白のテーマでは、ノッチも黒・白にそろえる
    const monoTheme = document.body.dataset.ui;
    const hex = monoTheme === "monowhite" ? "#ffffff" : monoTheme === "monoblack" ? "#000000" : savedHex;
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    root.setProperty("--notch-bg", `rgba(${r}, ${g}, ${b}, ${notchCfg.opacity / 100})`);
    root.setProperty("--notch-blur", `${notchCfg.blur}px`);
    root.setProperty("--notch-op", String(notchCfg.opacity / 100));
    // 下側をすこし透かす：下に向かって背景の濃さを約84%まで下げ、うすくぼかす
    if (notchCfg.fade === false) { notchCfg.fadeAmt = 0; notchCfg.fade = true; }   // 古い設定（オフ）は、量0に置き換える
    if (typeof notchCfg.fadeAmt !== "number" || !isFinite(notchCfg.fadeAmt)) notchCfg.fadeAmt = DEFAULT_NOTCH.fadeAmt;
    const fadeAmt = Math.max(0, Math.min(100, notchCfg.fadeAmt));
    const fade = fadeAmt > 0;
    root.setProperty("--notch-bg-bottom", `rgba(${r}, ${g}, ${b}, ${(notchCfg.opacity / 100) * (1 - fadeAmt / 100)})`);
    root.setProperty("--notch-blur-eff", `${fade ? Math.max(notchCfg.blur, 6) : notchCfg.blur}px`);
    document.body.classList.toggle("notch-fade", fade);
    $("#notchFadeInput").value = String(fadeAmt); $("#notchFadeValue").textContent = `${fadeAmt}%`;
    root.setProperty("--notch-zoom", String(notchCfg.size / 100));
    root.setProperty("--notch-dur", `${notchCfg.speed}ms`);
    root.setProperty("--notch-ease", notchCfg.bounce ? "cubic-bezier(0.34, 1.7, 0.5, 1)" : "cubic-bezier(0.22, 0.61, 0.36, 1)");
    document.body.classList.toggle("notch-bounce", notchCfg.bounce);
    // 明るい背景色のときは文字を暗くする
    document.body.classList.toggle("notch-light", (r * 299 + g * 587 + b * 114) / 1000 > 160 && notchCfg.opacity > 55);
    $("#notchBounceInput").checked = notchCfg.bounce;
    $("#notchDelayInput").value = notchCfg.delay; $("#notchDelayValue").textContent = `${notchCfg.delay}ms`;
    $("#notchSpeedInput").value = notchCfg.speed; $("#notchSpeedValue").textContent = `${notchCfg.speed}ms`;
    $("#notchSizeInput").value = notchCfg.size; $("#notchSizeValue").textContent = `${notchCfg.size}%`;
    $("#notchColorInput").value = savedHex;
    $("#notchOpacityInput").value = notchCfg.opacity; $("#notchOpacityValue").textContent = `${notchCfg.opacity}%`;
    $("#notchBlurInput").value = notchCfg.blur; $("#notchBlurValue").textContent = `${notchCfg.blur}px`;
    $("#notchDimInput").value = notchCfg.dim; $("#notchDimValue").textContent = `${notchCfg.dim}%`;
    root.setProperty("--notch-dim", String(notchCfg.dim / 100));
    // 形・縁・影・強調色（初期値のままなら、これまでの見た目を変えない）
    root.setProperty("--notch-radius", `${notchCfg.radius}px`);
    root.setProperty("--notch-edge", String(notchCfg.edge / 100));
    root.setProperty("--notch-shadow", String(notchCfg.shadow / 100));
    document.body.classList.toggle("notch-shape-custom", notchCfg.radius !== 24 || notchCfg.edge !== 0 || notchCfg.shadow !== 45);
    const accentOk = /^#[0-9a-f]{6}$/i.test(notchCfg.accent);
    root.setProperty("--notch-accent-user", accentOk ? notchCfg.accent : "#ffffff");
    document.body.classList.toggle("notch-accent-fixed", accentOk);
    $("#notchMediaClear").hidden = !(notchCfg.mediaFile || notchCfg.mediaUrl);
    if (persist) {
        try { localStorage.setItem(NOTCH_KEY, JSON.stringify(notchCfg)); } catch (error) { console.error("ノッチの設定を保存できませんでした。", error); }
    }
}
for (const [id, key, parse] of [
    ["#notchDelayInput", "delay", Number], ["#notchSpeedInput", "speed", Number], ["#notchSizeInput", "size", Number],
    ["#notchOpacityInput", "opacity", Number], ["#notchBlurInput", "blur", Number], ["#notchFadeInput", "fadeAmt", Number], ["#notchColorInput", "color", String]
]) {
    $(id).addEventListener("input", (event) => { notchCfg[key] = parse(event.target.value); applyNotchCfg(true); });
}

$("#notchBounceInput").addEventListener("change", (event) => { notchCfg.bounce = event.target.checked; applyNotchCfg(true); });
$("#notchResetButton").addEventListener("click", async () => {
    if (notchCfg.mediaFile) await deleteAsset(NOTCH_ASSET_ID).catch(() => {});
    notchCfg = { ...DEFAULT_NOTCH };
    applyNotchCfg(true);
    applyNotchMedia();
});
$("#notchTryButton").addEventListener("click", () => {
    setNotchExpanded(true);
    setTimeout(() => { if (!musicNotch.matches(":hover")) setNotchExpanded(false); }, 2200);
});
applyNotchCfg();

/* ノッチの背景の画像・動画 */
async function applyNotchMedia() {
    const box = $("#notchBg");
    box.replaceChildren();
    if (notchMediaObjectUrl) { URL.revokeObjectURL(notchMediaObjectUrl); notchMediaObjectUrl = ""; }
    let src = "";
    if (notchCfg.mediaFile) {
        try {
            const asset = await getAsset(NOTCH_ASSET_ID);
            if (asset?.blob) { notchMediaObjectUrl = URL.createObjectURL(asset.blob); src = notchMediaObjectUrl; }
        } catch (error) { console.error("ノッチの背景を読み込めませんでした。", error); }
    } else if (notchCfg.mediaUrl) {
        src = notchCfg.mediaUrl;
    }
    document.body.classList.toggle("notch-has-media", Boolean(src));
    if (!src) return;
    const isVideo = notchCfg.mediaType === "video";
    const media = document.createElement(isVideo ? "video" : "img");
    media.alt = "";
    if (isVideo) Object.assign(media, { muted: true, loop: true, autoplay: true, playsInline: true });
    media.addEventListener("error", () => { $("#notchMediaStatus").textContent = "背景を読み込めませんでした。"; }, { once: true });
    media.src = src;
    box.append(media);
    if (isVideo) media.play?.().catch(() => {});
}

function notchMediaTypeOf(value, mime = "") {
    return /^video\//.test(mime) || /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(value) ? "video" : "image";
}

$("#notchMediaButton").addEventListener("click", () => $("#notchMediaInput").click());
$("#notchMediaInput").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!/^(image|video)\//.test(file.type)) { $("#notchMediaStatus").textContent = "画像か動画を選んでください。"; return; }
    try {
        await putAsset(NOTCH_ASSET_ID, file, file.name);
        notchCfg = { ...notchCfg, mediaFile: true, mediaUrl: "", mediaType: notchMediaTypeOf(file.name, file.type) };
        applyNotchCfg(true);
        await applyNotchMedia();
        $("#notchMediaStatus").textContent = `${file.name} を背景にしました。`;
    } catch (error) {
        console.error("ノッチの背景を保存できませんでした。", error);
        $("#notchMediaStatus").textContent = error.message || "保存できませんでした。";
    }
});
$("#notchMediaUrlButton").addEventListener("click", async () => {
    const url = $("#notchMediaUrl").value.trim();
    if (!isSafeUrl(url) || !/^https:/i.test(url)) { $("#notchMediaStatus").textContent = "https:// から始まるURLを入力してください。"; return; }
    if (notchCfg.mediaFile) await deleteAsset(NOTCH_ASSET_ID).catch(() => {});
    notchCfg = { ...notchCfg, mediaFile: false, mediaUrl: url, mediaType: notchMediaTypeOf(url) };
    applyNotchCfg(true);
    await applyNotchMedia();
    $("#notchMediaStatus").textContent = "URLを背景にしました。";
});
$("#notchMediaClear").addEventListener("click", async () => {
    if (notchCfg.mediaFile) await deleteAsset(NOTCH_ASSET_ID).catch(() => {});
    notchCfg = { ...notchCfg, mediaFile: false, mediaUrl: "", mediaType: "" };
    applyNotchCfg(true);
    await applyNotchMedia();
    $("#notchMediaStatus").textContent = "背景をもとに戻しました。";
});
$("#notchDimInput").addEventListener("input", (event) => { notchCfg.dim = Number(event.target.value); applyNotchCfg(true); });
applyNotchMedia();

const musicNotch = $("#musicNotch");
const notchGroups = { left: $("#notchLeft"), right: $("#notchRight"), bottom: $("#notchBottom") };
const notchGroupList = Object.values(notchGroups);
const stylePop = $("#notchStylePop");
const NOTCH_PIN_KEY = "myChromeHome.notchPinned";
const NOTCH_LYRICS_KEY = "myChromeHome.notchLyrics";
const tr = (text) => (globalThis.LH_I18N?.t ? globalThis.LH_I18N.t(text) : text);
let notchPinned = false;
try { notchPinned = localStorage.getItem(NOTCH_PIN_KEY) === "1"; } catch { /* 保存できないときはピン留めなし */ }

/* 設定ボタンはノッチ内パネルを開く（末尾のパネル処理で設定） */

/* ---- ボタンの配置：ノッチの大きさに合わせて、左・右・下に3つずつ ---- */
function layoutNotchButtons() {
    const raw = musicNotch.getBoundingClientRect();
    // 開くときの「ぽよん」(scale)で一瞬ちいさくなっていても、本来の大きさで位置を決める（ボタンがノッチに埋まらないように）
    const [sx = 1, sy = sx] = (getComputedStyle(musicNotch).scale || "1").split(" ").map(Number);
    const fullW = raw.width / (sx || 1);
    const fullH = raw.height / (sy || 1);
    const rect = { left: raw.left + raw.width / 2 - fullW / 2, right: raw.left + raw.width / 2 + fullW / 2, top: raw.top, bottom: raw.top + fullH, width: fullW, height: fullH };
    const scale = Math.max(0.8, Math.min(1.1, (Number(notchCfg.size) || 140) / 140));
    const size = Math.round(44 * scale);
    const gap = Math.round(12 * scale);
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--nbtn", `${size}px`);
    rootStyle.setProperty("--ngap", `${gap}px`);
    const rowWidth = size * 3 + gap * 2;
    const room = size + gap + 8;
    const sides = rect.left >= room && window.innerWidth - rect.right >= room;
    notchGroupList.forEach((group) => group.classList.toggle("is-compact", !sides));
    const rowLeft = Math.round(Math.max(8, Math.min(window.innerWidth - rowWidth - 8, rect.left + rect.width / 2 - rowWidth / 2)));
    const rowHeight = size + gap;
    const { left, right, bottom } = notchGroups;
    bottom.style.top = `${Math.round(rect.bottom)}px`;
    bottom.style.left = `${rowLeft}px`;
    let popTop;
    if (sides) {
        const top = Math.round(rect.top + 14 * scale);
        left.style.top = right.style.top = `${top}px`;
        left.style.left = `${Math.round(rect.left - size - gap)}px`;
        right.style.left = `${Math.round(rect.right)}px`;
        popTop = rect.bottom + rowHeight + 8;
    } else {
        // 横の余白が足りないときは、3つずつの行をノッチの下に重ねる
        left.style.top = `${Math.round(rect.bottom + rowHeight)}px`;
        right.style.top = `${Math.round(rect.bottom + rowHeight * 2)}px`;
        left.style.left = right.style.left = `${rowLeft}px`;
        popTop = rect.bottom + rowHeight * 3 + 8;
    }
    stylePop.style.top = `${Math.round(popTop)}px`;
    stylePop.style.left = `${Math.round(Math.max(8, Math.min(window.innerWidth - 288, rect.left + rect.width / 2 - 140)))}px`;
}
const notchZ = Number(getComputedStyle(musicNotch).zIndex) || 60;
notchGroupList.forEach((group) => { group.style.zIndex = String(notchZ - 1); });   // ノッチの後ろから出入りして見える
stylePop.style.zIndex = String(notchZ + 1);
if (globalThis.ResizeObserver) new ResizeObserver(layoutNotchButtons).observe(musicNotch);
window.addEventListener("resize", layoutNotchButtons);

function showNotchButtons(visible) {
    layoutNotchButtons();
    notchGroupList.forEach((group) => group.classList.toggle("is-visible", visible));
    if (!visible) closeStylePop();
}

/* ノッチの開閉：サイズ（width/height）を毎フレーム変えるとカクつくので、
   中身は最終サイズで配置したまま「見える範囲(clip-path)」だけをなめらかに広げ縮めする */
let notchAnim = null;
let notchClosing = false;
const notchReduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
function notchBoxSize() {
    const rect = musicNotch.getBoundingClientRect();
    return { w: rect.width, h: rect.height };
}
function notchClip(small, big) {
    const x = Math.max(0, (1 - small.w / big.w) / 2 * 100);
    const y = Math.max(0, (1 - small.h / big.h) * 100);
    return `inset(0% ${x}% ${y}% ${x}% round 0 0 ${notchCfg.radius}px ${notchCfg.radius}px)`;
}
function stopNotchAnim() {
    if (notchAnim) { notchAnim.onfinish = null; notchAnim.cancel(); notchAnim = null; }
    notchClosing = false;
    musicNotch.classList.remove("is-animating", "is-opening");
}
/* 両端のカーブ：見えている左右の端に合わせて置く（開閉の途中も追いかける） */
let notchEarFrom = 0, notchEarOpening = false, notchEarFrame = 0;
function layoutNotchEars() {
    const left = $("#notchEarL"), right = $("#notchEarR");
    const rect = musicNotch.getBoundingClientRect();
    if (!rect.width || getComputedStyle(musicNotch).display === "none") { left.hidden = right.hidden = true; return; }
    let inset = 0;
    if (notchAnim) {
        const p = Math.max(0, Math.min(1, Number(notchAnim.effect?.getComputedTiming?.().progress) || 0));
        inset = notchEarFrom * (notchEarOpening ? 1 - p : p);
    }
    const dx = rect.width * inset / 100;
    const size = 20 * (parseFloat(getComputedStyle(musicNotch).zoom) || 1);
    left.hidden = right.hidden = false;
    left.style.left = `${rect.left + dx - size}px`;
    right.style.left = `${rect.right - dx}px`;
}
function trackNotchEars() {
    cancelAnimationFrame(notchEarFrame);
    const step = () => { layoutNotchEars(); if (notchAnim) notchEarFrame = requestAnimationFrame(step); };
    step();
}
new ResizeObserver(layoutNotchEars).observe(musicNotch);
window.addEventListener("resize", layoutNotchEars);
function animateNotch(expanded) {
    const collapsedNow = musicNotch.classList.contains("is-collapsed");
    if (expanded === !collapsedNow && !notchClosing) return;   // すでにその状態
    stopNotchAnim();
    const duration = Math.max(180, notchCfg.speed * 0.8);
    if (notchReduceMotion.matches) { musicNotch.classList.toggle("is-collapsed", !expanded); return; }
    if (expanded) {
        const small = notchBoxSize();                       // いま（閉じた状態）の大きさ
        musicNotch.classList.remove("is-collapsed");        // 最終サイズで配置する
        const big = notchBoxSize();
        musicNotch.classList.add("is-animating", "is-opening");
        notchAnim = musicNotch.animate(
            [{ clipPath: notchClip(small, big) }, { clipPath: `inset(0% 0% 0% 0% round 0 0 ${notchCfg.radius}px ${notchCfg.radius}px)` }],
            { duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
        notchEarFrom = Math.max(0, (1 - small.w / big.w) / 2 * 100); notchEarOpening = true; trackNotchEars();
        notchAnim.onfinish = () => { notchAnim = null; musicNotch.classList.remove("is-animating", "is-opening"); layoutNotchEars(); };
    } else {
        const big = notchBoxSize();                         // いま（開いた状態）の大きさ
        musicNotch.classList.add("is-collapsed");           // 閉じた大きさを測って、すぐ戻す
        const small = notchBoxSize();
        musicNotch.classList.remove("is-collapsed");
        notchClosing = true;
        musicNotch.classList.add("is-animating");
        notchAnim = musicNotch.animate(
            [{ clipPath: `inset(0% 0% 0% 0% round 0 0 ${notchCfg.radius}px ${notchCfg.radius}px)` }, { clipPath: notchClip(small, big) }],
            { duration: duration * 0.75, easing: "cubic-bezier(0.5, 0, 0.75, 0)" }
        );
        notchEarFrom = Math.max(0, (1 - small.w / big.w) / 2 * 100); notchEarOpening = false; trackNotchEars();
        notchAnim.onfinish = () => {
            notchAnim = null;
            notchClosing = false;
            musicNotch.classList.add("is-collapsed");
            musicNotch.classList.remove("is-animating");
            layoutNotchEars();
        };
    }
}

function setNotchExpanded(expanded) {
    if (!expanded && notchPinned) return;   // ピン留め中は閉じない
    if (expanded) renderNotchWeek();
    animateNotch(expanded);
    musicNotch.setAttribute("aria-expanded", String(expanded));
    showNotchButtons(expanded);
}

/* ---- 開閉：カーソルがノッチ・ボタン・スタイル欄のどこかにある間は開いたまま ---- */
let notchOpenTimer = 0;
let notchCloseTimer = 0;
function keepNotchOpen() {
    clearTimeout(notchCloseTimer);
    if (notchClosing) setNotchExpanded(true);   // 閉じている途中でカーソルが戻ったら、開いた状態に戻す
}
/* 離れたら素早く（約0.09秒後に）ボタンもノッチも引っ込める。ボタンの方へカーソルが移るあいだに閉じないよう、ごく短く待つ */
function scheduleNotchClose() {
    clearTimeout(notchOpenTimer);
    clearTimeout(notchCloseTimer);
    if (notchPinned) return;   // 固定（ピン）しているときだけ、閉じない。設定などのパネルを開いていても、カーソルを離したら最小化する
    notchCloseTimer = setTimeout(() => setNotchExpanded(false), 90);
}
musicNotch.addEventListener("pointerenter", () => {
    keepNotchOpen();
    clearTimeout(notchOpenTimer);
    if (!musicNotch.classList.contains("is-collapsed") || notchClosing) return;
    notchOpenTimer = setTimeout(() => setNotchExpanded(true), notchCfg.delay);
});
for (const area of [musicNotch, ...notchGroupList, stylePop]) {
    if (area !== musicNotch) area.addEventListener("pointerenter", keepNotchOpen);
    area.addEventListener("pointerleave", scheduleNotchClose);
    area.addEventListener("focusin", () => { keepNotchOpen(); setNotchExpanded(true); });
    area.addEventListener("focusout", (event) => {
        const next = event.relatedTarget;
        if (![musicNotch, ...notchGroupList, stylePop].some((other) => other.contains(next))) scheduleNotchClose();
    });
}

/* ---- ピン留め（右上）：カーソルを離しても、ノッチを開いたままにする ---- */
function renderNotchPin() {
    const button = $("#notchPinButton");
    button.setAttribute("aria-pressed", String(notchPinned));
    const label = notchPinned ? "ピン留めを外す" : "ノッチを開いたままにする（ピン留め）";
    button.setAttribute("aria-label", label);
    button.title = label;
}
function setNotchPinned(on) {
    notchPinned = on;
    try { localStorage.setItem(NOTCH_PIN_KEY, on ? "1" : "0"); } catch { /* 保存できなくても動かす */ }
    renderNotchPin();
    if (on) {
        keepNotchOpen();
        setNotchExpanded(true);
    } else if (!musicNotch.matches(":hover") && !notchGroupList.some((group) => group.matches(":hover")) && !stylePop.matches(":hover")) {
        scheduleNotchClose();
    }
}
$("#notchPinButton").addEventListener("click", () => setNotchPinned(!notchPinned));

/* ---- 音楽ボタン：再生中のタブへ移動。なければ、音楽サイトを開く ---- */
async function goToMediaTab() {
    try {
        if (globalThis.chrome?.tabs?.update) {
            let tab = null;
            if (activeMediaTab?.id) tab = await chrome.tabs.get(activeMediaTab.id).catch(() => null);
            tab = tab || await findWebMediaTab(true).catch(() => null);
            if (tab?.id) {
                await chrome.tabs.update(tab.id, { active: true });
                if (tab.windowId) await chrome.windows.update(tab.windowId, { focused: true }).catch(() => {});
                return;
            }
        }
    } catch (error) {
        console.error("再生中のタブへ移動できませんでした。", error);
    }
    openMusicTab(MUSIC_SITES[musicMode]?.url || MUSIC_SITES.spotify.url);
}

/* ---- スタイル（左下）：ミニの設定欄でノッチの見た目をすぐ変える ---- */
function syncStylePop() {
    const size = Number(notchCfg.size) || 140;
    stylePop.querySelectorAll("#nspSize button").forEach((chip) => chip.setAttribute("aria-pressed", String(Math.abs(Number(chip.dataset.size) - size) < 10)));
    $("#nspOpacity").value = String(notchCfg.opacity);
    stylePop.querySelectorAll(".nsp-swatch").forEach((swatch) => swatch.setAttribute("aria-pressed", String(swatch.dataset.color.toLowerCase() === String(notchCfg.color).toLowerCase())));
}
function openStylePop() {
    syncStylePop();
    layoutNotchButtons();
    stylePop.hidden = false;
    $("#notchStyleButton").setAttribute("aria-pressed", "true");
    requestAnimationFrame(() => stylePop.classList.add("is-open"));
}
function closeStylePop(thenClose = false) {
    stylePop.classList.remove("is-open");
    stylePop.hidden = true;
    $("#notchStyleButton").setAttribute("aria-pressed", "false");
    if (thenClose && !musicNotch.matches(":hover") && !notchGroupList.some((group) => group.matches(":hover"))) scheduleNotchClose();
}
function setNotchStyle(patch) {
    Object.assign(notchCfg, patch);
    applyNotchCfg(true);
    syncStylePop();
    layoutNotchButtons();
}
/* スタイルボタンはノッチ内パネルを開く */
$("#nspSize").addEventListener("click", (event) => {
    const chip = event.target.closest("button[data-size]");
    if (chip) setNotchStyle({ size: Number(chip.dataset.size) });
});
$("#nspOpacity").addEventListener("input", (event) => setNotchStyle({ opacity: Number(event.target.value) }));
$("#nspColors").addEventListener("click", (event) => {
    const swatch = event.target.closest(".nsp-swatch");
    if (swatch) setNotchStyle({ color: swatch.dataset.color });
});
$("#nspMore").addEventListener("click", () => { closeNotchPanel(); $("#appearanceButton").click(); });


/* ---- 歌詞の表示（左下）：歌詞の欄を出し入れする ---- */
let lyricsHidden = false;
try { lyricsHidden = localStorage.getItem(NOTCH_LYRICS_KEY) === "0"; } catch { /* 保存できなくても動かす */ }
function renderLyricsToggle() {
    musicNotch.classList.toggle("lyrics-hidden", lyricsHidden);
    const button = $("#notchLyricsButton");
    button.setAttribute("aria-pressed", String(!lyricsHidden));
    const label = lyricsHidden ? "歌詞を表示" : "歌詞を隠す";
    button.setAttribute("aria-label", label);
    button.title = label;
    lyricsOn = !lyricsHidden;
}
$("#notchLyricsButton").addEventListener("click", () => {
    lyricsHidden = !lyricsHidden;
    try { localStorage.setItem(NOTCH_LYRICS_KEY, lyricsHidden ? "0" : "1"); } catch { /* 保存できなくても動かす */ }
    renderLyricsToggle();
    if (!lyricsHidden) { lyricsKey = ""; lyricsData = null; updateLyricLine(playbackNow()); }
});

/* ---- 目（下）：カードを一時的に隠す（右上のクイックツールと同じ機能） ---- */
function renderEyeButton() {
    const hidden = document.body.classList.contains("cards-hidden");
    const button = $("#notchEyeButton");
    button.setAttribute("aria-pressed", String(hidden));
    const label = hidden ? "カードをもとに戻す" : "カードを一時的に隠す";
    button.setAttribute("aria-label", label);
    button.title = label;
}
$("#notchEyeButton").addEventListener("click", () => $("#hideCardsButton").click());
new MutationObserver(renderEyeButton).observe(document.body, { attributes: true, attributeFilter: ["class"] });

/* ---- 再生速度（右下）：押すたびに 1× → 1.25× → 1.5× → 2× → 0.75× ---- */
const PLAYBACK_SPEEDS = [1, 1.25, 1.5, 2, 0.75];
var playbackRateNow = 1;
function renderSpeedButton() {
    const button = $("#notchSpeedButton");
    const badge = button.querySelector(".notch-btn-badge");
    badge.hidden = playbackRateNow === 1;
    badge.textContent = `${playbackRateNow}×`;
    button.setAttribute("aria-pressed", String(playbackRateNow !== 1));
    const label = `再生速度: ${playbackRateNow}×`;
    button.setAttribute("aria-label", label);
    button.title = label;
}
async function legacySpeedStep() {
    const next = PLAYBACK_SPEEDS[(PLAYBACK_SPEEDS.indexOf(playbackRateNow) + 1) % PLAYBACK_SPEEDS.length];
    try {
        const result = await runMediaCommand("rate", next);
        playbackRateNow = result.rate;
        if (siteMusicTrack) siteMusicTrack = { ...siteMusicTrack, currentTime: playbackNow(), sampledAt: Date.now(), rate: result.rate };
        renderSpeedButton();
    } catch (error) {
        setPlayerMessage(error.message, true);
    }
}

/* ---- スリープタイマー（右下の下）：決めた時間がたったら、音楽を止める ---- */
const SLEEP_OPTIONS = [0, 15, 30, 60, 90];
let sleepEndsAt = 0;
let sleepTimerId = 0;
function renderSleepButton() {
    const button = $("#notchSleepButton");
    const badge = button.querySelector(".notch-btn-badge");
    const left = sleepEndsAt ? Math.max(0, sleepEndsAt - Date.now()) : 0;
    const minutes = Math.ceil(left / 60000);
    badge.hidden = !sleepEndsAt;
    badge.textContent = `${minutes}m`;
    button.setAttribute("aria-pressed", String(Boolean(sleepEndsAt)));
    const label = sleepEndsAt ? `スリープタイマー: ${minutes}分` : "スリープタイマー";
    button.setAttribute("aria-label", label);
    button.title = label;
    if (typeof renderSleepExtras === "function") renderSleepExtras();
}
async function sleepTimerTick() {
    if (!sleepEndsAt) return;
    if (Date.now() >= sleepEndsAt) {
        sleepEndsAt = 0;
        clearInterval(sleepTimerId);
        renderSleepButton();
        try {
            const state = await runMediaCommand("getTime");
            if (state.playing) await controlMusicSite("play");
            setPlayerMessage("スリープタイマー: 音楽を止めました。");
        } catch (error) {
            setPlayerMessage(error.message, true);
        }
        return;
    }
    renderSleepButton();
}
function legacySleepStep() {
    const current = sleepEndsAt ? Math.round((sleepEndsAt - Date.now()) / 60000) : 0;
    const known = SLEEP_OPTIONS.findIndex((minutes) => minutes >= current && minutes > 0);
    const index = !sleepEndsAt ? 1 : (known >= 0 && SLEEP_OPTIONS[known] > current + 1 ? known : known + 1);
    const minutes = SLEEP_OPTIONS[index % SLEEP_OPTIONS.length] || 0;
    clearInterval(sleepTimerId);
    sleepEndsAt = minutes ? Date.now() + minutes * 60000 : 0;
    if (sleepEndsAt) sleepTimerId = setInterval(sleepTimerTick, 1000);
    renderSleepButton();
}

/* ---- 他のサイトの上に表示（右中）：ミニノッチを、常に手前のウィンドウで表示する ---- */
var miniWindow = null;
const MINI_CSS = `
html,body{margin:0;height:100%;background:#000;color:#fff;font:600 13px system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden}
.m{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;height:100%;padding:12px 16px;box-sizing:border-box;background:linear-gradient(180deg,#000 45%,#15151a)}
.art{width:68px;height:68px;border-radius:14px;background:#17171b;display:grid;place-items:center;font-size:28px}
.t{min-width:0}.title{font-size:15px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.artist{color:#f0b27a;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.bar{height:5px;border-radius:99px;background:#ffffff33;margin:9px 0 5px;overflow:hidden}.bar i{display:block;height:100%;width:0;background:#f0b27a}
.row{display:flex;align-items:center;gap:6px}.time{font-size:11px;color:#bbb;min-width:32px}.sp{flex:1}
button{all:unset;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;cursor:pointer;background:#ffffff1a}
button:hover{background:#ffffff33}button svg{width:17px;height:17px;fill:#fff}
.lyric{font-size:11px;color:#ddd;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;
const MINI_ICONS = {
    previous: "M6 6h2v12H6zm3.5 6 8.5 6V6z",
    play: "M8 5v14l11-7z",
    pause: "M6 19h4V5H6v14zm8-14v14h4V5h-4z",
    next: "M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"
};
function renderPipButton() {
    const button = $("#notchPipButton");
    button.setAttribute("aria-pressed", String(Boolean(miniWindow)));
    const label = miniWindow ? "ミニノッチを閉じる" : "他のサイトの上に表示（ミニノッチ）";
    button.setAttribute("aria-label", label);
    button.title = label;
}
function renderMiniNotch() {
    if (!miniWindow) return;
    const doc = miniWindow.document;
    const track = siteMusicTrack;
    const set = (selector, value) => { const element = doc.querySelector(selector); if (element && element.textContent !== value) element.textContent = value; };
    set(".title", track?.title || tr("再生中のものはありません"));
    set(".artist", displayArtist(track));
    const duration = Number(track?.duration) || 0;
    const now = playbackNow();
    set(".cur", formatMusicTime(now));
    set(".dur", formatMusicTime(duration));
    const bar = doc.querySelector(".bar i");
    if (bar) bar.style.width = duration > 0 ? `${Math.min(100, now / duration * 100)}%` : "0%";
    const playPath = doc.querySelector("#mini-play path");
    if (playPath) playPath.setAttribute("d", track?.isPlaying ? MINI_ICONS.pause : MINI_ICONS.play);
    set(".lyric", lyricsLines[lyricsLastIndex]?.textContent || "");
}
async function toggleMiniNotch() {
    if (miniWindow) { miniWindow.close(); return; }
    if (!globalThis.documentPictureInPicture) {
        setPlayerMessage("このブラウザーは、他のサイトの上に表示する機能（Document Picture-in-Picture）に対応していません。Chrome 116 以降をお使いください。", true);
        return;
    }
    try {
        const win = await documentPictureInPicture.requestWindow({ width: 380, height: 142 });
        const doc = win.document;
        const style = doc.createElement("style");
        style.textContent = MINI_CSS;
        doc.head.append(style);
        const icon = (id, path, label) => `<button id="${id}" type="button" aria-label="${tr(label)}" title="${tr(label)}"><svg viewBox="0 0 24 24"><path d="${path}"/></svg></button>`;
        doc.body.innerHTML = `<div class="m"><div class="art">♪</div><div class="t"><div class="title"></div><div class="artist"></div><div class="bar"><i></i></div>` +
            `<div class="row"><span class="time cur">0:00</span><span class="sp"></span>${icon("mini-prev", MINI_ICONS.previous, "前の曲")}${icon("mini-play", MINI_ICONS.play, "再生")}${icon("mini-next", MINI_ICONS.next, "次の曲")}<span class="sp"></span><span class="time dur" style="text-align:right">0:00</span></div>` +
            `<div class="lyric"></div></div></div>`;
        doc.querySelector("#mini-prev").addEventListener("click", () => controlMusicSite("previous").catch((error) => setPlayerMessage(error.message, true)));
        doc.querySelector("#mini-play").addEventListener("click", () => controlMusicSite("play").catch((error) => setPlayerMessage(error.message, true)));
        doc.querySelector("#mini-next").addEventListener("click", () => controlMusicSite("next").catch((error) => setPlayerMessage(error.message, true)));
        miniWindow = win;
        win.addEventListener("pagehide", () => { miniWindow = null; renderPipButton(); });
        renderMiniNotch();
        renderPipButton();
    } catch (error) {
        console.error("ミニノッチを開けませんでした。", error);
        setPlayerMessage("ミニノッチを開けませんでした。", true);
    }
}
$("#notchPipButton").addEventListener("click", toggleMiniNotch);

/* ---- 起動時の状態 ---- */
renderNotchPin();
renderLyricsToggle();
renderEyeButton();
renderSpeedButton();
renderSleepButton();
renderPipButton();
layoutNotchButtons();
if (notchPinned) setNotchExpanded(true);

$("#regeneratePromptButton").addEventListener("click", () => {
    refreshDailyPrompt(true);
});

function selectedAiProvider() {
    const providerId = $("#aiProvider").value;
    return Object.hasOwn(AI_PROVIDERS, providerId) ? providerId : "gemini";
}

function updateAiProviderSettings() {
    const provider = AI_PROVIDERS[selectedAiProvider()];
    $("#aiApiKeyLabel").textContent = `新しく発行した${provider.name} APIキー`;
    $("#aiApiKey").placeholder = provider.name === "openrouter" ? "sk-or-v1-..." : "AIza...";
    $("#aiSettingsTitle").textContent = `${provider.name}でひとこと`;
    $("#aiApiKeyDisclosure").textContent = provider.name === "openrouter"
        ? "キーはこの拡張機能のローカル領域に保存し、OpenRouter APIへ直接送信します。利用するモデルによって料金が発生する場合があります。今日の予定やメモは送信しません。漏えいしたキーは使わず、先に無効化してください。"
        : "キーはこの拡張機能のローカル領域に保存し、Google Gemini APIへ直接送信します。今日の予定やメモは送信しません。漏えいしたキーは使わず、先に無効化してください。";
}

$("#aiProvider").addEventListener("change", async () => {
    updateAiProviderSettings();
    try {
        await apiKeyStorage().set({ [AI_PROVIDER_STORAGE]: selectedAiProvider() });
        $("#aiSettingsFeedback").textContent = "AIプロバイダーを切り替えました。";
        refreshDailyPrompt();
    } catch (error) {
        console.error("AIプロバイダーを保存できませんでした。", error);
        $("#aiSettingsFeedback").textContent = error.message || "AIプロバイダーを保存できませんでした。";
    }
});

$("#saveAiApiKeyButton").addEventListener("click", async () => {
    const providerId = selectedAiProvider();
    const provider = AI_PROVIDERS[providerId];
    const apiKeyInput = $("#aiApiKey");
    const apiKey = apiKeyInput.value.trim();
    if (!apiKey) {
        $("#aiSettingsFeedback").textContent = `${provider.name} APIキーを入力してください。`;
        return;
    }
    try {
        await apiKeyStorage().set({
            [AI_PROVIDER_STORAGE]: providerId,
            [provider.keyStorage]: apiKey
        });
        apiKeyInput.value = "";
        $("#aiSettingsFeedback").textContent = `${provider.name} APIキーを保存しました。今日のひとことを生成します。`;
        await refreshDailyPrompt(true);
    } catch (error) {
        console.error(`${provider.name} APIキーを保存できませんでした。`, error);
        $("#aiSettingsFeedback").textContent = error.message || `${provider.name} APIキーを保存できませんでした。`;
    }
});

$("#removeAiApiKeyButton").addEventListener("click", async () => {
    const providerId = selectedAiProvider();
    const provider = AI_PROVIDERS[providerId];
    try {
        const storage = apiKeyStorage();
        await storage.remove([provider.keyStorage, DAILY_PROMPT_STORAGE]);
        $("#aiApiKey").value = "";
        $("#aiSettingsFeedback").textContent = `保存した${provider.name} APIキーを削除しました。`;
        updatePersonalGreeting();
        refreshDailyPrompt();
    } catch (error) {
        console.error(`${provider.name} APIキーを削除できませんでした。`, error);
        $("#aiSettingsFeedback").textContent = error.message || `${provider.name} APIキーを削除できませんでした。`;
    }
});

/* 進捗バーをつかんで動かす */
{
    const track = $("#playbackProgressTrack");
    const ratioAt = (event) => {
        const rect = track.getBoundingClientRect();
        return rect.width > 0 ? Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)) : 0;
    };
    const preview = (ratio) => {
        const duration = Number(siteMusicTrack?.duration) || 0;
        const bar = $("#playbackProgress");
        bar.style.transition = "none";
        bar.style.width = `${ratio * 100}%`;
        track.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
        if (duration > 0) $("#playbackElapsed").textContent = formatMusicTime(duration * ratio);
    };
    const finish = (event) => {
        if (!seekDragging) return;
        seekDragging = false;
        track.classList.remove("is-dragging");
        try { track.releasePointerCapture(event.pointerId); } catch { /* 無視 */ }
        const ratio = ratioAt(event);
        controlMusicSite("seek", ratio).catch((error) => setPlayerMessage(error.message, true));
    };
    track.addEventListener("pointerdown", (event) => {
        if (!siteMusicTrack) return;
        event.preventDefault();
        seekDragging = true;
        track.classList.add("is-dragging");
        track.setPointerCapture(event.pointerId);
        preview(ratioAt(event));
    });
    track.addEventListener("pointermove", (event) => { if (seekDragging) preview(ratioAt(event)); });
    track.addEventListener("pointerup", finish);
    track.addEventListener("pointercancel", () => { seekDragging = false; track.classList.remove("is-dragging"); renderMusicProgress(true); });
    track.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        controlMusicSite(event.key === "ArrowRight" ? "forward" : "back").catch((error) => setPlayerMessage(error.message, true));
    });
}

$("#playPauseButton").addEventListener("click", () => controlMusicSite("play").catch((error) => setPlayerMessage(error.message, true)));
$("#previousTrackButton").addEventListener("click", () => controlMusicSite("previous").catch((error) => setPlayerMessage(error.message, true)));
$("#nextTrackButton").addEventListener("click", () => controlMusicSite("next").catch((error) => setPlayerMessage(error.message, true)));
$("#seekBackButton").addEventListener("click", () => controlMusicSite("back").catch((error) => setPlayerMessage(error.message, true)));
$("#seekForwardButton").addEventListener("click", () => controlMusicSite("forward").catch((error) => setPlayerMessage(error.message, true)));
$("#taskForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const text = taskInput.value.trim();
    if (!text) {
        taskInput.focus();
        return;
    }
    const previous = dailyPlanner;
    dailyPlanner = {
        ...dailyPlanner,
        tasks: [...dailyPlanner.tasks, { id: crypto.randomUUID(), text, done: false }]
    };
    if (!saveDailyPlanner()) {
        dailyPlanner = previous;
        return;
    }
    taskInput.value = "";
    renderDailyPlanner();
    taskInput.focus();
});

dailyNote.addEventListener("input", () => {
    dailyPlanner = { ...dailyPlanner, note: dailyNote.value };
    saveDailyPlanner();
});

$("#displayName").addEventListener("input", () => {
    const name = $("#displayName").value.trim();
    try {
        if (name) {
            localStorage.setItem(DISPLAY_NAME_KEY, name);
        } else {
            localStorage.removeItem(DISPLAY_NAME_KEY);
        }
    } catch (error) {
        console.error("呼びかける名前を保存できませんでした。", error);
        setSettingsFeedback("名前を保存できませんでした。ブラウザーの保存領域を確認してください。", true);
        return;
    }
    updatePersonalGreeting();
});

$("#personalMottoInput").addEventListener("input", () => {
    const motto = $("#personalMottoInput").value.trim();
    try {
        if (motto) localStorage.setItem(PERSONAL_MOTTO_KEY, motto);
        else localStorage.removeItem(PERSONAL_MOTTO_KEY);
    } catch (error) {
        console.error("自分だけのひとことを保存できませんでした。", error);
        setSettingsFeedback("ひとことを保存できませんでした。ブラウザーの保存領域を確認してください。", true);
        return;
    }
    updatePersonalGreeting();
});

$("#personalTheme").addEventListener("change", () => {
    const theme = $("#personalTheme").value;
    try {
        localStorage.setItem(PERSONAL_THEME_KEY, theme);
    } catch (error) {
        console.error("ホームのカラーを保存できませんでした。", error);
        setSettingsFeedback("カラーを保存できませんでした。ブラウザーの保存領域を確認してください。", true);
        return;
    }
    applyPersonalTheme(theme);
});

/* ================= 見た目の追加設定（音量・全体の透明度・Liquid Glass など） ================= */
let appearanceCssFrame = 0;
let appearanceSaveTimer = 0;

function appearanceUnit(id) {
    return { bgVolume: "%", bgSpeed: "x", bgBrightness: "%", bgSaturation: "%", bgOverlay: "%", lgRefraction: "%", lgHighlight: "%" }[id] || "";
}

const APPEARANCE_CONTROL_KEYS = {
    bgVolume: "volume", bgSpeed: "speed", bgBrightness: "brightness", bgSaturation: "saturation", bgOverlay: "overlay",
    lgRefraction: "refraction", lgHighlight: "highlight"
};

/* CSS変数・クラスだけを更新する（軽い処理。スライダー操作中は1フレームに1回だけ実行） */
function applyAppearanceCss() {
    appearanceCssFrame = 0;
    const e = appearanceExtra;
    const style = document.body.style;
    style.setProperty("--bg-brightness", String(e.brightness / 100));
    style.setProperty("--bg-saturation", String(e.saturation / 100));
    style.setProperty("--bg-overlay", String(e.overlay / 100));
    style.setProperty("--lg-highlight", String(e.highlight / 100));
    style.setProperty("--lg-refraction", String(e.refraction / 100));
    document.body.classList.toggle("apply-all-glass", e.applyAll);
    document.body.classList.toggle("liquid-glass", e.liquid);
    document.body.classList.toggle("lg-refract", e.liquid && e.refraction > 0);
    $("#lgDisp")?.setAttribute("scale", String(Math.round(e.refraction * 0.6)));
    applyVideoTuning();
    backgroundPreviewVideo.defaultPlaybackRate = e.speed;
    backgroundPreviewVideo.playbackRate = e.speed;
}

function queueAppearanceCss() {
    if (!appearanceCssFrame) appearanceCssFrame = requestAnimationFrame(applyAppearanceCss);
}

function writeAppearanceOutput(id) {
    const key = APPEARANCE_CONTROL_KEYS[id];
    const output = $(`#${id}Value`);
    if (output && key) output.textContent = `${appearanceExtra[key]}${appearanceUnit(id)}`;
}

/* コントロール側（スライダー・トグル）を現在の設定に合わせる */
function syncAppearanceControls() {
    for (const [id, key] of Object.entries(APPEARANCE_CONTROL_KEYS)) {
        const input = $(`#${id}Input`);
        if (input) input.value = String(appearanceExtra[key]);
        writeAppearanceOutput(id);
    }
    $("#applyAllGlassInput").checked = appearanceExtra.applyAll;
    $("#liquidGlassInput").checked = appearanceExtra.liquid;
    for (const id of ["lgRefractionInput", "lgHighlightInput"]) {
        $(`#${id}`).disabled = !appearanceExtra.liquid;
        setBlocked($(`#${id}`).closest("label"), appearanceExtra.liquid ? "" : "#liquidGlassInput");
    }
}

function applyAppearanceExtra() {
    applyAppearanceCss();
    syncAppearanceControls();
}

function persistAppearanceExtra() {
    clearTimeout(appearanceSaveTimer);
    appearanceSaveTimer = 0;
    const feedback = $("#appearanceFeedback");
    try {
        localStorage.setItem(APPEARANCE_EXTRA_KEY, JSON.stringify({ ...appearanceExtra, v: 2 }));
        if (feedback.classList.contains("is-error")) {
            feedback.textContent = "";
            feedback.classList.remove("is-error");
        }
    } catch (error) {
        console.error("見た目の設定を保存できませんでした。", error);
        feedback.textContent = "設定を保存できませんでした。ブラウザーの保存領域を確認してください。";
        feedback.classList.add("is-error");
    }
}

function queueAppearanceSave() {
    clearTimeout(appearanceSaveTimer);
    appearanceSaveTimer = setTimeout(persistAppearanceExtra, 300);
}

for (const [id, key] of Object.entries(APPEARANCE_CONTROL_KEYS)) {
    const input = $(`#${id}Input`);
    input.addEventListener("input", () => {
        const value = Number(input.value);
        appearanceExtra = normalizeAppearanceExtra({ ...appearanceExtra, [key]: value });
        writeAppearanceOutput(id);
        queueAppearanceCss();
        queueAppearanceSave();
        if (key === "volume" && value > 0 && !backgroundSoundEnabled && !backgroundVideo.hidden) {
            setBackgroundSound(true);
            backgroundVideo.play().catch(() => {});
        }
    });
}

function onAppearanceToggle(key, input) {
    appearanceExtra = normalizeAppearanceExtra({ ...appearanceExtra, [key]: input.checked });
    syncAppearanceControls();
    queueAppearanceCss();
    persistAppearanceExtra();
}

$("#applyAllGlassInput").addEventListener("change", (event) => onAppearanceToggle("applyAll", event.currentTarget));
$("#liquidGlassInput").addEventListener("change", (event) => onAppearanceToggle("liquid", event.currentTarget));
backgroundSoundInput.addEventListener("change", () => {
    if (backgroundSoundInput.checked && appearanceExtra.volume === 0) {
        appearanceExtra = normalizeAppearanceExtra({ ...appearanceExtra, volume: 50 });
        syncAppearanceControls();
        queueAppearanceSave();
    }
    applyVideoTuning();
});
applyAppearanceExtra();

/* 念のための安全策: overflow:hidden のダイアログが何かの拍子にスクロールしても、必ず先頭へ戻す */
for (const dialogId of ["appearanceDialog", "calendarEditorDialog", "memoEditorDialog"]) {
    const dialog = document.getElementById(dialogId);
    dialog?.addEventListener("scroll", () => {
        if (dialog.scrollTop !== 0) dialog.scrollTop = 0;
        if (dialog.scrollLeft !== 0) dialog.scrollLeft = 0;
    });
}


/* ================= 検索エンジンの切り替えと、よく開くURLの先読み ================= */
const SEARCH_ENGINE_KEY = "myChromeHome.searchEngine";
const URL_HISTORY_KEY = "myChromeHome.urlHistory";
const URL_HISTORY_LIMIT = 200;
const SEARCH_ENGINES = [
    { id: "google", name: "Google", url: "https://www.google.com/search?q=%s", host: "www.google.com" },
    { id: "duckduckgo", name: "DuckDuckGo", url: "https://duckduckgo.com/?q=%s", host: "duckduckgo.com" },
    { id: "bing", name: "Bing", url: "https://www.bing.com/search?q=%s", host: "www.bing.com" },
    { id: "yahoojp", name: "Yahoo! JAPAN", url: "https://search.yahoo.co.jp/search?p=%s", host: "www.yahoo.co.jp" },
    { id: "brave", name: "Brave Search", url: "https://search.brave.com/search?q=%s", host: "search.brave.com" },
    { id: "ecosia", name: "Ecosia", url: "https://www.ecosia.org/search?q=%s", host: "www.ecosia.org" },
    { id: "startpage", name: "Startpage", url: "https://www.startpage.com/do/search?q=%s", host: "www.startpage.com" },
    { id: "qwant", name: "Qwant", url: "https://www.qwant.com/?q=%s", host: "www.qwant.com" },
    { id: "kagi", name: "Kagi", url: "https://kagi.com/search?q=%s", host: "kagi.com" },
    { id: "perplexity", name: "Perplexity", url: "https://www.perplexity.ai/search?q=%s", host: "www.perplexity.ai" },
    { id: "yandex", name: "Yandex", url: "https://yandex.com/search/?text=%s", host: "yandex.com" },
    { id: "baidu", name: "Baidu", url: "https://www.baidu.com/s?wd=%s", host: "www.baidu.com" },
    { id: "naver", name: "Naver", url: "https://search.naver.com/search.naver?query=%s", host: "www.naver.com" },
    { id: "youtube", name: "YouTube", url: "https://www.youtube.com/results?search_query=%s", host: "www.youtube.com" },
    { id: "wikipedia", name: "Wikipedia", url: "https://ja.wikipedia.org/w/index.php?search=%s", host: "ja.wikipedia.org" },
    { id: "github", name: "GitHub", url: "https://github.com/search?q=%s", host: "github.com" },
    { id: "amazon", name: "Amazon.co.jp", url: "https://www.amazon.co.jp/s?k=%s", host: "www.amazon.co.jp" }
];
const searchEngineButton = $("#searchEngineButton");
const searchEngineMenu = $("#searchEngineMenu");
const searchSuggest = $("#searchSuggest");
const searchEngineBadge = $("#searchEngineBadge");

function readSearchEngine() {
    try {
        const id = localStorage.getItem(SEARCH_ENGINE_KEY);
        return SEARCH_ENGINES.find((engine) => engine.id === id) || SEARCH_ENGINES[0];
    } catch {
        return SEARCH_ENGINES[0];
    }
}

let currentSearchEngine = readSearchEngine();

function engineIconUrl(engine) {
    return `https://www.google.com/s2/favicons?sz=128&domain=${encodeURIComponent(engine.host)}`;
}

function applySearchEngine() {
    searchInput.placeholder = `${currentSearchEngine.name}で検索`;
    searchEngineButton.title = `検索エンジン: ${currentSearchEngine.name}（クリックで変更）`;
    searchEngineButton.setAttribute("aria-label", `検索エンジンを変更（現在: ${currentSearchEngine.name}）`);
    /* 検索マークの代わりに、いまの検索エンジンのアイコンを表示（読み込めないときは🔍のまま） */
    const image = new Image();
    image.alt = "";
    image.referrerPolicy = "no-referrer";
    const engineAtRequest = currentSearchEngine.id;
    image.addEventListener("load", () => {
        if (engineAtRequest !== currentSearchEngine.id) return;
        searchEngineBadge.replaceChildren(image);
        searchEngineButton.classList.add("has-engine-logo");
    });
    image.addEventListener("error", () => {
        if (engineAtRequest !== currentSearchEngine.id) return;
        searchEngineBadge.replaceChildren();
        searchEngineButton.classList.remove("has-engine-logo");
    });
    searchEngineBadge.replaceChildren();
    searchEngineButton.classList.remove("has-engine-logo");
    image.src = engineIconUrl(currentSearchEngine);
}

function setSearchEngine(engine) {
    currentSearchEngine = engine;
    try {
        localStorage.setItem(SEARCH_ENGINE_KEY, engine.id);
    } catch (error) {
        console.error("検索エンジンの設定を保存できませんでした。", error);
    }
    applySearchEngine();
    closeSearchEngineMenu();
    searchInput.focus();
}

function renderSearchEngineMenu() {
    searchEngineMenu.replaceChildren();
    const heading = document.createElement("p");
    heading.className = "search-menu-heading";
    heading.textContent = "検索エンジン";
    searchEngineMenu.append(heading);
    const list = document.createElement("div");
    list.className = "search-menu-list";
    for (const engine of SEARCH_ENGINES) {
        const option = document.createElement("button");
        option.type = "button";
        option.className = "search-menu-option";
        option.setAttribute("role", "menuitemradio");
        option.setAttribute("aria-checked", String(engine.id === currentSearchEngine.id));
        const logo = document.createElement("span");
        logo.className = "search-menu-logo";
        logo.textContent = engine.name[0];
        const image = new Image();
        image.alt = "";
        image.referrerPolicy = "no-referrer";
        image.addEventListener("load", () => logo.replaceChildren(image));
        image.src = engineIconUrl(engine);
        const label = document.createElement("span");
        label.textContent = engine.name;
        const check = document.createElement("span");
        check.className = "search-menu-check";
        check.textContent = "✓";
        option.append(logo, label, check);
        option.addEventListener("click", () => setSearchEngine(engine));
        list.append(option);
    }
    searchEngineMenu.append(list);
}

function syncSearchOpen() {
    document.body.classList.toggle("search-open", !searchEngineMenu.hidden || !searchSuggest.hidden);
}

function openSearchEngineMenu() {
    hideSuggestions();
    renderSearchEngineMenu();
    searchEngineMenu.hidden = false;
    searchEngineButton.setAttribute("aria-expanded", "true");
    syncSearchOpen();
    keepSearchMenuInView();
    const list = searchEngineMenu.querySelector(".search-menu-list");
    const available = window.innerHeight - searchEngineMenu.getBoundingClientRect().top - 70;
    list.style.maxHeight = `${Math.max(150, Math.min(340, available))}px`;
    searchEngineMenu.querySelector('[aria-checked="true"]')?.scrollIntoView({ block: "nearest" });
}

function keepSearchMenuInView() {
    searchEngineMenu.style.left = "";
    const overflow = searchEngineMenu.getBoundingClientRect().right - (window.innerWidth - 12);
    if (overflow > 0) searchEngineMenu.style.left = `${-overflow}px`;
}

function closeSearchEngineMenu() {
    searchEngineMenu.hidden = true;
    searchEngineButton.setAttribute("aria-expanded", "false");
    syncSearchOpen();
}

searchEngineButton.addEventListener("click", (event) => {
    event.stopPropagation();
    if (searchEngineMenu.hidden) openSearchEngineMenu();
    else closeSearchEngineMenu();
});

document.addEventListener("click", (event) => {
    if (!searchForm.contains(event.target)) {
        closeSearchEngineMenu();
        hideSuggestions();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !searchEngineMenu.hidden) {
        closeSearchEngineMenu();
        searchEngineButton.focus();
    }
});

/* ---- URLの履歴 ---- */
function loadUrlHistory() {
    try {
        const parsed = JSON.parse(localStorage.getItem(URL_HISTORY_KEY) || "[]");
        return Array.isArray(parsed)
            ? parsed.filter((entry) => entry && typeof entry.url === "string" && isSafeUrl(entry.url))
            : [];
    } catch {
        return [];
    }
}

let urlHistory = loadUrlHistory();

function saveUrlHistory() {
    try {
        localStorage.setItem(URL_HISTORY_KEY, JSON.stringify(urlHistory));
    } catch (error) {
        console.error("URLの履歴を保存できませんでした。", error);
    }
}

function privateNoRead() {
    return generalPrefs.privateMode;
}

function recordUrl(url) {
    if (privateNoRead()) return;
    const existing = urlHistory.find((entry) => entry.url === url);
    if (existing) {
        existing.count = (existing.count || 1) + 1;
        existing.last = Date.now();
    } else {
        urlHistory.push({ url, count: 1, last: Date.now() });
    }
    urlHistory.sort((a, b) => (b.last || 0) - (a.last || 0));
    urlHistory = urlHistory.slice(0, URL_HISTORY_LIMIT);
    saveUrlHistory();
}

function forgetUrl(url) {
    urlHistory = urlHistory.filter((entry) => entry.url !== url);
    saveUrlHistory();
}

/* 入力がURLかどうか。URLなら開く先を返す */
function toNavigableUrl(text) {
    const value = text.trim();
    if (!value || /\s/u.test(value)) return null;
    if (/^https?:\/\/\S+$/iu.test(value)) return isSafeUrl(value) ? value : null;
    if (/^(localhost|(\d{1,3}\.){3}\d{1,3})(:\d+)?(\/\S*)?$/iu.test(value)) return `http://${value}`;
    if (/^([a-z0-9-]+\.)+[a-z]{2,}(:\d+)?(\/\S*)?$/iu.test(value)) return `https://${value}`;
    return null;
}

function stripScheme(url) {
    return url.replace(/^https?:\/\/(www\.)?/iu, "");
}

/* 入力に合う履歴（よく開く順）。http(s):// 付きの入力は完全なURLの先頭一致、それ以外は https:// や www. を除いた先頭一致 */
function matchHistory(typed) {
    const query = typed.trim().toLowerCase();
    if (!query || /\s/u.test(query)) return [];
    const withScheme = /^https?:\/\//u.test(query);
    if (withScheme && query.replace(/^https?:\/\//u, "").length < 1) return [];
    if (!withScheme && query.length < 2) return [];
    return urlHistory
        .map((entry) => {
            const shown = withScheme ? entry.url : stripScheme(entry.url);
            return { entry, shown };
        })
        .filter(({ shown }) => shown.toLowerCase().startsWith(query) && shown.length > query.length)
        .sort((a, b) => (b.entry.count || 1) - (a.entry.count || 1) || (b.entry.last || 0) - (a.entry.last || 0))
        .slice(0, 5);
}

let suggestionItems = [];
let suggestionIndex = -1;
let suppressInlineCompletion = false;

function hideSuggestions() {
    searchSuggest.hidden = true;
    searchSuggest.replaceChildren();
    suggestionItems = [];
    suggestionIndex = -1;
    syncSearchOpen();
}

function renderSuggestions(matches) {
    searchSuggest.replaceChildren();
    suggestionItems = matches;
    suggestionIndex = -1;
    if (!matches.length) {
        searchSuggest.hidden = true;
        return;
    }
    matches.forEach(({ entry, shown }, index) => {
        const row = document.createElement("li");
        row.className = "search-suggest-row";
        row.setAttribute("role", "option");
        const open = document.createElement("button");
        open.type = "button";
        open.className = "search-suggest-open";
        const logo = document.createElement("span");
        logo.className = "search-suggest-logo";
        logo.textContent = "↗";
        const image = new Image();
        image.alt = "";
        image.referrerPolicy = "no-referrer";
        image.addEventListener("load", () => logo.replaceChildren(image));
        image.src = siteIconUrl(entry.url);
        const text = document.createElement("span");
        text.className = "search-suggest-text";
        text.textContent = shown;
        open.append(logo, text);
        open.addEventListener("mousedown", (event) => event.preventDefault());
        open.addEventListener("click", () => openUrl(entry.url));
        const forget = document.createElement("button");
        forget.type = "button";
        forget.className = "search-suggest-forget";
        forget.textContent = "×";
        forget.title = "この履歴を忘れる";
        forget.setAttribute("aria-label", `${shown}を履歴から消す`);
        forget.addEventListener("mousedown", (event) => event.preventDefault());
        forget.addEventListener("click", () => {
            forgetUrl(entry.url);
            updateSuggestions(false);
        });
        row.dataset.index = String(index);
        row.append(open, forget);
        searchSuggest.append(row);
    });
    searchSuggest.hidden = false;
    syncSearchOpen();
}

function highlightSuggestion(index) {
    suggestionIndex = index;
    [...searchSuggest.children].forEach((row, rowIndex) => row.classList.toggle("is-active", rowIndex === index));
}

async function openInPrivateWindow(url) {
    try {
        if (!globalThis.chrome?.windows?.create) throw new Error("no windows api");
        await chrome.windows.create({ url, incognito: true });
        return true;
    } catch (error) {
        console.error("シークレットウィンドウを開けませんでした。", error);
        const message = "シークレットウィンドウを開けませんでした。拡張機能の設定で「シークレット モードでの実行を許可」をONにしてください。";
        const feedback = $("#privateFeedback");
        if (feedback) feedback.textContent = message;
        if (typeof loveNotify === "function") loveNotify({ title: "プライベート", body: message });
        return false;
    }
}

async function navigateTo(url) {
    if (generalPrefs.privateMode && generalPrefs.privateWindow && await openInPrivateWindow(url)) return;
    if (generalPrefs.searchNewTab) {
        window.open(url, "_blank", "noopener");
    } else {
        window.location.href = url;
    }
}

function openUrl(url) {
    recordUrl(url);
    navigateTo(url);
}

function updateSuggestions(allowInline) {
    const typed = searchInput.value;
    const caretAtEnd = searchInput.selectionStart === typed.length && searchInput.selectionEnd === typed.length;
    const matches = generalPrefs.urlSuggest && !privateNoRead() && typed && caretAtEnd ? matchHistory(typed) : [];
    renderSuggestions(matches);
    if (allowInline && matches.length && !suppressInlineCompletion) {
        const completion = matches[0].shown;
        searchInput.value = completion;
        searchInput.setSelectionRange(typed.length, completion.length);
    }
}

searchInput.addEventListener("input", (event) => {
    closeSearchEngineMenu();
    /* 消す操作のときは先読みを足さない（そのまま打ち続ければ予測は消える） */
    suppressInlineCompletion = Boolean(event.inputType && event.inputType.startsWith("delete")) || event.isComposing;
    updateSuggestions(true);
});

searchInput.addEventListener("compositionend", () => {
    suppressInlineCompletion = false;
    updateSuggestions(true);
});

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" && suggestionItems.length) {
        event.preventDefault();
        highlightSuggestion((suggestionIndex + 1) % suggestionItems.length);
    } else if (event.key === "ArrowUp" && suggestionItems.length) {
        event.preventDefault();
        highlightSuggestion((suggestionIndex - 1 + suggestionItems.length) % suggestionItems.length);
    } else if (event.key === "Escape" && !searchSuggest.hidden) {
        event.preventDefault();
        /* 先読みで足された部分だけを消す */
        const end = searchInput.selectionStart;
        if (searchInput.selectionEnd > end) searchInput.value = searchInput.value.slice(0, end);
        hideSuggestions();
    }
});

searchInput.addEventListener("blur", () => {
    /* 未確定の先読み部分は、フォーカスが外れたら消す */
    const end = searchInput.selectionStart;
    if (searchInput.selectionEnd > end && document.activeElement !== searchInput) {
        searchInput.value = searchInput.value.slice(0, end);
    }
});

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (suggestionIndex >= 0 && suggestionItems[suggestionIndex]) {
        openUrl(suggestionItems[suggestionIndex].entry.url);
        return;
    }
    const query = searchInput.value.trim();
    if (!query) {
        searchInput.focus();
        return;
    }
    const direct = toNavigableUrl(query);
    if (direct) {
        openUrl(direct);
        return;
    }
    navigateTo(currentSearchEngine.url.replace("%s", encodeURIComponent(query)));
});

applySearchEngine();


/* ================= UIスタイル（ホーム画面とカード） ================= */
const UI_STYLE_KEY = "myChromeHome.uiStyle";
const NEUMORPH_HOME_KEY = "myChromeHome.neumorphHome"; // 旧バージョンの設定（移行用）
const UI_STYLES = ["glass", "neumorphism", "minimal", "clay", "neon", "brutalism", "paper", "terminal", "sakura", "midnight", "pixel", "aqua", "aurora", "retro", "organic", "frost", "monoblack", "monowhite"];
const UI_LIGHT = new Set(["clay", "brutalism", "paper", "sakura", "aqua", "retro", "organic", "frost", "monowhite"]);
const UI_FLAT = new Set(["minimal", "clay", "neon", "brutalism", "paper", "terminal", "sakura", "midnight", "pixel", "aqua", "aurora", "retro", "organic", "frost", "monoblack", "monowhite"]);
const UI_LABELS = { glass: "Liquid Glass", neumorphism: "Neumorphism", minimal: "Minimal", clay: "Clay", neon: "Neon", brutalism: "Brutalism", paper: "Paper", terminal: "Terminal", sakura: "Sakura", midnight: "Midnight", pixel: "Pixel", aqua: "Aqua", aurora: "Aurora", retro: "Retro", organic: "Organic", frost: "Glassless Frost", monoblack: "Mono Black", monowhite: "Mono White" };
const neumorphSection = $("#neumorphSettings");
const GLASS_SETTING_SECTIONS = [".card-glass-settings"]
    .map((selector) => document.querySelector(selector))
    .filter(Boolean);
let neumorphWarnTimer = 0;
let currentUiStyle = "glass";

function readUiStyle() {
    try {
        const saved = localStorage.getItem(UI_STYLE_KEY);
        if (UI_STYLES.includes(saved)) return saved;
        // 旧「Neumorphismホーム」ON → Neumorphism に引き継ぐ
        if (localStorage.getItem(NEUMORPH_HOME_KEY) === "1") return "neumorphism";
    } catch {
        /* ストレージが使えない場合は標準 */
    }
    return "glass";
}

/* 使えない設定に触れたとき：画面をバイブさせて赤くし、原因の設定を赤く光らせる */
let blockedTimer = 0;

function warnBlocked(cause, section = null) {
    const dialog = $("#appearanceDialog");
    for (const node of dialog.querySelectorAll(".nm-cause, .nm-shake")) node.classList.remove("nm-cause", "nm-shake");
    dialog.classList.remove("nm-alert");
    void dialog.offsetWidth;
    dialog.classList.add("nm-alert");
    section?.classList.add("nm-shake");
    if (cause) {
        cause.classList.add("nm-cause");
        cause.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
    }
    clearTimeout(blockedTimer);
    blockedTimer = setTimeout(() => {
        dialog.classList.remove("nm-alert");
        section?.classList.remove("nm-shake");
        cause?.classList.remove("nm-cause");
    }, 1200);
}

function warnGlassLocked(section) {
    warnBlocked(document.querySelector("#uiStyleGroup .ui-option[aria-checked=\"true\"]"), section);
}

/* 無効になっている行（data-blocked-by に原因の要素のセレクター）に触れたとき */
$("#appearanceDialog").addEventListener("pointerdown", (event) => {
    const row = event.target.closest?.("[data-blocked-by]");
    if (!row) return;
    event.preventDefault();
    const cause = document.querySelector(row.dataset.blockedBy);
    warnBlocked(cause?.closest("label, .choice-option") || cause, row);
}, true);

function setBlocked(element, causeSelector) {
    if (causeSelector) element.dataset.blockedBy = causeSelector;
    else delete element.dataset.blockedBy;
}

/* Liquid Glass 以外のテーマを選んだとき：ガラス用の設定を初期に戻す（そのテーマの見た目をそのまま使えるように） */
function resetGlassSettings() {
    const d = DEFAULT_APPEARANCE_EXTRA;
    const changed = appearanceExtra.liquid || appearanceExtra.applyAll || appearanceExtra.refraction !== d.refraction || appearanceExtra.highlight !== d.highlight || appearanceExtra.lgBlur !== d.lgBlur;
    if (changed) {
        appearanceExtra = normalizeAppearanceExtra({ ...appearanceExtra, liquid: false, applyAll: false, refraction: d.refraction, highlight: d.highlight, lgBlur: d.lgBlur });
        syncAppearanceControls();
        queueAppearanceCss();
        persistAppearanceExtra();
    }
    let hadCardStyle = false;
    try { hadCardStyle = localStorage.getItem(CARD_STYLE_KEY) !== null || localStorage.getItem("myChromeHome.uiTintOn") === "1"; localStorage.removeItem(CARD_STYLE_KEY); localStorage.setItem("myChromeHome.uiTintOn", "0"); } catch { /* 無視 */ }
    if (hadCardStyle) applyCardStyle({});
}

function applyUiStyle(style) {
    currentUiStyle = UI_STYLES.includes(style) ? style : "glass";
    queueMicrotask(() => { if (typeof applyNotchCfg === "function" && typeof notchCfg !== "undefined") applyNotchCfg(); });
    const locked = currentUiStyle !== "glass" && !currentUiStyle.startsWith("mono");   // Liquid Glass（と無色の黒・白）以外は、ガラスの設定を使えない
    const body = document.body;
    if (locked) resetGlassSettings();
    body.dataset.ui = currentUiStyle;
    body.classList.toggle("nm-home", currentUiStyle === "neumorphism");
    body.classList.toggle("ui-flat", UI_FLAT.has(currentUiStyle));
    body.classList.toggle("ui-light", UI_LIGHT.has(currentUiStyle));
    document.querySelectorAll("#monoToggle [data-mono]").forEach((button) => {
        const mono = currentUiStyle.startsWith("mono");
        const tintOn = readUiTintOn();
        button.setAttribute("aria-pressed", String(button.dataset.mono === "tint" ? tintOn && !mono : button.dataset.mono === "off" ? !mono && !tintOn : button.dataset.mono === currentUiStyle));
    });
    document.querySelectorAll("#uiStyleGroup .ui-option").forEach((button) => {
        const active = button.dataset.ui === currentUiStyle;
        button.setAttribute("aria-checked", String(active));
        button.tabIndex = active ? 0 : -1;
    });
    for (const section of GLASS_SETTING_SECTIONS) {
        section.classList.toggle("is-locked", locked);
        section.setAttribute("aria-disabled", String(locked));
        section.querySelectorAll("input, select, button").forEach((control) => {
            control.tabIndex = locked ? -1 : 0;
        });
        let shield = section.querySelector(":scope > .nm-lock-shield");
        if (locked && !shield) {
            shield = document.createElement("div");
            shield.className = "nm-lock-shield";
            shield.title = "Liquid Glass以外のUIスタイルでは変更できません";
            shield.addEventListener("pointerdown", (event) => {
                event.preventDefault();
                warnGlassLocked(section);
            });
            section.append(shield);
        } else if (!locked && shield) {
            shield.remove();
        }
    }
}

for (const section of GLASS_SETTING_SECTIONS) {
    /* キーボード操作でも、ロック中は変更させずに揺らす */
    section.addEventListener("keydown", (event) => {
        if (!section.classList.contains("is-locked") || event.key === "Tab") return;
        event.preventDefault();
        event.stopPropagation();
        warnGlassLocked(section);
    }, true);
    section.addEventListener("focusin", (event) => {
        if (section.classList.contains("is-locked")) event.target.blur();
    });
}

const UI_PREV_KEY = "myChromeHome.uiStylePrev";
function chooseUiStyle(style) {
    try {
        // 黒・白に切り替えるとき、直前のスタイルを覚えておく（「標準」で戻れるように）
        if (style.startsWith("mono") && !currentUiStyle.startsWith("mono")) localStorage.setItem(UI_PREV_KEY, currentUiStyle);
        localStorage.setItem(UI_STYLE_KEY, style);
        localStorage.removeItem(NEUMORPH_HOME_KEY);
    } catch (error) {
        console.error("UIスタイルを保存できませんでした。", error);
    }
    applyUiStyle(style);
}

$("#uiStyleGroup").addEventListener("click", (event) => {
    const button = event.target.closest(".ui-option");
    if (button) chooseUiStyle(button.dataset.ui);
});
const UI_TINT_KEY = "myChromeHome.uiTintOn";
function readUiTintOn() { try { return localStorage.getItem(UI_TINT_KEY) === "1"; } catch { return false; } }
function setUiTint(on, color) {
    try { localStorage.setItem(UI_TINT_KEY, on ? "1" : "0"); } catch { /* 保存できなくても動く */ }
    const input = $("#cardTintInput");
    input.value = on ? color : "#ffffff";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
}
$("#uiTintInput").addEventListener("input", (event) => {
    if (currentUiStyle.startsWith("mono")) chooseUiStyle("glass");
    setUiTint(true, event.target.value);
    applyUiStyle(currentUiStyle);
    applyNotchCfg();
});
$("#monoToggle").addEventListener("click", (event) => {
    const button = event.target.closest("[data-mono]");
    if (!button) return;
    if (button.dataset.mono === "tint" && !currentUiStyle.startsWith("mono") && currentUiStyle !== "glass") { warnGlassLocked($(".card-glass-settings")); return; }
    if (button.dataset.mono === "tint") {
        if (!readUiTintOn()) { if (currentUiStyle.startsWith("mono")) chooseUiStyle("glass"); setUiTint(true, $("#uiTintInput").value); applyUiStyle(currentUiStyle); applyNotchCfg(); }
        $("#uiTintInput").showPicker?.();
        return;
    }
    if (readUiTintOn()) setUiTint(false);
    if (button.dataset.mono === "off") {
        let previous = "glass";
        try { previous = localStorage.getItem(UI_PREV_KEY) || "glass"; } catch { /* 標準 */ }
        chooseUiStyle(UI_STYLES.includes(previous) && !previous.startsWith("mono") ? previous : "glass");
    } else {
        chooseUiStyle(button.dataset.mono);
    }
    applyNotchCfg();   // ノッチの色も、黒・白に合わせて切り替える
});
$("#uiStyleGroup").addEventListener("keydown", (event) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = UI_STYLES[(UI_STYLES.indexOf(currentUiStyle) + step + UI_STYLES.length) % UI_STYLES.length];
    chooseUiStyle(next);
    $(`#uiStyleGroup [data-ui="${next}"]`).focus();
});

applyUiStyle(readUiStyle());


/* ================= 壁紙をURLで設定 ================= */
$("#backgroundUrlForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const input = $("#backgroundUrlInput");
    const button = $("#applyBackgroundUrlButton");
    const value = input.value.trim();
    if (!value) {
        input.focus();
        return;
    }
    let url;
    try {
        url = new URL(value);
    } catch {
        setBackgroundStatus("URLの形式が正しくありません。https:// から始まるURLを入力してください。", true);
        return;
    }
    if (url.protocol !== "https:") {
        setBackgroundStatus("安全のため、https:// から始まるURLだけ使えます。", true);
        return;
    }
    button.disabled = true;
    setBackgroundStatus("URLを確認しています…");
    try {
        const kind = await detectBackgroundKind(url.href);
        await applyBackgroundFromUrl(url.href, kind);
        localStorage.setItem(BACKGROUND_URL_KEY, JSON.stringify({ url: url.href, type: kind }));
        markSampleVideos();
        await deleteAsset(BACKGROUND_ASSET_ID).catch(() => {});
        input.value = "";
    } catch (error) {
        console.error("URLの壁紙を設定できませんでした。", error);
        setBackgroundStatus(error.message, true);
    } finally {
        button.disabled = false;
    }
});


/* ================= 一般設定（時計・検索・お気に入り・データ） ================= */
function savePrefs(patch) {
    generalPrefs = { ...generalPrefs, ...patch };
    try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(generalPrefs));
    } catch (error) {
        console.error("設定を保存できませんでした。", error);
    }
}

function applyPrefs() {
    const body = document.body;
    body.classList.toggle("hide-date", !generalPrefs.showDate);
    body.classList.toggle("hide-greeting", !generalPrefs.showGreeting);
    body.classList.toggle("hide-kbd", !generalPrefs.showKbd);
    body.classList.toggle("reduce-motion", generalPrefs.reduceMotion);
    applyToolRail();
    body.style.setProperty("--clock-zoom", { s: "0.8", m: "1", l: "1.2" }[generalPrefs.clockSize]);
    updateClock();
}

function syncPrefControls() {
    $("#prefClockFormat").value = generalPrefs.clock24 ? "24" : "12";
    $("#prefClockSize").value = generalPrefs.clockSize;
    $("#prefClockSeconds").checked = timeSecondsEnabled;
    $("#prefShowDate").checked = generalPrefs.showDate;
    $("#prefShowGreeting").checked = generalPrefs.showGreeting;
    $("#prefSearchEngine").value = currentSearchEngine.id;
    $("#prefSearchNewTab").checked = generalPrefs.searchNewTab;
    $("#prefUrlSuggest").checked = generalPrefs.urlSuggest;
    $("#prefShowKbd").checked = generalPrefs.showKbd;
    $("#prefFavNewTab").checked = generalPrefs.favNewTab;
    $("#prefReduceMotion").checked = generalPrefs.reduceMotion;
    $("#prefToolPrivate").checked = generalPrefs.toolPrivate;
    $("#prefPrivateWindow").checked = generalPrefs.privateWindow;
    $("#prefToolDownloads").checked = generalPrefs.toolDownloads;
    $("#prefToolHistory").checked = generalPrefs.toolHistory;
    $("#prefToolHide").checked = generalPrefs.toolHide;
    $("#prefHideTopIcons").checked = generalPrefs.hideTopIcons;
    $("#hideTopIconsInput").checked = generalPrefs.hideTopIcons;
}

/* ================= クイックツール（プライベート／ダウンロード／履歴削除／非表示） ================= */
function applyToolRail() {
    const rail = $("#toolRail");
    if (!rail) return;
    $("#privateButton").hidden = !generalPrefs.toolPrivate;
    $("#downloadsButton").hidden = !generalPrefs.toolDownloads;
    $("#clearHistoryButton").hidden = !generalPrefs.toolHistory;
    $("#hideCardsButton").hidden = !generalPrefs.toolHide;
    rail.hidden = [...rail.querySelectorAll(".tool-button")].every((button) => button.hidden);
    /* 右上のアイコンを消す設定：クイックツールも全部OFFなら、検索バーを右いっぱいに寄せる */
    document.body.classList.toggle("hide-top-icons", generalPrefs.hideTopIcons);
    document.body.classList.toggle("no-top-icons", generalPrefs.hideTopIcons && rail.hidden);
    if (!generalPrefs.hideTopIcons) setRevealTopIcons(false);
    for (const id of ["#hideTopIconsInput", "#prefHideTopIcons"]) {
        const toggle = $(id);
        if (toggle) toggle.checked = generalPrefs.hideTopIcons;
    }
    document.body.classList.toggle("private-mode", generalPrefs.privateMode);
    $("#privateButton").setAttribute("aria-pressed", String(generalPrefs.privateMode));
    $("#privateButton").title = generalPrefs.privateMode ? "プライベートモード：ON" : "プライベートモード：OFF";
    if (generalPrefs.privateMode) hideSuggestions?.();
}

async function askPermission(permissions) {
    if (!globalThis.chrome?.permissions?.request) return false;
    try {
        if (await chrome.permissions.contains({ permissions })) return true;
        return await chrome.permissions.request({ permissions });
    } catch (error) {
        console.error("権限を確認できませんでした。", error);
        return false;
    }
}

$("#privateButton").addEventListener("click", () => {
    savePrefs({ privateMode: !generalPrefs.privateMode });
    applyPrefs();
    const on = generalPrefs.privateMode;
    if (typeof loveNotify === "function") {
        loveNotify({ title: on ? "プライベートモード ON" : "プライベートモード OFF",
            body: on ? ["検索を記録しません", generalPrefs.privateWindow ? "シークレットウィンドウで開きます" : ""].filter(Boolean).join(" ・ ") || "設定から動きを選べます" : "ふつうの動きにもどりました" });
    }
});

$("#hideCardsButton").addEventListener("click", () => {
    const hidden = document.body.classList.toggle("cards-hidden");
    $("#hideCardsButton").setAttribute("aria-pressed", String(hidden));
    $("#hideCardsButton").title = hidden ? "カードをもとに戻す" : "カードを一時的に隠す";
});

async function renderDownloads() {
    const list = $("#downloadsList");
    list.replaceChildren();
    const feedback = $("#downloadsFeedback");
    if (!globalThis.chrome?.downloads?.search || !(await chrome.permissions?.contains?.({ permissions: ["downloads"] }).catch(() => false))) {
        feedback.textContent = "「一覧の表示を許可」を押すと、ここにダウンロードが並びます。";
        return;
    }
    $("#downloadsAllowButton").hidden = true;
    const items = await chrome.downloads.search({ orderBy: ["-startTime"], limit: 40 });
    feedback.textContent = items.length ? `${items.length}件` : "ダウンロードはまだありません。";
    for (const item of items) {
        const row = widgetElement("li", "trash-row");
        const name = (item.filename || item.url || "").split(/[\\/]/).pop() || "ファイル";
        const label = widgetElement("button", "text-button download-name", `${name}${item.exists === false ? "（削除済み）" : ""}`);
        label.type = "button";
        label.title = "フォルダーで表示";
        label.addEventListener("click", () => chrome.downloads.show(item.id));
        row.append(label, widgetElement("span", "trash-meta", item.startTime ? new Date(item.startTime).toLocaleDateString(uiLocale()) : ""));
        list.append(row);
    }
}

$("#downloadsButton").addEventListener("click", () => {
    $("#downloadsDialog").showModal();
    renderDownloads();
});
$("#downloadsAllowButton").addEventListener("click", async () => {
    if (await askPermission(["downloads"])) renderDownloads();
    else $("#downloadsFeedback").textContent = "許可されませんでした。";
});
$("#downloadsOpenPageButton").addEventListener("click", () => {
    try {
        chrome.tabs.create({ url: "chrome://downloads" });
    } catch {
        window.open("chrome://downloads", "_blank");
    }
});

$("#clearHistoryButton").addEventListener("click", () => {
    $("#historyFeedback").textContent = "";
    $("#historyDialog").showModal();
});
$("#historyRunButton").addEventListener("click", async () => {
    const feedback = $("#historyFeedback");
    const range = $("#historyRange").value;
    const since = range === "all" ? 0 : Date.now() - { hour: 3600e3, day: 864e5, week: 6048e5 }[range];
    const done = [];
    if ($("#historyBrowser").checked) {
        if (!(await askPermission(["browsingData"])) || !chrome.browsingData) {
            feedback.textContent = "ブラウザーの履歴の削除は許可されませんでした。";
            feedback.classList.add("is-error");
            return;
        }
        await chrome.browsingData.removeHistory({ since });
        done.push("ブラウザーの閲覧履歴");
    }
    if ($("#historyExtension").checked) {
        urlHistory = range === "all" ? [] : urlHistory.filter((entry) => (entry.last || 0) < since);
        saveUrlHistory();
        done.push("拡張機能の検索・URL履歴");
    }
    feedback.classList.remove("is-error");
    feedback.textContent = done.length ? `${done.join("と")}を削除しました。` : "削除する項目を選んでください。";
});

function setDataFeedback(message, isError = false) {
    const element = $("#dataFeedback");
    element.textContent = message;
    element.classList.toggle("is-error", isError);
}

for (const engine of SEARCH_ENGINES) {
    const option = document.createElement("option");
    option.value = engine.id;
    option.textContent = engine.name;
    $("#prefSearchEngine").append(option);
}

const PREF_BINDINGS = [
    ["#prefClockFormat", "change", (el) => savePrefs({ clock24: el.value === "24" })],
    ["#prefClockSize", "change", (el) => savePrefs({ clockSize: el.value })],
    ["#prefClockSeconds", "change", (el) => {
        setClockSeconds(el.checked);
        savePrefs({ clockSeconds: el.checked });
    }],
    ["#prefShowDate", "change", (el) => savePrefs({ showDate: el.checked })],
    ["#prefShowGreeting", "change", (el) => savePrefs({ showGreeting: el.checked })],
    ["#prefSearchEngine", "change", (el) => {
        const engine = SEARCH_ENGINES.find((entry) => entry.id === el.value);
        if (engine) {
            currentSearchEngine = engine;
            try {
                localStorage.setItem(SEARCH_ENGINE_KEY, engine.id);
            } catch (error) {
                console.error("検索エンジンの設定を保存できませんでした。", error);
            }
            applySearchEngine();
        }
    }],
    ["#prefSearchNewTab", "change", (el) => savePrefs({ searchNewTab: el.checked })],
    ["#prefUrlSuggest", "change", (el) => {
        savePrefs({ urlSuggest: el.checked });
        if (!el.checked) hideSuggestions();
    }],
    ["#prefShowKbd", "change", (el) => savePrefs({ showKbd: el.checked })],
    ["#prefFavNewTab", "change", (el) => {
        savePrefs({ favNewTab: el.checked });
        renderFavorites();
    }],
    ["#prefReduceMotion", "change", (el) => savePrefs({ reduceMotion: el.checked })],
    ["#prefToolPrivate", "change", (el) => savePrefs({ toolPrivate: el.checked })],
    ["#prefPrivateWindow", "change", (el) => savePrefs({ privateWindow: el.checked })],
    ["#prefToolDownloads", "change", (el) => savePrefs({ toolDownloads: el.checked })],
    ["#prefToolHistory", "change", (el) => savePrefs({ toolHistory: el.checked })],
    ["#prefToolHide", "change", (el) => savePrefs({ toolHide: el.checked })],
    ["#prefHideTopIcons", "change", (el) => setHideTopIconsPref(el.checked)],
    ["#hideTopIconsInput", "change", (el) => setHideTopIconsPref(el.checked)]
];

/* アイコンを消すと、プライバシーとクイックツールが自動で全部ONに（あとから手動でOFFにもできる） */
function setHideTopIconsPref(on) {
    savePrefs(on
        ? { hideTopIcons: true, toolPrivate: true, toolDownloads: true, toolHistory: true, toolHide: true }
        : { hideTopIcons: false, toolPrivate: false, toolDownloads: false, toolHistory: false, toolHide: false });
    syncPrefControls();
}

/* クイックツールの下のボタン：消してある右上のアイコンを、一時的に出し入れする */
function setRevealTopIcons(on) {
    document.body.classList.toggle("reveal-top-icons", on);
    const button = document.getElementById("revealTopIconsButton");
    if (!button) return;
    button.setAttribute("aria-pressed", String(on));
    const label = on ? "右上のアイコンを隠す" : "右上のアイコンを表示";
    button.setAttribute("aria-label", label);
    button.title = label;
}
document.getElementById("revealTopIconsButton")?.addEventListener("click", () => {
    setRevealTopIcons(!document.body.classList.contains("reveal-top-icons"));
});

/* アイコンを消していても設定を開けるショートカット：Alt + , */
document.addEventListener("keydown", (event) => {
    if (event.altKey && !event.ctrlKey && !event.metaKey && event.code === "Comma") {
        event.preventDefault();
        openSettings();
    }
});

for (const [selector, eventName, handler] of PREF_BINDINGS) {
    const element = $(selector);
    element.addEventListener(eventName, () => {
        handler(element);
        applyPrefs();
    });
}

settingsDialog.addEventListener("toggle", () => {
    if (settingsDialog.open) syncPrefControls();
});

$("#clearUrlHistoryButton").addEventListener("click", () => {
    urlHistory = [];
    saveUrlHistory();
    hideSuggestions();
    $("#clearUrlHistoryButton").textContent = "消しました ✓";
    setTimeout(() => { $("#clearUrlHistoryButton").textContent = "URLの履歴を消す"; }, 1600);
});

const DATA_PREFIX = "myChromeHome.";
const DATA_SKIP = /ApiKey/iu;

/* 書き出しファイル（.lovehome）: "LOVEHOM1" + ヘッダ長(4byte) + ヘッダJSON + 画像・動画のバイナリ */
const EXPORT_MAGIC = "LOVEHOM1";

$("#exportDataButton").addEventListener("click", async () => {
    const button = $("#exportDataButton");
    button.disabled = true;
    try {
        const data = {};
        for (let index = 0; index < localStorage.length; index += 1) {
            const key = localStorage.key(index);
            if (key.startsWith(DATA_PREFIX) && !DATA_SKIP.test(key)) data[key] = localStorage.getItem(key);
        }
        let assets = [];
        try {
            assets = (await getAllAssets()).filter((asset) => asset?.blob instanceof Blob);
        } catch (error) {
            console.error("画像・動画を書き出せませんでした。", error);
        }
        const header = {
            app: "love-home",
            version: 2,
            exportedAt: new Date().toISOString(),
            data,
            assets: assets.map((asset) => ({ id: asset.id, name: asset.name || "", type: asset.type || asset.blob.type || "", size: asset.blob.size }))
        };
        const headerBytes = new TextEncoder().encode(JSON.stringify(header));
        const length = new Uint8Array(4);
        new DataView(length.buffer).setUint32(0, headerBytes.length);
        const blob = new Blob([EXPORT_MAGIC, length, headerBytes, ...assets.map((asset) => asset.blob)], { type: "application/octet-stream" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `love-home-backup-${localDateKey()}.lovehome`;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
        setDataFeedback(`${Object.keys(data).length}件の設定と、画像・動画${assets.length}件を書き出しました。`);
    } catch (error) {
        console.error("書き出せませんでした。", error);
        setDataFeedback("書き出せませんでした。", true);
    } finally {
        button.disabled = false;
    }
});

$("#importDataButton").addEventListener("click", () => $("#importDataInput").click());

async function parseBackupFile(file) {
    const magic = await file.slice(0, EXPORT_MAGIC.length).text();
    if (magic === EXPORT_MAGIC) {
        const headerLength = new DataView(await file.slice(8, 12).arrayBuffer()).getUint32(0);
        const header = JSON.parse(await file.slice(12, 12 + headerLength).text());
        let offset = 12 + headerLength;
        const assets = [];
        for (const info of Array.isArray(header.assets) ? header.assets : []) {
            assets.push({ id: String(info.id), name: info.name || "", blob: file.slice(offset, offset + info.size, info.type || "") });
            offset += info.size;
        }
        return { header, assets };
    }
    return { header: JSON.parse(await file.text()), assets: [] }; // 旧形式（.json）
}

$("#importDataInput").addEventListener("change", async (event) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    try {
        const { header: parsed, assets } = await parseBackupFile(file);
        if (!parsed || parsed.app !== "love-home" || typeof parsed.data !== "object" || Array.isArray(parsed.data)) {
            throw new Error("LOVE Homeの設定ファイルではありません。");
        }
        const entries = Object.entries(parsed.data).filter(([key, value]) => key.startsWith(DATA_PREFIX) && !DATA_SKIP.test(key) && typeof value === "string");
        if (!entries.length) throw new Error("読み込める設定が見つかりませんでした。");
        if (!confirm(`${entries.length}件の設定と、画像・動画${assets.length}件を読み込み、いまの設定を置き換えます。よろしいですか？`)) return;
        for (const asset of assets) await putAsset(asset.id, asset.blob, asset.name);
        for (const [key, value] of entries) localStorage.setItem(key, value);
        setDataFeedback("読み込みました。ページを更新します…");
        setTimeout(() => location.reload(), 700);
    } catch (error) {
        console.error("設定を読み込めませんでした。", error);
        setDataFeedback(error.message || "設定を読み込めませんでした。", true);
    }
});

$("#resetDataButton").addEventListener("click", async () => {
    if (!confirm("カード・お気に入り・予定・メモ・見た目などの設定をすべて初期化します。元に戻せません。よろしいですか？\n（AIのAPIキーは消えません）")) return;
    try {
        const keys = [];
        for (let index = 0; index < localStorage.length; index += 1) {
            const key = localStorage.key(index);
            if (key.startsWith(DATA_PREFIX) && !DATA_SKIP.test(key)) keys.push(key);
        }
        keys.forEach((key) => localStorage.removeItem(key));
        await deleteAsset(BACKGROUND_ASSET_ID).catch(() => {});
        setDataFeedback("初期化しました。ページを更新します…");
        setTimeout(() => location.reload(), 700);
    } catch (error) {
        console.error("初期化できませんでした。", error);
        setDataFeedback("初期化できませんでした。", true);
    }
});


/* ================= サンプル動画（検索・タグ・タップで再生・USE ON） ================= */
const SAMPLE_CDN = "https://media.wallpaperengine.space/";
const SAMPLE_DIRS = { w: "wallpapers/v1/", f: "fallback/live-capture/v1/" };
const SAMPLE_BASE = "https://cdn.wallper.app/wallper-user-generated/";
const SAMPLE_PAGE = 12;
const SAMPLE_TAGS = [["anime", "アニメ"], ["girl", "女の子"], ["eye", "目"], ["game", "ゲーム"], ["meme", "ミーム"], ["car", "車"], ["hero", "ヒーロー"], ["scenery", "風景"]];
const SAMPLE_TAG_LABEL = Object.fromEntries(SAMPLE_TAGS);
/* [置き場所:ファイル名, 検索ワード, タグ]  置き場所 w = wallpapers/v1, f = fallback/live-capture/v1
   動画を足すときは、下に1行追加するだけです */
const SAMPLE_ROWS = [
    ["w:chisa-at-autumn-temple-wuthering-waves", "千咲 ちさ 秋 紅葉 寺 鳴潮 wuthering waves", "game girl"],
    ["w:jinhsi-sakura-eyes-close-up-wuthering-waves", "今汐 きんしー 桜 さくら 目 鳴潮 wuthering waves", "game girl eye"],
    ["w:ken-kaneki-manga-collage-tokyo-ghoul", "金木研 カネキ 東京喰種 トーキョーグール マンガ", "anime"],
    ["f:honkai-star-rail-acherons-desolation", "アケロン 崩壊スターレイル スタレ 崩スタ", "game girl"],
    ["w:minecraft-wheat-field-glass-house", "マイクラ マインクラフト 小麦 畑 ガラス 家", "game scenery"],
    ["f:minecraft-dog-in-ocean", "マイクラ マインクラフト 犬 いぬ 海", "game scenery"],
    ["w:glowing-jack-o-lantern", "ジャックオランタン かぼちゃ ハロウィン 光る", "scenery"],
    ["w:the-last-of-us-ellie-guitar", "ラストオブアス エリー ギター ゲーム", "game girl"],
    ["f:swimming-cat", "猫 ねこ ネコ 泳ぐ 水", "meme"],
    ["f:world-of-warcraft-lich-king", "ワールドオブウォークラフト wow リッチキング ゲーム", "game"],
    ["f:02-sakura", "桜 さくら sakura 花 春", "scenery"],
    ["w:wakaba-mutsumi-funeral-flowers-ave-mujica", "若葉睦 わかばむつみ Ave Mujica アベムジカ 花 葬送", "anime girl"],
    ["w:kasane-teto-chimera-red-portrait", "重音テト テト chimera キメラ 赤 portrait", "anime girl"],
    ["w:your-responsibility-rose-girl", "rose ローズ 薔薇 バラ girl 女の子", "girl"],
    ["w:violet-in-black-wlop", "violet バイオレット black 黒 wlop イラスト", "girl"],
    ["w:roxy-migurdia-maid-mushoku-tensei", "ロキシー ミグルディア 無職転生 メイド maid", "anime girl"],
    ["w:blue-eyed-anime-girl-close-up", "青い目 碧眼 アニメ anime girl close up", "anime girl eye"],
    ["w:blue-eyed-girl-sunflower-field", "青い目 ひまわり 向日葵 sunflower field 夏", "girl eye scenery"],
    ["w:rainy-day-2", "雨 rainy day 雨の日 雨天", "scenery"],
    ["w:beer", "ビール beer 飲み物", "scenery"],
    ["w:ender-toji-fushiguro-jujutsu-kaisen", "伏黒甚爾 とうじ 呪術廻戦 jujutsu kaisen", "anime"],
    ["f:red-satoru-gojo-jujutsu-kaisen", "五条悟 ごじょうさとる 呪術廻戦 赤 red", "anime"],
    ["w:ender-ryomen-sukuna-jujutsu-kaisen", "両面宿儺 すくな 呪術廻戦 sukuna", "anime"],
    ["w:ender-denji-chainsaw-man", "デンジ チェンソーマン chainsaw man", "anime"],
    ["f:one-piece-brook", "ブルック ワンピース one piece brook", "anime"],
    ["w:monkey-d-luffy-gear-5-joyful-awakening", "モンキー D ルフィ ギア5 ワンピース gear 5", "anime"],
    ["w:ghost-of-tsushima-katana", "ゴーストオブツシマ 刀 katana samurai", "game"],
    ["w:mikage-reo-blue-lock", "御影玲王 みかげれお ブルーロック blue lock サッカー", "anime"],
    ["w:askeladds-noble-resolve-vinland-saga", "アシェラッド ヴィンランド・サガ vinland saga noble resolve", "anime"],
    ["w:thorfinn-manga-collage-vinland-saga", "トルフィン ヴィンランド・サガ vinland saga manga collage", "anime"],
    ["w:thorfinn-leif-vinland-saga", "トルフィン レイフ ヴィンランド・サガ vinland saga", "anime"],
    ["f:dancing-dog-meme", "踊る犬 ダンシングドッグ ミーム meme dog dancing", "meme"],
    ["f:nyan-cat-animation", "にゃんキャット nyan cat 猫 アニメーション meme", "meme"],
    ["f:cat-eating-chips-on-windows-xp", "猫 チップス windows xp cat eating chips meme", "meme"],
    ["f:cat-eating-through-windows-7", "猫 windows 7 cat eating meme", "meme"],
    ["f:eva-neon-genesis-evangelion", "エヴァンゲリオン eva 新世紀エヴァンゲリオン neon genesis evangelion", "anime"],
    ["w:kamisato-ayaka-love-yourself-genshin-impact", "神里綾華 かみさとあやか 原神 genshin impact love yourself", "game anime girl"],
    ["f:klee-trip-pixel-art", "クレー 原神 genshin impact pixel art ピクセルアート 旅行", "game girl"],
    ["w:gon-freecss", "ゴン フリークス ハンターハンター hunter x hunter gon freecss", "anime"],
    ["w:luminous-seraph-weaving-dreams", "luminous seraph weaving dreams 光 天使 夢", "girl"],
    ["w:hisoka-mystique-hunter-x-hunter", "ヒソカ ハンターハンター hunter x hunter hisoka mystique", "anime"],
    ["w:marvel-rivals-psylocke-duelist", "マーベルライバルズ サイロック marvel rivals psylocke duelist", "game hero girl"],
    ["w:jinx-shattered-reflections-arcane", "ジンクス アーケイン arcane jinx shattered reflections", "anime girl"],
    ["w:jinx-in-shadow-arcane", "ジンクス アーケイン arcane jinx shadow", "anime girl"],
    ["w:arcane-wild-rune", "アーケイン arcane wild rune ルーン", "anime"],
    ["w:the-espada-grimmjow-bleach", "グリムジョー エスパーダ ブリーチ bleach espada grimmjow", "anime"],
    ["w:bleach-tybw", "ブリーチ bleach 千年血戦篇 tybw", "anime"],
    ["f:honkai-star-rail-mesmerizing-gaze", "崩壊スターレイル スタレ honkai star rail mesmerizing gaze", "game girl eye"],
    ["w:honkai-star-rail-phainon-aedes-elysia", "ファイノン 崩壊スターレイル honkai star rail phainon aedes elysia", "game"],
    ["w:f1-mclaren-oscar-piastri", "f1 エフワン マクラーレン mclaren ピアストリ piastri レース 車", "car"],
    ["w:red-bull-racing-pit-stop", "レッドブル red bull レーシング ピットストップ pit stop f1 レース 車", "car"],
    ["w:snowstorm-porsche-race-car", "ポルシェ porsche 雪 吹雪 snow レースカー 車", "car"],
    ["w:mystic-gaze-thick-coating", "神秘 まなざし 瞳 mystic gaze 目", "eye"],
    ["w:windows-11-girl-after-class", "windows 11 ウィンドウズ 女の子 girl 放課後 after class", "girl"],
    ["w:post-punk-girl-rainy-crossing", "ポストパンク post punk 女の子 girl 雨 rainy 横断歩道 crossing", "girl scenery"],
    ["w:aoko-aozaki-red-umbrella-witch-on-the-holy-night", "蒼崎青子 青子 魔法使いの夜 witch on the holy night 赤い傘 傘 umbrella 型月", "anime girl"],
    ["w:spider-man-monochrome-crouching", "スパイダーマン spider-man モノクロ monochrome マーベル marvel", "hero"],
    ["f:la-creacion-de-cheems", "チームズ cheems ミーム meme 犬 dog", "meme"],
    ["f:windows-red-zone-error-remix", "windows ウィンドウズ エラー error レッドゾーン red zone リミックス remix ミーム meme", "meme"],
    ["f:kermit-xp-meme", "カーミット kermit windows xp カエル ミーム meme", "meme"],
    ["f:jujutsu-kaisen-kento-nanami", "七海建人 ななみ 呪術廻戦 jujutsu kaisen nanami", "anime"],
    ["f:jujutsu-kaisen-satoru-gojo", "五条悟 ごじょうさとる 呪術廻戦 jujutsu kaisen gojo", "anime"],
    ["w:satoru-gojo-manga-collage", "五条悟 ごじょうさとる 呪術廻戦 jujutsu kaisen gojo マンガ manga collage", "anime"],
    ["w:white-haired-fantasy-girl-manga-collage", "白髪 ファンタジー fantasy 女の子 girl マンガ manga collage", "anime girl"],
    ["w:red-eyed-white-haired-anime-girl", "赤い目 赤目 白髪 red eyed anime girl 女の子", "anime girl eye"],
    ["w:crimson-eye-anime-closeup", "深紅 赤い目 crimson eye アップ closeup anime", "anime eye"],
    ["w:anime-girl-pink-hoodie", "ピンク パーカー pink hoodie anime girl 女の子", "anime girl"],
    ["w:wuthering-waves-chisa-tower", "千咲 ちさ 鳴潮 wuthering waves タワー tower", "game girl"],
    ["w:misa-amane", "弥海砂 あまねみさ デスノート death note misa amane", "anime girl"],
    ["w:chainsaw-man-reze-collage", "レゼ チェンソーマン chainsaw man reze コラージュ collage", "anime girl"],
    ["w:ori-de-silent", "オリ ori silent サイレント", "game"],
    ["f:daredevil-link", "デアデビル daredevil マーベル marvel", "hero"],
    ["w:sourced-apple-clouds", "りんご apple 雲 clouds 空 sky", "scenery"],
    ["f:dark-souls-3-fiery-knight", "ダークソウル dark souls 3 炎 騎士 knight fiery", "game"],
    ["f:epic-knight-in-winter-dark-souls", "ダークソウル dark souls 冬 雪 騎士 knight winter", "game"],
    ["f:dark-souls", "ダークソウル dark souls", "game"],
    ["w:aerith-forgotten-capital-final-fantasy-vii-rebirth", "エアリス aerith ファイナルファンタジー ff7 リバース rebirth 忘らるる都", "game girl"],
    ["w:one-piece-crew-spotlight", "ワンピース one piece 麦わらの一味 クルー crew", "anime"],
    ["f:one-piece-jolly-roger", "ワンピース one piece ジョリーロジャー 海賊旗 jolly roger", "anime"],
    ["f:straw-hat-pirates", "麦わらの一味 麦わら海賊団 ワンピース one piece straw hat pirates", "anime"],
];
const sampleEntry = (url, slug, words, cats) => ({
    url,
    cats,
    label: slug.replace(/-/gu, " "),
    search: `${words} ${slug} ${cats.map((cat) => SAMPLE_TAG_LABEL[cat]).join(" ")}`.toLowerCase()
});
const SAMPLE_VIDEOS = [
    ...SAMPLE_ROWS.map(([key, words, cats]) => {
        const [dir, slug] = key.split(":");
        return sampleEntry(`${SAMPLE_CDN}${SAMPLE_DIRS[dir]}${slug}.mp4`, slug, words, cats ? cats.split(" ") : []);
    }),
    ...(Array.isArray(globalThis.SAMPLE_VIDEO_IDS) ? globalThis.SAMPLE_VIDEO_IDS : [])
        .map((id, index) => sampleEntry(`${SAMPLE_BASE}${id}.mp4`, id, `動画 ${index + 1}`, []))
];
let sampleView = SAMPLE_VIDEOS;
let sampleTag = "all";
let sampleShown = 0;
let sampleObserver = null;
let sampleSentinelObserver = null;

function currentBackgroundUrl() {
    try {
        return JSON.parse(localStorage.getItem(BACKGROUND_URL_KEY) || "{}")?.url || "";
    } catch {
        return "";
    }
}

function markSampleVideos() {
    const active = currentBackgroundUrl();
    document.querySelectorAll(".sample-video-card").forEach((card) => {
        const using = card.dataset.url === active;
        card.classList.toggle("is-using", using);
        const button = card.querySelector(".sample-use-button");
        button.textContent = using ? "USING" : "USE ON";
        button.setAttribute("aria-pressed", String(using));
    });
}

function pauseSampleVideos(except = null) {
    document.querySelectorAll(".sample-video-frame video").forEach((video) => {
        if (video !== except) {
            video.pause();
            video.closest(".sample-video-frame").classList.remove("is-playing");
        }
    });
}

function createSampleCard(entry) {
    const { url, label } = entry;
    const card = document.createElement("div");
    card.className = "sample-video-card";
    card.dataset.url = url;
    const frame = document.createElement("button");
    frame.type = "button";
    frame.className = "sample-video-frame";
    frame.title = label;
    frame.setAttribute("aria-label", `${label} を再生`);
    const video = document.createElement("video");
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "none";
    video.dataset.src = url;
    const icon = document.createElement("span");
    icon.className = "sample-play-icon";
    icon.setAttribute("aria-hidden", "true");
    frame.append(video, icon);
    frame.addEventListener("click", () => {
        if (!video.getAttribute("src")) video.src = url;
        if (video.paused) {
            pauseSampleVideos(video);
            video.play().then(() => frame.classList.add("is-playing")).catch(() => {});
        } else {
            video.pause();
            frame.classList.remove("is-playing");
        }
    });
    sampleObserver?.observe(frame);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "sample-use-button";
    button.textContent = "USE ON";
    button.addEventListener("click", async () => {
        button.disabled = true;
        button.textContent = "…";
        try {
            await applyBackgroundFromUrl(url, "video");
            localStorage.setItem(BACKGROUND_URL_KEY, JSON.stringify({ url, type: "video" }));
            await deleteAsset(BACKGROUND_ASSET_ID).catch(() => {});
            $("#appearanceFeedback").textContent = `「${label}」を背景にしました。`;
            $("#appearanceFeedback").classList.remove("is-error");
        } catch (error) {
            console.error("サンプル動画を背景にできませんでした。", error);
            $("#appearanceFeedback").textContent = "この動画を読み込めませんでした。ネットワークをご確認ください。";
            $("#appearanceFeedback").classList.add("is-error");
        } finally {
            button.disabled = false;
            markSampleVideos();
        }
    });
    card.append(frame, button);
    return card;
}

/* 見えているカードだけ1コマ目を読み込み（メタデータのみ）、見えなくなったら読み込みを解放して軽く保つ */
function ensureSampleObservers() {
    if (sampleObserver) return;
    sampleObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            const video = entry.target.querySelector("video");
            if (entry.isIntersecting) {
                if (!video.getAttribute("src")) {
                    video.preload = "metadata";
                    video.src = `${video.dataset.src}#t=0.1`;
                }
            } else {
                video.pause();
                entry.target.classList.remove("is-playing");
                if (video.getAttribute("src")) {
                    video.removeAttribute("src");
                    video.load();
                }
            }
        }
    }, { root: $("#sampleVideoGrid"), rootMargin: "80px 0px", threshold: 0.01 });
    sampleSentinelObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) renderSamplePage();
    }, { root: $("#sampleVideoGrid"), rootMargin: "200px 0px" });
}

function renderSamplePage() {
    const grid = $("#sampleVideoGrid");
    ensureSampleObservers();
    grid.querySelector(".sample-sentinel")?.remove();
    const next = sampleView.slice(sampleShown, sampleShown + SAMPLE_PAGE);
    for (const entry of next) grid.append(createSampleCard(entry));
    sampleShown += next.length;
    if (sampleShown < sampleView.length) {
        const sentinel = document.createElement("div");
        sentinel.className = "sample-sentinel";
        grid.append(sentinel);
        sampleSentinelObserver.observe(sentinel);
    }
    markSampleVideos();
    $("#sampleCount").textContent = `${sampleView.length}本`;
    $("#sampleEmpty").hidden = sampleView.length > 0;
}

function resetSampleList() {
    const grid = $("#sampleVideoGrid");
    sampleObserver?.disconnect();
    sampleSentinelObserver?.disconnect();
    // disconnect() 済みの Observer を再利用すると検索後の動画監視が復帰しないため作り直す
    sampleObserver = null;
    sampleSentinelObserver = null;
    grid.replaceChildren();
    grid.scrollTop = 0;
    sampleShown = 0;
    renderSamplePage();
}

/* 検索とタグの両方で絞り込む */
function filterSamples() {
    const words = $("#sampleSearchInput").value.toLowerCase().split(/\s+/u).filter(Boolean);
    sampleView = SAMPLE_VIDEOS.filter((entry) => (sampleTag === "all" || entry.cats.includes(sampleTag)) && words.every((word) => entry.search.includes(word)));
    resetSampleList();
}

function markSampleTags() {
    document.querySelectorAll("#sampleTagBar .sample-tag").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.tag === sampleTag));
    });
}

function renderSampleTags() {
    const bar = $("#sampleTagBar");
    const make = (id, text, count) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "sample-tag";
        button.dataset.tag = id;
        const small = document.createElement("small");
        small.textContent = count;
        button.append(text, small);
        return button;
    };
    bar.replaceChildren(
        make("all", "すべて", SAMPLE_VIDEOS.length),
        ...SAMPLE_TAGS.map(([id, text]) => make(id, text, SAMPLE_VIDEOS.filter((entry) => entry.cats.includes(id)).length))
    );
    markSampleTags();
}

$("#sampleTagBar").addEventListener("click", (event) => {
    const button = event.target.closest(".sample-tag");
    if (!button) return;
    sampleTag = button.dataset.tag === sampleTag ? "all" : button.dataset.tag;
    markSampleTags();
    filterSamples();
});
renderSampleTags();

$("#sampleSearchInput").addEventListener("input", filterSamples);

$("#appearanceDialog").addEventListener("close", () => pauseSampleVideos());
new MutationObserver(() => {
    if ($("#appearanceDialog").open && !sampleShown) resetSampleList();
    else if ($("#appearanceDialog").open) markSampleVideos();
}).observe($("#appearanceDialog"), { attributes: true, attributeFilter: ["open"] });

/* ================= 名前とサイトアイコン ================= */
const BRAND_KEY = "myChromeHome.brand";
const BRAND_DEFAULT_NAME = "My Home";
const BRAND_DEFAULT_ICON = "https://i.pinimg.com/736x/1b/e0/96/1be096a35f84af499446b8757a968a4d.jpg";
let brand = loadBrand();

function loadBrand() {
    try {
        const saved = JSON.parse(localStorage.getItem(BRAND_KEY) || "{}");
        return {
            name: typeof saved.name === "string" ? saved.name.slice(0, 24) : "",
            icon: typeof saved.icon === "string" && /^(data:image\/|https:\/\/)/u.test(saved.icon) ? saved.icon : BRAND_DEFAULT_ICON
        };
    } catch {
        return { name: "", icon: BRAND_DEFAULT_ICON };
    }
}

function saveBrand(patch) {
    brand = { ...brand, ...patch };
    try {
        localStorage.setItem(BRAND_KEY, JSON.stringify(brand));
        return true;
    } catch (error) {
        console.error("名前・アイコンを保存できませんでした。", error);
        setBrandFeedback("保存できませんでした。ブラウザーの保存領域を確認してください。", true);
        return false;
    }
    finally {
        applyBrand();
    }
}

function setBrandFeedback(message, isError = false) {
    const element = $("#brandFeedback");
    element.textContent = message;
    element.classList.toggle("is-error", isError);
}

function applyBrand() {
    const name = brand.name.trim() || BRAND_DEFAULT_NAME;
    $("#brandName").textContent = name;
    const preview = $("#backgroundPreviewEmpty");
    if (preview) preview.textContent = name;
    pageBaseTitle = brand.name.trim() ? name : "LOVE HOME";
    document.title = pageBaseTitle;
    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon) favicon.href = brand.icon || "site-icon.png";
    const mark = $("#brandMark");
    const previewIcon = $("#brandIconPreview");
    for (const holder of [mark, previewIcon]) {
        holder.replaceChildren();
        if (brand.icon) {
            const image = document.createElement("img");
            image.alt = "";
            image.src = brand.icon;
            image.addEventListener("error", () => { holder.classList.remove("has-icon"); if (holder === mark) holder.textContent = "⌘"; else image.src = "site-icon.png"; }, { once: true });
            holder.append(image);
            holder.classList.add("has-icon");
        } else {
            holder.classList.remove("has-icon");
            holder.textContent = holder === mark ? "⌘" : "";
            if (holder === previewIcon) {
                const image = document.createElement("img");
                image.alt = "";
                image.src = "site-icon.png";
                holder.append(image);
            }
        }
    }
    if (document.activeElement !== $("#brandNameInput")) $("#brandNameInput").value = brand.name;
    placeBannerClock();
}

/* BANNER MODE の日付・時間は、左上の名前とアイコンのすぐ右に置く */
function placeBannerClock() {
    const clock = $("#bannerClock");
    const brandBox = $(".brand");
    if (!clock || !brandBox) return;
    const rect = brandBox.getBoundingClientRect();
    if (!rect.width) return;
    document.body.style.setProperty("--banner-left", `${Math.round(rect.right + 18)}px`);
    document.body.style.setProperty("--banner-top", `${Math.round(rect.top + rect.height / 2 - 27)}px`);
}
window.addEventListener("resize", placeBannerClock);
document.fonts?.ready?.then(placeBannerClock);

function iconFromFile(file) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const image = new Image();
        image.onload = () => {
            const size = 128;
            const canvas = document.createElement("canvas");
            canvas.width = size;
            canvas.height = size;
            const side = Math.min(image.naturalWidth, image.naturalHeight);
            canvas.getContext("2d").drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side, 0, 0, size, size);
            URL.revokeObjectURL(url);
            resolve(canvas.toDataURL("image/png"));
        };
        image.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error("画像として読み込めませんでした。"));
        };
        image.src = url;
    });
}

$("#brandNameInput").addEventListener("input", (event) => {
    saveBrand({ name: event.target.value.slice(0, 24) });
    setBrandFeedback(event.target.value.trim() ? "名前を変更しました。" : "空のときは「My Home」に戻ります。");
});
$("#brandIconFileButton").addEventListener("click", () => $("#brandIconFileInput").click());
$("#brandIconFileInput").addEventListener("change", async (event) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    try {
        if (!file.type.startsWith("image/")) throw new Error("画像ファイルを選んでください。");
        const icon = await iconFromFile(file);
        if (saveBrand({ icon })) setBrandFeedback("アイコンを変更しました。");
    } catch (error) {
        setBrandFeedback(error.message, true);
    }
});
$("#brandIconUrlForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("#brandIconUrlInput");
    let url;
    try {
        url = new URL(input.value.trim());
    } catch {
        setBrandFeedback("URLの形式が正しくありません。", true);
        return;
    }
    if (url.protocol !== "https:") {
        setBrandFeedback("安全のため、https:// から始まるURLだけ使えます。", true);
        return;
    }
    const probe = new Image();
    probe.onload = () => {
        if (saveBrand({ icon: url.href })) setBrandFeedback("アイコンを変更しました。");
        input.value = "";
    };
    probe.onerror = () => setBrandFeedback("画像を読み込めませんでした。画像そのもののURLか確認してください。", true);
    probe.src = url.href;
});
$("#brandIconResetButton").addEventListener("click", () => {
    saveBrand({ icon: "" });
    setBrandFeedback("標準のアイコンに戻しました。");
});
applyBrand();

/* ================= テンプレート（設定のデータ） ================= */
function renderTemplates() {
    const list = $("#templateList");
    list.replaceChildren();
    for (const template of Array.isArray(globalThis.LOVE_TEMPLATES) ? globalThis.LOVE_TEMPLATES : []) {
        const row = document.createElement("div");
        row.className = "template-row";
        const text = document.createElement("div");
        text.className = "template-row-text";
        const name = document.createElement("strong");
        name.textContent = template.name;
        const desc = document.createElement("small");
        desc.textContent = template.desc;
        text.append(name, desc);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "subtle-button";
        button.textContent = "適用";
        button.addEventListener("click", async () => {
            if (!confirm(`「${template.name}」を適用します。見た目・時計・カード・お気に入り・壁紙が置き換わります（名前・あいさつ・履歴・通知は変わりません）。よろしいですか？`)) return;
            try {
                for (const [key, value] of Object.entries(template.data)) {
                    if (key.startsWith(DATA_PREFIX) && typeof value === "string") localStorage.setItem(key, value);
                }
                if (template.data[BACKGROUND_URL_KEY]) await deleteAsset(BACKGROUND_ASSET_ID).catch(() => {});
                setDataFeedback(`「${template.name}」を適用しました。ページを更新します…`);
                setTimeout(() => location.reload(), 700);
            } catch (error) {
                console.error("テンプレートを適用できませんでした。", error);
                setDataFeedback("テンプレートを適用できませんでした。", true);
            }
        });
        row.append(text, button);
        list.append(row);
    }
}
renderTemplates();

renderPageDots();
applyBannerMode(bannerMode, false);
setClockSeconds(generalPrefs.clockSeconds);
applyPrefs();

/* ================= はじめてのチュートリアル（初回だけ・言語は設定でも変えられる） ================= */
const TUTORIAL_SEEN_KEY = "myChromeHome.tutorialSeen";
const TUTORIAL_LANG_KEY = "myChromeHome.lang";
/* コード → [表示名, 日付の書式に使うロケール] 。言語を足すときは、ここと TUTORIAL_TEXT に1つ足すだけです */
const TUTORIAL_LANGS = {
    en: ["English", "en-US"], ja: ["日本語", "ja-JP"]
};
const TUTORIAL_TEXT = {
    en: {
        title: "Welcome to LOVE Home!", subtitle: "Take a quick look before you start",
        tabShortcuts: "Keyboard Shortcuts", tabNew: "What's New", hotkeysTitle: "Keyboard shortcuts",
        hkSearch: "Focus the search bar", hkEnter: "Search / add an item", hkEsc: "Close panels and dialogs",
        hkSettings: "Open settings", hkFullscreen: "Hide the browser bar (full screen)",
        updates: "Updates", continue: "Continue",
        items: ["16 UI styles, including Aurora, Retro, Organic and Glassless Frost", "Sample video wallpapers with tag filters", "Music notch: lyrics, volume, like / dislike and steadier playback controls", "Card edit mode: drag cards only while editing"]
    },
    ja: {
        title: "LOVE Home へようこそ！", subtitle: "はじめる前に、ざっと見てみましょう",
        tabShortcuts: "キーボードショートカット", tabNew: "新機能", hotkeysTitle: "キーボードショートカット",
        hkSearch: "検索バーに移動", hkEnter: "検索 / 項目を追加", hkEsc: "パネル・ダイアログを閉じる",
        hkSettings: "設定を開く", hkFullscreen: "ブラウザーのバーを非表示（フルスクリーン）",
        updates: "アップデート", continue: "続ける",
        items: ["Aurora・Retro・Organic・Glassless Frost など、UIスタイル16種", "タグで絞り込めるサンプル動画の壁紙", "ノッチ：歌詞・音量・いいね／よくないね、より安定した再生操作", "カード編集モード：編集中だけカードをドラッグできます"]
    }
};

function tutorialLanguage() {
    return LH_I18N.chosen in TUTORIAL_LANGS ? LH_I18N.chosen : "en";   // 選んだ言語（初期設定は英語）
}

/* チュートリアルと設定、2つの言語メニューの選択肢（同じ一覧から作る） */
function fillLanguageOptions() {
    for (const select of [$("#tutorialLang"), $("#prefLanguage")]) {
        select.replaceChildren(...Object.entries(TUTORIAL_LANGS).map(([code, [name]]) => {
            const option = document.createElement("option");
            option.value = code;
            option.textContent = name;
            return option;
        }));
    }
}

function renderTutorial(lang) {
    const text = TUTORIAL_TEXT[lang] || TUTORIAL_TEXT.en;
    const card = $("#tutorialCard");
    card.lang = lang;
    card.dir = lang === "ar" ? "rtl" : "ltr";
    card.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = text[element.dataset.i18n] || ""; });
    const month = new Intl.DateTimeFormat(TUTORIAL_LANGS[lang][1], { year: "numeric", month: "long" }).format(new Date(2026, 9, 1));
    let version = "";
    try { version = chrome.runtime.getManifest().version; } catch { /* 拡張機能の外で開いたとき */ }
    $("#tutorialVersion").textContent = `${version ? `v${version} — ` : ""}${month}`;
    const list = $("#tutorialNewList");
    list.replaceChildren();
    const heading = document.createElement("li");
    heading.className = "tutorial-wn-section-title";
    heading.textContent = text.updates;
    list.append(heading);
    for (const item of text.items) {
        const row = document.createElement("li");
        row.className = "tutorial-wn-item";
        const badge = document.createElement("span");
        badge.className = "tutorial-wn-badge";
        badge.textContent = "NEW";
        const label = document.createElement("span");
        label.textContent = item;
        row.append(badge, label);
        list.append(row);
    }
    $("#tutorialLang").value = lang;
    $("#prefLanguage").value = lang;
}

/* 言語を変える（チュートリアルのメニューからも、設定からも同じ処理） */
function setTutorialLanguage(lang) {
    if (!(lang in TUTORIAL_LANGS)) return;
    LH_I18N.setLang(lang);   // アプリ全体の言語もここで切り替わります（読み込み直したあとに反映）
    renderTutorial(lang);
}

function showTutorial() {
    renderTutorial(tutorialLanguage());
    document.querySelector('.tutorial-tab[data-tab="shortcuts"]').click();
    $("#tutorialOverlay").hidden = false;
    $("#tutorialContinue").focus();
}

function closeTutorial() {
    $("#tutorialOverlay").hidden = true;
    try { localStorage.setItem(TUTORIAL_SEEN_KEY, "1"); } catch { /* 保存できなくても閉じる */ }
    if (LH_I18N.needsReload) location.reload();   // チュートリアルで言語を変えていたら、アプリ全体にそろえる
}

function setupTutorial() {
    fillLanguageOptions();
    renderTutorial(tutorialLanguage());
    let seen = false;
    try { seen = localStorage.getItem(TUTORIAL_SEEN_KEY) === "1"; } catch { seen = true; /* 保存領域が使えないときは毎回出さない */ }
    if (!seen) showTutorial();
}

$("#tutorialLang").addEventListener("change", (event) => setTutorialLanguage(event.target.value));
$("#prefLanguage").addEventListener("change", (event) => {
    setTutorialLanguage(event.target.value);
    location.reload();   // 日付・曜日なども含めて、全部の言語をそろえる
});
$("#showTutorialButton").addEventListener("click", () => {
    $("#spotifySettingsDialog").close();   // モーダルが開いたままだとチュートリアルの上に被るため
    showTutorial();
});
document.querySelectorAll(".tutorial-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
        const showNew = tab.dataset.tab === "whats-new";
        document.querySelectorAll(".tutorial-tab").forEach((other) => {
            const active = other === tab;
            other.classList.toggle("active", active);
            other.setAttribute("aria-selected", String(active));
        });
        $("#tutorialPanelShortcuts").hidden = showNew;
        $("#tutorialPanelWhatsNew").hidden = !showNew;
    });
});
/* 「続ける」を押したら、はじめの音楽（YouTube）を自動で流す。押した操作の直後なので、ブラウザーに自動再生を止められない */
/* ---- 上のバーの音量：ホームの音（はじめの音楽・壁紙動画）をまとめて変える。カーソルを合わせるとバーが出る ---- */
const HOME_VOLUME_KEY = "myChromeHome.homeVolume";
let homeVolume = 60;
let homeVolumeBefore = 60;
try { const saved = localStorage.getItem(HOME_VOLUME_KEY); if (saved !== null && isFinite(Number(saved))) homeVolume = Math.max(0, Math.min(100, Number(saved))); } catch { /* 初期値 */ }
function applyHomeVolume() { if (typeof bgAudio !== "undefined") bgAudio.volume = homeVolume / 100; }
function renderHomeVolume() {
    const slider = $("#homeVolumeSlider");
    slider.value = String(homeVolume);
    slider.style.setProperty("--vol", `${homeVolume}%`);
    $("#homeVolumeButton").innerHTML = homeVolume === 0 ? VOLUME_ICONS.mute : homeVolume < 50 ? VOLUME_ICONS.low : VOLUME_ICONS.high;
    const label = homeVolume === 0 ? "ミュート中（押すと戻す）" : `音量 ${homeVolume}%（押すとミュート）`;
    $("#homeVolumeButton").title = label;
    $("#homeVolumeButton").setAttribute("aria-label", label);
}
function setHomeVolume(value, save = true) {
    homeVolume = Math.max(0, Math.min(100, Math.round(value)));
    renderHomeVolume();
    applyHomeVolume();
    if (save) try { localStorage.setItem(HOME_VOLUME_KEY, String(homeVolume)); } catch { /* 保存できなくても動く */ }
    if (!backgroundVideo.hidden) {   // 壁紙が動画のときは、その音量も同じバーで
        const input = $("#bgVolumeInput");
        input.value = String(homeVolume);
        input.dispatchEvent(new Event("input", { bubbles: true }));
    }
}
$("#homeVolumeSlider").addEventListener("input", (event) => setHomeVolume(Number(event.target.value)));
$("#homeVolumeButton").addEventListener("click", () => {
    if (homeVolume > 0) { homeVolumeBefore = homeVolume; setHomeVolume(0); }
    else setHomeVolume(homeVolumeBefore || 60);
});
renderHomeVolume();
$("#tutorialContinue").addEventListener("click", () => {
    closeTutorial();
    // 「続ける」を押した操作で、設定してある音楽（音声URL）を流し始める
    if (bgAudio.getAttribute("src") && bgAudio.paused) bgAudio.play().catch(() => {});
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !$("#tutorialOverlay").hidden) closeTutorial();
});
setupTutorial();


/* ================= お気に入り欄：Dock風のホバー拡大（カーソルに近いほど大きく） ================= */
(() => {
    const DOCK_MAG_KEY = "myChromeHome.dockMag";
    let MAX = 1.65;          // いちばん大きくなる倍率（デザインで変更）
    let SIGMA = 64;          // 影響する範囲（px）。小さいほどピンポイント（デザインで変更）
    try {
        const saved = JSON.parse(localStorage.getItem(DOCK_MAG_KEY) || "{}");
        if (Number(saved.max) >= 100 && Number(saved.max) <= 250) MAX = saved.max / 100;
        if (Number(saved.range) >= 30 && Number(saved.range) <= 160) SIGMA = Number(saved.range);
    } catch {}
    const magMax = $("#dockMagMax"), magRange = $("#dockMagRange");
    if (magMax && magRange) {
        magMax.value = String(Math.round(MAX * 100)); magRange.value = String(SIGMA);
        const show = () => { $("#dockMagMaxValue").textContent = `${magMax.value}%`; $("#dockMagRangeValue").textContent = magRange.value; };
        const apply = () => {
            MAX = Number(magMax.value) / 100; SIGMA = Number(magRange.value); show();
            try { localStorage.setItem(DOCK_MAG_KEY, JSON.stringify({ max: Number(magMax.value), range: SIGMA })); } catch {}
        };
        magMax.addEventListener("input", apply); magRange.addEventListener("input", apply); show();
    }
    const EASE = 0.3;        // 追いかける速さ（大きいほどキビキビ）
    const motionOk = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
    let entries = [];        // { el, scaleEl, base, center, cur, target }
    let pointerX = 0;
    let frame = 0;
    let inside = false;

    function collect() {
        reset();
        entries = [...dock.children]
            .filter((el) => el.classList.contains("favorite-item") || el.classList.contains("trash-button") || el.classList.contains("dock-divider"))
            .map((el) => {
                const rect = el.getBoundingClientRect();
                const scaleEl = el.classList.contains("favorite-item") ? el.querySelector(".favorite-item-link") : el.classList.contains("trash-button") ? el.querySelector(".trash-image") : null;
                return { el, scaleEl, base: rect.width, center: rect.left + rect.width / 2, cur: 1, target: 1 };
            });
    }
    function reset() {
        for (const entry of entries) {
            entry.el.style.width = entry.el.style.flexBasis = "";
            if (entry.scaleEl) entry.scaleEl.style.transform = "";
        }
        entries = [];
        dock.classList.remove("dm-on");
    }
    function enabled() {
        if (!motionOk() || dock.classList.contains("is-editing")) return false;
        if (dock.scrollWidth > dock.clientWidth + 1) return false;      // 横にスクロールするほど多いときは拡大しない
        return !document.querySelector(".favorite-item.is-dragging");
    }
    function tick() {
        frame = 0;
        let moving = false;
        for (const entry of entries) {
            const goal = inside ? entry.target : 1;
            entry.cur += (goal - entry.cur) * EASE;
            if (Math.abs(goal - entry.cur) < 0.003) entry.cur = goal; else moving = true;
            const width = entry.base * entry.cur;
            if (entry.scaleEl) {
                entry.el.style.width = entry.el.style.flexBasis = `${width}px`;
                entry.scaleEl.style.transform = `scale(${entry.cur})`;
            } else if (entry.el.classList.contains("dock-divider")) {
                continue;
            }
        }
        if (moving) frame = requestAnimationFrame(tick);
        else if (!inside) reset();
    }
    function aim(clientX) {
        pointerX = clientX;
        for (const entry of entries) {
            const distance = Math.abs(pointerX - entry.center);
            entry.target = entry.scaleEl ? 1 + (MAX - 1) * Math.exp(-((distance / SIGMA) ** 2)) : 1;
        }
        if (!frame) frame = requestAnimationFrame(tick);
    }
    dock.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "mouse" || !enabled()) return;
        cancelAnimationFrame(frame); frame = 0;
        collect();
        dock.classList.add("dm-on");
        inside = true;
        aim(event.clientX);
    });
    dock.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        if (!inside) { if (!enabled()) return; cancelAnimationFrame(frame); frame = 0; collect(); dock.classList.add("dm-on"); inside = true; }
        aim(event.clientX);
    });
    dock.addEventListener("pointerleave", () => {
        inside = false;
        if (entries.length && !frame) frame = requestAnimationFrame(tick);
    });
    dock.addEventListener("pointerdown", () => { inside = false; if (!frame) frame = requestAnimationFrame(tick); });
})();


/* ================= お気に入り欄：カーソルを合わせると、アイコンの上に名前（ガラスのラベル） ================= */
(() => {
    const tip = document.createElement("div");
    tip.className = "dock-tip";
    tip.setAttribute("role", "tooltip");
    tip.hidden = true;
    const label = document.createElement("span");
    tip.append(label);
    document.body.append(tip);
    let target = null;
    let frame = 0;
    let hideTimer = 0;

    function nameOf(item) {
        if (item.classList.contains("trash-button")) return document.documentElement.lang === "en" ? "Trash" : "ゴミ箱";
        const link = item.querySelector(".favorite-item-link");
        if (!link) return "";
        if (link.title) { link.dataset.name = link.title; link.removeAttribute("title"); }   // ふつうの吹き出しと二重にならないように
        return link.dataset.name || link.getAttribute("aria-label") || "";
    }
    function place() {
        frame = 0;
        if (!target || !target.isConnected) return hide();
        const anchor = target.classList.contains("trash-button") ? target.querySelector(".trash-image") || target : target.querySelector(".favorite-item-link") || target;
        const rect = anchor.getBoundingClientRect();     // 拡大中の大きさ・位置に追従する
        const half = tip.offsetWidth / 2;
        const x = Math.max(8 + half, Math.min(window.innerWidth - 8 - half, rect.left + rect.width / 2));
        tip.style.left = `${x}px`;
        tip.style.top = `${Math.max(8, rect.top - 8)}px`;
        frame = requestAnimationFrame(place);
    }
    function show(item) {
        const name = nameOf(item);
        if (!name || dock.classList.contains("is-editing")) return hide();
        clearTimeout(hideTimer);
        const changed = target !== item;
        target = item;
        label.textContent = name;
        if (tip.hidden) { tip.hidden = false; tip.classList.remove("is-on"); void tip.offsetWidth; }
        tip.classList.add("is-on");
        if (changed && !frame) frame = requestAnimationFrame(place);
        if (!frame) frame = requestAnimationFrame(place);
    }
    function hide() {
        target = null;
        cancelAnimationFrame(frame); frame = 0;
        tip.classList.remove("is-on");
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => { if (!target) tip.hidden = true; }, 180);
    }
    dock.addEventListener("pointerover", (event) => {
        const item = event.target.closest?.(".favorite-item, .trash-button");
        if (item && dock.contains(item)) show(item); else hide();
    });
    dock.addEventListener("pointerleave", hide);
    dock.addEventListener("pointerdown", hide);
})();

/* =====================================================================
   ノッチ内パネル：設定・音量ミキサー・スタイル・スリープタイマー・再生速度
   ===================================================================== */
var notchPanelKind = "";
const notchPanel = $("#notchPanel");
const NP = {
    settings: { button: "#notchSettingsButton", title: "ノッチの設定" },
    mixer: { button: "#notchMusicButton", title: "音量ミキサー" },
    style: { button: "#notchStyleButton", title: "ノッチのスタイル" },
    sleep: { button: "#notchSleepButton", title: "スリープタイマー" },
    speed: { button: "#notchSpeedButton", title: "再生速度" }
};
for (const [kind, info] of Object.entries(NP)) {
    $(info.button).addEventListener("click", () => (notchPanelKind === kind ? closeNotchPanel() : openNotchPanel(kind)));
}
$("#npBack").addEventListener("click", () => closeNotchPanel());
document.addEventListener("keydown", (event) => { if (event.key === "Escape" && notchPanelKind) closeNotchPanel(); });

function openNotchPanel(kind) {
    if (!NP[kind]) return;
    if (musicNotch.classList.contains("is-collapsed")) setNotchExpanded(true);
    // スタイルの欄を、パネルの中へ移す
    const host = notchPanel.querySelector('[data-panel="style"]');
    if (kind === "style") { host.appendChild(stylePop); stylePop.hidden = false; stylePop.classList.add("is-open", "in-panel"); syncStylePop(); }
    else if (stylePop.parentElement === host) { stylePop.hidden = true; stylePop.classList.remove("in-panel"); }
    notchPanelKind = kind;
    $("#npTitle").textContent = tr(NP[kind].title);
    notchPanel.querySelectorAll(".np-sec").forEach((section) => { section.hidden = section.dataset.panel !== kind; });
    notchPanel.hidden = false;
    musicNotch.classList.add("has-panel");
    for (const [name, info] of Object.entries(NP)) $(info.button).classList.toggle("is-open", name === kind);
    $("#npBody").scrollTop = 0;
    if (kind === "settings") syncSettingsPanel();
    if (kind === "mixer") startMixer();
    if (kind === "sleep") renderSleepExtras();
    if (kind === "speed") renderSpeedPanel();
    if (kind !== "mixer") stopMixer();
    layoutNotchButtons();
}
function closeNotchPanel() {
    if (!notchPanelKind) return;
    notchPanelKind = "";
    stopMixer();
    notchPanel.hidden = true;
    stylePop.hidden = true;
    musicNotch.classList.remove("has-panel");
    for (const info of Object.values(NP)) $(info.button).classList.remove("is-open");
    layoutNotchButtons();
    if (!musicNotch.matches(":hover") && !notchGroupList.some((group) => group.matches(":hover"))) scheduleNotchClose();
}
// ノッチが閉じたら、パネルも閉じる
new MutationObserver(() => { if (musicNotch.classList.contains("is-collapsed") && notchPanelKind) closeNotchPanel(); }).observe(musicNotch, { attributes: true, attributeFilter: ["class"] });

/* ---- 設定 ---- */
function syncSettingsPanel() {
    $("#npLyrics").checked = !lyricsHidden;
    $("#npPin").checked = notchPinned;
    $("#npBounce").checked = Boolean(notchCfg.bounce);
    const units = { size: "%", opacity: "%", blur: "px", delay: "ms", speed: "ms", dim: "%", fadeAmt: "%" };
    notchPanel.querySelectorAll("input[data-cfg]").forEach((input) => {
        const key = input.dataset.cfg;
        input.value = notchCfg[key];
        input.nextElementSibling.textContent = `${notchCfg[key]}${units[key]}`;
    });
    $("#npColor").value = /^#[0-9a-f]{6}$/i.test(notchCfg.color) ? notchCfg.color : "#000000";
}
notchPanel.querySelectorAll("input[data-cfg]").forEach((input) => input.addEventListener("input", () => {
    notchCfg[input.dataset.cfg] = Number(input.value);
    applyNotchCfg(true);
    syncSettingsPanel();
}));
$("#npColor").addEventListener("input", (event) => { notchCfg.color = event.target.value; applyNotchCfg(true); });
$("#npBounce").addEventListener("change", (event) => { notchCfg.bounce = event.target.checked; applyNotchCfg(true); });
$("#npLyrics").addEventListener("change", () => $("#notchLyricsButton").click());
$("#npPin").addEventListener("change", (event) => setNotchPinned(event.target.checked));
$("#npOpenAll").addEventListener("click", () => { closeNotchPanel(); $("#spotifySettingsButton").click(); });
$("#npReset").addEventListener("click", () => { $("#notchResetButton").click(); setTimeout(syncSettingsPanel, 150); });

/* アイコンは Boxicons（boxicons.com、MIT）のSVGを埋め込み */
const BOXICONS = {"home": "<path d=\"M3 13h1v7c0 1.103.897 2 2 2h12c1.103 0 2-.897 2-2v-7h1a1 1 0 0 0 .707-1.707l-9-9a.999.999 0 0 0-1.414 0l-9 9A1 1 0 0 0 3 13zm7 7v-5h4v5h-4zm2-15.586 6 6V15l.001 5H16v-5c0-1.103-.897-2-2-2h-4c-1.103 0-2 .897-2 2v5H6v-9.586l6-6z\"/>", "music": "<path d=\"m19.684 5.821-9-3.272A1.998 1.998 0 0 0 8 4.428v6.129A3.953 3.953 0 0 0 6 10c-2.206 0-4 1.794-4 4s1.794 4 4 4 4-1.794 4-4V4.428L19 7.7v6.856A3.962 3.962 0 0 0 17 14c-2.206 0-4 1.794-4 4s1.794 4 4 4 4-1.794 4-4V7.7c0-.838-.529-1.594-1.316-1.879zM6 16c-1.103 0-2-.897-2-2s.897-2 2-2 2 .897 2 2-.897 2-2 2zm11 4c-1.103 0-2-.897-2-2s.897-2 2-2 2 .897 2 2-.897 2-2 2z\"/>", "undo": "<path d=\"M9 10h6c1.654 0 3 1.346 3 3s-1.346 3-3 3h-3v2h3c2.757 0 5-2.243 5-5s-2.243-5-5-5H9V5L4 9l5 4v-3z\"/>", "volume-full": "<path d=\"M16 21c3.527-1.547 5.999-4.909 5.999-9S19.527 4.547 16 3v2c2.387 1.386 3.999 4.047 3.999 7S18.387 17.614 16 19v2z\"/><path d=\"M16 7v10c1.225-1.1 2-3.229 2-5s-.775-3.9-2-5zM4 17h2.697l5.748 3.832a1.004 1.004 0 0 0 1.027.05A1 1 0 0 0 14 20V4a1 1 0 0 0-1.554-.832L6.697 7H4c-1.103 0-2 .897-2 2v6c0 1.103.897 2 2 2zm0-8h3c.033 0 .061-.016.093-.019a1.027 1.027 0 0 0 .38-.116c.026-.015.057-.017.082-.033L12 5.868v12.264l-4.445-2.964c-.025-.017-.056-.02-.082-.033a.986.986 0 0 0-.382-.116C7.059 15.016 7.032 15 7 15H4V9z\"/>", "volume-mute": "<path d=\"m21.707 20.293-2.023-2.023A9.566 9.566 0 0 0 21.999 12c0-4.091-2.472-7.453-5.999-9v2c2.387 1.386 3.999 4.047 3.999 7a8.113 8.113 0 0 1-1.672 4.913l-1.285-1.285C17.644 14.536 18 13.19 18 12c0-1.771-.775-3.9-2-5v7.586l-2-2V4a1 1 0 0 0-1.554-.832L7.727 6.313l-4.02-4.02-1.414 1.414 18 18 1.414-1.414zM12 5.868v4.718L9.169 7.755 12 5.868zM4 17h2.697l5.748 3.832a1.004 1.004 0 0 0 1.027.05A1 1 0 0 0 14 20v-1.879l-2-2v2.011l-4.445-2.964c-.025-.017-.056-.02-.082-.033a.986.986 0 0 0-.382-.116C7.059 15.016 7.032 15 7 15H4V9h.879L3.102 7.223A1.995 1.995 0 0 0 2 9v6c0 1.103.897 2 2 2z\"/>", "timer": "<path d=\"m20.145 8.27 1.563-1.563-1.414-1.414L18.586 7c-1.05-.63-2.274-1-3.586-1-3.859 0-7 3.14-7 7s3.141 7 7 7 7-3.14 7-7a6.966 6.966 0 0 0-1.855-4.73zM15 18c-2.757 0-5-2.243-5-5s2.243-5 5-5 5 2.243 5 5-2.243 5-5 5z\"/><path d=\"M14 10h2v4h-2zm-1-7h4v2h-4zM3 8h4v2H3zm0 8h4v2H3zm-1-4h3.99v2H2z\"/>", "x": "<path d=\"m16.192 6.344-4.243 4.242-4.242-4.242-1.414 1.414L10.535 12l-4.242 4.242 1.414 1.414 4.242-4.242 4.243 4.242 1.414-1.414L13.364 12l4.242-4.242z\"/>"};
function bxIcon(name, className = "np-bx") {
    const span = document.createElement("span");
    span.className = className;
    span.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${BOXICONS[name]}</svg>`;
    return span;
}

/* ---- 音量ミキサー：Homeの背景動画 ＋ 音が出ているタブ ---- */
let mixerTimer = 0;
const mixerState = new Map();   // tabId → { volume, muted }
function makeVSlider(value, onInput) {
    const el = document.createElement("div");
    el.className = "np-vs";
    el.setAttribute("role", "slider");
    el.tabIndex = 0;
    el.setAttribute("aria-valuemin", "0");
    el.setAttribute("aria-valuemax", "100");
    el.innerHTML = "<i></i>";
    const set = (v, fire) => {
        v = Math.max(0, Math.min(100, Math.round(v)));
        el.dataset.value = String(v);
        el.firstChild.style.height = `${v}%`;
        el.setAttribute("aria-valuenow", String(v));
        if (fire) onInput(v);
    };
    const fromEvent = (event) => {
        const rect = el.getBoundingClientRect();
        set((1 - (event.clientY - rect.top) / rect.height) * 100, true);
    };
    el.addEventListener("pointerdown", (event) => { event.preventDefault(); el.setPointerCapture(event.pointerId); el.dataset.drag = "1"; fromEvent(event); });
    el.addEventListener("pointermove", (event) => { if (el.dataset.drag) fromEvent(event); });
    const end = () => { delete el.dataset.drag; };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("keydown", (event) => {
        const step = event.key === "ArrowUp" || event.key === "ArrowRight" ? 5 : event.key === "ArrowDown" || event.key === "ArrowLeft" ? -5 : 0;
        if (step) { event.preventDefault(); set(Number(el.dataset.value) + step, true); }
    });
    set(value, false);
    el.setValue = (v) => { if (!el.dataset.drag) set(v, false); };
    return el;
}
function mixerStrip({ key, icon, label, volume, muted, onVolume, onMute, onReset }) {
    const strip = document.createElement("div");
    strip.className = "np-strip";
    strip.dataset.key = key;
    const head = document.createElement("div");
    head.className = "np-strip-head";
    head.title = label;
    head.append(icon);
    const name = document.createElement("span");
    name.className = "np-strip-name";
    name.textContent = label;
    head.append(name);
    const pct = document.createElement("span");
    pct.className = "np-pct";
    const slider = makeVSlider(volume, (v) => { pct.textContent = `${v}%`; onVolume(v); });
    pct.textContent = `${Math.round(volume)}%`;
    const foot = document.createElement("div");
    foot.className = "np-strip-foot";
    const reset = document.createElement("button");
    reset.type = "button"; reset.className = "np-mini"; reset.title = "100%に戻す"; reset.append(bxIcon("undo"));
    reset.addEventListener("click", () => { slider.setValue(100); pct.textContent = "100%"; onReset(); });
    const mute = document.createElement("button");
    mute.type = "button"; mute.className = "np-mini"; mute.title = "ミュート";
    const paintMute = (on) => { mute.replaceChildren(bxIcon(on ? "volume-mute" : "volume-full")); };
    paintMute(muted);
    mute.setAttribute("aria-pressed", String(muted));
    mute.addEventListener("click", () => { const next = mute.getAttribute("aria-pressed") !== "true"; mute.setAttribute("aria-pressed", String(next)); paintMute(next); onMute(next); });
    foot.append(reset, mute);
    strip.append(head, slider, pct, foot);
    strip.slider = slider; strip.pct = pct; strip.mute = mute;
    return strip;
}
function textIcon(name) { return bxIcon(name, "np-ico"); }
function faviconIcon(url, fallback) {
    if (!url) return textIcon(fallback);
    const img = document.createElement("img");
    img.className = "np-ico"; img.alt = ""; img.src = url;
    img.addEventListener("error", () => img.replaceWith(textIcon(fallback)));
    return img;
}
/* 指定したタブだけに音量の操作を送る（再生中のタブ全体ではなく、1つずつ） */
async function tabMediaCommand(tab, command, arg = 0) {
    const service = siteServiceOf(tab.url || "");
    let frames = [];
    try { frames = await probeControlFrames(tab.id, service); } catch { frames = []; }
    if (!frames.length) frames = [0];
    let lastError = "このタブでは操作できませんでした。";
    for (const frameId of frames.slice(0, 6)) {
        try {
            const [entry] = await chrome.scripting.executeScript({ target: { tabId: tab.id, frameIds: [frameId] }, args: [service, command, arg], func: frameMediaCommand });
            if (entry?.result?.ok) return entry.result;
            lastError = entry?.result?.error || lastError;
        } catch (error) { lastError = error?.message || lastError; }
    }
    throw new Error(lastError);
}
async function setTabVolume(tab, volume01) {
    try { await tabMediaCommand(tab, "volume", volume01); return; } catch { /* 下の方法へ */ }
    await chrome.scripting.executeScript({
        target: { tabId: tab.id, allFrames: true },
        args: [volume01],
        func: (value) => { document.querySelectorAll("video, audio").forEach((element) => { element.volume = value; if (value > 0) element.muted = false; }); }
    });
}
async function readTabVolume(tab) {
    try { const result = await tabMediaCommand(tab, "getVolume"); if (typeof result.volume === "number") return result.volume; } catch { /* 下の方法へ */ }
    try {
        const results = await chrome.scripting.executeScript({
            target: { tabId: tab.id, allFrames: true },
            func: () => { const list = [...document.querySelectorAll("video, audio")]; const el = list.find((e) => !e.paused) || list[0]; return el ? el.volume : null; }
        });
        const found = results.map((entry) => entry.result).find((value) => typeof value === "number");
        return found === undefined ? 1 : found;
    } catch { return 1; }
}
async function renderMixer() {
    const wrap = $("#npMixer");
    if (notchPanelKind !== "mixer" || wrap.querySelector(".np-vs[data-drag]")) return;
    let tabs = [];
    const note = [];
    try {
        if (globalThis.chrome?.tabs?.query) {
            const audible = await chrome.tabs.query({ audible: true });
            tabs = audible.filter((tab) => tab.id !== undefined);
            if (activeMediaTab?.id && !tabs.some((tab) => tab.id === activeMediaTab.id)) {
                const extra = await chrome.tabs.get(activeMediaTab.id).catch(() => null);
                if (extra) tabs.push(extra);
            }
            tabs = tabs.slice(0, 6);
        }
    } catch { /* タブを読めないとき */ }
    if (!tabs.length) note.push("音が出ているタブはありません。再生すると、ここに並びます。");
    if (!globalThis.chrome?.scripting) note.push("タブの音量を変えるには、読み取りの許可が必要です。");
    $("#npMixerNote").textContent = tr(note.join(" "));
    const wanted = new Set(["home", ...tabs.map((tab) => `tab${tab.id}`)]);
    wrap.querySelectorAll(".np-strip").forEach((strip) => { if (!wanted.has(strip.dataset.key)) strip.remove(); });
    if (!wrap.querySelector('[data-key="home"]')) {
        const strip = mixerStrip({
            key: "home", icon: textIcon("home"), label: "Home",
            volume: appearanceExtra.volume, muted: !backgroundSoundEnabled,
            onVolume: (v) => { const input = $("#bgVolumeInput"); input.value = String(v); input.dispatchEvent(new Event("input", { bubbles: true })); },
            onMute: (m) => { setBackgroundSound(!m); if (!m) backgroundVideo.play().catch(() => {}); },
            onReset: () => { const input = $("#bgVolumeInput"); input.value = "100"; input.dispatchEvent(new Event("input", { bubbles: true })); }
        });
        wrap.prepend(strip);
    } else {
        const strip = wrap.querySelector('[data-key="home"]');
        strip.slider.setValue(appearanceExtra.volume); strip.pct.textContent = `${Math.round(appearanceExtra.volume)}%`;
    }
    for (const tab of tabs) {
        const key = `tab${tab.id}`;
        const existing = wrap.querySelector(`[data-key="${key}"]`);
        if (existing) {
            // サイト側で音量を変えたときも追いかける（ドラッグ中は触らない）
            if (!existing.slider.dataset.drag) readTabVolume(tab).then((v) => { if (!existing.slider.dataset.drag) { existing.slider.setValue(Math.round(v * 100)); existing.pct.textContent = `${Math.round(v * 100)}%`; } });
            continue;
        }
        const volume = Math.round((await readTabVolume(tab)) * 100);
        let host = "";
        try { host = new URL(tab.url || "").hostname.replace(/^www\./, ""); } catch { /* URLなし */ }
        const label = (tab.title || host || "タブ").slice(0, 28);
        let timer = 0;
        const strip = mixerStrip({
            key, icon: faviconIcon(tab.favIconUrl, "music"), label, volume, muted: Boolean(tab.mutedInfo?.muted),
            onVolume: (v) => { clearTimeout(timer); timer = setTimeout(() => setTabVolume(tab, v / 100).catch(() => { $("#npMixerNote").textContent = tr("このタブの音量は変えられません（読み取りの許可が必要です）。"); }), 60); },
            onMute: (m) => chrome.tabs.update(tab.id, { muted: m }).catch(() => {}),
            onReset: () => setTabVolume(tab, 1).catch(() => {})
        });
        wrap.append(strip);
    }
}
function startMixer() { stopMixer(); renderMixer(); mixerTimer = setInterval(renderMixer, 2500); }
function stopMixer() { clearInterval(mixerTimer); mixerTimer = 0; }
$("#npGoTab").addEventListener("click", () => goToMediaTab());

/* ---- スリープタイマー ---- */
function setSleepMinutes(minutes) {
    clearInterval(sleepTimerId);
    sleepEndsAt = minutes > 0 ? Date.now() + minutes * 60000 : 0;
    if (sleepEndsAt) sleepTimerId = setInterval(sleepTimerTick, 1000);
    renderSleepButton();
}
function formatCountdown(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60), s = total % 60;
    return h ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`;
}
/* タブのタイトル「LOVE HOME」の右に、タイマーの残り時間を出す（ほかのサイトを開いていてもタブで見える） */
var pageBaseTitle = typeof pageBaseTitle === "string" ? pageBaseTitle : (document.title || "LOVE HOME");
function updatePageTitle() {
    const left = sleepEndsAt ? sleepEndsAt - Date.now() : 0;
    document.title = sleepEndsAt ? `${pageBaseTitle} · ${formatCountdown(left)}` : pageBaseTitle;
}
/* 別のタブを見ている間は、ブラウザがタイマーを遅くする。専用のWorkerで1秒ごとに起こして、残り時間とタイマー終了を正確に保つ */
var sleepWorker = null;
function syncSleepWorker() {
    if (sleepEndsAt && !sleepWorker && globalThis.Worker) {
        try {
            sleepWorker = new Worker("tick-worker.js");
            sleepWorker.onmessage = () => sleepTimerTick();
        } catch { sleepWorker = null; }
    } else if (!sleepEndsAt && sleepWorker) {
        sleepWorker.terminate();
        sleepWorker = null;
    }
}
function renderSleepExtras() {
    updatePageTitle();
    syncSleepWorker();
    const left = sleepEndsAt ? sleepEndsAt - Date.now() : 0;
    const chip = $("#sleepChip");
    chip.hidden = !sleepEndsAt;
    if (sleepEndsAt) $("#sleepChipTime").textContent = formatCountdown(left);
    $("#npSleepBig").textContent = sleepEndsAt ? formatCountdown(left) : tr("未設定");
    $("#npSleepCancel").disabled = !sleepEndsAt;
    const picked = Number($("#npSleepRange").value);
    $("#npSleepChips").querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(Number(button.dataset.min) === picked)));
}
$("#npSleepChips").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-min]");
    if (!button) return;
    $("#npSleepRange").value = button.dataset.min;
    $("#npSleepOut").textContent = `${button.dataset.min}分`;
    setSleepMinutes(Number(button.dataset.min));
});
$("#npSleepRange").addEventListener("input", (event) => { $("#npSleepOut").textContent = `${event.target.value}分`; renderSleepExtras(); });
$("#npSleepStart").addEventListener("click", () => setSleepMinutes(Number($("#npSleepRange").value)));
$("#npSleepCancel").addEventListener("click", () => setSleepMinutes(0));
$("#sleepChipCancel").addEventListener("click", () => setSleepMinutes(0));

/* ---- 再生速度 ---- */
let speedTimer = 0;
function renderSpeedPanel() {
    const rate = Number(playbackRateNow) || 1;
    const label = `${Math.round(rate * 100) / 100}×`;
    $("#npSpeedBig").textContent = label;
    $("#npSpeedOut").textContent = label;
    if (document.activeElement !== $("#npSpeedRange")) $("#npSpeedRange").value = String(rate);
    $("#npSpeedChips").querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(Math.abs(Number(button.dataset.rate) - rate) < 0.001)));
}
async function applyPlaybackRate(rate) {
    rate = Math.round(Math.max(0.25, Math.min(3, rate)) * 100) / 100;
    playbackRateNow = rate;
    renderSpeedButton();
    renderSpeedPanel();
    clearTimeout(speedTimer);
    speedTimer = setTimeout(async () => {
        try {
            const result = await runMediaCommand("rate", rate);
            playbackRateNow = result.rate;
            if (siteMusicTrack) siteMusicTrack = { ...siteMusicTrack, currentTime: playbackNow(), sampledAt: Date.now(), rate: result.rate };
            $("#npSpeedNote").textContent = "";
        } catch (error) {
            $("#npSpeedNote").textContent = error.message;
        }
        renderSpeedButton();
        renderSpeedPanel();
    }, 90);
}
$("#npSpeedRange").addEventListener("input", (event) => applyPlaybackRate(Number(event.target.value)));
$("#npSpeedChips").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-rate]");
    if (button) applyPlaybackRate(Number(button.dataset.rate));
});
renderSleepExtras();

/* =====================================================================
   歌詞の強化
   1) YouTube Music の内部API（ytmusicapi と同じ呼び出し）から、時間つき歌詞を取得
   2) LRCLIB と並べて取得し、時間つきの歌詞が見つかった方を使う
   3) いま流れている行を、再生位置に合わせて文字ごとに光らせる（細かい設定つき）
   ===================================================================== */
const LYRIC_STYLE_KEY = "myChromeHome.lyricStyle";
const DEFAULT_LYRIC_STYLE = { offset: 0, glow: 60, fill: true, scale: 105 };
let lyricStyle = { ...DEFAULT_LYRIC_STYLE };
try { lyricStyle = { ...DEFAULT_LYRIC_STYLE, ...JSON.parse(localStorage.getItem(LYRIC_STYLE_KEY) || "{}") }; } catch { /* 保存できなくても初期値 */ }
function applyLyricStyle(persist = false) {
    lyricStyle.offset = Math.max(-2000, Math.min(2000, Number(lyricStyle.offset) || 0));
    lyricStyle.glow = Math.max(0, Math.min(100, Number(lyricStyle.glow) || 0));
    lyricStyle.scale = Math.max(90, Math.min(130, Number(lyricStyle.scale) || 105));
    lyricStyle.fill = lyricStyle.fill !== false;
    musicNotch.style.setProperty("--ly-glow", String(lyricStyle.glow / 100));
    musicNotch.style.setProperty("--ly-scale", String(lyricStyle.scale / 100));
    musicNotch.classList.toggle("ly-nofill", !lyricStyle.fill);
    if (persist) { try { localStorage.setItem(LYRIC_STYLE_KEY, JSON.stringify(lyricStyle)); } catch { /* 無視 */ } }
}
applyLyricStyle();

/* ---- YouTube Music（ytmusicapi と同じ InnerTube 呼び出し） ---- */
const YTM_BASE = "https://music.youtube.com/youtubei/v1";
const YTM_WEB = { clientName: "WEB_REMIX", clientVersion: "1.20251001.01.00", hl: "en", gl: "US" };
const YTM_ANDROID = { clientName: "ANDROID_MUSIC", clientVersion: "7.21.50", hl: "en", gl: "US" };
async function ytmPost(path, body, client = YTM_WEB) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
        const response = await fetch(`${YTM_BASE}/${path}?prettyPrint=false`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ context: { client }, ...body }),
            signal: controller.signal,
            credentials: "omit"
        });
        return response.ok ? await response.json() : null;
    } catch { return null; } finally { clearTimeout(timer); }
}
function ytmFind(node, key, found = []) {
    if (!node || typeof node !== "object") return found;
    if (Array.isArray(node)) { for (const item of node) ytmFind(item, key, found); return found; }
    for (const [name, value] of Object.entries(node)) {
        if (name === key) found.push(value); else ytmFind(value, key, found);
    }
    return found;
}
const ytmRunsText = (column) => (column?.musicResponsiveListItemFlexColumnRenderer?.text?.runs || []).map((run) => run.text).join("");
/* 再生中のタブのURLから、動画IDを取る */
async function currentVideoId() {
    try {
        const tab = activeMediaTab?.id && globalThis.chrome?.tabs?.get ? await chrome.tabs.get(activeMediaTab.id).catch(() => null) : null;
        const url = new URL(tab?.url || "");
        if (/(^|\.)youtube\.com$/.test(url.hostname)) return url.searchParams.get("v") || "";
    } catch { /* URLなし */ }
    return "";
}
/* 曲名・アーティストで検索して、合っている曲の動画IDを選ぶ（別の曲を選ばないよう、曲名とアーティストか長さで確かめる） */
async function ytmSearchVideoId(info) {
    const titles = lyricsTitleVariants(info.title).map(lyricsNorm).filter((value) => value.length >= 2);
    const artists = lyricsArtistVariants(info.artist).map(lyricsNorm).filter(Boolean);
    const data = await ytmPost("search", { query: `${info.title} ${info.artist}`.trim() });
    if (!data) return "";
    for (const item of ytmFind(data, "musicResponsiveListItemRenderer")) {
        const videoId = item.playlistItemData?.videoId || ytmFind(item.overlay, "videoId")[0] || "";
        if (!videoId) continue;
        const columns = item.flexColumns || [];
        const title = lyricsNorm(ytmRunsText(columns[0]));
        const sub = lyricsNorm(ytmRunsText(columns[1]));
        const subRaw = ytmRunsText(columns[1]);
        const time = subRaw.match(/(\d+):(\d{2})\s*$/);
        const seconds = time ? Number(time[1]) * 60 + Number(time[2]) : 0;
        const titleOk = titles.some((want) => title === want || title.includes(want) || want.includes(title));
        const artistOk = !artists.length || artists.some((want) => sub.includes(want));
        const durationOk = info.duration && seconds ? Math.abs(seconds - info.duration) <= 6 : false;
        if (titleOk && (artistOk || durationOk)) return videoId;
    }
    return "";
}
/* music.youtube.com のタブの中で実行する（そのサイト自身からの通信になるので、Origin・Cookie・設定がそのまま使え、いちばん確実） */
async function ytmPipelineInPage(args) {
    const post = async (path, body, client) => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 9000);
        try {
            const response = await fetch(`/youtubei/v1/${path}?prettyPrint=false`, {
                method: "POST", headers: { "Content-Type": "application/json" }, credentials: "include", signal: controller.signal,
                body: JSON.stringify({ context: { client }, ...body })
            });
            return response.ok ? await response.json() : null;
        } catch { return null; } finally { clearTimeout(timer); }
    };
    const find = (node, key, found = []) => {
        if (!node || typeof node !== "object") return found;
        if (Array.isArray(node)) { for (const item of node) find(item, key, found); return found; }
        for (const [name, value] of Object.entries(node)) { if (name === key) found.push(value); else find(value, key, found); }
        return found;
    };
    const norm = (value) => String(value || "").normalize("NFKC").toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, "");
    const runsText = (column) => (column?.musicResponsiveListItemFlexColumnRenderer?.text?.runs || []).map((run) => run.text).join("");
    const WEB = { clientName: "WEB_REMIX", clientVersion: "1.20251001.01.00", hl: "en", gl: "US" };
    const ANDROID = { clientName: "ANDROID_MUSIC", clientVersion: "7.21.50", hl: "en", gl: "US" };
    let videoId = args.videoId || "";
    if (!videoId) {
        const data = await post("search", { query: args.query }, WEB);
        for (const item of find(data, "musicResponsiveListItemRenderer")) {
            const id = item.playlistItemData?.videoId || find(item.overlay, "videoId")[0] || "";
            if (!id) continue;
            const columns = item.flexColumns || [];
            const title = norm(runsText(columns[0]));
            const subRaw = runsText(columns[1]);
            const sub = norm(subRaw);
            const time = subRaw.match(/(\d+):(\d{2})\s*$/);
            const seconds = time ? Number(time[1]) * 60 + Number(time[2]) : 0;
            const titleOk = args.titles.some((want) => title === want || title.includes(want) || want.includes(title));
            const artistOk = !args.artists.length || args.artists.some((want) => sub.includes(want));
            const durationOk = args.duration && seconds ? Math.abs(seconds - args.duration) <= 6 : false;
            if (titleOk && (artistOk || durationOk)) { videoId = id; break; }
        }
    }
    if (!videoId) return { error: "動画が見つかりません" };
    const next = await post("next", { videoId, isAudioOnly: true, tunerSettingValue: "AUTOMIX_SETTING_NORMAL" }, WEB);
    const tabs = find(next, "tabs")[0] || [];
    const lyricsTab = tabs[1]?.tabRenderer;
    const browseId = lyricsTab && !lyricsTab.unselectable ? lyricsTab.endpoint?.browseEndpoint?.browseId : "";
    if (!browseId) return { error: "この曲に歌詞がありません", videoId };
    const timed = await post("browse", { browseId }, ANDROID);
    const cues = find(timed, "timedLyricsData")[0];
    if (Array.isArray(cues) && cues.length) {
        return { videoId, timed: cues.map((cue) => ({ t: Number(cue.cueRange?.startTimeMilliseconds) / 1000, end: Number(cue.cueRange?.endTimeMilliseconds) / 1000, text: String(cue.lyricLine || "").trim() })) };
    }
    const plainData = await post("browse", { browseId }, WEB);
    const text = (find(plainData, "musicDescriptionShelfRenderer")[0]?.description?.runs || []).map((run) => run.text).join("");
    return { videoId, plain: text };
}
async function findYtMusicTab() {
    if (!globalThis.chrome?.tabs?.query || !globalThis.chrome?.scripting) return null;
    try {
        if (activeMediaTab?.id) {
            const tab = await chrome.tabs.get(activeMediaTab.id).catch(() => null);
            if (tab && /^https:\/\/music\.youtube\.com\//.test(tab.url || "")) return tab;
        }
        const tabs = await chrome.tabs.query({ url: "https://music.youtube.com/*" });
        return tabs.find((tab) => tab.audible) || tabs[0] || null;
    } catch { return null; }
}
function ytmResultToLyrics(result) {
    if (result?.timed?.length) {
        const synced = result.timed.filter((line) => Number.isFinite(line.t)).sort((x, y) => x.t - y.t);
        if (synced.length) return { synced, plain: [], estimated: false, source: "YouTube Music" };
    }
    const plain = String(result?.plain || "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    return plain.length ? { synced: [], plain, estimated: true, source: "YouTube Music" } : null;
}
async function fetchYtMusicLyrics(info) {
    // 1) YouTube Music のタブがあれば、その中から取得（いちばん確実）
    const ytmTab = await findYtMusicTab();
    if (ytmTab) {
        try {
            let videoId = "";
            try { if (activeMediaTab?.id === ytmTab.id) videoId = new URL(ytmTab.url).searchParams.get("v") || ""; } catch { /* URLなし */ }
            const [entry] = await chrome.scripting.executeScript({
                target: { tabId: ytmTab.id },
                args: [{
                    videoId,
                    query: `${info.title} ${info.artist}`.trim(),
                    titles: lyricsTitleVariants(info.title).map(lyricsNorm).filter((value) => value.length >= 2),
                    artists: lyricsArtistVariants(info.artist).map(lyricsNorm).filter(Boolean),
                    duration: info.duration
                }],
                func: ytmPipelineInPage
            });
            const data = ytmResultToLyrics(entry?.result);
            if (data) return data;
        } catch (error) { console.warn("YouTube Musicのタブから歌詞を取得できませんでした。", error); }
    }
    return fetchYtMusicLyricsDirect(info);
}
async function fetchYtMusicLyricsDirect(info) {
    let videoId = await currentVideoId();
    if (!videoId) videoId = await ytmSearchVideoId(info);
    if (!videoId) return null;
    const next = await ytmPost("next", { videoId, isAudioOnly: true, tunerSettingValue: "AUTOMIX_SETTING_NORMAL" });
    const tabs = ytmFind(next, "tabs")[0] || [];
    const lyricsTab = tabs[1]?.tabRenderer;
    const browseId = lyricsTab && !lyricsTab.unselectable ? lyricsTab.endpoint?.browseEndpoint?.browseId : "";
    if (!browseId) return null;
    // 時間つきの歌詞（ytmusicapi の get_lyrics(timestamps=True) と同じ：ANDROID_MUSIC クライアント）
    const timed = await ytmPost("browse", { browseId }, YTM_ANDROID);
    const cues = ytmFind(timed, "timedLyricsData")[0];
    if (Array.isArray(cues) && cues.length) {
        const synced = cues.map((cue) => ({
            t: Number(cue.cueRange?.startTimeMilliseconds) / 1000,
            end: Number(cue.cueRange?.endTimeMilliseconds) / 1000,
            text: String(cue.lyricLine || "").trim()
        })).filter((line) => Number.isFinite(line.t)).sort((x, y) => x.t - y.t);
        if (synced.length) return { synced, plain: [], estimated: false, source: "YouTube Music" };
    }
    // 時間なしの歌詞
    const plainData = await ytmPost("browse", { browseId });
    const text = (ytmFind(plainData, "musicDescriptionShelfRenderer")[0]?.description?.runs || []).map((run) => run.text).join("");
    const plain = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    return plain.length ? { synced: [], plain, estimated: true, source: "YouTube Music" } : null;
}

/* ---- 取得：YouTube Music と LRCLIB を並べて探し、時間つきを優先 ---- */
function lyricsRank(data) { return !data ? 0 : data.synced?.length ? 3 : data.plain?.length ? 1 : 0; }
function showLyricsData(data, info) {
    lyricsData = data;
    $("#lyricsContent").dataset.source = data.source || "";
    renderLyricsList(data);
    updateLyricLine(playbackNow());
}
async function loadLyrics() {
    const info = lyricsTrackInfo();
    if (!lyricsOn) return;
    if (!info) {
        lyricsKey = "";
        lyricsData = null;
        showLyricLine("", "曲が再生されると、ここに歌詞が出ます。");
        return;
    }
    if (info.key === lyricsKey && (lyricsData || lyricsLoading)) return;
    lyricsKey = info.key;
    lyricsData = null;
    lyricsLoading = true;
    lyricsLastIndex = -2;
    showLyricLine("", "歌詞を探しています…");
    const key = info.key;
    let best = null;
    const consider = (data, source) => {
        if (key !== lyricsKey || !data) return;
        data.source = data.source || source;
        // 時間つきの歌詞を優先（同じなら、先に見つかった方）
        if (lyricsRank(data) > lyricsRank(best) || (best && best.source !== "YouTube Music" && data.source === "YouTube Music" && lyricsRank(data) >= lyricsRank(best))) {
            best = data;
            showLyricsData(best, info);
        }
    };
    const onYtMusic = /(^|\.)music\.youtube\.com$/.test(String(siteMusicTrack?.host || ""));
    const ytmJob = fetchYtMusicLyrics(info).then((data) => { consider(data, "YouTube Music"); return data; }).catch(() => null);
    if (onYtMusic) {
        // YouTube Music で再生中なら、サイトに出ている歌詞と同じものを使う（別の版の歌詞・タイミングを出さないため）。取れないときだけ LRCLIB
        const data = await ytmJob;
        if (!data) { try { consider(await fetchLrclib(info), "LRCLIB"); } catch (error) { console.error("歌詞を取得できませんでした。", error); } }
    } else {
        await Promise.all([ytmJob, fetchLrclib(info).then((data) => consider(data, "LRCLIB")).catch((error) => console.error("歌詞を取得できませんでした。", error))]);
    }
    if (key !== lyricsKey) return;   // 曲が変わった
    if (!best) {
        try { consider(await readLyricsFromSite(), "サイト"); } catch (error) { console.error("サイトから歌詞を読み取れませんでした。", error); }
    }
    if (key !== lyricsKey) return;
    lyricsLoading = false;
    if (!best) showLyricLine("", `歌詞が見つかりませんでした（${[info.title, info.artist].filter(Boolean).join(" / ")}）`);
}

/* ---- いま流れている行：ずれの補正＋文字ごとに光らせる ---- */
function lyricLead() {
    return (siteMusicTrack?.precise === false ? 0.85 : 0.45) + lyricStyle.offset / 1000;
}
function lyricLineSpan(lines, index) {
    const line = lines[index];
    const next = lines[index + 1];
    const chars = String(line.text || "").length;
    const natural = Math.max(1.4, chars * 0.3);   // 歌い終わる目安の長さ
    const limit = Number.isFinite(line.end) && line.end > line.t ? line.end - line.t : natural;
    const gap = next ? next.t - line.t : natural;
    return Math.max(0.6, Math.min(limit, gap, 14));
}
function updateLyricLine(currentTime) {
    if (!lyricsOn) return;
    const info = lyricsTrackInfo();
    if ((info?.key || "") !== lyricsKey) {
        loadLyrics();
        return;
    }
    if (!lyricsData || !lyricsLines.length) return;
    let index = -1;
    const shifted = currentTime + lyricLead();
    if (lyricsData.synced.length) {
        const lines = lyricsData.synced;
        for (let i = 0; i < lines.length; i += 1) {
            if (lines[i].t <= shifted) index = i; else break;
        }
        // 流れている行を、再生位置に合わせて左から光らせる
        const row = lyricsLines[index];
        if (row && lyricStyle.fill) {
            const progress = Math.max(0, Math.min(1, (shifted - lines[index].t) / lyricLineSpan(lines, index)));
            row.style.setProperty("--p", `${(progress * 100).toFixed(1)}%`);
        }
    } else {
        const lines = lyricsData.plain;
        const duration = Number(siteMusicTrack?.duration) || 0;
        index = duration > 0 ? Math.min(lines.length - 1, Math.floor(currentTime / duration * lines.length)) : 0;
    }
    if (index === lyricsLastIndex) return;
    const previous = lyricsLines[lyricsLastIndex];
    if (previous) { previous.classList.remove("is-current"); previous.style.removeProperty("--p"); }
    lyricsLines[index]?.classList.add("is-current");
    if (lyricsData.synced.length && lyricsLines[index] && lyricStyle.fill) lyricsLines[index].style.setProperty("--p", "0%");
    lyricsLastIndex = index;
    if (lyricsFollow) scrollToLyric(index, false);
}

/* ---- 設定パネルに、歌詞の細かい設定を追加 ---- */
(() => {
    const fillInput = $("#npLyricFill");
    const sliders = notchPanel.querySelectorAll("input[data-ly]");
    const units = { offset: "ms", glow: "%", scale: "%" };
    window.syncLyricPanel = () => {
        fillInput.checked = lyricStyle.fill;
        sliders.forEach((input) => {
            const key = input.dataset.ly;
            input.value = lyricStyle[key];
            input.nextElementSibling.textContent = `${key === "offset" && lyricStyle[key] > 0 ? "+" : ""}${lyricStyle[key]}${units[key]}`;
        });
        const source = $("#lyricsContent").dataset.source;
        $("#npLyricSource").textContent = source ? `${tr("歌詞の取得元")}: ${source}` : "";
    };
    sliders.forEach((input) => input.addEventListener("input", () => { lyricStyle[input.dataset.ly] = Number(input.value); applyLyricStyle(true); window.syncLyricPanel(); }));
    fillInput.addEventListener("change", () => { lyricStyle.fill = fillInput.checked; applyLyricStyle(true); lyricsLines.forEach((row) => row.style.removeProperty("--p")); });
    $("#npLyricReset").addEventListener("click", () => { lyricStyle = { ...DEFAULT_LYRIC_STYLE }; applyLyricStyle(true); window.syncLyricPanel(); });
    const original = syncSettingsPanel;
    syncSettingsPanel = function () { original(); window.syncLyricPanel(); };
})();

/* =====================================================================
   ノッチのスタイル（ノッチ内パネル）：細かい設定
   ===================================================================== */
(() => {
    const units = { size: "%", radius: "px", blur: "px", dim: "%", edge: "%", shadow: "%", delay: "ms", speed: "ms", opacity: "%", fadeAmt: "%" };
    const rangeInputs = stylePop.querySelectorAll("input[data-nsp]");
    syncStylePop = function () {
        const size = Number(notchCfg.size) || 140;
        stylePop.querySelectorAll("#nspSize button").forEach((chip) => chip.setAttribute("aria-pressed", String(Math.abs(Number(chip.dataset.size) - size) < 10)));
        $("#nspOpacity").value = String(notchCfg.opacity);
        $("#nspOpacity").nextElementSibling.textContent = `${notchCfg.opacity}%`;
            $("#nspBounce").checked = Boolean(notchCfg.bounce);
        stylePop.querySelectorAll(".nsp-swatch[data-color]").forEach((swatch) => swatch.setAttribute("aria-pressed", String(swatch.dataset.color.toLowerCase() === String(notchCfg.color).toLowerCase())));
        $("#nspColorInput").value = /^#[0-9a-f]{6}$/i.test(notchCfg.color) ? notchCfg.color : "#000000";
        rangeInputs.forEach((input) => {
            const key = input.dataset.nsp;
            input.value = String(notchCfg[key]);
            input.nextElementSibling.textContent = `${notchCfg[key]}${units[key]}`;
        });
        const accent = /^#[0-9a-f]{6}$/i.test(notchCfg.accent) ? notchCfg.accent.toLowerCase() : "";
        $("#nspAccentAuto").setAttribute("aria-pressed", String(!accent));
        stylePop.querySelectorAll(".nsp-swatch[data-accent]").forEach((swatch) => swatch.setAttribute("aria-pressed", String(swatch.dataset.accent === accent)));
        if (accent) $("#nspAccentInput").value = accent;
        $("#nspMediaClear").hidden = !(notchCfg.mediaFile || notchCfg.mediaUrl);
        if (document.activeElement !== $("#nspMediaUrl")) $("#nspMediaUrl").value = notchCfg.mediaUrl || "";
    };
    rangeInputs.forEach((input) => input.addEventListener("input", () => setNotchStyle({ [input.dataset.nsp]: Number(input.value) })));
    $("#nspColorInput").addEventListener("input", (event) => setNotchStyle({ color: event.target.value }));
    $("#nspBounce").addEventListener("change", (event) => setNotchStyle({ bounce: event.target.checked }));
    $("#nspAccents").addEventListener("click", (event) => {
        const swatch = event.target.closest("[data-accent]");
        if (swatch) setNotchStyle({ accent: swatch.dataset.accent });
        else if (event.target.closest("#nspAccentAuto")) setNotchStyle({ accent: "" });
    });
    $("#nspAccentInput").addEventListener("input", (event) => setNotchStyle({ accent: event.target.value }));
    $("#nspMediaPick").addEventListener("click", () => $("#notchMediaButton").click());
    $("#nspMediaClear").addEventListener("click", () => { $("#notchMediaClear").click(); setTimeout(syncStylePop, 200); });
    $("#nspMediaUrlButton").addEventListener("click", () => {
        $("#notchMediaUrl").value = $("#nspMediaUrl").value;
        $("#notchMediaUrlButton").click();
        setTimeout(syncStylePop, 500);
    });
    $("#nspMediaUrl").addEventListener("keydown", (event) => { if (event.key === "Enter") $("#nspMediaUrlButton").click(); });
    $("#nspReset").addEventListener("click", () => { $("#notchResetButton").click(); setTimeout(syncStylePop, 300); });
})();


/* =====================================================================
   壁紙の音楽：mp3などの音声URLを入れると、ホームで流す（ループ）。音量は上の音量ボタンと共通
   ===================================================================== */
var bgAudio = new Audio();
bgAudio.loop = true;
bgAudio.preload = "auto";
bgAudio.volume = homeVolume / 100;
const BG_AUDIO_KEY = "myChromeHome.bgAudioUrl";
(() => {
    const input = $("#bgAudioUrl"), setButton = $("#bgAudioSet"), clearButton = $("#bgAudioClear"), status = $("#bgAudioStatus");
    let waitingGesture = false;
    const say = (text, error = false) => { status.textContent = text; status.classList.toggle("is-error", error); };
    const load = () => { try { return localStorage.getItem(BG_AUDIO_KEY) || ""; } catch { return ""; } };
    const tryPlay = () => bgAudio.play().then(() => { waitingGesture = false; say("流れています。音量は上の音量ボタンで変えられます。"); }, (error) => {
        if (error && error.name === "NotAllowedError") {   // 新しいタブは、操作するまで音を出せないことがある。最初のクリック・キーで始める
            if (!waitingGesture) {
                waitingGesture = true;
                const start = () => { document.removeEventListener("pointerdown", start, true); document.removeEventListener("keydown", start, true); tryPlay(); };
                document.addEventListener("pointerdown", start, true);
                document.addEventListener("keydown", start, true);
            }
            say("ブラウザーの制限のため、画面をクリックすると流れます。");
        } else say("再生できませんでした。URLが音声ファイル（https）か確認してください。", true);
    });
    const apply = (url) => {
        clearButton.hidden = !url;
        if (!url) { bgAudio.pause(); bgAudio.removeAttribute("src"); bgAudio.load(); return; }
        bgAudio.src = url;
        tryPlay();
    };
    setButton.addEventListener("click", () => {
        const url = input.value.trim();
        if (!/^https:\/\//i.test(url)) { say("https:// から始まる音声のURLを入れてください。", true); return; }
        try { localStorage.setItem(BG_AUDIO_KEY, url); } catch { /* 保存できなくても流す */ }
        apply(url);
    });
    input.addEventListener("keydown", (event) => { if (event.key === "Enter") setButton.click(); });
    clearButton.addEventListener("click", () => {
        try { localStorage.removeItem(BG_AUDIO_KEY); } catch { /* 無視 */ }
        input.value = "";
        apply("");
        say("止めました。");
    });
    bgAudio.addEventListener("error", () => { if (bgAudio.getAttribute("src")) say("読み込めませんでした。URLを確認してください。", true); });
    const saved = load();
    if (/^https:\/\//i.test(saved)) { input.value = saved; apply(saved); }
    window.addEventListener("storage", (event) => {   // ミニ画面から音楽のURLを変えたとき
        if (event.key !== BG_AUDIO_KEY) return;
        const url = load();
        input.value = url;
        apply(/^https:\/\//i.test(url) ? url : "");
    });
})();


/* 拡張機能のミニ画面（ツールバーのアイコン）で変えた設定を、ひらいているホームにも反映 */
window.addEventListener("storage", (event) => {
    if (event.key === HOME_VOLUME_KEY && event.newValue !== null && isFinite(Number(event.newValue))) setHomeVolume(Number(event.newValue), false);
    else if (event.key === UI_STYLE_KEY && event.newValue && UI_STYLES.includes(event.newValue) && event.newValue !== currentUiStyle) { applyUiStyle(event.newValue); applyNotchCfg(); }
});


/* ===== 右上のバー：アクティブなボタンの上にバーが液体のようにふくらみ、次のボタンへ流れる（音量は含めない） ===== */
(() => {
    const bar = document.querySelector(".topbar-actions");
    if (!bar) return;
    bar.classList.add("liquid-bar");
    const NS = "http://www.w3.org/2000/svg";
    const defs = document.createElementNS(NS, "svg");
    defs.setAttribute("width", "0"); defs.setAttribute("height", "0"); defs.setAttribute("aria-hidden", "true");
    defs.style.cssText = "position:absolute;pointer-events:none";
    defs.innerHTML = '<filter id="lbGoo" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter>';
    document.body.append(defs);
    const goo = document.createElement("i");
    goo.className = "liquid-goo";
    goo.setAttribute("aria-hidden", "true");
    const track = document.createElement("b");
    track.className = "liquid-track";
    const blob = document.createElement("b");
    blob.className = "liquid-blob";
    goo.append(track, blob);
    bar.prepend(goo);
    const LABELS = { notifButton: "通知", appearanceButton: "デザイン", editFavoritesButton: "編集", spotifySettingsButton: "設定" };
    for (const [id, text] of Object.entries(LABELS)) {
        const b = document.getElementById(id);
        if (!b || b.querySelector(".bar-label")) continue;
        const l = document.createElement("span");
        l.className = "bar-label";
        l.textContent = text;
        b.append(l);
    }
    const buttons = () => [...bar.querySelectorAll(":scope > .icon-button, :scope > .home-volume > .icon-button")];
    let active = null;
    function layout() {
        const list = buttons();
        if (!list.length) return;
        const box = bar.getBoundingClientRect();
        const vol = bar.querySelector(":scope > .home-volume");
        const first0 = list[0].getBoundingClientRect();
        const first = { left: vol ? vol.getBoundingClientRect().left : first0.left };
        const last = list[list.length - 1].getBoundingClientRect();
        goo.style.left = `${first.left - box.left - 8}px`;
        goo.style.width = `${last.right - first.left + 16}px`;
        goo.style.setProperty("--lb-gx", `${first.left - box.left - 8}px`);
        if (active) {
            const r = active.getBoundingClientRect();
            goo.style.setProperty("--lb-x", `${r.left - first.left + 8 - 7}px`);
            goo.style.setProperty("--lb-w", `${r.width + 14}px`);
        }
    }
    function activate(button) {
        if (active === button) return;
        active?.classList.remove("lb-active");
        active = button;
        if (button) button.classList.add("lb-active");
        goo.classList.toggle("on", !!button);
        layout();
    }
    layout();
    window.addEventListener("resize", layout);
    bar.addEventListener("pointerover", () => { const t0 = performance.now(); (function tick() { layout(); if (performance.now() - t0 < 700) requestAnimationFrame(tick); })(); });
    bar.addEventListener("pointerover", (event) => {
        const button = event.target.closest?.(".icon-button");
        if (button && buttons().includes(button)) activate(button);
    });
    bar.addEventListener("focusin", (event) => {
        const button = event.target.closest?.(".icon-button");
        if (button && buttons().includes(button)) activate(button);
    });
    bar.addEventListener("pointerleave", () => activate(null));
})();


/* ===== フォント（日本語）：選んだフォントファイルをこの端末の中に保存して使う（ファイルは同梱しません） ===== */
(() => {
    const ASSET_ID = "font:ja";
    const FAMILY = "LoveHomeJa";
    const NAME_KEY = "myChromeHome.fontJaName";
    const DEFAULT_STACK = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif';
    const fileInput = $("#fontJaFile"), clearButton = $("#fontJaClear"), status = $("#fontJaStatus");
    let styleTag = null, loadedFace = null;
    const say = (text, bad) => { if (status) { status.textContent = text; status.classList.toggle("is-error", Boolean(bad)); } };
    function applyStack(useJa) {
        if (!styleTag) { styleTag = document.createElement("style"); styleTag.id = "fontStack"; document.head.append(styleTag); }
        const stack = (useJa ? `"${FAMILY}", ` : "") + DEFAULT_STACK;
        styleTag.textContent = `html, body, button, input, textarea, select { font-family: ${stack}; }`;
    }
    async function useBlob(blob) {
        const buffer = await blob.arrayBuffer();
        const face = new FontFace(FAMILY, buffer);
        await face.load();
        if (loadedFace) document.fonts.delete(loadedFace);
        document.fonts.add(face);
        loadedFace = face;
        applyStack(true);
    }
    async function boot() {
        try {
            const record = await getAsset(ASSET_ID);
            if (record?.blob) {
                await useBlob(record.blob);
                say(`使用中：${record.name || "フォント"}`);
                if (clearButton) clearButton.hidden = false;
            }
        } catch (error) { console.error("フォントを読み込めませんでした。", error); }
    }
    fileInput?.addEventListener("change", async () => {
        const file = fileInput.files?.[0];
        fileInput.value = "";
        if (!file) return;
        try {
            await useBlob(file);
            await putAsset(ASSET_ID, file, file.name);
            try { localStorage.setItem(NAME_KEY, file.name); } catch {}
            say(`使用中：${file.name}`);
            if (clearButton) clearButton.hidden = false;
        } catch (error) {
            console.error(error);
            say("このファイルはフォントとして読み込めませんでした。", true);
        }
    });
    clearButton?.addEventListener("click", async () => {
        try { await deleteAsset(ASSET_ID); } catch {}
        try { localStorage.removeItem(NAME_KEY); } catch {}
        if (loadedFace) { document.fonts.delete(loadedFace); loadedFace = null; }
        applyStack(false);
        clearButton.hidden = true;
        say("標準のフォントに戻しました。");
    });
    boot();
})();


/* 通知の設定を折りたたみに／Boxicons の差し込み／Gmail は有効にすると展開 */
(() => {
    for (const el of document.querySelectorAll("[data-bx]")) el.replaceChildren(lhIcon(el.dataset.bx));
    const toggle = document.getElementById("notifSettingsToggle"), body = document.getElementById("notifSettingsBody");
    toggle?.addEventListener("click", () => {
        const open = toggle.getAttribute("aria-expanded") !== "true";
        toggle.setAttribute("aria-expanded", String(open));
        body.hidden = !open;
    });
    const gmail = document.getElementById("gmailEnabled"), gbody = document.getElementById("gmailBody");
    const sync = () => { if (gbody) gbody.hidden = !gmail.checked; };
    gmail?.addEventListener("change", sync);
    sync();
    document.getElementById("notifDialog")?.addEventListener("close", () => {
        toggle?.setAttribute("aria-expanded", "false");
        if (body) body.hidden = true;
    });
})();


/* 通知の自動削除（日数） */
(() => {
    const input = document.getElementById("notifRetainInput"), out = document.getElementById("notifRetainValue");
    if (!input) return;
    const show = () => { out.textContent = Number(input.value) ? `${input.value}日たったら` : "しない"; };
    input.value = String(notifSettings.retainDays || 0); show();
    input.addEventListener("input", () => { show(); saveNotifSettings({ retainDays: Number(input.value) }); if (pruneOldNotifications()) { saveNotifications(); if (typeof renderNotifications === "function") renderNotifications(); } });
    if (pruneOldNotifications()) { saveNotifications(); if (typeof renderNotifications === "function") renderNotifications(); }
    setInterval(() => { if (pruneOldNotifications()) { saveNotifications(); renderNotifications?.(); } }, 3600000);
})();
