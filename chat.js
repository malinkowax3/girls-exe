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
            --gc-surface: var(--gst-surface,#ffffff);
            --gc-feed: var(--gst-alt,#fff8fc);
            --gc-panel: var(--gst-tint,#fff5fa);
            --gc-own: var(--gst-tint,#f9d5e9);
            --gc-text: var(--gst-text,#632344);
            --gc-accent: var(--gst-accent,#c52380);
            --gc-accenttext: var(--gst-accenttext,#a5206c);
            --gc-border: var(--gst-border,#d78ab6);
            --gc-muted: var(--gst-muted,#89647a);
            --gc-onaccent: var(--gst-onaccent,#ffffff);
            color: var(--gc-text);
            color-scheme: var(--gst-scheme,light);
            background: var(--gc-surface);
            border: 1px solid var(--gc-border);
        }
        #girls-chat .chat-message-own { border-color: var(--gc-accent); }
        #girls-chat #chat-input::placeholder { color: var(--gc-muted); }
        #girls-chat #chat-form { background: var(--gc-surface); }
        #girls-chat #chat-input { color: var(--gc-text); }
        #girls-chat #chat-photo-dialog, #girls-chat #chat-original-dialog, #girls-chat #chat-social-dialog { color: var(--gc-text); }
        #girls-chat #chat-emoji-grid button { color: var(--gc-text); }


        #chat-pins { padding: 8px 12px; background: var(--gc-panel); border-bottom: 1px solid var(--gc-border); }
        #chat-pins[hidden], #chat-reply-preview[hidden] { display: none !important; }
        #chat-pin-list { max-height: 145px; overflow-y: auto; margin-top: 6px; }
        .chat-pin-row { display: flex; align-items: center; gap: 6px; margin: 4px 0; }
        .chat-pin-open, .chat-quote {
            background: var(--gc-panel); color: var(--gc-text); border: 0; border-left: 3px solid var(--gc-accent);
            padding: 6px 8px; text-align: left; font: inherit; font-size: 11px; cursor: pointer;
            overflow-wrap: anywhere; min-width: 0;
        }
        .chat-pin-open { flex: 1; background: var(--gc-surface); }
        .chat-pin-open strong, .chat-quote strong, #chat-pins > strong { color: var(--gc-accenttext); display: block; }
        .chat-quote { display: block; max-width: 100%; margin-top: 7px; }
        .chat-social-actions, .chat-reactions { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; margin-top: 6px; }
        .chat-social-btn, .chat-reaction-chip {
            background: var(--gc-panel); color: var(--gc-accenttext); border: 1px solid var(--gc-border); padding: 4px 7px;
            font: inherit; font-size: 11px; cursor: pointer; border-radius: 3px;
        }
        .chat-social-btn:hover, .chat-reaction-chip:hover { background: var(--gc-own); }
        .chat-social-btn[aria-pressed="true"], .chat-reaction-chip[aria-pressed="true"] { background: var(--gc-accent); color: var(--gc-onaccent); border-color: var(--gc-accent); }
        .chat-social-btn:disabled, .chat-reaction-chip:disabled { opacity: .6; cursor: default; }
        #chat-reply-preview { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 12px; background: var(--gc-panel); border-top: 1px solid var(--gc-border); }
        #chat-reply-label { overflow-wrap: anywhere; font-size: 12px; }
        #chat-social-dialog, #chat-original-dialog { width: min(460px, 85vw); max-height: 80vh; overflow-y: auto; padding: 14px; background: var(--gc-panel); color: var(--gc-text); border: 1px solid var(--gc-accent); }
        #chat-social-dialog::backdrop, #chat-original-dialog::backdrop { background: rgba(41, 12, 31, .55); }
        .chat-dialog-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; color: var(--gc-accenttext); }
        #chat-reaction-categories { display: flex; gap: 5px; flex-wrap: wrap; margin-bottom: 8px; }
        #chat-reaction-grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(34px,1fr)); gap: 4px; max-height: 250px; overflow-y: auto; }
        #chat-reaction-grid button { font-size: 20px; min-height: 34px; padding: 2px; }
        #chat-original-content { white-space: pre-wrap; overflow-wrap: anywhere; }
        #chat-original-content .chat-photo-button { max-width: 100%; margin-top: 8px; }
        #chat-feed .chat-message-highlight { outline: 2px solid var(--gc-accent); outline-offset: 2px; }

        #chat-voice-toggle {
            flex-shrink: 0; background: var(--gc-panel); color: var(--gc-accenttext);
            border: 1px solid var(--gc-border); padding: 7px 9px; font-size: 19px; cursor: pointer;
        }
        #chat-voice-toggle:disabled { opacity: .6; cursor: default; }
        #chat-voice-recording, #chat-voice-preview {
            padding: 10px 12px; border-top: 1px solid var(--gc-border); background: var(--gc-panel);
        }
        #chat-voice-recording[hidden], #chat-voice-preview[hidden], #girls-chat .chat-voice-player [hidden] { display: none !important; }
        .chat-voice-row { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
        .chat-voice-time { color: var(--gc-accenttext); font-weight: bold; font-variant-numeric: tabular-nums; }
        .chat-voice-dot { color: #e33c54; font-size: 17px; }
        .chat-voice-player { min-width: 0; max-width: 100%; margin: 7px 0; }
        .chat-voice-player audio, #chat-voice-preview audio {
            display: block; width: min(300px,100%); max-width: 100%; margin: 6px 0 0;
        }
        .chat-voice-player .chat-voice-time { font-size: 11px; }
        @media (max-width: 600px) {
            #chat-form { flex-wrap: wrap; }
            #chat-input { flex: 1 1 100%; width: 100%; }
            #chat-voice-toggle { padding: 6px; font-size: 17px; }
            #chat-send { margin-left: auto; }
        }

        #chat-feed {
            height: 420px;
            max-height: 55vh;
            overflow-y: auto;
            padding: 15px;
            background: var(--gc-feed);
        }

        #chat-mentions { padding: 8px 12px; background: var(--gc-panel); border-top: 1px solid var(--gc-border); display: grid; gap: 4px; }
        #chat-mentions[hidden] { display: none !important; }
        #chat-mentions button { display: flex; align-items: center; gap: 9px; text-align: left; width: 100%; padding: 7px; color: var(--gc-text); background: var(--gc-surface); border: 1px solid var(--gc-border); font: inherit; cursor: pointer; border-radius: var(--gst-s-control-r,3px); }
        #chat-mentions button:hover, #chat-mentions button[aria-current="true"] { border-color: var(--gc-accent); background: var(--gc-own); }
        #chat-mentions .chat-mention-avatar { width: 30px; height: 30px; border-radius: var(--gst-s-control-r,4px); object-fit: cover; background: var(--gc-panel); display: inline-flex; align-items: center; justify-content: center; }
        #girls-chat .chat-mention { color: var(--gc-accenttext); font-weight: bold; background: var(--gc-panel); border-radius: 4px; padding: 1px 3px; }
        #girls-chat .chat-mention-me { background: var(--gc-accent); color: var(--gc-onaccent); }
        #chat-form {
            display: flex;
            gap: 8px;
            align-items: flex-end;
            padding: 12px;
            border-top: 1px solid var(--gc-border);
        }

        #chat-input {
            flex: 1;
            min-width: 0;
            min-height: 50px;
            padding: 10px;
            background: var(--gc-panel);
            border: 1px solid var(--gc-border);
            font: inherit;
            resize: vertical;
            box-sizing: border-box;
        }

        #chat-emoji-panel {
            padding: 10px 12px;
            background: var(--gc-panel);
            border-top: 1px solid var(--gc-border);
        }

        #chat-emoji-categories {
            display: flex;
            flex-wrap: wrap;
            gap: 5px;
            margin-bottom: 8px;
        }

        #chat-emoji-categories button {
            background: var(--gc-surface);
            color: var(--gc-accenttext);
            border: 1px solid var(--gc-border);
            padding: 5px 8px;
            font: inherit;
            font-size: 11px;
            cursor: pointer;
        }

        #chat-emoji-categories button[aria-pressed="true"] {
            background: var(--gc-accent);
            color: var(--gc-onaccent);
            border-color: var(--gc-accent);
        }

        #chat-emoji-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(34px, 1fr));
            gap: 4px;
            max-height: 155px;
            overflow-y: auto;
        }

        #chat-emoji-grid button {
            background: var(--gc-surface);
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
            border-color: var(--gc-border);
            background: var(--gc-own);
        }

        #chat-emoji-toggle {
            flex-shrink: 0;
            background: var(--gc-panel);
            color: var(--gc-accenttext);
            border: 1px solid var(--gc-border);
            padding: 7px 9px;
            font-size: 20px;
            cursor: pointer;
        }

        #chat-emoji-toggle[aria-expanded="true"] {
            background: var(--gc-own);
            border-color: var(--gc-accent);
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
            background: var(--gc-panel);
            color: var(--gc-accenttext);
            border: 1px solid var(--gc-border);
            padding: 7px 9px;
            font-size: 19px;
            cursor: pointer;
        }

        #chat-attach-toggle:disabled,
        #chat-attachment-remove:disabled { opacity: .6; cursor: default; }

        #chat-attachment-preview {
            display: flex; align-items: center; gap: 10px;
            border-top: 1px solid var(--gc-border);
            background: var(--gc-panel); padding: 10px 12px;
        }
        #chat-attachment-preview[hidden] { display: none !important; }
        #chat-attachment-thumb {
            width: 58px; height: 58px; flex-shrink: 0; object-fit: cover;
            border: 1px solid var(--gc-border); background: var(--gc-surface);
        }
        #chat-attachment-name {
            flex: 1; min-width: 0; color: var(--gc-accenttext);
            font-size: 12px; overflow-wrap: anywhere;
        }
        #chat-attachment-remove,
        .chat-withdraw-image, #chat-photo-close {
            border: 1px solid var(--gc-border); background: var(--gc-surface); color: var(--gc-accenttext);
            font: inherit; padding: 5px 8px; cursor: pointer;
        }
        .chat-photo-button {
            display: grid; place-items: center; width: 100%; aspect-ratio: 4 / 3;
            overflow: hidden; background: var(--gc-panel); border: 1px solid var(--gc-border);
            padding: 0; margin: 7px 0; cursor: zoom-in; color: var(--gc-muted);
            font: inherit; font-size: 12px;
        }
        .chat-photo-button img { width: 100%; height: 100%; object-fit: contain; }
        .chat-photo-button:disabled { cursor: default; }
        .chat-withdraw-image { display: block; font-size: 11px; margin: 5px 0; }
        .chat-image-removed { color: var(--gc-muted); font-size: 12px; font-style: italic; margin: 7px 0; }
        #chat-photo-dialog {
            width: fit-content; max-width: 92vw; max-height: 90vh; padding: 10px;
            border: 1px solid var(--gc-border); background: var(--gc-surface);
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
            background: var(--gc-accent);
            color: var(--gc-onaccent);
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
            color: var(--gc-muted);
        }
    `;

    document.head.appendChild(style);

    chat.innerHTML = `
        <div class="panel-title">CZAT GRUPOWY ♡</div>

        <section id="chat-pins" hidden>
            <strong>📌 Przypięte wiadomości</strong>
            <div id="chat-pin-list"></div>
        </section>
        <div id="chat-feed"></div>
        <div id="chat-reply-preview" hidden>
            <span id="chat-reply-label"></span>
            <button type="button" class="chat-social-btn" id="chat-reply-cancel" aria-label="Anuluj odpowiedź">×</button>
        </div>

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

        <div id="chat-voice-recording" hidden>
            <div class="chat-voice-row">
                <span class="chat-voice-dot" aria-hidden="true">●</span>
                <span id="chat-voice-recording-label">Nagrywanie…</span>
                <span class="chat-voice-time" id="chat-voice-timer">0:00 / 5:00</span>
                <button type="button" class="chat-social-btn" id="chat-voice-stop">■ Zakończ</button>
                <button type="button" class="chat-social-btn" id="chat-voice-cancel">Anuluj</button>
            </div>
        </div>
        <div id="chat-voice-preview" hidden>
            <div class="chat-voice-row">
                <strong id="chat-voice-preview-label">🎙 Głosówka</strong>
                <button type="button" class="chat-social-btn" id="chat-voice-remove">Usuń nagranie</button>
            </div>
            <audio id="chat-voice-draft" controls preload="metadata"></audio>
        </div>
        <div id="chat-mentions" aria-label="Wybierz osobę do oznaczenia" hidden></div>
        <form id="chat-form">
            <input id="chat-file" type="file" accept="image/jpeg,image/png,image/webp" hidden disabled>
            <textarea
                id="chat-input"
                placeholder="Napisz wiadomość lub @nick..."
                maxlength="2000"
            ></textarea>

            <button type="button" id="chat-attach-toggle" title="Dodaj zdjęcie"
                aria-label="Dodaj zdjęcie" disabled>📎</button>

            <button type="button" id="chat-emoji-toggle" title="Wybierz emotkę"
                aria-label="Wybierz emotkę" aria-expanded="false" aria-controls="chat-emoji-panel" disabled>😊</button>

            <button type="button" id="chat-voice-toggle" title="Nagraj głosówkę" aria-label="Nagraj głosówkę" disabled>🎙️</button>

            <button type="submit" id="chat-send" disabled>
                Wyślij ♡
            </button>
        </form>

        <div id="chat-status" role="status" aria-live="polite"></div>

        <dialog id="chat-social-dialog" aria-label="Wybierz reakcję">
            <div class="chat-dialog-header"><strong>Dodaj reakcję</strong><button type="button" id="chat-reaction-close" class="chat-social-btn" aria-label="Zamknij">×</button></div>
            <div id="chat-reaction-categories"></div>
            <div id="chat-reaction-grid"></div>
            <button type="button" id="chat-reaction-remove" class="chat-social-btn" style="margin-top:10px">Usuń moją reakcję</button>
        </dialog>
        <dialog id="chat-original-dialog" aria-label="Oryginalna wiadomość">
            <div class="chat-dialog-header"><strong id="chat-original-author"></strong><button type="button" class="chat-social-btn" id="chat-original-close" aria-label="Zamknij">×</button></div>
            <div id="chat-original-content"></div>
        </dialog>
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
const voiceToggle = chat.querySelector("#chat-voice-toggle");
const voiceRecordingPanel = chat.querySelector("#chat-voice-recording");
const voiceRecordingLabel = chat.querySelector("#chat-voice-recording-label");
const voiceTimer = chat.querySelector("#chat-voice-timer");
const voiceStop = chat.querySelector("#chat-voice-stop");
const voiceCancel = chat.querySelector("#chat-voice-cancel");
const voicePreview = chat.querySelector("#chat-voice-preview");
const voicePreviewLabel = chat.querySelector("#chat-voice-preview-label");
const voiceDraftAudio = chat.querySelector("#chat-voice-draft");
const voiceRemove = chat.querySelector("#chat-voice-remove");
const pinsPanel = chat.querySelector("#chat-pins");
const pinList = chat.querySelector("#chat-pin-list");
const replyPreview = chat.querySelector("#chat-reply-preview");
const replyLabel = chat.querySelector("#chat-reply-label");
const replyCancel = chat.querySelector("#chat-reply-cancel");
const reactionDialog = chat.querySelector("#chat-social-dialog");
const reactionCategories = chat.querySelector("#chat-reaction-categories");
const reactionGrid = chat.querySelector("#chat-reaction-grid");
const reactionRemove = chat.querySelector("#chat-reaction-remove");
const originalDialog = chat.querySelector("#chat-original-dialog");
const originalAuthor = chat.querySelector("#chat-original-author");
const originalContent = chat.querySelector("#chat-original-content");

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
let chatRefreshTimer = null;
let messageSignature = null;
let replySelection = null;
let reactionMessageId = null;
let latestReactionMap = new Map();
let latestMessageMap = new Map();
let latestPinIds = new Set();
const socialBusy = new Set();
const mentionsPanel = chat.querySelector("#chat-mentions");
let mentionProfiles = [], mentionChoices = [], mentionIndex = 0;
const mentionNick = /^[\p{L}\p{N}_-]+$/u;

