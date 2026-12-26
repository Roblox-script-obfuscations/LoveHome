/* カレンダーカード（月・週・予定の3表示 / メモと同じ2カラムの詳細エディタ / .ics書き出し / リマインド）
 * script.js より先に読み込まれ、script.js の renderHomeWidgets() から renderCalendarWidget() が呼ばれます。
 * 共通関数（widgetElement / readWidgetData / saveWidgetData / localDateKey など）は script.js 側にあります。 */

/* ====================== カレンダー ====================== */
const CAL_COLORS = [
    { id: "rose", label: "ローズ", color: "#ff9fbd" },
    { id: "coral", label: "コーラル", color: "#ff8a7a" },
    { id: "peach", label: "ピーチ", color: "#ffbf8f" },
    { id: "lemon", label: "レモン", color: "#f2dc74" },
    { id: "mint", label: "ミント", color: "#8fe0b3" },
    { id: "sky", label: "スカイ", color: "#8ccaff" },
    { id: "lavender", label: "ラベンダー", color: "#c0aaff" },
    { id: "silver", label: "シルバー", color: "#d6dde8" }
];
const CAL_REPEATS = [["none", "繰り返さない"], ["daily", "毎日"], ["weekly", "毎週"], ["monthly", "毎月"], ["yearly", "毎年"]];
const CAL_REMINDS = [[-1, "通知なし"], [0, "開始時刻"], [5, "5分前"], [10, "10分前"], [30, "30分前"], [60, "1時間前"], [1440, "1日前"]];
const CAL_WEEKDAYS = Array.from({ length: 7 }, (_, index) => new Intl.DateTimeFormat(uiLocale(), { weekday: "short" }).format(new Date(2023, 0, 1 + index)));   // 2023-01-01 は日曜日
const calState = { widgetId: "", eventId: "", dateKey: "", saveTimer: null };

function calQ(selector) {
    return document.querySelector(selector);
}

function calColorValue(id) {
    return (CAL_COLORS.find((color) => color.id === id) || CAL_COLORS[5]).color;
}

function calKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function calDate(key) {
    const [year, month, day] = key.split("-").map(Number);
    return new Date(year, month - 1, day, 12);
}

function calAddDays(key, amount) {
    const date = calDate(key);
    date.setDate(date.getDate() + amount);
    return calKey(date);
}

function calIsKey(value) {
    return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/u.test(value);
}

function calTimeOk(value) {
    return typeof value === "string" && /^\d{2}:\d{2}$/u.test(value);
}

function calDayDiff(from, to) {
    return Math.round((calDate(to) - calDate(from)) / 86400000);
}

function calFormatDate(key, options = { month: "long", day: "numeric", weekday: "short" }) {
    return calDate(key).toLocaleDateString(uiLocale(), options);
}

function calNormalizeEvent(raw) {
    if (!raw || typeof raw.id !== "string" || typeof raw.title !== "string" || !calIsKey(raw.date)) return null;
    const time = calTimeOk(raw.time) ? raw.time : "";
    const allDay = raw.allDay === true || !time;
    return {
        id: raw.id,
        title: raw.title.slice(0, 100),
        date: raw.date,
        endDate: calIsKey(raw.endDate) && raw.endDate > raw.date ? raw.endDate : "",
        allDay,
        time: allDay ? "" : time,
        endTime: !allDay && calTimeOk(raw.endTime) ? raw.endTime : "",
        color: CAL_COLORS.some((color) => color.id === raw.color) ? raw.color : "sky",
        place: typeof raw.place === "string" ? raw.place.slice(0, 80) : "",
        note: typeof raw.note === "string" ? raw.note.slice(0, 1000) : "",
        repeat: CAL_REPEATS.some((entry) => entry[0] === raw.repeat) ? raw.repeat : "none",
        remind: CAL_REMINDS.some((entry) => entry[0] === raw.remind) ? raw.remind : -1,
        done: raw.done === true,
        doneDates: Array.isArray(raw.doneDates) ? raw.doneDates.filter(calIsKey) : []
    };
}

function calLoadEvents(widgetId) {
    const stored = readWidgetData(widgetId, "events", []);
    return Array.isArray(stored) ? stored.map(calNormalizeEvent).filter(Boolean) : [];
}

function calSaveEvents(widgetId, events) {
    return saveWidgetData(widgetId, "events", events);
}

function calOccursOn(event, key) {
    if (key < event.date) return false;
    if (event.repeat === "none") return key <= (event.endDate || event.date);
    if (event.repeat === "daily") return true;
    if (event.repeat === "weekly") return calDayDiff(event.date, key) % 7 === 0;
    const start = calDate(event.date);
    const target = calDate(key);
    if (event.repeat === "monthly") return start.getDate() === target.getDate();
    return start.getDate() === target.getDate() && start.getMonth() === target.getMonth();
}

function calIsDone(event, key) {
    return event.repeat === "none" ? event.done : event.doneDates.includes(key);
}

