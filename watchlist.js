(() => {
    const button = document.querySelector(
        'button[data-page="Watchlist"]'
    );

    const content = document.querySelector("#subpage .panel-content");
    const notice = content.querySelector(".notice");
    const db = window.girlsDb;

    const watchlist = document.createElement("section");

    watchlist.id = "girls-watchlist";
    watchlist.hidden = true;

    content.appendChild(watchlist);

    const style = document.createElement("style");

    style.textContent = `
        #girls-watchlist .watch-form {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: 8px;
            margin-bottom: 20px;
        }

        #girls-watchlist input:not([type="checkbox"]) {
            width: 100%;
            min-width: 0;
            box-sizing: border-box;
            padding: 10px;
            border: 1px solid #d78ab6;
            background: #fff5fa;
            color: #632344;
            font: inherit;
        }

        #girls-watchlist button {
            background: #c52380;
            color: white;
            border: 1px solid #c52380;
            padding: 8px 12px;
            cursor: pointer;
            font: inherit;
        }

        #girls-watchlist button:disabled {
            opacity: 0.5;
            cursor: wait;
        }

        .watch-buttons {
            grid-column: 1 / -1;
            display: flex;
            gap: 8px;
        }

        .watch-item {
            display: grid;
            grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr) auto;
            gap: 12px;
            align-items: center;
            padding: 15px 8px;
            border-bottom: 1px dotted #e6a1c5;
            overflow-wrap: anywhere;
        }

        .watch-title {
            color: #c52380;
            font-weight: bold;
        }

        .watch-author {
            color: #9c778a;
            font-size: 11px;
            margin-top: 5px;
        }

        .watch-platform a {
            color: #c52380;
        }

        .watch-actions {
            display: flex;
            gap: 5px;
        }

        #girls-watchlist .watch-actions button {
            background: white;
            color: #c52380;
            padding: 5px 9px;
        }

        #girls-watchlist input[type="checkbox"] {
            accent-color: #c52380;
            width: 18px;
            height: 18px;
            cursor: pointer;
        }

        .watch-done {
            opacity: 0.6;
        }

        .watch-done .watch-title {
            text-decoration: line-through;
        }

        .watch-status {
            color: #c52380;
        }

        .watch-status:empty {
            display: none;
        }

        @media (max-width: 650px) {
            .watch-item {
                grid-template-columns: auto minmax(0, 1fr);
                gap: 8px;
            }

            .watch-platform,
            .watch-actions {
                grid-column: 2;
            }
        }
    `;

    document.head.appendChild(style);

    let request = 0;

    function hideWatchlist() {
        request++;
        watchlist.hidden = true;
        watchlist.replaceChildren();
    }

    function renderWatchlist(items, profiles, currentRequest) {
        watchlist.innerHTML = `
            <form class="watch-form">
                <input
                    id="watch-title"
                    placeholder="Tytuł filmu / serialu"
                    aria-label="Tytuł filmu lub serialu"
                    maxlength="200"
                    required
                >

                <input
                    id="watch-platform"
                    placeholder="Platforma lub link"
                    aria-label="Platforma lub link"
                    maxlength="2000"
                >

                <div class="watch-buttons">
                    <button type="submit" id="watch-save">
                        + Dodaj do listy
                    </button>

                    <button type="button" id="watch-cancel" hidden>
                        Anuluj
                    </button>
                </div>
            </form>

            <p class="watch-status" role="status"></p>

            <div class="watch-items"></div>
        `;

        const form = watchlist.querySelector("form");
        const titleInput = document.getElementById("watch-title");
        const platformInput = document.getElementById("watch-platform");
        const saveButton = document.getElementById("watch-save");
        const cancelButton = document.getElementById("watch-cancel");
        const list = watchlist.querySelector(".watch-items");
        const status = watchlist.querySelector(".watch-status");

        let editingId = null;
        let busy = false;

        const names = new Map(
            profiles.map(profile => [profile.id, profile.nickname])
        );

        async function change(query) {
            if (busy) return false;

            busy = true;
            status.textContent = "";

            watchlist.querySelectorAll("button, input")
                .forEach(element => element.disabled = true);

            try {
                const { error } = await query;

                if (error) throw error;

                if (currentRequest === request) {
                    await showWatchlist();
                }

                return true;

            } catch (error) {
                status.textContent = "Błąd: " + error.message;
                return false;

            } finally {
                busy = false;

                if (currentRequest === request) {
                    watchlist.querySelectorAll("button, input")
                        .forEach(element => element.disabled = false);
                }
            }
        }

        function resetForm() {
            editingId = null;
            form.reset();
            saveButton.textContent = "+ Dodaj do listy";
            cancelButton.hidden = true;
        }

        cancelButton.onclick = resetForm;

        form.onsubmit = async event => {
            event.preventDefault();

            const title = titleInput.value.trim();
            const platform = platformInput.value.trim();

            if (!title) {
                status.textContent = "Wpisz tytuł.";
                return;
            }

            if (editingId) {
                await change(
                    db.from("watchlist_items")
                        .update({ title, platform })
                        .eq("id", editingId)
                        .select("id")
                        .single()
                );

            } else {
                await change(
                    db.from("watchlist_items")
                        .insert({ title, platform })
                        .select("id")
                        .single()
                );
            }
        };

        if (!items.length) {
            list.textContent = "Nie dodano jeszcze żadnych filmów ani seriali.";
            return;
        }

        items.forEach(item => {
            const row = document.createElement("div");

            row.className = "watch-item";

            if (item.watched) {
                row.classList.add("watch-done");
            }

            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";
            checkbox.checked = item.watched;
            checkbox.setAttribute("aria-label", "Obejrzane: " + item.title);

            checkbox.onchange = async () => {
                const success = await change(
                    db.from("watchlist_items")
                        .update({ watched: checkbox.checked })
                        .eq("id", item.id)
                        .select("id")
                        .single()
                );

                if (!success) {
                    checkbox.checked = item.watched;
                }
            };

            const details = document.createElement("div");
            const title = document.createElement("div");

            title.className = "watch-title";
            title.textContent = item.title;

            const author = document.createElement("div");

            author.className = "watch-author";
            author.textContent = "Dodano przez: " +
                (names.get(item.created_by) || "Usunięty profil");

            details.append(title, author);

            const platform = document.createElement("div");

            platform.className = "watch-platform";
            platform.textContent = item.platform || "—";

            try {
                const url = new URL(item.platform);

                if (
                    ["https:", "http:"].includes(url.protocol) &&
                    !url.username &&
                    !url.password
                ) {
                    const link = document.createElement("a");

                    link.href = url.href;
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                    link.textContent = "Otwórz link ↗";

                    platform.replaceChildren(link);
                }

            } catch (error) {
                // Zwykła nazwa platformy, nie link.
            }

            const actions = document.createElement("div");

            actions.className = "watch-actions";

            const edit = document.createElement("button");

            edit.type = "button";
            edit.textContent = "✎";
            edit.title = "Edytuj";

            edit.onclick = () => {
                editingId = item.id;

                titleInput.value = item.title;
                platformInput.value = item.platform || "";

                saveButton.textContent = "Zapisz ♡";
                cancelButton.hidden = false;

                form.scrollIntoView({ block: "nearest" });
                titleInput.focus();
            };

            const remove = document.createElement("button");

            remove.type = "button";
            remove.textContent = "×";
            remove.title = "Usuń";

            remove.onclick = async () => {
                if (!confirm("Usunąć tę pozycję z watchlisty?")) return;

                await change(
                    db.from("watchlist_items")
                        .delete()
                        .eq("id", item.id)
                        .select("id")
                        .single()
                );
            };

            actions.append(edit, remove);
            row.append(checkbox, details, platform, actions);
            list.appendChild(row);
        });
    }

    async function showWatchlist() {
        const currentRequest = ++request;

        watchlist.hidden = false;
        notice.hidden = true;
        watchlist.textContent = "Wczytywanie...";

        try {
            const { data: userData, error: userError } =
                await db.auth.getUser();

            if (userError) throw userError;

            if (!userData?.user) {
                throw new Error("Zaloguj się ponownie.");
            }

            if (currentRequest !== request) return;

            const [items, profiles] = await Promise.all([
                db.from("watchlist_items")
                    .select("*")
                    .order("watched", { ascending: true })
                    .order("created_at", { ascending: false }),

                db.from("profiles")
                    .select("id, nickname")
            ]);

            if (currentRequest !== request) return;

            if (items.error) throw items.error;
            if (profiles.error) throw profiles.error;

            renderWatchlist(
                items.data,
                profiles.data,
                currentRequest
            );

        } catch (error) {
            if (currentRequest === request) {
                watchlist.textContent = "Błąd: " + error.message;
            }
        }
    }

    button.addEventListener("click", showWatchlist);

    document.querySelectorAll("nav button").forEach(other => {
        if (other !== button) {
            other.addEventListener("click", hideWatchlist);
        }
    });

    db.auth.onAuthStateChange((event, session) => {
        if (!session) hideWatchlist();
    });

})();