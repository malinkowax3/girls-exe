(() => {
    "use strict";
    const db = window.girlsDb;
    const searchButton = document.querySelector('nav button[data-page="Szukaj"]');
    const page = document.querySelector("#subpage .panel-content");
    if (!db || !searchButton || !page) return;

    const notice = page.querySelector(".notice");
    const root = document.createElement("section");
    root.id = "girls-search";
    root.hidden = true;
    page.append(root);

    const style = document.createElement("style");
    style.textContent = `
        #girls-search {
            --gs-panel: var(--gst-surface, #fff);
            --gs-tint: var(--gst-tint, #fff5fa);
            --gs-accent: var(--gst-accent, #c52380);
            --gs-accenttext: var(--gst-accenttext, #a5206c);
            --gs-border: var(--gst-border, #d78ab6);
            --gs-text: var(--gst-text, #632344);
            --gs-muted: var(--gst-muted, #89647a);
            color: var(--gs-text); min-width: 0;
        }
        #girls-search [hidden] { display: none !important; }
        #girls-search .gs-form {
            border: 1px solid var(--gs-border); background: var(--gs-tint);
            padding: 14px; margin-bottom: 14px;
        }
        #girls-search .gs-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 12px; }
        #girls-search .gs-wide { grid-column: 1 / -1; }
        #girls-search label { display: flex; flex-direction: column; min-width: 0; gap: 6px; font-weight: bold; color: var(--gs-accenttext); }
        #girls-search input, #girls-search select {
            width: 100%; min-width: 0; max-width: 100%; box-sizing: border-box;
            font: inherit; font-weight: normal; color: var(--gs-text);
            background: var(--gs-panel); border: 1px solid var(--gs-border); padding: 10px;
            border-radius: 0;
        }
        #girls-search .gs-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; margin-top: 12px; }
        #girls-search button {
            border: 1px solid var(--gs-accent); padding: 8px 13px;
            color: var(--gs-accenttext); background: var(--gs-panel); font: inherit; cursor: pointer;
        }
        #girls-search button.gs-primary { background: var(--gs-accent); color: var(--gst-onaccent, white); font-weight: bold; }
        #girls-search button:disabled { opacity: .6; cursor: default; }
        #girls-search .gs-status { color: var(--gs-muted); font-size: 12px; margin: 10px 0; overflow-wrap: anywhere; }
        #girls-search .gs-result { border: 1px solid var(--gs-border); background: var(--gs-panel); margin-bottom: 10px; min-width: 0; }
        #girls-search .gs-result-header { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 12px; background: var(--gs-tint); padding: 9px 12px; overflow-wrap: anywhere; }
        #girls-search .gs-kind { color: var(--gs-accenttext); font-weight: bold; }
        #girls-search .gs-meta { color: var(--gs-muted); font-size: 11px; }
        #girls-search .gs-date { margin-left: auto; }
        #girls-search .gs-result-body { padding: 12px; min-width: 0; }
        #girls-search .gs-result-text { white-space: pre-wrap; overflow-wrap: anywhere; line-height: 1.6; margin: 0; }
        #girls-search .gs-speaker { font-weight: bold; color: var(--gs-accenttext); margin-top: 7px; overflow-wrap: anywhere; }
        #girls-search mark { background: var(--gst-mid,#f9d5e9); color: var(--gs-text); font-weight: bold; padding: 0; }
        #girls-search .gs-photos { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(150px,100%),1fr)); gap: 8px; margin-top: 8px; }
        #girls-search .gs-photos img { display: block; width: 100%; max-height: 360px; object-fit: contain; border: 1px solid var(--gs-border); background: var(--gs-tint); cursor: zoom-in; }
        #girls-search .gs-voice { margin-top: 9px; }
        #girls-search .gs-voice audio { display: block; width: min(320px,100%); max-width: 100%; margin-top: 7px; }
        #girls-search .gs-photo-dialog { border: 1px solid var(--gs-accent); padding: 10px; background: var(--gs-panel); max-width: 92vw; max-height: 90vh; }
        #girls-search .gs-photo-dialog::backdrop { background: rgba(41,12,31,.65); }
        #girls-search .gs-photo-dialog img { display: block; max-width: 84vw; max-height: 76vh; object-fit: contain; margin-top: 8px; }
        #girls-search .gs-photo-dialog button { display: block; margin-left: auto; }
        @media (max-width: 560px) {
            #girls-search .gs-grid { gap: 9px; }
            #girls-search .gs-form { padding: 10px; }
            #girls-search .gs-date { margin-left: 0; }
            #girls-search .gs-result-body { padding: 10px; }
            #girls-search input, #girls-search select { padding: 8px; }
        }
        @media (max-width: 350px) { #girls-search .gs-grid { grid-template-columns: minmax(0,1fr); } }
    `;
    document.head.append(style);

    root.innerHTML = `
        <form class="gs-form" id="gs-form">
            <div class="gs-grid">
                <label class="gs-wide">Szukana fraza
                    <input type="search" id="gs-query" maxlength="160" placeholder="Słowo lub fragment tekstu…">
                </label>
                <label>Gdzie szukać?
                    <select id="gs-source">
                        <option value="all">Wszystkie</option>
                        <option value="chat">Wiadomości</option>
                        <option value="posts">Tablica</option>
                        <option value="quotes">Cytaty</option>
                    </select>
                </label>
                <label>Dodane przez
                    <select id="gs-author"><option value="">Wszystkie</option></select>
                </label>
                <label>Od
                    <input type="date" id="gs-from">
                </label>
                <label>Do
                    <input type="date" id="gs-to">
                </label>
            </div>
            <div class="gs-actions">
                <button type="submit" class="gs-primary" id="gs-submit" disabled>🔎 Szukaj</button>
                <button type="button" id="gs-clear">Wyczyść filtry</button>
            </div>
        </form>
        <div id="gs-status" class="gs-status" role="status" aria-live="polite"></div>
        <div id="gs-results"></div>
        <button type="button" id="gs-more" hidden>Załaduj więcej</button>
        <dialog class="gs-photo-dialog" id="gs-photo" aria-label="Powiększone zdjęcie">
            <button type="button" id="gs-photo-close" aria-label="Zamknij zdjęcie">×</button>
            <img id="gs-photo-full" alt="Powiększone zdjęcie">
        </dialog>
    `;
    const get = id => root.querySelector("#" + id);
    const form = get("gs-form"), input = get("gs-query"), source = get("gs-source");
    const author = get("gs-author"), from = get("gs-from"), to = get("gs-to");
    const submit = get("gs-submit"), clear = get("gs-clear"), more = get("gs-more");
    const status = get("gs-status"), results = get("gs-results");
    const photoDialog = get("gs-photo"), photoFull = get("gs-photo-full");
    const tables = {
        chat: { table: "chat_messages", author: "author_id", label: "💌 Wiadomość",
            fields: "id,author_id,content,created_at,image_path,image_removed,voice_path,voice_duration_ms,voice_removed", bucket: "chat-images" },
        posts: { table: "posts", author: "author_id", label: "💬 Post",
            fields: "id,author_id,content,created_at,image_paths", bucket: "post-images" },
        quotes: { table: "quotes", author: "created_by", label: "💭 Cytat",
            fields: "id,created_by,content,speaker,created_at" }
    };
    const PAGE_SIZE = 20;
    const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    let sessionVersion = 0, searchVersion = 0, userId = null, active = null;
    let profileNames = new Map(), shown = 0;
    let urls = new Set();

    function element(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }
    function closePhoto() {
        if (photoDialog.open) photoDialog.close();
        photoFull.removeAttribute("src");
    }
    get("gs-photo-close").onclick = closePhoto;
    photoDialog.addEventListener("close", () => photoFull.removeAttribute("src"));
    photoDialog.addEventListener("click", event => { if (event.target === photoDialog) closePhoto(); });

    function clearResults() {
        ++searchVersion;
        active = null;
        shown = 0;
        closePhoto();
        results.querySelectorAll("audio").forEach(audio => {
            audio.pause();
            audio.removeAttribute("src");
            audio.load();
        });
        for (const url of urls) URL.revokeObjectURL(url);
        urls = new Set();
        results.replaceChildren();
        more.hidden = true;
        more.disabled = false;
        submit.disabled = !userId;
        status.textContent = "";
    }
    function validRun(run) {
        return !root.hidden && !!userId && run === active && run.version === searchVersion;
    }
    // Date fields represent local calendar dates, not UTC midnight.
    // The end boundary is the start of the next day, including DST changes.
    function dateBoundary(value, nextDay = false) {
        if (!value) return null;
        const [year, month, day] = value.split("-").map(Number);
        if (!(year >= 1000 && year <= 9999)) throw new Error("Wybierz prawidłową datę.");
        const date = new Date(year, month - 1, day + (nextDay ? 1 : 0));
        if (!Number.isFinite(date.getTime())) throw new Error("Wybierz prawidłową datę.");
        return date.toISOString();
    }
    function likePattern(text) {
        // Escape SQL LIKE wildcards; PostgREST also treats * as a wildcard,
        // so literal * searches are handled by a regex filter instead.
        return "%" + text.replace(/[\\%_]/g, "\\$&") + "%";
    }
    function regexLiteral(text) {
        return text.replace(/[.*+?^${}()|\[\]\\]/g, "\\$&");
    }
    function compareRows(a, b) {
        // PostgreSQL timestamps may include microseconds. Date.parse only
        // preserves milliseconds, so normalize fractions for stable ordering.
        const av = timestampKey(a.created_at), bv = timestampKey(b.created_at);
        if (av !== bv) return av > bv ? -1 : 1;
        if (a.id !== b.id) return a.id > b.id ? -1 : 1;
        return a.kind.localeCompare(b.kind);
    }
    function timestampKey(value) {
        const parsed = Date.parse(value);
        const micro = String(value).match(/\.(\d{1,6})/);
        return parsed * 1000 + (micro ? Number(micro[1].padEnd(6, "0").slice(3, 6)) : 0);
    }
    async function fetchSource(kind, run) {
        const cfg = tables[kind];
        let query = db.from(cfg.table).select(cfg.fields)
            .order("created_at", { ascending: false }).order("id", { ascending: false });
        if (run.text) {
            // imatch is a case-insensitive PostgreSQL regex comparison.
            // Escape regex metacharacters, so the input remains a literal phrase.
            query = run.text.includes("*")
                ? query.filter("content", "imatch", regexLiteral(run.text))
                : query.ilike("content", likePattern(run.text));
        }
        if (run.author) query = query.eq(cfg.author, run.author);
        if (run.start) query = query.gte("created_at", run.start);
        if (run.end) query = query.lt("created_at", run.end);
        query = query.lte("created_at", run.asOf);
        // A separate offset per source means interleaved results from different
        // tables are never lost when we show only the newest 20 combined.
        const offset = run.offsets[kind];
        const { data, error } = await query.range(offset, offset + PAGE_SIZE);
        if (error) throw new Error(cfg.label + ": " + error.message);
        return (data || []).map(row => ({ ...row, kind }));
    }
    function appendHighlighted(node, raw, needle) {
        const text = String(raw ?? "");
        if (!needle) { node.textContent = text; return; }
        const pattern = new RegExp(regexLiteral(needle), "giu");
        let index = 0;
        for (const match of text.matchAll(pattern)) {
            node.append(document.createTextNode(text.slice(index, match.index)), element("mark", "", match[0]));
            index = match.index + match[0].length;
        }
        node.append(document.createTextNode(text.slice(index)));
    }
    function photoPaths(row) {
        if (row.kind === "chat") return row.image_path && !row.image_removed ? [row.image_path] : [];
        if (row.kind === "posts") return Array.isArray(row.image_paths) ? row.image_paths.filter(path => typeof path === "string").slice(0, 5) : [];
        return [];
    }
    function appendPhotos(body, row, paths, run) {
        if (!paths.length) return;
        const controls = element("div", "gs-actions");
        const button = element("button", "", "📷 Pokaż zdjęcia (" + paths.length + ")");
        button.type = "button";
        const grid = element("div", "gs-photos");
        grid.hidden = true;
        let loaded = false;
        button.onclick = async () => {
            if (!validRun(run) || button.disabled) return;
            if (loaded) {
                grid.hidden = !grid.hidden;
                button.textContent = (grid.hidden ? "📷 Pokaż" : "Ukryj") + " zdjęcia (" + paths.length + ")";
                return;
            }
            button.disabled = true;
            button.textContent = "Wczytywanie zdjęć…";
            grid.hidden = false;
            for (const path of paths) {
                try {
                    const { data, error } = await db.storage.from(tables[row.kind].bucket).download(path);
                    if (!validRun(run) || !body.isConnected) return;
                    if (error || !data) throw error || new Error("Brak pliku");
                    if (!["image/jpeg","image/png","image/webp","image/gif"].includes(data.type)) {
                        throw new Error("Nieobsługiwany format");
                    }
                    const url = URL.createObjectURL(data);
                    urls.add(url);
                    const img = element("img");
                    img.src = url;
                    img.alt = "Zdjęcie z wyniku wyszukiwania";
                    img.tabIndex = 0;
                    img.setAttribute("role", "button");
                    img.setAttribute("aria-label", "Powiększ zdjęcie");
                    img.addEventListener("click", () => {
                        if (!validRun(run)) return;
                        photoFull.src = url;
                        if (!photoDialog.open) photoDialog.showModal();
                    });
                    img.addEventListener("keydown", event => {
                        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); img.click(); }
                    });
                    img.addEventListener("error", () => {
                        img.replaceWith(element("span", "gs-meta", "Zdjęcie niedostępne"));
                        URL.revokeObjectURL(url); urls.delete(url);
                    });
                    grid.append(img);
                } catch {
                    if (!validRun(run)) return;
                    grid.append(element("span", "gs-meta", "Zdjęcie niedostępne lub wycofane"));
                }
            }
            if (!validRun(run)) return;
            loaded = true;
            button.disabled = false;
            button.textContent = "Ukryj zdjęcia (" + paths.length + ")";
        };
        controls.append(button);
        body.append(controls, grid);
    }
    function appendVoice(body, row, run) {
        if (row.kind !== "chat") return;
        if (row.voice_removed) {
            body.append(element("p", "gs-meta", "Głosówka wycofana"));
            return;
        }
        if (!row.voice_path) return;
        const prefix = row.author_id + "/";
        if (typeof row.voice_path !== "string" || !row.voice_path.startsWith(prefix) ||
            !/^[0-9a-f-]{36}\.(webm|ogg|m4a|mp4)$/.test(row.voice_path.slice(prefix.length))) return;
        const seconds = Math.max(0, Math.floor((Number(row.voice_duration_ms) || 0) / 1000));
        const duration = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
        const box = element("div", "gs-voice");
        const button = element("button", "", "🎙 Odtwórz głosówkę · " + duration);
        button.type = "button";
        const audio = element("audio");
        audio.controls = true;
        audio.preload = "metadata";
        audio.hidden = true;
        let url = null;
        audio.addEventListener("play", () => {
            results.querySelectorAll("audio").forEach(other => { if (other !== audio) other.pause(); });
        });
        audio.addEventListener("error", () => {
            if (!validRun(run) || !url) return;
            URL.revokeObjectURL(url);
            urls.delete(url);
            url = null;
            audio.removeAttribute("src");
            audio.hidden = true;
            button.hidden = false;
            button.disabled = false;
            button.textContent = "Nie udało się odtworzyć. Ponów";
        });
        button.onclick = async () => {
            if (!validRun(run) || button.disabled) return;
            button.disabled = true;
            button.textContent = "Wczytywanie nagrania…";
            try {
                const { data: file, error } = await db.storage.from("chat-voice").download(row.voice_path);
                if (!validRun(run) || !box.isConnected) return;
                if (error || !file) throw error || new Error("Nagranie niedostępne.");
                const mime = String(file.type || "").split(";")[0].toLowerCase();
                const allowed = ["audio/webm", "audio/ogg", "audio/mp4"];
                if (mime && !allowed.includes(mime) && mime !== "application/octet-stream") throw new Error("Nieobsługiwany format.");
                const type = allowed.includes(mime) ? mime : row.voice_path.endsWith(".webm") ? "audio/webm" : row.voice_path.endsWith(".ogg") ? "audio/ogg" : "audio/mp4";
                url = URL.createObjectURL(file.slice(0, file.size, type));
                urls.add(url);
                audio.src = url;
                audio.hidden = false;
                button.hidden = true;
                audio.play().catch(() => {});
            } catch (_) {
                if (!validRun(run)) return;
                button.disabled = false;
                button.textContent = "Nagranie niedostępne. Ponów";
            }
        };
        box.append(button, audio);
        body.append(box);
    }
    function renderResult(row, run) {
        const cfg = tables[row.kind];
        const card = element("article", "gs-result");
        const header = element("div", "gs-result-header");
        header.append(element("span", "gs-kind", cfg.label));
        const name = profileNames.get(row[cfg.author]) || "Nieznany użytkownik";
        header.append(element("span", "gs-meta", "Dodano przez: " + name),
            element("span", "gs-meta gs-date", new Date(row.created_at).toLocaleString("pl-PL")));
        const body = element("div", "gs-result-body");
        if (row.content) {
            const paragraph = element("p", "gs-result-text");
            appendHighlighted(paragraph, row.kind === "quotes" ? "„" + row.content + "”" : row.content, run.text);
            body.append(paragraph);
        } else if (row.image_removed) body.append(element("p", "gs-meta", "Zdjęcie wycofane"));
        if (row.kind === "quotes" && row.speaker) body.append(element("div", "gs-speaker", "— " + row.speaker));
        appendPhotos(body, row, photoPaths(row), run);
        appendVoice(body, row, run);
        card.append(header, body);
        results.append(card);
    }
    async function loadPage(run) {
        if (!validRun(run) || run.loading) return;
        run.loading = true;
        more.disabled = true;
        submit.disabled = true;
        status.textContent = "Wyszukiwanie…";
        try {
            const kinds = run.kinds.filter(kind => !run.exhausted.has(kind));
            const batches = await Promise.all(kinds.map(kind => fetchSource(kind, run)));
            if (!validRun(run)) return;
            const combined = batches.flat().sort(compareRows);
            const pageRows = combined.slice(0, PAGE_SIZE);
            kinds.forEach((kind, index) => {
                const consumed = pageRows.filter(row => row.kind === kind).length;
                run.offsets[kind] += consumed;
                if (batches[index].length < PAGE_SIZE + 1 && consumed === batches[index].length) run.exhausted.add(kind);
            });
            for (const row of pageRows) {
                const key = row.kind + ":" + row.id;
                if (run.seen.has(key)) continue;
                run.seen.add(key);
                renderResult(row, run);
                shown++;
            }
            more.hidden = run.kinds.every(kind => run.exhausted.has(kind));
            status.textContent = shown ? "Wyświetlono wyników: " + shown : "Brak wyników.";
        } catch (error) {
            if (!validRun(run)) return;
            status.textContent = "Nie udało się dokończyć wyszukiwania. " + error.message;
            more.hidden = false;
            more.textContent = "Spróbuj ponownie";
        } finally {
            if (validRun(run)) {
                run.loading = false;
                more.disabled = false;
                submit.disabled = false;
            }
        }
    }
    form.addEventListener("submit", event => {
        event.preventDefault();
        if (!userId || root.hidden) return;
        clearResults();
        try {
            const text = input.value.trim();
            const which = source.value;
            const owner = author.value;
            if (owner && (!uuid.test(owner) || !profileNames.has(owner))) throw new Error("Wybierz prawidłowego użytkownika.");
            if (!["all", ...Object.keys(tables)].includes(which)) throw new Error("Wybierz miejsce wyszukiwania.");
            if (from.value && to.value && from.value > to.value) throw new Error("Data początkowa nie może być późniejsza niż końcowa.");
            if (!text && !owner && !from.value && !to.value && which === "all") {
                status.textContent = "Wpisz frazę lub wybierz przynajmniej jeden filtr.";
                return;
            }
            const run = {
                version: searchVersion, text, author: owner,
                start: dateBoundary(from.value), end: dateBoundary(to.value, true),
                asOf: new Date().toISOString(),
                kinds: which === "all" ? Object.keys(tables) : [which],
                offsets: { chat: 0, posts: 0, quotes: 0 },
                exhausted: new Set(), seen: new Set(), loading: false
            };
            active = run;
            more.textContent = "Załaduj więcej";
            loadPage(run);
        } catch (error) {
            status.textContent = error.message;
        }
    });
    more.addEventListener("click", () => {
        if (active) {
            more.textContent = "Załaduj więcej";
            loadPage(active);
        }
    });
    clear.addEventListener("click", () => { form.reset(); clearResults(); input.focus(); });
    function hideSearch() {
        ++sessionVersion;
        userId = null;
        profileNames.clear();
        root.hidden = true;
        form.reset();
        author.replaceChildren(element("option", "", "Wszystkie"));
        author.options[0].value = "";
        clearResults();
    }
    async function showSearch() {
        hideSearch();
        const version = sessionVersion;
        root.hidden = false;
        if (notice) notice.hidden = true;
        status.textContent = "Wczytywanie użytkowników…";
        try {
            const { data, error } = await db.auth.getUser();
            if (version !== sessionVersion || root.hidden) return;
            if (error || !data?.user) throw error || new Error("Zaloguj się ponownie.");
            const currentUser = data.user.id;
            const profiles = await db.from("profiles").select("id,nickname").order("nickname");
            if (version !== sessionVersion || root.hidden) return;
            if (profiles.error) throw profiles.error;
            for (const member of profiles.data || []) {
                profileNames.set(member.id, member.nickname);
                const option = element("option", "", member.nickname);
                option.value = member.id;
                author.append(option);
            }
            userId = currentUser;
            submit.disabled = false;
            status.textContent = "";
        } catch (error) {
            if (version === sessionVersion && !root.hidden) status.textContent = "Błąd: " + error.message;
        }
    }
    searchButton.addEventListener("click", showSearch);
    document.querySelectorAll("nav button").forEach(button => {
        if (button !== searchButton) button.addEventListener("click", hideSearch);
    });
    db.auth.onAuthStateChange((event, session) => {
        if (!session || (userId && session.user?.id !== userId)) hideSearch();
    });
})();
