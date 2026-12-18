(() => {
    const arcadeButton = document.querySelector(
        'button[data-page="Arcade"]'
    );

    const content = document.querySelector("#subpage .panel-content");
    const notice = content.querySelector(".notice");

    const arcade = document.createElement("section");

    arcade.id = "girls-arcade";
    arcade.hidden = true;

    content.appendChild(arcade);

    const style = document.createElement("style");

    style.textContent = `
        .arcade-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
            gap: 12px;
        }

        .arcade-card {
            min-height: 120px;
            min-width: 0;
            display: flex;
            flex-direction: column;
            background: linear-gradient(white, #ffe5f3);
            border: 1px solid #d78ab6;
            text-align: center;
        }

        .arcade-link {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 5px;
            padding: 14px;
            color: #a52169;
            font-weight: bold;
            text-decoration: none;
            overflow-wrap: anywhere;
        }

        .arcade-link:hover {
            background: #f9d5e9;
        }

        .arcade-play {
            font-size: 11px;
            font-weight: normal;
        }

        .arcade-new {
            min-height: 120px;
            border: 2px dashed #d78ab6;
            background: #fff8fc;
            color: #c52380;
            font: inherit;
            font-weight: bold;
            cursor: pointer;
        }

        .arcade-actions {
            display: flex;
            justify-content: center;
            gap: 5px;
            padding: 6px;
        }

        .arcade-actions button {
            background: white;
            border: 1px solid #d78ab6;
            color: #c52380;
            font-size: 10px;
            padding: 4px 8px;
            cursor: pointer;
        }
    `;

    document.head.appendChild(style);

    let requestId = 0;

    function safeUrl(value) {
        const url = new URL(value.trim());

        if (url.protocol !== "https:" ||
            url.username || url.password) {
            throw new Error("Link musi być poprawnym adresem HTTPS.");
        }

        return url.href;
    }

    async function saveGame(game = null) {
        const request = requestId;

        const title = prompt(
            "Nazwa gry:",
            game?.title || ""
        );

        if (title === null || !title.trim()) return;

        const link = prompt(
            "Link do gry:",
            game?.url || ""
        );

        if (link === null) return;

        try {
            const values = {
                title: title.trim(),
                url: safeUrl(link)
            };

            const result = game
                ? await window.girlsDb.from("arcade_games")
                    .update(values)
                    .eq("id", game.id)
                    .select("id")
                    .single()

                : await window.girlsDb.from("arcade_games")
                    .insert(values);

            if (result.error) throw result.error;

            if (request === requestId) {
                showArcade();
            }

        } catch (error) {
            if (request === requestId) {
                alert("Błąd: " + error.message);
            }
        }
    }

    async function showArcade() {
        const request = ++requestId;

        arcade.hidden = false;
        notice.hidden = true;
        arcade.textContent = "Wczytywanie...";

        try {
            const { data: games, error } = await window.girlsDb
                .from("arcade_games")
                .select("*")
                .order("created_at");

            if (request !== requestId) return;
            if (error) throw error;

            arcade.replaceChildren();

            const grid = document.createElement("div");
            grid.className = "arcade-grid";

            const add = document.createElement("button");

            add.type = "button";
            add.className = "arcade-new";
            add.textContent = "+ Nowa gra";
            add.onclick = () => saveGame();

            grid.appendChild(add);

            games.forEach(game => {
                const card = document.createElement("div");
                card.className = "arcade-card";

                const link = document.createElement("a");
                link.className = "arcade-link";
                link.textContent = "🎮 " + game.title;

                try {
                    link.href = safeUrl(game.url);
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                } catch (error) {
                    link.removeAttribute("href");
                }

                const play = document.createElement("span");
                play.className = "arcade-play";
                play.textContent = "Zagraj ↗";

                link.appendChild(play);

                const actions = document.createElement("div");
                actions.className = "arcade-actions";

                const edit = document.createElement("button");
                edit.type = "button";
                edit.textContent = "Edytuj";
                edit.onclick = () => saveGame(game);

                const remove = document.createElement("button");
                remove.type = "button";
                remove.textContent = "Usuń";

                remove.onclick = async () => {
                    if (!confirm("Usunąć grę z Arcade?")) return;

                    const { error } = await window.girlsDb
                        .from("arcade_games")
                        .delete()
                        .eq("id", game.id)
                        .select("id")
                        .single();

                    if (request !== requestId) return;

                    if (error) {
                        alert("Błąd: " + error.message);
                    } else {
                        showArcade();
                    }
                };

                actions.append(edit, remove);
                card.append(link, actions);

                grid.appendChild(card);
            });

            arcade.appendChild(grid);

        } catch (error) {
            if (request === requestId) {
                arcade.textContent = "Błąd: " + error.message;
            }
        }
    }

    function hideArcade() {
        requestId++;
        arcade.hidden = true;
        arcade.replaceChildren();
    }

    arcadeButton.addEventListener("click", showArcade);

    document.querySelectorAll("nav button").forEach(button => {
        if (button !== arcadeButton) {
            button.addEventListener("click", hideArcade);
        }
    });

    window.girlsDb.auth.onAuthStateChange((event, session) => {
        if (!session) hideArcade();
    });

})();