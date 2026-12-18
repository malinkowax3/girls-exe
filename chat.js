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

        <form id="chat-form">
            <textarea
                id="chat-input"
                placeholder="Napisz wiadomość..."
                maxlength="2000"
                required
            ></textarea>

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
}

chatForm.addEventListener("submit", async event => {
    event.preventDefault();

    const text = chatInput.value.trim();
    const request = chatRequest;

    if (!text || !chatUserId || chatSend.disabled) return;

    chatSend.disabled = true;
    chatInput.disabled = true;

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