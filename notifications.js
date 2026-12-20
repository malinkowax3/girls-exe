(() => {
    const db = window.girlsDb;
    if (!db) return;

    // Nazwy odpowiadają data-page w menu GIRLS.EXE.
    const pages = new Set([
        "Profile", "Tablica", "Hateclub", "Wiadomości", "Wishlist",
        "Kalendarz", "Spotkania", "Sidequesty", "Arcade", "Watchlist",
        "Codzienne zdjęcie", "Galeria", "Cytaty", "Wrapped", "Bingo roku", "Koło fortuny"
    ]);

    const style = document.createElement("style");
    style.textContent = `
        nav button[data-girls-unread] {
            position: relative;
            padding-right: 48px !important;
        }

        nav button[data-girls-unread]::after {
            content: attr(data-girls-unread);
            position: absolute;
            right: 12px;
            top: 50%;
            transform: translateY(-50%);
            min-width: 20px;
            height: 20px;
            padding: 0 4px;
            box-sizing: border-box;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 999px;
            background: #f4313f;
            color: white;
            font: bold 11px/1 Verdana, Arial, sans-serif;
            text-align: center;
            white-space: nowrap;
            pointer-events: none;
        }
    `;
    document.head.appendChild(style);

    const originals = new WeakMap();
    let userId = null;
    let generation = 0;
    let refreshVersion = 0;
    let authVersion = 0;
    let timer = null;
    let counts = new Map();
    let clearing = new Set();
    let authEventSeen = false;
    let lastPoll = 0;

    // Łączny licznik na karcie, ikonie karty i obsługiwanej ikonie aplikacji.
    const originalTitle = document.title || "GIRLS.EXE";
    const iconLink = document.querySelector('link[rel="icon"]');
    const originalIcon = iconLink?.getAttribute("href") || "";
    let currentTotal = -1;
    let baseIcon = null;
    let badgeQueue = Promise.resolve();
    if (iconLink && originalIcon) {
        const image = new Image();
        image.onload = () => {
            baseIcon = image;
            if (currentTotal > 0) paintFavicon(currentTotal);
        };
        image.src = iconLink.href;
    }

    function paintFavicon(total) {
        if (!iconLink || !originalIcon) return;
        if (!total) {
            iconLink.setAttribute("href", originalIcon);
            return;
        }
        try {
            const canvas = document.createElement("canvas");
            canvas.width = canvas.height = 96;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            if (baseIcon) ctx.drawImage(baseIcon, 0, 0, 96, 96);
            else {
                // Zapasowa ikona, gdy przeglądarka nie pozwala wczytać faviconu.
                ctx.beginPath(); ctx.arc(48, 48, 42, 0, 2 * Math.PI);
                ctx.fillStyle = "#b8e3ed"; ctx.fill();
                ctx.globalCompositeOperation = "destination-out";
                ctx.beginPath(); ctx.arc(48, 48, 12, 0, 2 * Math.PI); ctx.fill();
                ctx.globalCompositeOperation = "source-over";
            }
            ctx.beginPath(); ctx.arc(74, 22, 21, 0, 2 * Math.PI);
            ctx.fillStyle = "#f4313f"; ctx.fill();
            ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.5; ctx.stroke();
            ctx.font = "bold " + (total > 9 ? "23" : "29") + "px Arial, sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillStyle = "#ffffff"; ctx.fillText(total > 9 ? "9+" : String(total), 74, 23);
            iconLink.setAttribute("href", canvas.toDataURL("image/png"));
        } catch {
            // Lokalny file:// może blokować zapis canvasu z obrazem.
            // Licznik w tytule działa niezależnie od faviconu.
        }
    }

    function paintSurfaces() {
        let total = 0;
        if (userId) for (const [page, count] of counts) {
            if (!clearing.has(page)) total += count;
        }
        if (total === currentTotal) return;
        currentTotal = total;
        document.title = total ? "(" + total + ") " + originalTitle : originalTitle;
        paintFavicon(total);

        // Tylko tam, gdzie system obsługuje Badging API. Nie prosimy o zgodę na push.
        if (typeof navigator.setAppBadge === "function" || typeof navigator.clearAppBadge === "function") {
            badgeQueue = badgeQueue.then(async () => {
                if (total !== currentTotal) return;
                try {
                    if (total && typeof navigator.setAppBadge === "function") {
                        await navigator.setAppBadge(total);
                    } else if (!total && typeof navigator.clearAppBadge === "function") {
                        await navigator.clearAppBadge();
                    } else if (!total && typeof navigator.setAppBadge === "function") {
                        await navigator.setAppBadge(0);
                    }
                } catch {
                    // Nieobsługiwane urządzenie lub brak zgody: menu i tytuł nadal działają.
                }
            });
        }
    }

    function paint() {
        document.querySelectorAll("nav button[data-page]").forEach(button => {
            const page = button.dataset.page;
            if (!pages.has(page)) return;
            if (!originals.has(button)) {
                originals.set(button, {
                    aria: button.getAttribute("aria-label"),
                    text: button.textContent.trim()
                });
            }
            const original = originals.get(button);
            const count = clearing.has(page) ? 0 : (counts.get(page) || 0);

            if (userId && count > 0) {
                // Pseudoelement nie zmienia textContent przycisku nawigacji.
                button.dataset.girlsUnread = count > 999 ? "999+" : String(count);
                button.setAttribute(
                    "aria-label",
                    (original.aria || original.text) + ", nowe powiadomienia: " + count
                );
            } else {
                delete button.dataset.girlsUnread;
                if (original.aria === null) button.removeAttribute("aria-label");
                else button.setAttribute("aria-label", original.aria);
            }
        });
        paintSurfaces();
    }

    async function refreshCounts() {
        if (!userId) return;
        lastPoll = Date.now();
        const owner = userId;
        const session = generation;
        const version = ++refreshVersion;

        try {
            const { data, error } = await db.rpc("menu_notification_counts");
            if (session !== generation || owner !== userId || version !== refreshVersion) return;
            if (error) throw error;

            const next = new Map();
            for (const row of data || []) {
                const unread = Number(row.unread);
                if (pages.has(row.page) && Number.isSafeInteger(unread) && unread > 0) {
                    next.set(row.page, unread);
                }
            }
            counts = next;
            paint();
        } catch (error) {
            if (session === generation && version === refreshVersion) {
                console.warn("GIRLS.EXE — nie udało się pobrać powiadomień:", error);
            }
        }
    }

    async function clearPage(page) {
        if (!userId || !pages.has(page) || clearing.has(page)) return;
        const owner = userId;
        const session = generation;
        const previous = counts.get(page) || 0;
        clearing.add(page);
        ++refreshVersion;
        paint();

        try {
            // Wyłącznie aktualna zakładka i aktualnie zalogowana osoba.
            const { error } = await db.from("menu_notifications")
                .delete().eq("recipient_id", owner).eq("page", page);
            if (error) throw error;
            if (session !== generation || owner !== userId) return;
            counts.delete(page);
        } catch (error) {
            if (session !== generation || owner !== userId) return;
            if (previous > 0) counts.set(page, previous);
            console.warn("GIRLS.EXE — nie udało się wyzerować licznika:", error);
        } finally {
            if (session === generation && owner === userId) {
                clearing.delete(page);
                paint();
                // Nowe zdarzenia powstałe po wyzerowaniu pozostaną nieprzeczytane.
                refreshCounts();
            }
        }
    }

    function stopSession() {
        generation++;
        refreshVersion++;
        userId = null;
        if (timer !== null) clearInterval(timer);
        timer = null;
        counts = new Map();
        clearing = new Set();
        paint();
    }

    function startSession(id) {
        if (id === userId) return;
        stopSession();
        if (!id) return;
        userId = id;
        refreshCounts();
        timer = setInterval(() => {
            // Karta w tle także odświeża tytuł, o ile przeglądarka jej nie uśpiła.
            if (document.visibilityState === "visible" || Date.now() - lastPoll >= 30000) refreshCounts();
        }, 10000);
    }

    // Kliknięcie zakładki zeruje tylko jej licznik, bez względu na stan ostatniego odświeżenia.
    document.addEventListener("click", event => {
        const button = event.target?.closest?.("nav button[data-page]");
        if (button && pages.has(button.dataset.page)) clearPage(button.dataset.page);
    }, true);

    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && userId) refreshCounts();
    });
    window.addEventListener("focus", () => {
        if (userId) refreshCounts();
    });

    // Nie wykonujemy wywołań Supabase bezpośrednio w callbacku zdarzenia auth.
    db.auth.onAuthStateChange((event, session) => {
        authEventSeen = true;
        const version = ++authVersion;
        const id = session?.user?.id || null;
        if (!id) {
            stopSession();
            return;
        }
        setTimeout(() => {
            if (version === authVersion) startSession(id);
        }, 0);
    });

    // Obsługa również sytuacji, w której skrypt został załadowany po zalogowaniu.
    db.auth.getSession().then(({ data, error }) => {
        if (!error && !authEventSeen) startSession(data?.session?.user?.id || null);
    }).catch(error => console.warn("GIRLS.EXE — sesja powiadomień:", error));
})();
