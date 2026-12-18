(() => {
    const quotesButton = document.querySelector(
        'button[data-page="Cytaty"]'
    );

    const content = document.querySelector("#subpage .panel-content");
    const notice = content.querySelector(".notice");

    const quotes = document.createElement("section");

    quotes.id = "girls-quotes";
    quotes.hidden = true;

    content.appendChild(quotes);

    const style = document.createElement("style");

    style.textContent = `
        .quote-row, #quote-form {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(80px, 25%) auto;
            align-items: center;
            gap: 10px;
            padding: 10px 0;
        }

        .quote-row {
            border-bottom: 1px dotted #e6a1c5;
        }

        .quote-text {
            overflow-wrap: anywhere;
        }

        .quote-speaker {
            color: #c52380;
            font-weight: bold;
            overflow-wrap: anywhere;
        }

        .quote-remove {
            background: white;
            border: 1px solid #d78ab6;
            color: #c52380;
            font-size: 11px;
            padding: 4px 8px;
            cursor: pointer;
        }

        #quote-form input {
            min-width: 0;
            padding: 8px;
            border: 1px solid #d78ab6;
            background: #fff5fa;
            font: inherit;
        }

        #quote-add {
            border: 0;
            background: #c52380;
            color: white;
            padding: 9px 12px;
            cursor: pointer;
        }

        #quote-status {
            font-size: 11px;
            color: #c52380;
        }
    `;

    document.head.appendChild(style);

    quotes.innerHTML = `
        <div id="quote-list"></div>

        <form id="quote-form">
            <input id="quote-text"
                   placeholder="Wpisz cytat..."
                   maxlength="500"
                   required>

            <input id="quote-speaker"
                   placeholder="Kto powiedział?"
                   maxlength="100">

            <button type="submit" id="quote-add">
                + Dodaj
            </button>
        </form>

        <div id="quote-status"></div>
    `;

    const list = quotes.querySelector("#quote-list");
    const form = quotes.querySelector("#quote-form");
    const text = quotes.querySelector("#quote-text");
    const speaker = quotes.querySelector("#quote-speaker");
    const add = quotes.querySelector("#quote-add");
    const status = quotes.querySelector("#quote-status");

    let requestId = 0;

    async function showQuotes() {
        const request = ++requestId;

        quotes.hidden = false;
        notice.hidden = true;
        list.textContent = "Wczytywanie...";
        status.textContent = "";
        add.disabled = true;

        try {
            const { data: entries, error } = await window.girlsDb
                .from("quotes")
                .select("*")
                .order("created_at", { ascending: false });

            if (request !== requestId) return;
            if (error) throw error;

            list.replaceChildren();

            entries.forEach(entry => {
                const row = document.createElement("div");
                row.className = "quote-row";

                const quote = document.createElement("span");
                quote.className = "quote-text";
                quote.textContent = entry.content;

                const author = document.createElement("span");
                author.className = "quote-speaker";
                author.textContent = entry.speaker;

                const remove = document.createElement("button");
                remove.type = "button";
                remove.className = "quote-remove";
                remove.textContent = "Usuń";

                remove.onclick = async () => {
                    if (!confirm("Usunąć ten cytat?")) return;

                    const { error } = await window.girlsDb
                        .from("quotes")
                        .delete()
                        .eq("id", entry.id)
                        .select("id")
                        .single();

                    if (request !== requestId) return;

                    if (error) {
                        status.textContent = "Błąd: " + error.message;
                    } else {
                        showQuotes();
                    }
                };

                row.append(quote, author, remove);
                list.appendChild(row);
            });

            if (!entries.length) {
                list.textContent = "Nie ma jeszcze żadnych cytatów.";
            }

            add.disabled = false;

        } catch (error) {
            if (request === requestId) {
                list.textContent = "Błąd: " + error.message;
            }
        }
    }

    form.onsubmit = async event => {
        event.preventDefault();

        if (!text.value.trim() || add.disabled) return;

        const request = requestId;

        add.disabled = true;

        const { error } = await window.girlsDb
            .from("quotes")
            .insert({
                content: text.value.trim(),
                speaker: speaker.value.trim()
            });

        if (request !== requestId) return;

        if (error) {
            status.textContent = "Błąd: " + error.message;
            add.disabled = false;
            return;
        }

        form.reset();
        showQuotes();
    };

    function hideQuotes() {
        requestId++;
        quotes.hidden = true;
        list.replaceChildren();
        form.reset();
        status.textContent = "";
    }

    quotesButton.addEventListener("click", showQuotes);

    document.querySelectorAll("nav button").forEach(button => {
        if (button !== quotesButton) {
            button.addEventListener("click", hideQuotes);
        }
    });

    window.girlsDb.auth.onAuthStateChange((event, session) => {
        if (!session) hideQuotes();
    });

})();