function clearMentions() {
    mentionChoices = [];
    mentionIndex = 0;
    mentionsPanel.hidden = true;
    mentionsPanel.replaceChildren();
}
function mentionRange() {
    if (chatInput.selectionStart !== chatInput.selectionEnd) return null;
    const caret = chatInput.selectionStart ?? chatInput.value.length;
    const match = chatInput.value.slice(0, caret).match(/(?:^|[^\p{L}\p{N}_@-])@([\p{L}\p{N}_-]*)$/u);
    if (!match) return null;
    const suffix = chatInput.value.slice(caret).match(/^[\p{L}\p{N}_-]*/u)[0];
    return { start: caret - match[1].length - 1, end: caret + suffix.length, prefix: match[1].toLowerCase() };
}
function chooseMention(profile) {
    const range = mentionRange();
    if (!range || chatInput.disabled || !profile || !mentionNick.test(profile.nickname)) return;
    const value = "@" + profile.nickname + " ";
    if (chatInput.value.length - (range.end - range.start) + value.length > chatInput.maxLength) return;
    chatInput.setRangeText(value, range.start, range.end, "end");
    clearMentions();
    chatInput.focus({ preventScroll: true });
    chatInput.dispatchEvent(new Event("input", { bubbles: true }));
}
function paintMentionIndex() {
    [...mentionsPanel.querySelectorAll("button")].forEach((button, i) => button.setAttribute("aria-current", String(i === mentionIndex)));
}
function refreshMentions() {
    if (chat.hidden || chatInput.disabled || !chatUserId) return clearMentions();
    const range = mentionRange();
    if (!range) return clearMentions();
    const choices = mentionProfiles.filter(p => p.id !== chatUserId && p.nickname.toLowerCase().startsWith(range.prefix));
    if (!choices.length) return clearMentions();
    const previous = mentionChoices[mentionIndex]?.id;
    mentionChoices = choices;
    mentionIndex = Math.max(0, choices.findIndex(p => p.id === previous));
    mentionsPanel.replaceChildren();
    mentionsPanel.hidden = false;
    const request = chatRequest;
    for (const profile of choices) {
        const button = document.createElement("button");
        button.type = "button";
        const avatar = document.createElement("span");
        avatar.className = "chat-mention-avatar";
        avatar.textContent = "@";
        const name = document.createElement("strong");
        name.textContent = "@" + profile.nickname;
        button.append(avatar, name);
        button.addEventListener("mousedown", event => event.preventDefault());
        button.addEventListener("click", () => chooseMention(profile));
        mentionsPanel.appendChild(button);
        const path = profile.avatar_path;
        if (path) {
            if (!chatAvatarCache.has(path)) chatAvatarCache.set(path,
                window.girlsDb.storage.from("avatars").download(path)
                    .then(({data,error}) => error ? null : data).catch(() => null));
            chatAvatarCache.get(path).then(data => {
                if (!data || request !== chatRequest || !avatar.isConnected) return;
                const image = document.createElement("img");
                image.className = "chat-mention-avatar";
                image.alt = "";
                const url = URL.createObjectURL(data);
                image.onload = image.onerror = () => URL.revokeObjectURL(url);
                image.src = url;
                avatar.replaceWith(image);
            });
        }
    }
    paintMentionIndex();
}
async function loadMentionProfiles(request) {
    try {
        const { data, error } = await window.girlsDb.from("profiles").select("id,nickname,avatar_path").order("nickname");
        if (error || request !== chatRequest) return;
        mentionProfiles = (data || []).filter(p => typeof p.nickname === "string" && mentionNick.test(p.nickname));
        if (document.activeElement === chatInput) refreshMentions();
    } catch {}
}
chatInput.addEventListener("input", refreshMentions);
chatInput.addEventListener("click", refreshMentions);
chatInput.addEventListener("keyup", event => {
    if (["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) refreshMentions();
});
chatInput.addEventListener("keydown", event => {
    if (mentionsPanel.hidden || event.isComposing) return;
    if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); clearMentions(); }
    else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        mentionIndex = (mentionIndex + (event.key === "ArrowDown" ? 1 : -1) + mentionChoices.length) % mentionChoices.length;
        paintMentionIndex();
    } else if (event.key === "Enter" && !event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey) {
        event.preventDefault();
        chooseMention(mentionChoices[mentionIndex]);
    }
});
document.addEventListener("pointerdown", event => {
    if (!mentionsPanel.hidden && event.target !== chatInput && !mentionsPanel.contains(event.target)) clearMentions();
});