function calSetDone(event, key, done) {
    if (event.repeat === "none") return { ...event, done };
    const dates = new Set(event.doneDates);
    if (done) dates.add(key); else dates.delete(key);
    return { ...event, doneDates: [...dates] };
}

function calEventsOn(events, key) {
    return events.filter((event) => calOccursOn(event, key)).sort((left, right) => {
        if (left.allDay !== right.allDay) return left.allDay ? -1 : 1;
        return left.time.localeCompare(right.time) || left.title.localeCompare(right.title, "ja");
    });
}

function calTimeLabel(event) {
    if (event.allDay) return "終日";
    return event.endTime ? `${event.time}–${event.endTime}` : event.time;
}

function calRepeatLabel(event) {
    const date = calDate(event.date);
    if (event.repeat === "daily") return "毎日";
    if (event.repeat === "weekly") return LH_I18N.lang === "ja" ? `毎週${CAL_WEEKDAYS[date.getDay()]}曜` : `Weekly on ${CAL_WEEKDAYS[date.getDay()]}`;
    if (event.repeat === "monthly") return `毎月${date.getDate()}日`;
    if (event.repeat === "yearly") return `毎年${date.getMonth() + 1}/${date.getDate()}`;
    return "";
}

function calNextEvent(events, now = new Date()) {
    const todayKey = calKey(now);
    const nowTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    for (let offset = 0; offset <= 60; offset += 1) {
        const key = calAddDays(todayKey, offset);
        const list = calEventsOn(events, key)
            .filter((event) => !event.allDay && !calIsDone(event, key) && (offset > 0 || event.time >= nowTime));
        if (list.length) return { event: list[0], key, at: new Date(`${key}T${list[0].time}:00`) };
    }
    return null;
}

function calCountdownLabel(next, now = new Date()) {
    const minutes = Math.max(0, Math.round((next.at - now) / 60000));
    if (minutes < 60) return `あと${minutes}分`;
    if (minutes < 1440) return `あと${Math.floor(minutes / 60)}時間${minutes % 60 ? `${minutes % 60}分` : ""}`;
    return calFormatDate(next.key, { month: "numeric", day: "numeric", weekday: "short" });
}

