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
        placeholder="Nazwa spotkania"
        maxlength="150"
        required
        style="flex:1;min-width:120px;padding:8px;border:1px solid #d78ab6;background:#fff5fa;"
    >

    <input
        id="cal-event-time"
        type="time"
        aria-label="Godzina spotkania (opcjonalnie)"
        style="padding:8px;border:1px solid #d78ab6;background:#fff5fa;"
    >

    <button
        type="submit"
        id="cal-add"
        disabled
        style="background:#c52380;color:white;border:0;padding:8px 12px;cursor:pointer;"
    >
        + Dodaj spotkanie
    </button>
</form>

<div id="cal-status" style="color:#c52380;font-size:12px;margin-top:8px;"></div>
    `;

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

            tag.textContent = event.title;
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
if (event.owner_id === calendarUserId) {
    const actions = document.createElement("div");

    actions.style.cssText = `
        display: flex;
        justify-content: flex-end;
        gap: 5px;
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

    edit.onclick = async () => {
        const title = prompt("Nazwa spotkania:", event.title);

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
    };

    remove.onclick = async () => {
        if (!confirm("Usunąć to spotkanie?")) return;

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
    };

    actions.append(edit, remove);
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
    const request = calendarRequest;

    if (!title || eventAdd.disabled) return;

    eventAdd.disabled = true;
    eventTitle.disabled = true;
    eventTime.disabled = true;
    eventStatus.textContent = "Zapisywanie...";

    try {
        const { error } = await window.girlsDb
            .from("calendar_events")
            .insert({
                title: title,
                event_date: day,
                event_time: time
            });

        if (error) throw error;
        if (request !== calendarRequest) return;

        eventTitle.value = "";
        eventTime.value = "";

        eventStatus.textContent = "Spotkanie dodane! ♡";
        await loadCalendarEvents();

    } catch (error) {
        if (request === calendarRequest) {
            eventStatus.textContent = "Błąd: " + error.message;
        }

    } finally {
        if (request === calendarRequest) {
            eventAdd.disabled = false;
            eventTitle.disabled = false;
            eventTime.disabled = false;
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
        eventAdd.disabled = false;
        eventTitle.disabled = false;
        eventTime.disabled = false;
        monthEvents = [];
        meetingDays.clear();
        meetingReady = false;
        renderCalendar();
        loadCalendarEvents();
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
        if (!session) hideCalendar();
    });

})();