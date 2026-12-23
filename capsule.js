(() => {
    const capsuleButton = document.querySelector(
        'button[data-page="Kapsuła czasu"]'
    );

    const content = document.querySelector("#subpage .panel-content");
    const notice = content.querySelector(".notice");

    const capsules = document.createElement("section");

    capsules.hidden = true;

    content.appendChild(capsules);

    const style = document.createElement("style");

    style.textContent = `
        .capsule-warning {
            padding: 14px;
            background: #ffe5f3;
            border: 1px solid #d78ab6;
            color: #c52380;
            font-weight: bold;
            margin-bottom: 12px;
        }

        .capsule-lock-screen {
            padding: 22px 15px; text-align:center; border:1px solid var(--gst-border,#d78ab6);
            background:var(--gst-surface,#fff5fb); color:var(--gst-text,#632344);
            border-radius:var(--gst-s-card-r,0px); overflow-wrap:anywhere;
        }
        .capsule-lock-screen h3 { margin:8px 0; color:var(--gst-accenttext,#c52380); }
        .capsule-lock-screen p { margin:9px 0; line-height:1.55; }
        .capsule-lock-icon { font-size:42px; line-height:1.3; }
        .capsule-lock-countdown { font-weight:bold; font-variant-numeric:tabular-nums; }
        .capsule-file {
            display: block;
            width: 100%;
            text-align: left;
            background: white;
            border: 1px solid #d78ab6;
            color: #c52380;
            padding: 12px;
            margin-bottom: 6px;
            cursor: pointer;
            font: inherit;
        }

        .capsule-file:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }

        .capsule-box {
            border: 1px solid #d78ab6;
            margin: 15px 0;
            background: white;
        }

        .capsule-body {
            padding: 12px;
        }

        .capsule-field {
            display: block;
            margin-bottom: 12px;
        }

        .capsule-field input,
        .capsule-field textarea {
            display: block;
            width: 100%;
            box-sizing: border-box;
            padding: 8px;
            margin-top: 5px;
            background: #fff5fa;
            border: 1px solid #d78ab6;
            font: inherit;
            resize: vertical;
        }

        .capsule-action {
            background: #c52380;
            border: 0;
            color: white;
            padding: 8px 12px;
            cursor: pointer;
            font: inherit;
        }

        .capsule-photo-slot {
            padding: 10px 0;
            border-bottom: 1px dotted #e6a1c5;
        }
    `;

    document.head.appendChild(style);

    let requestId = 0;
    let capsuleUserId = null;
    let capsulePageOpen = false, lockEpoch = 0, lockTimer = null, lockSnapshot = null, lockedView = false;
    const dateFormat = new Intl.DateTimeFormat("pl-PL", {timeZone:"Europe/Warsaw",day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"});
    function serverEstimate(snapshot = lockSnapshot) {
        return snapshot ? snapshot.server + Math.max(0, performance.now() - snapshot.perf) : NaN;
    }
    function inLockedInterval(snapshot = lockSnapshot) {
        const now = serverEstimate(snapshot);
        return !!snapshot && now >= snapshot.start && now < snapshot.end;
    }
    function capsuleOpenNow() {
        // Never allow a local clock or a stale locked response to authorize access.
        return capsulePageOpen && lockSnapshot && !lockSnapshot.locked && !inLockedInterval();
    }
    async function readLock() {
        const { data, error } = await window.girlsDb.rpc("girls_capsule_lock_status");
        if (error) throw error;
        const row = Array.isArray(data) ? data[0] : data;
        const start = Date.parse(row?.lock_from), end = Date.parse(row?.unlock_at), server = Date.parse(row?.server_now);
        if (typeof row?.locked !== "boolean" || ![start,end,server].every(Number.isFinite) || start >= end ||
            row.locked !== (server >= start && server < end)) throw new Error("Nieprawidłowy status kapsuły.");
        return { locked:row.locked, start, end, server, perf:performance.now() };
    }
    function updateCountdown() {
        const node = capsules.querySelector(".capsule-lock-countdown");
        if (!node || !lockSnapshot) return;
        const mins = Math.max(0, Math.ceil((lockSnapshot.end-serverEstimate())/60000));
        const days = Math.floor(mins/1440), hours = Math.floor(mins%1440/60), minutes = mins%60;
        node.textContent = mins ? days + " dni · " + hours + " godz. · " + minutes + " min" : "Sprawdzanie, czy można już otworzyć kapsułę…";
    }
    function showLockedCapsule() {
        if (!capsulePageOpen) return;
        requestId++;
        capsuleUserId = null;
        lockedView = true;
        capsules.hidden = false;
        capsules.style.visibility = "";
        capsules.replaceChildren();
        const box = document.createElement("div"); box.className = "capsule-lock-screen";
        const icon = document.createElement("div"); icon.className = "capsule-lock-icon"; icon.textContent = "🔒";
        const title = document.createElement("h3"); title.textContent = "Kapsuła czasu zapieczętowana";
        const info = document.createElement("p"); info.textContent = "Twoje odpowiedzi i zdjęcia są zapisane. Nie można ich teraz otworzyć, zmieniać ani usuwać.";
        const date = document.createElement("p"); date.textContent = "Odblokowanie: " + dateFormat.format(new Date(lockSnapshot.end));
        const countdown = document.createElement("p"); countdown.className = "capsule-lock-countdown";
        const refresh = document.createElement("button"); refresh.type = "button"; refresh.className = "capsule-action"; refresh.textContent = "Sprawdź ponownie";
        refresh.onclick = () => { void refreshLock(true); };
        box.append(icon,title,info,date,countdown,refresh);
        capsules.append(box);
        updateCountdown();
    }
    function showLockError() {
        requestId++;
        capsuleUserId = null;
        lockedView = false;
        capsules.style.visibility = "";
        capsules.replaceChildren();
        const box = document.createElement("div"); box.className = "capsule-lock-screen";
        const text = document.createElement("p"); text.textContent = "Nie udało się potwierdzić dostępności kapsuły na serwerze. Spróbuj ponownie.";
        const retry = document.createElement("button"); retry.type = "button"; retry.className = "capsule-action"; retry.textContent = "Sprawdź ponownie"; retry.onclick = showCapsules;
        box.append(text,retry); capsules.append(box);
    }
    function scheduleLock() {
        clearTimeout(lockTimer);
        if (!capsulePageOpen || !lockSnapshot) return;
        const now = serverEstimate(), boundary = now < lockSnapshot.start ? lockSnapshot.start : now < lockSnapshot.end ? lockSnapshot.end : Infinity;
        const delay = Math.max(100, Math.min(30000, boundary-now+25));
        lockTimer = setTimeout(() => {
            if (!lockedView && inLockedInterval()) showLockedCapsule();
            if (lockedView) updateCountdown();
            void refreshLock(false);
        },delay);
    }
    let lockRefreshId = 0;
    async function refreshLock(fromVisibility = false) {
        if (!capsulePageOpen) return;
        const epoch = lockEpoch, version = ++lockRefreshId;
        if (fromVisibility) capsules.style.visibility = "hidden";
        try {
            const snapshot = await readLock();
            if (!capsulePageOpen || epoch !== lockEpoch || version !== lockRefreshId) return;
            lockSnapshot = snapshot;
            if (snapshot.locked || inLockedInterval()) {
                if (!lockedView) showLockedCapsule();
                updateCountdown();
                capsules.style.visibility = "";
            } else if (lockedView || !capsuleUserId) {
                // A server-confirmed opening, not a local clock, restores the file list.
                void showCapsules();
                return;
            } else capsules.style.visibility = "";
        } catch (error) {
            if (!capsulePageOpen || epoch !== lockEpoch || version !== lockRefreshId) return;
            if (lockSnapshot && (lockSnapshot.locked || inLockedInterval())) {
                if (!lockedView) showLockedCapsule();
                capsules.style.visibility = "";
            } else if (fromVisibility || !lockSnapshot) {
                // An unavailable server must not reveal stale private content.
                showLockError();
            }
        }
        scheduleLock();
    }
    document.addEventListener("visibilitychange", () => {
        if (capsulePageOpen && document.visibilityState === "visible") void refreshLock(true);
    });
    window.addEventListener("focus", () => {
        if (capsulePageOpen) void refreshLock(true);
    });


    const currentQuestions = [
        ["obsession", "Moja aktualna obsesja:"],
        ["annoying", "Najbardziej wkurwiająca osoba:"],
        ["song", "Ulubiona piosenka na ten moment:"],
        ["opinion", "Moja najbardziej kontrowersyjna opinia:"],
        ["spending", "Na co aktualnie wydaję za dużo pieniędzy:"],
        ["word", "Ulubione słowo/powiedzonko:"]
    ];

    const predictionQuestions = [
        ["future", "Co wydarzy się w moim życiu w 2027?"],
        ["event", "Jaki będzie najbardziej przejebany event roku?"],
        ["meeting", "Które z naszych spotkań będzie najbardziej warte zapamiętania (o ile do niego dojdzie)?"],
        ["leave", "Co zostawię za sobą do końca 2027?"],
        ["absurd", "Najbardziej absurdalne przewidywanie na 2027:"]
    ];

    const photoSlots = [
        ["selfie", "Selfie z teraz"],
        ["wallpaper", "Screenshot tapety telefonu"],
        ["bag", "Zdjęcie zawartości torebki"],
        ["life", "Zdjęcie opisujące moje życie teraz"],
        ["room", "Zdjęcie mojego pokoju"]
    ];

    async function showCapsules() {
        capsulePageOpen = true;
        const epoch = ++lockEpoch;
        lockRefreshId++;
        clearTimeout(lockTimer);
        lockedView = false;
        const request = ++requestId;

        capsules.hidden = false;
        capsules.style.visibility = "";
        notice.hidden = true;
        capsules.textContent = "Wczytywanie...";

        try {
            try {
                const snapshot = await readLock();
                if (request !== requestId || epoch !== lockEpoch) return;
                lockSnapshot = snapshot;
                if (snapshot.locked || inLockedInterval()) {
                    showLockedCapsule();
                    scheduleLock();
                    return;
                }
                scheduleLock();
            } catch (error) {
                if (request === requestId && epoch === lockEpoch) showLockError();
                return;
            }
            const { data: userData, error: userError } =
                await window.girlsDb.auth.getUser();

            if (userError) throw userError;
            if (!userData.user) throw new Error("Zaloguj się ponownie.");

            const { data: profiles, error } = await window.girlsDb
                .from("profiles")
                .select("id, nickname")
                .order("nickname");

            if (request !== requestId) return;
            if (error) throw error;

            if (!capsuleOpenNow()) { showLockedCapsule(); return; }
            capsuleUserId = userData.user.id;

            capsules.replaceChildren();

            const warning = document.createElement("div");
            warning.className = "capsule-warning";
            warning.textContent = "🔒 BEZ PODGLĄDANIA!";

            capsules.appendChild(warning);
            if (serverEstimate() < lockSnapshot.start) {
                const dates = document.createElement("p");
                dates.textContent = "Zapisz kapsułę do 31 grudnia 2026. Od 1 stycznia będzie zamknięta do 1 grudnia 2027 (czas polski).";
                capsules.appendChild(dates);
            } else if (serverEstimate() >= lockSnapshot.end) {
                const dates = document.createElement("p");
                dates.textContent = "Kapsuła 2027 jest odblokowana. ♡";
                capsules.appendChild(dates);
            }

            profiles.forEach(profile => {
                const button = document.createElement("button");

                button.type = "button";
                button.className = "capsule-file";

                const own = profile.id === capsuleUserId;

                button.textContent =
                    (own ? "📁 " : "🔒 ") + profile.nickname + ".zip";

                button.disabled = !own;

                if (own) {
                    button.onclick = () => showOwnCapsule(profile);
                }

                capsules.appendChild(button);
            });

        } catch (error) {
            if (request === requestId) {
                capsules.textContent = "Błąd: " + error.message;
            }
        }
    }

    async function showOwnCapsule(profile) {
        if (profile.id !== capsuleUserId || !capsulePageOpen) return;

        const request = ++requestId;

        capsules.textContent = "Wczytywanie...";

        try {
            const snapshot = await readLock();
            if (request !== requestId) return;
            lockSnapshot = snapshot;
            if (snapshot.locked || inLockedInterval()) { showLockedCapsule(); scheduleLock(); return; }
            scheduleLock();
            const { data, error } = await window.girlsDb
                .from("time_capsules")
                .select("answers")
                .eq("owner_id", profile.id)
                .maybeSingle();

            if (request !== requestId) return;
            if (error) throw error;

            renderCapsule(profile, data?.answers || {}, request);

        } catch (error) {
            if (request === requestId) {
                capsules.textContent = "Błąd: " + error.message;
            }
        }
    }

    function renderCapsule(profile, answers, request) {
        capsules.replaceChildren();

        const back = document.createElement("button");
        back.className = "capsule-action";
        back.textContent = "❮ Wróć";

        const title = document.createElement("h3");
        title.style.color = "#c52380";
        title.textContent = profile.nickname + ".zip";

        const form = document.createElement("form");
        const fields = new Map();

        let dirty = false;

        back.onclick = () => {
            if (dirty && !confirm("Wrócić bez zapisania odpowiedzi?")) return;
            showCapsules();
        };

        capsules.append(back, title, form);

        function section(label) {
            const box = document.createElement("div");
            box.className = "capsule-box";

            const heading = document.createElement("div");
            heading.className = "panel-title";
            heading.textContent = label;

            const body = document.createElement("div");
            body.className = "capsule-body";

            box.append(heading, body);
            form.appendChild(box);

            return body;
        }

        function field(body, key, label, rows = 0) {
            const wrap = document.createElement("label");
            wrap.className = "capsule-field";

            const text = document.createElement("span");
            text.textContent = label;

            const input = document.createElement(
                rows ? "textarea" : "input"
            );

            input.maxLength = key === "message" ? 5000 : 1000;

            if (rows) input.rows = rows;

            input.value = typeof answers[key] === "string"
                ? answers[key]
                : "";

            fields.set(key, input);

            input.oninput = () => {
                dirty = true;
            };

            wrap.append(text, input);
            body.appendChild(wrap);
        }

        const current = section("♡ Co słychać u obecnej mnie ♡");

        currentQuestions.forEach(([key, label]) => {
            field(current, key, label);
        });

        const predictions = section("☆ Przewidywania ☆");

        predictionQuestions.forEach(([key, label]) => {
            field(predictions, key, label, 2);
        });

        const pictures = section("♡ Obraz nędzy i rozpaczy ♡");

        photoSlots.forEach(([slot, label]) => {
    renderCapsulePhotoSlot(
        pictures,
        profile.id,
        slot,
        label,
        request
    );
});

        const message = section("☆ Wiadomość do przyszłej mnie ☆");

        field(message, "message", "Tutaj wpisz wiadomość:", 7);

        const save = document.createElement("button");
        save.type = "submit";
        save.className = "capsule-action";
        save.textContent = "Zapisz kapsułę ♡";

        const status = document.createElement("p");
        status.style.color = "#c52380";

        form.append(save, status);

        form.onsubmit = async event => {
            event.preventDefault();
            if (!capsuleOpenNow() || request !== requestId) { if (inLockedInterval()) showLockedCapsule(); return; }

            const values = Object.fromEntries(
                Array.from(fields, ([key, input]) => [
                    key, input.value
                ])
            );

            save.disabled = true;
            status.textContent = "Zapisywanie...";

            try {
                const { error } = await window.girlsDb
                    .from("time_capsules")
                    .upsert({
                        owner_id: profile.id,
                        answers: values
                    }, {
                        onConflict: "owner_id"
                    });

                if (request !== requestId) return;
                if (error) throw error;

                dirty = false;
                status.textContent = "Kapsuła zapisana! ♡";

            } catch (error) {
                if (request === requestId) {
                    status.textContent = "Błąd: " + error.message;
                }

            } finally {
                if (request === requestId) {
                    save.disabled = false;
                }
            }
        };
    }
function renderCapsulePhotoSlot(parent, ownerId, slot, label, request) {

    const db = window.girlsDb;
    const bucket = db.storage.from("capsule-photos");

    const row = document.createElement("div");
    row.className = "capsule-photo-slot";

    const name = document.createElement("p");
    name.textContent = label;

    const preview = document.createElement("div");

    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/jpeg,image/png,image/webp,image/gif";
    input.hidden = true;

    const upload = document.createElement("button");
    upload.type = "button";
    upload.className = "capsule-action";
    upload.textContent = "Dodaj zdjęcie";

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "capsule-action";
    remove.textContent = "Usuń zdjęcie";
    remove.hidden = true;

    const status = document.createElement("p");

    row.append(name, preview, input, upload, remove, status);
    parent.appendChild(row);

    let photoPath = null;

    function active() {
        return request === requestId &&
            capsuleUserId === ownerId && capsuleOpenNow();
    }

    function queryPhoto() {
        return db.from("capsule_photos")
            .select("file_path")
            .eq("owner_id", ownerId)
            .eq("slot", slot)
            .maybeSingle();
    }

    async function loadPhoto() {

        upload.disabled = true;
        remove.disabled = true;

        try {

            const { data, error } = await queryPhoto();

            if (error) throw error;
            if (!active()) return;

            photoPath = data?.file_path || null;

            preview.replaceChildren();

            upload.textContent = photoPath
                ? "Zmień zdjęcie"
                : "Dodaj zdjęcie";

            remove.hidden = !photoPath;

            if (photoPath) {

                const { data: blob, error: downloadError } =
                    await bucket.download(photoPath);

                if (downloadError) throw downloadError;
                if (!active()) return;

                const img = document.createElement("img");
                const url = URL.createObjectURL(blob);

                img.style.cssText = `
                    max-width: 100%;
                    max-height: 350px;
                    object-fit: contain;
                    margin-bottom: 10px;
                    border: 1px solid #d78ab6;
                `;

                img.alt = label;

                img.onload = img.onerror = () =>
                    URL.revokeObjectURL(url);

                img.src = url;

                preview.appendChild(img);

            }

        } finally {

            if (active()) {
                upload.disabled = false;
                remove.disabled = false;
            }

        }

    }

    upload.onclick = () => { if (active()) input.click(); };

    input.onchange = async () => {

        const file = input.files[0];
        input.value = "";

        if (!file || !active()) return;

        const extensions = {
            "image/jpeg": "jpg",
            "image/png": "png",
            "image/webp": "webp",
            "image/gif": "gif"
        };

        const ext = extensions[file.type];

        if (!ext || file.size > 10 * 1024 * 1024) {
            status.textContent = "Wybierz zdjęcie do 10 MB.";
            return;
        }

        upload.disabled = true;
        remove.disabled = true;

        status.textContent = "Dodawanie zdjęcia...";

        const oldPath = photoPath;

        const path =
            ownerId + "/" + slot + "/" +
            crypto.randomUUID() + "." + ext;

        try {

            let uploadFile = file;

if (file.type !== "image/gif") {

    let bitmap;

    try {

        bitmap = await createImageBitmap(file);

        const scale = Math.min(
            1,
            1600 / Math.max(bitmap.width, bitmap.height)
        );

        const canvas = document.createElement("canvas");

        canvas.width = Math.round(bitmap.width * scale);
        canvas.height = Math.round(bitmap.height * scale);

        const ctx = canvas.getContext("2d");

        ctx.drawImage(
            bitmap,
            0, 0,
            canvas.width,
            canvas.height
        );

        const compressed = await new Promise(resolve =>
            canvas.toBlob(resolve, file.type, 0.82)
        );

        if (
            compressed &&
            compressed.type === file.type &&
            compressed.size < file.size
        ) {
            uploadFile = compressed;
        }

    } catch (error) {

        console.warn("Kompresja nieudana:", error);

    } finally {

        if (bitmap) bitmap.close();

    }

}

if (!active()) return;

const { error: uploadError } = await bucket.upload(
    path, uploadFile, {
        contentType: file.type,
        upsert: false
    }
);

            if (uploadError) throw uploadError;

            if (oldPath) {

                const { data, error } = await db
                    .from("capsule_photos")
                    .update({ file_path: path })
                    .eq("owner_id", ownerId)
                    .eq("slot", slot)
                    .eq("file_path", oldPath)
                    .select("file_path")
                    .maybeSingle();

                if (error) throw error;

                if (!data) {
                    throw new Error("Zdjęcie zostało już zmienione.");
                }

            } else {

                const { error } = await db
                    .from("capsule_photos")
                    .insert({
                        owner_id: ownerId,
                        slot: slot,
                        file_path: path
                    });

                if (error) throw error;

            }

            if (oldPath) {
                const { error } = await bucket.remove([oldPath]);
                if (error) console.warn(error);
            }

            if (active()) {
                status.textContent = "Zdjęcie zapisane! ♡";
            }

        } catch (error) {

            const result = await queryPhoto();

            if (!result.error && result.data?.file_path !== path) {
                await bucket.remove([path]);
            }

            if (active()) {
                status.textContent = "Błąd: " + error.message;
            }

        } finally {

            if (active()) {
                await loadPhoto().catch(error => {
                    status.textContent = "Błąd: " + error.message;
                });
            }

        }

    };

    remove.onclick = async () => {

        if (!photoPath || !active()) return;
        if (!confirm("Usunąć zdjęcie?")) return;

        upload.disabled = true;
        remove.disabled = true;

        const path = photoPath;

        try {

            const { data, error } = await db
                .from("capsule_photos")
                .delete()
                .eq("owner_id", ownerId)
                .eq("slot", slot)
                .eq("file_path", path)
                .select("file_path")
                .maybeSingle();

            if (error) throw error;
            if (!data) throw new Error("Zdjęcie już się zmieniło.");

            const { error: storageError } = await bucket.remove([path]);

            if (storageError) throw storageError;

            if (active()) {
                status.textContent = "Zdjęcie usunięte.";
            }

        } catch (error) {

            if (active()) {
                status.textContent = "Błąd: " + error.message;
            }

        } finally {

            if (active()) {
                await loadPhoto().catch(error => {
                    status.textContent = "Błąd: " + error.message;
                });
            }

        }

    };

    loadPhoto().catch(error => {
        if (active()) {
            status.textContent = "Błąd: " + error.message;
        }
    });

}
    function hideCapsules() {
        requestId++;
        lockEpoch++;
        lockRefreshId++;
        capsulePageOpen = false;
        clearTimeout(lockTimer);
        lockTimer = null;
        lockSnapshot = null;
        lockedView = false;
        capsuleUserId = null;
        capsules.style.visibility = "";
        capsules.hidden = true;
        capsules.replaceChildren();
    }

    capsuleButton.addEventListener("click", showCapsules);

    document.querySelectorAll("nav button").forEach(button => {
        if (button !== capsuleButton) {
            button.addEventListener("click", hideCapsules);
        }
    });

    window.girlsDb.auth.onAuthStateChange((event, session) => {
        if (!session) hideCapsules();
    });

})();