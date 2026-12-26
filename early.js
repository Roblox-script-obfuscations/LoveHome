/* 起動直後に、前回の背景の静止画（縮小）を先に表示する。動画・大きな画像の読み込みを待たずに、背景がすぐ見える */
(() => {
    document.body.classList.add("booting");   // ホーム画面の部品は、背景が動き出すまで隠す（boot.js が外す）
    // 保存した背景（URL）か、初期の画像は、ここで読み込みを始める（大きなスクリプトを実行する前に表示するため）
    // 明るさ・彩度・オーバーレイは、保存した設定を最初から適用する（読み込み後に急に明るくならないように）
    try {
        const x = JSON.parse(localStorage.getItem("myChromeHome.appearanceExtra") || "{}");
        const set = (name, v, div) => { if (typeof v === "number" && isFinite(v)) document.body.style.setProperty(name, String(v / div)); };
        set("--bg-brightness", typeof x.brightness === "number" ? x.brightness : 100, 100);   // 保存がないときの初期値は script.js と同じ（明るさ100%・彩度200%）
        set("--bg-saturation", typeof x.saturation === "number" ? x.saturation : 200, 100);
        set("--bg-overlay", typeof x.overlay === "number" ? x.overlay : 0, 100);
    } catch { /* 無視 */ }
    try {
        const video = document.getElementById("background-video");
        const image = document.getElementById("background-image");
        const saved = JSON.parse(localStorage.getItem("myChromeHome.backgroundUrl") || "null");
        const customFile = localStorage.getItem("myChromeHome.backgroundCustom") === "1";   // 自分で選んだファイル（保存先が別）のときは、ここでは始めない
        if (!customFile) {
            if (saved && /^https:\/\//i.test(saved.url || "") && saved.type === "video" && video) {
                video.muted = true; video.src = saved.url; video.hidden = false; video.play().catch(() => {});
            } else if (image && (!saved || saved.type === "image")) {
                image.src = (saved && /^https:\/\//i.test(saved.url || "")) ? saved.url : "https://i.imgur.com/11VyJCg.jpeg";   // 初期の画像（script.js の DEFAULT_BACKGROUND_URL と同じ）
                image.hidden = false;
            }
        }
    } catch { /* 失敗しても、通常どおり本体が読み込む */ }
    try {
        const saved = JSON.parse(localStorage.getItem("myChromeHome.bgPoster") || "null");
        const poster = document.getElementById("background-poster");
        const imgEl = document.getElementById("background-image");
        if (imgEl && imgEl.src && !imgEl.hidden) return;   // 画像URLの背景は本物をすぐ読み込む（静止画を挟むとぼやけるため出さない）
        if (!saved || saved.v !== 2 || typeof saved.url !== "string" || !saved.url.startsWith("data:image/") || !poster) return;
        const blur = Number(localStorage.getItem("myChromeHome.backgroundBlur")) || 0;
        document.documentElement.style.setProperty("--background-blur", `${Math.max(0, Math.min(20, blur))}px`);
        poster.src = saved.url;
        poster.hidden = false;
    } catch { /* 保存できない・壊れているときは、通常どおり読み込む */ }
})();
