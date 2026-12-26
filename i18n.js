/* LOVE Home — 言語（i18n）
   アプリ全体の文言を、選んだ言語に置き換えます。
   ・日本語の文言を「キー」にした辞書（i18n-en.js など）で、画面の文字・aria-label・title・placeholder を置き換えます
   ・あとから表示される文言（JSで作る通知やメッセージ）も、MutationObserver で自動的に置き換えます
   ・メモや予定など、あなたが入力した内容は書き換えません（辞書と完全に一致するものだけが対象）
   ・言語を変えると、ページを読み込み直して、日付や曜日なども含めて全部そろえます */
(() => {
    "use strict";
    const LANG_KEY = "myChromeHome.lang";
    const SEEN_KEY = "myChromeHome.tutorialSeen";
    const LOCALES = {
        en: "en-US", ja: "ja-JP", ko: "ko-KR", zh: "zh-CN", "zh-TW": "zh-TW", es: "es-ES", fr: "fr-FR", de: "de-DE",
        pt: "pt-BR", it: "it-IT", nl: "nl-NL", pl: "pl-PL", ru: "ru-RU", tr: "tr-TR", ar: "ar-EG-u-ca-gregory",
        hi: "hi-IN", id: "id-ID", vi: "vi-VN", th: "th-TH-u-ca-gregory"
    };
    const JP = /[\u3040-\u30ff\u4e00-\u9fff\uff00-\uffef]/u;
    const ATTRS = ["aria-label", "title", "placeholder", "alt"];
    const SKIP_SELECTOR = '[data-no-i18n], textarea, script, style, noscript, [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]';
    const dicts = () => window.I18N_DICT || {};

    function initialLang() {
        let saved = null;
        try { saved = localStorage.getItem(LANG_KEY); } catch { /* 保存領域が使えない */ }
        if (saved && saved in LOCALES) return saved;
        let seen = false;
        try { seen = localStorage.getItem(SEEN_KEY) === "1"; } catch { /* 同上 */ }
        // すでに使っている人の画面は日本語のまま。はじめて入れた人は English から。
        const lang = seen ? "ja" : "en";
        try { localStorage.setItem(LANG_KEY, lang); } catch { /* 同上 */ }
        return lang;
    }

    let chosen = initialLang();
    const hasDict = (lang) => lang === "ja" || Boolean(dicts()[lang]);
    const effectiveOf = (lang) => (hasDict(lang) ? lang : "en");
    const bootEffective = effectiveOf(chosen);
    const effective = () => effectiveOf(chosen);

    /* ---- 辞書を引きやすい形にする ---- */
    function escapeRe(text) { return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

    function compile(key, value) {
        let source = "^";
        const order = [];
        for (const part of key.split(/(\{\d\})/)) {
            const slot = /^\{(\d)\}$/.exec(part);
            if (slot) {
                source += "([\\s\\S]+?)";
                order.push(Number(slot[1]));
            } else {
                source += escapeRe(part);
            }
        }
        return { re: new RegExp(`${source}$`), order, value, literal: key.replace(/\{\d\}/g, "").length };
    }

    const tableCache = new Map();
    function tableFor(lang) {
        if (tableCache.has(lang)) return tableCache.get(lang);
        const exact = new Map();
        const patterns = [];
        for (const [key, value] of Object.entries(dicts()[lang] || {})) {
            if (key.includes("{0}")) patterns.push(compile(key, value));
            else exact.set(key, value);
        }
        patterns.sort((a, b) => b.literal - a.literal);
        const table = { exact, patterns };
        tableCache.set(lang, table);
        return table;
    }

    const monthShort = (month) => new Intl.DateTimeFormat(LOCALES[effective()], { month: "short" }).format(new Date(2026, month - 1, 1));
    /* 辞書の書き方では表せない、決まった形の文言 */
    const CUSTOM = [
        [/^(\d+)月 (\d+)件$/, (m) => `${monthShort(Number(m[1]))}: ${m[2]} ${m[2] === "1" ? "event" : "events"}`],
        [/^(.*)、予定(\d+)件$/, (m) => `${m[1]}, ${m[2]} ${m[2] === "1" ? "event" : "events"}`],
        [/^(.*) 更新$/, (m) => `${m[1]} updated`]
    ];

    function lookupIn(table, core, depth) {
        const hit = table.exact.get(core);
        if (hit !== undefined) return hit;
        for (const [re, fn] of CUSTOM) {
            const match = re.exec(core);
            if (match) return fn(match);
        }
        for (const pattern of table.patterns) {
            const match = pattern.re.exec(core);
            if (!match) continue;
            const groups = [];
            pattern.order.forEach((slot, index) => { groups[slot] = match[index + 1]; });
            // 「{0}件」のように短い目印だけの形は、数字などの単純な値のときだけ使う（入力した文章を巻き込まないため）
            if (pattern.literal <= 1 && !groups.every((g) => /^[\d.,:/\s-]+$/.test(g || ""))) continue;
            return pattern.value.replace(/\{(\d)\}/g, (_, slot) => {
                const group = groups[slot] ?? "";
                if (depth >= 3) return group;
                const inner = lookup(group.trim(), depth + 1);
                return inner == null ? group : inner;
            });
        }
        return null;
    }

    function lookup(core, depth = 0) {
        if (!core) return null;
        const lang = effective();
        for (const name of lang === "en" ? ["en"] : [lang, "en"]) {
            const out = lookupIn(tableFor(name), core, depth);
            if (out != null) return out;
        }
        return null;
    }

    function translate(source) {
        if (typeof source !== "string" || effective() === "ja" || !JP.test(source)) return source;
        const parts = /^(\s*)([\s\S]*?)(\s*)$/.exec(source);
        const out = lookup(parts[2].replace(/\s+/g, " "));
        return out == null ? source : parts[1] + out + parts[3];
    }

    /* ---- 画面の書き換え ---- */
    const skipped = (element) => Boolean(element && element.closest && element.closest(SKIP_SELECTOR));

    function applyText(node) {
        const current = node.nodeValue;
        if (!current || current === node.__i18n || !JP.test(current)) return;
        const out = translate(current);
        node.__i18n = out;
        if (out !== current) node.nodeValue = out;
    }

    function applyAttrs(element) {
        for (const name of ATTRS) {
            const value = element.getAttribute(name);
            if (!value || !JP.test(value)) continue;
            const done = element.__i18nAttrs || (element.__i18nAttrs = {});
            if (value === done[name]) continue;
            const out = translate(value);
            done[name] = out;
            if (out !== value) element.setAttribute(name, out);
        }
    }

    function walk(root) {
        if (root.nodeType === Node.TEXT_NODE) {
            if (!skipped(root.parentElement)) applyText(root);
            return;
        }
        if (root.nodeType !== Node.ELEMENT_NODE) return;
        if (skipped(root)) return;
        applyAttrs(root);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                if (node.nodeType === Node.TEXT_NODE) return NodeFilter.FILTER_ACCEPT;
                if (skipped(node)) return NodeFilter.FILTER_REJECT;
                applyAttrs(node);
                return NodeFilter.FILTER_SKIP;
            }
        });
        while (walker.nextNode()) applyText(walker.currentNode);
    }

    function observe() {
        new MutationObserver((records) => {
            for (const record of records) {
                if (record.type === "childList") {
                    record.addedNodes.forEach((node) => walk(node));
                } else if (record.type === "characterData") {
                    if (!skipped(record.target.parentElement)) applyText(record.target);
                } else if (record.type === "attributes") {
                    if (!skipped(record.target)) applyAttrs(record.target);
                }
            }
        }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    }

    window.LH_I18N = {
        get lang() { return effective(); },
        get chosen() { return chosen; },
        get needsReload() { return effective() !== bootEffective; },
        languages: Object.keys(LOCALES),
        hasDict,
        t: translate,
        locale: () => LOCALES[effective()],
        setLang(code, { reload = false } = {}) {
            if (!(code in LOCALES)) return;
            chosen = code;
            try { localStorage.setItem(LANG_KEY, code); } catch { /* 保存できなくても続ける */ }
            if (reload) location.reload();
        }
    };
    window.uiLocale = () => LOCALES[effective()];

    document.documentElement.lang = effective();
    if (effective() !== "ja") {
        for (const name of ["alert", "confirm", "prompt"]) {
            const original = window[name].bind(window);
            window[name] = (message, ...rest) => original(translate(String(message ?? "")), ...rest);
        }
        walk(document.documentElement);
        observe();
    }
})();
