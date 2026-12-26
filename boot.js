/* 起動の順番：①背景（動画・画像）を先に読み込んで動かす → ②背景が動き出してから、ホーム画面（画面の部品・設定）を読み込む。
   大きなスクリプトを先に実行すると、その間は背景の動画が止まって見えるため。 */
(() => {
    const scripts = ["i18n-en.js", "i18n.js", "bx-icons.js", "templates.js", "cards.js", "script.js", "gmail.js"];
    let started = false;
    const finish = () => {
        if (!document.body.classList.contains("booting")) return;
        document.body.classList.add("boot-reveal");   // ふわっと表示
        document.body.classList.remove("booting");
        setTimeout(() => document.body.classList.remove("boot-reveal"), 600);
    };
    const load = () => {
        if (started) return;
        started = true;
        let remaining = scripts.length;
        for (const src of scripts) {
            const element = document.createElement("script");
            element.src = src;
            element.async = false;   // 書いた順に実行する
            element.onload = element.onerror = () => { remaining -= 1; if (remaining === 0) requestAnimationFrame(() => requestAnimationFrame(finish)); };
            document.body.appendChild(element);
        }
        setTimeout(finish, 6000);   // 何かあっても、画面を隠したままにしない
    };
    const video = document.getElementById("background-video");
    const image = document.getElementById("background-image");
    const poster = document.getElementById("background-poster");
    const ready = () => requestAnimationFrame(() => setTimeout(load, 60));
    if (image && !image.hidden && image.getAttribute("src")) {
        if (image.complete && image.naturalWidth) ready();
        else { image.addEventListener("load", ready, { once: true }); image.addEventListener("error", ready, { once: true }); }
    } else if (video && !video.hidden && video.getAttribute("src")) {
        if (video.readyState >= 3 && !video.paused) ready();
        else video.addEventListener("playing", ready, { once: true });
    } else if (poster && !poster.hidden && poster.complete) {
        // 静止画が出ていれば、それが描画されてから進む（画像・カスタム背景は、そのあと本体が読み込む）
        ready();
    } else {
        ready();
    }
    setTimeout(load, 1500);   // 背景がなかなか動き出さなくても、1.5秒で先へ進む
})();
