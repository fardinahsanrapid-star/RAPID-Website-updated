/* RAPID — Latest Publications carousel
   File name MUST be: publications-slider.js
   Works even if homepage sections are inserted asynchronously.
*/
(function () {
    "use strict";

    const ROOT_ID = "section4-publications";
    let initialized = false;
    let observer = null;

    function initPublicationsSlider() {
        if (initialized) return true;

        const root = document.getElementById(ROOT_ID);
        if (!root) return false;
        // This publications layout is an editorial list, not a slider.
        // Keep the original JavaScript file connected for backward compatibility.
        if (root.dataset.publicationsMode === "editorial") {
            initialized = true;
            return true;
        }

        const viewport = root.querySelector("[data-rapid-pubs-viewport]");
        const items = Array.from(root.querySelectorAll("[data-rapid-pubs-item]"));
        const dotsBox = root.querySelector("[data-rapid-pubs-dots]");
        const prevButton = root.querySelector("[data-rapid-pubs-prev]");
        const nextButton = root.querySelector("[data-rapid-pubs-next]");

        if (!viewport || !items.length || !dotsBox || !prevButton || !nextButton) {
            console.warn("RAPID Publications: section found, but carousel elements are missing. Check the data-rapid-pubs-* attributes in homepage.html.");
            return false;
        }

        if (root.dataset.publicationsReady === "true") {
            initialized = true;
            return true;
        }

        initialized = true;
        root.dataset.publicationsReady = "true";

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let positions = [0];
        let currentPage = 0;
        let scrollTimer;
        let lastViewportWidth = viewport.clientWidth;

        function visibleCount() {
            if (window.matchMedia("(min-width: 1180px)").matches) return 5;
            if (window.matchMedia("(min-width: 560px)").matches) return 2;
            return 1;
        }

        function pagePositions() {
            const visible = visibleCount();
            const lastStart = Math.max(0, items.length - visible);
            const step = visible === 5 ? 2 : visible;
            const result = [0];

            for (let i = step; i < lastStart; i += step) result.push(i);
            if (lastStart > 0 && result[result.length - 1] !== lastStart) result.push(lastStart);
            return result;
        }

        function leftOf(itemIndex) {
            return Math.max(0, items[itemIndex].offsetLeft - items[0].offsetLeft);
        }

        function updateDots() {
            Array.from(dotsBox.querySelectorAll("button")).forEach((button, i) => {
                const active = i === currentPage;
                button.setAttribute("aria-current", active ? "true" : "false");
                button.className = active
                    ? "h-[11px] w-[11px] rounded-full border border-white bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    : "h-[11px] w-[11px] rounded-full border border-white/50 bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
            });
        }

        function goToPage(index, instant) {
            currentPage = (index + positions.length) % positions.length;
            viewport.scrollTo({
                left: leftOf(positions[currentPage]),
                behavior: instant || reducedMotion.matches ? "auto" : "smooth"
            });
            updateDots();
        }

        function setup() {
            const oldPosition = positions[currentPage] || 0;
            positions = pagePositions();
            currentPage = positions.reduce((best, position, index) =>
                Math.abs(position - oldPosition) < Math.abs(positions[best] - oldPosition) ? index : best, 0);

            dotsBox.replaceChildren();
            positions.forEach((_, index) => {
                const dot = document.createElement("button");
                dot.type = "button";
                dot.setAttribute("aria-label", "Show publication group " + (index + 1));
                dot.addEventListener("click", () => goToPage(index, false));
                dotsBox.appendChild(dot);
            });
            goToPage(currentPage, true);
        }

        prevButton.addEventListener("click", () => goToPage(currentPage - 1, false));
        nextButton.addEventListener("click", () => goToPage(currentPage + 1, false));

        viewport.addEventListener("keydown", (event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            goToPage(currentPage + (event.key === "ArrowRight" ? 1 : -1), false);
        });

        viewport.addEventListener("scroll", () => {
            window.clearTimeout(scrollTimer);
            scrollTimer = window.setTimeout(() => {
                currentPage = positions.reduce((best, position, index) =>
                    Math.abs(leftOf(position) - viewport.scrollLeft) < Math.abs(leftOf(positions[best]) - viewport.scrollLeft) ? index : best, 0);
                updateDots();
            }, 120);
        }, { passive: true });

        window.addEventListener("resize", () => {
            if (Math.abs(viewport.clientWidth - lastViewportWidth) < 2) return;
            lastViewportWidth = viewport.clientWidth;
            setup();
        });

        setup();
        console.info("RAPID Publications: slider loaded successfully (" + items.length + " publications).");
        return true;
    }

    function ensureInitialized() {
        if (initPublicationsSlider()) {
            if (observer) observer.disconnect();
            return;
        }
        if (observer || !document.body) return;
        observer = new MutationObserver(() => {
            if (initPublicationsSlider()) {
                observer.disconnect();
                observer = null;
            }
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", ensureInitialized, { once: true });
    } else {
        ensureInitialized();
    }
})();
