
(() => {
    const profileButton =
        document.querySelector('button[data-page="Profile"]');

    const content =
        document.querySelector("#subpage .panel-content");

    const notice = content.querySelector(".notice");

    const profile = document.createElement("div");
    profile.hidden = true;
    content.appendChild(profile);

    const style = document.createElement("style");

    style.textContent = `
        body.girls-profile-page-background {
            background-color: var(--girls-profile-page-color, #ffe4f2) !important;
            background-image: var(--girls-profile-wallpaper, none) !important;
            background-size: auto !important;
            background-repeat: no-repeat !important;
            background-position: center !important;
            background-attachment: fixed !important;
        }

        body.girls-profile-page-background.girls-profile-page-cover {
            background-size: cover !important;
        }

        body.girls-profile-page-background.girls-profile-page-tile {
            background-repeat: repeat !important;
            background-position: left top !important;
        }

        .profile-page-background-settings {
            min-width: 0;
            border: 1px solid #d78ab6;
            padding: 12px;
            margin: 20px 0;
            background: #fff5fb;
        }

        .profile-page-background-settings legend {
            color: #c52380;
            font-weight: bold;
            padding: 0 6px;
        }

        .profile-page-background-settings label {
            display: block;
            margin: 10px 0;
            font-weight: bold;
        }

        .profile-page-background-settings select,
        .profile-page-background-settings input[type="file"] {
            display: block;
            margin: 6px 0;
            max-width: 100%;
            font: inherit;
        }

        .profile-page-background-settings select {
            width: 100%;
            color: #632344;
            background: white;
            border: 1px solid #d78ab6;
            padding: 8px;
        }

        .profile-page-background-settings input[type="color"] {
            display: block;
            width: 80px;
            height: 40px;
            margin-top: 6px;
        }

        #profile-page-background-save {
            color: white;
            background: #c52380;
            border: 0;
            padding: 9px 14px;
            font: inherit;
            font-weight: bold;
            cursor: pointer;
        }

        #profile-page-background-save:disabled {
            opacity: .6;
            cursor: wait;
        }

        #profile-page-background-status {
            color: #a51f6b;
            overflow-wrap: anywhere;
        }

        .profile-page-background-settings [hidden] {
            display: none !important;
        }

        .profile-page-background-settings p {
            color: #8d5d78;
            font-size: 12px;
            line-height: 1.5;
            margin: 8px 0;
        }

        .profile-layout {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
            gap: 20px;
            align-items: start;
        }

        .profile-picture {
            width: 100%;
            aspect-ratio: 1;
            object-fit: cover;
            border: 2px solid #d78ab6;
        }

        .profile-heading {
            background: #f5cce3;
            padding: 10px;
            margin-bottom: 12px;
            font-weight: bold;
        }

        .profile-row {
    background: #fff0f8;
    padding: 8px 10px;
    margin-bottom: 6px;
    line-height: 1.5;
    overflow-wrap: anywhere;
    white-space: normal;
}

#profile-bio {
    white-space: pre-wrap;
}
        }

        .profile-nickname {
            color: #c52380;
            font-size: 26px;
            margin-bottom: 20px;
            overflow-wrap: anywhere;
        }

        .profile-divider {
            color: #d78ab6;
            text-align: center;
            margin: 20px 0;
        }

        @media (max-width: 650px) {
            .profile-layout {
                grid-template-columns: 1fr;
            }
        }
    `;

    document.head.appendChild(style);
function parseProfileMusicLink(value) {

    try {

        const url = new URL(value.trim());

        if (
            url.protocol !== "https:" ||
            url.username ||
            url.password
        ) return null;

        const host = url.hostname;

        // SPOTIFY

        if (host === "open.spotify.com") {

            const match = url.pathname.match(
                /^\/(?:intl-[a-z-]+\/)?(?:embed\/)?track\/([a-zA-Z0-9]{22})\/?$/
            );

            if (!match) return null;

            return {
                name: "Spotify",
                link: "https://open.spotify.com/track/" + match[1],
                embed: "https://open.spotify.com/embed/track/" + match[1],
                height: 152
            };

        }

        // APPLE MUSIC

        if (
            host === "music.apple.com" ||
            host === "embed.music.apple.com"
        ) {

            const match = url.pathname.match(
                /^\/[a-z]{2}\/(album|song)\/[^/]+\/[0-9]+\/?$/i
            );

            if (!match) return null;

            const track = url.searchParams.get("i");

            if (match[1] === "album" && !/^[0-9]+$/.test(track || "")) {
                return null;
            }

            const path = url.pathname +
                (track ? "?i=" + encodeURIComponent(track) : "");

            return {
                name: "Apple Music",
                link: "https://music.apple.com" + path,
                embed: "https://embed.music.apple.com" + path,
                height: 175
            };

        }

        // YOUTUBE / YOUTUBE MUSIC

        if ([
            "music.youtube.com",
            "www.youtube.com",
            "youtube.com",
            "youtu.be"
        ].includes(host)) {

            const id = host === "youtu.be"
                ? url.pathname.slice(1)
                : url.searchParams.get("v");

            if (!/^[a-zA-Z0-9_-]{11}$/.test(id || "")) {
                return null;
            }

            return {
                name: "YouTube",
                link: "https://" +
                    (host === "music.youtube.com"
                        ? host
                        : "www.youtube.com") +
                    "/watch?v=" + id,
                embed: "https://www.youtube.com/embed/" + id,
                height: 220
            };

        }

    } catch (error) {
        return null;
    }

    return null;

}
async function renderProfileMusic(data) {
    const card = document.getElementById("profile-music");

    if (!card || !data.id) return;

    const db = window.girlsDb;

    const { data: userData } = await db.auth.getUser();
    const own = userData?.user?.id === data.id;

    const { data: record, error } = await db
        .from("profiles")
        .select("profile_music_url")
        .eq("id", data.id)
        .single();

    if (!card.isConnected) return;
    if (error) throw error;

    let current = record.profile_music_url || "";

    if (!own && !parseProfileMusicLink(current)) return;

    card.hidden = false;
    card.style.cssText = "margin-top:15px; min-width:0;";

    const heading = document.createElement("div");
    heading.className = "profile-heading";
    heading.textContent = "💿 NUTKA NA PROFILU";

    const player = document.createElement("div");

    card.append(heading, player);

    function showMusic() {
        player.replaceChildren();

        const music = parseProfileMusicLink(current);

        if (!music) {
            player.textContent = "Nie dodano jeszcze piosenki.";
            return;
        }

        const iframe = document.createElement("iframe");

        iframe.src = music.embed;
        iframe.title = "Odtwarzacz " + music.name;
        iframe.loading = "lazy";
        iframe.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
        iframe.allowFullscreen = true;
        iframe.style.cssText = "width:100%; border:0; border-radius:8px;";
        iframe.height = music.height;

        const link = document.createElement("a");

        link.href = music.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Otwórz w " + music.name + " ↗";
        link.style.cssText = "display:block; font-size:11px; color:inherit;";

        player.append(iframe, link);
    }

    showMusic();

    if (!own) return;

    function makeButton(text) {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = text;

        button.style.cssText = `
            background: white;
            color: inherit;
            border: 1px solid currentColor;
            padding: 7px 10px;
            margin: 8px 5px 0 0;
            cursor: pointer;
            font: inherit;
        `;

        return button;
    }

    const edit = makeButton("✎ Zmień nutkę");
    const editor = document.createElement("div");

    editor.hidden = true;

    const input = document.createElement("input");

    input.type = "url";
    input.maxLength = 2000;
    input.placeholder = "Wklej link do utworu...";
    input.value = current;

    input.style.cssText = `
        width:100%;
        box-sizing:border-box;
        padding:9px;
        margin-top:8px;
        border:1px solid #d78ab6;
    `;

    const save = makeButton("Zapisz ♡");
    const remove = makeButton("Usuń nutkę");
    const status = document.createElement("p");

    edit.onclick = () => {
        input.value = current;
        editor.hidden = !editor.hidden;
    };

    async function saveMusic(value) {
        const music = value
            ? parseProfileMusicLink(value)
            : null;

        if (value && !music) {
            status.textContent = "Wklej poprawny link do utworu.";
            return;
        }

        save.disabled = true;
        remove.disabled = true;

        try {
            const { data: saved, error } = await db
                .from("profiles")
                .update({
                    profile_music_url: music?.link || ""
                })
                .eq("id", data.id)
                .select("profile_music_url")
                .single();

            if (error) throw error;
            if (!card.isConnected) return;

            current = saved.profile_music_url;
            input.value = current;

            showMusic();

            editor.hidden = true;
            status.textContent = "Zapisano! ♡";

        } catch (error) {
            status.textContent = "Błąd: " + error.message;

        } finally {
            save.disabled = false;
            remove.disabled = false;
        }
    }

    save.onclick = () => saveMusic(input.value.trim());

    remove.onclick = () => {
        if (confirm("Usunąć piosenkę z profilu?")) {
            saveMusic("");
        }
    };

    editor.append(input, save, remove);
    card.append(edit, editor, status);
}
    function showProfile(data) {

        profile.innerHTML = `
            <h2 class="profile-nickname"
                id="profile-nickname"></h2>

            <div class="profile-layout">

                <div>
                    <img
                        class="profile-picture"
                        alt="Zdjęcie profilowe"
                    >
                    <div id="profile-music" hidden></div>
                </div>

                <div>
                    <div class="profile-heading">
                        ♡ O MNIE ♡
                    </div>

                    <div class="profile-row">
                        <b>Imię:</b>
                        <span id="profile-name"></span>
                    </div>

                    <div class="profile-row">
                        <b>Wiek:</b>
                        <span id="profile-age"></span>
                    </div>

                    <div class="profile-row">
                        <b>Opis:</b>
                        <br>
                        <span id="profile-bio"></span>
                    </div>

                    <div class="profile-divider">
                        ♡ ───────────── ♡
                    </div>

                    <div class="profile-heading">
                        ☆ MOJE RZECZY ☆
                    </div>

                    <div class="profile-row">
                        <b>💿 Ulubiona piosenka:</b>
                        <span id="profile-song"></span>
                    </div>

                    <div class="profile-row">
                        <b>🎨 Ulubiony kolor:</b>
                        <span id="profile-color"></span>
                    </div>

                    <div class="profile-row">
                        <b>🎬 Ulubiony film:</b>
                        <span id="profile-movie"></span>
                    </div>

                    <div class="profile-row">
                        <b>🐾 Ulubione zwierzę:</b>
                        <span id="profile-animal"></span>
                    </div>

                    <div class="profile-row">
                        <b>💀 Najbardziej znienawidzona rzecz ever:</b>
                        <span id="profile-hated"></span>
                    </div>
                </div>

            </div>
        `;
renderProfileMusic(data).catch(error => {
    console.warn("Błąd muzyki na profilu:", error);
});
        const fields = {
            "profile-nickname": data.nickname,
            "profile-name": data.display_name,
            "profile-age": data.age,
            "profile-bio": data.bio,
            "profile-song": data.favorite_song,
            "profile-color": data.favorite_color,
            "profile-movie": data.favorite_movie,
            "profile-animal": data.favorite_animal,
            "profile-hated": data.most_hated
        };

        Object.entries(fields).forEach(([id, value]) => {
            document.getElementById(id).textContent =
                value ?? "";

            if (value === null || value === undefined || value === "") {
                document.getElementById(id).textContent =
                    "Do uzupełnienia";
            }
        });
    }

    let requestId = 0;

    // Tapeta jest przechowywana w prywatnym magazynie avatars.
    let pageBackgroundVersion = 0;
    let pageBackgroundUrl = null;
    const wallpaperExtensions = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif"
    };
    const usesWallpaper = mode => mode === "cover" || mode === "tile";
    const validPageMode = value =>
        ["default", "color", "cover", "tile"].includes(value)
            ? value
            : "default";
    const validPageColor = value =>
        /^#[0-9a-f]{6}$/i.test(value || "") ? value : "#ffe4f2";

    function ownWallpaperPath(id, path) {
        const prefix = id + "/wallpaper-";
        return typeof path === "string" &&
            path.startsWith(prefix) &&
            /^[0-9a-f-]{36}\.(jpg|png|webp|gif)$/.test(path.slice(prefix.length));
    }

    function resetPageBackground() {
        pageBackgroundVersion++;
        document.body.classList.remove(
            "girls-profile-page-background",
            "girls-profile-page-cover",
            "girls-profile-page-tile"
        );
        document.body.style.removeProperty("--girls-profile-page-color");
        document.body.style.removeProperty("--girls-profile-wallpaper");
        if (pageBackgroundUrl) {
            URL.revokeObjectURL(pageBackgroundUrl);
            pageBackgroundUrl = null;
        }
    }

    async function applyPageBackground(client, data, currentRequest) {
        if (currentRequest !== requestId) return;
        resetPageBackground();

        const mode = validPageMode(data.page_background_mode);
        if (mode === "default") return true;

        document.body.classList.add("girls-profile-page-background");
        document.body.style.setProperty(
            "--girls-profile-page-color", validPageColor(data.page_background_color)
        );

        if (!usesWallpaper(mode)) return true;
        if (!ownWallpaperPath(data.id, data.page_background_path)) return false;

        document.body.classList.add("girls-profile-page-" + mode);
        const version = pageBackgroundVersion;
        let url = null;

        try {
            const { data: file, error } = await client.storage
                .from("avatars")
                .download(data.page_background_path);
            if (error) throw error;
            if (currentRequest !== requestId || version !== pageBackgroundVersion) return;

            url = URL.createObjectURL(file);
            const image = new Image();
            image.src = url;
            await image.decode();
            if (currentRequest !== requestId || version !== pageBackgroundVersion) return;

            pageBackgroundUrl = url;
            document.body.style.setProperty("--girls-profile-wallpaper", 'url("' + url + '")');
            return true;
        } catch (error) {
            // Nieudane pobranie nie blokuje profilu: pozostaje kolor tła.
            if (currentRequest === requestId && version === pageBackgroundVersion) {
                console.warn("Nie udało się wczytać tapety profilu:", error);
            }
            return false;
        } finally {
            if (url && url !== pageBackgroundUrl) URL.revokeObjectURL(url);
        }
    }

    async function validateWallpaper(file) {
        if (!wallpaperExtensions[file.type]) {
            throw new Error("Wybierz obraz JPG, PNG, WEBP lub GIF.");
        }
        if (file.size > 5 * 1024 * 1024) {
            throw new Error("Tapeta może mieć maksymalnie 5 MB.");
        }
        const url = URL.createObjectURL(file);
        try {
            const image = new Image();
            image.src = url;
            await image.decode();
            if (!image.naturalWidth || !image.naturalHeight) {
                throw new Error("Nieprawidłowy obraz.");
            }
        } catch {
            throw new Error("Nie udało się odczytać obrazu tapety.");
        } finally {
            URL.revokeObjectURL(url);
        }
    }

    async function loadProfile(profileId) {

        const currentRequest = ++requestId;
        resetPageBackground();

        notice.hidden = true;
        profile.hidden = false;
        profile.textContent = "Wczytywanie profilu...";

        try {

            const client = window.girlsDb;

            if (!client) {
                throw new Error("Brak połączenia z bazą.");
            }

            const { data: userData, error: userError } =
                await client.auth.getUser();

            if (userError || !userData.user) {
                throw new Error("Nie jesteś zalogowana.");
            }

            const { data, error } = await client
                .from("profiles")
                .select("*")
                .eq("id", profileId || userData.user.id)
                .maybeSingle();

            if (currentRequest !== requestId) return;

            if (error) throw error;

            if (!data) {
                profile.textContent = "Nie znaleziono profilu.";
                return;
            }

           

showProfile(data);
applyPageBackground(client, data, currentRequest);

const guestbook = document.createElement("section");

guestbook.style.cssText = `
    margin-top: 25px;
    border: 1px solid #d78ab6;
    background: white;
`;

guestbook.innerHTML = `
    <div class="panel-title">
        ♡ KSIĘGA GOŚCI ♡
    </div>

    <div style="padding: 15px;">

        <form id="guestbook-form">

            <textarea
                id="guestbook-message"
                placeholder="Zostaw po sobie ślad..."
                maxlength="2000"
                required
                style="
                    width: 100%;
                    min-height: 85px;
                    padding: 12px;
                    border: 1px solid #d78ab6;
                    background: #fff5fb;
                    font: inherit;
                    resize: vertical;
                "
            ></textarea>

            <button
                type="submit"
                style="
                    background: #c52380;
                    color: white;
                    border: none;
                    padding: 10px 15px;
                    margin-top: 10px;
                    cursor: pointer;
                "
            >
                Dodaj wpis ♡
            </button>

        </form>

        <p id="guestbook-status" role="status"></p>

        <div id="guestbook-entries"></div>

    </div>
`;

profile.appendChild(guestbook);

const guestForm =
    guestbook.querySelector("#guestbook-form");

const guestInput =
    guestbook.querySelector("#guestbook-message");

const guestStatus =
    guestbook.querySelector("#guestbook-status");

const guestEntries =
    guestbook.querySelector("#guestbook-entries");

const guestSubmit =
    guestForm.querySelector("button");

async function loadGuestbook() {

    const { data: entries, error } = await client
        .from("guestbook")
        .select(`
            id,
            author_id,
            message,
            created_at,
            author:profiles!guestbook_author_id_fkey(nickname)
        `)
        .eq("profile_id", data.id)
        .order("created_at", { ascending: false });

    if (currentRequest !== requestId) return;

    guestEntries.replaceChildren();

    if (error) {
        guestStatus.textContent = error.message;
        return;
    }

    if (!entries.length) {

        guestEntries.textContent =
            "Nie ma jeszcze żadnych wpisów.";

        return;
    }

    entries.forEach(entry => {

        const card = document.createElement("div");

        card.style.cssText = `
            background: #fff0f8;
            border: 1px solid #ecc0d9;
            padding: 12px;
            margin-top: 10px;
            overflow-wrap: anywhere;
        `;

        const author = document.createElement("b");

        author.textContent =
            entry.author?.nickname || "Użytkowniczka";

        author.style.color = "#c52380";

        const date = document.createElement("div");

        date.textContent =
            new Date(entry.created_at)
                .toLocaleString("pl-PL");

        date.style.cssText = `
            font-size: 11px;
            color: #a87995;
            margin-top: 5px;
        `;

        const message = document.createElement("p");

        message.textContent = entry.message;
        message.style.whiteSpace = "pre-wrap";

        card.append(author, date, message);

        if (
            entry.author_id === userData.user.id ||
            data.id === userData.user.id
        ) {

            const deleteButton =
                document.createElement("button");

            deleteButton.textContent = "Usuń wpis";

            deleteButton.style.cssText = `
                background: white;
                color: #c52380;
                border: 1px solid #d78ab6;
                padding: 6px 10px;
                cursor: pointer;
                font-size: 11px;
            `;

            deleteButton.addEventListener("click", async () => {

                if (!confirm("Czy usunąć ten wpis?")) {
                    return;
                }

                deleteButton.disabled = true;

                try {

                    const { error } = await client
                        .from("guestbook")
                        .delete()
                        .eq("id", entry.id)
                        .select("id")
                        .single();

                    if (error) throw error;

                    await loadGuestbook();

                } catch (error) {

                    guestStatus.textContent =
                        "Błąd: " + error.message;

                } finally {

                    deleteButton.disabled = false;

                }
            });

            card.appendChild(deleteButton);
        }

        guestEntries.appendChild(card);

    });
}

guestForm.addEventListener("submit", async event => {

    event.preventDefault();

    const message = guestInput.value.trim();

    if (!message) return;

    guestSubmit.disabled = true;
    guestStatus.textContent = "Dodawanie wpisu...";

    try {

        const { error } = await client
            .from("guestbook")
            .insert({
                profile_id: data.id,
                message: message
            });

        if (error) throw error;

        guestInput.value = "";
        guestStatus.textContent = "";

        await loadGuestbook();

    } catch (error) {

        guestStatus.textContent =
            "Błąd: " + error.message;

    } finally {

        guestSubmit.disabled = false;

    }
});

loadGuestbook().catch(error => {
    guestStatus.textContent = error.message;
});



const gallery = document.createElement("section");

gallery.style.cssText = `
    margin-top: 25px;
    border: 1px solid #d78ab6;
    background: white;
`;

gallery.innerHTML = `
    <div class="panel-title">
        📷 MOJE FOTECZKI ♡
    </div>

    <div style="padding: 15px;">

        <form id="gallery-form">

            <label>
                <b>Wybierz zdjęcie</b>
                <input
                    id="gallery-file"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    required
                    style="display:block; width:100%; margin:10px 0;"
                >
            </label>

            <input
                id="gallery-caption"
                placeholder="Podpis zdjęcia (opcjonalnie)"
                maxlength="500"
                style="
                    width:100%;
                    padding:10px;
                    border:1px solid #d78ab6;
                    background:#fff5fb;
                    font:inherit;
                "
            >

            <button type="submit"
                style="
                    background:#c52380;
                    color:white;
                    border:none;
                    padding:10px 15px;
                    margin-top:10px;
                    cursor:pointer;
                ">
                ＋ Dodaj zdjęcie
            </button>

        </form>

        <p id="gallery-status" role="status"></p>

        <div class="photos" id="gallery-grid"></div>

    </div>
`;

profile.appendChild(gallery);

const galleryForm = gallery.querySelector("#gallery-form");
const galleryFile = gallery.querySelector("#gallery-file");
const galleryCaption = gallery.querySelector("#gallery-caption");
const galleryStatus = gallery.querySelector("#gallery-status");
const galleryGrid = gallery.querySelector("#gallery-grid");
const gallerySubmit = galleryForm.querySelector("button");

const galleryStorage = client.storage.from("profile-gallery");

const galleryIsOwner = data.id === userData.user.id;

galleryForm.hidden = !galleryIsOwner;

function gallerySmallButton(title) {

    const button = document.createElement("button");

    button.type = "button";
    button.textContent = title;

    button.style.cssText = `
        background:white;
        color:#c52380;
        border:1px solid #d78ab6;
        padding:6px 8px;
        margin:3px;
        cursor:pointer;
        font-size:11px;
    `;

    return button;
}

async function compressGalleryImage(file) {

    if (file.type === "image/gif") {
        return file;
    }

    const url = URL.createObjectURL(file);

    try {

        const image = new Image();
        image.src = url;

        await image.decode();

        const scale = Math.min(
            1,
            1600 / Math.max(image.naturalWidth, image.naturalHeight)
        );

        const canvas = document.createElement("canvas");

        canvas.width = Math.max(
            1, Math.round(image.naturalWidth * scale)
        );

        canvas.height = Math.max(
            1, Math.round(image.naturalHeight * scale)
        );

        const ctx = canvas.getContext("2d");

        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.drawImage(
            image, 0, 0, canvas.width, canvas.height
        );

        const compressed = await new Promise(resolve => {
            canvas.toBlob(resolve, "image/jpeg", 0.82);
        });

        if (!compressed) {
            throw new Error("Nie udało się przygotować zdjęcia.");
        }

        return compressed;

    } finally {

        URL.revokeObjectURL(url);

    }
}

function galleryDataUrl(blob) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;

        reader.readAsDataURL(blob);

    });
}

