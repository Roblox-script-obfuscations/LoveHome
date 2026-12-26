/* ツールバーの拡張機能アイコンから開くミニ画面。保存先はホームと同じ localStorage。 */
const KEY = "myChromeHome.";
const ENGINES = [
    ["Google", "https://www.google.com/search?q=%s"], ["DuckDuckGo", "https://duckduckgo.com/?q=%s"],
    ["Bing", "https://www.bing.com/search?q=%s"], ["Yahoo! JAPAN", "https://search.yahoo.co.jp/search?p=%s"],
    ["Brave", "https://search.brave.com/search?q=%s"], ["Ecosia", "https://www.ecosia.org/search?q=%s"],
    ["Perplexity", "https://www.perplexity.ai/search?q=%s"], ["Kagi", "https://kagi.com/search?q=%s"]
];
const $ = (selector) => document.querySelector(selector);
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(KEY + key)) ?? fallback; } catch { return fallback; } };
const icon = (url) => { try { return `https://www.google.com/s2/favicons?sz=64&domain=${new URL(url).hostname}`; } catch { return ""; } };
const openTab = (url) => { chrome.tabs.create({ url }); window.close(); };
let favorites = read("favorites", []);
if (!Array.isArray(favorites)) favorites = [];

/* いまのデザイン（UIスタイル）をポップアップにも適用 */
try {
    const ui = localStorage.getItem(KEY + "uiStyle") || (localStorage.getItem(KEY + "neumorphHome") === "1" ? "neumorphism" : "glass");
    document.body.dataset.ui = ui;
} catch { /* 標準 */ }

/* タイトル（ホームで付けた名前とアイコン） */
const brand = read("brand", {});
if (brand?.name) $("#pTitle").textContent = brand.name;
if (brand?.icon) $("#pIcon").src = brand.icon;
document.title = $("#pTitle").textContent;
$("#pOpenHome").addEventListener("click", () => openTab(chrome.runtime.getURL("index.html")));