function renderMentionText(node, message) {
    const value = message.content || "";
    const targets = new Map((Array.isArray(message.mention_targets) ? message.mention_targets : [])
        .filter(p => p && typeof p.nickname === "string")
        .map(p => [p.nickname.toLowerCase(), p.id]));
    if (!targets.size) { node.textContent = value; return; }
    let previous = 0;
    for (const match of value.matchAll(/(^|[^\p{L}\p{N}_@-])@([\p{L}\p{N}_-]+)/gu)) {
        const target = targets.get(match[2].toLowerCase());
        if (!target) continue;
        const start = match.index + match[1].length;
        node.append(document.createTextNode(value.slice(previous, start)));
        const span = document.createElement("span");
        span.className = "chat-mention" + (target === chatUserId ? " chat-mention-me" : "");
        span.textContent = "@" + match[2];
        node.append(span);
        previous = start + span.textContent.length;
    }
    node.append(document.createTextNode(value.slice(previous)));
}

const messageProjection = "id,author_id,content,image_path,image_removed,voice_path,voice_duration_ms,voice_removed,created_at,reply_to,mention_targets,author:profiles!chat_messages_author_id_fkey(nickname,avatar_path)";

function socialButton(label, title, action, className = "chat-social-btn") {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = label;
    button.title = title;
    button.setAttribute("aria-label", title);
    button.addEventListener("click", action);
    return button;
}