function renderCalendarWidget(widget, content) {
    const savedView = readWidgetData(widget.id, "calendarView", {});
    let view = ["month", "week", "agenda"].includes(savedView?.view) ? savedView.view : "month";
    let events = calLoadEvents(widget.id);
    let selectedDate = localDateKey();
    let shownYear = new Date().getFullYear();
    let shownMonth = new Date().getMonth();
    let quickColor = "sky";
    const root = widgetElement("section", "calendar-widget");
    content.append(root);

    const commit = (next) => {
        if (calSaveEvents(widget.id, next)) {
            events = next;
            draw();
        }
    };
    const openEditor = (eventId, dateKey) => openCalendarEditor(widget.id, eventId || "", dateKey || selectedDate);
    const select = (key) => {
        selectedDate = key;
        const date = calDate(key);
        shownYear = date.getFullYear();
        shownMonth = date.getMonth();
    };
    const setView = (next) => {
        view = next;
        saveWidgetData(widget.id, "calendarView", { view });
        draw();
    };
    const move = (direction) => {
        if (view === "week") {
            select(calAddDays(selectedDate, direction * 7));
        } else {
            const day = calDate(selectedDate).getDate();
            const target = new Date(shownYear, shownMonth + direction, 1);
            shownYear = target.getFullYear();
            shownMonth = target.getMonth();
            const clamped = Math.min(day, new Date(shownYear, shownMonth + 1, 0).getDate());
            selectedDate = calKey(new Date(shownYear, shownMonth, clamped, 12));
        }
        draw();
    };

    function buildToolbar() {
        const toolbar = widgetElement("div", "cal-toolbar");
        const nav = widgetElement("div", "cal-nav");
        const previous = widgetElement("button", "calendar-nav-button", "‹");
        previous.type = "button";
        previous.title = "前へ";
        previous.setAttribute("aria-label", view === "week" ? "前の週" : "前の月");
        previous.addEventListener("click", () => move(-1));
        const next = widgetElement("button", "calendar-nav-button", "›");
        next.type = "button";
        next.title = "次へ";
        next.setAttribute("aria-label", view === "week" ? "次の週" : "次の月");
        next.addEventListener("click", () => move(1));
        let label;
        if (view === "month") {
            label = new Date(shownYear, shownMonth, 1).toLocaleDateString(uiLocale(), { year: "numeric", month: "long" });
        } else if (view === "week") {
            const start = calAddDays(selectedDate, -calDate(selectedDate).getDay());
            label = `${calFormatDate(start, { month: "numeric", day: "numeric" })} – ${calFormatDate(calAddDays(start, 6), { month: "numeric", day: "numeric" })}`;
        } else {
            label = "これからの予定";
        }
        const title = widgetElement("h4", "calendar-month-label", label);
        const today = widgetElement("button", "calendar-today-button", "今日");
        today.type = "button";
        today.addEventListener("click", () => {
            select(localDateKey());
            draw();
        });
        if (view === "agenda") nav.append(title, today); else nav.append(previous, title, next, today);

        const tabs = widgetElement("div", "cal-view-tabs");
        tabs.setAttribute("role", "group");
        tabs.setAttribute("aria-label", "表示の切り替え");
        for (const [id, text] of [["month", "月"], ["week", "週"], ["agenda", "予定"]]) {
            const tab = widgetElement("button", "cal-view-tab", text);
            tab.type = "button";
            tab.setAttribute("aria-pressed", String(view === id));
            tab.addEventListener("click", () => setView(id));
            tabs.append(tab);
        }
        const expand = widgetElement("button", "cal-icon-button", "⤢");
        expand.type = "button";
        expand.title = "予定を詳しく編集";
        expand.setAttribute("aria-label", "予定を詳しく編集");
        expand.addEventListener("click", () => openEditor("", selectedDate));
        toolbar.append(nav, tabs, expand);
        return toolbar;
    }

    function buildChips() {
        const chips = widgetElement("div", "cal-chips");
        let monthCount = 0;
        let monthDone = 0;
        const daysInMonth = new Date(shownYear, shownMonth + 1, 0).getDate();
        for (let day = 1; day <= daysInMonth; day += 1) {
            const key = calKey(new Date(shownYear, shownMonth, day, 12));
            for (const event of calEventsOn(events, key)) {
                monthCount += 1;
                if (calIsDone(event, key)) monthDone += 1;
            }
        }
        chips.append(widgetElement("span", "cal-chip", `${shownMonth + 1}月 ${monthCount}件`));
        if (monthCount) chips.append(widgetElement("span", "cal-chip", `完了 ${monthDone}`));
        const next = calNextEvent(events);
        if (next) {
            const soon = next.event.remind >= 0 && (next.at - new Date()) / 60000 <= Math.max(next.event.remind, 1);
            const chip = widgetElement("button", `cal-chip cal-chip-next${soon ? " is-soon" : ""}`,
                `次: ${next.event.time} ${next.event.title || "タイトルなし"}（${calCountdownLabel(next)}）`);
            chip.type = "button";
            chip.style.setProperty("--ev-color", calColorValue(next.event.color));
            chip.addEventListener("click", () => openEditor(next.event.id, next.key));
            chips.append(chip);
        }
        return chips;
    }

    function dotsFor(dayEvents) {
        const dots = widgetElement("span", "calendar-day-dots");
        for (const event of dayEvents.slice(0, 3)) {
            const dot = widgetElement("span", "calendar-day-dot");
            dot.style.background = calColorValue(event.color);
            dots.append(dot);
        }
        return dots;
    }

    function buildMonth() {
        const wrapper = widgetElement("div", "cal-month");
        const weekdays = widgetElement("div", "calendar-weekdays");
        for (const weekday of CAL_WEEKDAYS) weekdays.append(widgetElement("span", "", weekday));
        const days = widgetElement("div", "calendar-days");
        const firstWeekday = new Date(shownYear, shownMonth, 1).getDay();
        const daysInMonth = new Date(shownYear, shownMonth + 1, 0).getDate();
        const cells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
        const today = localDateKey();
        for (let index = 0; index < cells; index += 1) {
            const dayNumber = index - firstWeekday + 1;
            if (dayNumber < 1 || dayNumber > daysInMonth) {
                days.append(widgetElement("span", "calendar-day calendar-day-empty"));
                continue;
            }
            const key = calKey(new Date(shownYear, shownMonth, dayNumber, 12));
            const dayEvents = calEventsOn(events, key);
            const button = widgetElement("button", "calendar-day", String(dayNumber));
            button.type = "button";
            button.classList.toggle("is-today", key === today);
            button.classList.toggle("is-selected", key === selectedDate);
            button.classList.toggle("has-events", dayEvents.length > 0);
            button.setAttribute("aria-pressed", String(key === selectedDate));
            button.setAttribute("aria-label", `${calFormatDate(key)}${dayEvents.length ? `、予定${dayEvents.length}件` : ""}`);
            if (dayEvents.length) button.append(dotsFor(dayEvents));
            button.addEventListener("click", () => {
                selectedDate = key;
                draw();
            });
            button.addEventListener("dblclick", () => openEditor("", key));
            days.append(button);
        }
        wrapper.append(weekdays, days);
        return wrapper;
    }

    function buildWeek() {
        const grid = widgetElement("div", "cal-week");
        const start = calAddDays(selectedDate, -calDate(selectedDate).getDay());
        const today = localDateKey();
        for (let offset = 0; offset < 7; offset += 1) {
            const key = calAddDays(start, offset);
            const column = widgetElement("div", "cal-week-day");
            column.classList.toggle("is-selected", key === selectedDate);
            column.classList.toggle("is-today", key === today);
            const head = widgetElement("button", "cal-week-head");
            head.type = "button";
            head.append(widgetElement("span", "", CAL_WEEKDAYS[offset]), widgetElement("strong", "", String(calDate(key).getDate())));
            head.addEventListener("click", () => {
                selectedDate = key;
                draw();
            });
            column.append(head);
            for (const event of calEventsOn(events, key)) {
                const chip = widgetElement("button", `cal-week-event${calIsDone(event, key) ? " is-done" : ""}`);
                chip.type = "button";
                chip.style.setProperty("--ev-color", calColorValue(event.color));
                chip.title = `${calTimeLabel(event)} ${event.title}`;
                chip.append(widgetElement("small", "", event.allDay ? "終日" : event.time), widgetElement("span", "", event.title || "タイトルなし"));
                chip.addEventListener("click", () => openEditor(event.id, key));
                column.append(chip);
            }
            grid.append(column);
        }
        return grid;
    }

    function buildEventRow(event, key) {
        const row = widgetElement("li", "cal-event-row");
        row.style.setProperty("--ev-color", calColorValue(event.color));
        const done = calIsDone(event, key);
        row.classList.toggle("is-done", done);
        const check = widgetElement("input", "calendar-event-check");
        check.type = "checkbox";
        check.checked = done;
        check.setAttribute("aria-label", `${event.title || "タイトルなし"}を完了`);
        check.addEventListener("change", () => commit(events.map((entry) => entry.id === event.id ? calSetDone(entry, key, check.checked) : entry)));
        const time = widgetElement("span", "cal-event-time", calTimeLabel(event));
        const body = widgetElement("button", "cal-event-body");
        body.type = "button";
        body.title = "詳しく編集";
        body.append(widgetElement("strong", "", event.title || "タイトルなし"));
        const meta = [event.place, calRepeatLabel(event), event.endDate ? `〜${calFormatDate(event.endDate, { month: "numeric", day: "numeric" })}` : ""]
            .filter(Boolean).join(" · ");
        const metaLine = widgetElement("small", "", meta);
        if (event.remind >= 0) metaLine.append(lhIcon("bell", "inline"));
        if (meta || event.remind >= 0) body.append(metaLine);
        body.addEventListener("click", () => openEditor(event.id, key));
        const remove = widgetElement("button", "widget-event-remove", "×");
        remove.type = "button";
        remove.setAttribute("aria-label", `${event.title || "タイトルなし"}を削除`);
        remove.addEventListener("click", () => {
            if (event.repeat !== "none" && !window.confirm("繰り返しの予定をすべて削除しますか？")) return;
            commit(events.filter((entry) => entry.id !== event.id));
        });
        row.append(check, time, body, remove);
        return row;
    }

    function buildDayPanel() {
        const panel = widgetElement("div", "cal-day-panel");
        const dayEvents = calEventsOn(events, selectedDate);
        const header = widgetElement("div", "calendar-selected-header");
        header.append(widgetElement("strong", "calendar-selected-date", calFormatDate(selectedDate)),
            widgetElement("span", "calendar-event-count", dayEvents.length ? `${dayEvents.length}件` : "予定なし"));
        const list = widgetElement("ul", "widget-event-list calendar-event-list");
        if (!dayEvents.length) list.append(widgetElement("li", "widget-empty", "余白の日。予定を追加してみよう"));
        for (const event of dayEvents) list.append(buildEventRow(event, selectedDate));
        panel.append(header, list);
        return panel;
    }

    function buildAgenda() {
        const wrapper = widgetElement("div", "cal-agenda");
        const today = localDateKey();
        let shown = 0;
        for (let offset = 0; offset < 45 && shown < 24; offset += 1) {
            const key = calAddDays(today, offset);
            const dayEvents = calEventsOn(events, key);
            if (!dayEvents.length) continue;
            const group = widgetElement("section", "cal-agenda-day");
            group.append(widgetElement("h5", "", offset === 0 ? `今日 · ${calFormatDate(key)}` : offset === 1 ? `明日 · ${calFormatDate(key)}` : calFormatDate(key)));
            const list = widgetElement("ul", "widget-event-list calendar-event-list");
            for (const event of dayEvents) {
                list.append(buildEventRow(event, key));
                shown += 1;
            }
            group.append(list);
            wrapper.append(group);
        }
        if (!shown) wrapper.append(widgetElement("p", "widget-empty", "今後45日間の予定はありません。下のフォームから追加できます。"));
        return wrapper;
    }

    function buildQuickAdd() {
        const form = widgetElement("form", "cal-quick-form");
        const palette = widgetElement("div", "cal-quick-colors");
        palette.setAttribute("role", "group");
        palette.setAttribute("aria-label", "予定の色");
        for (const color of CAL_COLORS) {
            const swatch = widgetElement("button", "cal-swatch");
            swatch.type = "button";
            swatch.title = color.label;
            swatch.style.setProperty("--ev-color", color.color);
            swatch.setAttribute("aria-label", color.label);
            swatch.setAttribute("aria-pressed", String(quickColor === color.id));
            swatch.addEventListener("click", () => {
                quickColor = color.id;
                palette.querySelectorAll(".cal-swatch").forEach((entry, index) => entry.setAttribute("aria-pressed", String(CAL_COLORS[index].id === quickColor)));
            });
            palette.append(swatch);
        }
        const row = widgetElement("div", "cal-quick-row");
        const time = widgetElement("input", "widget-input calendar-time-input");
        time.type = "time";
        time.setAttribute("aria-label", "予定の時刻（空欄で終日）");
        const title = widgetElement("input", "widget-input");
        title.type = "text";
        title.maxLength = 100;
        title.placeholder = `${calFormatDate(selectedDate, { month: "numeric", day: "numeric" })} の予定を追加…`;
        title.setAttribute("aria-label", "予定の内容");
        const add = widgetElement("button", "widget-action-button", "追加");
        add.type = "submit";
        const detail = widgetElement("button", "cal-icon-button", "詳細");
        detail.type = "button";
        detail.title = "場所・メモ・繰り返しなどを設定";
        detail.addEventListener("click", () => openEditor("", selectedDate));
        row.append(time, title, add, detail);
        form.append(palette, row);
        form.addEventListener("submit", (submitEvent) => {
            submitEvent.preventDefault();
            const text = title.value.trim();
            if (!text) {
                title.focus();
                return;
            }
            commit([...events, calNormalizeEvent({
                id: crypto.randomUUID(), title: text, date: selectedDate, time: time.value, color: quickColor
            })]);
        });
        return form;
    }

    function draw() {
        root.replaceChildren(buildToolbar(), buildChips());
        if (view === "month") root.append(buildMonth(), buildDayPanel());
        else if (view === "week") root.append(buildWeek(), buildDayPanel());
        else root.append(buildAgenda());
        root.append(buildQuickAdd());
    }

    draw();
    // 「次の予定」までの残り時間を1分ごとに更新
    widgetTimerIntervals.set(`${widget.id}:calendar`, setInterval(() => {
        if (!root.isConnected || document.hidden) return;
        const chip = root.querySelector(".cal-chip-next");
        const next = calNextEvent(events);
        if (chip && next) {
            chip.textContent = `次: ${next.event.time} ${next.event.title || "タイトルなし"}（${calCountdownLabel(next)}）`;
        } else if (Boolean(chip) !== Boolean(next) && !root.contains(document.activeElement)) {
            draw();
        }
    }, 60000));
}

