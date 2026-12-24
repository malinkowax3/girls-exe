(() => {
    const calendarButton = document.querySelector(
        'button[data-page="Kalendarz"]'
    );

    const content = document.querySelector("#subpage .panel-content");
    const notice = content.querySelector(".notice");

    const calendar = document.createElement("section");

    calendar.id = "girls-calendar";
    calendar.hidden = true;

    content.appendChild(calendar);

    const style = document.createElement("style");

    style.textContent = `
        #cal-controls {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 12px;
            color: #c52380;
        }

        #cal-month {
            text-transform: capitalize;
            font-size: 15px;
        }

        #cal-controls button {
            background: #fff0f8;
            color: #c52380;
            border: 1px solid #d78ab6;
            padding: 6px 12px;
            cursor: pointer;
        }

        #cal-weekdays, #cal-grid {
            display: grid;
            grid-template-columns: repeat(7, minmax(0, 1fr));
            gap: 4px;
        }

        #cal-weekdays {
            text-align: center;
            color: #c52380;
            font-size: 12px;
            margin-bottom: 5px;
        }

        .cal-day {
            min-height: 85px;
            min-width: 0;
            padding: 6px;
            background: white;
            border: 1px solid #e6a1c5;
            text-align: left;
            font: inherit;
            color: #73354f;
            cursor: pointer;
        }

        .cal-day:hover {
            background: #fff0f8;
        }

        .cal-day.selected {
            background: #f9d5e9;
            border-color: #c52380;
        }

        .cal-day.today {
            font-weight: bold;
        }

        .cal-empty {
            background: #faf3f7;
            border: 1px solid #f2dfeb;
        }

        #cal-selected {
            margin-top: 15px;
            color: #c52380;
            font-weight: bold;
        }

        #cal-meeting-box {
            display: flex;
            align-items: center;
            gap: 8px;
            margin: 10px 0;
            padding: 9px;
            border: 1px solid #e6a1c5;
            background: #fff0f8;
            color: #a5206c;
            font-weight: bold;
        }

        #cal-meeting-checkbox {
            accent-color: #c52380;
            width: 17px;
            height: 17px;
            margin: 0;
        }

        #cal-meeting-status {
            color: #9c778a;
            font-size: 11px;
            margin: 4px 0;
        }

        #cal-meeting-status:empty { display: none; }

        .cal-meeting-tag {
            color: #c52380;
            font-size: 11px;
            font-weight: bold;
            line-height: 1;
            white-space: nowrap;
        }

        .cal-countdown-tag {
            display: inline-block; font-size: 11px; color: var(--gst-accenttext,#a5206c);
            margin-top: 5px; font-weight: bold;
        }
        #cal-countdown-new-label {
            display: flex; align-items: center; gap: 7px; flex-basis: 100%;
            font-size: 12px; color: var(--gst-accenttext,#a5206c); font-weight: bold;
        }
        #cal-countdown-new-label input { accent-color: var(--gst-accent,#c52380); margin: 0; width: 16px; height: 16px; }
        #cal-countdowns { margin-top: 18px; border: 1px solid var(--gst-border,#d78ab6); background: var(--gst-surface,#fff); }
        .cal-countdown-list {
            display: grid; grid-template-columns: repeat(auto-fit,minmax(min(180px,100%),1fr)); gap: 9px;
        }
        .cal-countdown-card {
            min-width: 0; background: var(--gst-tint,#fff5fa); color: var(--gst-text,#632344);
            border: 1px solid var(--gst-border,#d78ab6); text-align: center;
            padding: 12px 8px; font: inherit; overflow-wrap: anywhere; cursor: pointer;
        }
        .cal-countdown-card:hover { border-color: var(--gst-accent,#c52380); }
        .cal-countdown-name { display: block; font-size: 14px; font-weight: bold; color: var(--gst-accenttext,#a5206c); }
        .cal-countdown-date { display: block; font-size: 11px; color: var(--gst-muted,#89647a); margin: 5px 0 7px; }
        .cal-countdown-value { display: block; color: var(--gst-accenttext,#c52380); font-size: 18px; font-weight: bold; font-variant-numeric: tabular-nums; }
        .cal-countdown-status { color: var(--gst-muted,#89647a); font-size: 12px; margin: 5px 0 0; overflow-wrap: anywhere; }
        .cal-countdown-empty { color: var(--gst-muted,#89647a); margin: 4px 0; font-size: 12px; }
        .cal-countdown-empty button {
            display: inline-block; margin-top: 8px; background: var(--gst-surface,#fff);
            color: var(--gst-accenttext,#c52380); border: 1px solid var(--gst-border,#d78ab6);
            padding: 7px 10px; font: inherit; cursor: pointer;
        }
        #cal-countdown-home .cal-countdown-list { grid-template-columns: repeat(auto-fit,minmax(min(160px,100%),1fr)); }
        @media (max-width: 650px) {
            #cal-countdown-home .cal-countdown-list { grid-template-columns: repeat(auto-fit,minmax(min(170px,100%),1fr)); }
        }

        @media (max-width: 600px) {
            .cal-day {
                min-height: 55px;
                padding: 3px;
                font-size: 11px;
            }
        }
    `;

    document.head.appendChild(style);

    calendar.innerHTML = `
        <div id="cal-controls">
            <button type="button" id="cal-prev">❮</button>
            <strong id="cal-month"></strong>
            <button type="button" id="cal-next">❯</button>
        </div>

        <div id="cal-weekdays">
            <span>Pon</span>
            <span>Wt</span>
            <span>Śr</span>
            <span>Czw</span>
            <span>Pt</span>
            <span>Sob</span>
            <span>Nd</span>
        </div>

        <div id="cal-grid"></div>

        <div id="cal-selected"></div>
        <label id="cal-meeting-box">
            <input id="cal-meeting-checkbox" type="checkbox" disabled>
            Odbyło się spotkanie ♡
        </label>
        <div id="cal-meeting-status" role="status"></div>
        <div id="cal-day-events"></div>

<form id="cal-form" style="
    display:flex;
    flex-wrap:wrap;
    gap:8px;
    margin-top:12px;
">
    <input
        id="cal-event-title"
        placeholder="Nazwa wydarzenia"
        maxlength="150"
        required
        style="flex:1;min-width:120px;padding:8px;border:1px solid #d78ab6;background:#fff5fa;"
    >

    <input
        id="cal-event-time"
        type="time"
        aria-label="Godzina wydarzenia (opcjonalnie)"
        style="padding:8px;border:1px solid #d78ab6;background:#fff5fa;"
    >

    <button
        type="submit"
        id="cal-add"
        disabled
        style="background:#c52380;color:white;border:0;padding:8px 12px;cursor:pointer;"
    >
        + Dodaj wydarzenie
    </button>
    <label id="cal-countdown-new-label">
        <input type="checkbox" id="cal-countdown-new">
        ⏳ Odliczaj do wydarzenia
    </label>
</form>

<div id="cal-status" style="color:#c52380;font-size:12px;margin-top:8px;"></div>
<section id="cal-countdowns">
    <div class="panel-title">⏳ ODLICZANIE</div>
    <div class="panel-content">
        <div class="cal-countdown-list" id="cal-countdown-list"></div>
        <div class="cal-countdown-status" id="cal-countdown-status" role="status"></div>
    </div>
</section>
    `;

    const home = document.getElementById("home");
    const homeButton = document.querySelector('nav button[data-page="home"]');
    const homePanel = document.createElement("section");
    homePanel.className = "panel";
    homePanel.id = "cal-countdown-home";
    homePanel.innerHTML = `
        <div class="panel-title">⏳ ODLICZANIE</div>
        <div class="panel-content">
            <div class="cal-countdown-list" id="cal-countdown-home-list"></div>
            <div class="cal-countdown-status" id="cal-countdown-home-status" role="status"></div>
        </div>
    `;
    if (home) {
        const firstPanel = home.querySelector(".panel");
        if (firstPanel) firstPanel.after(homePanel);
        else home.prepend(homePanel);
    }

    const countdownViews = [
        { list: homePanel.querySelector("#cal-countdown-home-list"), status: homePanel.querySelector("#cal-countdown-home-status"), limit: 3, isHome: true, signature: null, nodes: [] },
        { list: calendar.querySelector("#cal-countdown-list"), status: calendar.querySelector("#cal-countdown-status"), limit: Infinity, isHome: false, signature: null, nodes: [] }
    ];
    let countdownRows = [];
    let countdownVersion = 0;
    let countdownUserId = null;
    let countdownLoading = false;
    let countdownReady = false;
    let countdownError = "";
    let countdownLastRead = 0;
    let pendingCalendarDay = null;
    const countdownSaving = new Set();

    // All participants see the same countdown, regardless of browser time zone.
    // The calendar stores local Polish date/time without a time-zone offset.
    const warsawFormatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Warsaw", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
    });
    function warsawParts(stamp) {
        const parts = {};
        for (const part of warsawFormatter.formatToParts(new Date(stamp))) {
            if (part.type !== "literal") parts[part.type] = Number(part.value);
        }
        return parts;
    }
    function warsawDay(stamp = Date.now()) {
        const p = warsawParts(stamp);
        return String(p.year).padStart(4,"0") + "-" + String(p.month).padStart(2,"0") + "-" + String(p.day).padStart(2,"0");
    }
    function asUtc(p) {
        return Date.UTC(p.year, p.month - 1, p.day, p.hour || 0, p.minute || 0, p.second || 0);
    }
    function targetTime(event) {
        if (Number.isFinite(event.countdownTarget)) return event.countdownTarget;
        const parts = String(event.event_date || "").split("-").map(Number);
        if (parts.length !== 3 || parts.some(x => !Number.isInteger(x))) return NaN;
        const time = String(event.event_time || "00:00:00").split(":").map(Number);
        const desired = Date.UTC(parts[0],parts[1]-1,parts[2],time[0]||0,time[1]||0,Math.floor(time[2]||0));
        if (!Number.isFinite(desired)) return NaN;
        // Test the possible offsets on either side of a daylight-saving transition.
        // Fall-back ambiguity: use the earlier instant. Spring gap: move forward.
        const offsets = new Set([-86400000, 0, 86400000].map(delta => {
            const stamp = desired + delta;
            return asUtc(warsawParts(stamp)) - stamp;
        }));
        const candidates = [...offsets].map(offset => desired - offset).sort((a,b) => a-b);
        const exact = candidates.filter(stamp => asUtc(warsawParts(stamp)) === desired);
        return exact.length ? exact[0] : candidates[candidates.length - 1];
    }
    function isUpcoming(event, now = Date.now(), today = warsawDay(now)) {
        if (!event.event_date || event.event_date < today) return false;
        if (!event.event_time) return event.event_date >= today;
        return targetTime(event) > now;
    }
    function countdownText(event, now = Date.now()) {
        if (!event.event_time && event.event_date === warsawDay(now)) return "Dzisiaj! ♡";
        const seconds = Math.max(0, Math.ceil((targetTime(event) - now)/1000));
        const days = Math.floor(seconds/86400);
        const hours = Math.floor(seconds/3600)%24;
        const minutes = Math.floor(seconds/60)%60;
        const secs = seconds%60;
        const time = [hours,minutes,secs].map(n => String(n).padStart(2,"0")).join(":");
        return days > 0 ? days + (days === 1 ? " dzień " : " dni ") + time : time;
    }
    function openCalendarDay(day) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return;
        const [year, month] = day.split("-").map(Number);
        if (calendar.hidden) {
            pendingCalendarDay = day;
            calendarButton.click();
            return;
        }
        selectedDate = day;
        currentMonth = new Date(year, month - 1, 1);
        monthEvents = [];
        meetingDays.clear();
        meetingReady = false;
        renderCalendar();
        loadCalendarEvents();
    }
    document.addEventListener("girls-open-calendar-day", e => openCalendarDay(String(e.detail || "")));
    function makeCountdownCard(event) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "cal-countdown-card";
        card.title = "Pokaż wydarzenie w kalendarzu";
        const name = document.createElement("span");
        name.className = "cal-countdown-name";
        name.textContent = event.title;
        const date = document.createElement("span");
        date.className = "cal-countdown-date";
        date.textContent = event.event_date.split("-").reverse().join(".") + (event.event_time ? " · " + event.event_time.slice(0,5) : "");
        const timer = document.createElement("span");
        timer.className = "cal-countdown-value";
        timer.setAttribute("role","timer");
        timer.setAttribute("aria-live","off");
        card.append(name,date,timer);
        card.onclick = () => openCalendarDay(event.event_date);
        return { card, timer, event };
    }
    function renderCountdowns(now = Date.now()) {
        const today = warsawDay(now);
        const upcoming = countdownRows.filter(event => isUpcoming(event,now,today))
            .sort((a,b) => targetTime(a)-targetTime(b) || a.id.localeCompare(b.id));
        for (const view of countdownViews) {
            const events = upcoming.slice(0, view.limit);
            const signature = JSON.stringify([countdownReady,countdownLoading && !countdownReady,countdownError, events]);
            if (signature !== view.signature) {
                view.signature = signature;
                view.list.replaceChildren();
                view.nodes = events.map(makeCountdownCard);
                for (const node of view.nodes) view.list.append(node.card);
                if (!events.length) {
                    const empty = document.createElement("div");
                    empty.className = "cal-countdown-empty";
                    empty.textContent = countdownLoading && !countdownReady ? "Wczytywanie…" :
                        countdownError && !countdownReady ? "Nie udało się wczytać wydarzeń." :
                        countdownReady ? "Brak nadchodzących wydarzeń do odliczania." : "";
                    if (view.isHome && countdownReady && !countdownError) {
                        const button = document.createElement("button");
                        button.type = "button";
                        button.textContent = "Otwórz kalendarz";
                        button.onclick = () => calendarButton.click();
                        empty.append(document.createElement("br"),button);
                    }
                    view.list.append(empty);
                }
            }
            view.status.textContent = countdownError;
            for (const node of view.nodes) {
                const value = countdownText(node.event, now);
                if (node.timer.textContent !== value) node.timer.textContent = value;
            }
        }
    }

    async function refreshCountdowns() {
        const version = ++countdownVersion;
        countdownLoading = true;
        countdownLastRead = Date.now();
        renderCountdowns();
        try {
            const { data: userData, error: userError } = await window.girlsDb.auth.getUser();
            if (version !== countdownVersion) return;
            if (userError || !userData?.user) throw userError || new Error("Zaloguj się ponownie.");
            const owner = userData.user.id;
            if (countdownUserId && countdownUserId !== owner) {
                countdownRows = [];
                countdownReady = false;
            }
            countdownUserId = owner;
            const today = warsawDay();
            let rows = [];
            for (let offset=0;;offset+=100) {
                const { data,error } = await window.girlsDb.from("calendar_events")
                    .select("id,title,event_date,event_time,countdown_enabled")
                    .eq("countdown_enabled",true)
                    .gte("event_date", today)
                    .order("event_date")
                    .order("event_time", { ascending:true, nullsFirst:true })
                    .order("id")
                    .range(offset,offset+99);
                if (version !== countdownVersion) return;
                if (error) throw error;
                const batch = data || [];
                rows.push(...batch);
                if (batch.length < 100) break;
            }
            if (version !== countdownVersion) return;
            countdownRows = rows.map(row => ({ ...row, countdownTarget: targetTime(row) }));
            countdownReady = true;
            countdownError = "";
        } catch (error) {
            if (version !== countdownVersion) return;
            countdownError = "Błąd odliczania: " + error.message;
        } finally {
            if (version === countdownVersion) {
                countdownLoading = false;
                renderCountdowns();
            }
        }
    }
    function resetCountdowns() {
        ++countdownVersion;
        countdownRows = [];
        countdownUserId = null;
        countdownReady = false;
        countdownLoading = false;
        countdownError = "";
        countdownSaving.clear();
        renderCountdowns();
    }
    setInterval(() => {
        if (document.hidden || !countdownUserId || (home?.hidden && calendar.hidden)) return;
        renderCountdowns();
        if (!countdownLoading && Date.now() - countdownLastRead >= 30000) refreshCountdowns();
    },1000);
    document.addEventListener("visibilitychange", () => {
        if (!document.hidden && countdownUserId && (!home?.hidden || !calendar.hidden)) refreshCountdowns();
    });
    homeButton?.addEventListener("click", refreshCountdowns);

    function dateKey(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return year + "-" + month + "-" + day;
    }

    let currentMonth = new Date();
    currentMonth.setDate(1);

    let selectedDate = dateKey(new Date());

    let monthEvents = [];
    let meetingDays = new Set();
    let meetingReady = false;
    let meetingBusy = false;
    let serverToday = null;