const galleryDialog = document.createElement("dialog");

galleryDialog.style.cssText = `
    border:2px solid #d78ab6;
    background:white;
    padding:12px;
    max-width:95vw;
    max-height:95vh;
`;

const galleryBigImage = document.createElement("img");

galleryBigImage.alt = "Powiększone zdjęcie";

galleryBigImage.style.cssText = `
    display:block;
    max-width:85vw;
    max-height:75vh;
    object-fit:contain;
    margin:auto;
`;

const galleryClose = gallerySmallButton("✕ Zamknij");

galleryClose.addEventListener("click", () => {
    galleryDialog.close();
});

galleryDialog.addEventListener("close", () => {
    galleryBigImage.removeAttribute("src");
});

galleryDialog.append(galleryClose, galleryBigImage);
gallery.appendChild(galleryDialog);

let galleryLoadId = 0;

async function loadGallery() {

    const loadId = ++galleryLoadId;

    const { data: photos, error } = await client
        .from("profile_photos")
        .select("*")
        .eq("profile_id", data.id)
        .order("created_at", { ascending: false });

    if (currentRequest !== requestId ||
        loadId !== galleryLoadId) return;

    if (error) throw error;

    galleryGrid.replaceChildren();

    if (!photos.length) {
        galleryGrid.textContent = "Nie ma jeszcze żadnych zdjęć.";
        return;
    }

    photos.forEach(photo => {

        const card = document.createElement("div");

        card.style.cssText = `
            border:1px solid #d78ab6;
            background:#fff5fb;
            min-width:0;
        `;

        const picture = document.createElement("img");

        picture.alt = photo.caption || "Zdjęcie z galerii";

        picture.style.cssText = `
            display:block;
            width:100%;
            aspect-ratio:1;
            object-fit:cover;
            background:#fce2f1;
            cursor:pointer;
        `;

        const caption = document.createElement("div");

        caption.textContent = photo.caption;

        caption.style.cssText = `
            padding:8px;
            overflow-wrap:anywhere;
            white-space:pre-wrap;
        `;

        card.append(picture, caption);

        galleryStorage.download(photo.photo_path)
            .then(async ({ data: file, error }) => {

                if (error) throw error;

                const src = await galleryDataUrl(file);

                if (currentRequest !== requestId ||
                    loadId !== galleryLoadId) return;

                picture.src = src;

                picture.addEventListener("click", () => {
                    galleryBigImage.src = src;
                    galleryDialog.showModal();
                });

            })
            .catch(() => {
                picture.alt = "Nie udało się wczytać zdjęcia.";
            });

        if (galleryIsOwner) {

            const editCaption =
                gallerySmallButton("✎ Edytuj podpis");

            editCaption.addEventListener("click", async () => {

                const text = prompt(
                    "Nowy podpis zdjęcia:",
                    photo.caption
                );

                if (text === null) return;

                if (text.length > 500) {
                    galleryStatus.textContent =
                        "Podpis jest za długi.";
                    return;
                }

                editCaption.disabled = true;

                try {

                    const { error } = await client
                        .from("profile_photos")
                        .update({ caption: text.trim() })
                        .eq("id", photo.id)
                        .select("id")
                        .single();

                    if (error) throw error;

                    await loadGallery();

                } catch (error) {

                    galleryStatus.textContent = error.message;

                } finally {

                    editCaption.disabled = false;

                }
            });

            const deletePhoto =
                gallerySmallButton("Usuń");

            deletePhoto.addEventListener("click", async () => {

                if (!confirm("Czy usunąć to zdjęcie?")) return;

                deletePhoto.disabled = true;

                try {

                    const { error } = await client
                        .from("profile_photos")
                        .delete()
                        .eq("id", photo.id)
                        .select("id")
                        .single();

                    if (error) throw error;

                    const { error: fileError } =
                        await galleryStorage.remove([
                            photo.photo_path
                        ]);

                    galleryStatus.textContent = fileError
                        ? "Usunięto wpis, ale nie plik z pamięci."
                        : "Zdjęcie usunięte.";

                    await loadGallery();

                } catch (error) {

                    galleryStatus.textContent = error.message;

                } finally {

                    deletePhoto.disabled = false;

                }
            });

            card.append(editCaption, deletePhoto);
        }

        galleryGrid.appendChild(card);

    });
}

galleryForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (!galleryIsOwner) return;

    const original = galleryFile.files[0];

    if (!original) return;

    const allowed = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/gif"
    ];

    if (!allowed.includes(original.type)) {

        galleryStatus.textContent = "Nieobsługiwany format.";
        return;

    }

    gallerySubmit.disabled = true;
    galleryFile.disabled = true;
    galleryCaption.disabled = true;

    galleryStatus.textContent = "Przygotowywanie zdjęcia...";

    try {

        const file = await compressGalleryImage(original);

        if (file.size > 10 * 1024 * 1024) {

            throw new Error("Zdjęcie przekracza limit 10 MB.");

        }

        const extension =
            file.type === "image/gif" ? "gif" : "jpg";

        const path =
            data.id + "/" +
            crypto.randomUUID() + "." + extension;

        galleryStatus.textContent = "Przesyłanie zdjęcia...";

        const { error: uploadError } =
            await galleryStorage.upload(path, file, {
                contentType: file.type,
                upsert: false
            });

        if (uploadError) throw uploadError;

        const { error: insertError } = await client
            .from("profile_photos")
            .insert({
                photo_path: path,
                caption: galleryCaption.value.trim()
            });

        if (insertError) {

            throw new Error(
                "Plik przesłany, ale nie zapisano wpisu: " +
                insertError.message
            );

        }

        galleryFile.value = "";
        galleryCaption.value = "";

        galleryStatus.textContent = "Zdjęcie dodane! ♡";

        await loadGallery();

    } catch (error) {

        galleryStatus.textContent = "Błąd: " + error.message;

    } finally {

        gallerySubmit.disabled = false;
        galleryFile.disabled = false;
        galleryCaption.disabled = false;

    }

});

