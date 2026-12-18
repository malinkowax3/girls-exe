(() => {

    const home = document.querySelector("#home");
    const bucket = window.girlsDb.storage.from("home-images");

    const paths = [
        "monika.jpg",
        "ola.jpg",
        "magda.jpg",
        ...Array.from(
            { length: 9 },
            (_, i) => `galeria${i + 1}.jpg`
        )
    ];

    const urls = new Map();

    let userId = null;
    let requestId = 0;

    function applyImages() {

        if (!userId) return;

        home.querySelectorAll("[data-home-image]").forEach(img => {

            const url = urls.get(img.dataset.homeImage);

            if (url && img.getAttribute("src") !== url) {
                img.src = url;
            }

        });

    }

    function clearImages() {

        home.querySelectorAll("[data-home-image]").forEach(img => {
            img.removeAttribute("src");
        });

        urls.forEach(url => URL.revokeObjectURL(url));

        urls.clear();

    }

    async function loadImages(request) {

        for (const path of paths) {

            if (request !== requestId) return;

            try {

                const { data, error } = await bucket.download(path);

                if (request !== requestId) return;
                if (error) throw error;

                const url = URL.createObjectURL(data);

                urls.set(path, url);

                applyImages();

            } catch (error) {

                console.warn(
                    "Nie udało się wczytać zdjęcia:",
                    path,
                    error
                );

            }

        }

    }

    const observer = new MutationObserver(applyImages);

    observer.observe(home, {
        childList: true,
        subtree: true
    });

    window.girlsDb.auth.onAuthStateChange((event, session) => {

        const nextUser = session?.user?.id || null;

        if (nextUser === userId) return;

        userId = nextUser;

        const request = ++requestId;

        clearImages();

        if (userId) {
            setTimeout(() => loadImages(request), 0);
        }

    });

})();