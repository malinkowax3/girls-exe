(() => {
    "use strict";
    const db = window.girlsDb;
    const localState = window.GirlsPushState;
    const menu = document.querySelector('nav button[data-page="Ustawienia powiadomień"]');
    const page = document.querySelector("#subpage .panel-content");
    if (!db || !localState || !menu || !page) return;

    const PUBLIC_KEY = "BEfO2l1wxUg-lHUKJ-IwJChOGTMV3ycn0P6A6JDurxLN2dXlncH_h56lpPBm39xbTvDVG4YBPM7GOMWn2dUGfEE";
    const scope = new URL("./", document.baseURI);
    const workerUrl = new URL("girls-push-sw.js", scope);
    const notice = page.querySelector(".notice");
    const root = document.createElement("section");
    root.id = "girls-push-settings";
    root.hidden = true;
    root.innerHTML = `
      <div class="gp-card">
        <h2>Powiadomienia o wiadomościach</h2>
        <p>Otrzymuj powiadomienia o nowych wiadomościach także po zamknięciu strony. Treść rozmów nie pojawia się na ekranie blokady.</p>
        <p class="gp-status" role="status" aria-live="polite">Sprawdzanie ustawień urządzenia…</p>
        <div class="gp-actions">
          <button type="button" class="gp-primary" id="gp-enable" disabled>Włącz powiadomienia push</button>
          <button type="button" id="gp-disable" disabled>Wyłącz powiadomienia push</button>
          <button type="button" id="gp-retry" hidden>Sprawdź ponownie</button>
        </div>
        <div class="gp-activity" id="gp-activity" hidden>
          <h2>Pozostałe aktywności</h2>
          <p>Powiadomienia o nowych postach, reakcjach, komentarzach, wydarzeniach i aktywnościach w pozostałych wspólnych zakładkach. Bez treści prywatnych wpisów i bez zmian wyglądu profilu.</p>
          <p class="gp-status" id="gp-activity-status" role="status" aria-live="polite"></p>
          <div class="gp-actions">
            <button type="button" class="gp-primary" id="gp-activity-enable">Włącz powiadomienia o aktywnościach</button>
            <button type="button" id="gp-activity-disable">Wyłącz dodatkowe powiadomienia</button>
          </div>
        </div>
        <p class="gp-hint">Ustawienie dotyczy tylko tej przeglądarki i tego urządzenia. Na iPhonie otwórz GIRLS.EXE ze skrótu dodanego do ekranu głównego.</p>
      </div>`;
    page.append(root);

    const style = document.createElement("style");
    style.textContent = `
      #girls-push-settings{color:var(--gst-text,#632344)}
      #girls-push-settings .gp-card{background:var(--gst-tint,#fff5fa);border:1px solid var(--gst-border,#d78ab6);padding:16px;border-radius:var(--gst-s-card-r,0px);box-shadow:var(--gst-s-card-shadow,none)}
      #girls-push-settings .gp-activity{border-top:1px solid var(--gst-border,#d78ab6);padding-top:16px;margin-top:18px}
      #girls-push-settings .gp-activity[hidden]{display:none!important}
      #girls-push-settings h2{color:var(--gst-accenttext,#aa266f);font-size:16px;margin:0 0 12px}
      #girls-push-settings p{line-height:1.55;margin:9px 0}
      #girls-push-settings .gp-status{font-weight:bold;overflow-wrap:anywhere;color:var(--gst-accenttext,#aa266f)}
      #girls-push-settings .gp-hint{font-size:12px;color:var(--gst-muted,#80556f);margin:14px 0 0}
      #girls-push-settings .gp-actions{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
      #girls-push-settings button{font:inherit;border:1px solid var(--gst-border,#d78ab6);color:var(--gst-accenttext,#aa266f);background:var(--gst-surface,#fff);padding:10px 14px;cursor:pointer;border-radius:var(--gst-s-control-r,0px);box-shadow:var(--gst-s-control-shadow,none)}
      #girls-push-settings button.gp-primary{color:var(--gst-onaccent,#fff);background:var(--gst-accent,#c52380);font-weight:bold}
      #girls-push-settings button:disabled{opacity:.55;cursor:default}
      @media(max-width:440px){#girls-push-settings .gp-actions button{width:100%}}
    `;
    document.head.append(style);
    const enable = root.querySelector("#gp-enable");
    const disable = root.querySelector("#gp-disable");
    const retry = root.querySelector("#gp-retry");
    const status = root.querySelector(".gp-status");
    const activityCard = root.querySelector("#gp-activity");
    const activityStatus = root.querySelector("#gp-activity-status");
    const activityEnable = root.querySelector("#gp-activity-enable");
    const activityDisable = root.querySelector("#gp-activity-disable");
    let activityKnown = false, activityServer = false, activityLocal = false, activityMessage = "";
    function paintActivity() {
        activityCard.hidden = !activityKnown || !owner;
        const effective = activityServer && activityLocal;
        activityStatus.textContent = activityMessage || (effective ? "Dodatkowe powiadomienia włączone. ♡" : "Dodatkowe powiadomienia wyłączone.");
        activityEnable.disabled = busy || !activityKnown || effective;
        activityDisable.disabled = busy || !activityKnown || !(activityServer || activityLocal);
    }
    function resetActivity() {
        activityKnown = activityServer = activityLocal = false;
        activityMessage = "";
        paintActivity();
    }

    let owner = null, known = false, epoch = 0, authSeen = false;
    let reg = null, registrationPromise = null, cachedSub = null;
    let busy = false, pendingRefresh = false, loggingOut = false;

    const supported = () => location.protocol === "https:" &&
        window.isSecureContext && "serviceWorker" in navigator &&
        "PushManager" in window && "Notification" in window && !!window.indexedDB;
    const current = (id, version) => owner === id && epoch === version && !loggingOut;
    const view = (message, canEnable = false, canDisable = false, canRetry = false) => {
        status.textContent = message;
        enable.disabled = !canEnable || busy;
        disable.disabled = !canDisable || busy;
        retry.hidden = !canRetry;
        retry.disabled = busy;
        paintActivity();
    };

    function unsupportedMessage() {
        if (location.protocol !== "https:") return "Push przetestujesz na opublikowanej stronie HTTPS, nie w lokalnym pliku.";
        return "Ta przeglądarka nie obsługuje push dla tej strony. Na Androidzie spróbuj Chrome; na iPhonie otwórz aplikację z ekranu głównego.";
    }

    function waitFor(promise, ms = 10000) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => reject(new Error("timeout")), ms);
            Promise.resolve(promise).then(
                value => { clearTimeout(timer); resolve(value); },
                error => { clearTimeout(timer); reject(error); }
            );
        });
    }

    async function prepareWorker() {
        if (!supported()) throw new Error("unsupported");
        if (reg?.active) return reg;
        if (!registrationPromise) {
            registrationPromise = (async () => {
                const old = await navigator.serviceWorker.getRegistration(scope.href);
                if (old) {
                    const workers = [old.active, old.waiting, old.installing].filter(Boolean);
                    if (old.scope !== scope.href || workers.some(w => w.scriptURL !== workerUrl.href)) {
                        throw new Error("other-worker");
                    }
                }
                const value = await navigator.serviceWorker.register(workerUrl.href, {
                    scope: scope.href, updateViaCache: "none"
                });
                const ready = value.active ? value : await waitFor(navigator.serviceWorker.ready, 15000);
                if (ready.scope !== scope.href || ready.active?.scriptURL !== workerUrl.href || !ready.pushManager) {
                    throw new Error("other-worker");
                }
                reg = ready;
                return ready;
            })().finally(() => { registrationPromise = null; });
        }
        return registrationPromise;
    }

    function keyBytes() {
        const decoded = atob(PUBLIC_KEY.replace(/-/g, "+").replace(/_/g, "/") + "=");
        return Uint8Array.from(decoded, char => char.charCodeAt(0));
    }

    function allowedEndpoint(value) {
        try {
            const url = new URL(value), host = url.hostname;
            return url.protocol === "https:" && !url.username && !url.password && !url.hash &&
                (!url.port || url.port === "443") &&
                (host === "fcm.googleapis.com" || host === "updates.push.services.mozilla.com" ||
                 host === "web.push.apple.com" || host.endsWith(".push.apple.com") ||
                 host.endsWith(".notify.windows.com"));
        } catch { return false; }
    }

    function subscriptionData(sub, id) {
        const data = sub.toJSON(), keys = data.keys || {};
        const p256dh = String(keys.p256dh || "").replace(/=+$/, "");
        const auth_secret = String(keys.auth || "").replace(/=+$/, "");
        if (!allowedEndpoint(sub.endpoint) || !/^[A-Za-z0-9_-]{87}$/.test(p256dh) ||
            !/^[A-Za-z0-9_-]{22}$/.test(auth_secret)) {
            throw new Error("unsupported-endpoint");
        }
        return { owner_id: id, endpoint: sub.endpoint, p256dh, auth_secret };
    }

    async function findRow(id, endpoint) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);
        try {
            const { data, error } = await db.from("girls_push_subscriptions")
                .select("id,p256dh,auth_secret,activity_enabled")
                .eq("owner_id", id).eq("endpoint", endpoint)
                .abortSignal(controller.signal).maybeSingle();
            if (error) throw new Error("database");
            return data;
        } finally { clearTimeout(timer); }
    }

    async function removeRow(id, endpoint) {
        if (!id || !endpoint) return;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 5000);
        try {
            const { error } = await db.from("girls_push_subscriptions")
                .delete().eq("owner_id", id).eq("endpoint", endpoint)
                .abortSignal(controller.signal);
            if (error) throw new Error("database");
        } finally { clearTimeout(timer); }
    }

    async function insertRow(record) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);
        try {
            const { error } = await db.from("girls_push_subscriptions")
                .insert(record).abortSignal(controller.signal);
            if (error) throw new Error("database");
        } finally { clearTimeout(timer); }
    }

    async function closeNotifications(registration, activityOnly = false) {
        try {
            const notifications = await registration.getNotifications();
            for (const notification of notifications) {
                if (notification.tag.startsWith("girls-exe-activity-") || (!activityOnly && notification.tag === "girls-exe-chat")) notification.close();
            }
        } catch {}
    }

    async function updateActivityRow(id, endpoint, enabled) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);
        try {
            const { data, error } = await db.from("girls_push_subscriptions")
                .update({ activity_enabled: enabled }).eq("owner_id", id).eq("endpoint", endpoint)
                .select("activity_enabled").abortSignal(controller.signal).maybeSingle();
            if (error || data?.activity_enabled !== enabled) throw new Error("database");
        } finally { clearTimeout(timer); }
    }

    async function workerSupportsActivity(registration) {
        const worker = registration.active;
        if (!worker || typeof MessageChannel === "undefined") return false;
        const channel = new MessageChannel();
        try {
            return await waitFor(new Promise(resolve => {
                channel.port1.onmessage = event => resolve(event.data?.activity === true);
                worker.postMessage({ type: "GIRLS_PUSH_CAPABILITIES" }, [channel.port2]);
            }), 1200);
        } catch { return false; }
        finally { channel.port1.close(); }
    }

    async function ensureActivityWorker(registration) {
        if (await workerSupportsActivity(registration)) return true;
        try { await waitFor(registration.update(), 6000); } catch {}
        for (let attempt = 0; attempt < 4; attempt++) {
            if (await workerSupportsActivity(registration)) return true;
            await new Promise(resolve => setTimeout(resolve, 350));
        }
        return false;
    }

    async function changeActivity(enabled) {
        if (busy || !owner || loggingOut || !reg || !cachedSub || !activityKnown) return;
        const id = owner, version = epoch, endpoint = cachedSub.endpoint;
        busy = true;
        activityMessage = enabled ? "Włączanie dodatkowych powiadomień…" : "Wyłączanie dodatkowych powiadomień…";
        paintActivity();
        try {
            const state = await localState.read();
            if (!current(id, version) || !state?.enabled || state.ownerId !== id || state.endpoint !== endpoint) throw new Error("session");
            if (enabled && !await ensureActivityWorker(reg)) throw new Error("old-worker");
            if (!current(id, version)) return;
            // The local gate also blocks delayed pushes after turning activity off.
            await localState.write({ ...state, activityEnabled: enabled });
            if (!current(id, version)) return;
            activityLocal = enabled;
            await updateActivityRow(id, endpoint, enabled);
            if (!current(id, version)) return;
            activityServer = enabled;
            if (!enabled) await closeNotifications(reg, true);
            activityMessage = "";
        } catch (error) {
            if (current(id, version)) {
                activityMessage = error?.message === "old-worker"
                    ? "Przeglądarka pobiera nową wersję. Odśwież stronę i spróbuj ponownie."
                    : "Nie udało się zapisać ustawienia. Spróbuj ponownie.";
                // Re-read the server and local preference on the next explicit refresh.
            }
        } finally {
            release();
            if (current(id, version) && !busy) paintActivity();
        }
    }

    activityEnable.addEventListener("click", () => void changeActivity(true));
    activityDisable.addEventListener("click", () => void changeActivity(false));

    async function disableDevice(id, previousState, registration, sub) {
        // Set the persistent local gate before touching the network.
        let localDisabled = false;
        try {
            await waitFor(localState.write({ enabled: false }), 3000);
            localDisabled = true;
        } catch {}
        const endpoints = new Set();
        if (sub?.endpoint && id) endpoints.add(sub.endpoint);
        if (previousState?.ownerId === id && previousState?.endpoint) endpoints.add(previousState.endpoint);

        const jobs = [...endpoints].map(endpoint => removeRow(id, endpoint));
        if (registration) jobs.push(closeNotifications(registration));
        let unsubscribed = !sub;
        if (sub) jobs.push((async () => {
            const result = await waitFor(sub.unsubscribe(), 5000);
            if (!result && registration && await registration.pushManager.getSubscription()) {
                throw new Error("unsubscribe");
            }
            unsubscribed = true;
        })());
        const results = await Promise.allSettled(jobs);
        cachedSub = null;
        return { localDisabled, unsubscribed, complete: results.every(r => r.status === "fulfilled") };
    }

    function release() {
        busy = false;
        if (pendingRefresh && !loggingOut) {
            pendingRefresh = false;
            requestRefresh();
        }
    }

    function requestRefresh() {
        if (!known || loggingOut) return;
        if (busy) { pendingRefresh = true; return; }
        void reconcile();
    }

    async function reconcile() {
        if (busy || !known || loggingOut) return;
        if (!supported()) { view(unsupportedMessage()); return; }
        busy = true;
        const id = owner, version = epoch;
        resetActivity();
        let final = ["Sprawdzanie ustawień urządzenia…", false, false, false];
        view(...final);
        try {
            const registration = await prepareWorker();
            let state = await localState.read();
            let sub = await registration.pushManager.getSubscription();
            if (!current(id, version)) return;
            cachedSub = sub;

            if (!id || !state?.enabled || state.ownerId !== id ||
                    !sub || state.endpoint !== sub.endpoint || Notification.permission !== "granted") {
                if (sub || state?.enabled) {
                    const result = await disableDevice(id, state, registration, sub);
                    if (!result.unsubscribed) {
                        final = ["Nie udało się odłączyć poprzedniej subskrypcji. Sprawdź ponownie lub wyłącz zgodę w ustawieniach przeglądarki.", false, true, true];
                        return;
                    }
                }
                if (!current(id, version)) return;
                cachedSub = null;
                if (!id) final = ["Zaloguj się, aby włączyć powiadomienia.", false, false, false];
                else if (Notification.permission === "denied") final = ["Powiadomienia są zablokowane w ustawieniach przeglądarki lub telefonu. Zmień zgodę i sprawdź ponownie.", false, false, true];
                else final = ["Powiadomienia wyłączone na tym urządzeniu.", true, false, false];
                return;
            }

            const row = await findRow(id, sub.endpoint);
            if (!current(id, version)) return;
            if (row) {
                activityKnown = true;
                activityServer = row.activity_enabled === true;
                activityLocal = state.activityEnabled === true;
                final = ["Powiadomienia o wiadomościach włączone na tym urządzeniu.", false, true, false];
            } else {
                const result = await disableDevice(id, state, registration, sub);
                final = result.unsubscribed
                    ? ["Subskrypcja jest nieaktualna. Włącz powiadomienia ponownie.", true, false, false]
                    : ["Nie udało się odłączyć starej subskrypcji. Sprawdź ponownie.", false, true, true];
            }
        } catch (error) {
            if (error?.message === "other-worker") final = ["Strona ma już inny service worker. Nie został zastąpiony.", false, false, true];
            else final = ["Nie udało się sprawdzić powiadomień. Spróbuj ponownie.", false, !!cachedSub, true];
        } finally {
            release();
            if (current(id, version) && !busy) view(...final);
        }
    }

    enable.addEventListener("click", () => {
        if (busy || !owner || !reg?.active || loggingOut || cachedSub) return;
        if (Notification.permission === "denied") {
            view("Powiadomienia są zablokowane. Zmień zgodę w ustawieniach przeglądarki.", false, false, true);
            return;
        }
        const id = owner, version = epoch;
        busy = true;
        view("Włączanie powiadomień…");
        // Initiate subscription immediately from the real click, before any await.
        let promise;
        try {
            promise = reg.pushManager.subscribe({
                userVisibleOnly: true, applicationServerKey: keyBytes()
            });
        } catch (error) {
            promise = Promise.reject(error);
        }
        void finishEnable(promise, id, version);
    });

    async function finishEnable(promise, id, version) {
        let sub = null;
        let final = ["Nie udało się włączyć powiadomień. Spróbuj ponownie.", true, false, true];
        try {
            sub = await promise;
            if (!current(id, version)) throw new Error("session-changed");
            const record = subscriptionData(sub, id);
            const row = await findRow(id, sub.endpoint);
            if (!current(id, version)) throw new Error("session-changed");
            if (row && (row.p256dh !== record.p256dh || row.auth_secret !== record.auth_secret)) {
                await removeRow(id, sub.endpoint);
                if (!current(id, version)) throw new Error("session-changed");
                await insertRow(record);
            } else if (!row) {
                await insertRow(record);
            }
            if (!current(id, version)) throw new Error("session-changed");
            await localState.write({ enabled: true, ownerId: id, endpoint: sub.endpoint, activityEnabled: false });
            if (!current(id, version)) throw new Error("session-changed");
            cachedSub = sub;
            activityKnown = true;
            activityServer = row?.activity_enabled === true;
            activityLocal = false;
            activityMessage = "";
            final = ["Powiadomienia włączone na tym urządzeniu. ♡", false, true, false];
        } catch (error) {
            if (sub) await disableDevice(id, { ownerId: id, endpoint: sub.endpoint }, reg, sub);
            if (Notification.permission === "denied") {
                final = ["Nie udzielono zgody. Możesz ją zmienić w ustawieniach przeglądarki lub telefonu.", false, false, true];
            } else if (error?.message === "unsupported-endpoint") {
                final = ["Dostawca push tej przeglądarki nie jest jeszcze obsługiwany. Spróbuj w Chrome lub Safari.", false, false, true];
            } else if (error?.name === "NotAllowedError") {
                final = ["Zgoda nie została udzielona. Jeśli chcesz, spróbuj ponownie.", true, false, true];
            } else if (error?.message === "database") {
                final = ["Nie udało się zapisać subskrypcji w Supabase. Spróbuj ponownie.", true, false, true];
            }
        } finally {
            release();
            if (current(id, version) && !busy) view(...final);
        }
    }

    disable.addEventListener("click", async () => {
        if (busy || !owner || !reg || loggingOut) return;
        const id = owner, version = epoch;
        busy = true;
        resetActivity();
        view("Wyłączanie powiadomień…");
        let final = ["Nie udało się wyłączyć powiadomień. Spróbuj ponownie.", false, true, true];
        try {
            const state = await localState.read();
            const sub = await reg.pushManager.getSubscription();
            const result = await disableDevice(id, state, reg, sub);
            if (result.unsubscribed) {
                final = ["Powiadomienia wyłączone na tym urządzeniu.", Notification.permission !== "denied", false, true];
            } else if (result.localDisabled) {
                final = ["Powiadomienia zostały zablokowane lokalnie, ale nie udało się odłączyć subskrypcji. Spróbuj ponownie.", false, true, true];
            }
        } catch {}
        finally {
            release();
            if (current(id, version) && !busy) view(...final);
        }
    });

    retry.addEventListener("click", requestRefresh);
    document.querySelectorAll("nav button").forEach(button => {
        button.addEventListener("click", () => {
            root.hidden = button !== menu;
            if (button === menu) {
                if (notice) notice.hidden = true;
                requestRefresh();
            }
        });
    });

    // Explicit logout hook runs while the old session can still delete its own row.
    window.GirlsPush = {
        async beforeLogout() {
            loggingOut = true;
            epoch++;
            resetActivity();
            pendingRefresh = false;
            if (!supported()) return;
            const id = owner;
            let state, sub;
            try { state = await waitFor(localState.read(), 2000); } catch {}
            try {
                const registration = reg || await waitFor(navigator.serviceWorker.getRegistration(scope.href), 2000);
                if (registration?.scope === scope.href && registration.active?.scriptURL === workerUrl.href) {
                    try { sub = await waitFor(registration.pushManager.getSubscription(), 2000); } catch {}
                    await disableDevice(id, state, registration, sub);
                } else {
                    try { await waitFor(localState.write({ enabled: false }), 2000); } catch {}
                }
            } catch {
                try { await waitFor(localState.write({ enabled: false }), 2000); } catch {}
            }
        },
        afterLogout() {
            loggingOut = false;
            requestRefresh();
        }
    };

    function receiveSession(session) {
        const next = session?.user?.id || null;
        if (!known || next !== owner) {
            owner = next;
            resetActivity();
            known = true;
            epoch++;
            if (!owner) root.hidden = true;
            setTimeout(requestRefresh, 0);
        }
    }
    db.auth.onAuthStateChange((_event, session) => {
        authSeen = true;
        receiveSession(session);
    });
    db.auth.getSession().then(({ data }) => {
        if (!authSeen) receiveSession(data?.session);
    }).catch(() => {
        if (!authSeen) receiveSession(null);
    });

    window.addEventListener("focus", requestRefresh);
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") requestRefresh();
    });
})();