loadGallery().catch(error => {
    galleryStatus.textContent = error.message;
});

if (!data.avatar_path) {
    const picture = profile.querySelector(".profile-picture");
    picture.removeAttribute("src");
    picture.alt = "Brak zdjęcia profilowego";
    picture.style.background = "#f5cce3";
}


if (data.id !== userData.user.id) {

    function validColor(value, fallback) {
        return /^#[0-9a-f]{6}$/i.test(value)
            ? value
            : fallback;
    }

    const visitorTheme = validColor(
        data.theme_color, "#c52380"
    );

    const visitorBackground = validColor(
        data.background_color, "#ffe4f2"
    );

    const visitorText = validColor(
        data.text_color, "#632344"
    );

    const visitorLayout =
        profile.querySelector(".profile-layout");

    visitorLayout.style.backgroundColor = visitorBackground;
    visitorLayout.style.color = visitorText;
    visitorLayout.style.padding = "12px";

    profile.querySelector(".profile-nickname")
        .style.color = visitorTheme;

    profile.querySelectorAll(".profile-heading")
        .forEach(element => {

            element.style.backgroundColor =
                `color-mix(in srgb, ${visitorTheme} 25%, ${visitorBackground})`;

        });

    profile.querySelectorAll(".profile-row")
        .forEach(element => {

            element.style.backgroundColor =
                `color-mix(in srgb, ${visitorTheme} 8%, white)`;

        });

    const visitorPicture =
        profile.querySelector(".profile-picture");

    visitorPicture.style.borderColor = visitorTheme;

    const visitorCover = document.createElement("img");

    visitorCover.alt = "Okładka profilu";
    visitorCover.hidden = true;

    visitorCover.style.cssText = `
        display: block;
        width: 100%;
        aspect-ratio: 4 / 1;
        object-fit: cover;
        border: 2px solid ${visitorTheme};
        margin-bottom: 20px;
    `;

    profile.prepend(visitorCover);

    async function loadVisitorImage(path, element) {

        if (!path) return;

        const { data: file, error } = await client
            .storage
            .from("avatars")
            .download(path);

        if (error) throw error;

        if (currentRequest !== requestId) return;

        const url = URL.createObjectURL(file);

        try {

            element.src = url;

            await element.decode();

            if (currentRequest === requestId) {
                element.hidden = false;
            }

        } finally {

            URL.revokeObjectURL(url);

        }
    }

    loadVisitorImage(data.avatar_path, visitorPicture)
        .catch(() => {
            visitorPicture.alt =
                "Nie udało się wczytać zdjęcia.";
        });

    loadVisitorImage(data.cover_path, visitorCover)
        .catch(() => {
            visitorCover.hidden = true;
        });

    return;
}


