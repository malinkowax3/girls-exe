(() => {
    const chatButton = document.querySelector(
        'button[data-page="Wiadomości"]'
    );

    const content = document.querySelector("#subpage .panel-content");
    const notice = content.querySelector(".notice");

    const chat = document.createElement("section");
    chat.id = "girls-chat";
    chat.hidden = true;

    content.appendChild(chat);

    const style = document.createElement("style");

    style.textContent = `
        #girls-chat {
            background: white;
            border: 1px solid #d78ab6;
        }

        #chat-feed {
            height: 420px;
            max-height: 55vh;
            overflow-y: auto;
            padding: 15px;
            background: #fff8fc;
        }

        #chat-form {
            display: flex;
            gap: 8px;
            align-items: flex-end;
            padding: 12px;
            border-top: 1px solid #d78ab6;
        }

        #chat-input {
            flex: 1;
            min-width: 0;
            min-height: 50px;
            padding: 10px;
            background: #fff5fa;
            border: 1px solid #d78ab6;
            font: inherit;
            resize: vertical;
            box-sizing: border-box;
        }

        #chat-emoji-panel {
            padding: 10px 12px;
            background: #fff5fa;
            border-top: 1px solid #d78ab6;
        }

        #chat-emoji-categories {
            display: flex;
            flex-wrap: wrap;
            gap: 5px;
            margin-bottom: 8px;
        }

        #chat-emoji-categories button {
            background: white;
            color: #a5206c;
            border: 1px solid #e6a1c5;
            padding: 5px 8px;
            font: inherit;
            font-size: 11px;
            cursor: pointer;
        }

        #chat-emoji-categories button[aria-pressed="true"] {
            background: #c52380;
            color: white;
            border-color: #c52380;
        }

        #chat-emoji-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(34px, 1fr));
            gap: 4px;
            max-height: 155px;
            overflow-y: auto;
        }

        #chat-emoji-grid button {
            background: white;
            border: 1px solid transparent;
            border-radius: 3px;
            height: 34px;
            font-size: 21px;
            line-height: 1;
            padding: 2px;
            cursor: pointer;
        }

        #chat-emoji-grid button:hover,
        #chat-emoji-grid button:focus-visible {
            border-color: #d78ab6;
            background: #f9d5e9;
        }

        #chat-emoji-toggle {
            flex-shrink: 0;
            background: #fff5fa;
            color: #c52380;
            border: 1px solid #d78ab6;
            padding: 7px 9px;
            font-size: 20px;
            cursor: pointer;
        }

        #chat-emoji-toggle[aria-expanded="true"] {
            background: #f9d5e9;
            border-color: #c52380;
        }

        #chat-emoji-toggle:disabled { opacity: 0.6; cursor: default; }

        @media (max-width: 600px) {
            #chat-form { gap: 5px; padding: 8px; }
            #chat-emoji-toggle { padding: 6px; }
            #chat-emoji-categories { gap: 4px; }
            #chat-emoji-categories button { padding: 4px 6px; }
            #chat-emoji-grid { max-height: 135px; }
        }

        #chat-attach-toggle {
            flex-shrink: 0;
            background: #fff5fa;
            color: #c52380;
            border: 1px solid #d78ab6;
            padding: 7px 9px;
            font-size: 19px;
            cursor: pointer;
        }

        #chat-attach-toggle:disabled,
        #chat-attachment-remove:disabled { opacity: .6; cursor: default; }

        #chat-attachment-preview {
            display: flex; align-items: center; gap: 10px;
            border-top: 1px solid #d78ab6;
            background: #fff5fa; padding: 10px 12px;
        }
        #chat-attachment-preview[hidden] { display: none !important; }
        #chat-attachment-thumb {
            width: 58px; height: 58px; flex-shrink: 0; object-fit: cover;
            border: 1px solid #d78ab6; background: white;
        }
        #chat-attachment-name {
            flex: 1; min-width: 0; color: #a5206c;
            font-size: 12px; overflow-wrap: anywhere;
        }
        #chat-attachment-remove,
        .chat-withdraw-image, #chat-photo-close {
            border: 1px solid #d78ab6; background: white; color: #c52380;
            font: inherit; padding: 5px 8px; cursor: pointer;
        }
        .chat-photo-button {
            display: grid; place-items: center; width: 100%; aspect-ratio: 4 / 3;
            overflow: hidden; background: #fff5fa; border: 1px solid #d78ab6;
            padding: 0; margin: 7px 0; cursor: zoom-in; color: #a87995;
            font: inherit; font-size: 12px;
        }
        .chat-photo-button img { width: 100%; height: 100%; object-fit: contain; }
        .chat-photo-button:disabled { cursor: default; }
        .chat-withdraw-image { display: block; font-size: 11px; margin: 5px 0; }
        .chat-image-removed { color: #a87995; font-size: 12px; font-style: italic; margin: 7px 0; }
        #chat-photo-dialog {
            width: fit-content; max-width: 92vw; max-height: 90vh; padding: 10px;
            border: 1px solid #d78ab6; background: white;
        }
        #chat-photo-dialog::backdrop { background: rgba(41, 12, 31, .75); }
        #chat-photo-close { display: block; margin-left: auto; font-size: 18px; }
        #chat-photo-full {
            display: block; max-width: min(80vw, 1000px); max-height: 78vh;
            object-fit: contain; margin-top: 8px;
        }
        @media (max-width: 600px) {
            #chat-attach-toggle { padding: 6px; font-size: 17px; }
            #chat-send { padding: 9px 10px !important; }
        }

        #chat-send {
            background: #c52380;
            color: white;
            border: none;
            padding: 10px 15px;
            cursor: pointer;
            font-family: inherit;
        }

        #chat-send:disabled {
            opacity: 0.6;
        }

        #chat-status {
            padding: 0 12px;
            font-size: 11px;
            color: #a87995;
        }
    `;

    document.head.appendChild(style);

    chat.innerHTML = `
        <div class="panel-title">CZAT GRUPOWY ♡</div>

        <div id="chat-feed"></div>

        <div id="chat-emoji-panel" hidden>
            <div id="chat-emoji-categories" aria-label="Kategorie emotek"></div>
            <div id="chat-emoji-grid" aria-label="Wybierz emotkę"></div>
        </div>

        <div id="chat-attachment-preview" hidden>
            <img id="chat-attachment-thumb" alt="Podgląd załącznika">
            <span id="chat-attachment-name"></span>
            <button type="button" id="chat-attachment-remove" title="Usuń załącznik"
                aria-label="Usuń załącznik">×</button>
        </div>

        <form id="chat-form">
            <input id="chat-file" type="file" accept="image/jpeg,image/png,image/webp" hidden disabled>
            <textarea
                id="chat-input"
                placeholder="Napisz wiadomość..."
                maxlength="2000"
            ></textarea>

            <button type="button" id="chat-attach-toggle" title="Dodaj zdjęcie"
                aria-label="Dodaj zdjęcie" disabled>📎</button>

            <button type="button" id="chat-emoji-toggle" title="Wybierz emotkę"
                aria-label="Wybierz emotkę" aria-expanded="false" aria-controls="chat-emoji-panel" disabled>😊</button>

            <button type="submit" id="chat-send" disabled>
                Wyślij ♡
            </button>
        </form>

        <div id="chat-status" role="status" aria-live="polite"></div>

        <dialog id="chat-photo-dialog" aria-label="Zdjęcie z wiadomości">
            <button id="chat-photo-close" type="button" aria-label="Zamknij zdjęcie">×</button>
            <img id="chat-photo-full" alt="Zdjęcie z wiadomości">
        </dialog>
    `;

   const chatFeed = chat.querySelector("#chat-feed");
const chatForm = chat.querySelector("#chat-form");
const chatInput = chat.querySelector("#chat-input");
const chatSend = chat.querySelector("#chat-send");
const chatStatus = chat.querySelector("#chat-status");
const emojiToggle = chat.querySelector("#chat-emoji-toggle");
const emojiPanel = chat.querySelector("#chat-emoji-panel");
const emojiCategories = chat.querySelector("#chat-emoji-categories");
const emojiGrid = chat.querySelector("#chat-emoji-grid");
const fileInput = chat.querySelector("#chat-file");
const attachToggle = chat.querySelector("#chat-attach-toggle");
const attachPreview = chat.querySelector("#chat-attachment-preview");
const attachThumb = chat.querySelector("#chat-attachment-thumb");
const attachName = chat.querySelector("#chat-attachment-name");
const attachRemove = chat.querySelector("#chat-attachment-remove");
const photoDialog = chat.querySelector("#chat-photo-dialog");
const fullPhoto = chat.querySelector("#chat-photo-full");

const emojiGroups = {
    "Buźki": "😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😗 😙 😚 😋 😛 😜 🤪 😝 🤑 🤭 🫢 🤫 🤔 🫡 🤐 🤨 😐 😑 😶 🫥 😏 😒 🙄 😬 😮‍💨 🤥 😪 😴 😷 🤒 🤕 🤢 🤮 🤧 🥵 🥶 🥴 😵‍💫 🤯 🤠 🥳 🥸 😎 🤓 🧐 😕 🫤 😟 🙁 ☹️ 😮 😯 😲 😳 🥺 🥹 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 😤 😠 😡 🤬 🫠 🤡 💀 👻 👽 🤖 💩",
    "Serca": "❤️ 🩷 🧡 💛 💚 🩵 💙 💜 🤎 🖤 🩶 🤍 💔 ❤️‍🩹 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 🫶 💌 🥰 😍 😻 💐 🌹 🌷 🌸 🎀 ✨",
    "Gesty": "👍 👎 👏 🙌 🤝 🙏 🫶 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ ✋ 🤚 🖐️ 🖖 👋 🤚 👌 🤏 ✊ 👊 🤛 🤜 💪 🫂 🤷 🙋 🙆 🙅 🤦 💁 🙇 🫣",
    "Zwierzęta": "🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🙈 🙉 🙊 🐔 🐧 🐦 🐤 🐣 🦆 🦉 🦋 🐝 🐞 🐢 🐠 🐬 🦭 🐙 🦀 🐈 🐕 🦔 🐿️ 🦝 🦦 🐾 🦄 🐎 🐑",
    "Jedzenie": "🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍒 🍑 🥭 🍍 🥝 🍅 🥑 🥦 🥕 🌽 🍞 🥐 🥨 🥯 🧀 🍳 🥞 🧇 🍕 🍔 🍟 🌮 🌯 🥗 🍝 🍜 🍣 🍙 🍚 🥟 🍿 🍦 🍧 🍨 🍩 🍪 🎂 🍰 🧁 🍫 🍬 🍭 🥛 ☕ 🍵 🧃",
    "Rzeczy": "💿 📀 🎧 🎵 🎶 🎤 🎬 📽️ 📸 📷 📱 💻 🖥️ 🎮 🕹️ 📚 📖 ✏️ 🖊️ 📝 💌 📅 🗓️ 🗒️ 📌 📎 🎒 👜 🛍️ 🎁 🎈 🎉 🎊 🪩 🪩 🌂 🧸 🪞 🕯️ 💡 🔑 🔒 🧩 🧵 🪡 👑 🎀 🧢 👓 🕶️ 🧣 🧤 🧦 👟 🪴 🏠 🌍 🌙 ⭐ 🌟 ☀️ ☁️ 🌈 🍀 🌺 🌼 🌻",
    "Symbole": "✨ 💫 ⭐ 🌟 💥 💢 💯 ✅ ❌ ❗ ❓ ⁉️ ❕ ❔ ⚠️ ♡ ♥️ ★ ☆ ♫ ♪ ☺️ ☹️ ☮️ ♻️ 🔔 🔕 🔍 🔎 💬 💭 🗯️ 🫧 ➕ ➖ ➡️ ⬅️ ⬆️ ⬇️ ↗️ ↘️ 🔄 🔃 🔁 🔂 ⏯️ ⏸️ ▶️ ⏭️ 🔀 🆗 🆒 🆕 🆓"
};

function closeEmojiPicker() {
    emojiPanel.hidden = true;
    emojiToggle.setAttribute("aria-expanded", "false");
}

function insertEmoji(value) {
    if (chatInput.disabled) return;
    const start = chatInput.selectionStart ?? chatInput.value.length;
    const end = chatInput.selectionEnd ?? start;
    const limit = chatInput.maxLength;
    if (limit >= 0 && chatInput.value.length - (end - start) + value.length > limit) {
        chatStatus.textContent = "Maksymalnie 2000 znaków w wiadomości.";
        return;
    }
    chatInput.setRangeText(value, start, end, "end");
    chatInput.focus({ preventScroll: true });
    chatInput.dispatchEvent(new Event("input", { bubbles: true }));
}

function renderEmojiGroup(group) {
    emojiGrid.replaceChildren();
    [...new Set(emojiGroups[group].split(" "))].forEach(value => {
        const item = document.createElement("button");
        item.type = "button";
        item.textContent = value;
        item.title = value;
        item.setAttribute("aria-label", "Dodaj emotkę " + value);
        item.addEventListener("click", () => insertEmoji(value));
        emojiGrid.appendChild(item);
    });
    emojiGrid.scrollTop = 0;
    emojiCategories.querySelectorAll("button").forEach(item => {
        item.setAttribute("aria-pressed", String(item.dataset.group === group));
    });
}

Object.keys(emojiGroups).forEach(group => {
    const category = document.createElement("button");
    category.type = "button";
    category.textContent = group;
    category.dataset.group = group;
    category.setAttribute("aria-pressed", "false");
    category.onclick = () => renderEmojiGroup(group);
    emojiCategories.appendChild(category);
});
renderEmojiGroup("Buźki");

emojiToggle.addEventListener("click", () => {
    if (emojiToggle.disabled) return;
    const open = emojiPanel.hidden;
    emojiPanel.hidden = !open;
    emojiToggle.setAttribute("aria-expanded", String(open));
});

document.addEventListener("pointerdown", event => {
    if (emojiPanel.hidden || chat.hidden) return;
    if (!emojiPanel.contains(event.target) && !emojiToggle.contains(event.target) && event.target !== chatInput) {
        closeEmojiPicker();
    }
});

chat.addEventListener("keydown", event => {
    if (event.key === "Escape" && !emojiPanel.hidden) {
        event.preventDefault();
        closeEmojiPicker();
        if (event.target !== chatInput) emojiToggle.focus();
    }
});

let chatUserId = null;
let chatRequest = 0;
let chatLoadVersion = 0;
const chatAvatarCache = new Map();
let chatChannel = null;
const chatStorage = window.girlsDb.storage.from("chat-images");
const imageExtensions = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp"
};
let selectedFile = null;
let previewUrl = null;
let imageCache = new Map();
let openedImagePath = null;
const withdrawing = new Set();

function validImagePath(userId, path) {
    const prefix = userId + "/";
    return typeof path === "string" && path.startsWith(prefix) &&
        /^[0-9a-f-]{36}\.(jpg|png|webp)$/.test(path.slice(prefix.length));
}

function setComposerDisabled(value) {
    [chatSend, chatInput, emojiToggle, fileInput, attachToggle, attachRemove]
        .forEach(element => element.disabled = value);
}

function clearAttachment() {
    selectedFile = null;
    fileInput.value = "";
    attachPreview.hidden = true;
    attachThumb.removeAttribute("src");
    attachName.textContent = "";
    if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        previewUrl = null;
    }
}