function authorName(message) {
    return message?.author?.nickname || "Użytkowniczka";
}

function messageSnippet(message, limit = 160) {
    if (!message) return "Wiadomość niedostępna";
    const value = (message.content || "").trim();
    const text = value || (message.voice_path ? "🎙 Głosówka" : message.image_path ? "📷 Zdjęcie" : message.voice_removed ? "Głosówka wycofana" : message.image_removed ? "Zdjęcie wycofane" : "Wiadomość");
    return text.length > limit ? text.slice(0, limit) + "…" : text;
}

function clearReply() {
    replySelection = null;
    replyPreview.hidden = true;
    replyLabel.textContent = "";
}

function selectReply(message) {
    if (chatSend.disabled || chat.hidden) return;
    replySelection = message.id;
    replyLabel.textContent = "↪ Odpowiadasz: " + authorName(message) + " · " + messageSnippet(message);
    replyPreview.hidden = false;
    chatInput.focus({ preventScroll: true });
}

replyCancel.addEventListener("click", clearReply);

function showOriginal(messageId) {
    const bubble = [...chatFeed.children].find(item => item.dataset.messageId === messageId);
    if (bubble) {
        bubble.scrollIntoView({ block: "nearest", behavior: "smooth" });
        bubble.classList.add("chat-message-highlight");
        setTimeout(() => bubble.classList.remove("chat-message-highlight"), 1800);
        return;
    }
    const message = latestMessageMap.get(messageId);
    if (!message) return;
    originalAuthor.textContent = authorName(message) + " · " + new Date(message.created_at).toLocaleString("pl-PL");
    originalContent.replaceChildren();
    renderMentionText(originalContent, message);
    appendMessagePhoto(originalContent, message, chatRequest, false);
    appendMessageVoice(originalContent, message, chatRequest, false);
    if (!originalDialog.open) originalDialog.showModal();
}
chat.querySelector("#chat-original-close").onclick = () => originalDialog.close();
originalDialog.addEventListener("close", () => {
    originalContent.querySelectorAll("audio").forEach(audio => audio.pause());
    originalContent.replaceChildren();
});

function renderReactionGroup(group) {
    reactionGrid.replaceChildren();
    [...new Set(emojiGroups[group].split(" "))].forEach(emoji => {
        reactionGrid.appendChild(socialButton(emoji, "Reakcja " + emoji, () => {
            const id = reactionMessageId;
            reactionDialog.close();
            if (id) changeReaction(id, emoji);
        }));
    });
    [...reactionCategories.children].forEach(button => button.setAttribute("aria-pressed", String(button.dataset.group === group)));
}
Object.keys(emojiGroups).forEach(group => {
    const button = socialButton(group, group, () => renderReactionGroup(group));
    button.dataset.group = group;
    reactionCategories.appendChild(button);
});
function openReactions(messageId) {
    if (!chatUserId || socialBusy.has("reaction:" + messageId)) return;
    reactionMessageId = messageId;
    reactionRemove.hidden = !(latestReactionMap.get(messageId) || []).some(row => row.owner_id === chatUserId);
    renderReactionGroup("Buźki");
    if (!reactionDialog.open) reactionDialog.showModal();
}
chat.querySelector("#chat-reaction-close").onclick = () => reactionDialog.close();
reactionRemove.onclick = () => {
    const id = reactionMessageId;
    reactionDialog.close();
    if (id) changeReaction(id, null);
};
reactionDialog.addEventListener("close", () => { reactionMessageId = null; });

async function changeReaction(messageId, emoji) {
    const request = chatRequest;
    const owner = chatUserId;
    const key = "reaction:" + messageId;
    if (!owner || socialBusy.has(key) || chat.hidden) return;
    socialBusy.add(key);
    try {
        const previous = (latestReactionMap.get(messageId) || []).find(row => row.owner_id === owner);
        const table = window.girlsDb.from("chat_reactions");
        let result;
        if (previous && (!emoji || previous.emoji === emoji)) {
            result = await table.delete().eq("message_id", messageId).eq("owner_id", owner);
        } else if (previous) {
            result = await table.update({ emoji }).eq("message_id", messageId).eq("owner_id", owner);
        } else if (emoji) {
            result = await table.insert({ message_id: messageId, emoji });
        }
        if (result?.error) throw result.error;
        if (request === chatRequest) {
            chatStatus.textContent = "";
            await loadMessages(request);
        }
    } catch (error) {
        if (request === chatRequest) chatStatus.textContent = "Błąd reakcji: " + error.message;
    } finally {
        if (request === chatRequest) socialBusy.delete(key);
    }
}

