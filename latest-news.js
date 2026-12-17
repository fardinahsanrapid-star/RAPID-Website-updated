/* ==========================================
   RAPID LATEST NEWS TICKER
   Original RAPID Headlines
   Right-to-Left Continuous Animation
   Vanilla JavaScript
========================================== */

(function() {
    "use strict";

    const NEWS_ITEMS = [{
            title: "RAPID Dispatch (May 2025): Navigating US Reciprocal Tariffs, UK DCTS Utilisation & Export Competitiveness",
            url: "./rapid-monthly-newsletter/index.html"
        },
        {
            title: "National Tariff Policy 2023: Research Findings and Policy Updates",
            url: "./rapid-projects/index.html#rapid-001"
        },
        {
            title: "RAPID Research and Policy Dialogue: Latest Updates",
            url: "./rapid-monthly-newsletter/index.html"
        }
    ];

    // Original ticker scrolling speed
    const SPEED_PX_PER_SECOND = 30;

    /* ==========================================
       CREATE NEWS ITEM
    ========================================== */

    function createNewsLink(item, duplicate) {

        const link = document.createElement("a");

        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        link.className = "inline-flex shrink-0 items-center gap-[12px] whitespace-nowrap px-[18px] py-[9px] text-[12px] font-semibold leading-[20px] text-[#d1d5db] no-underline transition-colors duration-200 hover:text-white group-hover:text-white group-focus-within:text-white max-[640px]:gap-[9px] max-[640px]:px-[14px]";

        if (duplicate) {
            link.tabIndex = -1;
            link.setAttribute("aria-hidden", "true");
        }

        const dot = document.createElement("span");
        dot.setAttribute("aria-hidden", "true");
        dot.className = "inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#38bdf8]";

        const title = document.createElement("span");
        title.textContent = item.title;

        link.append(dot, title);

        return link;
    }

    /* ==========================================
       INITIALIZE RAPID NEWS TICKER
    ========================================== */

    function initializeRapidNews() {

        const ticker = document.getElementById("latest-news-ticker");

        if (!ticker) return false;
        if (ticker.dataset.newsInitialized === "true") return true;

        const list = ticker.querySelector("#latest-news-list");
        const copy = ticker.querySelector("#latest-news-list-copy");
        const track = ticker.querySelector("#latest-news-track");
        const windowElement = ticker.querySelector("#latest-news-window");

        if (!list || !copy || !track || !windowElement) return false;

        ticker.dataset.newsInitialized = "true";

        NEWS_ITEMS.forEach(item => {
            list.appendChild(createNewsLink(item, false));
        });

        let cycleWidth = 0;
        let offset = 0;
        let lastFrameTime = 0;
        let frameId = null;
        let mouseInside = false;
        let focusInside = false;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

        /* ======================================
           DUPLICATE NEWS FOR INFINITE ANIMATION
        ====================================== */

        function measureAndDuplicate() {

            const minimumWidth = windowElement.getBoundingClientRect().width + 80;
            let repeats = 0;

            while (list.getBoundingClientRect().width < minimumWidth && repeats < 12) {
                NEWS_ITEMS.forEach(item => {
                    list.appendChild(createNewsLink(item, false));
                });
                repeats++;
            }

            copy.replaceChildren();

            for (const node of list.children) {
                const clone = node.cloneNode(true);
                clone.tabIndex = -1;
                clone.setAttribute("aria-hidden", "true");
                copy.appendChild(clone);
            }

            cycleWidth = list.getBoundingClientRect().width;
            offset = cycleWidth ? offset % cycleWidth : 0;

            track.style.transform = `translate3d(${-offset}px, 0, 0)`;
        }

        /* ======================================
           CHECK ANIMATION STATE
        ====================================== */

        function shouldRun() {
            return !document.hidden &&
                !mouseInside &&
                !focusInside &&
                !reducedMotion.matches &&
                cycleWidth > 0;
        }

        /* ======================================
           STOP ANIMATION
        ====================================== */

        function stop() {

            if (frameId !== null) {
                cancelAnimationFrame(frameId);
            }

            frameId = null;
            lastFrameTime = 0;
        }

        /* ======================================
           RIGHT TO LEFT SCROLLING
        ====================================== */

        function frame(timestamp) {

            if (!shouldRun()) {
                stop();
                return;
            }

            if (lastFrameTime !== 0) {

                const elapsed = Math.min(timestamp - lastFrameTime, 100);

                offset = (offset + elapsed * SPEED_PX_PER_SECOND / 1000) % cycleWidth;

                track.style.transform = `translate3d(${-offset}px, 0, 0)`;
            }

            lastFrameTime = timestamp;
            frameId = requestAnimationFrame(frame);
        }

        /* ======================================
           START OR PAUSE ANIMATION
        ====================================== */

        function updatePlayback() {

            stop();

            if (shouldRun()) {
                frameId = requestAnimationFrame(frame);
            }
        }

        /* ======================================
           MOUSE HOVER PAUSE
        ====================================== */

        ticker.addEventListener("mouseenter", () => {
            mouseInside = true;
            updatePlayback();
        });

        ticker.addEventListener("mouseleave", () => {
            mouseInside = false;
            updatePlayback();
        });

        /* ======================================
           KEYBOARD FOCUS PAUSE
        ====================================== */

        ticker.addEventListener("focusin", () => {
            focusInside = true;
            updatePlayback();
        });

        ticker.addEventListener("focusout", event => {

            if (!ticker.contains(event.relatedTarget)) {
                focusInside = false;
                updatePlayback();
            }
        });

        /* ======================================
           BROWSER VISIBILITY
        ====================================== */

        document.addEventListener("visibilitychange", updatePlayback);

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        if (typeof reducedMotion.addEventListener === "function") {

            reducedMotion.addEventListener("change", () => {

                copy.classList.toggle("hidden", reducedMotion.matches);

                if (reducedMotion.matches) {
                    offset = 0;
                    track.style.transform = "translate3d(0, 0, 0)";
                }

                updatePlayback();
            });
        }

        /* ======================================
           RESPONSIVE RESIZE
        ====================================== */

        let resizeFrame = null;

        window.addEventListener("resize", () => {

            if (resizeFrame !== null) {
                cancelAnimationFrame(resizeFrame);
            }

            resizeFrame = requestAnimationFrame(() => {

                measureAndDuplicate();
                updatePlayback();
                resizeFrame = null;
            });
        });

        /* ======================================
           INITIAL START
        ====================================== */

        measureAndDuplicate();
        copy.classList.toggle("hidden", reducedMotion.matches);
        updatePlayback();

        return true;
    }

    /* ==========================================
       SUPPORT DYNAMIC HOMEPAGE LOADING
    ========================================== */

    if (!initializeRapidNews()) {

        const observer = new MutationObserver(() => {

            if (initializeRapidNews()) {
                observer.disconnect();
            }
        });

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true
        });
    }

})();