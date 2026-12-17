
/* ==========================================
   RAPID SHARED NAVBAR LOADER
   Used by all internal pages
========================================== */

(function () {
    "use strict";

    const currentScript = document.currentScript;

    const scriptURL = currentScript && currentScript.src
        ? currentScript.src
        : new URL("./js/navbar.js", document.baseURI).href;

    /* Resolve website root from /js/navbar.js */
    const websiteRoot = new URL("../", scriptURL);

    const sharedNavbarURL = new URL(
        "navbar.js?v=20261215-site-search",
        websiteRoot
    ).href;


    function initializeSharedNavbar() {
        if (typeof window.initRAPIDNewNavbar === "function") {
            window.initRAPIDNewNavbar();
            return;
        }

        const existingScript = document.querySelector(
            "script[data-rapid-shared-navbar]"
        );

        if (existingScript) {
            existingScript.addEventListener("load", function () {
                window.initRAPIDNewNavbar?.();
            }, { once: true });

            return;
        }

        const script = document.createElement("script");

        script.src = sharedNavbarURL;
        script.dataset.rapidSharedNavbar = "true";

        script.onload = function () {
            script.dataset.loaded = "true";

            window.initRAPIDNewNavbar?.();
        };

        script.onerror = function () {
            console.error(
                "RAPID: Could not load the shared navbar script."
            );
        };

        document.head.appendChild(script);
    }


    /* Public initializer for internal pages */
    window.initNavbar = initializeSharedNavbar;


    /* Initialize automatically */
    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeSharedNavbar,
            { once: true }
        );
    } else {
        initializeSharedNavbar();
    }

})();