async function changePin(messageId) {
    const request = chatRequest;
    const key = "pin:" + messageId;
    if (!chatUserId || chat.hidden || socialBusy.has(key)) return;
    socialBusy.add(key);
    try {
        const table = window.girlsDb.from("chat_pins");
        const result = latestPinIds.has(messageId)
            ? await table.delete().eq("message_id", messageId)
            : await table.insert({ message_id: messageId });
        if (result.error) throw result.error;
        if (request === chatRequest) await loadMessages(request);
    } catch (error) {
        if (request === chatRequest) chatStatus.textContent = "Błąd przypięcia: " + error.message;
    } finally {
        if (request === chatRequest) socialBusy.delete(key);
    }
}

function renderPins(pins) {
    pinList.replaceChildren();
    pinsPanel.hidden = !pins.length;
    pins.forEach(pin => {
        const message = latestMessageMap.get(pin.message_id);
        if (!message) return;
        const row = document.createElement("div");
        row.className = "chat-pin-row";
        const open = socialButton("", "Pokaż przypiętą wiadomość", () => showOriginal(message.id), "chat-pin-open");
        const name = document.createElement("strong");
        name.textContent = authorName(message);
        open.append(name, document.createTextNode(messageSnippet(message)));
        row.append(open, socialButton("×", "Odepnij wiadomość", () => changePin(message.id)));
        pinList.append(row);
    });
}

function renderSocial(bubble, message) {
    const reactions = latestReactionMap.get(message.id) || [];
    if (reactions.length) {
        const row = document.createElement("div");
        row.className = "chat-reactions";
        const groups = new Map();
        reactions.forEach(reaction => {
            if (!groups.has(reaction.emoji)) groups.set(reaction.emoji, []);
            groups.get(reaction.emoji).push(reaction);
        });
        groups.forEach((items, emoji) => {
            const mine = items.some(item => item.owner_id === chatUserId);
            const names = items.map(item => item.reactor?.nickname || "Użytkowniczka").join(", ");
            const label = emoji + " " + items.length;
            const button = socialButton(label, label + " · " + names + (mine ? " · Usuń reakcję" : " · Dodaj reakcję"), () => changeReaction(message.id, emoji), "chat-reaction-chip");
            button.setAttribute("aria-pressed", String(mine));
            row.append(button);
        });
        bubble.append(row);
    }
    const actions = document.createElement("div");
    actions.className = "chat-social-actions";
    const pinned = latestPinIds.has(message.id);
    const pin = socialButton(pinned ? "📌 Odepnij" : "📌", pinned ? "Odepnij wiadomość" : "Przypnij wiadomość", () => changePin(message.id));
    pin.setAttribute("aria-pressed", String(pinned));
    actions.append(
        socialButton("☺ +", "Dodaj reakcję", () => openReactions(message.id)),
        socialButton("↪ Odpowiedz", "Odpowiedz na wiadomość", () => selectReply(message)),
        pin
    );
    bubble.append(actions);
}

const chatStorage = window.girlsDb.storage.from("chat-images");
const voiceStorage = window.girlsDb.storage.from("chat-voice");
const voiceExtensions = { "audio/webm": "webm", "audio/ogg": "ogg", "audio/mp4": "m4a" };
const maxVoiceMs = 300000;
const maxVoiceBytes = 10 * 1024 * 1024;
let composerLocked = true;
let voiceSession = null;
let draftVoice = null;
const voicePlayers = new Map();
const withdrawingVoice = new Set();

