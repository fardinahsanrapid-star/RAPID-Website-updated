/* RAPID Development Partners & Collaborators
   Original RAPID partner marks, seamless infinite logo marquee.
   Tailwind v4 classes live in homepage.html; no raw CSS, no external libraries.
*/
(function () {
    "use strict";

    const root = document.getElementById("section-development-partners");
    const viewport = root?.querySelector("#rapid-partners-window");
    const track = root?.querySelector("#rapid-partners-track");
    const first = track?.querySelector("[data-partners-first]");
    if (!root || !viewport || !track || !first || root.dataset.partnersReady === "true") return;
    root.dataset.partnersReady = "true";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation = null;
    let phase = 0;
    let resizePending = false;
    let resizeObserver = null;

    function cancelAnimation() {
        if (animation) {
            const duration = animation.effect?.getComputedTiming().duration;
            if (typeof duration === "number" && duration > 0) {
                phase = (((animation.currentTime || 0) / duration) % 1 + 1) % 1;
            }
            animation.cancel();
            animation = null;
        }
    }

    function syncPlayback() {
        if (!animation) return;
        if (document.hidden) animation.pause();
        else animation.play();
    }


    // Clone the original six-logo set sufficiently to cover wide screens
    // at every position; every loop returns to visually identical content.
    function ensureSeamlessCopies(distance) {
        const requiredSets = Math.ceil(viewport.clientWidth / distance) + 2;

        while (track.children.length < requiredSets) {
            const clone = first.cloneNode(true);
            clone.removeAttribute("data-partners-first");
            clone.setAttribute("aria-hidden", "true");
            clone.querySelectorAll("img").forEach(img => {
                img.alt = "";
                img.draggable = false;
            });
            track.appendChild(clone);
        }
    }

    function configureAnimation() {
        cancelAnimation();
        if (reducedMotion.matches) {
            track.style.transform = "translate3d(0,0,0)";
            return;
        }
        const distance = first.getBoundingClientRect().width;
        if (!distance) return;
        ensureSeamlessCopies(distance);
        const duration = Math.max(6000, Math.round(distance / 42 * 1000));
        animation = track.animate([
            { transform: "translate3d(0,0,0)" },
            { transform: `translate3d(-${distance}px,0,0)` }
        ], { duration, iterations: Infinity, easing: "linear", fill: "both" });
        if (phase) animation.currentTime = phase * duration;
        syncPlayback();
    }

    document.addEventListener("visibilitychange", syncPlayback);
    reducedMotion.addEventListener?.("change", () => { phase = 0; configureAnimation(); });

    if ("ResizeObserver" in window) {
        resizeObserver = new ResizeObserver(() => {
            if (resizePending) return;
            resizePending = true;
            requestAnimationFrame(() => { resizePending = false; configureAnimation(); });
        });
        resizeObserver.observe(viewport);
    } else {
        window.addEventListener("resize", configureAnimation);
    }
    configureAnimation();
    window.initDevelopmentPartners = configureAnimation;
})();