attachToggle.addEventListener("click", () => {
    if (attachToggle.disabled) return;
    closeEmojiPicker();
    fileInput.click();
});

fileInput.addEventListener("change", () => {
    if (fileInput.disabled) return;
    const file = fileInput.files[0];
    if (!file) return;
    clearAttachment();
    if (!imageExtensions[file.type]) {
        chatStatus.textContent = "Wybierz zdjęcie JPG, PNG lub WEBP.";
        return;
    }
    if (file.size > 5 * 1024 * 1024) {
        chatStatus.textContent = "Zdjęcie może mieć maksymalnie 5 MB.";
        return;
    }
    selectedFile = file;
    previewUrl = URL.createObjectURL(file);
    attachThumb.src = previewUrl;
    attachName.textContent = file.name;
    attachPreview.hidden = false;
    chatStatus.textContent = "";
});

attachRemove.addEventListener("click", () => {
    if (!attachRemove.disabled) clearAttachment();
});

function closePhoto() {
    openedImagePath = null;
    if (photoDialog.open) photoDialog.close();
    fullPhoto.removeAttribute("src");
}
chat.querySelector("#chat-photo-close").addEventListener("click", closePhoto);
photoDialog.addEventListener("close", () => {
    openedImagePath = null;
    fullPhoto.removeAttribute("src");
});
photoDialog.addEventListener("click", event => {
    if (event.target === photoDialog) closePhoto();
});