function formatVoiceTime(ms) {
    const seconds = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
    return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

function normalizeVoiceType(type) {
    return String(type || "").split(";")[0].trim().toLowerCase();
}

function validVoicePath(userId, path) {
    const prefix = userId + "/";
    return typeof path === "string" && path.startsWith(prefix) &&
        /^[0-9a-f-]{36}\.(webm|ogg|m4a|mp4)$/.test(path.slice(prefix.length));
}

function syncVoiceComposer() {
    const busy = composerLocked || !!voiceSession;
    [chatSend, chatInput, emojiToggle, fileInput, attachToggle, attachRemove, replyCancel]
        .forEach(element => element.disabled = busy);
    voiceToggle.disabled = busy || !!draftVoice;
    voiceStop.disabled = !voiceSession?.recorder || !!voiceSession.finishing;
    voiceCancel.disabled = !voiceSession;
    voiceRemove.disabled = composerLocked;
    voiceRecordingPanel.hidden = !voiceSession;
    voicePreview.hidden = !draftVoice;
}

function stopTracks(session) {
    clearTimeout(session.deadline);
    clearInterval(session.ticker);
    session.stream?.getTracks().forEach(track => track.stop());
}

function cancelVoiceSession() {
    const session = voiceSession;
    voiceSession = null;
    if (session) {
        session.cancelled = true;
        try {
            if (session.recorder && session.recorder.state !== "inactive") session.recorder.stop();
        } catch (_) {}
        stopTracks(session);
    }
    syncVoiceComposer();
}

function clearVoiceDraft() {
    voiceDraftAudio.pause();
    voiceDraftAudio.removeAttribute("src");
    voiceDraftAudio.load();
    if (draftVoice?.url) URL.revokeObjectURL(draftVoice.url);
    draftVoice = null;
    voicePreviewLabel.textContent = "";
    syncVoiceComposer();
}

function pauseVoicePlayers(except = null) {
    if (voiceDraftAudio !== except) voiceDraftAudio.pause();
    for (const entry of voicePlayers.values()) if (entry.audio !== except) entry.audio.pause();
}
voiceDraftAudio.addEventListener("play", () => pauseVoicePlayers(voiceDraftAudio));

function voiceSessionValid(session) {
    return voiceSession === session && !session.cancelled && !chat.hidden &&
        session.request === chatRequest && session.owner === chatUserId;
}

function finishVoiceSession(session) {
    stopTracks(session);
    if (!voiceSessionValid(session)) return;
    voiceSession = null;
    const elapsed = session.duration || (performance.now() - session.startedAt);
    const duration = Math.max(1, Math.min(maxVoiceMs, Math.round(elapsed)));
    // A recorder may pick a different codec when no explicit format was requested.
    const type = normalizeVoiceType(session.chunks.find(chunk => chunk.type)?.type ||
        session.recorder?.mimeType || session.requestedType);
    if (!voiceExtensions[type] || !session.chunks.length) {
        chatStatus.textContent = "Nie udało się utworzyć nagrania w obsługiwanym formacie.";
        syncVoiceComposer();
        return;
    }
    const blob = new Blob(session.chunks, { type });
    if (!blob.size || blob.size > maxVoiceBytes) {
        chatStatus.textContent = !blob.size ? "Nagranie jest puste." : "Nagranie przekracza 10 MB.";
        syncVoiceComposer();
        return;
    }
    clearVoiceDraft();
    const url = URL.createObjectURL(blob);
    draftVoice = { blob, type, duration, url };
    voiceDraftAudio.src = url;
    voicePreviewLabel.textContent = "🎙 Głosówka · " + formatVoiceTime(duration);
    chatStatus.textContent = "";
    syncVoiceComposer();
}

function requestVoiceStop() {
    const session = voiceSession;
    if (!session?.recorder || session.finishing || !voiceSessionValid(session)) return;
    session.finishing = true;
    session.duration = performance.now() - session.startedAt;
    clearTimeout(session.deadline);
    clearInterval(session.ticker);
    voiceRecordingLabel.textContent = "Przygotowywanie nagrania…";
    syncVoiceComposer();
    try {
        if (session.recorder.state !== "inactive") session.recorder.stop();
    } catch (error) {
        cancelVoiceSession();
        chatStatus.textContent = "Nie udało się zakończyć nagrywania: " + error.message;
    }
}

async function startVoiceRecording() {
    if (voiceToggle.disabled || composerLocked || voiceSession || draftVoice || !chatUserId) return;
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder !== "function") {
        chatStatus.textContent = "Ta przeglądarka lub sposób otwarcia strony nie obsługuje nagrywania z mikrofonu.";
        return;
    }
    closeEmojiPicker();
    pauseVoicePlayers();
    const session = { request: chatRequest, owner: chatUserId, stream: null, recorder: null,
        chunks: [], bytes: 0, startedAt: 0, duration: 0, finishing: false, cancelled: false,
        deadline: null, ticker: null, requestedType: "" };
    voiceSession = session;
    voiceRecordingLabel.textContent = "Oczekiwanie na dostęp do mikrofonu…";
    voiceTimer.textContent = "0:00 / 5:00";
    chatStatus.textContent = "";
    syncVoiceComposer();
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        session.stream = stream;
        if (!voiceSessionValid(session)) { stopTracks(session); return; }
        if (document.hidden) {
            cancelVoiceSession();
            chatStatus.textContent = "Wróć do czatu, aby rozpocząć nagrywanie.";
            return;
        }
        const types = ["audio/webm;codecs=opus", "audio/ogg;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg"];
        const requestedType = typeof MediaRecorder.isTypeSupported === "function"
            ? types.find(type => MediaRecorder.isTypeSupported(type)) : null;
        session.requestedType = requestedType || "";
        const options = requestedType ? { mimeType: requestedType } : {};
        let recorder;
        try { recorder = new MediaRecorder(stream, { ...options, audioBitsPerSecond: 64000 }); }
        catch (_) { recorder = new MediaRecorder(stream, options); }
        session.recorder = recorder;
        recorder.addEventListener("dataavailable", event => {
            if (!voiceSessionValid(session) || !event.data?.size) return;
            session.chunks.push(event.data);
            session.bytes += event.data.size;
            if (session.bytes > maxVoiceBytes) {
                cancelVoiceSession();
                chatStatus.textContent = "Nagranie przekroczyło 10 MB i zostało anulowane.";
            }
        });
        recorder.addEventListener("stop", () => finishVoiceSession(session), { once: true });
        recorder.addEventListener("error", event => {
            if (!voiceSessionValid(session)) { stopTracks(session); return; }
            cancelVoiceSession();
            chatStatus.textContent = "Błąd nagrywania: " + (event.error?.message || "spróbuj ponownie.");
        }, { once: true });
        session.startedAt = performance.now();
        recorder.start(1000);
        voiceRecordingLabel.textContent = "Nagrywanie…";
        session.ticker = setInterval(() => {
            if (!voiceSessionValid(session)) return;
            const elapsed = Math.min(maxVoiceMs, performance.now() - session.startedAt);
            voiceTimer.textContent = formatVoiceTime(elapsed) + " / 5:00";
            if (elapsed >= maxVoiceMs) requestVoiceStop();
        }, 200);
        session.deadline = setTimeout(() => {
            if (voiceSessionValid(session)) requestVoiceStop();
        }, maxVoiceMs);
        syncVoiceComposer();
    } catch (error) {
        stopTracks(session);
        if (!voiceSessionValid(session)) return;
        cancelVoiceSession();
        chatStatus.textContent = error.name === "NotAllowedError"
            ? "Brak zgody na mikrofon. Zezwól na dostęp w ustawieniach przeglądarki."
            : error.name === "NotFoundError" ? "Nie znaleziono mikrofonu." : "Nie można nagrać głosówki: " + error.message;
    }
}

voiceToggle.addEventListener("click", startVoiceRecording);
voiceStop.addEventListener("click", requestVoiceStop);
voiceCancel.addEventListener("click", () => { cancelVoiceSession(); chatStatus.textContent = ""; });
voiceRemove.addEventListener("click", () => { if (!composerLocked) clearVoiceDraft(); });
document.addEventListener("visibilitychange", () => {
    if (document.hidden && voiceSession?.recorder) requestVoiceStop();
});
window.addEventListener("pagehide", () => {
    cancelVoiceSession();
    clearVoiceDraft();
    releaseVoicePlayers();
});

function releaseVoicePlayers(visible = null) {
    for (const [path, entry] of voicePlayers) {
        if (visible && visible.has(path)) continue;
        voicePlayers.delete(path);
        entry.audio.pause();
        entry.audio.removeAttribute("src");
        entry.audio.load();
        if (entry.url) URL.revokeObjectURL(entry.url);
        entry.wrapper.textContent = "Nagranie niedostępne";
    }
}