/* ---- カレンダー詳細エディタ（メモと同じ2カラム） ---- */
function calEditorEvents() {
    return calLoadEvents(calState.widgetId);
}

function calEditorActive() {
    return calEditorEvents().find((event) => event.id === calState.eventId) || null;
}

function openCalendarEditor(widgetId, eventId, dateKey) {
    calState.widgetId = widgetId;
    calState.dateKey = calIsKey(dateKey) ? dateKey : localDateKey();
    let events = calEditorEvents();
    let id = eventId;
    if (!id) {
        const created = calNormalizeEvent({ id: crypto.randomUUID(), title: "", date: calState.dateKey });
        events = [...events, created];
        if (!calSaveEvents(widgetId, events)) return;
        id = created.id;
    }
    calState.eventId = id;
    calQ("#calEditSearch").value = "";
    renderCalendarPalette();
    loadCalendarEditorEvent();
    calQ("#calendarEditorDialog").showModal();
}

function renderCalendarPalette() {
    const palette = calQ("#calEditColors");
    palette.replaceChildren();
    const active = calEditorActive();
    for (const color of CAL_COLORS) {
        const swatch = widgetElement("button", "cal-swatch");
        swatch.type = "button";
        swatch.dataset.calColor = color.id;
        swatch.title = color.label;
        swatch.style.setProperty("--ev-color", color.color);
        swatch.setAttribute("aria-label", `${color.label}の色`);
        swatch.setAttribute("aria-pressed", String(active?.color === color.id));
        palette.append(swatch);
    }
}

