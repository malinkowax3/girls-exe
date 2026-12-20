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
    // Same standalone viewer in both galleries; no additional script or public URLs.
    function createPhotoViewer({photos,index,initialBlob,loadPhoto,valid,onDelete,onDeleted,onClose}){
        if(!photos.length||index<0||index>=photos.length||!valid())return null;
        const el=(tag,cls,label)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(label!==undefined)n.textContent=label;return n;};
        if(!document.getElementById('girls-photo-viewer-css')){
            const style=el('style');style.id='girls-photo-viewer-css';
            style.textContent=`
                .girls-photo-viewer{box-sizing:border-box;width:min(94vw,980px);max-width:94vw;max-height:95vh;max-height:95dvh;padding:12px;border:2px solid var(--gst-border,#d78ab6);background:var(--gst-surface,#fff);color:var(--gst-text,#632344);font:inherit;overflow:auto;}
                .girls-photo-viewer::backdrop{background:rgba(22,12,23,.82);}
                .girls-photo-viewer .gpv-toolbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:7px;margin-bottom:8px;}
                .girls-photo-viewer .gpv-tools{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-left:auto;}
                .girls-photo-viewer button{font:inherit;cursor:pointer;background:var(--gst-tint,#fff0f8);color:var(--gst-accenttext,#a52169);border:1px solid var(--gst-border,#d78ab6);padding:7px 10px;}
                .girls-photo-viewer button:focus-visible{outline:2px solid var(--gst-accent,#c52380);outline-offset:2px;}
                .girls-photo-viewer button:disabled{opacity:.35;cursor:default;}
                .girls-photo-viewer .gpv-counter{font-weight:bold;font-variant-numeric:tabular-nums;}
                .girls-photo-viewer .gpv-stage{display:grid;grid-template-columns:42px minmax(0,1fr) 42px;gap:7px;align-items:center;}
                .girls-photo-viewer .gpv-arrow{font-size:23px;padding:8px 0;min-height:44px;width:100%;}
                .girls-photo-viewer .gpv-frame{height:min(71vh,720px);height:min(71dvh,720px);min-width:0;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;overflow:hidden;touch-action:pan-y pinch-zoom;background:var(--gst-alt,#fdf5fa);}
                .girls-photo-viewer .gpv-frame img{display:block;width:100%;height:100%;min-width:0;min-height:0;object-fit:contain;user-select:none;-webkit-user-drag:none;}
                .girls-photo-viewer .gpv-message{margin:0;text-align:center;padding:8px;overflow-wrap:anywhere;color:var(--gst-muted,#89647a);}
                .girls-photo-viewer .gpv-caption{margin:8px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;max-height:16vh;overflow:auto;}
                .girls-photo-viewer [hidden]{display:none!important;}
                @media(max-width:540px){.girls-photo-viewer{width:96vw;max-width:96vw;padding:8px;}.girls-photo-viewer .gpv-stage{grid-template-columns:36px minmax(0,1fr) 36px;gap:4px;}.girls-photo-viewer .gpv-frame{height:65vh;height:65dvh;}.girls-photo-viewer .gpv-toolbar button{font-size:12px;padding:6px;}}
                @media(max-height:500px){.girls-photo-viewer .gpv-frame{height:55vh;height:55dvh;}}
            `;
            document.head.append(style);
        }
        const dialog=el('dialog','girls-photo-viewer');dialog.setAttribute('aria-label','Podgląd zdjęć');
        const toolbar=el('div','gpv-toolbar'),counter=el('span','gpv-counter'),tools=el('div','gpv-tools');
        counter.setAttribute('aria-live','polite');
        function button(label,aria,cls=''){
            const b=el('button',cls,label);b.type='button';b.setAttribute('aria-label',aria);return b;
        }
        const closeButton=button('✕ Zamknij','Zamknij podgląd');
        const remove=onDelete?button('Usuń zdjęcie','Usuń aktualnie wyświetlane zdjęcie'):null;
        if(remove)tools.append(remove);
        tools.append(closeButton);toolbar.append(counter,tools);
        const stage=el('div','gpv-stage'),frame=el('div','gpv-frame'),prev=button('❮','Poprzednie zdjęcie','gpv-arrow'),next=button('❯','Następne zdjęcie','gpv-arrow');
        const caption=el('p','gpv-caption'),status=el('p','gpv-message');status.setAttribute('role','status');
        stage.append(prev,frame,next);dialog.append(toolbar,stage,caption,status);
        document.body.append(dialog);

        let current=index,version=0,disposed=false,deleting=false,url=null,gesture=null;
        const viewer={dialog,close,move};
        function release(){
            if(url){URL.revokeObjectURL(url);url=null;}
        }
        function close(){
            if(disposed)return;disposed=true;version++;gesture=null;
            release();frame.replaceChildren();if(dialog.open)dialog.close();dialog.remove();onClose?.(viewer);
        }
        function available(){return !disposed&&valid();}
        function refreshButtons(){
            prev.disabled=deleting||current===0;
            next.disabled=deleting||current===photos.length-1;
            if(remove)remove.disabled=deleting;
            if((document.activeElement===prev&&prev.disabled)||(document.activeElement===next&&next.disabled))closeButton.focus({preventScroll:true});
        }
        function showMessage(label){
            frame.replaceChildren(el('p','gpv-message',label));
        }
        async function show(i,blob){
            if(!available()||deleting||i<0||i>=photos.length)return;
            current=i;
            const token=++version,photo=photos[i];
            release();
            counter.textContent=(i+1)+' / '+photos.length;
            caption.textContent=photo.caption||'';caption.hidden=!caption.textContent;
            status.textContent='';refreshButtons();showMessage('Wczytywanie zdjęcia…');
            try{
                const file=blob||await loadPhoto(photo);
                if(!available()||version!==token)return;
                if(!file||!file.size)throw new Error('Brak pliku.');
                const src=URL.createObjectURL(file);url=src;
                const image=el('img');image.alt=photo.caption||'Zdjęcie '+(i+1);image.draggable=false;
                image.addEventListener('error',()=>{
                    if(!available()||version!==token)return;
                    release();showMessage('Nie udało się wyświetlić zdjęcia.');
                },{once:true});
                frame.replaceChildren(image);image.src=src;
            }catch(error){
                if(available()&&version===token){release();showMessage('Nie udało się wczytać zdjęcia.');}
            }
        }
        function move(step){
            if(available()&&!deleting){const i=current+step;if(i>=0&&i<photos.length)show(i);}
        }
        prev.onclick=()=>move(-1);next.onclick=()=>move(1);closeButton.onclick=close;
        dialog.addEventListener('close',close);
        dialog.addEventListener('keydown',event=>{
            if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
                event.preventDefault();move(event.key==='ArrowLeft'?-1:1);
            }
        });
        frame.addEventListener('pointerdown',event=>{
            if(!available()||deleting||event.pointerType==='mouse'||event.isPrimary===false){gesture=null;return;}
            gesture={id:event.pointerId,x:event.clientX,y:event.clientY};
            try{frame.setPointerCapture(event.pointerId);}catch{}
        });
        frame.addEventListener('pointerup',event=>{
            const start=gesture;gesture=null;
            if(!start||start.id!==event.pointerId||!available()||deleting)return;
            const dx=event.clientX-start.x,dy=event.clientY-start.y;
            if(Math.abs(dx)>=45&&Math.abs(dx)>Math.abs(dy)*1.3)move(dx<0?1:-1);
        });
        frame.addEventListener('pointercancel',()=>{gesture=null;});
        if(remove)remove.onclick=async()=>{
            if(!available()||deleting||!confirm('Czy na pewno trwale usunąć to zdjęcie?'))return;
            const photo=photos[current];
            deleting=true;refreshButtons();status.textContent='Usuwanie zdjęcia…';
            try{
                const warning=await onDelete(photo);
                if(valid()&&warning)alert(warning);
                close();
                if(valid())onDeleted?.(photo);
            }catch(error){
                if(available()){
                    deleting=false;refreshButtons();status.textContent='Nie udało się usunąć zdjęcia: '+(error.message||'błąd');
                }
            }
        };
        try{dialog.showModal();closeButton.focus({preventScroll:true});show(index,initialBlob);}
        catch(error){close();throw error;}
        return viewer;
    }

    let activePhotoPreview = null;

    function closePhotoPreview(){
        if(activePhotoPreview)activePhotoPreview.close();
        activePhotoPreview=null;
    }

    function openPhotoPreview(photos,photo,blob,request){
        if(request!==requestId||gallery.hidden)return;
        closePhotoPreview();
        activePhotoPreview=createPhotoViewer({
            photos,index:photos.findIndex(p=>p.id===photo.id),initialBlob:blob,
            valid:()=>request===requestId&&!gallery.hidden,
            loadPhoto:async p=>{
                const {data,error}=await bucket.download(p.file_path);
                if(error)throw error;
                return data;
            },
            onDelete:async p=>{
                const {data:removed,error}=await window.girlsDb.from('gallery_photos').delete()
                    .eq('id',p.id).select('file_path').single();
                if(error)throw error;
                try{
                    const {error:storageError}=await bucket.remove([removed.file_path]);
                    if(storageError)throw storageError;
                }catch{
                    return 'Zdjęcie usunięto z albumu, ale nie udało się usunąć pliku.';
                }
            },
            onDeleted:p=>showAlbum(p.album_id),
            onClose:viewer=>{if(activePhotoPreview===viewer)activePhotoPreview=null;}
        });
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

    function loadPicture(holder, path, request, photo = null, photos = null) {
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

    holder.onclick = () => openPhotoPreview(photos, photo, data, request);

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

            loadPicture(tile, photo.file_path, request, photo, photos);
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