let calendarLoadId = 0;
let calendarUserId = null;

async function loadCalendarEvents() {
    const loadId = ++calendarLoadId;
    const request = calendarRequest;
    meetingReady = false;
    renderMeetingControl();

    const start = dateKey(currentMonth);

    const end = dateKey(new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + 1,
        1
    ));

    try {
        const { data: userData, error: userError } =
            await window.girlsDb.auth.getUser();

        if (userError) throw userError;
        if (!userData.user) throw new Error("Zaloguj się ponownie.");

        const [events, meetings, today] = await Promise.all([
            window.girlsDb.from("calendar_events")
                .select("*")
                .gte("event_date", start)
                .lt("event_date", end)
                .order("event_date")
                .order("event_time"),
            window.girlsDb.from("calendar_meeting_days")
                .select("meeting_date")
                .gte("meeting_date", start)
                .lt("meeting_date", end),
            window.girlsDb.rpc("daily_photo_today")
        ]);

        if (request !== calendarRequest ||
            loadId !== calendarLoadId) return;

        if (events.error) throw events.error;

        calendarUserId = userData.user.id;
        monthEvents = events.data || [];
        meetingDays = new Set((meetings.data || []).map(row => row.meeting_date));
        serverToday = today.data || null;
        meetingReady = !meetings.error && !today.error && !!serverToday;
        renderCalendar();
        if (!meetingReady) {
            meetingStatus.textContent = "Nie udało się wczytać oznaczeń spotkań: " +
                (meetings.error?.message || today.error?.message || "brak daty serwera");
        }

    } catch (error) {
        if (request === calendarRequest &&
            loadId === calendarLoadId) {
            eventStatus.textContent = "Błąd: " + error.message;
        }
    }
}