function releaseImageCache(visible = null) {
    for (const [path, entry] of imageCache) {
        if (visible && visible.has(path)) continue;
        if (openedImagePath === path) closePhoto();
        if (entry.url) URL.revokeObjectURL(entry.url);
        imageCache.delete(path);
    }
    if (!visible) imageCache = new Map();
}

async function getImageUrl(path, request) {
    if (request !== chatRequest || chat.hidden) return null;
    const cache = imageCache;
    if (cache.has(path)) return cache.get(path).promise;
    const entry = { url: null, promise: null };
    cache.set(path, entry);
    entry.promise = (async () => {
        try {
            const { data: file, error } = await chatStorage.download(path);
            if (error) throw error;
            if (request !== chatRequest || cache !== imageCache ||
                cache.get(path) !== entry || chat.hidden) return null;
            entry.url = URL.createObjectURL(file);
            return entry.url;
        } catch (error) {
            if (cache.get(path) === entry) cache.delete(path);
            console.warn("Nie udało się pobrać zdjęcia z czatu:", error);
            return null;
        }
    })();
    return entry.promise;
}

async function preparePhoto(file) {
    if (!imageExtensions[file.type] || file.size > 5 * 1024 * 1024) {
        throw new Error("Zdjęcie musi być w formacie JPG, PNG lub WEBP do 5 MB.");
    }
    const url = URL.createObjectURL(file);
    try {
        const image = new Image();
        image.src = url;
        await image.decode();
        if (!image.naturalWidth || !image.naturalHeight) throw new Error("Nieprawidłowy obraz.");
        const scale = Math.min(1, 1800 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Nie udało się przygotować obrazu.");
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        // Ponowne zakodowanie zdjęcia ogranicza wagę i usuwa metadane oryginału.
        let blob = await new Promise(resolve => canvas.toBlob(resolve, "image/webp", .88));
        if (!blob || !imageExtensions[blob.type] || blob.size > 5 * 1024 * 1024) {
            ctx.globalCompositeOperation = "destination-over";
            ctx.fillStyle = "white";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", .82));
        }
        if (!blob || !imageExtensions[blob.type] || blob.size > 5 * 1024 * 1024) {
            throw new Error("Nie udało się zmniejszyć rozmiaru zdjęcia.");
        }
        return blob;
    } catch (error) {
        throw new Error("Nie udało się przygotować zdjęcia: " + error.message);
    } finally {
        URL.revokeObjectURL(url);
    }
}

async function cleanUnattachedImage(path) {
    if (!path) return;
    try {
        const { data, error } = await window.girlsDb.from("chat_messages")
            .select("id").eq("image_path", path).maybeSingle();
        if (!error && !data) await chatStorage.remove([path]);
    } catch (_) {
        // Nie usuwaj pliku bez potwierdzenia, że nie jest wysłaną wiadomością.
    }
}

async function withdrawImage(message, request, control) {
    if (request !== chatRequest || message.author_id !== chatUserId ||
        withdrawing.has(message.id) || !validImagePath(message.author_id, message.image_path)) return;
    if (!confirm("Wycofać zdjęcie z tej wiadomości? Tekst pozostanie na czacie.")) return;
    const path = message.image_path;
    withdrawing.add(message.id);
    control.disabled = true;
    let updated = false;
    let noticeText = "";
    try {
        const { data, error } = await window.girlsDb.from("chat_messages")
            .update({ image_path: null, image_removed: true })
            .eq("id", message.id)
            .eq("image_path", path)
            .select("id")
            .maybeSingle();
        if (error) throw error;
        if (!data) throw new Error("Zdjęcie zostało już wycofane.");
        updated = true;
        try {
            const { error: deleteError } = await chatStorage.remove([path]);
            if (deleteError) throw deleteError;
            noticeText = "Wycofano zdjęcie.";
        } catch (_) {
            noticeText = "Zdjęcie wycofano z czatu, ale nie udało się usunąć pliku.";
        }
        if (request === chatRequest) {
            await loadMessages(request);
            chatStatus.textContent = noticeText;
        }
    } catch (error) {
        if (request === chatRequest) {
            chatStatus.textContent = updated
                ? noticeText + " Odśwież czat."
                : "Błąd: " + error.message;
        }
    } finally {
        if (request === chatRequest) {
            withdrawing.delete(message.id);
            control.disabled = false;
            chatFeed.querySelectorAll(".chat-withdraw-image").forEach(button => {
                if (button.dataset.messageId === message.id) button.disabled = false;
            });
        }
    }
}

function appendMessagePhoto(bubble, message, request, own) {
    if (message.image_removed) {
        const note = document.createElement("div");
        note.className = "chat-image-removed";
        note.textContent = "Zdjęcie wycofane";
        bubble.appendChild(note);
        return;
    }
    if (!message.image_path) return;
    bubble.style.width = "min(270px, 75%)";
    const photo = document.createElement("button");
    photo.type = "button";
    photo.className = "chat-photo-button";
    photo.setAttribute("aria-label", "Powiększ zdjęcie");
    photo.textContent = "Wczytywanie zdjęcia…";
    photo.disabled = true;
    bubble.appendChild(photo);
    if (!validImagePath(message.author_id, message.image_path)) {
        photo.textContent = "Zdjęcie niedostępne";
        return;
    }
    getImageUrl(message.image_path, request).then(url => {
        if (request !== chatRequest || !photo.isConnected) return;
        if (!url) {
            photo.textContent = "Zdjęcie niedostępne";
            return;
        }
        const img = document.createElement("img");
        img.alt = "Zdjęcie z wiadomości";
        img.src = url;
        img.onerror = () => {
            photo.textContent = "Zdjęcie niedostępne";
            photo.disabled = true;
        };
        photo.replaceChildren(img);
        photo.disabled = false;
        photo.onclick = () => {
            if (!photoDialog.open) {
                closeEmojiPicker();
                openedImagePath = message.image_path;
                fullPhoto.src = url;
                photoDialog.showModal();
            }
        };
    });
    if (own) {
        const withdraw = document.createElement("button");
        withdraw.type = "button";
        withdraw.className = "chat-withdraw-image";
        withdraw.dataset.messageId = message.id;
        withdraw.textContent = "Wycofaj zdjęcie";
        withdraw.disabled = withdrawing.has(message.id);
        withdraw.onclick = () => withdrawImage(message, request, withdraw);
        bubble.appendChild(withdraw);
    }
}

function stopLiveChat() {
    const channel = chatChannel;
    chatChannel = null;

    if (channel) {
        window.girlsDb.removeChannel(channel);
    }
}

function startLiveChat(request) {
    stopLiveChat();

    const channel = window.girlsDb.channel(
        "girls-chat-" + crypto.randomUUID()
    );

    chatChannel = channel;

    function refreshMessages() {
        if (request !== chatRequest || chatChannel !== channel) return;

        loadMessages(request).catch(error => {
            console.error(error);
        });
    }

    channel
        .on(
            "postgres_changes",
            {
                event: "INSERT",
                schema: "public",
                table: "chat_messages"
            },
            refreshMessages
        )
        .on(
            "postgres_changes",
            { event: "UPDATE", schema: "public", table: "chat_messages" },
            refreshMessages
        )
        .subscribe(status => {
            if (request !== chatRequest || chatChannel !== channel) return;

            if (status === "SUBSCRIBED") {
                refreshMessages();
            }

            if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
                chatStatus.textContent = "Problem z połączeniem na żywo.";
            }
        });
}
async function loadMessages(request) {
    const version = ++chatLoadVersion;
    const { data: messages, error } = await window.girlsDb
        .from("chat_messages")
        .select(`
            id,
            author_id,
            content,
            image_path,
            image_removed,
            created_at,
            author:profiles!chat_messages_author_id_fkey(nickname, avatar_path)
        `)
        .order("created_at", { ascending: false })
        .limit(100);

    if (request !== chatRequest || version !== chatLoadVersion) return;
    if (error) throw error;

    const visiblePaths = new Set(messages
        .filter(message => !message.image_removed && validImagePath(message.author_id, message.image_path))
        .map(message => message.image_path));
    releaseImageCache(visiblePaths);
    chatFeed.replaceChildren();

    messages.reverse().forEach(message => {
        const own = message.author_id === chatUserId;

        const bubble = document.createElement("div");

        bubble.style.cssText = `
            background: ${own ? "#f9d5e9" : "#ffffff"};
            border: 1px solid #e6a1c5;
            border-radius: 6px;
            padding: 9px;
            margin-bottom: 10px;
            max-width: 75%;
            width: fit-content;
            overflow-wrap: anywhere;
        `;

        if (own) {
            bubble.style.marginLeft = "auto";
        }

        const author = document.createElement("div");

author.style.cssText = `
    display: flex;
    align-items: center;
    gap: 7px;
    color: #c52380;
    font-weight: bold;
`;

const name = document.createElement("span");
name.textContent = message.author?.nickname || "Użytkowniczka";

author.appendChild(name);

const avatarPath = message.author?.avatar_path;

if (avatarPath) {
    if (!chatAvatarCache.has(avatarPath)) {
        chatAvatarCache.set(
            avatarPath,
            window.girlsDb.storage
                .from("avatars")
                .download(avatarPath)
                .then(({ data, error }) => error ? null : data)
                .catch(() => null)
        );
    }

    chatAvatarCache.get(avatarPath).then(data => {
        if (!data || request !== chatRequest || !author.isConnected) return;

        const avatar = document.createElement("img");

        avatar.alt = "";
        avatar.style.cssText = `
            width: 30px;
            height: 30px;
            object-fit: cover;
            border: 1px solid #d78ab6;
            border-radius: 4px;
        `;

        const url = URL.createObjectURL(data);

        avatar.onload = () => URL.revokeObjectURL(url);
        avatar.onerror = () => URL.revokeObjectURL(url);
        avatar.src = url;

        author.prepend(avatar);
    });
}

        const body = document.createElement("div");
        body.style.cssText = "margin:5px 0;white-space:pre-wrap;";
        body.textContent = message.content;

        const date = document.createElement("div");
        date.style.cssText = "font-size:10px;color:#a87995;";
        date.textContent = new Date(message.created_at)
            .toLocaleString("pl-PL");

        bubble.appendChild(author);
        if (message.content) bubble.appendChild(body);
        appendMessagePhoto(bubble, message, request, own);
        bubble.appendChild(date);
        chatFeed.appendChild(bubble);
    });

    chatFeed.scrollTop = chatFeed.scrollHeight;
}

