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
        const request = ++requestId;

        capsules.hidden = false;
        notice.hidden = true;
        capsules.textContent = "Wczytywanie...";

        try {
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

            capsuleUserId = userData.user.id;

            capsules.replaceChildren();

            const warning = document.createElement("div");
            warning.className = "capsule-warning";
            warning.textContent = "🔒 BEZ PODGLĄDANIA!";

            capsules.appendChild(warning);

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
        if (profile.id !== capsuleUserId) return;

        const request = ++requestId;

        capsules.textContent = "Wczytywanie...";

        try {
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
            capsuleUserId === ownerId;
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

    upload.onclick = () => input.click();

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
        capsuleUserId = null;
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