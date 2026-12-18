(() => {
    const galleryButton = document.querySelector(
        'button[data-page="Galeria"]'
    );

    const content = document.querySelector("#subpage .panel-content");
    const notice = content.querySelector(".notice");

    const gallery = document.createElement("section");

    gallery.id = "girls-gallery-main";
    gallery.hidden = true;

    content.appendChild(gallery);

    const bucket = window.girlsDb.storage.from("gallery-photos");

    const style = document.createElement("style");

    style.textContent = `
        .album-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
            gap: 12px;
        }

        .album-card {
            padding: 0;
            min-width: 0;
            background: white;
            border: 1px solid #d78ab6;
            color: #a52169;
            font: inherit;
            font-weight: bold;
            cursor: pointer;
            overflow: hidden;
        }

        .album-card:hover {
            background: #fff0f8;
        }

        .album-new {
            min-height: 150px;
            border: 2px dashed #d78ab6;
            background: #fff8fc;
        }

        .album-cover {
            display: flex;
            align-items: center;
            justify-content: center;
            aspect-ratio: 16 / 9;
            background: #fff0f8;
            color: #d78ab6;
            overflow: hidden;
            font-size: 24px;
        }

        .album-cover img,
        .album-photo img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

        .album-name {
            display: block;
            padding: 10px;
            overflow-wrap: anywhere;
        }

        .album-count {
            display: block;
            font-size: 10px;
            font-weight: normal;
            margin-top: 4px;
        }

        .album-photo-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
            gap: 8px;
            margin-top: 12px;
        }

        .album-photo {
            aspect-ratio: 1;
            background: #fff0f8;
            border: 1px solid #e6a1c5;
            overflow: hidden;
        }

        .gallery-action {
            background: #fff0f8;
            color: #c52380;
            border: 1px solid #d78ab6;
            padding: 7px 12px;
            cursor: pointer;
            font: inherit;
            margin-right: 5px;
        }
    `;

    document.head.appendChild(style);

    let requestId = 0;
    let observers = [];
let activePhotoPreview = null;

function closePhotoPreview() {
    if (!activePhotoPreview) return;

    const { dialog, url } = activePhotoPreview;

    activePhotoPreview = null;

    if (dialog.open) dialog.close();

    dialog.remove();
    URL.revokeObjectURL(url);
}

function openPhotoPreview(photo, blob, request) {
    if (request !== requestId) return;

    closePhotoPreview();

    const dialog = document.createElement("dialog");

    dialog.style.cssText = `
        padding: 12px;
        border: 2px solid #c52380;
        background: white;
        max-width: 90vw;
    `;

    const url = URL.createObjectURL(blob);

    const image = document.createElement("img");

    image.src = url;
    image.alt = "Zdjęcie z albumu";

    image.style.cssText = `
        display: block;
        max-width: 85vw;
        max-height: 80vh;
        object-fit: contain;
        margin: 0 auto;
    `;

    const controls = document.createElement("div");

    controls.style.cssText = `
        display: flex;
        justify-content: flex-end;
        flex-wrap: wrap;
        margin-bottom: 10px;
    `;

    const close = action("✕ Zamknij", closePhotoPreview);

    const remove = action("Usuń zdjęcie", async () => {
        if (!confirm("Czy na pewno trwale usunąć to zdjęcie?")) return;

        remove.disabled = true;

        let deleted = false;

        try {
            const { data: removedPhoto, error } = await window.girlsDb
                .from("gallery_photos")
                .delete()
                .eq("id", photo.id)
                .select("file_path")
                .single();

            if (error) throw error;

            deleted = true;

            const { error: storageError } = await bucket.remove([
                removedPhoto.file_path
            ]);

            if (storageError) throw storageError;

            if (request === requestId) {
                closePhotoPreview();
                showAlbum(photo.album_id);
            }

        } catch (error) {
            if (request !== requestId) return;

            if (deleted) {
                alert("Zdjęcie usunięto z albumu, ale nie udało się usunąć pliku.");
                closePhotoPreview();
                showAlbum(photo.album_id);
            } else {
                alert("Błąd: " + error.message);
                remove.disabled = false;
            }
        }
    });

    controls.append(remove, close);
    dialog.append(controls, image);

    document.body.appendChild(dialog);

    activePhotoPreview = { dialog, url };

    dialog.addEventListener("close", () => {
        if (activePhotoPreview?.dialog === dialog) {
            closePhotoPreview();
        }
    });

    dialog.showModal();
}
    function beginView() {
        closePhotoPreview();
        observers.forEach(observer => observer.disconnect());
        observers = [];

        return ++requestId;
    }

    function action(label, callback) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "gallery-action";
        button.textContent = label;
        button.onclick = callback;

        return button;
    }

    function loadPicture(holder, path, request, photo = null) {
        async function download() {
            try {
                const { data, error } = await bucket.download(path);

                if (request !== requestId || !holder.isConnected) return;
                if (error) throw error;

                const img = document.createElement("img");
                const url = URL.createObjectURL(data);

                img.alt = "Zdjęcie z galerii";
                img.onload = () => URL.revokeObjectURL(url);
                img.onerror = () => URL.revokeObjectURL(url);
                img.src = url;

                holder.replaceChildren(img);
if (photo) {
    holder.style.cursor = "zoom-in";
    holder.tabIndex = 0;
    holder.setAttribute("role", "button");
    holder.setAttribute("aria-label", "Powiększ zdjęcie");

    holder.onclick = () => openPhotoPreview(photo, data, request);

    holder.onkeydown = event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            holder.click();
        }
    };
}
            } catch (error) {
                if (request === requestId) {
                    holder.textContent = "Nie udało się wczytać zdjęcia";
                }
            }
        }

        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver(entries => {
                if (entries.some(entry => entry.isIntersecting)) {
                    observer.disconnect();
                    download();
                }
            }, {
                rootMargin: "200px"
            });

            observers.push(observer);
            observer.observe(holder);

        } else {
            download();
        }
    }

    async function showGallery() {
        const request = beginView();

        gallery.hidden = false;
        notice.hidden = true;
        gallery.textContent = "Wczytywanie...";

        try {
            const { data: albums, error } = await window.girlsDb
                .from("gallery_album_cards")
                .select("*")
                .order("created_at", { ascending: false });

            if (request !== requestId) return;
            if (error) throw error;

            gallery.replaceChildren();

            const grid = document.createElement("div");
            grid.className = "album-grid";

            const add = document.createElement("button");
            add.className = "album-card album-new";
            add.textContent = "+ Nowy album";

            add.onclick = async () => {
                const title = prompt("Nazwa albumu:");

                if (title === null || !title.trim()) return;

                const { error } = await window.girlsDb
                    .from("gallery_albums")
                    .insert({ title: title.trim() });

                if (request !== requestId) return;

                if (error) {
                    alert("Błąd: " + error.message);
                } else {
                    showGallery();
                }
            };

            grid.appendChild(add);
            gallery.appendChild(grid);

            albums.forEach(album => {
                const card = document.createElement("button");
                card.className = "album-card";

                const cover = document.createElement("span");
                cover.className = "album-cover";
                cover.textContent = "📷";

                const name = document.createElement("span");
                name.className = "album-name";
                name.textContent = album.title;

                const count = document.createElement("span");
                count.className = "album-count";
                count.textContent = "Zdjęcia: " + album.photo_count;

                name.appendChild(count);

                card.append(cover, name);
                card.onclick = () => showAlbum(album.id);

                grid.appendChild(card);

                if (album.cover_path) {
                    loadPicture(cover, album.cover_path, request);
                }
            });

        } catch (error) {
            if (request === requestId) {
                gallery.textContent = "Błąd: " + error.message;
            }
        }
    }

    async function showAlbum(id) {
        const request = beginView();

        gallery.textContent = "Wczytywanie...";

        try {
            const [albumResult, photoResult] = await Promise.all([
                window.girlsDb
                    .from("gallery_albums")
                    .select("*")
                    .eq("id", id)
                    .single(),

                window.girlsDb
                    .from("gallery_photos")
                    .select("*")
                    .eq("album_id", id)
                    .order("created_at")
                    .order("id")
            ]);

            if (request !== requestId) return;
            if (albumResult.error) throw albumResult.error;
            if (photoResult.error) throw photoResult.error;

            renderAlbum(albumResult.data, photoResult.data, request);

        } catch (error) {
            if (request === requestId) {
                gallery.textContent = "Błąd: " + error.message;
            }
        }
    }