const editButton = document.createElement("button");

editButton.textContent = "✎ Edytuj profil";
editButton.type = "button";
editButton.style.cssText = `
    background: #c52380;
    color: white;
    border: none;
    padding: 10px 15px;
    margin-bottom: 15px;
    cursor: pointer;
`;

const editor = document.createElement("form");
editor.hidden = true;
editor.style.cssText = `
    background: #fff0f8;
    border: 1px solid #d78ab6;
    padding: 15px;
    margin-bottom: 15px;
`;

const profileLayout =
    profile.querySelector(".profile-layout");

profile.querySelector(".profile-nickname")
    .after(editButton, editor);

const editFields = [
    ["nickname", "Nick"],
    ["display_name", "Imię"],
    ["age", "Wiek (opcjonalnie)"],
    ["bio", "Opis o sobie"],
    ["favorite_song", "Ulubiona piosenka"],
    ["favorite_color", "Ulubiony kolor"],
    ["favorite_movie", "Ulubiony film"],
    ["favorite_animal", "Ulubione zwierzę"],
    ["most_hated", "Najbardziej znienawidzona rzecz ever"]
];

const inputs = {};

editFields.forEach(([key, title]) => {

    const label = document.createElement("label");
    label.textContent = title;
    label.style.cssText = `
        display: block;
        font-weight: bold;
        margin: 10px 0 5px;
    `;

    const input = document.createElement(
        key === "bio" ? "textarea" : "input"
    );

    input.value = data[key] ?? "";

    input.style.cssText = `
        display: block;
        width: 100%;
        padding: 10px;
        margin-bottom: 10px;
        border: 1px solid #d78ab6;
        background: white;
        font: inherit;
        color: #632344;
    `;

    if (key === "nickname") {
        input.required = true;
        input.maxLength = 40;
    }

    if (key === "age") {
        input.type = "number";
        input.min = 1;
        input.max = 120;
        input.step = 1;
    }

    if (key === "bio") {
        input.rows = 4;
    }

    inputs[key] = input;
    label.appendChild(input);
    editor.appendChild(label);

});

const colorFields = [
    ["theme_color", "Kolor nagłówków", "#c52380"],
    ["background_color", "Kolor tła profilu", "#ffe4f2"],
    ["text_color", "Kolor tekstu", "#632344"]
];

const colors = {};

colorFields.forEach(([key, title, fallback]) => {

    const label = document.createElement("label");
    label.textContent = title;

    label.style.cssText = `
        display: block;
        font-weight: bold;
        margin: 15px 0;
    `;

    const input = document.createElement("input");
    input.type = "color";

    input.value = /^#[0-9a-f]{6}$/i.test(data[key])
        ? data[key]
        : fallback;

    input.style.cssText = `
        display: block;
        width: 80px;
        height: 40px;
        margin-top: 8px;
        cursor: pointer;
    `;

    colors[key] = input.value;
    inputs[key] = input;
    editFields.push([key, title]);

    label.appendChild(input);
    editor.appendChild(label);

});

// Tło całej strony jest niezależne od dotychczasowych kolorów profilu.
const backgroundSettings = document.createElement("fieldset");
backgroundSettings.className = "profile-page-background-settings";
backgroundSettings.innerHTML = `
    <legend>🎨 Tło całej strony</legend>
    <label>
        Sposób wyświetlania
        <select id="profile-page-background-mode">
            <option value="default">Domyślny różowy wzorek</option>
            <option value="color">Jednolity kolor</option>
            <option value="cover">Tapeta na cały ekran</option>
            <option value="tile">Powtarzający się wzorek</option>
        </select>
    </label>
    <label id="profile-page-background-color-label">
        Kolor tła strony
        <input id="profile-page-background-color" type="color">
    </label>
    <div id="profile-page-background-file-row">
        <label>
            Wgraj tapetę (JPG, PNG, WEBP, GIF; do 5 MB)
            <input id="profile-page-background-file" type="file"
                accept="image/jpeg,image/png,image/webp,image/gif">
        </label>
        <p id="profile-page-background-file-note"></p>
    </div>
    <p id="profile-page-background-note"></p>
    <button type="button" id="profile-page-background-save">Zapisz tło strony</button>
    <p id="profile-page-background-status" role="status" aria-live="polite"></p>
`;
editor.appendChild(backgroundSettings);

const pageMode = backgroundSettings.querySelector("#profile-page-background-mode");
const pageColor = backgroundSettings.querySelector("#profile-page-background-color");
const pageFile = backgroundSettings.querySelector("#profile-page-background-file");
const pageColorLabel = backgroundSettings.querySelector("#profile-page-background-color-label");
const pageFileRow = backgroundSettings.querySelector("#profile-page-background-file-row");
const pageFileNote = backgroundSettings.querySelector("#profile-page-background-file-note");
const pageNote = backgroundSettings.querySelector("#profile-page-background-note");
const pageSaveButton = backgroundSettings.querySelector("#profile-page-background-save");
const pageSaveStatus = backgroundSettings.querySelector("#profile-page-background-status");

function syncBackgroundSettings() {
    const mode = pageMode.value;
    const hasWallpaper = ownWallpaperPath(data.id, data.page_background_path);
    pageColorLabel.hidden = mode !== "color";
    pageFileRow.hidden = !usesWallpaper(mode);

    if (usesWallpaper(mode)) {
        pageFileNote.textContent = pageFile.files[0]
            ? "Nowa tapeta zostanie zapisana razem z profilem."
            : hasWallpaper
                ? "Masz już tapetę. Wgraj nową tylko jeśli chcesz ją zmienić."
                : "Wybierz obrazek, który ma być tapetą.";
        pageNote.textContent = mode === "tile"
            ? "Obrazek będzie powtarzany. Najlepiej sprawdza się mały wzór."
            : "Tapeta wypełni ekran bez rozciągania proporcji.";
    } else {
        pageFile.value = "";
        pageNote.textContent = hasWallpaper
            ? "Po zapisaniu obecna tapeta zostanie usunięta."
            : "To tło będzie widoczne wyłącznie podczas oglądania Twojego profilu.";
    }
}

