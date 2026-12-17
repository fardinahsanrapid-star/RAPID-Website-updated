/* ==========================================
   RAPID HOMEPAGE — FULL PHOTO HERO SLIDER
   No jQuery, no custom CSS, works with index.html mounts
   4-second auto slide | arrows | dots | keyboard | swipe
========================================== */
(function () {
    "use strict";
    if (window.__rapidHeroSliderInstalled) return;
    window.__rapidHeroSliderInstalled = true;

    const SLIDE_TIME = 4000;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hero = null;
    let photoArea = null;
    let slides = [];
    let photos = [];
    let dots = [];
    let cta = null;
    let currentSlide = 0;
    let timer = null;
    let observer = null;
    let touchStartX = null;

    function stopSlider() {
        if (timer !== null) {
            clearInterval(timer);
            timer = null;
        }
    }

    // Desktop: keep the existing stacked order (photo first, navy text panel below)
    // and fit both inside the actually visible browser content area.
    // Use the smallest reliable viewport measurement so OS/browser UI overlays
    // cannot push the navy panel below the visible screen.
    // Tablet/mobile: retain the natural page flow and responsive photo frame.
    function syncPhotoAreaHeight() {
        if (!photoArea || !hero) return;

        const rootHeight = document.documentElement?.clientHeight || 0;
        const layoutHeight = window.innerHeight || 0;
        const visualHeight = window.visualViewport?.height || 0;
        const viewportCandidates = [rootHeight, layoutHeight, visualHeight]
            .filter(value => Number.isFinite(value) && value > 0);
        const viewportHeight = Math.floor(
            viewportCandidates.length ? Math.min(...viewportCandidates) : layoutHeight
        );

        const desktopFit = window.matchMedia("(min-width: 901px)").matches;
        const textPanel = hero.querySelector("[data-rh-text-panel]");

        if (desktopFit) {
            const header = document.getElementById("site-header");
            const headerHeight = Math.ceil(header?.getBoundingClientRect().height || 76);

            // Clear old fixed panel sizing before measuring its true content height.
            if (textPanel) {
                ["flex", "height", "min-height", "max-height", "overflow", "align-content"]
                    .forEach(property => textPanel.style.removeProperty(property));
            }

            const panelHeight = Math.ceil(textPanel?.getBoundingClientRect().height || 188);
            const availableHeroHeight = Math.max(0, viewportHeight - headerHeight);
            const minimumPhotoHeight = 180;

            // On unusually short desktop windows, let the page flow naturally rather
            // than clipping the panel or hiding its text.
            if (availableHeroHeight < panelHeight + minimumPhotoHeight) {
                hero.style.removeProperty("height");
                hero.style.removeProperty("min-height");
                hero.style.removeProperty("max-height");
                hero.style.removeProperty("overflow");
                hero.style.removeProperty("display");
                hero.style.removeProperty("flex-direction");

                photoArea.style.removeProperty("flex");
                photoArea.style.setProperty("height", "auto", "important");
                photoArea.style.setProperty("aspect-ratio", "16 / 9", "important");
                photoArea.style.setProperty("min-height", "0px", "important");
                photoArea.style.setProperty("max-height", "none", "important");
                return;
            }

            const photoHeight = availableHeroHeight - panelHeight;

            hero.style.setProperty("display", "flex", "important");
            hero.style.setProperty("flex-direction", "column", "important");
            hero.style.setProperty("height", `${availableHeroHeight}px`, "important");
            hero.style.setProperty("min-height", "0px", "important");
            hero.style.setProperty("max-height", `${availableHeroHeight}px`, "important");
            hero.style.setProperty("overflow", "hidden", "important");

            photoArea.style.setProperty("flex", `0 0 ${photoHeight}px`, "important");
            photoArea.style.setProperty("height", `${photoHeight}px`, "important");
            photoArea.style.setProperty("aspect-ratio", "auto", "important");
            photoArea.style.setProperty("min-height", "0px", "important");
            photoArea.style.setProperty("max-height", `${photoHeight}px`, "important");

            if (textPanel) {
                textPanel.style.setProperty("flex", `0 0 ${panelHeight}px`, "important");
                textPanel.style.setProperty("height", `${panelHeight}px`, "important");
                textPanel.style.setProperty("min-height", "0px", "important");
                textPanel.style.setProperty("max-height", `${panelHeight}px`, "important");
                textPanel.style.setProperty("overflow", "visible", "important");
                textPanel.style.setProperty("align-content", "center", "important");
            }
            return;
        }

        // Restore the original natural layout on smaller screens.
        hero.style.removeProperty("height");
        hero.style.removeProperty("min-height");
        hero.style.removeProperty("max-height");
        hero.style.removeProperty("overflow");
        hero.style.removeProperty("display");
        hero.style.removeProperty("flex-direction");

        photoArea.style.setProperty("height", "auto", "important");
        photoArea.style.setProperty("aspect-ratio", "16 / 9", "important");
        photoArea.style.setProperty("min-height", "0px", "important");
        photoArea.style.setProperty("max-height", "none", "important");
        photoArea.style.removeProperty("flex");

        if (textPanel) {
            ["flex", "height", "min-height", "max-height", "overflow", "align-content"]
                .forEach(property => textPanel.style.removeProperty(property));
        }
    }

    function showSlide(index) {
        if (!slides.length || photos.length !== slides.length) return;
        currentSlide = ((index % slides.length) + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            const active = i === currentSlide;
            slide.classList.toggle("opacity-100", active);
            slide.classList.toggle("opacity-0", !active);
            slide.classList.toggle("pointer-events-none", !active);
            slide.setAttribute("aria-hidden", String(!active));
            slide.inert = !active;
        });

        photos.forEach((photo, i) => {
            const active = i === currentSlide;
            photo.classList.toggle("opacity-100", active);
            photo.classList.toggle("opacity-0", !active);
            photo.setAttribute("aria-hidden", String(!active));
        });

        // Recalculate the desktop viewport fit for every slide; mobile remains 16:9.
        syncPhotoAreaHeight();

        dots.forEach((dot, i) => {
            const active = i === currentSlide;
            dot.setAttribute("aria-current", String(active));
            const circle = dot.querySelector("span");
            if (circle) {
                circle.classList.toggle("bg-white", active);
                circle.classList.toggle("bg-white/40", !active);
            }
        });

        if (cta) {
            const current = slides[currentSlide];
            cta.setAttribute("href", current.dataset.rapidHref || "./rapid-projects/index.html");
            const label = current.dataset.rapidCtaText || "Explore More";
            cta.replaceChildren(document.createTextNode(label + " "));
            const arrow = document.createElement("span");
            arrow.setAttribute("aria-hidden", "true");
            arrow.textContent = "→";
            cta.appendChild(arrow);
        }
    }

    function startSlider() {
        stopSlider();
        if (!hero || !hero.isConnected || slides.length < 2 || document.hidden || reducedMotion.matches) return;
        timer = setInterval(() => showSlide(currentSlide + 1), SLIDE_TIME);
    }

    function initHomepageSlider() {
        const section = document.getElementById("section1");
        if (!section) return false;
        if (hero === section && slides.length) return true;
        const foundSlides = Array.from(section.querySelectorAll("[data-rapid-slide]"));
        const foundPhotos = Array.from(section.querySelectorAll("[data-rapid-photo]"));
        if (foundSlides.length < 2 || foundSlides.length !== foundPhotos.length) {
            console.warn("RAPID Hero: text and photo counts must match.");
            return false;
        }
        stopSlider();
        hero = section;
        photoArea = section.querySelector("[data-rh-photo-area]");
        slides = foundSlides;
        photos = foundPhotos;
        dots = Array.from(section.querySelectorAll("[data-rapid-dot]"));
        cta = section.querySelector("[data-rapid-cta]");
        currentSlide = 0;
        showSlide(0);

        // Keep the stacked photo + navy panel inside the first desktop viewport.
        syncPhotoAreaHeight();

        startSlider();
        return true;
    }

    function navigateTo(index) {
        if (!initHomepageSlider()) return;
        showSlide(index);
        startSlider();
    }

    // Event delegation works even when index.html loads the hero with fetch().
    document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        const control = event.target.closest("[data-rapid-prev], [data-rapid-next], [data-rapid-dot]");
        if (!control || !control.closest("#section1")) return;
        event.preventDefault();
        if (control.hasAttribute("data-rapid-prev")) navigateTo(currentSlide - 1);
        else if (control.hasAttribute("data-rapid-next")) navigateTo(currentSlide + 1);
        else navigateTo(Number(control.dataset.rapidDot));
    });

    document.addEventListener("keydown", (event) => {
        if (!hero || !hero.contains(document.activeElement)) return;
        const focused = document.activeElement;
        if (focused && focused.closest("input, textarea, select, [contenteditable='true']")) return;
        if (event.key === "ArrowLeft") { event.preventDefault(); navigateTo(currentSlide - 1); }
        if (event.key === "ArrowRight") { event.preventDefault(); navigateTo(currentSlide + 1); }
    });

    document.addEventListener("touchstart", (event) => {
        if (!event.target.closest || !event.target.closest("#section1")) return;
        if (event.target.closest("a, button")) return;
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    document.addEventListener("touchend", (event) => {
        if (touchStartX === null) return;
        const delta = event.changedTouches[0].screenX - touchStartX;
        touchStartX = null;
        if (Math.abs(delta) >= 55) navigateTo(currentSlide + (delta < 0 ? 1 : -1));
    }, { passive: true });

    window.addEventListener("resize", () => {
        if (hero && hero.isConnected) syncPhotoAreaHeight();
    }, { passive: true });

    window.visualViewport?.addEventListener("resize", () => {
        if (hero && hero.isConnected) syncPhotoAreaHeight();
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) stopSlider();
        else { initHomepageSlider(); startSlider(); }
    });
    if (typeof reducedMotion.addEventListener === "function") reducedMotion.addEventListener("change", startSlider);

    function bootstrapSlider() {
        if (initHomepageSlider()) return;
        if (observer) observer.disconnect();
        observer = new MutationObserver(() => {
            if (initHomepageSlider()) { observer.disconnect(); observer = null; }
        });
        observer.observe(document.documentElement, { childList: true, subtree: true });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootstrapSlider, { once: true });
    else bootstrapSlider();

    window.initHomepageSlider = initHomepageSlider;
    window.changeRapidSlide = (direction) => navigateTo(currentSlide + direction);
})();
