/* Push-only worker: deliberately no fetch handler, caching or offline login. */
"use strict";
importScripts("./girls-push-state.js");

const CHAT_TAG = "girls-exe-chat";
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
        if (payload?.type !== "chat") return;
        // Never use private message text or network-provided URLs in notifications.
        await self.registration.showNotification("GIRLS.EXE", {
            body: "Masz nowe wiadomości ♡",
            icon: new URL("icon-192.png", self.registration.scope).href,
            tag: CHAT_TAG,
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