async function showChat() {
    const request = ++chatRequest;

    chat.hidden = false;
    notice.hidden = true;

    stopLiveChat();
    closePhoto();
    releaseImageCache();
    withdrawing.clear();
    setComposerDisabled(true);
    closeEmojiPicker();
    chatStatus.textContent = "";

    try {
        const { data, error } = await window.girlsDb.auth.getUser();

        if (request !== chatRequest) return;
        if (error) throw error;
        if (!data.user) throw new Error("Zaloguj się ponownie.");

        chatUserId = data.user.id;

        await loadMessages(request);
if (request === chatRequest) {
    startLiveChat(request);
}
        if (request !== chatRequest) return;

        setComposerDisabled(false);

    } catch (error) {
        if (request === chatRequest) {
            chatStatus.textContent = "Błąd: " + error.message;
        }
    }
}

function hideChat() {
    stopLiveChat();
    chatAvatarCache.clear();
    chatRequest++;
    chatLoadVersion++;
    closePhoto();
    releaseImageCache();
    withdrawing.clear();
    clearAttachment();
    chatUserId = null;
    chat.hidden = true;
    chatFeed.replaceChildren();
    chatInput.value = "";
    chatStatus.textContent = "";
    setComposerDisabled(true);
    closeEmojiPicker();
}

