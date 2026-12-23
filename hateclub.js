(() => {
    const menuButton = document.querySelector('button[data-page="Hateclub"]');
    const content = document.querySelector("#subpage .panel-content");
    const db = window.girlsDb;
    if (!menuButton || !content || !db) return;

    const notice = content.querySelector(".notice");
    const club = document.createElement("section");
    club.id = "girls-hateclub";
    club.hidden = true;
    club.innerHTML = `
        <form id="hc-form" class="hc-compose" autocomplete="off">
            <strong>Dodaj coś do Hateclubu</strong>
            <label for="hc-title">Czego nie znosisz?</label>
            <input id="hc-title" placeholder="Nazwa rzeczy lub sytuacji"
                maxlength="80" required>
            <label for="hc-description">Opis</label>
            <textarea id="hc-description" placeholder="Dlaczego działa Ci to na nerwy?"
                maxlength="500" rows="3"></textarea>
            <label for="hc-image">Zdjęcie (opcjonalnie)</label>
            <div class="hc-compose-actions">
                <input id="hc-image" type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif">
                <button id="hc-submit" class="hc-primary" type="submit">+ Dodaj post</button>
            </div>
            <p id="hc-status" class="hc-status" role="status" hidden></p>
        </form>
        <div id="hc-feed" aria-label="Wpisy Hateclubu"></div>
        <button id="hc-more" type="button" hidden>Pokaż starsze wpisy</button>
        <dialog class="hc-dialog" id="hc-dialog" aria-label="Zdjęcie wpisu">
            <button type="button" class="hc-close" aria-label="Zamknij zdjęcie">×</button>
            <img id="hc-full-image" alt="Zdjęcie wpisu">
        </dialog>
    `;
    content.appendChild(club);

    const style = document.createElement("style");
    style.textContent = `
        #girls-hateclub { min-width: 0; color: #632344; }
        #girls-hateclub [hidden] { display: none !important; }
        #girls-hateclub .hc-compose {
            display: grid; gap: 8px; border: 1px solid #d79abf;
            background: #fff5fb; padding: 14px; margin-bottom: 16px;
        }
        #girls-hateclub .hc-compose strong {
            color: #a91f72; font-size: 15px; margin-bottom: 2px;
        }
        #girls-hateclub label {
            color: #9e286b; font-size: 12px; font-weight: bold;
        }
        #girls-hateclub input:not([type="file"]), #girls-hateclub textarea {
            width: 100%; min-width: 0; padding: 10px;
            border: 1px solid #ce8cb3; background: white; color: #632344;
            font: inherit; border-radius: 0;
        }
        #girls-hateclub textarea { resize: vertical; min-height: 65px; }
        #girls-hateclub input[type="file"] {
            max-width: 100%; color: #804460; font: inherit; font-size: 12px;
        }
        #girls-hateclub button {
            font: inherit; border: 1px solid #c52380; color: #ad2673;
            background: white; padding: 8px 11px; cursor: pointer;
            border-radius: 0; max-width: 100%;
        }
        #girls-hateclub button:hover { background: #fce2f1; }
        #girls-hateclub button:disabled { opacity: .55; cursor: wait; }
        #girls-hateclub .hc-primary,
        #girls-hateclub .hc-hate[aria-pressed="true"] {
            background: #c52380; color: white; font-weight: bold;
        }
        #girls-hateclub .hc-primary:hover,
        #girls-hateclub .hc-hate[aria-pressed="true"]:hover { background: #a91f72; }
        #girls-hateclub .hc-compose-actions, #girls-hateclub .hc-actions {
            display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
        }
        #girls-hateclub .hc-compose-actions { justify-content: space-between; }
        #girls-hateclub .hc-post {
            background: white; border: 1px solid #d78ab6; margin-bottom: 14px;
        }
        #girls-hateclub .hc-post-head {
            background: #fce5f2; padding: 11px 12px;
            display: flex; gap: 9px; align-items: center;
        }
        #girls-hateclub .hc-avatar {
            width: 38px; height: 38px; display: grid; place-items: center;
            flex: 0 0 38px; overflow: hidden; color: #c52380;
            background: #f7c7e2; border: 1px solid #d78ab6; font-size: 20px;
        }
        #girls-hateclub .hc-avatar img { width: 100%; height: 100%; object-fit: cover; }
        #girls-hateclub .hc-person { flex: 1; min-width: 0; overflow-wrap: anywhere; }
        #girls-hateclub .hc-author { color: #b12475; font-weight: bold; }
        #girls-hateclub .hc-time { color: #946780; font-size: 11px; margin-top: 4px; }
        #girls-hateclub .hc-remove { padding: 4px 9px; flex-shrink: 0; }
        #girls-hateclub .hc-post-body { display: grid; padding: 13px; gap: 11px; }
        #girls-hateclub .hc-post-main {
            display: grid; grid-template-columns: minmax(0, 170px) minmax(0, 1fr);
            align-items: start; gap: 14px;
        }
        #girls-hateclub .hc-post-main.hc-no-image { grid-template-columns: minmax(0, 1fr); }
        #girls-hateclub button.hc-photo {
            display: grid; place-items: center; width: 100%;
            aspect-ratio: 1; padding: 0; overflow: hidden;
            background: #fff0f8; border: 1px solid #d78ab6;
            color: #986a81; font-size: 11px; text-align: center;
        }
        #girls-hateclub .hc-photo img { width: 100%; height: 100%; object-fit: cover; }
        #girls-hateclub .hc-title {
            font-size: 16px; font-weight: bold; color: #ad2673;
            margin: 0 0 7px; overflow-wrap: anywhere;
        }
        #girls-hateclub .hc-description {
            margin: 0; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere;
        }
        #girls-hateclub .hc-comments {
            display: grid; gap: 10px; padding: 11px 13px;
            background: #fff5fb; border-top: 1px dotted #d78ab6;
        }
        #girls-hateclub .hc-comment {
            padding-bottom: 8px; border-bottom: 1px dotted #e6a1c5; line-height: 1.55;
            overflow-wrap: anywhere;
        }
        #girls-hateclub .hc-replies { margin: 8px 0 0 8px; padding-left: 9px; border-left: 2px solid var(--gst-border,#e6a1c5); }
        #girls-hateclub .hc-reply { background: var(--gst-surface,#fff); padding: 8px; margin: 5px 0; border: 1px solid var(--gst-border,#e6a1c5); border-radius: var(--gst-s-card-r,0px); }
        #girls-hateclub .hc-reply-button { margin-top: 6px; font-size: 12px; }
        #girls-hateclub .hc-reply-form { margin: 8px 0 0 8px; flex-wrap: wrap; }
        #girls-hateclub .hc-reply-form input { flex-basis: 100%; }
        #girls-hateclub .hc-comment-head { display: flex; align-items: flex-start; gap: 8px; }
        #girls-hateclub .hc-comment-head .hc-person { flex: 1; }
        #girls-hateclub .hc-comment p { margin: 5px 0 0; white-space: pre-wrap; }
        #girls-hateclub .hc-comment-form { display: flex; gap: 7px; align-items: center; }
        #girls-hateclub .hc-comment-form input { flex: 1; }
        #girls-hateclub .hc-comment-form button { flex-shrink: 0; }
        #girls-hateclub .hc-status {
            margin: 0; color: #a51f6b; font-size: 12px; line-height: 1.5;
            overflow-wrap: anywhere;
        }
        #girls-hateclub .hc-empty { color: #946780; margin: 10px 0; font-size: 12px; }
        #girls-hateclub .hc-dialog {
            width: fit-content; max-width: 92vw; max-height: 90vh; padding: 10px;
            border: 1px solid #d78ab6; background: white;
        }
        #girls-hateclub .hc-dialog::backdrop { background: rgba(41, 12, 31, .75); }
        #girls-hateclub .hc-dialog img {
            display: block; max-width: min(80vw, 1000px); max-height: 78vh;
            object-fit: contain; margin-top: 7px;
        }
        #girls-hateclub .hc-close { display: block; margin-left: auto; padding: 5px 11px; }
        @media (max-width: 550px) {
            #girls-hateclub .hc-post-main { grid-template-columns: minmax(0, 1fr); }
            #girls-hateclub button.hc-photo { max-width: 250px; }
            #girls-hateclub .hc-compose-actions { align-items: flex-start; flex-direction: column; }
            #girls-hateclub .hc-comment-form { flex-wrap: wrap; }
            #girls-hateclub .hc-comment-form input { flex-basis: 100%; }
        }
    `;
    document.head.appendChild(style);

    const form = club.querySelector("#hc-form");
    const titleInput = club.querySelector("#hc-title");
    const descriptionInput = club.querySelector("#hc-description");
    const imageInput = club.querySelector("#hc-image");
    const submit = club.querySelector("#hc-submit");
    const status = club.querySelector("#hc-status");
    const feed = club.querySelector("#hc-feed");
    const more = club.querySelector("#hc-more");
    const dialog = club.querySelector("#hc-dialog");
    const fullImage = club.querySelector("#hc-full-image");
    const storage = db.storage.from("hateclub-images");
    const extensions = {
        "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif"
    };
    const timeFormat = new Intl.DateTimeFormat("pl-PL", {
        timeZone: "Europe/Warsaw", day: "numeric", month: "long", year: "numeric",
        hour: "2-digit", minute: "2-digit"
    });

    let active = false;
    let epoch = 0;
    let fetchRequest = 0;
    let viewerId = null;
    let timer = null;
    let busy = false;
    let limit = 30;
    let fingerprint = "";
    let media = new Map();
    const opened = new Set();
    const drafts = new Map();
    const replyDrafts = new Map(), replyOpened = new Set();

    function el(tag, className = "", value = null) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (value !== null) node.textContent = value;
        return node;
    }

    function button(text, className = "", label = "") {
        const node = el("button", className, text);
        node.type = "button";
        if (label) {
            node.setAttribute("aria-label", label);
            node.title = label;
        }
        return node;
    }

    function feedback(node, message) {
        node.textContent = message || "";
        node.hidden = !message;
    }

    function alive(token) {
        return active && token === epoch;
    }

    function setComposerDisabled(value) {
        [titleInput, descriptionInput, imageInput, submit].forEach(node => {
            node.disabled = value;
        });
    }

    function validPath(userId, path) {
        const prefix = userId + "/";
        return typeof path === "string" && path.startsWith(prefix) &&
            /^[0-9a-f-]{36}\.(jpg|png|webp|gif)$/.test(path.slice(prefix.length));
    }

    function timestamp(value) {
        const date = new Date(value);
        return isNaN(date.getTime()) ? "" : timeFormat.format(date);
    }

    function resetMedia() {
        for (const entry of media.values()) {
            if (entry.url) URL.revokeObjectURL(entry.url);
        }
        media.clear();
        media = new Map();
    }

    // Pobieranie prywatnych zdjęć przy użyciu zalogowanej sesji.
    async function mediaUrl(bucket, path, token) {
        if (!alive(token) || !path) return null;
        const key = bucket + ":" + path;
        const cache = media;
        if (cache.has(key)) return cache.get(key).promise;
        const entry = { url: null, promise: null };
        cache.set(key, entry);
        entry.promise = (async () => {
            try {
                const { data: file, error } = await db.storage.from(bucket).download(path);
                if (error) throw error;
                if (!alive(token) || cache !== media || cache.get(key) !== entry) return null;
                entry.url = URL.createObjectURL(file);
                return entry.url;
            } catch (error) {
                cache.delete(key);
                console.warn("Hateclub: błąd pobierania zdjęcia", error);
                return null;
            }
        })();
        return entry.promise;
    }

    function dropPostImage(path) {
        const key = "hateclub-images:" + path;
        const entry = media.get(key);
        if (entry?.url) URL.revokeObjectURL(entry.url);
        media.delete(key);
    }

    function closePhoto() {
        if (dialog.open) dialog.close();
        fullImage.removeAttribute("src");
    }
    dialog.querySelector(".hc-close").onclick = closePhoto;
    dialog.addEventListener("close", () => fullImage.removeAttribute("src"));
    dialog.addEventListener("click", event => {
        if (event.target === dialog) closePhoto();
    });

    function avatar(member, token) {
        const box = el("div", "hc-avatar", "♡");
        if (!member?.avatar_path || !member.avatar_path.startsWith(member.id + "/")) {
            return box;
        }
        mediaUrl("avatars", member.avatar_path, token).then(url => {
            if (!url || !alive(token) || !box.isConnected) return;
            const image = el("img");
            image.alt = "";
            image.src = url;
            box.replaceChildren(image);
        });
        return box;
    }

    function postPhoto(post, token) {
        const photo = button("Wczytywanie zdjęcia…", "hc-photo", "Powiększ zdjęcie");
        photo.disabled = true;
        if (!validPath(post.author_id, post.image_path)) {
            photo.textContent = "Zdjęcie niedostępne";
            return photo;
        }
        mediaUrl("hateclub-images", post.image_path, token).then(url => {
            if (!alive(token) || !photo.isConnected) return;
            if (!url) {
                photo.textContent = "Zdjęcie niedostępne";
                return;
            }
            const image = el("img");
            image.alt = post.title;
            image.src = url;
            photo.replaceChildren(image);
            photo.disabled = false;
            photo.onclick = () => {
                fullImage.src = url;
                if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
            };
        });
        return photo;
    }

    async function mutate(token, control, note, operation) {
        if (!alive(token) || busy || !viewerId) return false;
        busy = true;
        control.disabled = true;
        feedback(note, "");
        try {
            const message = await operation();
            if (alive(token)) {
                await loadFeed(token, false);
                if (message) feedback(status, message);
            }
            return true;
        } catch (error) {
            if (alive(token)) feedback(note, "Błąd: " + (error.message || String(error)));
            return false;
        } finally {
            if (alive(token)) {
                busy = false;
                control.disabled = false;
            }
        }
    }

    function makeComment(comment, post, people, token, note, children = [], isReply = false) {
        const row = el("div", "hc-comment" + (isReply ? " hc-reply" : ""));
        const head = el("div", "hc-comment-head");
        const author = el("div", "hc-person");
        author.append(
            el("div", "hc-author", people.get(comment.author_id)?.nickname || "Usunięty profil"),
            el("div", "hc-time", timestamp(comment.created_at))
        );
        head.appendChild(author);
        if (comment.author_id === viewerId || post.author_id === viewerId) {
            const remove = button("×", "hc-remove", "Usuń komentarz");
            remove.onclick = () => {
                if (!confirm(isReply ? "Usunąć tę odpowiedź?" : "Usunąć ten komentarz wraz z odpowiedziami?")) return;
                mutate(token, remove, note, async () => {
                    const { data, error } = await db.from("hateclub_comments")
                        .delete().eq("id", comment.id).select("id").maybeSingle();
                    if (error) throw error;
                    if (!data) throw new Error("Komentarz nie jest już dostępny.");
                });
            };
            head.appendChild(remove);
        }
        row.append(head, el("p", "", comment.content));
        if (!isReply) {
            const replyButton = button("↳ Odpowiedz");
            replyButton.className = "hc-reply-button";
            const replyForm = el("form", "hc-comment-form hc-reply-form");
            replyForm.hidden = !replyOpened.has(comment.id);
            replyButton.setAttribute("aria-expanded", String(!replyForm.hidden));
            const input = el("input");
            input.placeholder = "Odpowiedz " + (people.get(comment.author_id)?.nickname || "na komentarz") + "…";
            input.maxLength = 500;
            input.required = true;
            input.setAttribute("aria-label", "Odpowiedź na komentarz");
            input.value = replyDrafts.get(comment.id) || "";
            input.oninput = () => replyDrafts.set(comment.id, input.value);
            const send = button("Wyślij", "hc-primary");
            send.type = "submit";
            const cancel = button("Anuluj");
            function toggle(open) {
                replyForm.hidden = !open;
                replyButton.setAttribute("aria-expanded", String(open));
                if (open) { replyOpened.add(comment.id); input.focus(); }
                else replyOpened.delete(comment.id);
            }
            cancel.onclick = () => toggle(false);
            replyButton.onclick = () => toggle(replyForm.hidden);
            replyForm.append(input, send, cancel);
            replyForm.onsubmit = event => {
                event.preventDefault();
                const content = input.value.trim();
                if (!content || content.length > 500) return;
                mutate(token, send, note, async () => {
                    const { error } = await db.from("hateclub_comments")
                        .insert({post_id: post.id, reply_to: comment.id, content});
                    if (error) throw error;
                    if (alive(token)) {
                        if (input.value.trim() === content) {
                            replyDrafts.delete(comment.id);
                            replyOpened.delete(comment.id);
                            input.value = "";
                        }
                        opened.add(post.id);
                    }
                });
            };
            row.append(replyButton);
            if (children.length) {
                const list = el("div", "hc-replies");
                for (const child of children) list.append(makeComment(child, post, people, token, note, [], true));
                row.append(list);
            }
            row.append(replyForm);
        }
        return row;
    }

    function makePost(post, comments, reactions, people, token) {
        const card = el("article", "hc-post");
        const head = el("div", "hc-post-head");
        const member = people.get(post.author_id);
        const person = el("div", "hc-person");
        person.append(
            el("div", "hc-author", member?.nickname || "Usunięty profil"),
            el("div", "hc-time", timestamp(post.created_at))
        );
        head.append(avatar(member, token), person);

        const body = el("div", "hc-post-body");
        const layout = el("div", "hc-post-main" + (post.image_path ? "" : " hc-no-image"));
        if (post.image_path) layout.appendChild(postPhoto(post, token));
        const details = el("div");
        details.appendChild(el("h3", "hc-title", post.title));
        if (post.description) details.appendChild(el("p", "hc-description", post.description));
        layout.appendChild(details);

        const note = el("p", "hc-status");
        note.setAttribute("role", "status");
        note.hidden = true;
        if (post.author_id === viewerId) {
            const remove = button("×", "hc-remove", "Usuń post");
            remove.onclick = () => {
                if (!confirm("Usunąć post wraz z komentarzami i reakcjami?")) return;
                mutate(token, remove, note, async () => {
                    const { data, error } = await db.from("hateclub_posts")
                        .delete().eq("id", post.id).select("id").maybeSingle();
                    if (error) throw error;
                    if (!data) throw new Error("Post nie jest już dostępny.");
                    if (alive(token)) {
                        drafts.delete(post.id);
                        opened.delete(post.id);
                    }
                    if (validPath(post.author_id, post.image_path)) {
                        try {
                            const { error: imageError } = await storage.remove([post.image_path]);
                            if (imageError) throw imageError;
                        } catch {
                            return "Post usunięto, ale nie udało się usunąć pliku zdjęcia.";
                        } finally {
                            if (alive(token)) dropPostImage(post.image_path);
                        }
                    }
                    return "Post usunięto.";
                });
            };
            head.appendChild(remove);
        }

        const actions = el("div", "hc-actions");
        const hated = reactions.some(reaction => reaction.owner_id === viewerId);
        const hate = button("💀 Hate · " + reactions.length, "hc-hate");
        hate.setAttribute("aria-pressed", String(hated));
        hate.title = hated ? "Cofnij reakcję Hate" : "Dodaj reakcję Hate";
        hate.onclick = () => mutate(token, hate, note, async () => {
            if (hated) {
                const { error } = await db.from("hateclub_reactions")
                    .delete().eq("post_id", post.id).eq("owner_id", viewerId);
                if (error) throw error;
            } else {
                const { error } = await db.from("hateclub_reactions").insert({ post_id: post.id });
                if (error && error.code !== "23505") throw error;
            }
        });

        const commentsButton = button("💬 Komentarze · " + comments.length);
        commentsButton.setAttribute("aria-expanded", String(opened.has(post.id)));
        actions.append(hate, commentsButton);
        body.append(layout, actions, note);

        const discussion = el("div", "hc-comments");
        discussion.hidden = !opened.has(post.id);
        const commentNote = el("p", "hc-status");
        commentNote.setAttribute("role", "status");
        commentNote.hidden = true;
        const commentIds = new Set(comments.map(comment => comment.id));
        const grouped = new Map();
        for (const comment of comments) if (comment.reply_to) {
            if (!grouped.has(comment.reply_to)) grouped.set(comment.reply_to, []);
            grouped.get(comment.reply_to).push(comment);
        }
        for (const comment of comments) {
            if (!comment.reply_to) discussion.appendChild(makeComment(comment, post, people, token, commentNote, grouped.get(comment.id) || []));
            else if (!commentIds.has(comment.reply_to)) {
                const child = makeComment(comment, post, people, token, commentNote, [], true);
                child.prepend(el("small", "", "Odpowiedź na niedostępny komentarz"));
                discussion.append(child);
            }
        }
        const commentForm = el("form", "hc-comment-form");
        const input = el("input");
        input.placeholder = "Napisz komentarz…";
        input.maxLength = 500;
        input.required = true;
        input.setAttribute("aria-label", "Napisz komentarz");
        input.value = drafts.get(post.id) || "";
        input.oninput = () => drafts.set(post.id, input.value);
        const send = button("Wyślij", "hc-primary");
        send.type = "submit";
        commentForm.append(input, send);
        commentForm.onsubmit = event => {
            event.preventDefault();
            const content = input.value.trim();
            if (!content) return;
            mutate(token, send, commentNote, async () => {
                const { error } = await db.from("hateclub_comments")
                    .insert({ post_id: post.id, content });
                if (error) throw error;
                // Zachowaj tekst dopisany w trakcie zapisywania wcześniejszego komentarza.
                if (alive(token)) {
                    if (input.value.trim() === content) {
                        drafts.delete(post.id);
                        input.value = "";
                    }
                    opened.add(post.id);
                }
            });
        };
        discussion.append(commentForm, commentNote);
        commentsButton.onclick = () => {
            if (discussion.hidden) {
                opened.add(post.id);
                discussion.hidden = false;
            } else {
                opened.delete(post.id);
                discussion.hidden = true;
            }
            commentsButton.setAttribute("aria-expanded", String(!discussion.hidden));
        };
        card.append(head, body, discussion);
        return card;
    }

    async function loadFeed(token, silent) {
        if (!alive(token) || !viewerId) return;
        const request = ++fetchRequest;
        try {
            const postsResult = await db.from("hateclub_posts")
                .select("id, author_id, title, description, image_path, created_at")
                .order("created_at", { ascending: false }).order("id", { ascending: false })
                .range(0, limit);
            if (!alive(token) || request !== fetchRequest) return;
            if (postsResult.error) throw postsResult.error;
            const hasMore = postsResult.data.length > limit;
            const posts = postsResult.data.slice(0, limit);
            const ids = posts.map(post => post.id);

            const [membersResult, commentsResult, reactionsResult] = await Promise.all([
                db.from("profiles").select("id, nickname, avatar_path"),
                ids.length
                    ? db.from("hateclub_comments").select("id, post_id, author_id, content, created_at, reply_to")
                        .in("post_id", ids).order("created_at", { ascending: true })
                    : Promise.resolve({ data: [], error: null }),
                ids.length
                    ? db.from("hateclub_reactions").select("post_id, owner_id")
                        .in("post_id", ids).order("owner_id", { ascending: true })
                    : Promise.resolve({ data: [], error: null })
            ]);
            if (!alive(token) || request !== fetchRequest) return;
            for (const result of [membersResult, commentsResult, reactionsResult]) {
                if (result.error) throw result.error;
            }
            const nextFingerprint = JSON.stringify([
                posts, membersResult.data, commentsResult.data, reactionsResult.data, hasMore
            ]);
            if (silent && (nextFingerprint === fingerprint || busy || feed.contains(document.activeElement))) return;
            more.hidden = !hasMore;
            fingerprint = nextFingerprint;
            const people = new Map(membersResult.data.map(member => [member.id, member]));
            const cards = posts.map(post => makePost(
                post,
                commentsResult.data.filter(comment => comment.post_id === post.id),
                reactionsResult.data.filter(reaction => reaction.post_id === post.id),
                people, token
            ));
            feed.replaceChildren(...(cards.length
                ? cards : [el("p", "hc-empty", "Nie dodano jeszcze żadnych postów.")]));
        } catch (error) {
            if (!alive(token) || request !== fetchRequest) return;
            if (silent) {
                console.warn("Hateclub: odświeżanie", error);
                return;
            }
            fingerprint = "";
            feedback(status, "Nie udało się wczytać wpisów: " + error.message);
            if (!feed.querySelector(".hc-post")) {
                const retry = button("Spróbuj ponownie");
                retry.onclick = () => loadFeed(token, false);
                feed.replaceChildren(retry);
            }
        }
    }

    async function validateImage(file) {
        if (!extensions[file.type]) throw new Error("Wybierz JPG, PNG, WEBP lub GIF.");
        if (file.size > 5 * 1024 * 1024) throw new Error("Zdjęcie może mieć maksymalnie 5 MB.");
        const url = URL.createObjectURL(file);
        try {
            const image = new Image();
            image.src = url;
            await image.decode();
        } catch {
            throw new Error("Nie udało się odczytać obrazu.");
        } finally {
            URL.revokeObjectURL(url);
        }
    }

    form.onsubmit = async event => {
        event.preventDefault();
        const token = epoch;
        if (!alive(token) || busy || !viewerId) return;
        const owner = viewerId;
        const title = titleInput.value.trim();
        const description = descriptionInput.value.trim();
        const file = imageInput.files[0];
        if (!title) {
            feedback(status, "Wpisz nazwę rzeczy lub sytuacji.");
            return;
        }
        busy = true;
        setComposerDisabled(true);
        feedback(status, file ? "Przesyłanie zdjęcia…" : "Dodawanie postu…");
        let path = null;
        let published = false;
        try {
            if (file) {
                await validateImage(file);
                if (!alive(token)) return;
                path = owner + "/" + crypto.randomUUID() + "." + extensions[file.type];
                const { error } = await storage.upload(path, file, {
                    contentType: file.type, upsert: false
                });
                if (error) throw error;
                if (!alive(token)) throw new Error("Przerwano dodawanie postu.");
            }
            const { error } = await db.from("hateclub_posts").insert({
                title, description, image_path: path
            });
            if (error) throw error;
            published = true;
            if (alive(token)) {
                form.reset();
                feedback(status, "Dodano post! ♡");
                await loadFeed(token, false);
            }
        } catch (error) {
            if (path && !published) {
                try {
                    const { data: existing, error: checkError } = await db.from("hateclub_posts")
                        .select("id").eq("image_path", path).maybeSingle();
                    if (!checkError && !existing) await storage.remove([path]);
                } catch {
                    // Nie usuwaj pliku przy niepewnym stanie zapisu.
                }
            }
            if (alive(token)) feedback(status, "Nie udało się dodać postu: " + error.message);
        } finally {
            if (alive(token)) {
                busy = false;
                setComposerDisabled(false);
            }
        }
    };

    function hide() {
        active = false;
        epoch++;
        fetchRequest++;
        viewerId = null;
        busy = false;
        if (timer !== null) clearInterval(timer);
        timer = null;
        closePhoto();
        resetMedia();
        drafts.clear();
        replyDrafts.clear();
        replyOpened.clear();
        opened.clear();
        club.hidden = true;
        feed.replaceChildren();
        form.reset();
        more.hidden = true;
        feedback(status, "");
    }

    async function show() {
        hide();
        active = true;
        const token = epoch;
        limit = 30;
        fingerprint = "";
        if (notice) notice.hidden = true;
        club.hidden = false;
        feed.textContent = "Wczytywanie…";
        setComposerDisabled(true);
        try {
            const { data, error } = await db.auth.getUser();
            if (!alive(token)) return;
            if (error) throw error;
            if (!data?.user) throw new Error("Zaloguj się ponownie.");
            viewerId = data.user.id;
            await loadFeed(token, false);
            if (!alive(token)) return;
            setComposerDisabled(false);
            timer = setInterval(() => {
                if (alive(token) && !busy && !dialog.open &&
                    document.visibilityState === "visible" &&
                    !feed.contains(document.activeElement)) {
                    loadFeed(token, true);
                }
            }, 20000);
        } catch (error) {
            if (alive(token)) {
                feed.textContent = "";
                feedback(status, "Błąd: " + error.message);
            }
        }
    }

    more.onclick = () => {
        if (!active || busy) return;
        limit += 30;
        loadFeed(epoch, false);
    };
    menuButton.addEventListener("click", show);
    document.querySelectorAll("nav button").forEach(other => {
        if (other !== menuButton) other.addEventListener("click", hide);
    });
    db.auth.onAuthStateChange((event, session) => {
        if (!session || (viewerId && session.user?.id !== viewerId)) hide();
    });
})();