async function uploadAlbumPhoto(albumId, file) {
    const extensions = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif"
    };

    if (!extensions[file.type]) {
        throw new Error("Nieobsługiwany format zdjęcia.");
    }

    let uploadFile = file;

    if (file.type === "image/jpeg" || file.type === "image/png") {
        const bitmap = await createImageBitmap(file);

        try {
            const scale = Math.min(
                1,
                1600 / Math.max(bitmap.width, bitmap.height)
            );

            const canvas = document.createElement("canvas");

            canvas.width = Math.max(1, Math.round(bitmap.width * scale));
            canvas.height = Math.max(1, Math.round(bitmap.height * scale));

            canvas.getContext("2d").drawImage(
                bitmap, 0, 0, canvas.width, canvas.height
            );

            const compressed = await new Promise(resolve => {
                canvas.toBlob(resolve, "image/webp", 0.8);
            });

            if (compressed && extensions[compressed.type] &&
                (compressed.size < file.size || scale < 1)) {
                uploadFile = compressed;
            }

        } finally {
            bitmap.close();
        }
    }

    if (uploadFile.size > 10 * 1024 * 1024) {
        throw new Error("Zdjęcie przekracza 10 MB.");
    }

    const path = albumId + "/" +
        crypto.randomUUID() + "." + extensions[uploadFile.type];

    try {
        const { error: uploadError } = await bucket.upload(
            path,
            uploadFile,
            {
                contentType: uploadFile.type,
                upsert: false
            }
        );

        if (uploadError) throw uploadError;

        const { error: insertError } = await window.girlsDb
            .from("gallery_photos")
            .insert({
                album_id: albumId,
                file_path: path
            });

        if (insertError) throw insertError;

    } catch (error) {
        try {
            const { data: existing, error: checkError } =
                await window.girlsDb
                    .from("gallery_photos")
                    .select("id")
                    .eq("file_path", path)
                    .maybeSingle();

            if (!checkError) {
                if (existing) return;

                await bucket.remove([path]);
            }

        } catch (cleanupError) {
            console.error(cleanupError);
        }

        throw error;
    }
}
    function renderAlbum(album, photos, request) {
        gallery.replaceChildren();

        const back = action("❮ Wróć", showGallery);

        const rename = action("Edytuj nazwę", async () => {
            const title = prompt("Nazwa albumu:", album.title);

            if (title === null || !title.trim()) return;

            const { error } = await window.girlsDb
                .from("gallery_albums")
                .update({ title: title.trim() })
                .eq("id", album.id)
                .select("id")
                .single();

            if (request !== requestId) return;

            if (error) {
                alert("Błąd: " + error.message);
            } else {
                showAlbum(album.id);
            }
        });

        const title = document.createElement("h3");
        title.style.color = "#c52380";
        title.textContent = album.title;

        gallery.append(back, rename, title);
        const removeAlbum = action("Usuń album", async () => {
    if (!confirm(
        "Czy na pewno trwale usunąć cały album wraz ze wszystkimi zdjęciami?"
    )) return;

    removeAlbum.disabled = true;

    try {
        const { data: paths, error } = await window.girlsDb
            .rpc("delete_gallery_album", {
                p_album_id: album.id
            });

        if (error) throw error;

        let cleanupFailed = !Array.isArray(paths);

        if (Array.isArray(paths)) {
            for (let i = 0; i < paths.length; i += 100) {
                try {
                    const { error: storageError } = await bucket.remove(
                        paths.slice(i, i + 100)
                    );

                    if (storageError) throw storageError;

                } catch (error) {
                    cleanupFailed = true;
                    console.error(error);
                }
            }
        }

        if (request === requestId) {
            if (cleanupFailed) {
                alert("Album usunięty, ale nie udało się usunąć wszystkich plików.");
            }

            showGallery();
        }

    } catch (error) {
        if (request === requestId) {
            alert("Błąd: " + error.message);
            removeAlbum.disabled = false;
        }
    }
});

title.before(removeAlbum);
const uploadForm = document.createElement("form");

uploadForm.style.cssText = `
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    margin-bottom: 12px;
`;

uploadForm.innerHTML = `
    <input
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple
        style="max-width:100%;font-size:11px;"
    >

    <button type="submit" class="gallery-action">
        📷 Dodaj zdjęcia
    </button>
`;

const uploadInput = uploadForm.querySelector("input");
const uploadButton = uploadForm.querySelector("button");

const uploadStatus = document.createElement("div");

uploadStatus.style.cssText = `
    font-size: 11px;
    color: #c52380;
`;

uploadForm.onsubmit = async event => {
    event.preventDefault();

    const files = Array.from(uploadInput.files);

    if (!files.length) return;

    if (files.length > 20) {
        uploadStatus.textContent = "Wybierz maksymalnie 20 zdjęć naraz.";
        return;
    }

    uploadButton.disabled = true;
    uploadInput.disabled = true;

    let saved = 0;
    const failed = [];

    for (let i = 0; i < files.length; i++) {
        if (request !== requestId) break;

        uploadStatus.textContent =
            "Zapisywanie zdjęcia " + (i + 1) + "/" + files.length;

        try {
            await uploadAlbumPhoto(album.id, files[i]);
            saved++;

        } catch (error) {
            failed.push(files[i].name + ": " + error.message);
        }
    }

    if (request !== requestId) return;

    if (failed.length) {
        alert(
            "Zapisano zdjęć: " + saved +
            "\nNie udało się dodać:\n" + failed.join("\n")
        );
    }

    showAlbum(album.id);
};

gallery.append(uploadForm, uploadStatus);
        const grid = document.createElement("div");
        grid.className = "album-photo-grid";

        gallery.appendChild(grid);

        photos.forEach(photo => {
            const tile = document.createElement("div");
            tile.className = "album-photo";

            grid.appendChild(tile);

            loadPicture(tile, photo.file_path, request, photo);
        });

        if (!photos.length) {
            const empty = document.createElement("p");
            empty.textContent = "Album jest jeszcze pusty.";
            empty.style.color = "#a87995";
            gallery.appendChild(empty);
        }
    }

    function hideGallery() {
        beginView();
        gallery.hidden = true;
        gallery.replaceChildren();
    }

    galleryButton.addEventListener("click", showGallery);

    document.querySelectorAll("nav button").forEach(button => {
        if (button !== galleryButton) {
            button.addEventListener("click", hideGallery);
        }
    });

    window.girlsDb.auth.onAuthStateChange((event, session) => {
        if (!session) hideGallery();
    });

})();