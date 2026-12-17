
/* ==========================================
   RAPID SHARED NAVBAR
   Existing Design + Sticky Glass Effect
   Desktop + Mobile + Search + Newsletter
========================================== */

(function () {
    "use strict";

    const currentScript = document.currentScript;

    const scriptURL = currentScript && currentScript.src
        ? currentScript.src
        : new URL("./navbar.js", document.baseURI).href;

    const rootURL = new URL("./", scriptURL);
    const navbarURL = new URL("navbar.html", rootURL);

    const NEWSLETTER_URL = new URL(
        "rapid-monthly-newsletter/index.html",
        rootURL
    ).href;

    const BREAKPOINT = 1260;
    let loading = false;

    /* ==========================================
       1. STICKY + GLASS STYLES
       Existing navbar appearance is preserved.
    ========================================== */

    function ensureStickyStyles() {
        let style = document.getElementById(
            "rapid-shared-sticky-styles"
        );

        if (!style) {
            style = document.createElement("style");
            style.id = "rapid-shared-sticky-styles";
            document.head.appendChild(style);
        }

        style.textContent = `
            #site-header.rapid-sticky {
                position: fixed !important;
                top: 0 !important;
                left: 0 !important;
                right: 0 !important;
                width: 100% !important;
                max-width: 100% !important;
                z-index: 2147483000 !important;

                background: rgba(255,255,255,.98) !important;

                box-shadow:
                    0 2px 12px rgba(8,41,91,.045) !important;

                transition:
                    background-color .32s ease,
                    backdrop-filter .32s ease,
                    -webkit-backdrop-filter .32s ease,
                    box-shadow .32s ease,
                    border-color .32s ease;
            }

            #site-header.rapid-sticky.rapid-scrolled {
                background: rgba(255,255,255,.74) !important;
                background-color: rgba(255,255,255,.74) !important;

                -webkit-backdrop-filter:
                    blur(20px) saturate(165%) !important;

                backdrop-filter:
                    blur(20px) saturate(165%) !important;

                box-shadow:
                    0 7px 26px rgba(8,41,91,.12) !important;

                border-bottom:
                    1px solid rgba(255,255,255,.58) !important;
            }

            #site-header.rapid-sticky.rapid-scrolled
            .rapid-nav-inner {
                background: transparent !important;
            }

            .rapid-navbar-spacer {
                display: block !important;
                width: 100% !important;
                margin: 0 !important;
                padding: 0 !important;
                pointer-events: none;
            }

            @supports not (
                (backdrop-filter: blur(1px)) or
                (-webkit-backdrop-filter: blur(1px))
            ) {
                #site-header.rapid-sticky.rapid-scrolled {
                    background: rgba(255,255,255,.93) !important;
                }
            }
        `;
    }


    /* ==========================================
       2. NORMALIZE LINKS
    ========================================== */

    function normalizeLinks(header) {
        header.querySelectorAll("a[href]").forEach(link => {
            const href = link.getAttribute("href");

            if (href && href.startsWith("./")) {
                link.href = new URL(href, rootURL).href;
            }
        });

        header.querySelectorAll("img[src]").forEach(img => {
            const src = img.getAttribute("src");

            if (src && src.startsWith("./")) {
                img.src = new URL(src, rootURL).href;
            }
        });
    }


    /* ==========================================
       3. NEWS & EVENTS — NEWSLETTER
       Use the original dropdown panel.
       No separate floating popup.
    ========================================== */

    function setupNewsletter(header, desktop) {
        let news = desktop.querySelector(
            ".rapid-dropdown-news"
        );

        if (!news) {
            news = document.createElement("div");

            news.className =
                "rapid-dropdown rapid-dropdown-news";

            news.setAttribute("data-dropdown", "");

            news.innerHTML = `
                <button
                    data-dropdown-button
                    type="button"
                    class="rapid-nav-button"
                    aria-expanded="false"
                    aria-controls="rapid-dispatch-popup"
                >
                    News &amp; Events

                    <svg class="rapid-chevron"
                        viewBox="0 0 12 8"
                        aria-hidden="true">
                        <path d="M2 2.2L6 5.8L10 2.2"/>
                    </svg>
                </button>

                <div
                    id="rapid-dispatch-popup"
                    data-dropdown-panel
                    class="rapid-dropdown-panel"
                >
                    <a href="${NEWSLETTER_URL}">Newsletter</a>
                </div>
            `;

            desktop.appendChild(news);
        }

        let panel = news.querySelector(
            "[data-dropdown-panel]"
        );

        if (!panel) {
            panel = document.createElement("div");

            panel.id = "rapid-dispatch-popup";
            panel.className = "rapid-dropdown-panel";

            panel.setAttribute("data-dropdown-panel", "");

            news.appendChild(panel);
        }

        panel.id = panel.id || "rapid-dispatch-popup";

        let newsletterLink = panel.querySelector("a");

        if (!newsletterLink) {
            newsletterLink = document.createElement("a");
            panel.appendChild(newsletterLink);
        }

        newsletterLink.href = NEWSLETTER_URL;
        newsletterLink.textContent = "Newsletter";
        newsletterLink.setAttribute(
            "aria-label",
            "RAPID DISPATCH Newsletter"
        );

        const button = news.querySelector(
            "[data-dropdown-button]"
        );

        if (button) {
            button.setAttribute(
                "aria-controls",
                panel.id
            );
        }

        /* Mobile Newsletter submenu */

        const mobileMenu = header.querySelector("#mobile-menu");

        if (mobileMenu) {
            const mobileButtons = Array.from(
                mobileMenu.querySelectorAll("[data-mobile-button]")
            );

            const mobileNewsButton = mobileButtons.find(button => {
                const label = button.textContent
                    .replace(/\s+/g, " ")
                    .trim();

                return /^News\s*(?:&|and)\s*Events/i.test(label);
            });

            if (mobileNewsButton) {
                let mobilePanel =
                    mobileNewsButton.nextElementSibling;

                if (!mobilePanel ||
                    !mobilePanel.hasAttribute("data-mobile-panel")) {

                    mobilePanel = document.createElement("div");

                    mobilePanel.className = "rapid-mobile-panel";
                    mobilePanel.setAttribute(
                        "data-mobile-panel",
                        ""
                    );

                    mobileNewsButton.after(mobilePanel);
                }

                let mobileLink = mobilePanel.querySelector("a");

                if (!mobileLink) {
                    mobileLink = document.createElement("a");
                    mobilePanel.appendChild(mobileLink);
                }

                mobileLink.href = NEWSLETTER_URL;
                mobileLink.textContent = "Newsletter";
                mobileLink.setAttribute(
                    "aria-label",
                    "RAPID DISPATCH Newsletter"
                );
            }
        }

        return news;
    }


    /* ==========================================
       4. INITIALIZE NAVBAR
    ========================================== */

    function initNavbar() {
        const header = document.getElementById("site-header");

        if (!header ||
            header.dataset.rapidNavbarInitialized === "true") {
            return;
        }

        const desktop = header.querySelector(
            "#desktop-menu, .rapid-desktop-menu"
        );

        if (!desktop) {
            console.error("RAPID: Desktop navigation not found.");
            return;
        }

        ensureStickyStyles();

        /* Remove remnants of the old floating dropdown. */
        document.getElementById("rapid-dispatch-portal")?.remove();
        document.getElementById("rapid-dispatch-fix-style")?.remove();

        normalizeLinks(header);

        const news = setupNewsletter(header, desktop);

        normalizeLinks(header);

        const mobileMenu = header.querySelector("#mobile-menu");
        const mobileToggle = header.querySelector("#mobile-toggle");

        const searchToggle = header.querySelector("#search-toggle");
        const searchPanel = header.querySelector("#search-panel");
        const searchInput = header.querySelector("#search-input");
        const searchResults = header.querySelector("#search-results");


        /* ==========================================
           5. DESKTOP DROPDOWNS
        ========================================== */

        const dropdowns = Array.from(
            desktop.querySelectorAll("[data-dropdown]")
        );

        function setDropdown(dropdown, open) {
            dropdown.classList.toggle("is-open", open);

            const button = dropdown.querySelector(
                "[data-dropdown-button]"
            );

            if (button) {
                button.setAttribute(
                    "aria-expanded",
                    String(open)
                );
            }
        }

        function closeDropdowns(except = null) {
            dropdowns.forEach(dropdown => {
                if (dropdown !== except) {
                    setDropdown(dropdown, false);
                }
            });
        }

        dropdowns.forEach(dropdown => {
            const button = dropdown.querySelector(
                "[data-dropdown-button]"
            );

            if (!button) return;

            dropdown.addEventListener("mouseenter", () => {
                if (window.innerWidth < BREAKPOINT) return;

                closeDropdowns(dropdown);
                setDropdown(dropdown, true);
            });

            dropdown.addEventListener("mouseleave", () => {
                if (window.innerWidth < BREAKPOINT) return;

                setDropdown(dropdown, false);
            });

            button.addEventListener("click", event => {
                event.preventDefault();
                event.stopPropagation();

                const opening =
                    !dropdown.classList.contains("is-open");

                closeDropdowns();

                setDropdown(dropdown, opening);
            });
        });


        /* ==========================================
           6. MOBILE MENU
        ========================================== */

        function closeMobile() {
            if (!mobileMenu || !mobileToggle) return;

            mobileMenu.classList.remove("is-open");

            mobileToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            mobileToggle.setAttribute(
                "aria-label",
                "Open mobile menu"
            );
        }

        if (mobileMenu && mobileToggle) {
            mobileToggle.addEventListener("click", event => {
                event.preventDefault();
                event.stopPropagation();

                const opening =
                    !mobileMenu.classList.contains("is-open");

                mobileMenu.classList.toggle("is-open", opening);

                mobileToggle.setAttribute(
                    "aria-expanded",
                    String(opening)
                );

                mobileToggle.setAttribute(
                    "aria-label",
                    opening
                        ? "Close mobile menu"
                        : "Open mobile menu"
                );

                closeDropdowns();
                closeSearch();
            });
        }

        header.querySelectorAll("[data-mobile-button]")
            .forEach(button => {
                button.addEventListener("click", () => {
                    const panel = button.nextElementSibling;

                    if (!panel ||
                        !panel.hasAttribute("data-mobile-panel")) {
                        return;
                    }

                    const opening =
                        !panel.classList.contains("is-open");

                    /* Close other mobile submenus. */
                    mobileMenu.querySelectorAll(
                        "[data-mobile-panel]"
                    ).forEach(otherPanel => {
                        if (otherPanel !== panel) {
                            otherPanel.classList.remove("is-open");

                            const otherButton =
                                otherPanel.previousElementSibling;

                            if (otherButton) {
                                otherButton.setAttribute(
                                    "aria-expanded",
                                    "false"
                                );

                                const span =
                                    otherButton.querySelector("span");

                                if (span) span.textContent = "+";
                            }
                        }
                    });

                    panel.classList.toggle("is-open", opening);

                    button.setAttribute(
                        "aria-expanded",
                        String(opening)
                    );

                    const indicator = button.querySelector("span");

                    if (indicator) {
                        indicator.textContent = opening ? "−" : "+";
                    }
                });
            });


        /* ==========================================
           7. SEARCH
        ========================================== */

        const searchForm = header.querySelector("#rapid-site-search");

        function closeSearch(restoreFocus = false) {
            if (!searchPanel?.classList.contains("is-open") || !searchToggle) return;

            searchPanel.classList.remove("is-open");
            searchToggle.setAttribute("aria-expanded", "false");
            searchToggle.setAttribute("aria-label", "Search website");
            if (restoreFocus) searchToggle.focus();
        }

        function renderSearchResults(query = "") {
            if (!searchResults) return;

            const keyword = query.trim().toLowerCase();
            searchResults.replaceChildren();
            if (!keyword) return;

            const links = [...desktop.querySelectorAll("a[href]"),
                ...(mobileMenu?.querySelectorAll("a[href]") ?? [])];
            const seen = new Set();

            for (const link of links) {
                const name = link.textContent.trim().replace(/\s+/g, " ");
                if (!name.toLowerCase().includes(keyword) || seen.has(link.href)) continue;
                seen.add(link.href);

                const result = document.createElement("a");
                result.href = link.href;
                result.textContent = name;
                searchResults.appendChild(result);
            }

            if (!seen.size) {
                const message = document.createElement("p");
                message.textContent = "No matching pages found.";
                searchResults.appendChild(message);
            }
        }

        if (searchToggle && searchPanel) {
            searchToggle.addEventListener("click", event => {
                event.preventDefault();
                event.stopPropagation();

                if (searchPanel.classList.contains("is-open")) {
                    closeSearch(true);
                    return;
                }

                closeMobile();
                closeDropdowns();
                searchPanel.classList.add("is-open");
                searchToggle.setAttribute("aria-expanded", "true");
                searchToggle.setAttribute("aria-label", "Close search");
                renderSearchResults(searchInput?.value);
                searchInput?.focus();
            });
        }

        searchInput?.addEventListener("input", () => {
            renderSearchResults(searchInput.value);
        });

        searchForm?.addEventListener("submit", event => {
            event.preventDefault();
            renderSearchResults(searchInput?.value);
            const firstResult = searchResults?.querySelector("a");
            (firstResult || searchInput)?.focus();
        });

        /* ==========================================
           8. STICKY NAVBAR + GLASS EFFECT
        ========================================== */

        let spacer = header.previousElementSibling;

        if (!spacer ||
            !spacer.classList.contains("rapid-navbar-spacer")) {

            spacer = document.createElement("div");

            spacer.className = "rapid-navbar-spacer";
            spacer.setAttribute("aria-hidden", "true");

            header.before(spacer);
        }

        function updateSpacer() {
            spacer.style.height =
                (header.offsetHeight || 82) + "px";
        }

        function getScrollPosition() {
            const scrollingElement =
                document.scrollingElement ||
                document.documentElement;

            return Math.max(
                window.scrollY || 0,
                scrollingElement.scrollTop || 0,
                document.body.scrollTop || 0
            );
        }

        function updateGlass() {
            const isScrolled = getScrollPosition() > 24;

            header.classList.toggle(
                "rapid-scrolled",
                isScrolled
            );

            header.setAttribute(
                "data-glass-active",
                String(isScrolled)
            );
        }

        /* Keep navbar fixed and visible. */
        header.classList.add("rapid-sticky");

        updateSpacer();
        updateGlass();

        window.addEventListener("scroll", updateGlass, {
            passive: true
        });

        document.addEventListener("scroll", updateGlass, {
            passive: true,
            capture: true
        });

        window.addEventListener("pageshow", updateGlass);
        window.addEventListener("load", updateGlass);

        window.addEventListener("resize", () => {
            updateSpacer();
            updateGlass();

            if (window.innerWidth < BREAKPOINT) {
                closeDropdowns();
            } else {
                closeMobile();
            }
        });

        if ("ResizeObserver" in window) {
            new ResizeObserver(updateSpacer).observe(header);
        }

        requestAnimationFrame(updateGlass);


        /* ==========================================
           9. OUTSIDE CLICK + ESCAPE
        ========================================== */

        document.addEventListener("click", event => {
            if (!header.contains(event.target)) {
                closeDropdowns();
                closeMobile();
                closeSearch();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                if (searchPanel?.classList.contains("is-open")) {
                    event.preventDefault();
                    closeSearch(true);
                }
                closeDropdowns();
                closeMobile();
            }
        });

        header.dataset.rapidNavbarInitialized = "true";

        console.info(
            "RAPID Navbar initialized: Sticky Glass + Newsletter"
        );
    }


    /* ==========================================
       10. LOAD SHARED NAVBAR
    ========================================== */

    async function ensureNavbar() {
        if (document.getElementById("site-header")) {
            initNavbar();
            return;
        }

        if (loading || !document.body) return;

        loading = true;

        try {
            const response = await fetch(navbarURL.href, {
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error(
                    "Navbar load failed: " + response.status
                );
            }

            const html = await response.text();

            const parsed = new DOMParser().parseFromString(
                html,
                "text/html"
            );

            const navbar = parsed.querySelector("#site-header");

            if (!navbar) {
                throw new Error("Navbar header not found.");
            }

            // A page-level fragment loader can finish while this request is in flight.
            if (document.getElementById("site-header")) {
                initNavbar();
                return;
            }
            const imported = document.importNode(navbar, true);

            const mount = document.querySelector(
                "#navbar-mount, #navbar-root"
            );

            if (mount) {
                mount.replaceWith(imported);
            } else {
                document.body.prepend(imported);
            }

            initNavbar();

        } catch (error) {
            console.error("RAPID Navbar Error:", error);
        } finally {
            loading = false;
        }
    }


    /* ==========================================
       11. PUBLIC INITIALIZER
    ========================================== */

    window.initRAPIDNewNavbar = initNavbar;

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            ensureNavbar,
            { once: true }
        );
    } else {
        ensureNavbar();
    }

    /* Support pages that insert the navbar asynchronously. */
    if ("MutationObserver" in window) {
        const observer = new MutationObserver(() => {
            const header = document.getElementById("site-header");

            if (header &&
                header.dataset.rapidNavbarInitialized !== "true") {
                initNavbar();
            }
        });

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true
        });
    }

})();