function renderCalendar() {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const grid = calendar.querySelector("#cal-grid");

    calendar.querySelector("#cal-month").textContent =
        currentMonth.toLocaleDateString("pl-PL", {
            month: "long",
            year: "numeric"
        });

    grid.replaceChildren();

    const firstDay = new Date(year, month, 1);
    const offset = (firstDay.getDay() + 6) % 7;
    const days = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < offset; i++) {
        const empty = document.createElement("div");
        empty.className = "cal-empty";
        grid.appendChild(empty);
    }

    for (let day = 1; day <= days; day++) {
        const key = dateKey(new Date(year, month, day));

        const cell = document.createElement("button");

        cell.type = "button";
        cell.className = "cal-day";
        cell.textContent = day;

        cell.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 4px;
            overflow: hidden;
        `;

        if (key === selectedDate) {
            cell.classList.add("selected");
        }

        if (key === dateKey(new Date())) {
            cell.classList.add("today");
        }

        if (meetingDays.has(key)) {
            const marker = document.createElement("span");
            marker.className = "cal-meeting-tag";
            marker.title = "Odbyło się spotkanie";
            marker.textContent = "♡";
            cell.appendChild(marker);
        }

        const events = monthEvents.filter(
            event => event.event_date === key
        );

        events.slice(0, 3).forEach(event => {
            const tag = document.createElement("span");

            tag.textContent = (event.countdown_enabled ? "⏳ " : "") + event.title;
            tag.title = event.title;

            tag.style.cssText = `
                background: #e9a1ca;
                color: #791648;
                font-size: 10px;
                padding: 3px;
                width: 100%;
                box-sizing: border-box;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                font-weight: normal;
            `;

            cell.appendChild(tag);
        });

        if (events.length > 3) {
            const more = document.createElement("span");
            more.textContent = "+" + (events.length - 3);
            cell.appendChild(more);
        }

        cell.onclick = () => {
            selectedDate = key;
            renderCalendar();
        };

        grid.appendChild(cell);
    }

    while (grid.children.length % 7 !== 0) {
        const empty = document.createElement("div");
        empty.className = "cal-empty";
        grid.appendChild(empty);
    }

    calendar.querySelector("#cal-selected").textContent =
        selectedDate.split("-").reverse().join(".");

    renderMeetingControl();
    syncCountdownInput();

    const dayEvents = calendar.querySelector("#cal-day-events");

    dayEvents.replaceChildren();

    monthEvents
        .filter(event => event.event_date === selectedDate)
        .forEach(event => {
            const row = document.createElement("div");

            row.style.cssText = `
                padding: 8px;
                margin-top: 6px;
                background: #fff0f8;
                border: 1px solid #e6a1c5;
                overflow-wrap: anywhere;
            `;

            row.textContent =
                (event.event_time
                    ? event.event_time.slice(0, 5) + " — "
                    : "") + event.title;
            if (event.countdown_enabled) {
                const badge = document.createElement("div");
                badge.className = "cal-countdown-tag";
                badge.textContent = isUpcoming(event) ? "⏳ Odliczanie włączone" : "⏳ Odliczanie zakończone";
                row.appendChild(badge);
            }
if (event.owner_id === calendarUserId) {
    const actions = document.createElement("div");

    actions.style.cssText = `
        display: flex;
        justify-content: flex-end;
        gap: 5px;
        flex-wrap: wrap;
        margin-top: 6px;
    `;

    function actionButton(label) {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = label;
        button.style.cssText = `
            background: white;
            border: 1px solid #d78ab6;
            color: #c52380;
            font-size: 10px;
            padding: 4px 8px;
            cursor: pointer;
        `;

        return button;
    }

    const edit = actionButton("Edytuj");
    const remove = actionButton("Usuń");
    const countdownToggle = actionButton(event.countdown_enabled ? "⏳ Wyłącz odliczanie" : "⏳ Odliczaj");
    countdownToggle.disabled = countdownSaving.has(event.id) || (!event.countdown_enabled && !isUpcoming(event));
    countdownToggle.setAttribute("aria-pressed", String(!!event.countdown_enabled));
    countdownToggle.onclick = async () => {
        if (countdownToggle.disabled || countdownSaving.has(event.id) || event.owner_id !== calendarUserId) return;
        const request = calendarRequest;
        countdownSaving.add(event.id);
        countdownToggle.disabled = true;
        try {
            const { error } = await window.girlsDb.from("calendar_events")
                .update({ countdown_enabled: !event.countdown_enabled })
                .eq("id", event.id)
                .eq("owner_id", calendarUserId)
                .select("id")
                .single();
            if (error) throw error;
            if (request === calendarRequest) {
                eventStatus.textContent = event.countdown_enabled ? "Odliczanie wyłączone." : "Odliczanie włączone!";
                countdownSaving.delete(event.id);
                await loadCalendarEvents();
            }
            refreshCountdowns();
        } catch (error) {
            if (request === calendarRequest) eventStatus.textContent = "Błąd: " + error.message;
        } finally {
            countdownSaving.delete(event.id);
            countdownToggle.disabled = false;
        }
    };

    edit.onclick = async () => {
        const title = prompt("Nazwa wydarzenia:", event.title);

        if (title === null || !title.trim()) return;

        const day = prompt("Data (RRRR-MM-DD):", event.event_date);

        if (day === null) return;

        const time = prompt(
            "Godzina (GG:MM lub puste pole):",
            event.event_time?.slice(0, 5) || ""
        );

        if (time === null) return;

        const parsedDate = new Date(day + "T00:00:00");

        if (isNaN(parsedDate.getTime()) || dateKey(parsedDate) !== day) {
            alert("Wpisz poprawną datę w formacie RRRR-MM-DD.");
            return;
        }

        if (time && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) {
            alert("Wpisz poprawną godzinę w formacie GG:MM.");
            return;
        }

        const request = calendarRequest;

        const { error } = await window.girlsDb
            .from("calendar_events")
            .update({
                title: title.trim(),
                event_date: day,
                event_time: time || null
            })
            .eq("id", event.id)
            .select("id")
            .single();

        if (error) {
            alert("Błąd: " + error.message);
            return;
        }

        if (request === calendarRequest) {
            await loadCalendarEvents();
        }
        refreshCountdowns();
    };

    remove.onclick = async () => {
        if (!confirm("Usunąć to wydarzenie?")) return;

        const request = calendarRequest;

        const { error } = await window.girlsDb
            .from("calendar_events")
            .delete()
            .eq("id", event.id)
            .select("id")
            .single();

        if (error) {
            alert("Błąd: " + error.message);
            return;
        }

        if (request === calendarRequest) {
            await loadCalendarEvents();
        }
        refreshCountdowns();
    };

    actions.append(countdownToggle, edit, remove);
    row.appendChild(actions);
}
            dayEvents.appendChild(row);
        });
}

function changeMonth(direction) {
    currentMonth.setMonth(
        currentMonth.getMonth() + direction
    );

    selectedDate = dateKey(currentMonth);
    monthEvents = [];
    meetingDays.clear();
    meetingReady = false;

    renderCalendar();
    loadCalendarEvents();
}

    calendar.querySelector("#cal-prev").onclick = () => changeMonth(-1);
    calendar.querySelector("#cal-next").onclick = () => changeMonth(1);
const eventForm = calendar.querySelector("#cal-form");
const eventTitle = calendar.querySelector("#cal-event-title");
const eventTime = calendar.querySelector("#cal-event-time");
const eventAdd = calendar.querySelector("#cal-add");
const eventStatus = calendar.querySelector("#cal-status");
const eventCountdown = calendar.querySelector("#cal-countdown-new");

function syncCountdownInput() {
    const possible = isUpcoming({ event_date: selectedDate, event_time: eventTime.value || null });
    eventCountdown.disabled = eventAdd.disabled || !possible;
    if (!possible) eventCountdown.checked = false;
    eventCountdown.title = possible ? "" : "Można odliczać tylko do nadchodzących wydarzeń.";
}
eventTime.addEventListener("input", syncCountdownInput);

const meetingCheckbox = calendar.querySelector("#cal-meeting-checkbox");
const meetingStatus = calendar.querySelector("#cal-meeting-status");
let calendarRequest = 0;

function renderMeetingControl() {
    meetingCheckbox.checked = meetingDays.has(selectedDate);
    meetingCheckbox.disabled = !meetingReady || meetingBusy || !serverToday || selectedDate > serverToday;
    meetingStatus.textContent = meetingBusy ? "Zapisywanie..." :
        (serverToday && selectedDate > serverToday ? "Spotkanie można oznaczyć po jego odbyciu." : "");
}

meetingCheckbox.addEventListener("change", async () => {
    const day = selectedDate;
    const checked = meetingCheckbox.checked;
    const request = calendarRequest;
    if (!meetingReady || meetingBusy || !serverToday || day > serverToday) {
        renderMeetingControl();
        return;
    }
    meetingBusy = true;
    meetingCheckbox.disabled = true;
    meetingStatus.textContent = "Zapisywanie...";
    let problem = null;
    try {
        const table = window.girlsDb.from("calendar_meeting_days");
        const { error } = checked
            ? await table.insert({ meeting_date: day })
            : await table.delete().eq("meeting_date", day);
        if (error) throw error;
    } catch (error) {
        problem = error.message || "Nie udało się zapisać.";
    } finally {
        meetingBusy = false;
        if (request === calendarRequest && !calendar.hidden) {
            await loadCalendarEvents();
            if (problem && request === calendarRequest) {
                meetingStatus.textContent = "Błąd: " + problem;
            }
        } else if (!calendar.hidden) {
            await loadCalendarEvents();
        }
    }
});

eventForm.addEventListener("submit", async event => {
    event.preventDefault();

    const title = eventTitle.value.trim();
    const day = selectedDate;
    const time = eventTime.value || null;
    const countdown = eventCountdown.checked && isUpcoming({event_date: day, event_time: time});
    const request = calendarRequest;

    if (!title || eventAdd.disabled) return;

    eventAdd.disabled = true;
    eventTitle.disabled = true;
    eventTime.disabled = true;
    eventCountdown.disabled = true;
    eventStatus.textContent = "Zapisywanie...";

    try {
        const { error } = await window.girlsDb
            .from("calendar_events")
            .insert({
                title: title,
                event_date: day,
                event_time: time,
                countdown_enabled: countdown
            });

        if (error) throw error;
        if (request !== calendarRequest) return;

        eventTitle.value = "";
        eventTime.value = "";
        eventCountdown.checked = false;

        eventStatus.textContent = "Wydarzenie dodane! ♡";
        await loadCalendarEvents();
        refreshCountdowns();

    } catch (error) {
        if (request === calendarRequest) {
            eventStatus.textContent = "Błąd: " + error.message;
        }

    } finally {
        if (request === calendarRequest) {
            eventAdd.disabled = false;
            eventTitle.disabled = false;
            eventTime.disabled = false;
            syncCountdownInput();
        }
    }
});
eventAdd.disabled = false;
eventTitle.disabled = false;
eventTime.disabled = false;
    function showCalendar() {
        calendarRequest++;
        calendar.hidden = false;
        notice.hidden = true;
        eventStatus.textContent = "";
        eventForm.reset();
        if (pendingCalendarDay) {
            const [year, month] = pendingCalendarDay.split("-").map(Number);
            selectedDate = pendingCalendarDay;
            currentMonth = new Date(year, month-1, 1);
            pendingCalendarDay = null;
        }
        eventAdd.disabled = false;
        eventTitle.disabled = false;
        eventTime.disabled = false;
        monthEvents = [];
        meetingDays.clear();
        meetingReady = false;
        renderCalendar();
        loadCalendarEvents();
        refreshCountdowns();
    }
    function hideCalendar() {
        calendarRequest++;
        calendarLoadId++;
        calendar.hidden = true;
        calendarUserId = null;
        meetingReady = false;
        meetingDays.clear();
        monthEvents = [];
    }

    calendarButton.addEventListener("click", showCalendar);

    document.querySelectorAll("nav button").forEach(button => {
        if (button !== calendarButton) {
            button.addEventListener("click", hideCalendar);
        }
    });

    window.girlsDb.auth.onAuthStateChange((event, session) => {
        if (!session) {
            hideCalendar();
            resetCountdowns();
            return;
        }
        const owner = session.user?.id;
        if (countdownUserId && owner !== countdownUserId) {
            hideCalendar();
            resetCountdowns();
        }
        if (owner && (event === "INITIAL_SESSION" || event === "SIGNED_IN" || !countdownReady)) {
            const version = countdownVersion;
            setTimeout(() => {
                if (version === countdownVersion) refreshCountdowns();
            }, 0);
        }
    });

})();