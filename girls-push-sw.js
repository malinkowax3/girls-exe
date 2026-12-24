/* Push-only worker: deliberately no fetch handler, caching or offline login. */
"use strict";
importScripts("./girls-push-state.js");

const CHAT_TAG = "girls-exe-chat";
const ACTIVITIES = new Map([
    ["daily_photo_reminder", "Pamiętaj o dzisiejszym zdjęciu ♡"],
    ["meeting_reminder", "Jutro macie wydarzenie w kalendarzu ♡"],
    ["arcade_games", "Nowa gra w Arcade ♡"],
    ["calendar_events", "Nowe wydarzenie w kalendarzu ♡"],
    ["calendar_meeting_days", "Nowa data spotkania ♡"],
    ["daily_photos", "Nowe codzienne zdjęcie ♡"],
    ["gallery_albums", "Nowy album w galerii ♡"],
    ["gallery_photos", "Nowe zdjęcie w galerii ♡"],
    ["guestbook", "Nowy wpis w Twojej księdze gości ♡"],
    ["guestbook_replies", "Odpowiedź na Twój wpis w księdze gości ♡"],
    ["guestbook_reactions", "Reakcja na Twój wpis w księdze gości ♡"],
    ["hateclub_comments", "Nowy komentarz do Twojego wpisu w Hateclub ♡"],
    ["hateclub_posts", "Nowy wpis w Hateclub ♡"],
    ["hateclub_reactions", "Reakcja na Twój wpis w Hateclub ♡"],
    ["meeting_ideas", "Nowy pomysł na spotkanie ♡"],
    ["post_comments", "Nowy komentarz do Twojego posta ♡"],
    ["post_likes", "Nowa reakcja na Twój post ♡"],
    ["posts", "Nowy post na tablicy ♡"],
    ["quotes", "Nowy cytat ♡"],
    ["sidequests", "Nowa aktywność w sidequestach ♡"],
    ["watchlist_items", "Nowa pozycja na watchliście ♡"],
    ["wishlist_items", "Nowa pozycja na wishliście ♡"],
    ["wrapped_years", "Nowy Wrapped ♡"],
    ["chat_reactions", "Reakcja na Twoją wiadomość ♡"],
    ["chat_pins", "Przypięto wiadomość na czacie ♡"],
    ["post_pins", "Przypięto post na tablicy ♡"],
    ["decision_wheels", "Nowe lub zmienione koło fortuny ♡"],
    ["bingo_board", "Nowa aktywność w Bingo ♡"],
]);
self.addEventListener("message", event => {
    if (event.data?.type === "GIRLS_PUSH_CAPABILITIES" && event.ports?.[0]) {
        event.ports[0].postMessage({ activity: true });
    }
});

self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

self.addEventListener("push", event => {
    event.waitUntil((async () => {
        // Fail closed on logout, cleared local data or a replaced subscription.
        let state, sub;
        try {
            state = await self.GirlsPushState.read();
            sub = await self.registration.pushManager.getSubscription();
        } catch { return; }
        if (!state?.enabled || !sub || sub.endpoint !== state.endpoint) return;

        let payload;
        try { payload = event.data?.json(); } catch { return; }
        let body, tag;
        if (payload?.type === "chat") {
            body = payload.mentioned === true ? "Ktoś oznaczył Cię na czacie ♡" : "Masz nowe wiadomości ♡";
            tag = CHAT_TAG;
        } else if (payload?.type === "activity" && state.activityEnabled === true && ACTIVITIES.has(payload.source)) {
            body = ACTIVITIES.get(payload.source);
            tag = "girls-exe-activity-" + payload.source;
        } else return;
        // Never use private message text or network-provided URLs in notifications.
        await self.registration.showNotification("GIRLS.EXE", {
            body,
            icon: new URL("icon-192.png", self.registration.scope).href,
            tag,
            renotify: true
        });
        // When the app is closed, request a badge indicator if supported.
        // An open page already manages the exact unread count.
        try {
            const scope = new URL(self.registration.scope);
            const windows = await self.clients.matchAll({
                type: "window", includeUncontrolled: true
            });
            const appOpen = windows.some(client => {
                const url = new URL(client.url);
                return url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
            });
            if (!appOpen && typeof self.navigator?.setAppBadge === "function") {
                await self.navigator.setAppBadge();
            }
        } catch {}
    })());
});

self.addEventListener("notificationclick", event => {
    event.notification.close();
    event.waitUntil((async () => {
        const scope = new URL(self.registration.scope);
        const windows = await self.clients.matchAll({
            type: "window", includeUncontrolled: true
        });
        for (const client of windows) {
            let url;
            try { url = new URL(client.url); } catch { continue; }
            if (url.origin === scope.origin && url.pathname.startsWith(scope.pathname)) {
                if ("focus" in client) {
                    try { await client.focus(); return; } catch {}
                }
            }
        }
        await self.clients.openWindow(scope.href);
    })());
});

self.addEventListener("pushsubscriptionchange", event => {
    // A replacement subscription needs explicit re-enabling in the signed-in app.
    event.waitUntil((async () => {
        try {
            await self.GirlsPushState.write({ enabled: false });
            if (event.newSubscription) await event.newSubscription.unsubscribe();
        } catch {}
    })());
});