function getVoicePlayer(message, request) {
    const path = message.voice_path;
    if (voicePlayers.has(path)) return voicePlayers.get(path).wrapper;
    const wrapper = document.createElement("div");
    wrapper.className = "chat-voice-player";
    const label = document.createElement("div");
    label.className = "chat-voice-time";
    label.textContent = "🎙 Głosówka · " + formatVoiceTime(message.voice_duration_ms);
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "metadata";
    audio.hidden = true;
    const button = socialButton("▶ Odtwórz", "Odtwórz wiadomość głosową", async () => {
        if (request !== chatRequest || chat.hidden || button.disabled || voicePlayers.get(path) !== entry) return;
        button.disabled = true;
        button.textContent = "Wczytywanie…";
        try {
            const { data: file, error } = await voiceStorage.download(path);
            if (error || !file) throw error || new Error("Brak nagrania.");
            if (request !== chatRequest || voicePlayers.get(path) !== entry || chat.hidden) return;
            const mime = normalizeVoiceType(file.type);
            if (mime && !voiceExtensions[mime] && mime !== "application/octet-stream") throw new Error("Nieobsługiwany format nagrania.");
            const type = voiceExtensions[mime] ? mime : path.endsWith(".webm") ? "audio/webm" : path.endsWith(".ogg") ? "audio/ogg" : "audio/mp4";
            entry.url = URL.createObjectURL(file.slice(0, file.size, type));
            audio.src = entry.url;
            audio.hidden = false;
            button.hidden = true;
            if (wrapper.isConnected) audio.play().catch(() => {});
        } catch (_) {
            if (request !== chatRequest || voicePlayers.get(path) !== entry) return;
            button.disabled = false;
            button.textContent = "Ponów odtwarzanie";
        }
    });
    const entry = { wrapper, audio, url: null };
    audio.addEventListener("play", () => pauseVoicePlayers(audio));
    audio.addEventListener("error", () => {
        if (voicePlayers.get(path) !== entry) return;
        if (entry.url) URL.revokeObjectURL(entry.url);
        entry.url = null;
        audio.removeAttribute("src");
        audio.hidden = true;
        button.hidden = false;
        button.disabled = false;
        button.textContent = "Nie udało się odtworzyć. Ponów";
    });
    wrapper.append(label, button, audio);
    voicePlayers.set(path, entry);
    return wrapper;
}

async function cleanUnattachedVoice(path) {
    if (!path) return;
    try {
        const { data, error } = await window.girlsDb.from("chat_messages")
            .select("id").eq("voice_path", path).maybeSingle();
        if (!error && !data) await voiceStorage.remove([path]);
    } catch (_) {}
}

async function withdrawVoice(message, request, control) {
    if (request !== chatRequest || message.author_id !== chatUserId ||
        withdrawingVoice.has(message.id) || !validVoicePath(message.author_id, message.voice_path)) return;
    if (!confirm("Wycofać głosówkę? Pozostała treść wiadomości pozostanie na czacie.")) return;
    withdrawingVoice.add(message.id);
    control.disabled = true;
    let noticeText = "";
    try {
        const { data: path, error } = await window.girlsDb.rpc("withdraw_chat_voice", { p_message_id: message.id });
        if (error) throw error;
        if (!path) noticeText = "Nagranie zostało już wycofane.";
        else {
            if (!validVoicePath(message.author_id, path)) throw new Error("Nieprawidłowa ścieżka nagrania.");
            try {
                const { error: deleteError } = await voiceStorage.remove([path]);
                if (deleteError) throw deleteError;
                noticeText = "Głosówka wycofana.";
            } catch (_) { noticeText = "Głosówka wycofana z czatu, ale nie udało się usunąć pliku."; }
        }
        if (request === chatRequest) {
            await loadMessages(request);
            chatStatus.textContent = noticeText;
        }
    } catch (error) {
        if (request === chatRequest) chatStatus.textContent = "Błąd wycofania głosówki: " + error.message;
    } finally {
        if (request === chatRequest) {
            withdrawingVoice.delete(message.id);
            control.disabled = false;
            chatFeed.querySelectorAll(".chat-withdraw-voice").forEach(button => {
                if (button.dataset.messageId === message.id) button.disabled = false;
            });
        }
    }
}

function appendMessageVoice(bubble, message, request, own) {
    if (message.voice_removed) {
        const note = document.createElement("div");
        note.className = "chat-image-removed";
        note.textContent = "Głosówka wycofana";
        bubble.append(note);
        return;
    }
    if (!message.voice_path) return;
    if (!validVoicePath(message.author_id, message.voice_path)) {
        const note = document.createElement("div");
        note.textContent = "Nagranie niedostępne";
        bubble.append(note);
        return;
    }
    bubble.style.width = "min(310px, 75%)";
    bubble.append(getVoicePlayer(message, request));
    if (own) {
        const button = socialButton("Wycofaj głosówkę", "Wycofaj własne nagranie", () => withdrawVoice(message, request, button), "chat-social-btn chat-withdraw-voice");
        button.dataset.messageId = message.id;
        button.disabled = withdrawingVoice.has(message.id);
        bubble.append(button);
    }
}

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
    composerLocked = value;
    if (value) clearMentions();
    syncVoiceComposer();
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
    if (chatRefreshTimer !== null) clearInterval(chatRefreshTimer);
    chatRefreshTimer = null;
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
    chatRefreshTimer = setInterval(() => {
        if (!document.hidden && !chat.hidden && !socialBusy.size) refreshMessages();
    }, 10000);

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
        .on("postgres_changes", { event: "DELETE", schema: "public", table: "chat_messages" }, refreshMessages)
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
async function loadMessages(request, forceBottom = false) {
    const version = ++chatLoadVersion;
    const [messagesResult, pinsResult] = await Promise.all([
        window.girlsDb.from("chat_messages").select(messageProjection)
            .order("created_at", { ascending: false }).limit(100),
        window.girlsDb.from("chat_pins").select("message_id,created_at")
            .order("created_at", { ascending: false })
    ]);
    if (request !== chatRequest || version !== chatLoadVersion) return;
    if (messagesResult.error) throw messagesResult.error;
    if (pinsResult.error) throw pinsResult.error;
    const messages = messagesResult.data || [];
    const pins = pinsResult.data || [];
    const map = new Map(messages.map(message => [message.id, message]));
    const otherIds = [...new Set([...messages.map(message => message.reply_to), ...pins.map(pin => pin.message_id)])]
        .filter(id => id && !map.has(id));
    const queryResults = await Promise.all([
        messages.length ? window.girlsDb.from("chat_reactions")
            .select("message_id,owner_id,emoji,reactor:profiles!chat_reactions_owner_id_fkey(nickname)")
            .in("message_id", messages.map(message => message.id))
            .order("message_id").order("owner_id") : Promise.resolve({ data: [], error: null }),
        ...Array.from({ length: Math.ceil(otherIds.length / 50) }, (_, index) =>
            window.girlsDb.from("chat_messages").select(messageProjection).in("id", otherIds.slice(index * 50, index * 50 + 50)))
    ]);
    if (request !== chatRequest || version !== chatLoadVersion) return;
    queryResults.forEach(result => { if (result.error) throw result.error; });
    const reactions = queryResults[0].data || [];
    queryResults.slice(1).forEach(result => (result.data || []).forEach(message => map.set(message.id, message)));
    // A pin or reply can point to a message older than the current 100.
    const extra = [...map.values()].filter(message => otherIds.includes(message.id)).sort((a,b) => a.id.localeCompare(b.id));
    const signature = JSON.stringify([messages, pins, extra, reactions]);
    if (signature === messageSignature) {
        if (forceBottom) chatFeed.scrollTop = chatFeed.scrollHeight;
        return;
    }
    const previousTop = chatFeed.scrollTop;
    const nearBottom = chatFeed.scrollHeight - previousTop - chatFeed.clientHeight < 80;
    messageSignature = signature;
    latestMessageMap = map;
    latestPinIds = new Set(pins.map(pin => pin.message_id));
    latestReactionMap = new Map();
    reactions.forEach(reaction => {
        if (!latestReactionMap.has(reaction.message_id)) latestReactionMap.set(reaction.message_id, []);
        latestReactionMap.get(reaction.message_id).push(reaction);
    });
    const visiblePaths = new Set([...map.values()]
        .filter(message => !message.image_removed && validImagePath(message.author_id, message.image_path))
        .map(message => message.image_path));
    releaseImageCache(visiblePaths);
    const visibleVoices = new Set([...map.values()]
        .filter(message => !message.voice_removed && validVoicePath(message.author_id, message.voice_path))
        .map(message => message.voice_path));
    releaseVoicePlayers(visibleVoices);
    // Keep already loaded audio elements rather than downloading them again.
    const playing = [...voicePlayers.values()].filter(entry => !entry.audio.paused && entry.url)
        .map(entry => ({ entry, time: entry.audio.currentTime }));
    renderPins(pins);
    chatFeed.replaceChildren();

    [...messages].reverse().forEach(message => {
        const own = message.author_id === chatUserId;

        const bubble = document.createElement("div");
        bubble.dataset.messageId = message.id;
        bubble.className = own ? "chat-message-own" : "chat-message-other";

        bubble.style.cssText = `
            background: ${own ? "var(--gc-own)" : "var(--gc-surface)"};
            color: var(--gc-text);
            border: 1px solid ${own ? "var(--gc-accent)" : "var(--gc-border)"};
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
    color: var(--gc-accenttext);
    font-weight: bold;
`;

const name = document.createElement("span");
name.textContent = message.author?.nickname || "Użytkowniczka";
window.girlsPresence?.attach(name,message.author_id,{compact:true});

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
            border: 1px solid var(--gc-border);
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
        renderMentionText(body, message);

        const date = document.createElement("div");
        date.style.cssText = "font-size:10px;color:var(--gc-muted);";
        date.textContent = new Date(message.created_at)
            .toLocaleString("pl-PL");

        bubble.appendChild(author);
        if (message.reply_to) {
            const original = latestMessageMap.get(message.reply_to);
            const quote = socialButton("", "Pokaż wiadomość, na którą odpowiedziano", () => showOriginal(message.reply_to), "chat-quote");
            const quoteName = document.createElement("strong");
            quoteName.textContent = "↪ " + authorName(original);
            quote.append(quoteName, document.createTextNode(messageSnippet(original)));
            if (!original) quote.disabled = true;
            bubble.appendChild(quote);
        }
        if (message.content) bubble.appendChild(body);
        appendMessagePhoto(bubble, message, request, own);
        appendMessageVoice(bubble, message, request, own);
        bubble.appendChild(date);
        renderSocial(bubble, message);
        chatFeed.appendChild(bubble);
    });

    for (const { entry, time } of playing) {
        if (!entry.wrapper.isConnected) { entry.audio.pause(); continue; }
        if (entry.audio.paused) {
            try { entry.audio.currentTime = time; } catch (_) {}
            entry.audio.play().catch(() => {});
        }
    }
    chatFeed.scrollTop = forceBottom || nearBottom ? chatFeed.scrollHeight : previousTop;
}

