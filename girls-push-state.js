/* Local, origin-scoped push preference shared by the page and worker.
   No authentication tokens, chat contents or private server keys are stored. */
(() => {
    "use strict";
    const DB = "girls-exe-push-state-v1";
    const STORE = "device";
    const KEY = "current";

    function open() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB, 1);
            request.onupgradeneeded = () => {
                if (!request.result.objectStoreNames.contains(STORE)) {
                    request.result.createObjectStore(STORE);
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(new Error("Nie można odczytać ustawień urządzenia."));
            request.onblocked = () => reject(new Error("Ustawienia urządzenia są zablokowane."));
        });
    }

    async function operate(mode, fn) {
        const db = await open();
        try {
            return await new Promise((resolve, reject) => {
                const tx = db.transaction(STORE, mode);
                const request = fn(tx.objectStore(STORE));
                let value;
                request.onsuccess = () => { value = request.result; };
                tx.oncomplete = () => resolve(value);
                tx.onerror = tx.onabort = () => reject(new Error("Nie można zapisać ustawień urządzenia."));
            });
        } finally {
            db.close();
        }
    }

    self.GirlsPushState = {
        read: () => operate("readonly", store => store.get(KEY)),
        write: value => operate("readwrite", store => store.put(value, KEY))
    };
})();