function loadCalendarEditorEvent() {
    const event = calEditorActive();
    const dialog = calQ("#calendarEditorDialog");
    const fields = ["calEditTitle", "calEditDate", "calEditEndDate", "calEditAllDay", "calEditTime", "calEditEndTime",
        "calEditPlace", "calEditNote", "calEditRepeat", "calEditRemind", "calEditDone"];
    for (const id of fields) calQ(`#${id}`).disabled = !event;
    for (const id of ["calEditDuplicate", "calEditDelete"]) calQ(`#${id}`).disabled = !event;
    calQ("#calEditEmpty").hidden = Boolean(event);
    calQ("#calEditForm").hidden = !event;
    if (event) {
        dialog.style.setProperty("--ev-color", calColorValue(event.color));
        calQ("#calEditTitle").value = event.title;
        calQ("#calEditDate").value = event.date;
        calQ("#calEditEndDate").value = event.endDate;
        calQ("#calEditAllDay").checked = event.allDay;
        calQ("#calEditTime").value = event.time;
        calQ("#calEditEndTime").value = event.endTime;
        calQ("#calEditPlace").value = event.place;
        calQ("#calEditNote").value = event.note;
        calQ("#calEditRepeat").value = event.repeat;
        calQ("#calEditRemind").value = String(event.remind);
        const occurrence = calOccursOn(event, calState.dateKey) ? calState.dateKey : event.date;
        calQ("#calEditDone").checked = calIsDone(event, occurrence);
        calQ("#calEditDoneLabel").textContent = event.repeat === "none"
            ? "完了にする"
            : `${calFormatDate(occurrence, { month: "numeric", day: "numeric" })} の分を完了にする`;
        calQ("#calEditTimeRow").hidden = event.allDay;
        calQ("#calEditEndDate").min = event.date;
    }
    renderCalendarPalette();
    renderCalendarEditorList();
    renderCalendarSummary();
    calQ("#calEditStatus").textContent = "すべて保存しました";
}