function resetBackgroundSettings() {
    pageMode.value = validPageMode(data.page_background_mode);
    pageColor.value = validPageColor(data.page_background_color);
    pageFile.value = "";
    syncBackgroundSettings();
}

pageMode.addEventListener("change", () => {
    pageSaveStatus.textContent = "";
    syncBackgroundSettings();
});
pageFile.addEventListener("change", () => {
    pageSaveStatus.textContent = "";
    syncBackgroundSettings();
});
pageColor.addEventListener("input", () => pageSaveStatus.textContent = "");
resetBackgroundSettings();

profileLayout.style.backgroundColor = colors.background_color;
profileLayout.style.color = colors.text_color;
profileLayout.style.padding = "12px";

profile.querySelector(".profile-nickname").style.color =
    colors.theme_color;

profile.querySelectorAll(".profile-heading").forEach(element => {
    element.style.backgroundColor =
        `color-mix(in srgb, ${colors.theme_color} 25%, ${colors.background_color})`;
});

profile.querySelectorAll(".profile-row").forEach(element => {
    element.style.backgroundColor =
        `color-mix(in srgb, ${colors.theme_color} 8%, white)`;
});

profile.querySelector(".profile-picture").style.borderColor =
    colors.theme_color;

const saveButton = document.createElement("button");
saveButton.type = "submit";
saveButton.textContent = "Zapisz zmiany";
saveButton.style.cssText = `
    background: #c52380;
    color: white;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
`;

const cancelButton = document.createElement("button");
cancelButton.type = "button";
cancelButton.textContent = "Anuluj";
cancelButton.style.cssText = `
    background: white;
    color: #c52380;
    border: 1px solid #d78ab6;
    padding: 10px 15px;
    margin-left: 10px;
    cursor: pointer;
`;

const status = document.createElement("p");
status.setAttribute("role", "status");


const avatarLabel = document.createElement("label");
avatarLabel.textContent = "Zdjęcie profilowe";
avatarLabel.style.cssText = `
    display: block;
    font-weight: bold;
    margin: 20px 0 10px;
`;

const avatarInput = document.createElement("input");
avatarInput.type = "file";
avatarInput.accept = "image/jpeg,image/png,image/webp,image/gif";
avatarInput.style.cssText = `
    display: block;
    width: 100%;
    margin: 10px 0;
`;

const avatarButton = document.createElement("button");
avatarButton.type = "button";
avatarButton.textContent = "Zapisz nowe zdjęcie";
avatarButton.style.cssText = `
    background: #c52380;
    color: white;
    border: none;
    padding: 10px 15px;
    margin-bottom: 20px;
    cursor: pointer;
`;

const avatarStatus = document.createElement("p");
avatarStatus.setAttribute("role", "status");

avatarLabel.appendChild(avatarInput);

editor.append(
    avatarLabel,
    avatarButton,
    avatarStatus,
    saveButton,
    cancelButton,
    status
);


const avatarStorage = client.storage.from("avatars");

const coverPicture = document.createElement("img");

coverPicture.alt = "Okładka profilu";
coverPicture.hidden = true;

coverPicture.style.cssText = `
    display: block;
    width: 100%;
    aspect-ratio: 4 / 1;
    object-fit: cover;
    border: 2px solid ${colors.theme_color};
    margin-bottom: 20px;
`;

profile.prepend(coverPicture);

const coverLabel = document.createElement("label");
coverLabel.textContent = "Okładka profilu";
coverLabel.style.cssText = `
    display: block;
    font-weight: bold;
    margin: 20px 0 10px;
`;

const coverInput = document.createElement("input");

coverInput.type = "file";
coverInput.accept = "image/jpeg,image/png,image/webp,image/gif";

coverInput.style.cssText = `
    display: block;
    width: 100%;
    margin: 10px 0;
`;

const coverButton = document.createElement("button");

coverButton.type = "button";
coverButton.textContent = "Zapisz nową okładkę";

coverButton.style.cssText = `
    background: #c52380;
    color: white;
    border: none;
    padding: 10px 15px;
    margin-bottom: 20px;
    cursor: pointer;
`;

const coverStatus = document.createElement("p");
coverStatus.setAttribute("role", "status");

coverLabel.appendChild(coverInput);

editor.insertBefore(coverLabel, saveButton);
editor.insertBefore(coverButton, saveButton);
editor.insertBefore(coverStatus, saveButton);

async function refreshCover() {

    const path = data.cover_path;

    if (!path) return;

    const { data: file, error } =
        await avatarStorage.download(path);

    if (error) throw error;

    if (currentRequest !== requestId ||
        path !== data.cover_path) return;

    const url = URL.createObjectURL(file);

    coverPicture.src = url;

    try {
        await coverPicture.decode();

        if (currentRequest === requestId) {
            coverPicture.hidden = false;
        }
    } finally {
        URL.revokeObjectURL(url);
    }
}

refreshCover().catch(() => {
    coverStatus.textContent =
        "Nie udało się wczytać okładki.";
});

coverButton.addEventListener("click", async () => {

    if (saveButton.disabled) return;

    const file = coverInput.files[0];

    if (!file) {
        coverStatus.textContent = "Najpierw wybierz zdjęcie.";
        return;
    }

    const extensions = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif"
    };

    if (!extensions[file.type]) {
        coverStatus.textContent = "Nieobsługiwany format.";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        coverStatus.textContent = "Maksymalny rozmiar to 5 MB.";
        return;
    }

    coverButton.disabled = true;
    coverInput.disabled = true;
    avatarButton.disabled = true;
    avatarInput.disabled = true;
    saveButton.disabled = true;
    cancelButton.disabled = true;

    coverStatus.textContent = "Przesyłanie okładki...";

    try {

        const oldPath = data.cover_path;

        const newPath =
            data.id + "/cover-" +
            crypto.randomUUID() + "." +
            extensions[file.type];

        const { error: uploadError } =
            await avatarStorage.upload(newPath, file, {
                contentType: file.type,
                upsert: false
            });

        if (uploadError) throw uploadError;

        const { error: updateError } = await client
            .from("profiles")
            .update({ cover_path: newPath })
            .eq("id", data.id)
            .select("id")
            .single();

        if (updateError) throw updateError;

        data.cover_path = newPath;

        coverStatus.textContent = "Okładka zapisana! ♡";
        coverInput.value = "";

        if (oldPath &&
            oldPath !== newPath &&
            oldPath !== data.avatar_path) {

            const { error: deleteError } =
                await avatarStorage.remove([oldPath]);

            if (deleteError) {
                coverStatus.textContent =
                    "Okładka zapisana, ale nie usunięto starego pliku.";
            }
        }

        try {
            await refreshCover();
        } catch {
            coverStatus.textContent =
                "Okładka zapisana. Odśwież stronę.";
        }

    } catch (error) {

        coverStatus.textContent =
            "Błąd: " + error.message;

    } finally {

        coverButton.disabled = false;
        coverInput.disabled = false;
        avatarButton.disabled = false;
        avatarInput.disabled = false;
        saveButton.disabled = false;
        cancelButton.disabled = false;

    }

});


async function refreshAvatar() {

    const path = data.avatar_path;

    if (!path) return;

    const { data: file, error } =
        await avatarStorage.download(path);

    if (error) throw error;

    if (currentRequest !== requestId ||
        path !== data.avatar_path) return;

    const picture =
        profile.querySelector(".profile-picture");

    if (!picture) return;

    const url = URL.createObjectURL(file);

    picture.src = url;

    try {
        await picture.decode();
    } finally {
        URL.revokeObjectURL(url);
    }
}

refreshAvatar().catch(() => {
    avatarStatus.textContent =
        "Nie udało się wczytać zdjęcia.";
});

