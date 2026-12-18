(() => {
    const wishlistButton = document.querySelector(
        'button[data-page="Wishlist"]'
    );

    const content = document.querySelector("#subpage .panel-content");
    const notice = content.querySelector(".notice");

    const wishlist = document.createElement("section");

    wishlist.id = "girls-wishlist";
    wishlist.hidden = true;

    content.appendChild(wishlist);

    const style = document.createElement("style");

    style.textContent = `
        .wish-box {
            border: 1px solid #d78ab6;
            background: white;
            margin-bottom: 15px;
        }

        .wish-list {
            padding: 12px;
        }

        .wish-item {
            padding: 10px 0;
            border-bottom: 1px dotted #e6a1c5;
            overflow-wrap: anywhere;
        }

        .wish-link {
            color: #c52380;
            font-size: 11px;
        }

        .wish-empty {
            color: #a87995;
            font-style: italic;
            font-size: 12px;
        }
    `;

    document.head.appendChild(style);

    let wishlistRequest = 0;
    let wishlistUserId = null;

    function renderWishlists(profiles, items) {
        wishlist.replaceChildren();

        profiles.forEach(profile => {
            const box = document.createElement("div");
            box.className = "wish-box";

            const title = document.createElement("div");
            title.className = "panel-title";
            title.textContent = "🎁 " + profile.nickname;

            const list = document.createElement("div");
            list.className = "wish-list";

            const wishes = items.filter(
                item => item.owner_id === profile.id
            );

            if (wishes.length === 0) {
                const empty = document.createElement("div");
                empty.className = "wish-empty";
                empty.textContent = "Lista jest jeszcze pusta.";
                list.appendChild(empty);
            }

            wishes.forEach(item => {
                const row = document.createElement("div");
                row.className = "wish-item";

                const description = document.createElement("div");
                description.textContent = item.description;

                row.appendChild(description);

                if (item.url) {
                    try {
                        const url = new URL(item.url);

                        if (["https:", "http:"].includes(url.protocol)) {
                            const link = document.createElement("a");
                            link.className = "wish-link";
                            link.textContent = "Otwórz link ↗";
                            link.href = url.href;
                            link.target = "_blank";
                            link.rel = "noopener noreferrer";

                            row.appendChild(link);
                        }
                    } catch (error) {
                        console.error(error);
                    }
                }
if (profile.id === wishlistUserId) {
    const actions = document.createElement("div");

    actions.style.cssText = `
        display: flex;
        justify-content: flex-end;
        gap: 5px;
        margin-top: 5px;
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

    edit.addEventListener("click", async () => {
        const description = prompt(
            "Zmień opis prezentu:",
            item.description
        );

        if (description === null) return;

        const link = prompt(
            "Zmień link (może być pusty):",
            item.url || ""
        );

        if (link === null) return;
        if (!description.trim() && !link.trim()) return;

        const request = wishlistRequest;

        try {
            let url = null;

            if (link.trim()) {
                const parsed = new URL(link.trim());

                if (!["https:", "http:"].includes(parsed.protocol)) {
                    throw new Error("Niepoprawny link.");
                }

                url = parsed.href;
            }

            const { error } = await window.girlsDb
                .from("wishlist_items")
                .update({
                    description: description.trim(),
                    url: url
                })
                .eq("id", item.id)
                .select("id")
                .single();

            if (error) throw error;

            if (request === wishlistRequest) {
                await showWishlist();
            }

        } catch (error) {
            alert("Błąd: " + error.message);
        }
    });

    remove.addEventListener("click", async () => {
        if (!confirm("Usunąć ten prezent z wishlisty?")) return;

        const request = wishlistRequest;

        try {
            const { error } = await window.girlsDb
                .from("wishlist_items")
                .delete()
                .eq("id", item.id)
                .select("id")
                .single();

            if (error) throw error;

            if (request === wishlistRequest) {
                await showWishlist();
            }

        } catch (error) {
            alert("Błąd: " + error.message);
        }
    });

    actions.append(edit, remove);
    row.appendChild(actions);
}
                list.appendChild(row);
            });
if (profile.id === wishlistUserId) {
    const form = document.createElement("form");

    form.style.cssText = `
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 12px;
    `;

    form.innerHTML = `
        <input
            name="description"
            placeholder="Nazwa lub opis prezentu"
            maxlength="500"
            style="flex:1 1 180px;min-width:0;padding:8px;border:1px solid #d78ab6;background:#fff5fa;"
        >

        <input
            name="url"
            type="url"
            placeholder="Link (opcjonalnie)"
            maxlength="2048"
            style="flex:1 1 180px;min-width:0;padding:8px;border:1px solid #d78ab6;background:#fff5fa;"
        >

        <button
            type="submit"
            style="background:#c52380;color:white;border:0;padding:8px 12px;cursor:pointer;"
        >
            + Dodaj
        </button>

        <div class="wish-status"
             style="width:100%;font-size:11px;color:#c52380;"
             hidden></div>
    `;

    const description = form.querySelector('[name="description"]');
    const urlInput = form.querySelector('[name="url"]');
    const button = form.querySelector("button");
    const status = form.querySelector(".wish-status");

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const text = description.value.trim();
        const rawUrl = urlInput.value.trim();
        const request = wishlistRequest;

        if (!text && !rawUrl) return;

        button.disabled = true;
        status.hidden = true;

        try {
            let url = null;

            if (rawUrl) {
                const parsed = new URL(rawUrl);

                if (!["https:", "http:"].includes(parsed.protocol)) {
                    throw new Error("Wpisz poprawny link do strony.");
                }

                url = parsed.href;
            }

            const { error } = await window.girlsDb
                .from("wishlist_items")
                .insert({
                    description: text,
                    url: url
                });

            if (error) throw error;

            if (request === wishlistRequest) {
                await showWishlist();
            }

        } catch (error) {
            status.hidden = false;
            status.textContent = "Błąd: " + error.message;

        } finally {
            button.disabled = false;
        }
    });

    list.appendChild(form);
}
            box.append(title, list);
            wishlist.appendChild(box);
        });
    }

    async function showWishlist() {
        const request = ++wishlistRequest;

        wishlist.hidden = false;
        notice.hidden = true;
        wishlist.textContent = "Wczytywanie...";

        try {
            const { data: userData, error: userError } =
                await window.girlsDb.auth.getUser();

            if (userError) throw userError;
            if (!userData.user) throw new Error("Zaloguj się ponownie.");

            if (request !== wishlistRequest) return;

            wishlistUserId = userData.user.id;

            const [profiles, wishes] = await Promise.all([
                window.girlsDb.from("profiles")
                    .select("id, nickname")
                    .order("nickname"),

                window.girlsDb.from("wishlist_items")
                    .select("*")
                    .order("created_at", { ascending: false })
            ]);

            if (request !== wishlistRequest) return;
            if (profiles.error) throw profiles.error;
            if (wishes.error) throw wishes.error;

            renderWishlists(profiles.data, wishes.data);

        } catch (error) {
            if (request === wishlistRequest) {
                wishlist.textContent = "Błąd: " + error.message;
            }
        }
    }

    function hideWishlist() {
        wishlistRequest++;
        wishlistUserId = null;
        wishlist.hidden = true;
        wishlist.replaceChildren();
    }

    wishlistButton.addEventListener("click", showWishlist);

    document.querySelectorAll("nav button").forEach(button => {
        if (button !== wishlistButton) {
            button.addEventListener("click", hideWishlist);
        }
    });

    window.girlsDb.auth.onAuthStateChange((event, session) => {
        if (!session) hideWishlist();
    });

})();