function renderCalendarSummary() {
    const event = calEditorActive();
    const summary = calQ("#calEditSummary");
    if (!event) {
        summary.textContent = "";
        return;
    }
    const parts = [calFormatDate(event.date, { year: "numeric", month: "long", day: "numeric", weekday: "short" })];
    if (event.endDate) parts.push(`〜 ${calFormatDate(event.endDate, { month: "long", day: "numeric", weekday: "short" })}`);
    parts.push(calTimeLabel(event));
    if (event.repeat !== "none") parts.push(calRepeatLabel(event));
    if (event.remind >= 0) parts.push(`通知: ${CAL_REMINDS.find((entry) => entry[0] === event.remind)?.[1]}`);
    summary.textContent = parts.filter(Boolean).join("　·　");
}

function renderCalendarEditorList() {
    const list = calQ("#calEventList");
    const events = calEditorEvents();
    const query = calQ("#calEditSearch").value.trim().toLocaleLowerCase("ja");
    const scope = calQ("#calEditScope").value;
    const today = localDateKey();
    const upcoming = (event) => event.repeat !== "none" || (event.endDate || event.date) >= today;
    const filtered = events.filter((event) => {
        if (scope === "upcoming" && !upcoming(event)) return false;
        if (scope === "past" && upcoming(event)) return false;
        return !query || `${event.title} ${event.place} ${event.note}`.toLocaleLowerCase("ja").includes(query);
    }).sort((left, right) => scope === "past"
        ? right.date.localeCompare(left.date)
        : left.date.localeCompare(right.date) || left.time.localeCompare(right.time));
    list.replaceChildren();
    if (!filtered.length) list.append(widgetElement("p", "memo-library-empty", query ? "一致する予定がありません" : "予定はまだありません"));
    for (const event of filtered) {
        const button = widgetElement("button", `memo-library-note cal-library-event${event.id === calState.eventId ? " is-active" : ""}`);
        button.type = "button";
        button.dataset.eventId = event.id;
        button.style.setProperty("--ev-color", calColorValue(event.color));
        const when = [calFormatDate(event.date, { month: "numeric", day: "numeric", weekday: "short" }), calTimeLabel(event), calRepeatLabel(event)].filter(Boolean).join(" · ");
        button.append(widgetElement("strong", "", event.title || "タイトルなし"), widgetElement("span", "memo-library-note-preview", when));
        list.append(button);
    }
    calQ("#calEditCount").textContent = `${events.length}件の予定`;
}

function persistCalendarEditor() {
    clearTimeout(calState.saveTimer);
    if (!calState.widgetId || !calState.eventId) return;
    const events = calEditorEvents();
    const current = events.find((event) => event.id === calState.eventId);
    if (!current) return;
    const date = calIsKey(calQ("#calEditDate").value) ? calQ("#calEditDate").value : current.date;
    const allDay = calQ("#calEditAllDay").checked;
    let updated = calNormalizeEvent({
        ...current,
        title: calQ("#calEditTitle").value.trim(),
        date,
        endDate: calQ("#calEditEndDate").value,
        allDay,
        time: allDay ? "" : calQ("#calEditTime").value || current.time || "09:00",
        endTime: allDay ? "" : calQ("#calEditEndTime").value,
        place: calQ("#calEditPlace").value.trim(),
        note: calQ("#calEditNote").value,
        repeat: calQ("#calEditRepeat").value,
        remind: Number(calQ("#calEditRemind").value)
    });
    if (!updated) return;
    if (!updated.allDay && !updated.time) updated = { ...updated, allDay: true };
    if (updated.repeat !== "none") updated = { ...updated, endDate: "" };
    const occurrence = calOccursOn(updated, calState.dateKey) ? calState.dateKey : updated.date;
    updated = calSetDone(updated, occurrence, calQ("#calEditDone").checked);
    const next = events.map((event) => event.id === updated.id ? updated : event);
    if (calSaveEvents(calState.widgetId, next)) {
        calQ("#calEditStatus").textContent = "すべて保存しました";
        calQ("#calendarEditorDialog").style.setProperty("--ev-color", calColorValue(updated.color));
        renderCalendarEditorList();
        renderCalendarSummary();
    } else {
        calQ("#calEditStatus").textContent = "保存できませんでした";
    }
}

function scheduleCalendarEditorSave() {
    clearTimeout(calState.saveTimer);
    calQ("#calEditStatus").textContent = "保存中…";
    calState.saveTimer = setTimeout(persistCalendarEditor, 300);
}

