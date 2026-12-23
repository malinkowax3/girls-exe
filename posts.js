
(() => {

    const postsButton =
        document.querySelector('button[data-page="Tablica"]');

    const content =
        document.querySelector("#subpage .panel-content");

    const notice = content.querySelector(".notice");

    const wall = document.createElement("div");

    wall.hidden = true;

    content.appendChild(wall);

    const style = document.createElement("style");

    style.textContent = `
        .wall-box {
            background: white;
            border: 1px solid #d78ab6;
            margin-bottom: 15px;
        }

        .wall-content {
            padding: 15px;
        }

        #wall-message {
            width: 100%;
            min-height: 100px;
            padding: 12px;
            background: #fff5fb;
            border: 1px solid #d78ab6;
            font: inherit;
            resize: vertical;
            box-sizing: border-box;
        }

        .wall-button {
            background: #c52380;
            color: white;
            border: none;
            padding: 10px 18px;
            cursor: pointer;
            font: inherit;
        }

        .wall-button:disabled {
            opacity: 0.6;
            cursor: wait;
        }

        .wall-pin-button {
            margin-left: auto;
            flex-shrink: 0;
            background: white;
            color: #c52380;
            border: 1px solid #d78ab6;
            padding: 6px 9px;
            font: inherit;
            font-size: 11px;
            cursor: pointer;
        }
        .wall-pin-button[aria-pressed="true"] { background: #c52380; color: white; }
        .wall-pin-button:disabled { opacity: .6; cursor: wait; }
        .wall-pinned-label {
            color: #a5206c;
            font-size: 11px;
            font-weight: bold;
            margin-bottom: 10px;
            padding: 5px 8px;
            background: #fff5fa;
            border: 1px solid #ecc0d9;
        }
        .wall-author {
            color: #c52380;
            font-weight: bold;
        }

        .wall-date {
            color: #a87995;
            font-size: 11px;
            margin-top: 5px;
        }

        .wall-message {
            white-space: pre-wrap;
            overflow-wrap: anywhere;
            line-height: 1.6;
            margin: 15px 0;
        }

        .wall-footer {
            border-top: 1px solid #ecc0d9;
            padding-top: 10px;
            font-size: 12px;
            color: #c52380;
        }
    `;
style.textContent += `
    .post-attachments {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 10px;
    }

    .post-attachments label {
        color: #c52380;
        font-size: 12px;
        font-weight: bold;
    }

    #postImages {
        font-size: 11px;
        color: #a87995;
        max-width: 100%;
    }

    #postImages::file-selector-button {
        background: #fff0f8;
        color: #c52380;
        border: 1px solid #d78ab6;
        padding: 6px 12px;
        margin-right: 8px;
        cursor: pointer;
        font-family: inherit;
        font-size: 11px;
    }

    #postImages::file-selector-button:hover {
        background: #f9d5e9;
    }
`;
    document.head.appendChild(style);

    wall.innerHTML = `
        <section class="wall-box">

            <div class="panel-title">
                ♡ CO TAM U CIEBIE? ♡
            </div>

            <div class="wall-content">

                <form id="wall-form">

                    <textarea
                        id="wall-message"
                        placeholder="O czym dzisiaj myślisz? ♡"
                        maxlength="3000"
                    ></textarea>
<div class="post-attachments">
  <label for="postImages">📷 Dodaj zdjęcia</label>
  <input
    type="file"
    id="postImages"
    accept="image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif"
    multiple
  >
</div>
                    <div style="
                        display:flex;
                        justify-content:space-between;
                        align-items:center;
                        margin-top:10px;
                    ">

                        <span id="wall-counter"
                            style="font-size:11px;color:#a87995;">
                            0 / 3000
                        </span>

                        <button
                            class="wall-button"
                            type="submit">
                            Opublikuj ♡
                        </button>

                    </div>

                </form>

                <p id="wall-status" role="status"></p>

            </div>

        </section>

        <div id="wall-feed"></div>
    `;

    const form = wall.querySelector("#wall-form");
    const message = wall.querySelector("#wall-message");
    const counter = wall.querySelector("#wall-counter");
    const status = wall.querySelector("#wall-status");
    const feed = wall.querySelector("#wall-feed");
    const submit = form.querySelector("button");

    let requestId = 0;

    // Mobile photo pickers can return temporary content-URI-backed File objects.
    // Read the selected bytes before the picker/input is cleared, then use an ordinary
    // in-memory Blob with a MIME type determined by the actual raster file signature.
    const PHOTO_SOURCE_LIMIT = 30 * 1024 * 1024;
    const PHOTO_EXTENSIONS = Object.freeze({
        'image/jpeg': 'jpg', 'image/png': 'png',
        'image/webp': 'webp', 'image/gif': 'gif'
    });

    function readPhotoWithReader(blob, method) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(reader.error || new Error('Nie można odczytać danych zdjęcia.'));
            reader.onabort = () => reject(new Error('Odczyt zdjęcia został przerwany.'));
            try { reader[method](blob); } catch (error) { reject(error); }
        });
    }

    function photoMime(bytes) {
        const at = (offset, ...expected) => expected.every((value, i) => bytes[offset + i] === value);
        const ascii = (offset, length) => String.fromCharCode(...bytes.subarray(offset, offset + length));
        if (at(0, 0xff, 0xd8, 0xff)) return 'image/jpeg';
        if (at(0, 0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return 'image/png';
        if (ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WEBP') return 'image/webp';
        if (['GIF87a', 'GIF89a'].includes(ascii(0, 6))) return 'image/gif';
        if (ascii(0, 2) === 'BM') return 'image/bmp';
        if (at(0, 0x49, 0x49, 0x2a, 0) || at(0, 0x4d, 0x4d, 0, 0x2a)) return 'image/tiff';
        if (ascii(4, 4) === 'ftyp') {
            const brands = [ascii(8, 4)];
            for (let i = 16; i + 4 <= Math.min(bytes.length, 64); i += 4) brands.push(ascii(i, 4));
            if (brands.some(x => ['avif', 'avis'].includes(x))) return 'image/avif';
            if (brands.some(x => ['heic', 'heix', 'hevc', 'hevx'].includes(x))) return 'image/heic';
            if (brands.some(x => ['mif1', 'msf1', 'heif'].includes(x))) return 'image/heif';
        }
        return null;
    }

    async function readSelectedPhoto(file) {
        if (!file) throw new Error('Najpierw wybierz zdjęcie.');
        if (file.size > PHOTO_SOURCE_LIMIT) throw new Error('Zdjęcie jest za duże (maks. 30 MB przed kompresją).');
        let data;
        try {
            if (typeof file.arrayBuffer !== 'function') throw new Error('Brak odczytu ArrayBuffer.');
            data = await file.arrayBuffer();
            if (!data?.byteLength) throw new Error('Pusty plik.');
        } catch (_) {
            try { data = await readPhotoWithReader(file, 'readAsArrayBuffer'); }
            catch (_) {
                throw new Error('Telefon nie udostępnił danych zdjęcia. Wybierz lokalny plik z aplikacji Pliki zamiast z Galerii.');
            }
        }
        if (!data?.byteLength) throw new Error('Telefon przekazał pusty plik. Wybierz zapisane na urządzeniu zdjęcie.');
        if (data.byteLength > PHOTO_SOURCE_LIMIT) throw new Error('Zdjęcie jest za duże (maks. 30 MB przed kompresją).');
        const mime = photoMime(new Uint8Array(data));
        if (!mime) throw new Error('Nie rozpoznano formatu zdjęcia. Zapisz kopię jako JPG lub PNG i wybierz ją ponownie.');
        return new Blob([data], { type: mime });
    }

    function loadPhotoImage(src) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            const cleanup = () => { clearTimeout(timer); image.onload = null; image.onerror = null; };
            const failed = () => {
                cleanup();
                image.removeAttribute('src');
                reject(new Error('Nie można zdekodować obrazu.'));
            };
            const timer = setTimeout(failed, 15000);
            image.onload = () => {
                if (!image.naturalWidth || !image.naturalHeight) return failed();
                cleanup();
                resolve(image);
            };
            image.onerror = failed;
            try { image.src = src; } catch (_) { failed(); }
        });
    }

    // Try all three browser image-loading routes. No external conversion services.
    // Canvas encoding happens within the callback, so drawing failures also retry.
    async function withDecodedPhoto(blob, work) {
        let preparationFailure;
        const rememberFailure = error => {
            if (error?.photoPreparationError) preparationFailure = error;
        };
        let url, image;
        try {
            url = URL.createObjectURL(blob);
            image = await loadPhotoImage(url);
            return await work(image, image.naturalWidth, image.naturalHeight);
        } catch (error) { rememberFailure(error); }
        finally {
            if (image) image.removeAttribute('src');
            if (url) URL.revokeObjectURL(url);
        }

        if (typeof createImageBitmap === 'function') {
            let bitmap;
            try {
                bitmap = await createImageBitmap(blob);
                if (!bitmap.width || !bitmap.height) throw new Error('Nieprawidłowy rozmiar zdjęcia.');
                return await work(bitmap, bitmap.width, bitmap.height);
            } catch (error) { rememberFailure(error); }
            finally { bitmap?.close?.(); }
        }

        // A data URL avoids relying on the browser's blob-URL image loader.
        // Limit this last-resort base64 representation to avoid excessive phone memory.
        if (blob.size <= 15 * 1024 * 1024) {
            let image;
            try {
                const dataUrl = await readPhotoWithReader(blob, 'readAsDataURL');
                image = await loadPhotoImage(dataUrl);
                return await work(image, image.naturalWidth, image.naturalHeight);
            } catch (error) { rememberFailure(error); }
            finally { if (image) image.removeAttribute('src'); }
        }

        if (preparationFailure) throw preparationFailure;
        if (blob.type === 'image/heic' || blob.type === 'image/heif') {
            throw new Error('To zdjęcie jest w formacie HEIC/HEIF. Przeglądarka nie umie go odczytać. Zapisz kopię w formacie JPG.');
        }
        throw new Error('Przeglądarka nie może odczytać zdjęcia. Spróbuj wybrać plik z aplikacji Pliki albo zapisać jego kopię w Galerii.');
    }

    function photoPreparationError(message) {
        const error = new Error(message);
        error.photoPreparationError = true;
        return error;
    }

    function canvasPhoto(canvas, type, quality) {
        return new Promise((resolve, reject) => {
            try { canvas.toBlob(resolve, type, quality); }
            catch (_) { reject(photoPreparationError('Nie udało się przygotować obrazu.')); }
        });
    }

    function scaledPhotoCanvas(image, width, height, white = false) {
        if (!width || !height || !Number.isFinite(width) || !Number.isFinite(height)) {
            throw photoPreparationError('Nieprawidłowy rozmiar zdjęcia.');
        }
        const scale = Math.min(1, 1600 / Math.max(width, height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(width * scale));
        canvas.height = Math.max(1, Math.round(height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) throw photoPreparationError('Nie udało się przygotować obrazu.');
        try {
            if (white) {
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }
            ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
            return { canvas, scale };
        } catch (error) {
            canvas.width = canvas.height = 1;
            throw error;
        }
    }


    async function preparePostPhoto(file) {
        const blob = await readSelectedPhoto(file);
        // Keep existing support for GIF and WebP animations, rather than flattening
        // them into a single canvas frame as part of this compatibility update.
        if (blob.type === 'image/gif' || blob.type === 'image/webp') {
            if (blob.size > 10 * 1024 * 1024) throw new Error('Zdjęcie przekracza 10 MB.');
            return blob;
        }
        return withDecodedPhoto(blob, async (image, width, height) => {
            const { canvas, scale } = scaledPhotoCanvas(image, width, height);
            try {
                let compressed = await canvasPhoto(canvas, 'image/webp', 0.8);
                // Some browsers fall back to PNG if their WebP encoder is unavailable.
                if (!compressed || !PHOTO_EXTENSIONS[compressed.type] ||
                    (compressed.type === 'image/png' && blob.type !== 'image/png')) {
                    const result = scaledPhotoCanvas(image, width, height, blob.type !== 'image/png');
                    try {
                        compressed = await canvasPhoto(result.canvas, blob.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.82);
                    } finally { result.canvas.width = result.canvas.height = 1; }
                }
                if (compressed && PHOTO_EXTENSIONS[compressed.type] && compressed.size > 0 &&
                    compressed.size <= 10 * 1024 * 1024 &&
                    (compressed.size < blob.size || scale < 1 || !PHOTO_EXTENSIONS[blob.type] || blob.size > 10 * 1024 * 1024)) {
                    return compressed;
                }
                // Same size/quality behavior as before: retain small, decoded originals.
                if (PHOTO_EXTENSIONS[blob.type] && blob.size <= 10 * 1024 * 1024) return blob;
                throw photoPreparationError('Nie udało się zmniejszyć zdjęcia do 10 MB. Wybierz mniejszy plik.');
            } finally { canvas.width = canvas.height = 1; }
        });
    }

    const imageInput = form.querySelector('#postImages');
    let photoBatch = null;
    function rememberPhotos() {
        const selected = Array.from(imageInput.files || []);
        if (!selected.length) {
            photoBatch = null;
            if (!submit.disabled) status.textContent = '';
            return null;
        }
        const batch = { promise: null };
        photoBatch = batch;
        if (!submit.disabled) status.textContent = 'Przygotowywanie zdjęć…';
        // Start reading immediately after the mobile picker returns. Prepare files
        // sequentially to limit memory use, and never upload during selection.
        batch.promise = (async () => {
            if (selected.length > 5) throw new Error('Możesz dodać maksymalnie 5 zdjęć!');
            const prepared = [];
            for (const file of selected) {
                if (photoBatch !== batch) throw new Error('Wybór zdjęć został zmieniony.');
                prepared.push(await preparePostPhoto(file));
            }
            return { files: prepared };
        })().catch(error => ({ error })).then(result => {
            batch.failed = !!result.error;
            if (photoBatch === batch && !wall.hidden && !submit.disabled) {
                status.textContent = result.error
                    ? 'Błąd zdjęcia: ' + result.error.message
                    : 'Zdjęcia gotowe do publikacji ♡';
            }
            return result;
        });
        return batch;
    }
    imageInput.addEventListener('change', rememberPhotos);


    message.addEventListener("input", () => {

        counter.textContent =
            message.value.length + " / 3000";

    });
function renderLatestPosts(posts) {
    const latest = document.getElementById("latest-posts");

    if (!latest) return;

    latest.replaceChildren();

    const recent = (posts || []).slice(0, 3);

    if (recent.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty";
        empty.textContent = "Nie ma jeszcze żadnych wpisów.";
        latest.appendChild(empty);
        return;
    }

    recent.forEach((post, index) => {
        const item = document.createElement("div");

        item.style.cssText = `
            padding: 10px 0;
            border-bottom: ${index < recent.length - 1
                ? "1px solid #e6a1c5" : "none"};
        `;

        const author = document.createElement("strong");
        author.style.color = "#c52380";
        author.textContent = post.author?.nickname || "Użytkowniczka";

        const date = document.createElement("div");
        date.style.cssText = "font-size:11px;color:#a87995;";
        date.textContent = new Date(post.created_at)
            .toLocaleString("pl-PL");

        const content = document.createElement("div");
        content.style.cssText = `
            margin-top: 6px;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        `;

        const message = post.content || "";

        content.textContent = message.length > 180
            ? message.slice(0, 180) + "..."
            : message;

        item.append(author, date, content);

        if (post.image_paths?.length) {
            const photos = document.createElement("div");
            photos.style.cssText = "font-size:11px;color:#c52380;";
            photos.textContent = "📷 Zdjęcia: " + post.image_paths.length;
            item.appendChild(photos);
        }

        latest.appendChild(item);
    });
}
    async function loadPosts(currentRequest) {

        feed.textContent = "Wczytywanie postów...";

        try {
const { data: userData, error: userError } =
    await window.girlsDb.auth.getUser();

if (currentRequest !== requestId) return;

if (userError || !userData.user) {
    throw new Error("Nie jesteś zalogowana.");
}

const currentUserId = userData.user.id;
            const projection = `
                id, author_id, content, created_at,
                author:profiles!posts_author_id_fkey(nickname, avatar_path),
                image_paths, comment_count:post_comments(count),
                likes:post_likes(user_id, emoji, member:profiles!post_likes_user_id_fkey(nickname))
            `;
            const [postsResult, pinsResult] = await Promise.all([
                window.girlsDb.from("posts").select(projection)
                    .order("created_at", { ascending: false }).limit(100),
                window.girlsDb.from("post_pins").select("post_id,created_at")
                    .order("created_at", { ascending: false })
            ]);
            if (currentRequest !== requestId) return;
            if (postsResult.error) throw postsResult.error;
            if (pinsResult.error) throw pinsResult.error;
            const recentPosts = postsResult.data || [];
            const pins = pinsResult.data || [];
            const postsById = new Map(recentPosts.map(post => [post.id, post]));
            const missing = pins.map(pin => pin.post_id).filter(id => !postsById.has(id));
            const extras = await Promise.all(Array.from(
                { length: Math.ceil(missing.length / 50) }, (_, index) =>
                    window.girlsDb.from("posts").select(projection)
                        .in("id", missing.slice(index * 50, index * 50 + 50))
            ));
            if (currentRequest !== requestId) return;
            extras.forEach(result => {
                if (result.error) throw result.error;
                (result.data || []).forEach(post => postsById.set(post.id, post));
            });
            const pinnedIds = new Set(pins.map(pin => pin.post_id));
            const posts = [
                ...pins.map(pin => postsById.get(pin.post_id)).filter(Boolean),
                ...recentPosts.filter(post => !pinnedIds.has(post.id))
            ];
            // Strona główna zachowuje dotychczasową kolejność najnowszych wpisów.
            renderLatestPosts(recentPosts);
            feed.replaceChildren();

            if (!posts.length) {

                feed.textContent =
                    "Nie ma jeszcze żadnych postów. " +
                    "Dodaj wpis! ♡";

                return;

            }

            posts.forEach(post => {

                const card = document.createElement("article");
                card.className = "wall-box wall-content";

                const author = document.createElement("div");
                author.className = "wall-author";

                author.textContent =
                    post.author?.nickname || "Użytkowniczka";

                const date = document.createElement("div");
                date.className = "wall-date";

                date.textContent =
                    new Date(post.created_at)
                        .toLocaleString("pl-PL");

                const text = document.createElement("div");
                text.className = "wall-message";
                text.textContent = post.content;
const postGallery = document.createElement("div");

postGallery.style.cssText = `
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 8px;
    margin: 12px 0;
`;

(post.image_paths || []).forEach(async path => {
    const photo = document.createElement("img");

    photo.alt = "Zdjęcie z posta";

    photo.style.cssText = `
        width: 100%;
        aspect-ratio: 1;
        object-fit: cover;
        border: 1px solid #e6a1c5;
        border-radius: 3px;
    `;

    postGallery.appendChild(photo);

    try {
        const { data, error } = await window.girlsDb.storage
            .from("post-images")
            .download(path);

        if (error) throw error;
        if (!postGallery.isConnected) return;

        const url = URL.createObjectURL(data);

        photo.onload = () => URL.revokeObjectURL(url);
        photo.onerror = () => URL.revokeObjectURL(url);
        photo.src = url;
photo.style.cursor = "zoom-in";
photo.tabIndex = 0;
photo.setAttribute("role", "button");

photo.addEventListener("click", () => {
    const preview = document.createElement("dialog");

    preview.style.cssText = `
        padding: 12px;
        border: 2px solid #c52380;
        border-radius: 6px;
        background: white;
        max-width: 90vw;
    `;

    const fullImage = document.createElement("img");
    const fullUrl = URL.createObjectURL(data);

    fullImage.src = fullUrl;
    fullImage.alt = "Powiększone zdjęcie";

    fullImage.style.cssText = `
        display: block;
        max-width: 85vw;
        max-height: 80vh;
        object-fit: contain;
    `;

    const close = document.createElement("button");
    close.textContent = "✕ Zamknij";
    close.style.cssText = `
        display: block;
        margin-left: auto;
        margin-bottom: 8px;
        cursor: pointer;
        color: #c52380;
    `;

    close.onclick = () => preview.close();

    preview.append(close, fullImage);
    document.body.appendChild(preview);

    preview.addEventListener("close", () => {
        URL.revokeObjectURL(fullUrl);
        preview.remove();
        photo.focus();
    }, { once: true });

    preview.showModal();
});

photo.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        photo.click();
    }
});
    } catch (error) {
        photo.alt = "Nie udało się wczytać zdjęcia";
        console.error(error);
    }
});
                const footer = document.createElement("div");
                footer.className = "wall-footer";

                
let likes = (post.likes || []).map(row => ({
    ...row, owner_id: row.user_id, emoji: row.emoji || "❤️"
}));
let reactionBusy = false;
const reactionValid = () => currentRequest === requestId && !wall.hidden && card.isConnected;
const reactionProjection = "user_id,emoji,member:profiles!post_likes_user_id_fkey(nickname)";

const reactions = document.createElement("div");
reactions.className = "wall-reaction-row";
reactions.style.cssText = "display:flex;align-items:center;gap:7px;flex-wrap:wrap;";

const chips = document.createElement("div");
chips.className = "girls-reaction-chip-list";

const likeButton = document.createElement("button");
likeButton.type = "button";
likeButton.className = "girls-reaction-action";

const commentsLabel = document.createElement("span");
commentsLabel.textContent = "♡ Komentarze";

const likedBy = document.createElement("div");
likedBy.className = "girls-reaction-people";

const likeStatus = document.createElement("div");
likeStatus.className = "wall-reaction-status";
likeStatus.style.cssText = "font-size:11px;margin-top:5px;overflow-wrap:anywhere;";
likeStatus.setAttribute("role", "status");
likeStatus.setAttribute("aria-live", "polite");

function renderLikes() {
    const own = likes.find(row => row.user_id === currentUserId);
    likeButton.textContent = own ? own.emoji + " Zmień reakcję" : "☺ Reaguj";
    likeButton.disabled = reactionBusy || !window.GirlsReactions;
    likeButton.setAttribute("aria-pressed", String(!!own));

    window.GirlsReactions?.render({
        container: chips, people: likedBy, rows: likes,
        ownerId: currentUserId, onChoose: changePostReaction, disabled: reactionBusy
    });
}

likeButton.addEventListener("click", () => {
    if (!reactionValid() || reactionBusy) return;
    window.GirlsReactions?.open({
        current: likes.find(row => row.user_id === currentUserId)?.emoji,
        valid: reactionValid,
        onChoose: changePostReaction
    });
});

async function changePostReaction(emoji) {
    if (!reactionValid() || reactionBusy) return;
    reactionBusy = true;
    likeStatus.textContent = "";
    renderLikes();
    try {
        const previous = likes.find(row => row.user_id === currentUserId);
        const table = window.girlsDb.from("post_likes");
        if (previous && (!emoji || previous.emoji === emoji)) {
            const { error } = await table.delete()
                .eq("post_id", post.id).eq("user_id", currentUserId)
                .select("post_id").single();
            if (error) throw error;
            likes = likes.filter(row => row.user_id !== currentUserId);
        } else if (emoji) {
            const result = previous
                ? await table.update({ emoji }).eq("post_id", post.id).eq("user_id", currentUserId)
                    .select(reactionProjection).single()
                : await table.insert({ post_id: post.id, emoji })
                    .select(reactionProjection).single();
            if (result.error) throw result.error;
            likes = likes.filter(row => row.user_id !== currentUserId);
            likes.push({ ...result.data, owner_id: result.data.user_id });
        }
    } catch (error) {
        if (reactionValid()) likeStatus.textContent = "Błąd reakcji: " + error.message;
    } finally {
        reactionBusy = false;
        if (reactionValid()) renderLikes();
    }
}

reactions.append(chips, likeButton, commentsLabel);
footer.append(reactions, likedBy, likeStatus);

function commentAction(label) {

    const button = document.createElement("button");

    button.type = "button";
    button.textContent = label;

    button.style.cssText = `
        background: white;
        color: #c52380;
        border: 1px solid #d78ab6;
        padding: 8px 12px;
        margin-right: 5px;
        cursor: pointer;
        font: inherit;
    `;

    return button;
}

const commentsButton = commentAction(
    "💬 Komentarze (" +
    (post.comment_count?.[0]?.count ?? 0) +
    ")"
);

commentsLabel.replaceWith(commentsButton);

commentsButton.setAttribute("aria-expanded", "false");

const commentsSection = document.createElement("div");

commentsSection.hidden = true;

commentsSection.style.cssText = `
    margin-top: 15px;
    padding-top: 15px;
    border-top: 1px solid #ecc0d9;
`;

commentsSection.innerHTML = `
    <div class="comment-list"></div>

    <form class="comment-form">

        <textarea
            class="comment-input"
            placeholder="Napisz komentarz..."
            maxlength="2000"
            required
            style="
                width:100%;
                min-height:65px;
                background:#fff5fb;
                border:1px solid #d78ab6;
                padding:10px;
                margin-top:12px;
                font:inherit;
                resize:vertical;
                box-sizing:border-box;
            "
        ></textarea>

        <button
            class="wall-button"
            type="submit"
            style="margin-top:8px;"
        >
            Dodaj komentarz ♡
        </button>

    </form>

    <p class="comment-status" role="status"></p>
`;

footer.appendChild(commentsSection);

const commentList =
    commentsSection.querySelector(".comment-list");

const commentForm =
    commentsSection.querySelector(".comment-form");

const commentInput =
    commentsSection.querySelector(".comment-input");

const commentStatus =
    commentsSection.querySelector(".comment-status");

const commentSubmit =
    commentForm.querySelector("button");

let commentLoadVersion = 0;
const replyOpen = new Set(), replyDrafts = new Map();

async function loadComments() {
    const version = ++commentLoadVersion;
    const commentsById = new Map();
    const pageSize = 100;
    let count = 0;
    for (let offset = 0; ; offset += pageSize) {
        const { data: rows, count: total, error } = await window.girlsDb
            .from("post_comments")
            .select("id,author_id,content,created_at,reply_to,author:profiles!post_comments_author_id_fkey(nickname)",
                offset === 0 ? { count: "exact" } : {})
            .eq("post_id", post.id)
            .order("created_at", { ascending: false }).order("id", { ascending: false })
            .range(offset, offset + pageSize - 1);
        if (currentRequest !== requestId || version !== commentLoadVersion) return;
        if (error) throw error;
        if (offset === 0) count = total || 0;
        for (const row of rows || []) commentsById.set(row.id, row);
        if (!rows || rows.length < pageSize || offset + pageSize >= count) break;
    }
    const comments = [...commentsById.values()];
    commentsButton.textContent = "💬 Komentarze (" + count + ")";
    commentList.replaceChildren();
    if (!comments.length) {
        commentList.textContent = "Nie ma jeszcze komentarzy.";
        return;
    }
    const commentIds = new Set(comments.map(comment => comment.id));
    const threadChildren = new Map();
    for (const comment of comments) {
        if (!comment.reply_to) continue;
        if (!threadChildren.has(comment.reply_to)) threadChildren.set(comment.reply_to, []);
        threadChildren.get(comment.reply_to).push(comment);
    }
    for (const rows of threadChildren.values()) rows.reverse();

    function commentCardFor(comment, isReply = false) {

        const commentCard = document.createElement("div");
        commentCard.className = isReply ? "wall-comment-reply" : "wall-comment-root";

        commentCard.style.cssText = `
            background: #fff0f8;
            border: 1px solid #ecc0d9;
            padding: 12px;
            margin-bottom: 8px;
            color: #632344;
            overflow-wrap: anywhere;
        `;

        const commentAuthor = document.createElement("b");

        commentAuthor.textContent =
            comment.author?.nickname || "Użytkowniczka";

        commentAuthor.style.color = "#c52380";

        const commentDate = document.createElement("div");

        commentDate.textContent =
            new Date(comment.created_at)
                .toLocaleString("pl-PL");

        commentDate.style.cssText = `
            font-size:11px;
            color:#a87995;
            margin-top:4px;
        `;

        const commentText = document.createElement("p");

        commentText.textContent = comment.content;
        commentText.style.whiteSpace = "pre-wrap";

        commentCard.append(
            commentAuthor,
            commentDate,
            commentText
        );

        if (comment.author_id === currentUserId) {

            const editComment =
                commentAction("✎ Edytuj");

            const deleteComment =
                commentAction("Usuń");

            editComment.addEventListener("click", async () => {

                const newText = prompt(
                    "Edytuj komentarz:",
                    comment.content
                );

                if (newText === null) return;

                if (!newText.trim() ||
                    newText.length > 2000) {

                    commentStatus.textContent =
                        "Nieprawidłowa długość komentarza.";

                    return;
                }

                editComment.disabled = true;

                try {

                    const { error } = await window.girlsDb
                        .from("post_comments")
                        .update({
                            content: newText.trim()
                        })
                        .eq("id", comment.id)
                        .select("id")
                        .single();

                    if (error) throw error;

                    commentStatus.textContent =
                        "Zapisano zmiany.";

                    await loadComments();

                } catch (error) {

                    commentStatus.textContent =
                        "Błąd: " + error.message;

                } finally {

                    editComment.disabled = false;

                }
            });

            deleteComment.addEventListener("click", async () => {

                if (!confirm(isReply ? "Usunąć tę odpowiedź?" : "Usunąć ten komentarz wraz z odpowiedziami?")) {
                    return;
                }

                deleteComment.disabled = true;

                try {

                    const { error } = await window.girlsDb
                        .from("post_comments")
                        .delete()
                        .eq("id", comment.id)
                        .select("id")
                        .single();

                    if (error) throw error;

                    commentStatus.textContent =
                        isReply ? "Odpowiedź usunięta." : "Komentarz usunięty.";

                    await loadComments();

                } catch (error) {

                    commentStatus.textContent =
                        "Błąd: " + error.message;

                } finally {

                    deleteComment.disabled = false;

                }
            });

            commentCard.append(
                editComment,
                deleteComment
            );

        }

        if (!isReply) {
            const replyButton = commentAction("↳ Odpowiedz");
            const replies = document.createElement("div");
            replies.style.cssText = "margin:10px 0 0 8px;padding-left:9px;border-left:2px solid var(--gst-border,#ecc0d9);min-width:0;";
            for (const child of (threadChildren.get(comment.id) || [])) replies.append(commentCardFor(child, true));
            const replyForm = document.createElement("form");
            replyForm.hidden = !replyOpen.has(comment.id);
            replyForm.style.cssText = "margin:8px 0 0 8px;min-width:0;";
            const replyInput = document.createElement("textarea");
            replyInput.className = "comment-input";
            replyInput.placeholder = "Odpowiedz " + (comment.author?.nickname || "na komentarz") + "…";
            replyInput.maxLength = 2000;
            replyInput.required = true;
            replyInput.setAttribute("aria-label", "Odpowiedź na komentarz");
            replyInput.style.cssText = "width:100%;min-height:60px;box-sizing:border-box;font:inherit;resize:vertical;";
            replyInput.value = replyDrafts.get(comment.id) || "";
            replyInput.oninput = () => replyDrafts.set(comment.id, replyInput.value);
            const send = commentAction("Wyślij odpowiedź ♡");
            send.type = "submit";
            const cancel = commentAction("Anuluj");
            replyForm.append(replyInput, send, cancel);
            function toggle(open) {
                replyForm.hidden = !open;
                replyButton.setAttribute("aria-expanded", String(open));
                if (open) { replyOpen.add(comment.id); replyInput.focus(); }
                else replyOpen.delete(comment.id);
            }
            replyButton.setAttribute("aria-expanded", String(!replyForm.hidden));
            replyButton.onclick = () => toggle(replyForm.hidden);
            cancel.onclick = () => toggle(false);
            replyForm.onsubmit = async event => {
                event.preventDefault();
                const value = replyInput.value.trim();
                if (send.disabled || !value || value.length > 2000 || currentRequest !== requestId) return;
                send.disabled = cancel.disabled = replyInput.disabled = true;
                commentStatus.textContent = "Dodawanie odpowiedzi…";
                try {
                    const { error } = await window.girlsDb.from("post_comments")
                        .insert({ post_id: post.id, reply_to: comment.id, content: value });
                    if (error) throw error;
                    replyDrafts.delete(comment.id);
                    replyOpen.delete(comment.id);
                    commentStatus.textContent = "";
                    await loadComments();
                } catch (error) {
                    commentStatus.textContent = "Błąd odpowiedzi: " + error.message;
                } finally {
                    send.disabled = cancel.disabled = replyInput.disabled = false;
                }
            };
            commentCard.append(replyButton);
            if (replies.children.length) commentCard.append(replies);
            commentCard.append(replyForm);
        }
        return commentCard;
    }
    for (const comment of comments) {
        if (!comment.reply_to) commentList.append(commentCardFor(comment));
        else if (!commentIds.has(comment.reply_to)) {
            // Don't silently lose an answer if its parent disappeared while paging.
            const detached = commentCardFor(comment, true);
            const label = document.createElement("small");
            label.textContent = "Odpowiedź na niedostępny komentarz";
            detached.prepend(label);
            commentList.append(detached);
        }
    }
}

commentsButton.addEventListener("click", async () => {

    commentsSection.hidden = !commentsSection.hidden;

    commentsButton.setAttribute(
        "aria-expanded",
        String(!commentsSection.hidden)
    );

    if (!commentsSection.hidden) {

        commentStatus.textContent = "";

        try {
            await loadComments();
        } catch (error) {
            commentStatus.textContent = error.message;
        }

    }

});

commentForm.addEventListener("submit", async event => {

    event.preventDefault();

    const value = commentInput.value.trim();

    if (!value) return;

    commentSubmit.disabled = true;
    commentInput.disabled = true;

    commentStatus.textContent = "Dodawanie komentarza...";

    try {

        const { error } = await window.girlsDb
            .from("post_comments")
            .insert({
                post_id: post.id,
                content: value
            });

        if (error) throw error;

        commentInput.value = "";
        commentStatus.textContent = "";

        await loadComments();

    } catch (error) {

        commentStatus.textContent =
            "Błąd: " + error.message;

    } finally {

        commentSubmit.disabled = false;
        commentInput.disabled = false;

    }

});


renderLikes();


                
const postHeader = document.createElement("div");

postHeader.style.cssText = `
    display: flex;
    align-items: center;
    gap: 12px;
`;

const postAvatar = document.createElement("div");

postAvatar.style.cssText = `
    width: 50px;
    height: 50px;
    flex-shrink: 0;
    background: #f5cce3;
    border: 1px solid #d78ab6;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #c52380;
    font-size: 24px;
    overflow: hidden;
`;

postAvatar.textContent = "♡";

const authorInfo = document.createElement("div");

authorInfo.append(author, date);

postHeader.append(postAvatar, authorInfo);
postHeader.style.flexWrap = "wrap";
authorInfo.style.minWidth = "0";
authorInfo.style.overflowWrap = "anywhere";

const pinned = pinnedIds.has(post.id);
const pinButton = document.createElement("button");
pinButton.type = "button";
pinButton.className = "wall-pin-button";
pinButton.textContent = pinned ? "📌 Odepnij" : "📌 Przypnij";
pinButton.setAttribute("aria-pressed", String(pinned));
pinButton.title = pinned ? "Odepnij post" : "Przypnij post na górze tablicy";
postHeader.appendChild(pinButton);

pinButton.onclick = async () => {
    if (pinButton.disabled || currentRequest !== requestId) return;
    pinButton.disabled = true;
    try {
        const table = window.girlsDb.from("post_pins");
        const result = pinned
            ? await table.delete().eq("post_id", post.id)
            : await table.insert({ post_id: post.id });
        if (result.error) throw result.error;
        if (currentRequest !== requestId) return;
        status.textContent = pinned ? "Post odpięty." : "Post przypięty.";
        await loadPosts(currentRequest);
    } catch (error) {
        if (currentRequest === requestId) status.textContent = "Błąd przypięcia: " + error.message;
    } finally {
        pinButton.disabled = false;
    }
};

if (post.author?.avatar_path) {

    window.girlsDb.storage
        .from("avatars")
        .download(post.author.avatar_path)
        .then(async ({ data: file, error }) => {

            if (error) return;

            if (currentRequest !== requestId) return;

            const picture = document.createElement("img");

            picture.alt = post.author.nickname;

            picture.style.cssText = `
                width: 100%;
                height: 100%;
                object-fit: cover;
            `;

            const url = URL.createObjectURL(file);

            try {

                picture.src = url;

                await picture.decode();

                if (
                    currentRequest === requestId &&
                    postAvatar.isConnected
                ) {

                    postAvatar.replaceChildren(picture);

                }

            } finally {

                URL.revokeObjectURL(url);

            }

        })
        .catch(() => {});

}


if (post.author_id === currentUserId) {

    const actions = document.createElement("div");

    actions.style.cssText = `
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 12px;
    `;

    function smallButton(label) {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = label;

        button.style.cssText = `
            background: white;
            color: #c52380;
            border: 1px solid #d78ab6;
            padding: 6px 10px;
            font-size: 11px;
            cursor: pointer;
        `;

        return button;
    }

    const editButton = smallButton("✎ Edytuj");
    const deleteButton = smallButton("Usuń");

    actions.append(editButton, deleteButton);

    footer.appendChild(actions);

    const editor = document.createElement("div");

    editor.hidden = true;

    const editInput = document.createElement("textarea");

    editInput.value = post.content;
    editInput.maxLength = 3000;

    editInput.style.cssText = `
        width: 100%;
        min-height: 100px;
        padding: 12px;
        margin: 15px 0 10px;
        background: #fff5fb;
        border: 1px solid #d78ab6;
        font: inherit;
        resize: vertical;
        box-sizing: border-box;
    `;

    const saveButton = smallButton("Zapisz zmiany ♡");
    const cancelButton = smallButton("Anuluj");

    editor.append(editInput, saveButton, cancelButton);

    editButton.addEventListener("click", () => {

        editInput.value = post.content;

        text.hidden = true;
        editor.hidden = false;
        actions.hidden = true;

        editInput.focus();

    });

    cancelButton.addEventListener("click", () => {

        editor.hidden = true;
        text.hidden = false;
        actions.hidden = false;

    });

    saveButton.addEventListener("click", async () => {

        const newContent = editInput.value.trim();

        if (!newContent && !post.image_paths?.length) {
            status.textContent = "Post nie może być pusty.";
            return;
        }

        saveButton.disabled = true;
        cancelButton.disabled = true;
        editInput.disabled = true;

        try {

            const { error } = await window.girlsDb
                .from("posts")
                .update({ content: newContent })
                .eq("id", post.id)
                .select("id")
                .single();

            if (error) throw error;

            if (currentRequest !== requestId) return;

            status.textContent = "Zapisano zmiany! ♡";

            await loadPosts(currentRequest);

        } catch (error) {

            if (currentRequest === requestId) {
                status.textContent = "Błąd: " + error.message;
            }

        } finally {

            saveButton.disabled = false;
            cancelButton.disabled = false;
            editInput.disabled = false;

        }

    });

    deleteButton.addEventListener("click", async () => {

        if (!confirm("Czy na pewno usunąć ten post?")) {
            return;
        }

        deleteButton.disabled = true;
        editButton.disabled = true;

        try {

        const { data: deletedPost, error } = await window.girlsDb
    .from("posts")
    .delete()
    .eq("id", post.id)
    .select("id, image_paths")
    .single();

if (error) throw error;

let cleanupFailed = false;

const paths = (deletedPost.image_paths || []).filter(
    path => typeof path === "string" &&
        path.startsWith(post.author_id + "/")
);

if (paths.length > 0) {
    try {
        const { error: storageError } = await window.girlsDb
            .storage
            .from("post-images")
            .remove(paths);

        if (storageError) throw storageError;

    } catch (error) {
        cleanupFailed = true;
        console.error(error);
    }
}

if (currentRequest !== requestId) return;

status.textContent = cleanupFailed
    ? "Post usunięty, ale nie udało się usunąć zdjęć."
    : "Post usunięty.";

await loadPosts(currentRequest);

        } catch (error) {

            if (currentRequest === requestId) {
                status.textContent = "Błąd: " + error.message;
            }

        } finally {

            deleteButton.disabled = false;
            editButton.disabled = false;

        }

    });

    card.append(postHeader, text, editor, footer);

} else {

    card.append(postHeader, text, footer);

}


if (post.image_paths?.length) {
    text.after(postGallery);
}
                if (pinned) {
                    const mark = document.createElement("div");
                    mark.className = "wall-pinned-label";
                    mark.textContent = "📌 Przypięty post";
                    card.prepend(mark);
                }
                feed.appendChild(card);

            });

        } catch (error) {

            if (currentRequest !== requestId) return;

            feed.textContent =
                "Nie udało się wczytać postów: " +
                error.message;

        }

    }

    form.addEventListener("submit", async event => {

        event.preventDefault();

        const currentRequest = requestId;

       const text = message.value.trim();
const selected = Array.from(imageInput.files || []);

if (!text && selected.length === 0) return;

if (selected.length > 5) {
    status.textContent = "Możesz dodać maksymalnie 5 zdjęć!";
    return;
}

if (submit.disabled) return;
const batch = selected.length ? (photoBatch && !photoBatch.failed ? photoBatch : rememberPhotos()) : null;
submit.disabled = true;
imageInput.disabled = true;
status.textContent = "Publikowanie...";

try {
    const imagePaths = [];
    const images = window.girlsDb.storage.from("post-images");

    try {
        const prepared = batch ? await batch.promise : { files: [] };
        if (prepared.error) throw prepared.error;
        if (batch && photoBatch !== batch) throw new Error('Wybór zdjęć został zmieniony.');
        if (currentRequest !== requestId) return;
        const { data: { user }, error: authError } =
            await window.girlsDb.auth.getUser();

        if (authError) throw authError;
        if (!user) throw new Error("Zaloguj się ponownie.");
        if (currentRequest !== requestId) return;

        for (const uploadFile of prepared.files) {
            const path = user.id + "/" +
                crypto.randomUUID() + "." + PHOTO_EXTENSIONS[uploadFile.type];
            const { error: uploadError } = await images.upload(path, uploadFile, {
                contentType: uploadFile.type,
                upsert: false
            });
            if (uploadError) throw uploadError;
            imagePaths.push(path);
        }

        const { error } = await window.girlsDb
            .from("posts")
            .insert({
                content: text,
                image_paths: imagePaths
            });

        if (error) throw error;

    } catch (error) {
        if (imagePaths.length > 0) {
            await images.remove(imagePaths);
        }
        throw error;
    }

            if (currentRequest !== requestId) return;
            photoBatch = null;
            imageInput.value = "";

            message.value = "";
            counter.textContent = "0 / 3000";

            status.textContent = "Post opublikowany! ♡";

            await loadPosts(currentRequest);

        } catch (error) {

            if (currentRequest !== requestId) return;

            status.textContent = "Błąd: " + error.message;

        } finally {

            if (currentRequest === requestId) {

                submit.disabled = false;
                imageInput.disabled = false;

            }

        }

    });

    function showWall() {
        if (!wall.hidden && submit.disabled) return;

        const currentRequest = ++requestId;

        notice.hidden = true;
        wall.hidden = false;
        submit.disabled = false;

        status.textContent = "";

        loadPosts(currentRequest);

    }

    function hideWall() {

        requestId++;

        wall.hidden = true;

        feed.replaceChildren();

        photoBatch = null;
        imageInput.disabled = false;
        form.reset();

        counter.textContent = "0 / 3000";

        status.textContent = "";

        submit.disabled = false;

    }

    postsButton.addEventListener("click", showWall);

    document.querySelectorAll("nav button")
        .forEach(button => {

            if (button !== postsButton) {

                button.addEventListener("click", hideWall);

            }

        });

   let latestRequestId = 0;