function resetSocial() {
    if (reactionDialog.open) reactionDialog.close();
    if (originalDialog.open) originalDialog.close();
    originalContent.replaceChildren();
    reactionMessageId = null;
    clearReply();
    messageSignature = null;
    latestMessageMap = new Map();
    latestPinIds = new Set();
    latestReactionMap = new Map();
    socialBusy.clear();
    pinsPanel.hidden = true;
    pinList.replaceChildren();
}

async function showChat() {
    const request = ++chatRequest;

    chat.hidden = false;
    notice.hidden = true;

    stopLiveChat();
    resetSocial();
    closePhoto();
    releaseImageCache();
    releaseVoicePlayers();
    cancelVoiceSession();
    clearVoiceDraft();
    withdrawingVoice.clear();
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
        void loadMentionProfiles(request);

        await loadMessages(request, true);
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
    mentionProfiles = [];
    clearMentions();
    chatRequest++;
    chatLoadVersion++;
    resetSocial();
    closePhoto();
    releaseImageCache();
    releaseVoicePlayers();
    cancelVoiceSession();
    clearVoiceDraft();
    withdrawingVoice.clear();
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
    const voice = draftVoice;
    const replyTo = replySelection;
    const request = chatRequest;
    const owner = chatUserId;

    if (!owner || chatSend.disabled) return;
    if (!text && !file && !voice) {
        chatStatus.textContent = "Napisz wiadomość, dodaj zdjęcie lub nagraj głosówkę.";
        return;
    }

    setComposerDisabled(true);
    closeEmojiPicker();
    voiceDraftAudio.pause();
    chatStatus.textContent = file ? "Przygotowywanie zdjęcia…" : voice ? "Przygotowywanie głosówki…" : "Wysyłanie…";

    let sent = false;
    let imagePath = null;
    let voicePath = null;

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
        if (voice) {
            if (request !== chatRequest || owner !== chatUserId) {
                await cleanUnattachedImage(imagePath);
                return;
            }
            if (!voiceExtensions[voice.type] || !voice.blob.size || voice.blob.size > maxVoiceBytes ||
                !Number.isInteger(voice.duration) || voice.duration < 1 || voice.duration > maxVoiceMs)
                throw new Error("Nieprawidłowe nagranie.");
            voicePath = owner + "/" + crypto.randomUUID() + "." + voiceExtensions[voice.type];
            chatStatus.textContent = "Przesyłanie głosówki…";
            const { error: uploadError } = await voiceStorage.upload(voicePath, voice.blob, {
                contentType: voice.type, upsert: false
            });
            if (uploadError) throw uploadError;
        }
        if (request !== chatRequest || owner !== chatUserId) {
            await Promise.all([cleanUnattachedImage(imagePath), cleanUnattachedVoice(voicePath)]);
            return;
        }
        const { error } = await window.girlsDb.from("chat_messages")
            .insert({ content: text, image_path: imagePath, reply_to: replyTo,
                voice_path: voicePath, voice_duration_ms: voice ? voice.duration : null });

        if (error) throw error;
        sent = true;

        if (request !== chatRequest) return;
        chatInput.value = "";
        clearAttachment();
        clearVoiceDraft();
        clearReply();
        chatStatus.textContent = "";
        await loadMessages(request, true);

    } catch (error) {
        if (!sent) await Promise.all([cleanUnattachedImage(imagePath), cleanUnattachedVoice(voicePath)]);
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
