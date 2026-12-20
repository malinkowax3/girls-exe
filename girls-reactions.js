(() => {
    "use strict";
    const make = (tag, cls, text) => {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined) node.textContent = text;
        return node;
    };
    const button = (text, cls) => {
        const node = make("button", cls, text);
        node.type = "button";
        return node;
    };
const emojiGroups = {
    "Szybkie": "❤️ 😂 😭 😍 👍 😡 💀 🩷",
    "Buźki": "😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😗 😙 😚 😋 😛 😜 🤪 😝 🤑 🤭 🫢 🤫 🤔 🫡 🤐 🤨 😐 😑 😶 🫥 😏 😒 🙄 😬 😮‍💨 🤥 😪 😴 😷 🤒 🤕 🤢 🤮 🤧 🥵 🥶 🥴 😵‍💫 🤯 🤠 🥳 🥸 😎 🤓 🧐 😕 🫤 😟 🙁 ☹️ 😮 😯 😲 😳 🥺 🥹 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 😤 😠 😡 🤬 🫠 🤡 💀 👻 👽 🤖 💩",
    "Serca": "❤️ 🩷 🧡 💛 💚 🩵 💙 💜 🤎 🖤 🩶 🤍 💔 ❤️‍🩹 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 🫶 💌 🥰 😍 😻 💐 🌹 🌷 🌸 🎀 ✨",
    "Gesty": "👍 👎 👏 🙌 🤝 🙏 🫶 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ ✋ 🤚 🖐️ 🖖 👋 🤚 👌 🤏 ✊ 👊 🤛 🤜 💪 🫂 🤷 🙋 🙆 🙅 🤦 💁 🙇 🫣",
    "Zwierzęta": "🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🙈 🙉 🙊 🐔 🐧 🐦 🐤 🐣 🦆 🦉 🦋 🐝 🐞 🐢 🐠 🐬 🦭 🐙 🦀 🐈 🐕 🦔 🐿️ 🦝 🦦 🐾 🦄 🐎 🐑",
    "Jedzenie": "🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍒 🍑 🥭 🍍 🥝 🍅 🥑 🥦 🥕 🌽 🍞 🥐 🥨 🥯 🧀 🍳 🥞 🧇 🍕 🍔 🍟 🌮 🌯 🥗 🍝 🍜 🍣 🍙 🍚 🥟 🍿 🍦 🍧 🍨 🍩 🍪 🎂 🍰 🧁 🍫 🍬 🍭 🥛 ☕ 🍵 🧃",
    "Rzeczy": "💿 📀 🎧 🎵 🎶 🎤 🎬 📽️ 📸 📷 📱 💻 🖥️ 🎮 🕹️ 📚 📖 ✏️ 🖊️ 📝 💌 📅 🗓️ 🗒️ 📌 📎 🎒 👜 🛍️ 🎁 🎈 🎉 🎊 🪩 🪩 🌂 🧸 🪞 🕯️ 💡 🔑 🔒 🧩 🧵 🪡 👑 🎀 🧢 👓 🕶️ 🧣 🧤 🧦 👟 🪴 🏠 🌍 🌙 ⭐ 🌟 ☀️ ☁️ 🌈 🍀 🌺 🌼 🌻",
    "Symbole": "✨ 💫 ⭐ 🌟 💥 💢 💯 ✅ ❌ ❗ ❓ ⁉️ ❕ ❔ ⚠️ ♡ ♥️ ★ ☆ ♫ ♪ ☺️ ☹️ ☮️ ♻️ 🔔 🔕 🔍 🔎 💬 💭 🗯️ 🫧 ➕ ➖ ➡️ ⬅️ ⬆️ ⬇️ ↗️ ↘️ 🔄 🔃 🔁 🔂 ⏯️ ⏸️ ▶️ ⏭️ 🔀 🆗 🆒 🆕 🆓"
};
    const style = make("style");
    style.textContent = `
      .girls-reaction-chip,.girls-reaction-action,#girls-reaction-dialog button{
          background:var(--gr-surface,var(--gst-surface,#fff));
          color:var(--gr-accenttext,var(--gst-accenttext,#aa266f));
          border:1px solid var(--gr-border,var(--gst-border,#d78ab6));
          border-radius:var(--gst-s-control-r,0px);
          padding:6px 9px;font:inherit;cursor:pointer;min-height:32px;
      }
      .girls-reaction-chip:hover,.girls-reaction-action:hover,#girls-reaction-dialog button:hover{
          background:var(--gr-tint,var(--gst-tint,#ffe2f2));
      }
      .girls-reaction-chip[aria-pressed=true],#girls-reaction-dialog button[aria-pressed=true]{
          background:var(--gr-accent,var(--gst-accent,#c52380));color:var(--gst-onaccent,#fff);
          border-color:var(--gr-accent,var(--gst-accent,#c52380));
      }
      .girls-reaction-chip:disabled,.girls-reaction-action:disabled,#girls-reaction-dialog button:disabled{opacity:.55;cursor:default}
      .girls-reaction-chip-list{display:flex;gap:5px;flex-wrap:wrap;align-items:center}
      .girls-reaction-chip-list:empty,.girls-reaction-people:empty{display:none}
      .girls-reaction-people{font-size:11px;line-height:1.55;overflow-wrap:anywhere;margin:5px 0 0;color:var(--gr-accenttext,var(--gst-muted,#80556f))}
      #girls-reaction-dialog{width:min(430px,94vw);max-height:85vh;max-height:85dvh;border:1px solid var(--gst-border,#d78ab6);padding:13px;
          color:var(--gst-text,#632344);background:var(--gst-surface,#fff5fa);border-radius:var(--gst-s-panel-r,0px);
          box-shadow:var(--gst-s-frame,3px 3px 0 #ecc0d9);font:13px var(--gst-font,Verdana),Arial,sans-serif;overflow:auto}
      #girls-reaction-dialog::backdrop{background:rgba(35,12,29,.55)}
      #girls-reaction-dialog .gr-header{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:9px}
      #girls-reaction-dialog .gr-categories{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:9px}
      #girls-reaction-dialog .gr-categories button{padding:5px 7px;min-height:30px;font-size:12px}
      #girls-reaction-dialog .gr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(36px,1fr));gap:4px;max-height:240px;overflow:auto}
      #girls-reaction-dialog .gr-grid button{font:22px/1.1 Arial,sans-serif;padding:4px;min-height:37px}
      #girls-reaction-dialog .gr-remove{margin-top:11px}
      #girls-reaction-dialog [hidden]{display:none!important}
    `;
    document.head.append(style);

    let dialog, grid, categories, remove, active = null;
    function close() {
        active = null;
        if (dialog?.open) dialog.close();
    }

    function choose(emoji) {
        const target = active;
        close();
        if (target && (!target.valid || target.valid())) {
            target.onChoose(emoji);
        }
    }

    function renderGroup(group) {
        grid.replaceChildren();
        const values = [...new Set(emojiGroups[group].split(" "))];
        for (const emoji of values) {
            const item = button(emoji, "gr-emoji");
            item.setAttribute("aria-label", "Reakcja " + emoji);
            item.setAttribute("aria-pressed", String(active?.current === emoji));
            item.addEventListener("click", () => choose(emoji));
            grid.append(item);
        }
        grid.scrollTop = 0;
        categories.querySelectorAll("button").forEach(item => {
            item.setAttribute("aria-pressed", String(item.dataset.group === group));
        });
    }

    function createDialog() {
        if (dialog) return;
        dialog = make("dialog");
        dialog.id = "girls-reaction-dialog";
        dialog.setAttribute("aria-label", "Wybierz reakcję");
        const header = make("div", "gr-header");
        const dismiss = button("×", "gr-close");
        dismiss.setAttribute("aria-label", "Zamknij");
        dismiss.addEventListener("click", close);
        header.append(make("strong", null, "Dodaj reakcję"), dismiss);
        categories = make("div", "gr-categories");
        grid = make("div", "gr-grid");
        remove = button("Usuń moją reakcję", "gr-remove");
        remove.addEventListener("click", () => choose(null));
        for (const group of Object.keys(emojiGroups)) {
            const item = button(group);
            item.dataset.group = group;
            item.addEventListener("click", () => renderGroup(group));
            categories.append(item);
        }
        dialog.append(header, categories, grid, remove);
        dialog.addEventListener("close", () => { if (!dialog.open) active = null; });
        document.body.append(dialog);
    }

    function open(options) {
        if (!options?.onChoose || (options.valid && !options.valid())) return;
        createDialog();
        active = options;
        remove.hidden = !options.current;
        renderGroup("Szybkie");
        if (!dialog.open) dialog.showModal();
    }

    // Normalized rows use owner_id, emoji and member.nickname.
    function render({ container, people, rows, ownerId, onChoose, disabled = false }) {
        container.replaceChildren();
        const groups = new Map();
        for (const row of rows || []) {
            if (typeof row.emoji !== "string" || !row.emoji) continue;
            const group = groups.get(row.emoji) || [];
            group.push(row);
            groups.set(row.emoji, group);
        }
        const names = [];
        for (const [emoji, members] of groups) {
            const memberNames = members.map(row => row.member?.nickname || "Użytkowniczka").join(", ");
            const mine = members.some(row => row.owner_id === ownerId);
            const chip = button(emoji + " " + members.length, "girls-reaction-chip");
            chip.title = memberNames;
            chip.setAttribute("aria-pressed", String(mine));
            chip.setAttribute("aria-label", emoji + " – " + memberNames);
            chip.disabled = disabled;
            chip.addEventListener("click", () => onChoose(emoji));
            container.append(chip);
            names.push(emoji + " " + memberNames);
        }
        if (people) people.textContent = names.join(" · ");
    }

    window.GirlsReactions = { open, close, render };
    document.querySelectorAll("nav button").forEach(item => item.addEventListener("click", close));
    window.girlsDb?.auth.onAuthStateChange((_event, session) => { if (!session) close(); });
})();
