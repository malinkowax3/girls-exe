(() => {
    // Wersja lokalna do testu. Przed publikacją zmień true na false.
    const TEST_PREVIEW = false;
    const db = window.girlsDb;
    const menuButton = document.querySelector('button[data-page="Wrapped"]');
    const content = document.querySelector('#subpage .panel-content');
    const notice = content?.querySelector('.notice');
    if (!db || !menuButton || !content || !notice) return;

    const root = document.createElement('section');
    root.id = 'girls-wrapped';
    root.hidden = true;
    content.appendChild(root);
    const style = document.createElement('style');
    style.textContent = `
        #girls-wrapped { color: #632344; }
        #girls-wrapped button { font: inherit; cursor: pointer; }
        #girls-wrapped button:disabled { opacity: .56; cursor: default; }
        #girls-wrapped .wr-generate { display: block; width: min(100%, 570px); box-sizing: border-box;
            margin: 0 auto 18px; padding: 21px 10px; font-size: 19px; font-weight: bold;
            border: 1px solid #c52380; background: #c52380; color: white; text-transform: uppercase; }
        #girls-wrapped .wr-note { color: #9c778a; margin: 5px 0 16px; text-align: center; font-size: 12px; }
        #girls-wrapped .wr-archive { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 20px; }
        #girls-wrapped .wr-year { aspect-ratio: 1; background: #efacd2; border: 1px solid #d78ab6;
            color: #632344; text-align: center; font-weight: bold; font-size: clamp(16px,3vw,26px);
            display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding: 24px 8px; gap: 10px; }
        #girls-wrapped .wr-year:hover { background: #f8cce4; }
        #girls-wrapped .wr-back { background: white; color: #c52380; border: 1px solid #d78ab6; padding: 7px 12px; margin-bottom: 12px; }
        #girls-wrapped .wr-hero { background: linear-gradient(160deg,#fbd7e9 0%,#ed87bd 55%,#c52380 100%);
            text-align: center; color: #84134f; border: 1px solid #d78ab6; padding: 30px 12px; margin-bottom: 17px; }
        #girls-wrapped .wr-hero-title { font-size: clamp(18px,4vw,36px); font-weight: bold; }
        #girls-wrapped .wr-hero-year { color: white; font-size: clamp(34px,8vw,64px); font-weight: bold; margin-top: 5px; }
        #girls-wrapped .wr-asof { margin-top: 9px; color: #fff; font-size: 12px; }
        #girls-wrapped .wr-block { margin: 18px 0; border: 1px solid #d78ab6; background: #fff; min-width: 0; }
        #girls-wrapped .wr-heading { background: linear-gradient(#e774b7,#c52380); color: white; font-size: 14px;
            font-weight: bold; padding: 10px 12px; margin: 0; text-transform: uppercase; }
        #girls-wrapped .wr-body { padding: 12px; min-width: 0; }
        #girls-wrapped .wr-stats { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 9px; }
        #girls-wrapped .wr-stat { border: 1px solid #e6a1c5; background: #fff5fa; text-align: center; padding: 16px 7px; min-width: 0; }
        #girls-wrapped .wr-stat:last-child { grid-column: 1 / -1; }
        #girls-wrapped .wr-stat-icon { font-size: 26px; }
        #girls-wrapped .wr-stat-num { color: #c52380; font-weight: bold; font-size: 31px; margin: 3px 0; }
        #girls-wrapped .wr-stat-label { font-size: 13px; overflow-wrap: anywhere; }
        #girls-wrapped .wr-quote { border: 1px solid #e6a1c5; background: #fff5fa; padding: 14px; margin-bottom: 10px; overflow-wrap: anywhere; }
        #girls-wrapped .wr-quote:last-child { margin-bottom: 0; }
        #girls-wrapped .wr-quote-text { color: #a5206c; font-size: 15px; font-weight: bold; white-space: pre-wrap; }
        #girls-wrapped .wr-meta { color: #9c778a; font-size: 11px; margin-top: 5px; overflow-wrap: anywhere; }
        #girls-wrapped .wr-photo-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 9px; }
        #girls-wrapped .wr-photo { aspect-ratio: 1; background: #fff4fa; border: 1px solid #e6a1c5; box-sizing: border-box;
            min-width: 0; overflow: hidden; display: flex; align-items: center; justify-content: center; text-align: center; color: #b57d9c; font-size: 11px; }
        #girls-wrapped .wr-photo img, #girls-wrapped .wr-photo a { display:block; width:100%;height:100%;object-fit:cover; }
        #girls-wrapped .wr-daily-day { margin-bottom: 16px; }
        #girls-wrapped .wr-daily-day:last-child { margin-bottom: 0; }
        #girls-wrapped .wr-date { color: #a5206c; font-weight: bold; margin-bottom: 8px; }
        #girls-wrapped .wr-nick { color: white; background: #c52380; text-align: center; font-weight: bold; font-size: 11px; padding: 5px 2px; margin-top: 5px; overflow-wrap: anywhere; }
        #girls-wrapped .wr-quest { border: 1px solid #e6a1c5; background: #fff5fa; padding: 12px; margin-bottom: 9px; }
        #girls-wrapped .wr-quest-title { color: #a5206c; font-size: 14px; font-weight: bold; overflow-wrap: anywhere; }
        #girls-wrapped .wr-quest .wr-photo { max-width: 280px; margin-top: 10px; }
        #girls-wrapped .wr-meeting { border-bottom: 1px dotted #e6a1c5; padding: 10px 0; }
        #girls-wrapped .wr-meeting:first-child { padding-top: 0; }
        #girls-wrapped .wr-meeting:last-child { border-bottom: 0; padding-bottom: 0; }
        #girls-wrapped .wr-meeting-entry { margin-top: 5px; overflow-wrap: anywhere; font-size: 12px; }
        #girls-wrapped .wr-awards { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 9px; }
        #girls-wrapped .wr-award { background: #fff4fa; border: 1px solid #e6a1c5; padding: 13px 10px; min-width: 0; overflow-wrap: anywhere; }
        #girls-wrapped .wr-award-title { color: #a5206c; font-size: 14px; font-weight: bold; margin-bottom: 7px; }
        #girls-wrapped .wr-winner { color: #c52380; font-size: 17px; font-weight: bold; margin-top: 4px; }
        #girls-wrapped .wr-score { color: #632344; font-size: 12px; margin-top: 5px; }
        #girls-wrapped .wr-empty { color: #9c778a; padding: 9px 0; font-size: 12px; }
        @media (max-width: 650px) {
            #girls-wrapped .wr-archive { gap: 9px; }
            #girls-wrapped .wr-year { padding: 14px 5px; font-size: 15px; }
            #girls-wrapped .wr-body { padding: 8px; }
            #girls-wrapped .wr-generate { font-size: 15px; padding: 14px 6px; }
            #girls-wrapped .wr-photo-grid { gap: 5px; }
            #girls-wrapped .wr-stats { gap: 6px; }
            #girls-wrapped .wr-stat-label { font-size: 11px; }
            #girls-wrapped .wr-awards { grid-template-columns: 1fr; }
            #girls-wrapped .wr-nick { font-size: 10px; }
        }
    `;
    document.head.appendChild(style);

    let view = 0;
    let busy = false;
    let previewSnapshot = null;
    let observer = null;
    const jobs = new Map();
    const urls = new Set();
    const slotOrder = ['monika', 'ola', 'magda'];
    const awards = [
        ['gallery', '📸 Paparazzi roku', 'Liczba zdjęć w galerii'],
        ['quotes', '🎙️ Dyktafon roku', 'Liczba dodanych cytatów'],
        ['posts', '💩 Profesjonalny shitposter', 'Liczba postów na tablicy'],
        ['edits', '🎀 CEO rebrandingu', 'Liczba edycji profilu'],
        ['calendar', '📅 Naczelna sekretarka', 'Liczba wpisów i oznaczonych spotkań'],
        ['wishlist', '🛍️ Material Girl', 'Liczba pozycji na wishliście'],
        ['watchlist', '🎬 Krytyk filmowy', 'Liczba pozycji na watchliście'],
        ['daily', '📷 Sumienna reporterka', 'Liczba dni z dodanym zdjęciem']
    ];

    function el(tag, cls, text) {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined) node.textContent = text;
        return node;
    }
    function button(cls, title, action) {
        const node = el('button', cls, title);
        node.type = 'button';
        node.onclick = action;
        return node;
    }
    function beginView() {
        view++;
        observer?.disconnect();
        observer = null;
        jobs.clear();
        urls.forEach(url => URL.revokeObjectURL(url));
        urls.clear();
        root.replaceChildren();
        return view;
    }
    function hide() {
        beginView();
        root.hidden = true;
        previewSnapshot = null;
    }
    function dayLabel(day) {
        const d = new Date(`${day}T12:00:00Z`);
        return d.toLocaleDateString('pl-PL', {
            timeZone: 'Europe/Warsaw', day: 'numeric', month: 'long', year: 'numeric'
        });
    }
    function dateLabel(timestamp) {
        return new Date(timestamp).toLocaleDateString('pl-PL', {
            timeZone: 'Europe/Warsaw', day: 'numeric', month: 'long', year: 'numeric'
        });
    }
    function block(heading) {
        const section = el('section', 'wr-block');
        const body = el('div', 'wr-body');
        section.append(el('h3', 'wr-heading', heading), body);
        root.appendChild(section);
        return body;
    }
    function empty(parent, message) { parent.appendChild(el('div', 'wr-empty', message)); }
    function number(value) { return Number(value || 0).toLocaleString('pl-PL'); }

    function photoTile(bucket, path, version, unavailable = 'Brak zdjęcia') {
        const box = el('div', 'wr-photo', path ? 'Wczytywanie...' : unavailable);
        if (!path) return box;
        const load = async () => {
            try {
                const { data, error } = await db.storage.from(bucket).download(path);
                if (error) throw error;
                if (version !== view || !box.isConnected) return;
                const url = URL.createObjectURL(data);
                urls.add(url);
                const image = el('img');
                image.src = url;
                image.alt = 'Wspomnienie';
                const link = el('a');
                link.href = url;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.title = 'Otwórz całe zdjęcie';
                link.appendChild(image);
                box.replaceChildren(link);
            } catch (error) {
                if (version === view && box.isConnected) box.textContent = 'Zdjęcie niedostępne';
                console.warn('Wrapped: nie można pobrać zdjęcia.', error.message);
            }
        };
        if ('IntersectionObserver' in window) {
            if (!observer) {
                observer = new IntersectionObserver(entries => {
                    for (const entry of entries) {
                        if (!entry.isIntersecting) continue;
                        observer?.unobserve(entry.target);
                        const job = jobs.get(entry.target);
                        jobs.delete(entry.target);
                        if (job) job();
                    }
                }, { rootMargin: '150px' });
            }
            jobs.set(box, load);
            observer.observe(box);
        } else {
            setTimeout(load, 0);
        }
        return box;
    }

    async function readRows(table, columns, key, values) {
        if (key && !values?.length) return { data: [], error: null };
        try {
            let query = db.from(table).select(columns);
            if (key) query = query.in(key, values);
            return await query;
        } catch (error) { return { data: [], error }; }
    }
    function selectedRows(ids, rows, key = 'id') {
        const map = new Map((rows || []).map(row => [row[key], row]));
        return (ids || []).map(id => map.get(id)).filter(Boolean);
    }
    function topAward(rows, key) {
        const score = Math.max(0, ...(rows || []).map(row => Number(row[key]) || 0));
        return { score, winners: score > 0 ? rows.filter(row => Number(row[key]) === score) : [] };
    }
    function renderAwards(snapshot) {
        const body = block('🏆 GIRLS-EXE AWARDS');
        const grid = el('div', 'wr-awards');
        body.append(grid);
        for (const [key, title, metric] of awards) {
            const card = el('div', 'wr-award');
            card.append(el('div', 'wr-award-title', title));
            const { score, winners } = topAward(snapshot.awards || [], key);
            if (!winners.length) {
                card.append(el('div', 'wr-meta', 'Brak aktywności w tej kategorii'));
            } else {
                for (const winner of winners) card.append(el('div', 'wr-winner', winner.nickname));
                if (winners.length > 1) card.append(el('div', 'wr-meta', 'Remis ♡'));
            }
            card.append(el('div', 'wr-score', `${metric}: ${number(score)}`));
            grid.append(card);
        }
    }

    async function renderWrapped(snapshot, version, isPreview) {
        if (version !== view || root.hidden) return;
        root.replaceChildren();
        root.append(button('wr-back', '‹ Wróć do archiwum', showArchive));
        const hero = el('div', 'wr-hero');
        hero.append(el('div', 'wr-hero-title', '💿 GIRLS.EXE WRAPPED'), el('div', 'wr-hero-year', String(snapshot.year)),
            el('div', 'wr-asof', (isPreview ? 'PODGLĄD TESTOWY · ' : '') + 'Stan na ' + dateLabel(snapshot.as_of)));
        root.append(hero);
        const statsBody = block('♡ Nasz rok w liczbach');
        const stats = el('div', 'wr-stats');
        statsBody.append(stats);
        const counts = snapshot.counts || {};
        for (const [key, icon, label] of [
            ['meetings', '🪩', 'Wspólne spotkania'],
            ['gallery', '📷', 'Zdjęcia w galerii'],
            ['sidequests', '🎯', 'Ukończone sidequesty'],
            ['quotes', '💬', 'Zapisane cytaty'],
            ['full_days', '📸', 'Dni, w których wszystkie trzy dodałyśmy codzienne zdjęcie']
        ]) {
            const card = el('div', 'wr-stat');
            card.append(el('div', 'wr-stat-icon', icon), el('div', 'wr-stat-num', number(counts[key])), el('div', 'wr-stat-label', label));
            stats.append(card);
        }

        const quoteBody = block('💬 Cytaty roku');
        const galleryBody = block('📷 Wspomnienia roku');
        const dailyBody = block('📸 Nasza codzienność');
        const questBody = block('🎯 Sidequesty roku');
        const meetingBody = block('🪩 Spotkania roku');
        [quoteBody, galleryBody, dailyBody, questBody, meetingBody].forEach(body => empty(body, 'Wczytywanie...'));
        renderAwards(snapshot);
        const [quotes, gallery, daily, people, quests, meetings, events] = await Promise.all([
            readRows('quotes', 'id, content, speaker, created_at', 'id', snapshot.quote_ids),
            readRows('gallery_photos', 'id, file_path', 'id', snapshot.gallery_ids),
            readRows('daily_photos', 'owner_id, photo_day, state', 'photo_day', snapshot.daily_days),
            snapshot.daily_days?.length ? readRows('profiles', 'id, nickname, home_slot') : Promise.resolve({ data: [], error: null }),
            readRows('sidequests', 'id, title, completed_on, proof_path', 'id', snapshot.sidequest_ids),
            readRows('calendar_meeting_days', 'meeting_date', 'meeting_date', snapshot.meeting_days),
            readRows('calendar_events', 'title, event_date, event_time', 'event_date', snapshot.meeting_days)
        ]);
        if (version !== view || root.hidden) return;
        [quoteBody, galleryBody, dailyBody, questBody, meetingBody].forEach(body => body.replaceChildren());

        if (quotes.error) empty(quoteBody, 'Nie udało się wczytać cytatów.');
        else {
            const items = selectedRows(snapshot.quote_ids, quotes.data);
            if (!items.length) empty(quoteBody, 'Brak dostępnych cytatów.');
            for (const item of items) {
                const card = el('div', 'wr-quote');
                card.append(el('div', 'wr-quote-text', '„' + item.content + '”'),
                    el('div', 'wr-meta', [item.speaker, dateLabel(item.created_at)].filter(Boolean).join(' · ')));
                quoteBody.append(card);
            }
        }
        if (gallery.error) empty(galleryBody, 'Nie udało się wczytać galerii.');
        else {
            const items = selectedRows(snapshot.gallery_ids, gallery.data);
            if (!items.length) empty(galleryBody, 'Brak dostępnych zdjęć z tego roku.');
            else {
                const grid = el('div', 'wr-photo-grid');
                items.forEach(item => grid.append(photoTile('gallery-photos', item.file_path, version)));
                galleryBody.append(grid);
            }
        }
        if (daily.error || people.error) empty(dailyBody, 'Nie udało się wczytać codziennych zdjęć.');
        else if (!snapshot.daily_days?.length) empty(dailyBody, 'Brak dni, w których wszystkie trzy dodały zdjęcie.');
        else {
            for (const day of snapshot.daily_days) {
                const group = el('div', 'wr-daily-day');
                group.append(el('div', 'wr-date', dayLabel(day)));
                const grid = el('div', 'wr-photo-grid');
                for (const slot of slotOrder) {
                    const person = people.data?.find(p => p.home_slot === slot);
                    const record = daily.data?.find(r => r.photo_day === day && r.owner_id === person?.id && r.state === 'published');
                    const card = el('div');
                    card.append(photoTile('daily-photos', record ? `${record.owner_id}/${day}.jpg` : null, version, 'Zdjęcie niedostępne'),
                        el('div', 'wr-nick', person?.nickname || 'Profil niedostępny'));
                    grid.append(card);
                }
                group.append(grid);
                dailyBody.append(group);
            }
        }
        if (quests.error) empty(questBody, 'Nie udało się wczytać sidequestów.');
        else {
            const items = selectedRows(snapshot.sidequest_ids, quests.data);
            if (!items.length) empty(questBody, 'Brak dostępnych ukończonych sidequestów.');
            for (const item of items) {
                const card = el('div', 'wr-quest');
                card.append(el('div', 'wr-quest-title', item.title));
                if (item.completed_on) card.append(el('div', 'wr-meta', dayLabel(item.completed_on)));
                if (item.proof_path) card.append(photoTile('sidequest-proofs', item.proof_path, version));
                questBody.append(card);
            }
        }
        if (meetings.error) empty(meetingBody, 'Nie udało się wczytać spotkań.');
        else {
            const items = selectedRows(snapshot.meeting_days, meetings.data, 'meeting_date');
            if (!items.length) empty(meetingBody, 'Brak dostępnych oznaczonych spotkań.');
            for (const item of items) {
                const card = el('div', 'wr-meeting');
                card.append(el('div', 'wr-date', dayLabel(item.meeting_date)));
                const entries = events.error ? [] : (events.data || []).filter(event => event.event_date === item.meeting_date);
                if (entries.length) {
                    card.append(el('div', 'wr-meta', 'Wpisy w kalendarzu z tego dnia:'));
                    for (const entry of entries) card.append(el('div', 'wr-meeting-entry', (entry.event_time ? entry.event_time.slice(0, 5) + ' — ' : '') + entry.title));
                }
                meetingBody.append(card);
            }
        }
        for (const result of [quotes, gallery, daily, people, quests, meetings, events]) {
            if (result.error) console.warn('Wrapped: błąd wczytywania wspomnień:', result.error.message);
        }
    }

    async function openYear(year) {
        const version = beginView();
        root.append(button('wr-back', '‹ Wróć do archiwum', showArchive), el('div', 'wr-empty', 'Wczytywanie...'));
        try {
            const { data, error } = await db.from('wrapped_years').select('snapshot').eq('year', year).single();
            if (error) throw error;
            await renderWrapped(data.snapshot, version, false);
        } catch (error) {
            if (version === view) root.append(el('div', 'wr-empty', 'Błąd: ' + error.message));
        }
    }
    async function openPreview() {
        if (busy) return;
        busy = true;
        const version = beginView();
        root.append(button('wr-back', '‹ Wróć do archiwum', showArchive), el('div', 'wr-empty', 'Tworzenie podglądu...'));
        try {
            const { data, error } = await db.rpc('preview_wrapped');
            if (error) throw error;
            if (version !== view) return;
            previewSnapshot = data;
            await renderWrapped(data, version, true);
        } catch (error) {
            if (version === view) root.append(el('div', 'wr-empty', 'Błąd: ' + error.message));
        } finally { busy = false; }
    }
    async function generate(year, currentVersion, createButton) {
        if (busy || currentVersion !== view) return;
        if (!confirm(`Wygenerować wspólne Wrapped ${year}? Podsumowanie obejmie dane do dzisiaj. Nie będzie można go wygenerować ponownie ani doliczyć późniejszych wydarzeń.`)) return;
        busy = true;
        createButton.disabled = true;
        createButton.textContent = 'Generowanie...';
        try {
            const { data, error } = await db.rpc('generate_wrapped');
            if (error) throw error;
            if (currentVersion === view && !root.hidden) await openYear(data);
        } catch (error) {
            if (currentVersion === view && !root.hidden) {
                alert(error.message);
                await showArchive();
            }
        } finally { busy = false; }
    }
    async function showArchive() {
        const version = beginView();
        root.hidden = false;
        notice.hidden = true;
        root.textContent = 'Wczytywanie...';
        try {
            const [years, today] = await Promise.all([
                db.from('wrapped_years').select('year, generated_at').order('year', { ascending: false }),
                db.rpc('daily_photo_today')
            ]);
            if (version !== view) return;
            if (years.error) throw years.error;
            if (today.error) throw today.error;
            const [year, month] = String(today.data).split('-').map(Number);
            const saved = years.data || [];
            const existing = saved.some(row => row.year === year);
            const enabled = year >= 2027 && month === 12 && !existing;
            root.replaceChildren();
            const create = button('wr-generate', 'WYGENERUJ WRAPPED', () => generate(year, version, create));
            create.disabled = !enabled;
            root.append(create);
            if (existing) root.append(el('p', 'wr-note', `Wrapped ${year} jest już zapisane.`));
            else if (!enabled) root.append(el('p', 'wr-note', year < 2027 ? 'Pierwsze Wrapped będzie dostępne w grudniu 2027.' : 'Generowanie jest dostępne od 1 do 31 grudnia.'));
            if (TEST_PREVIEW && year === 2026) {
                root.append(button('wr-generate', 'PODGLĄD TESTOWY 2026', openPreview));
                root.append(el('p', 'wr-note', 'Tylko do testów — nie zapisuje podsumowania.'));
            }
            const tiles = el('div', 'wr-archive');
            root.append(tiles);
            for (const row of saved) {
                tiles.append(button('wr-year', 'WRAPPED ' + row.year, () => openYear(row.year)));
            }
            if (TEST_PREVIEW && previewSnapshot) {
                const tile = button('wr-year', 'WRAPPED 2026', () => {
                    const v = beginView();
                    renderWrapped(previewSnapshot, v, true);
                });
                tile.append(el('span', 'wr-meta', 'PODGLĄD TESTOWY'));
                tiles.append(tile);
            }
            if (!saved.length && !(TEST_PREVIEW && previewSnapshot)) empty(root, 'Nie wygenerowano jeszcze żadnego Wrapped.');
        } catch (error) {
            if (version === view) root.textContent = 'Błąd: ' + error.message;
        }
    }
    menuButton.addEventListener('click', showArchive);
    document.querySelectorAll('nav button').forEach(other => {
        if (other !== menuButton) other.addEventListener('click', hide);
    });
    db.auth.onAuthStateChange((event, session) => { if (!session) hide(); });
})();
