(() => {
    const meetingsButton = document.querySelector(
        'button[data-page="Spotkania"]'
    );

    const content = document.querySelector("#subpage .panel-content");
    const notice = content.querySelector(".notice");

    const meetings = document.createElement("section");

    meetings.id = "girls-meetings";
    meetings.hidden = true;

    content.appendChild(meetings);

    const style = document.createElement("style");

    style.textContent = `
        #girls-meetings {
            border: 1px solid #d78ab6;
            background: white;
        }

        #meeting-list {
            padding: 12px;
        }

        .meeting-row {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 12px 0;
            border-bottom: 1px dotted #e6a1c5;
        }

        .meeting-name {
            flex: 1;
            cursor: pointer;
            overflow-wrap: anywhere;
        }

        .meeting-row input[type="checkbox"] {
            accent-color: #c52380;
            width: 16px;
            height: 16px;
            cursor: pointer;
        }

        #meeting-form {
            display: flex;
            gap: 8px;
            padding: 12px;
        }

        #meeting-input {
            flex: 1;
            min-width: 0;
            padding: 8px;
            border: 1px solid #d78ab6;
            background: #fff5fa;
            font: inherit;
        }

        #meeting-add {
            border: 0;
            padding: 8px 12px;
            background: #c52380;
            color: white;
            cursor: pointer;
        }

        .meeting-delete {
            background: white;
            color: #c52380;
            border: 1px solid #d78ab6;
            font-size: 10px;
            padding: 4px 7px;
            cursor: pointer;
        }

        #meeting-status {
            padding: 0 12px;
            font-size: 11px;
            color: #c52380;
        }
    `;

    document.head.appendChild(style);

    meetings.innerHTML = `
        <div class="panel-title">
            Co możemy porobić no glue no borax
        </div>

        <div id="meeting-list"></div>

        <form id="meeting-form">
            <input
                id="meeting-input"
                placeholder="Nowy pomysł..."
                maxlength="200"
                required
            >

            <button type="submit" id="meeting-add">
                + Dodaj
            </button>
        </form>

        <div id="meeting-status"></div>
    `;

    const list = meetings.querySelector("#meeting-list");
    const form = meetings.querySelector("#meeting-form");
    const input = meetings.querySelector("#meeting-input");
    const add = meetings.querySelector("#meeting-add");
    const status = meetings.querySelector("#meeting-status");

    let requestId = 0;
    let currentUserId = null;

    async function showMeetings() {
        const request = ++requestId;

        meetings.hidden = false;
        notice.hidden = true;
        list.textContent = "Wczytywanie...";
        status.textContent = "";
        add.disabled = true;

        try {
            const { data: userData, error: userError } =
                await window.girlsDb.auth.getUser();

            if (userError) throw userError;
            if (!userData.user) throw new Error("Zaloguj się ponownie.");

            const { data: ideas, error } = await window.girlsDb
                .from("meeting_ideas")
                .select("*")
                .order("created_at");

            if (request !== requestId) return;
            if (error) throw error;

            currentUserId = userData.user.id;

            list.replaceChildren();

            ideas.forEach(idea => {
                const row = document.createElement("div");
                row.className = "meeting-row";

                const name = document.createElement("label");
                name.className = "meeting-name";
                name.textContent = idea.title;
                name.htmlFor = "idea-" + idea.id;

                const check = document.createElement("input");
                check.type = "checkbox";
                check.id = "idea-" + idea.id;
                check.checked = idea.done;

                function updateAppearance() {
                    name.style.textDecoration =
                        check.checked ? "line-through" : "none";

                    name.style.opacity =
                        check.checked ? "0.5" : "1";
                }

                updateAppearance();

                check.onchange = async () => {
                    check.disabled = true;

                    const { error } = await window.girlsDb
                        .from("meeting_ideas")
                        .update({ done: check.checked })
                        .eq("id", idea.id);

                    if (request !== requestId) return;

                    if (error) {
                        check.checked = idea.done;
                        status.textContent = "Błąd: " + error.message;
                    } else {
                        idea.done = check.checked;
                        status.textContent = "";
                    }

                    updateAppearance();
                    check.disabled = false;
                };

                row.appendChild(name);

                if (idea.owner_id === currentUserId ||
                    idea.owner_id === null) {

                    const remove = document.createElement("button");

                    remove.type = "button";
                    remove.className = "meeting-delete";
                    remove.textContent = "Usuń";

                    remove.onclick = async () => {
                        if (!confirm("Usunąć ten pomysł?")) return;

                        const { error } = await window.girlsDb
                            .from("meeting_ideas")
                            .delete()
                            .eq("id", idea.id)
                            .select("id")
                            .single();

                        if (request !== requestId) return;

                        if (error) {
                            status.textContent = "Błąd: " + error.message;
                        } else {
                            await showMeetings();
                        }
                    };

                    row.appendChild(remove);
                }

                row.appendChild(check);
                list.appendChild(row);
            });

            add.disabled = false;

        } catch (error) {
            if (request === requestId) {
                list.textContent = "Błąd: " + error.message;
            }
        }
    }

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const title = input.value.trim();
        const request = requestId;

        if (!title || add.disabled) return;

        add.disabled = true;

        const { error } = await window.girlsDb
            .from("meeting_ideas")
            .insert({ title: title });

        if (request !== requestId) return;

        if (error) {
            status.textContent = "Błąd: " + error.message;
            add.disabled = false;
            return;
        }

        input.value = "";
        await showMeetings();
    });

    function hideMeetings() {
        requestId++;
        currentUserId = null;
        meetings.hidden = true;
        list.replaceChildren();
        input.value = "";
        status.textContent = "";
    }

    meetingsButton.addEventListener("click", showMeetings);

    document.querySelectorAll("nav button").forEach(button => {
        if (button !== meetingsButton) {
            button.addEventListener("click", hideMeetings);
        }
    });

    window.girlsDb.auth.onAuthStateChange((event, session) => {
        if (!session) hideMeetings();
    });

})();