avatarButton.addEventListener("click", async () => {

    if (saveButton.disabled) return;
    const file = avatarInput.files[0];

    if (!file) {
        avatarStatus.textContent = "Najpierw wybierz zdjęcie.";
        return;
    }

    const extensions = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif"
    };

    if (!extensions[file.type]) {
        avatarStatus.textContent = "Nieobsługiwany format zdjęcia.";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        avatarStatus.textContent = "Zdjęcie jest większe niż 5 MB.";
        return;
    }

    avatarButton.disabled = true;
    avatarInput.disabled = true;
    saveButton.disabled = true;
    cancelButton.disabled = true;

    avatarStatus.textContent = "Przesyłanie zdjęcia...";

    try {

        const oldPath = data.avatar_path;

        const newPath =
            data.id + "/" +
            crypto.randomUUID() + "." +
            extensions[file.type];

        const { error: uploadError } =
            await avatarStorage.upload(newPath, file, {
                contentType: file.type,
                upsert: false
            });

        if (uploadError) throw uploadError;

        const { error: updateError } = await client
            .from("profiles")
            .update({ avatar_path: newPath })
            .eq("id", data.id)
            .select("id")
            .single();

        if (updateError) throw updateError;

        data.avatar_path = newPath;

        avatarStatus.textContent = "Zdjęcie zapisane! ♡";
        avatarInput.value = "";

        if (oldPath && oldPath !== newPath) {
            const { error: deleteError } =
                await avatarStorage.remove([oldPath]);

            if (deleteError) {
                avatarStatus.textContent =
                    "Zdjęcie zapisane, ale nie usunięto starego pliku.";
            }
        }

        try {
            await refreshAvatar();
        } catch {
            avatarStatus.textContent =
                "Zdjęcie zapisane. Odśwież stronę.";
        }

    } catch (error) {

        avatarStatus.textContent =
            "Błąd: " + error.message;

    } finally {

        avatarButton.disabled = false;
        avatarInput.disabled = false;
        saveButton.disabled = false;
        cancelButton.disabled = false;

    }

});


editButton.addEventListener("click", () => {
    editor.hidden = false;
    profileLayout.hidden = true;
    editButton.hidden = true;
});

cancelButton.addEventListener("click", () => {
    editor.hidden = true;
    profileLayout.hidden = false;
    editButton.hidden = false;

    editFields.forEach(([key]) => {
        inputs[key].value = data[key] ?? "";
    });

    resetBackgroundSettings();
    pageSaveStatus.textContent = "";
    status.textContent = "";
});

// Jeden mechanizm zapisuje tło zarówno po kliknięciu dedykowanego przycisku,
// jak i przy zwykłym zapisywaniu całego formularza.
async function saveProfileSettings(profileChanges = null) {
    if (saveButton.disabled || pageSaveButton.disabled) return;

    const feedback = profileChanges ? status : pageSaveStatus;
    const mode = validPageMode(pageMode.value);
    const color = mode === "color"
        ? validPageColor(pageColor.value)
        : validPageColor(data.page_background_color);
    const oldPath = ownWallpaperPath(data.id, data.page_background_path)
        ? data.page_background_path
        : null;
    const file = usesWallpaper(mode) ? pageFile.files[0] : null;
    let nextPath = usesWallpaper(mode) ? oldPath : null;

    if (usesWallpaper(mode) && !file && !nextPath) {
        const message = "Najpierw wybierz obrazek na tapetę.";
        feedback.textContent = message;
        pageSaveStatus.textContent = message;
        return;
    }

    const backgroundChanged = Boolean(file) ||
        mode !== validPageMode(data.page_background_mode) ||
        color.toLowerCase() !== validPageColor(data.page_background_color).toLowerCase() ||
        nextPath !== (data.page_background_path ?? null);

    if (!profileChanges && !backgroundChanged) {
        pageSaveStatus.textContent = "Tło jest już zapisane. ♡";
        await applyPageBackground(client, data, currentRequest);
        return;
    }

    const locked = [saveButton, cancelButton, avatarButton, avatarInput,
        coverButton, coverInput, ...Object.values(inputs),
        pageMode, pageColor, pageFile, pageSaveButton];
    locked.forEach(element => element.disabled = true);
    feedback.textContent = file ? "Przesyłanie tapety..." : "Zapisywanie...";

    let uploadedPath = null;
    let saved = false;
    let warning = "";
    const changes = {...(profileChanges || {})};

    try {
        if (file) {
            await validateWallpaper(file);
            nextPath = data.id + "/wallpaper-" +
                crypto.randomUUID() + "." + wallpaperExtensions[file.type];

            const { error: uploadError } = await avatarStorage.upload(nextPath, file, {
                contentType: file.type,
                upsert: false
            });
            if (uploadError) throw uploadError;
            uploadedPath = nextPath;
        }

        feedback.textContent = "Zapisywanie...";
        if (backgroundChanged) {
            changes.page_background_mode = mode;
            changes.page_background_color = color;
            changes.page_background_path = nextPath;
        }

        let query = client.from("profiles")
            .update(changes)
            .eq("id", data.id);
        // Nie nadpisuj ustawień tapety zapisanych z innej karty.
        if (backgroundChanged && data.page_background_mode != null) {
            query = query
                .eq("page_background_mode", data.page_background_mode)
                .eq("page_background_color", data.page_background_color);
            query = data.page_background_path == null
                ? query.is("page_background_path", null)
                : query.eq("page_background_path", data.page_background_path);
        }

        const { data: updated, error } = await query.select(backgroundChanged
            ? "id, page_background_mode, page_background_color, page_background_path"
            : "id").maybeSingle();
        if (error) throw error;
        if (!updated) throw new Error("Profil zmienił się w innej karcie. Odśwież stronę.");

        if (backgroundChanged) {
            // Potwierdź, że serwer rzeczywiście zapisał nowe wartości.
            if (updated.page_background_mode !== mode ||
                String(updated.page_background_color).toLowerCase() !== color.toLowerCase() ||
                (updated.page_background_path ?? null) !== nextPath) {
                throw new Error("Baza nie zwróciła zapisanych ustawień tła.");
            }
            Object.assign(data, updated);
        }

        saved = true;

        // Usuwamy tylko wcześniejszą tapetę tego profilu, nigdy awatar ani okładkę.
        if (backgroundChanged && oldPath && oldPath !== nextPath &&
            oldPath !== data.avatar_path && oldPath !== data.cover_path) {
            try {
                const { error: deleteError } = await avatarStorage.remove([oldPath]);
                if (deleteError) throw deleteError;
            } catch {
                warning = "Nie udało się usunąć poprzedniej tapety.";
            }
        }

        if (currentRequest === requestId) {
            if (profileChanges) {
                await loadProfile(data.id);
                if (warning && requestId === currentRequest + 1 && !profile.hidden) {
                    const message = document.createElement("p");
                    message.setAttribute("role", "status");
                    message.textContent = "Profil zapisano. " + warning;
                    profile.prepend(message);
                }
            } else {
                resetBackgroundSettings();
                const displayed = await applyPageBackground(client, data, currentRequest);
                pageSaveStatus.textContent = "Tło zapisane! ♡" +
                    (displayed === false
                        ? " Nie udało się wyświetlić tapety. Odśwież stronę."
                        : "") + (warning ? " " + warning : "");
            }
        }
    } catch (error) {
        if (uploadedPath && !saved) {
            try {
                const { data: latest, error: checkError } = await client
                    .from("profiles")
                    .select("page_background_path")
                    .eq("id", data.id)
                    .maybeSingle();
                if (!checkError && latest && latest.page_background_path !== uploadedPath) {
                    await avatarStorage.remove([uploadedPath]);
                }
            } catch {
                // Bez potwierdzenia nie ryzykuj usunięcia zapisanej tapety.
            }
        }
        const message = error.code === "23505"
            ? "Ten nick jest już zajęty."
            : "Nie udało się zapisać zmian: " + error.message;
        feedback.textContent = message;
        if (backgroundChanged) pageSaveStatus.textContent = message;
        console.warn("Błąd zapisu profilu/tła:", error);
    } finally {
        locked.forEach(element => element.disabled = false);
    }
}

