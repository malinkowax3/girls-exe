(() => {
    const menuButton = document.querySelector('button[data-page="Watchlist"]');
    const content = document.querySelector('#subpage .panel-content');
    const notice = content?.querySelector('.notice');
    const db = window.girlsDb;
    if (!menuButton || !content || !notice || !db) return;

    const watchlist = document.createElement('section');
    watchlist.id = 'girls-watchlist';
    watchlist.hidden = true;
    content.appendChild(watchlist);

    const style = document.createElement('style');
    style.textContent = `
        #girls-watchlist .watch-draw {
            background: #fff5fa; border: 1px solid #d78ab6;
            margin-bottom: 20px; padding: 14px;
        }
        #girls-watchlist .watch-draw-heading {
            margin: 0 0 13px; font-size: 15px; color: #a5206c;
        }
        #girls-watchlist .watch-filters {
            display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px;
            align-items: start; margin-bottom: 10px;
        }
        #girls-watchlist .watch-filter-label {
            display: grid; gap: 5px; font-weight: bold; color: #a5206c; min-width: 0;
        }
        #girls-watchlist .watch-authors {
            border: 0; padding: 0; margin: 0 0 12px; min-width: 0;
        }
        #girls-watchlist .watch-authors legend {
            padding: 0; margin-bottom: 6px; font-weight: bold; color: #a5206c;
        }
        #girls-watchlist .watch-author-options {
            display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center;
        }
        #girls-watchlist .watch-author-options label {
            display: flex; gap: 5px; align-items: center; overflow-wrap: anywhere;
        }
        #girls-watchlist .watch-author-options input {
            flex-shrink: 0; width: 15px; height: 15px; margin: 0;
        }
        #girls-watchlist .watch-result {
            background: white; border: 1px solid #e6a1c5; padding: 12px;
            margin-top: 12px; overflow-wrap: anywhere;
        }
        #girls-watchlist .watch-result:empty { display: none; }
        #girls-watchlist .watch-result .watch-title { font-size: 17px; margin-bottom: 4px; }
        #girls-watchlist .watch-result .watch-platform { margin-top: 7px; }
        #girls-watchlist .watch-result .watch-draw-meta { color: #9c778a; margin-top: 4px; font-size: 12px; }
        #girls-watchlist .watch-form {
            display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(90px, .42fr);
            gap: 8px; margin-bottom: 20px;
        }
        #girls-watchlist input:not([type="checkbox"]), #girls-watchlist select {
            width: 100%; min-width: 0; box-sizing: border-box;
            padding: 10px; border: 1px solid #d78ab6;
            background: #fff5fa; color: #632344; font: inherit;
        }
        #girls-watchlist button {
            background: #c52380; color: white; border: 1px solid #c52380;
            padding: 8px 12px; cursor: pointer; font: inherit;
        }
        #girls-watchlist button:disabled { opacity: .5; cursor: wait; }
        #girls-watchlist .watch-buttons { grid-column: 1 / -1; display: flex; gap: 8px; }
        #girls-watchlist .watch-item {
            display: grid; grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr) auto;
            gap: 12px; align-items: center; padding: 15px 8px;
            border-bottom: 1px dotted #e6a1c5; overflow-wrap: anywhere;
        }
        #girls-watchlist .watch-title { color: #c52380; font-weight: bold; }
        #girls-watchlist .watch-author { color: #9c778a; font-size: 11px; margin-top: 5px; }
        #girls-watchlist .watch-type { color: #a5206c; font-size: 11px; margin-top: 3px; }
        #girls-watchlist .watch-platform a { color: #c52380; }
        #girls-watchlist .watch-actions { display: flex; gap: 5px; }
        #girls-watchlist .watch-actions button { background: white; color: #c52380; padding: 5px 9px; }
        #girls-watchlist input[type="checkbox"] { accent-color: #c52380; width: 18px; height: 18px; cursor: pointer; }
        #girls-watchlist .watch-done { opacity: .6; }
        #girls-watchlist .watch-done .watch-title { text-decoration: line-through; }
        #girls-watchlist .watch-status { color: #c52380; }
        #girls-watchlist .watch-status:empty { display: none; }
        @media (max-width: 650px) {
            #girls-watchlist .watch-form { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            #girls-watchlist #watch-item-type { grid-column: 1 / -1; }
            #girls-watchlist .watch-item { grid-template-columns: auto minmax(0, 1fr); gap: 8px; }
            #girls-watchlist .watch-platform, #girls-watchlist .watch-actions { grid-column: 2; }
            #girls-watchlist .watch-draw { padding: 10px; }
            #girls-watchlist .watch-author-options { gap: 8px 10px; }
        }
    `;
    document.head.appendChild(style);

    let request = 0;
    let drawPrefs = { type: 'all', status: 'all', authors: null };

    function hideWatchlist() {
        request++;
        watchlist.hidden = true;
        watchlist.replaceChildren();
        drawPrefs = { type: 'all', status: 'all', authors: null };
    }

    function element(tag, className, value) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (value !== undefined) node.textContent = value;
        return node;
    }

    function kindLabel(kind) {
        return kind === 'film' ? 'Film' : kind === 'serial' ? 'Serial' : 'Typ nieustawiony';
    }

    function platformElement(value) {
        const platform = element('div', 'watch-platform', value || '—');
        try {
            const url = new URL(value);
            if (['https:', 'http:'].includes(url.protocol) && !url.username && !url.password) {
                const link = element('a', '', 'Otwórz link ↗');
                link.href = url.href;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                platform.replaceChildren(link);
            }
        } catch (_) {
            // Plain platform name, not a URL.
        }
        return platform;
    }

    function eligibleItems(items, type, status, authors, includeAllAuthors) {
        return items.filter(item => (
            (type === 'all' || item.item_type === type) &&
            (status === 'all' || (status === 'new' && !item.watched) || (status === 'watched' && item.watched)) &&
            (includeAllAuthors || authors.has(item.created_by))
        ));
    }

    function setupDraw(items, profiles, names) {
        const type = document.getElementById('watch-draw-type');
        const status = document.getElementById('watch-draw-status');
        const all = document.getElementById('watch-draw-all');
        const authorsBox = document.getElementById('watch-draw-authors');
        const result = document.getElementById('watch-draw-result');
        const draw = document.getElementById('watch-draw-button');
        let lastId = null;
        type.value = drawPrefs.type;
        status.value = drawPrefs.status;
        const authorInputs = profiles.map(profile => {
            const label = element('label');
            const checkbox = element('input');
            checkbox.type = 'checkbox';
            checkbox.value = profile.id;
            checkbox.checked = drawPrefs.authors === null || drawPrefs.authors.includes(profile.id);
            label.append(checkbox, document.createTextNode(profile.nickname));
            authorsBox.appendChild(label);
            return checkbox;
        });

        function clearResult() {
            result.replaceChildren();
            lastId = null;
        }

        function updateAll() {
            const selected = authorInputs.filter(input => input.checked);
            all.checked = selected.length === authorInputs.length;
            all.indeterminate = selected.length > 0 && !all.checked;
            drawPrefs.authors = all.checked ? null : selected.map(input => input.value);
        }
        updateAll();
        all.onchange = () => {
            authorInputs.forEach(input => input.checked = all.checked);
            updateAll();
            clearResult();
        };
        authorInputs.forEach(input => input.onchange = () => { updateAll(); clearResult(); });
        type.onchange = () => { drawPrefs.type = type.value; clearResult(); };
        status.onchange = () => { drawPrefs.status = status.value; clearResult(); };

        draw.onclick = () => {
            const authors = new Set(authorInputs.filter(input => input.checked).map(input => input.value));
            let candidates = eligibleItems(items, type.value, status.value, authors, all.checked);
            result.replaceChildren();
            if (!candidates.length) {
                result.textContent = 'Brak pozycji pasujących do wybranych filtrów.';
                lastId = null;
                return;
            }
            if (candidates.length > 1 && lastId) candidates = candidates.filter(item => item.id !== lastId);
            const item = candidates[Math.floor(Math.random() * candidates.length)];
            lastId = item.id;
            result.append(
                element('div', 'watch-title', item.title),
                element('div', 'watch-draw-meta', kindLabel(item.item_type) + ' · ' + (item.watched ? 'Obejrzane' : 'Nieobejrzane')),
                element('div', 'watch-draw-meta', 'Dodano przez: ' + (names.get(item.created_by) || 'Usunięty profil')),
                platformElement(item.platform)
            );
        };
    }

    function renderWatchlist(items, profiles, currentRequest) {
        watchlist.innerHTML = `
            <section class="watch-draw">
                <h3 class="watch-draw-heading">🎬 Wylosuj film/serial</h3>
                <div class="watch-filters">
                    <label class="watch-filter-label">Typ
                        <select id="watch-draw-type">
                            <option value="all">Wszystkie</option>
                            <option value="film">Film</option>
                            <option value="serial">Serial</option>
                        </select>
                    </label>
                    <label class="watch-filter-label">Status
                        <select id="watch-draw-status">
                            <option value="all">Wszystkie</option>
                            <option value="new">Nieobejrzane</option>
                            <option value="watched">Obejrzane</option>
                        </select>
                    </label>
                </div>
                <fieldset class="watch-authors">
                    <legend>Dodane przez</legend>
                    <div class="watch-author-options" id="watch-draw-authors">
                        <label><input id="watch-draw-all" type="checkbox" checked> Wszystkie</label>
                    </div>
                </fieldset>
                <button type="button" id="watch-draw-button">🎲 Losuj!</button>
                <div id="watch-draw-result" class="watch-result" role="status"></div>
            </section>
            <form class="watch-form">
                <input id="watch-title" placeholder="Tytuł filmu / serialu"
                    aria-label="Tytuł filmu lub serialu" maxlength="200" required>
                <input id="watch-platform" placeholder="Platforma lub link"
                    aria-label="Platforma lub link" maxlength="2000">
                <select id="watch-item-type" aria-label="Typ pozycji" required>
                    <option value="" disabled selected>Wybierz typ</option>
                    <option value="film">Film</option>
                    <option value="serial">Serial</option>
                </select>
                <div class="watch-buttons">
                    <button type="submit" id="watch-save">+ Dodaj do listy</button>
                    <button type="button" id="watch-cancel" hidden>Anuluj</button>
                </div>
            </form>
            <p class="watch-status" role="status"></p>
            <div class="watch-items"></div>
        `;
        const form = watchlist.querySelector('form');
        const titleInput = document.getElementById('watch-title');
        const platformInput = document.getElementById('watch-platform');
        const typeInput = document.getElementById('watch-item-type');
        const saveButton = document.getElementById('watch-save');
        const cancelButton = document.getElementById('watch-cancel');
        const list = watchlist.querySelector('.watch-items');
        const status = watchlist.querySelector('.watch-status');
        let editingId = null;
        let busy = false;
        const names = new Map(profiles.map(profile => [profile.id, profile.nickname]));
        setupDraw(items, profiles, names);

        async function change(query) {
            if (busy) return false;
            busy = true;
            status.textContent = '';
            watchlist.querySelectorAll('button, input, select').forEach(node => node.disabled = true);
            try {
                const { error } = await query;
                if (error) throw error;
                if (currentRequest === request) await showWatchlist();
                return true;
            } catch (error) {
                status.textContent = 'Błąd: ' + error.message;
                return false;
            } finally {
                busy = false;
                if (currentRequest === request) watchlist.querySelectorAll('button, input, select').forEach(node => node.disabled = false);
            }
        }

        function resetForm() {
            editingId = null;
            form.reset();
            saveButton.textContent = '+ Dodaj do listy';
            cancelButton.hidden = true;
        }
        cancelButton.onclick = resetForm;
        form.onsubmit = async event => {
            event.preventDefault();
            const title = titleInput.value.trim();
            const platform = platformInput.value.trim();
            const item_type = typeInput.value;
            if (!title) { status.textContent = 'Wpisz tytuł.'; return; }
            if (!['film', 'serial'].includes(item_type)) { status.textContent = 'Wybierz typ pozycji.'; return; }
            const values = { title, platform, item_type };
            if (editingId) {
                await change(db.from('watchlist_items').update(values).eq('id', editingId).select('id').single());
            } else {
                await change(db.from('watchlist_items').insert(values).select('id').single());
            }
        };

        if (!items.length) {
            list.textContent = 'Nie dodano jeszcze żadnych filmów ani seriali.';
            return;
        }
        items.forEach(item => {
            const row = element('div', 'watch-item');
            if (item.watched) row.classList.add('watch-done');
            const checkbox = element('input');
            checkbox.type = 'checkbox';
            checkbox.checked = item.watched;
            checkbox.setAttribute('aria-label', 'Obejrzane: ' + item.title);
            checkbox.onchange = async () => {
                const ok = await change(db.from('watchlist_items').update({ watched: checkbox.checked })
                    .eq('id', item.id).select('id').single());
                if (!ok) checkbox.checked = item.watched;
            };
            const details = element('div');
            details.append(
                element('div', 'watch-title', item.title),
                element('div', 'watch-type', kindLabel(item.item_type)),
                element('div', 'watch-author', 'Dodano przez: ' + (names.get(item.created_by) || 'Usunięty profil'))
            );
            const actions = element('div', 'watch-actions');
            const edit = element('button', '', '✎');
            edit.type = 'button'; edit.title = 'Edytuj'; edit.setAttribute('aria-label', 'Edytuj ' + item.title);
            edit.onclick = () => {
                editingId = item.id;
                titleInput.value = item.title;
                platformInput.value = item.platform || '';
                typeInput.value = item.item_type || '';
                saveButton.textContent = 'Zapisz ♡';
                cancelButton.hidden = false;
                form.scrollIntoView({ block: 'nearest' });
                titleInput.focus();
            };
            const remove = element('button', '', '×');
            remove.type = 'button'; remove.title = 'Usuń'; remove.setAttribute('aria-label', 'Usuń ' + item.title);
            remove.onclick = async () => {
                if (!confirm('Usunąć tę pozycję z watchlisty?')) return;
                await change(db.from('watchlist_items').delete().eq('id', item.id).select('id').single());
            };
            actions.append(edit, remove);
            row.append(checkbox, details, platformElement(item.platform), actions);
            list.appendChild(row);
        });
    }

    async function showWatchlist() {
        const currentRequest = ++request;
        watchlist.hidden = false;
        notice.hidden = true;
        watchlist.textContent = 'Wczytywanie...';
        try {
            const { data: userData, error: userError } = await db.auth.getUser();
            if (userError) throw userError;
            if (!userData?.user) throw new Error('Zaloguj się ponownie.');
            if (currentRequest !== request) return;
            const [items, profiles] = await Promise.all([
                db.from('watchlist_items').select('id, title, platform, watched, created_by, created_at, item_type')
                    .order('watched', { ascending: true }).order('created_at', { ascending: false }),
                db.from('profiles').select('id, nickname').order('nickname')
            ]);
            if (currentRequest !== request) return;
            if (items.error) throw items.error;
            if (profiles.error) throw profiles.error;
            renderWatchlist(items.data, profiles.data, currentRequest);
        } catch (error) {
            if (currentRequest === request) watchlist.textContent = 'Błąd: ' + error.message;
        }
    }
    menuButton.addEventListener('click', showWatchlist);
    document.querySelectorAll('nav button').forEach(other => {
        if (other !== menuButton) other.addEventListener('click', hideWatchlist);
    });
    db.auth.onAuthStateChange((event, session) => { if (!session) hideWatchlist(); });
})();
