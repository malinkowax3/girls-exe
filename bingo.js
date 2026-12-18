(() => {
    const bingoButton = document.querySelector(
        'button[data-page="Bingo roku"]'
    );

    const content = document.querySelector("#subpage .panel-content");
    const notice = content.querySelector(".notice");

    const bingo = document.createElement("section");

    bingo.id = "girls-bingo";
    bingo.hidden = true;

    content.appendChild(bingo);

    const style = document.createElement("style");

    style.textContent = `
        .bingo-grid {
            display: grid;
            grid-template-columns: repeat(5, minmax(0, 1fr));
            gap: 6px;
            max-width: 750px;
            margin: auto;
        }

        .bingo-cell {
            aspect-ratio: 1;
            min-width: 0;
            min-height: 0;
            display: flex;
            flex-direction: column;
            background: white;
            border: 1px solid #d78ab6;
            box-sizing: border-box;
            overflow: hidden;
        }

        .bingo-cell.done {
            background: #f3add5;
            border-color: #c52380;
        }

        .bingo-task {
            flex: 1;
            min-height: 0;
            width: 100%;
            border: none;
            background: transparent;
            color: #a52169;
            font-family: inherit;
            font-size: clamp(10px, 1.3vw, 13px);
            padding: 5px;
            cursor: pointer;
            overflow-wrap: anywhere;
            overflow: auto;
        }

        .bingo-task.empty {
            color: #e6a1c5;
            font-size: 24px;
        }

        .bingo-actions {
            display: flex;
            justify-content: center;
            gap: 4px;
            padding-bottom: 4px;
        }

        .bingo-small-button {
            background: transparent;
            border: 0;
            color: #c52380;
            cursor: pointer;
            font-size: 13px;
            padding: 2px 6px;
        }
    `;

    document.head.appendChild(style);

    let requestId = 0;

    async function showBingo() {
        const request = ++requestId;

        bingo.hidden = false;
        notice.hidden = true;
        bingo.textContent = "Wczytywanie...";

        try {
            const { data: items, error } = await window.girlsDb
                .from("bingo_board")
                .select("*")
                .order("position");

            if (request !== requestId) return;
            if (error) throw error;

            bingo.replaceChildren();

            const grid = document.createElement("div");
            grid.className = "bingo-grid";

            for (let position = 1; position <= 25; position++) {
                const item = items.find(
                    entry => entry.position === position
                );

                const cell = document.createElement("div");
                cell.className = "bingo-cell";

                const task = document.createElement("button");

                task.type = "button";
                task.className = "bingo-task";
                task.textContent = item ? item.title : "+";

                if (!item) {
                    task.classList.add("empty");
                    task.setAttribute("aria-label", "Dodaj zadanie");
                } else {
                    task.title = item.title;
                    task.setAttribute("aria-pressed", String(item.done));
                }

                if (item?.done) {
                    cell.classList.add("done");
                }

                cell.appendChild(task);

                async function runOperation(operation, success) {
                    const buttons = cell.querySelectorAll("button");

                    buttons.forEach(button => button.disabled = true);

                    try {
                        const { data, error } = await operation();

                        if (error) throw error;

                        if (request === requestId) {
                            await success(data);
                        }

                    } catch (error) {
                        if (request === requestId) {
                            alert("Błąd: " + error.message);
                        }
                    } finally {
                        buttons.forEach(button => button.disabled = false);
                    }
                }

                task.onclick = async () => {
                    if (!item) {
                        const title = prompt("Wpisz zadanie do bingo:");

                        if (title === null || !title.trim()) return;

                        await runOperation(
                            () => window.girlsDb
                                .from("bingo_board")
                                .insert({
                                    position: position,
                                    title: title.trim()
                                }),
                            showBingo
                        );

                        return;
                    }

                    await runOperation(
                        () => window.girlsDb
                            .from("bingo_board")
                            .update({ done: !item.done })
                            .eq("position", position)
                            .eq("created_at", item.created_at)
                            .select("done")
                            .single(),

                        data => {
                            item.done = data.done;

                            cell.classList.toggle("done", item.done);

                            task.setAttribute(
                                "aria-pressed",
                                String(item.done)
                            );
                        }
                    );
                };

                if (item) {
                    const actions = document.createElement("div");
                    actions.className = "bingo-actions";

                    const edit = document.createElement("button");
                    edit.type = "button";
                    edit.className = "bingo-small-button";
                    edit.textContent = "✎";
                    edit.title = "Edytuj";
                    edit.setAttribute("aria-label", "Edytuj pole");

                    edit.onclick = async () => {
                        const title = prompt("Zmień zadanie:", item.title);

                        if (title === null || !title.trim()) return;

                        await runOperation(
                            () => window.girlsDb
                                .from("bingo_board")
                                .update({ title: title.trim() })
                                .eq("position", position)
                                .eq("created_at", item.created_at)
                                .select("position")
                                .single(),
                            showBingo
                        );
                    };

                    const remove = document.createElement("button");

                    remove.type = "button";
                    remove.className = "bingo-small-button";
                    remove.textContent = "×";
                    remove.title = "Usuń";
                    remove.setAttribute("aria-label", "Usuń pole");

                    remove.onclick = async () => {
                        if (!confirm("Wyczyścić to pole?")) return;

                        await runOperation(
                            () => window.girlsDb
                                .from("bingo_board")
                                .delete()
                                .eq("position", position)
                                .eq("created_at", item.created_at)
                                .select("position")
                                .single(),
                            showBingo
                        );
                    };

                    actions.append(edit, remove);
                    cell.appendChild(actions);
                }

                grid.appendChild(cell);
            }

            bingo.appendChild(grid);

        } catch (error) {
            if (request === requestId) {
                bingo.textContent = "Błąd: " + error.message;
            }
        }
    }

    function hideBingo() {
        requestId++;
        bingo.hidden = true;
        bingo.replaceChildren();
    }

    bingoButton.addEventListener("click", showBingo);

    document.querySelectorAll("nav button").forEach(button => {
        if (button !== bingoButton) {
            button.addEventListener("click", hideBingo);
        }
    });

    window.girlsDb.auth.onAuthStateChange((event, session) => {
        if (!session) hideBingo();
    });

})();