pageSaveButton.addEventListener("click", () => saveProfileSettings());

editor.addEventListener("submit", async event => {
    event.preventDefault();
    if (saveButton.disabled) return;
    const changes = {};
    editFields.forEach(([key]) => {
        changes[key] = inputs[key].value.trim();
    });
    changes.age = changes.age === "" ? null : Number(changes.age);
    if (!changes.nickname) {
        status.textContent = "Nick nie może być pusty.";
        return;
    }
    await saveProfileSettings(changes);
});




        } catch (error) {

            if (currentRequest !== requestId) return;
            resetPageBackground();
            profile.textContent =
                "Nie udało się wczytać profilu: " + error.message;
        }
    }

    function clearProfile() {
        requestId++;
        resetPageBackground();
        profile.hidden = true;
        profile.replaceChildren();
        notice.hidden = false;
    }

    
async function showProfileMenu() {

    const currentRequest = ++requestId;
    resetPageBackground();
    notice.hidden = true;
    profile.hidden = false;
    profile.textContent = "Wczytywanie profili...";

    try {

        const client = window.girlsDb;

        const { data: userData, error: userError } =
            await client.auth.getUser();

        if (userError || !userData.user) {
            throw new Error("Nie jesteś zalogowana.");
        }

        const { data: members, error } = await client
            .from("profiles")
            .select("id, nickname, avatar_path")
            .order("created_at");

        if (currentRequest !== requestId) return;

        if (error) throw error;

        profile.replaceChildren();

        const heading = document.createElement("h2");

        heading.textContent = "Wybierz profil ♡";

        heading.style.cssText = `
            text-align: center;
            margin-bottom: 20px;
        `;

        profile.appendChild(heading);

        const grid = document.createElement("div");

        grid.style.cssText = `
            display: grid;
            grid-template-columns: repeat(
                auto-fit, minmax(min(100%, 150px), 1fr)
            );
            gap: 15px;
        `;

        profile.appendChild(grid);

        members.forEach(member => {

            const card = document.createElement("div");

            card.style.cssText = `
                background: #fff5fb;
                border: 1px solid #d78ab6;
                padding: 12px;
                text-align: center;
                min-width: 0;
            `;

            const avatar = document.createElement("div");

            avatar.className = "avatar";
            avatar.textContent = "♡";

            const nickname = document.createElement("p");

            nickname.className = "member-name";
            nickname.textContent = member.nickname;

            const description = document.createElement("p");

            description.textContent =
                member.id === userData.user.id
                    ? "Twój profil ♡"
                    : "";

            const openButton = document.createElement("button");

            openButton.textContent = "Otwórz profil";

            openButton.style.cssText = `
                background: #c52380;
                color: white;
                border: none;
                padding: 10px;
                width: 100%;
                cursor: pointer;
            `;

            openButton.addEventListener("click", () => {
                loadProfile(member.id);
            });

            card.append(
                avatar,
                nickname,
                description,
                openButton
            );

            grid.appendChild(card);

            if (member.avatar_path) {

                client.storage
                    .from("avatars")
                    .download(member.avatar_path)
                    .then(async ({ data: file, error }) => {

                        if (error) return;

                        if (currentRequest !== requestId) return;

                        const picture =
                            document.createElement("img");

                        const url = URL.createObjectURL(file);

                        try {

                            picture.src = url;
                            picture.alt = member.nickname;

                            await picture.decode();

                            if (currentRequest === requestId) {
                                avatar.replaceChildren(picture);
                            }

                        } finally {

                            URL.revokeObjectURL(url);

                        }

                    })
                    .catch(() => {});

            }

        });

    } catch (error) {

        if (currentRequest !== requestId) return;

        profile.textContent =
            "Nie udało się wczytać profili: " +
            error.message;

    }

}


const homeSlots = ["monika", "ola", "magda"]
    .map(slot => {

        const avatar =
            document.getElementById(slot + "-avatar");

        if (!avatar) return null;

        const nickname =
            avatar.parentElement.querySelector(".member-name");

        return {
            slot,
            avatar,
            nickname,
            original: avatar.innerHTML,
            originalNickname: nickname?.textContent,
            memberId: null
        };

    })
    .filter(Boolean);

let homeRefreshId = 0;

homeSlots.forEach(item => {

    function openHomeProfile() {

        if (!item.memberId) return;

        profileButton.click();

        loadProfile(item.memberId);

    }

    item.avatar.addEventListener("click", openHomeProfile);

    item.avatar.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            openHomeProfile();

        }

    });

});

function resetHomeSlot(item) {

    item.memberId = null;

    item.avatar.innerHTML = item.original;
    item.avatar.style.cursor = "";

    item.avatar.removeAttribute("role");
    item.avatar.removeAttribute("tabindex");

    if (item.nickname) {
        item.nickname.textContent = item.originalNickname;
    }

}

async function refreshHomeProfiles() {

    const refreshId = ++homeRefreshId;

    try {

        const client = window.girlsDb;

        const { data: sessionData } =
            await client.auth.getSession();

        if (refreshId !== homeRefreshId) return;

        if (!sessionData.session) {

            homeSlots.forEach(resetHomeSlot);

            return;

        }

        const { data: members, error } = await client
            .from("profiles")
            .select("id, nickname, avatar_path, home_slot");

        if (refreshId !== homeRefreshId) return;

        if (error) throw error;

        homeSlots.forEach(async item => {

            const member = members.find(
                person => person.home_slot === item.slot
            );

            if (!member) {

                resetHomeSlot(item);

                return;

            }

            item.memberId = member.id;

            item.avatar.style.cursor = "pointer";
            item.avatar.setAttribute("role", "button");
            item.avatar.tabIndex = 0;

            if (item.nickname) {

                item.nickname.textContent = member.nickname;

            }

            item.avatar.textContent = "♡";

            if (!member.avatar_path) return;

            try {

                const { data: file, error } = await client
                    .storage
                    .from("avatars")
                    .download(member.avatar_path);

                if (error) throw error;

                if (refreshId !== homeRefreshId) return;

                const picture = document.createElement("img");

                const url = URL.createObjectURL(file);

                try {

                    picture.src = url;
                    picture.alt = member.nickname;

                    await picture.decode();

                    if (refreshId === homeRefreshId) {

                        item.avatar.replaceChildren(picture);

                    }

                } finally {

                    URL.revokeObjectURL(url);

                }

            } catch (error) {

                console.warn("Błąd profilówki:", error.message);

            }

        });

    } catch (error) {

        console.warn("Błąd strony głównej:", error.message);

    }

}

document.querySelector('button[data-page="home"]')
    .addEventListener("click", refreshHomeProfiles);

window.girlsDb.auth.onAuthStateChange((event, session) => {

    if (session) {

        setTimeout(() => {
            refreshHomeProfiles();
        }, 0);

    } else {

        homeRefreshId++;

        homeSlots.forEach(resetHomeSlot);

    }

});

profileButton.addEventListener("click", showProfileMenu);



    document.querySelectorAll("nav button").forEach(button => {

        if (button !== profileButton) {
            button.addEventListener("click", clearProfile);
        }

    });

    if (window.girlsDb) {
        window.girlsDb.auth.onAuthStateChange((event, session) => {
            if (!session) {
                clearProfile();
                document.querySelector('button[data-page="home"]').click();
            }
        });
    }

})();