function calendarIcs(events) {
    const escape = (value) => String(value || "").replace(/\\/gu, "\\\\").replace(/;/gu, "\\;").replace(/,/gu, "\\,").replace(/\r?\n/gu, "\\n");
    const day = (key) => key.replace(/-/gu, "");
    const dateTime = (key, time) => `${day(key)}T${time.replace(":", "")}00`;
    const stamp = new Date().toISOString().replace(/[-:]/gu, "").replace(/\.\d+Z$/u, "Z");
    const rules = { daily: "DAILY", weekly: "WEEKLY", monthly: "MONTHLY", yearly: "YEARLY" };
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//LOVE Home//Calendar//JA", "CALSCALE:GREGORIAN"];
    for (const event of events) {
        lines.push("BEGIN:VEVENT", `UID:${event.id}@love-home`, `DTSTAMP:${stamp}`);
        if (event.allDay) {
            lines.push(`DTSTART;VALUE=DATE:${day(event.date)}`, `DTEND;VALUE=DATE:${day(calAddDays(event.endDate || event.date, 1))}`);
        } else {
            const endDate = event.endDate || event.date;
            const endTime = event.endTime && (endDate > event.date || event.endTime > event.time) ? event.endTime : event.time;
            lines.push(`DTSTART:${dateTime(event.date, event.time)}`, `DTEND:${dateTime(endDate, endTime)}`);
        }
        lines.push(`SUMMARY:${escape(event.title || "タイトルなし")}`);
        if (event.place) lines.push(`LOCATION:${escape(event.place)}`);
        if (event.note) lines.push(`DESCRIPTION:${escape(event.note)}`);
        if (rules[event.repeat]) lines.push(`RRULE:FREQ=${rules[event.repeat]}`);
        if (event.remind >= 0) lines.push("BEGIN:VALARM", `TRIGGER:-PT${event.remind}M`, "ACTION:DISPLAY", `DESCRIPTION:${escape(event.title || "予定")}`, "END:VALARM");
        lines.push("END:VEVENT");
    }
    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
}

function closeCalendarEditor() {
    persistCalendarEditor();
    const events = calEditorEvents();
    const active = events.find((event) => event.id === calState.eventId);
    // 何も入力していない新規の予定は片づける
    if (active && !active.title && !active.place && !active.note) {
        calSaveEvents(calState.widgetId, events.filter((event) => event.id !== active.id));
    }
    calState.widgetId = "";
    calState.eventId = "";
    renderHomeWidgets();
}

