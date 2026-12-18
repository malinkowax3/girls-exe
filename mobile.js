(() => {

    const nav = document.querySelector(".layout > nav");

    if (!nav) return;

    const toggle = document.createElement("button");

    toggle.type = "button";
    toggle.id = "mobile-menu-toggle";
    toggle.textContent = "☰ Menu";
    toggle.setAttribute("aria-expanded", "false");

    nav.before(toggle);

    if (!nav.id) nav.id = "mobile-navigation";

    toggle.setAttribute("aria-controls", nav.id);

    const style = document.createElement("style");

    style.textContent = `
        #mobile-menu-toggle {
            display: none;
        }

        @media (max-width: 650px) {

            .layout {
                grid-template-columns: minmax(0, 1fr);
            }

            .layout > main {
                min-width: 0;
            }

            #mobile-menu-toggle {
                display: block;
                width: 100%;
                padding: 13px;
                background: linear-gradient(#ef8cc3, #c52380);
                color: white;
                border: 1px solid #d78ab6;
                font: inherit;
                font-weight: bold;
                cursor: pointer;
            }

            .layout > nav:not(.mobile-menu-open) {
                display: none;
            }

        }
    `;

    document.head.appendChild(style);

    function setOpen(open) {

        nav.classList.toggle("mobile-menu-open", open);

        toggle.textContent = open
            ? "✕ Zamknij menu"
            : "☰ Menu";

        toggle.setAttribute("aria-expanded", String(open));

    }

    toggle.onclick = () => {

        setOpen(!nav.classList.contains("mobile-menu-open"));

    };

    nav.addEventListener("click", event => {

        if (
            event.target.closest("button[data-page]") &&
            window.matchMedia("(max-width: 650px)").matches
        ) {

            setOpen(false);

            window.scrollTo(0, 0);

        }

    });

})();