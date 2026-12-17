/* =========================================================
   RAPID DISPATCH — HOMEPAGE EXPANDING ACCORDION
   Desktop: hover to expand. Touch: tap to expand.
   Keyboard: Tab to a panel, then Enter or Space.
========================================================= */
(function () {
    "use strict";

    const root = document.getElementById("section-dispatch-home");
    if (!root || root.dataset.dispatchReady === "true") return;

    const accordion = root.querySelector("[data-dispatch-accordion]");
    if (!accordion) return;

    const panels = Array.from(accordion.querySelectorAll("[data-dispatch-panel]"));
    if (!panels.length) return;

    root.dataset.dispatchReady = "true";

    const canHover = window.matchMedia &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    function activate(panel) {
        if (!panel || !panels.includes(panel)) return;

        panels.forEach((item) => {
            const active = item === panel;
            item.classList.toggle("is-active", active);
            item.dataset.active = active ? "true" : "false";
        });
    }

    // The first Dispatch panel is the default state.
    activate(panels[0]);

    panels.forEach((panel) => {
        if (canHover) {
            panel.addEventListener("pointerenter", (event) => {
                if (event.pointerType !== "touch") activate(panel);
            });
        }

        panel.addEventListener("focusin", () => activate(panel));

        // On touch devices, tapping anywhere outside a link selects the panel.
        panel.addEventListener("click", (event) => {
            if (event.target.closest("a, button")) return;
            activate(panel);
        });

        panel.addEventListener("keydown", (event) => {
            if (event.target !== panel) return;

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                activate(panel);
            }
        });
    });

    // Restore the featured first panel when the pointer leaves the whole accordion.
    if (canHover) {
        accordion.addEventListener("pointerleave", () => {
            if (!accordion.contains(document.activeElement)) {
                activate(panels[0]);
            }
        });
    }

    // Keyboard users returning to the page get the default panel after leaving the group.
    accordion.addEventListener("focusout", (event) => {
        if (accordion.contains(event.relatedTarget)) return;

        // Do not override a panel currently under the desktop pointer.
        if (canHover && accordion.matches(":hover")) return;

        activate(panels[0]);
    });

    console.info("RAPID Dispatch homepage accordion initialized.");
})();
