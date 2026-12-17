/* RAPID shared footer — keeps every internal page identical to index.html.
   Homepage owns the footer markup and styling; this script imports them without
   executing homepage scripts or changing other page content. */
(() => {
    "use strict";

    const script = document.currentScript;
    const siteRoot = new URL("./", script?.src || document.baseURI);
    const homepageUrl = new URL("index.html", siteRoot);
    const FOOTER_ID = "rapid-footer";
    const STYLE_ID = "rapid-shared-footer-styles";

    async function insertFooter() {
        // The homepage already includes the approved footer directly.
        if (document.getElementById(FOOTER_ID)) return;

        try {
            const response = await fetch(homepageUrl.href, { cache: "no-cache" });
            if (!response.ok) throw new Error(`Could not fetch index.html (HTTP ${response.status})`);

            const source = new DOMParser().parseFromString(await response.text(), "text/html");
            const masterFooter = source.getElementById(FOOTER_ID);
            if (!masterFooter) throw new Error("#rapid-footer was not found in index.html");

            // Import the EXACT compact footer styles (including 160px logo, etc.).
            const styleTexts = Array.from(source.head.querySelectorAll("style"))
                .map(node => node.textContent || "")
                .filter(css => css.includes(`#${FOOTER_ID}`));
            if (styleTexts.length === 0) {
                throw new Error("Footer CSS was not found in index.html");
            }

            if (!document.getElementById(STYLE_ID)) {
                const style = document.createElement("style");
                style.id = STYLE_ID;
                style.textContent = styleTexts.join("\n");
                document.head.appendChild(style);
            }

            const footer = document.importNode(masterFooter, true);

            // Keep navigation local on the two refreshed sections.
            if (['projects', 'development-letters'].includes(document.body.dataset.page)) {
                const localTargets = {
                    '/': 'rapid-projects/index.html',
                    '/policies/': 'policies/index.html',
                    '/category/events/': 'homepage.html#rapid-events-added'
                };
                footer.querySelectorAll('a[href]').forEach(link => {
                    try {
                        const url = new URL(link.getAttribute('href'), homepageUrl);
                        const target = localTargets[url.pathname];
                        if (target && ['rapidbd.org', 'www.rapidbd.org'].includes(url.hostname)) {
                            link.href = new URL(target, siteRoot).href;
                        }
                    } catch {}
                });
            }

            // All homepage-relative paths must point to the SITE ROOT from
            // a nested route such as /policy-briefs/details.html.
            footer.querySelectorAll("[href], [src]").forEach(element => {
                for (const attribute of ["href", "src"]) {
                    const value = element.getAttribute(attribute);
                    if (!value || value.trim() === "") continue;
                    try {
                        element.setAttribute(attribute, new URL(value, homepageUrl).href);
                    } catch (error) {
                        console.warn("RAPID footer: cannot resolve URL", value, error);
                    }
                }
            });

            if (document.getElementById(FOOTER_ID)) return;
            document.body.appendChild(footer);

            // Scripts in DOMParser are deliberately not executed. Reattach the
            // homepage's existing email-request behavior to this copied form.
            const form = footer.querySelector("#rapid-newsletter-form");
            const emailInput = footer.querySelector("#rapid-newsletter-email");
            if (form && emailInput) {
                form.addEventListener("submit", event => {
                    event.preventDefault();
                    if (!emailInput.reportValidity()) return;
                    const subject = encodeURIComponent("RAPID Newsletter Subscription Request");
                    const body = encodeURIComponent(
                        "Please subscribe this email to RAPID updates:\n\n" + emailInput.value.trim()
                    );
                    window.location.href =
                        `mailto:info@rapidbd.org?subject=${subject}&body=${body}`;
                });
            }
            console.info("RAPID shared footer loaded:", window.location.pathname);
        } catch (error) {
            console.error("RAPID shared footer could not load:", error);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", insertFooter, { once: true });
    } else {
        insertFooter();
    }
})();
