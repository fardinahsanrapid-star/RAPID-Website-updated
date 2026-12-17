/* RAPID Spotlight video modal — Tailwind CSS v4 + vanilla JavaScript.
   Four real RAPID Watch videos, using Facebook's public video embed.
   The full video URL is also provided as a fallback for restricted embeds.
*/
(() => {
    "use strict";
    const section = document.getElementById("section-spotlight");
    const modal = document.getElementById("rapid-spotlight-player-modal");
    const player = document.getElementById("rapid-spotlight-player-frame");
    const title = document.getElementById("rapid-spotlight-player-title");
    const source = document.getElementById("rapid-spotlight-player-source");
    const closeButton = document.getElementById("rapid-spotlight-player-close");

    if (!section || !modal || !player || !title || !source || !closeButton) return;
    if (section.dataset.playerInitialized === "true") return;
    section.dataset.playerInitialized = "true";

    let previousFocus = null;
    let previousOverflow = "";

    function toEmbedUrl(rawUrl) {
        let videoUrl;
        try {
            videoUrl = new URL(rawUrl);
        } catch {
            return null;
        }

        const host = videoUrl.hostname.toLowerCase();
        if (host === "facebook.com" || host === "www.facebook.com" ||
            host === "m.facebook.com" || host === "fb.watch") {
            return "https://www.facebook.com/plugins/video.php?href=" +
                encodeURIComponent(videoUrl.href) +
                "&show_text=false&width=960&autoplay=true";
        }

        if (host === "youtu.be" || host === "youtube.com" || host === "www.youtube.com") {
            let id = host === "youtu.be" ? videoUrl.pathname.slice(1).split("/")[0] : videoUrl.searchParams.get("v");
            if (!id && videoUrl.pathname.startsWith("/shorts/")) {
                id = videoUrl.pathname.split("/")[2];
            }
            if (id && /^[A-Za-z0-9_-]{11}$/.test(id)) {
                return "https://www.youtube-nocookie.com/embed/" + id +
                    "?autoplay=1&rel=0&playsinline=1";
            }
        }

        return null;
    }

    function openVideo(button) {
        const originalUrl = button.dataset.videoUrl;
        const embedUrl = toEmbedUrl(originalUrl);
        if (!embedUrl) return;

        previousFocus = document.activeElement;
        previousOverflow = document.body.style.overflow;

        title.textContent = button.dataset.videoTitle || "RAPID Spotlight";
        source.href = originalUrl;
        source.textContent = originalUrl.includes("youtu") ? "Watch on YouTube ↗" : "Watch on Facebook ↗";

        const frame = document.createElement("iframe");
        frame.src = embedUrl;
        frame.title = title.textContent + " — video player";
        frame.className = "block h-full w-full border-0";
        frame.setAttribute("allow", "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share");
        frame.setAttribute("allowfullscreen", "");
        frame.setAttribute("loading", "eager");
        frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");

        player.replaceChildren(frame);
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeButton.focus();
    }

    function closeVideo() {
        if (modal.classList.contains("hidden")) return;
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        modal.setAttribute("aria-hidden", "true");
        player.replaceChildren(); // Removes iframe and stops playing video.
        document.body.style.overflow = previousOverflow;
        if (previousFocus && typeof previousFocus.focus === "function") {
            previousFocus.focus();
        }
    }

    section.addEventListener("click", (event) => {
        const button = event.target.closest(".rapid-spotlight-video-trigger");
        if (!button || !section.contains(button)) return;
        openVideo(button);
    });

    closeButton.addEventListener("click", closeVideo);
    modal.addEventListener("click", event => {
        if (event.target === modal) closeVideo();
    });

    document.addEventListener("keydown", event => {
        if (modal.classList.contains("hidden")) return;

        if (event.key === "Escape") {
            event.preventDefault();
            closeVideo();
            return;
        }

        if (event.key === "Tab") {
            const focusable = [closeButton, source];
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });
})();