chatForm.addEventListener("submit", async event => {
    event.preventDefault();

    const text = chatInput.value.trim();
    const file = selectedFile;
    const request = chatRequest;
    const owner = chatUserId;

    if (!owner || chatSend.disabled) return;
    if (!text && !file) {
        chatStatus.textContent = "Napisz wiadomość lub dodaj zdjęcie.";
        return;
    }

    setComposerDisabled(true);
    closeEmojiPicker();
    chatStatus.textContent = file ? "Przygotowywanie zdjęcia…" : "Wysyłanie…";

    let sent = false;
    let imagePath = null;

    try {
        if (file) {
            const image = await preparePhoto(file);
            if (request !== chatRequest || owner !== chatUserId) return;
            imagePath = owner + "/" + crypto.randomUUID() + "." + imageExtensions[image.type];
            chatStatus.textContent = "Przesyłanie zdjęcia…";
            const { error: uploadError } = await chatStorage.upload(imagePath, image, {
                contentType: image.type,
                upsert: false
            });
            if (uploadError) throw uploadError;
            if (request !== chatRequest || owner !== chatUserId) {
                await cleanUnattachedImage(imagePath);
                return;
            }
        }
        const { error } = await window.girlsDb.from("chat_messages")
            .insert({ content: text, image_path: imagePath });

        if (error) throw error;
        sent = true;

        if (request !== chatRequest) return;
        chatInput.value = "";
        clearAttachment();
        chatStatus.textContent = "";
        await loadMessages(request);

    } catch (error) {
        if (imagePath && !sent) await cleanUnattachedImage(imagePath);
        if (request === chatRequest) {
            chatStatus.textContent = sent
                ? "Wysłano, ale nie udało się odświeżyć czatu."
                : "Błąd: " + error.message;
        }
    } finally {
        if (request === chatRequest) {
            setComposerDisabled(false);
            chatInput.focus();
        }
    }
});

    chatButton.addEventListener("click", showChat);

    document.querySelectorAll("nav button").forEach(button => {
        if (button !== chatButton) {
            button.addEventListener("click", hideChat);
        }
    });

    window.girlsDb.auth.onAuthStateChange((event, session) => {
        if (!session || (chatUserId && session.user?.id !== chatUserId)) hideChat();
    });

})();