/* 検索 */
ENGINES.forEach(([name], index) => $("#pEngine").append(new Option(name, index)));
const savedEngine = localStorage.getItem(KEY + "searchEngine");
const savedIndex = ENGINES.findIndex(([name]) => name.toLowerCase().replace(/[^a-z]/g, "") === String(savedEngine || "").replace(/[^a-z]/g, ""));
$("#pEngine").value = savedIndex >= 0 ? savedIndex : 0;
$("#pSearch").addEventListener("submit", (event) => {
    event.preventDefault();
    const text = $("#pQuery").value.trim();
    if (!text) return;
    openTab(/^https?:\/\//i.test(text) ? text : ENGINES[$("#pEngine").value][1].replace("%s", encodeURIComponent(text)));
});

/* このサイトをお気に入りに追加 */
let tab = null;
function sameHost(a, b) { try { return new URL(a).hostname === new URL(b).hostname; } catch { return false; } }
function renderFavs() {
    const list = $("#pFavList");
    list.replaceChildren();
    if (!favorites.length) {
        const empty = document.createElement("p");
        empty.className = "p-empty";
        empty.textContent = "まだありません";
        list.append(empty);
    }
    for (const favorite of favorites) {
        const link = document.createElement("a");
        link.className = "p-fav";
        link.href = favorite.url;
        link.addEventListener("click", (event) => { event.preventDefault(); openTab(favorite.url); });
        const image = document.createElement("img");
        image.alt = "";
        image.src = icon(favorite.url);
        const name = document.createElement("span");
        name.textContent = favorite.name;
        link.append(image, name);
        list.append(link);
    }
}
function refreshAddButton() {
    const button = $("#pAddFav");
    const usable = tab?.url && /^https?:\/\//i.test(tab.url);
    const exists = usable && favorites.some((favorite) => sameHost(favorite.url, tab.url));
    button.disabled = !usable || exists;
    button.textContent = !usable ? "このページは追加できません" : exists ? "✓ お気に入りに追加済み" : "＋ このサイトをお気に入りに追加";
}
$("#pAddFav").addEventListener("click", () => {
    if (!tab?.url) return;
    if (favorites.length >= 40) { $("#pMsg").textContent = "お気に入りは40件までです。"; return; }
    const url = new URL(tab.url);
    favorites.push({ id: crypto.randomUUID(), icon: "✦", name: (tab.title || url.hostname).slice(0, 24), url: url.origin + "/", siteIcon: true });
    try {
        localStorage.setItem(KEY + "favorites", JSON.stringify(favorites));
        $("#pMsg").textContent = "お気に入りに追加しました。新しいタブに反映されます。";
    } catch {
        favorites.pop();
        $("#pMsg").textContent = "保存できませんでした。";
    }
    refreshAddButton();
    renderFavs();
});

(async () => {
    try { [tab] = await chrome.tabs.query({ active: true, currentWindow: true }); } catch { tab = null; }
    if (tab?.url) {
        $("#pSiteTitle").textContent = tab.title || new URL(tab.url).hostname;
        try { $("#pSiteHost").textContent = new URL(tab.url).hostname; } catch { /* 無視 */ }
        if (/^https?:/i.test(tab.url)) { $("#pSiteIcon").src = icon(tab.url); $("#pSiteIcon").hidden = false; }
    }
    refreshAddButton();
    renderFavs();
})();


/* 設定（ホームの音量・音楽・テーマ）。保存先はホームと同じなので、ひらいているホームにもすぐ反映される */
(() => {
    const store = (key, value) => { try { value === null ? localStorage.removeItem(KEY + key) : localStorage.setItem(KEY + key, value); return true; } catch { return false; } };
    const say = (text) => { $("#pSetMsg").textContent = text; };
    const speaker = (v) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z"/>${v === 0 ? '<path d="m16 9 5 5m0-5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>' : '<path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>' + (v >= 50 ? '<path d="M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>' : "")}</svg>`;
    let vol = Number(localStorage.getItem(KEY + "homeVolume"));
    if (!isFinite(vol) || localStorage.getItem(KEY + "homeVolume") === null) vol = 60;
    let before = vol || 60;
    const renderVol = () => { $("#pVol").value = String(vol); $("#pVolOut").textContent = `${vol}%`; $("#pVol").style.setProperty("--vol", `${vol}%`); $("#pMute").innerHTML = speaker(vol); };
    const setVol = (v) => { vol = Math.max(0, Math.min(100, Math.round(v))); renderVol(); store("homeVolume", String(vol)); };
    $("#pVol").addEventListener("input", (event) => setVol(Number(event.target.value)));
    $("#pMute").addEventListener("click", () => { if (vol > 0) { before = vol; setVol(0); } else setVol(before || 60); });
    renderVol();

    const audio = localStorage.getItem(KEY + "bgAudioUrl") || "";
    $("#pAudio").value = audio; $("#pAudioClear").hidden = !audio;
    $("#pAudioSet").addEventListener("click", () => {
        const url = $("#pAudio").value.trim();
        if (!/^https:\/\//i.test(url)) { say("https:// から始まる音声のURLを入れてください。"); return; }
        store("bgAudioUrl", url); $("#pAudioClear").hidden = false; say("ホームで流します（ホームを開くと始まります）。");
    });
    $("#pAudioClear").addEventListener("click", () => { store("bgAudioUrl", null); $("#pAudio").value = ""; $("#pAudioClear").hidden = true; say("止めました。"); });

    const themes = () => {
        const now = localStorage.getItem(KEY + "uiStyle") || "glass";
        document.querySelectorAll("#pThemes button").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.ui === now || (button.dataset.ui === "glass" && !now.startsWith("mono") && now !== "monoblack" && now !== "monowhite"))));
    };
    $("#pThemes").addEventListener("click", (event) => {
        const button = event.target.closest("button[data-ui]");
        if (!button) return;
        store("uiStyle", button.dataset.ui);
        document.body.dataset.ui = button.dataset.ui;
        themes(); say("テーマを変えました。");
    });
    themes();

    $("#pOpenAll").addEventListener("click", () => openTab(chrome.runtime.getURL("index.html")));
    $("#pSettingsBtn").addEventListener("click", () => {
        const open = $("#pSettings").hidden;
        $("#pSettings").hidden = !open;
        $("#pMain").hidden = open;
        $("#pSettingsBtn").setAttribute("aria-pressed", String(open));
    });
})();