async function loadLatestPosts() {
    const current = ++latestRequestId;

    try {
        const { data: posts, error } = await window.girlsDb
            .from("posts")
            .select(`
                id,
                content,
                created_at,
                image_paths,
                author:profiles!posts_author_id_fkey(nickname)
            `)
            .order("created_at", { ascending: false })
            .limit(3);

        if (current !== latestRequestId) return;
        if (error) throw error;

        renderLatestPosts(posts);

    } catch (error) {
        if (current !== latestRequestId) return;

        console.error(error);

        document.getElementById("latest-posts").textContent =
            "Nie udało się wczytać najnowszych wpisów.";
    }
}

const homeButton = Array.from(
    document.querySelectorAll("nav button")
).find(button =>
    button.textContent.includes("Strona główna")
);

homeButton?.addEventListener("click", loadLatestPosts);

window.girlsDb.auth.onAuthStateChange((event, session) => {
    if (!session) {
        latestRequestId++;
        renderLatestPosts([]);
        hideWall();
        return;
    }

    if (event === "INITIAL_SESSION" || event === "SIGNED_IN") {
        const scheduled = latestRequestId;

        setTimeout(() => {
            if (scheduled === latestRequestId) {
                loadLatestPosts();
            }
        }, 0);
    }
});

})();
