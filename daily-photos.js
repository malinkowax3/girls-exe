(() => {
    const db = window.girlsDb;
    const bucket = db?.storage.from('daily-photos');
    const home = document.getElementById('daily-photos-home');
    const homeButton = document.querySelector('button[data-page="home"]');
    const archiveButton = document.querySelector('button[data-page="Codzienne zdjęcie"]');
    const content = document.querySelector('#subpage .panel-content');
    const notice = content?.querySelector('.notice');
    if (!db || !home || !homeButton || !archiveButton || !content || !notice) {
        console.warn('Codzienne zdjęcia: brakuje elementu strony.');
        return;
    }

    const archive = document.createElement('section');
    archive.id = 'daily-photos-archive';
    archive.hidden = true;
    content.appendChild(archive);

    const style = document.createElement('style');
    style.textContent = `
        .daily-date { color: #a5206c; font-weight: bold; margin: 0 0 12px; font-size: 15px; }
        .daily-day { margin-bottom: 20px; padding-bottom: 18px; border-bottom: 1px dotted #e6a1c5; }
        .daily-day:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: 0; }
        .daily-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 12px; }
        .daily-card { min-width: 0; text-align: center; }
        .daily-tile { aspect-ratio: 1; background: #fff3fa; border: 1px solid #d78ab6;
            border-radius: 7px; overflow: hidden; display: flex; align-items: center;
            justify-content: center; min-width: 0; box-sizing: border-box; }
        .daily-tile img { width: 100%; height: 100%; display: block; object-fit: cover; }
        .daily-tile a { display: block; width: 100%; height: 100%; }
        .daily-placeholder { color: #b57d9c; padding: 5px; font-size: 12px; line-height: 1.4; overflow-wrap: anywhere; }
        .daily-placeholder-icon { font-size: 24px; display: block; margin: 0 0 6px; }
        .daily-nick { background: #c52380; color: white; padding: 5px 3px; margin: 8px 0 0;
            font-weight: bold; font-size: 13px; overflow-wrap: anywhere; }
        #daily-photos-home .daily-add, #daily-photos-archive .daily-add {
            background: transparent; border: 0; color: #c52380; padding: 8px 4px; cursor: pointer;
            font: inherit; font-size: 12px; width: 100%; height: 100%; }
        #daily-photos-home .daily-action, #daily-photos-archive .daily-action {
            padding: 5px 8px; border: 1px solid #d78ab6; background: white; color: #b42174;
            font: inherit; font-size: 11px; cursor: pointer; margin-top: 6px; max-width: 100%; }
        .daily-status { color: #b42174; font-size: 12px; margin: 0 0 10px; }
        .daily-status:empty { display: none; }
        #daily-photos-home button:disabled, #daily-photos-archive button:disabled { opacity: .5; cursor: wait; }
        @media (max-width: 650px) {
            .daily-grid { gap: 6px; }
            .daily-date { font-size: 14px; }
            .daily-nick { font-size: 11px; padding: 4px 2px; }
            .daily-placeholder, #daily-photos-home .daily-add, #daily-photos-archive .daily-add { font-size: 10px; }
            .daily-placeholder-icon { font-size: 19px; margin-bottom: 3px; }
        }
    `;
    document.head.appendChild(style);

    let mode = 'home';
    let signedIn = false;
    let signedUserId = null;
    let choosing = false;
    let request = 0;
    let busy = false;
    let observer = null;
    const jobs = new Map();
    const urls = new Set();
    let lastDay = localDay();
    const slots = ['monika', 'ola', 'magda'];

    function localDay() {
        const parts = new Intl.DateTimeFormat('en', {
            timeZone: 'Europe/Warsaw', year: 'numeric', month: '2-digit', day: '2-digit'
        }).formatToParts(new Date());
        const part = type => parts.find(x => x.type === type).value;
        return `${part('year')}-${part('month')}-${part('day')}`;
    }

    function element(tag, className, value) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (value !== undefined) node.textContent = value;
        return node;
    }

    function button(label, className, click) {
        const node = element('button', className, label);
        node.type = 'button';
        node.onclick = click;
        return node;
    }

    function pathFor(id, day) {
        return `${id}/${day}.jpg`;
    }

    function formatDay(day) {
        return new Date(`${day}T12:00:00Z`).toLocaleDateString('pl-PL', {
            timeZone: 'Europe/Warsaw', day: 'numeric', month: 'long', year: 'numeric'
        });
    }

    function clearViews() {
        request++;
        observer?.disconnect();
        observer = null;
        jobs.clear();
        urls.forEach(url => URL.revokeObjectURL(url));
        urls.clear();
        home.replaceChildren();
        archive.replaceChildren();
    }

    function queuePhoto(box, record, version) {
        const load = async () => {
            try {
                const { data, error } = await bucket.download(pathFor(record.owner_id, record.photo_day));
                if (error) throw error;
                if (version !== request || !box.isConnected) return;
                const url = URL.createObjectURL(data);
                urls.add(url);
                const img = element('img');
                img.src = url;
                img.alt = 'Codzienne zdjęcie';
                const link = element('a');
                link.href = url;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.title = 'Otwórz całe zdjęcie';
                link.appendChild(img);
                box.replaceChildren(link);
            } catch (error) {
                if (version === request && box.isConnected) {
                    box.replaceChildren(element('span', 'daily-placeholder', 'Nie udało się wczytać zdjęcia.'));
                }
                console.warn('Codzienne zdjęcie:', error.message);
            }
        };
        if (!('IntersectionObserver' in window)) {
            load();
            return;
        }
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
    }

    async function todayOnServer() {
        const { data, error } = await db.rpc('daily_photo_today');
        if (error) throw error;
        return data;
    }

    async function ensureToday(day) {
        if (await todayOnServer() !== day) {
            throw new Error('Dzień się zmienił. Spróbuj ponownie w nowym slocie.');
        }
    }

    async function compressPhoto(file) {
        if (file.size > 30 * 1024 * 1024) throw new Error('Zdjęcie jest za duże. Wybierz mniejszy plik.');
        const source = URL.createObjectURL(file);
        try {
            const image = new Image();
            await new Promise((resolve, reject) => {
                image.onload = resolve;
                image.onerror = () => reject(new Error('Nie można odczytać tego zdjęcia. Spróbuj pliku JPG lub PNG.'));
                image.src = source;
            });
            const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
            canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
            const ctx = canvas.getContext('2d');
            if (!ctx) throw new Error('Nie udało się przygotować obrazu.');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
            const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.82));
            if (!blob || blob.size > 3 * 1024 * 1024) throw new Error('Nie udało się zmniejszyć zdjęcia. Wybierz inny plik.');
            return blob;
        } finally {
            URL.revokeObjectURL(source);
        }
    }

    async function publish(id, day) {
        const { error } = await db.from('daily_photos')
            .update({ state: 'published' })
            .eq('owner_id', id).eq('photo_day', day).eq('state', 'reserved')
            .select('state').single();
        if (error) throw error;
    }

    async function upload(id, day, file) {
        const blob = await compressPhoto(file);
        await ensureToday(day);
        const existing = await db.from('daily_photos').select('state')
            .eq('owner_id', id).eq('photo_day', day).maybeSingle();
        if (existing.error) throw existing.error;
        if (existing.data && existing.data.state !== 'reserved') {
            throw new Error('Dzisiejszy slot został już wykorzystany.');
        }
        if (!existing.data) {
            const { data, error } = await db.from('daily_photos')
                .insert({ owner_id: id }).select('photo_day').single();
            if (error) throw error;
            if (data.photo_day !== day) throw new Error('Dzień się zmienił. Otwórz nowy slot.');
        }
        const uploaded = await bucket.upload(pathFor(id, day), blob, {
            contentType: 'image/jpeg', upsert: false
        });
        if (uploaded.error) {
            throw new Error('Nie udało się wysłać zdjęcia: ' + uploaded.error.message +
                '. Jeśli wysyłanie zostało przerwane, możesz użyć opcji Wznów zapis.');
        }
        await publish(id, day);
    }

    async function resume(id, day) {
        const { error } = await bucket.download(pathFor(id, day));
        if (error) throw new Error('Nie znaleziono wysłanego zdjęcia. Użyj przycisku Dodaj zdjęcie.');
        await publish(id, day);
    }

    async function remove(id, day) {
        const { error } = await db.from('daily_photos')
            .update({ state: 'removed' })
            .eq('owner_id', id).eq('photo_day', day)
            .in('state', ['reserved', 'published']).select('state').single();
        if (error) throw error;
        const deleted = await bucket.remove([pathFor(id, day)]);
        if (deleted.error) {
            throw new Error('Zdjęcie zostało wycofane z widoku, ale nie udało się usunąć pliku ze Storage: ' + deleted.error.message);
        }
    }

    async function act(work, status) {
        if (busy) return;
        busy = true;
        status.textContent = 'Chwilka, zapisuję...';
        const current = mode === 'archive' ? archive : home;
        current.querySelectorAll('button, input').forEach(node => node.disabled = true);
        try {
            await work();
        } catch (error) {
            alert(error.message || 'Nie udało się zapisać zmiany.');
        } finally {
            busy = false;
            if (signedIn && mode) load();
        }
    }

    function renderDay(day, records, people, user, today, version, status) {
        const section = element('div', 'daily-day');
        section.appendChild(element('div', 'daily-date', formatDay(day)));
        const grid = element('div', 'daily-grid');
        section.appendChild(grid);

        for (const person of people) {
            const card = element('div', 'daily-card');
            const box = element('div', 'daily-tile');
            const record = records.get(`${person.id}/${day}`);
            const own = person.id === user.id;
            card.append(box, element('div', 'daily-nick', person.nickname));
            grid.appendChild(card);

            if (record?.state === 'published') {
                box.appendChild(element('span', 'daily-placeholder', 'Wczytywanie...'));
                queuePhoto(box, record, version);
            } else if (record?.state === 'removed') {
                box.appendChild(element('span', 'daily-placeholder', 'Zdjęcie wycofane'));
            } else if (own && day === today) {
                const input = element('input');
                input.type = 'file';
                input.accept = 'image/*';
                input.hidden = true;
                const add = button('', 'daily-add', () => { choosing = true; input.click(); });
                add.append(element('span', 'daily-placeholder-icon', '📸'), document.createTextNode('Dodaj zdjęcie'));
                box.append(add, input);
                input.addEventListener('cancel', () => { choosing = false; });
                input.onchange = () => {
                    choosing = false;
                    const file = input.files?.[0];
                    if (!file) return;
                    if (confirm('Dodać to zdjęcie? Po publikacji nie będzie można go podmienić.')) {
                        act(() => upload(person.id, day, file), status);
                    }
                    input.value = '';
                };
                if (record?.state === 'reserved') {
                    card.appendChild(button('Wznów zapis', 'daily-action', () => {
                        if (confirm('Opublikować zdjęcie wysłane podczas poprzedniej próby?')) {
                            act(() => resume(person.id, day), status);
                        }
                    }));
                }
            } else if (own && record?.state === 'reserved') {
                box.appendChild(button('Wznów zapis', 'daily-add', () => {
                    if (confirm('Opublikować zdjęcie wysłane wcześniej?')) {
                        act(() => resume(person.id, day), status);
                    }
                }));
            } else {
                const empty = element('div', 'daily-placeholder');
                empty.append(element('span', 'daily-placeholder-icon', '♡'), document.createTextNode('Brak zdjęcia'));
                box.appendChild(empty);
            }

            if (own && (record?.state === 'published' || record?.state === 'reserved')) {
                card.appendChild(button('Wycofaj zdjęcie', 'daily-action', () => {
                    if (confirm('Wycofać zdjęcie? Tego slotu nie będzie już można wykorzystać ponownie.')) {
                        act(() => remove(person.id, day), status);
                    }
                }));
            }
        }
        return section;
    }

    async function getRows(today, isArchive, version) {
        if (!isArchive) {
            const { data, error } = await db.from('daily_photos')
                .select('owner_id, photo_day, state').eq('photo_day', today);
            if (error) throw error;
            return data;
        }
        const rows = [];
        for (let offset = 0; version === request; offset += 200) {
            const { data, error } = await db.from('daily_photos')
                .select('owner_id, photo_day, state')
                .order('photo_day', { ascending: false }).order('owner_id')
                .range(offset, offset + 199);
            if (error) throw error;
            rows.push(...data);
            if (data.length < 200) break;
        }
        return rows;
    }

    async function load() {
        if (!mode || !signedIn || busy || choosing) return;
        const isArchive = mode === 'archive';
        const target = isArchive ? archive : home;
        clearViews();
        const version = request;
        if (isArchive) { archive.hidden = false; notice.hidden = true; }
        target.textContent = 'Wczytywanie zdjęć...';
        lastDay = localDay();

        try {
            const [userResult, profiles, today] = await Promise.all([
                db.auth.getUser(), db.from('profiles').select('id, nickname, home_slot'), todayOnServer()
            ]);
            if (version !== request) return;
            if (userResult.error) throw userResult.error;
            const user = userResult.data?.user;
            if (!user) throw new Error('Zaloguj się ponownie.');
            if (profiles.error) throw profiles.error;
            const people = slots.map(slot => profiles.data.find(person => person.home_slot === slot)).filter(Boolean);
            if (!people.length) throw new Error('Nie znaleziono profili ze slotami strony głównej.');
            const rows = await getRows(today, isArchive, version);
            if (version !== request) return;

            const records = new Map(rows.map(row => [`${row.owner_id}/${row.photo_day}`, row]));
            const days = isArchive ? [...new Set([today, ...rows.filter(row => row.state !== 'reserved' || row.owner_id === user.id).map(row => row.photo_day)])].sort().reverse() : [today];
            target.replaceChildren();
            const status = element('p', 'daily-status');
            status.setAttribute('role', 'status');
            const list = element('div');
            target.append(status, list);
            let shown = 0;
            const more = button('Pokaż starsze dni ↓', 'daily-action', appendDays);
            function appendDays() {
                if (version !== request) return;
                const total = Math.min(shown + 7, days.length);
                for (; shown < total; shown++) {
                    list.appendChild(renderDay(days[shown], records, people, user, today, version, status));
                }
                more.hidden = shown >= days.length;
            }
            target.appendChild(more);
            appendDays();
        } catch (error) {
            if (version === request) target.textContent = 'Błąd: ' + error.message;
        }
    }

    document.querySelectorAll('nav button').forEach(navButton => {
        navButton.addEventListener('click', () => {
            choosing = false;
            mode = navButton === archiveButton ? 'archive' : navButton === homeButton ? 'home' : null;
            archive.hidden = mode !== 'archive';
            clearViews();
            if (mode === 'archive') notice.hidden = true;
            if (mode) load();
        });
    });

    db.auth.onAuthStateChange((event, session) => {
        const previousUserId = signedUserId;
        signedUserId = session?.user?.id || null;
        signedIn = Boolean(signedUserId);
        if (!signedIn) {
            choosing = false;
            clearViews();
            archive.hidden = true;
            mode = 'home';
            return;
        }
        if (event === 'INITIAL_SESSION' || previousUserId !== signedUserId) {
            setTimeout(() => { if (signedIn && mode && !busy) load(); }, 0);
        }
    });

    setInterval(() => {
        if (signedIn && mode && !busy && localDay() !== lastDay) load();
    }, 30000);

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && signedIn && mode && !busy && !choosing && localDay() !== lastDay) load();
    });

    window.addEventListener('focus', () => {
        if (choosing) setTimeout(() => { choosing = false; }, 1000);
    });
})();