(function wireCalendarEditor() {
    const dialog = calQ("#calendarEditorDialog");
    if (!dialog) return;
    for (const [value, label] of CAL_REPEATS) calQ("#calEditRepeat").append(new Option(label, value));
    for (const [value, label] of CAL_REMINDS) calQ("#calEditRemind").append(new Option(label, String(value)));
    for (const id of ["calEditTitle", "calEditDate", "calEditEndDate", "calEditAllDay", "calEditTime", "calEditEndTime",
        "calEditPlace", "calEditNote", "calEditRepeat", "calEditRemind", "calEditDone"]) {
        const element = calQ(`#${id}`);
        element.addEventListener("input", scheduleCalendarEditorSave);
        element.addEventListener("change", () => {
            if (id === "calEditAllDay") {
                const allDay = calQ("#calEditAllDay").checked;
                calQ("#calEditTimeRow").hidden = allDay;
                if (!allDay && !calQ("#calEditTime").value) calQ("#calEditTime").value = "09:00";
            }
            scheduleCalendarEditorSave();
        });
    }
    calQ("#calEditColors").addEventListener("click", (event) => {
        const swatch = event.target.closest("[data-cal-color]");
        if (!swatch || !calEditorActive()) return;
        persistCalendarEditor();
        const active = calEditorActive();
        if (!active) return;
        const events = calEditorEvents().map((entry) => entry.id === active.id ? { ...entry, color: swatch.dataset.calColor } : entry);
        if (calSaveEvents(calState.widgetId, events)) loadCalendarEditorEvent();
    });
    calQ("#calEventList").addEventListener("click", (event) => {
        const button = event.target.closest("[data-event-id]");
        if (!button || button.dataset.eventId === calState.eventId) return;
        persistCalendarEditor();
        calState.eventId = button.dataset.eventId;
        const target = calEditorActive();
        if (target) calState.dateKey = target.date;
        loadCalendarEditorEvent();
    });
    calQ("#calEditSearch").addEventListener("input", renderCalendarEditorList);
    calQ("#calEditScope").addEventListener("change", renderCalendarEditorList);
    calQ("#calEditNew").addEventListener("click", () => {
        persistCalendarEditor();
        const created = calNormalizeEvent({ id: crypto.randomUUID(), title: "", date: calState.dateKey });
        if (!calSaveEvents(calState.widgetId, [...calEditorEvents(), created])) return;
        calState.eventId = created.id;
        calQ("#calEditScope").value = "all";
        loadCalendarEditorEvent();
        calQ("#calEditTitle").focus();
    });
    calQ("#calEditDuplicate").addEventListener("click", () => {
        persistCalendarEditor();
        const active = calEditorActive();
        if (!active) return;
        const copy = { ...active, id: crypto.randomUUID(), title: `${active.title || "タイトルなし"}（コピー）`, done: false, doneDates: [] };
        if (!calSaveEvents(calState.widgetId, [...calEditorEvents(), copy])) return;
        calState.eventId = copy.id;
        loadCalendarEditorEvent();
    });
    calQ("#calEditDelete").addEventListener("click", () => {
        const active = calEditorActive();
        if (!active || !window.confirm("この予定を削除しますか？")) return;
        clearTimeout(calState.saveTimer);
        const events = calEditorEvents().filter((event) => event.id !== active.id);
        if (!calSaveEvents(calState.widgetId, events)) return;
        calState.eventId = events[0]?.id || "";
        loadCalendarEditorEvent();
        calQ("#calEditStatus").textContent = "予定を削除しました";
    });
    calQ("#calEditExport").addEventListener("click", () => {
        persistCalendarEditor();
        const events = calEditorEvents();
        if (!events.length) {
            calQ("#calEditStatus").textContent = "書き出す予定がありません。";
            return;
        }
        const url = URL.createObjectURL(new Blob([calendarIcs(events)], { type: "text/calendar;charset=utf-8" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = "love-home-calendar.ics";
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        calQ("#calEditStatus").textContent = `${events.length}件の予定を書き出しました（.ics）`;
    });
    calQ("#calEditClose").addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", closeCalendarEditor);
})();


/* ====================== リマインド（ページ表示中のお知らせ） ====================== */
const CAL_NOTIFIED_KEY = "loveHome.calendarNotified";

function calReadNotified() {
    try {
        const saved = JSON.parse(localStorage.getItem(CAL_NOTIFIED_KEY) || "{}");
        return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    } catch (error) {
        return {};
    }
}

function calWriteNotified(map) {
    const limit = Date.now() - 3 * 86400000;
    for (const [token, at] of Object.entries(map)) if (!(at > limit)) delete map[token];
    try {
        localStorage.setItem(CAL_NOTIFIED_KEY, JSON.stringify(map));
    } catch (error) {
        console.error("リマインドの記録を保存できませんでした。", error);
    }
}

function calShowReminder(event, key, at) {
    if (typeof loveNotify === "function") {
        const minutesLeft = Math.round((at - new Date()) / 60000);
        loveNotify({
            title: event.title || "予定",
            body: [`${calFormatDate(key, { month: "numeric", day: "numeric", weekday: "short" })} ${event.time}`, minutesLeft > 0 ? `あと${minutesLeft}分` : "まもなく開始", event.place].filter(Boolean).join(" · "),
            color: calColorValue(event.color),
            source: "calendar"
        });
        return;
    }
    let stack = document.querySelector(".cal-toast-stack");
    if (!stack) {
        stack = widgetElement("div", "cal-toast-stack");
        stack.setAttribute("role", "status");
        stack.setAttribute("aria-live", "polite");
        document.body.append(stack);
    }
    const toast = widgetElement("div", "cal-toast");
    toast.style.setProperty("--ev-color", calColorValue(event.color));
    const minutes = Math.round((at - new Date()) / 60000);
    const when = minutes > 0 ? `あと${minutes}分` : "まもなく開始";
    const body = widgetElement("div", "cal-toast-body");
    body.append(widgetElement("strong", "", event.title || "タイトルなし"),
        widgetElement("span", "", [`${calFormatDate(key, { month: "numeric", day: "numeric", weekday: "short" })} ${event.time}`, when, event.place].filter(Boolean).join(" · ")));
    const close = widgetElement("button", "cal-toast-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "閉じる");
    const remove = () => toast.remove();
    close.addEventListener("click", remove);
    toast.append(body, close);
    stack.append(toast);
    setTimeout(remove, 20000);
}

function calCheckReminders() {
    if (typeof homeWidgets === "undefined" || document.hidden) return;
    const now = new Date();
    const todayKey = calKey(now);
    const notified = calReadNotified();
    let changed = false;
    for (const widget of homeWidgets) {
        if (widget.type !== "calendar") continue;
        const events = calLoadEvents(widget.id);
        for (const key of [todayKey, calAddDays(todayKey, 1)]) {
            for (const event of calEventsOn(events, key)) {
                if (event.allDay || event.remind < 0 || calIsDone(event, key)) continue;
                const at = new Date(`${key}T${event.time}:00`);
                const trigger = new Date(at.getTime() - event.remind * 60000);
                const token = `${widget.id}:${event.id}:${key}:${event.remind}`;
                if (now >= trigger && now <= new Date(at.getTime() + 5 * 60000) && !notified[token]) {
                    notified[token] = Date.now();
                    changed = true;
                    calShowReminder(event, key, at);
                }
            }
        }
    }
    if (changed) calWriteNotified(notified);
}

setTimeout(calCheckReminders, 2500);
setInterval(calCheckReminders, 30000);
