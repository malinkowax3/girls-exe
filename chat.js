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

        <form id="chat-form">
            <textarea
                id="chat-input"
                placeholder="Napisz wiadomość..."
                maxlength="2000"
                required
            ></textarea>

            <button type="button" id="chat-emoji-toggle" title="Wybierz emotkę"
                aria-label="Wybierz emotkę" aria-expanded="false" aria-controls="chat-emoji-panel" disabled>😊</button>

            <button type="submit" id="chat-send" disabled>
                Wyślij ♡
            </button>
        </form>

        <div id="chat-status"></div>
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
const chatAvatarCache = new Map();
let chatChannel = null;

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
    const { data: messages, error } = await window.girlsDb
        .from("chat_messages")
        .select(`
            id,
            author_id,
            content,
            created_at,
            author:profiles!chat_messages_author_id_fkey(nickname, avatar_path)
        `)
        .order("created_at", { ascending: false })
        .limit(100);

    if (request !== chatRequest) return;
    if (error) throw error;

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

        bubble.append(author, body, date);
        chatFeed.appendChild(bubble);
    });

    chatFeed.scrollTop = chatFeed.scrollHeight;
}

async function showChat() {
    const request = ++chatRequest;

    chat.hidden = false;
    notice.hidden = true;

    chatSend.disabled = true;
    chatInput.disabled = true;
    emojiToggle.disabled = true;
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

        chatSend.disabled = false;
        chatInput.disabled = false;
        emojiToggle.disabled = false;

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
    chatUserId = null;
    chat.hidden = true;
    chatFeed.replaceChildren();
    chatInput.value = "";
    chatStatus.textContent = "";
    chatSend.disabled = true;
    emojiToggle.disabled = true;
    closeEmojiPicker();
}

chatForm.addEventListener("submit", async event => {
    event.preventDefault();

    const text = chatInput.value.trim();
    const request = chatRequest;

    if (!text || !chatUserId || chatSend.disabled) return;

    chatSend.disabled = true;
    chatInput.disabled = true;
    emojiToggle.disabled = true;
    closeEmojiPicker();

    let sent = false;

    try {
        const { error } = await window.girlsDb
            .from("chat_messages")
            .insert({ content: text });

        if (error) throw error;

        sent = true;

        if (request !== chatRequest) return;

        chatInput.value = "";
        chatStatus.textContent = "";

        await loadMessages(request);

    } catch (error) {
        if (request === chatRequest) {
            chatStatus.textContent = sent
                ? "Wysłano, ale nie udało się odświeżyć czatu."
                : "Błąd: " + error.message;
        }
    } finally {
        if (request === chatRequest) {
            chatSend.disabled = false;
            chatInput.disabled = false;
            emojiToggle.disabled = false;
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
        if (!session) hideChat();
    });

})();