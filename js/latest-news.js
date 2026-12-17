
/* ===================================
   RAPID LATEST NEWS
=================================== */

/* ADD YOUR NEWS HERE */

const RAPID_LATEST_NEWS_ITEMS = [

    {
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


/* CREATE NEWS LINK */

function rapidCreateNewsLink(item, duplicate = false) {

    const link = document.createElement("a");

    link.className = "rapid-news-item";
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    if (duplicate) {
        link.tabIndex = -1;
        link.setAttribute("aria-hidden", "true");
    }

    const dot = document.createElement("span");

    dot.className = "rapid-news-dot";
    dot.setAttribute("aria-hidden", "true");

    const title = document.createElement("span");

    title.textContent = item.title;

    link.append(dot, title);

    return link;
}


/* INITIALIZE NEWS TICKER */

function initializeRapidLatestNews() {

    const ticker =
        document.getElementById("latest-news-ticker");

    const list =
        document.getElementById("latest-news-list");

    const copy =
        document.getElementById("latest-news-list-copy");

    if (!ticker || !list || !copy) return;

    if (ticker.dataset.initialized === "true") return;

    ticker.dataset.initialized = "true";


    /* ORIGINAL NEWS */

    list.replaceChildren(
        ...RAPID_LATEST_NEWS_ITEMS.map(
            item => rapidCreateNewsLink(item)
        )
    );


    /* DUPLICATE NEWS FOR LOOP */

    copy.replaceChildren(
        ...RAPID_LATEST_NEWS_ITEMS.map(
            item => rapidCreateNewsLink(item, true)
        )
    );


    /* ANIMATION SPEED */

    function updateNewsSpeed() {

        const width = list.getBoundingClientRect().width;

        if (!width) return;

        const duration = Math.max(18, width / 30);

        ticker.style.setProperty(
            "--rapid-news-duration",
            `${duration}s`
        );

    }

    updateNewsSpeed();


    /* RESPONSIVE RESIZE */

    if ("ResizeObserver" in window) {

        const resizeObserver = new ResizeObserver(
            updateNewsSpeed
        );

        resizeObserver.observe(list);

    } else {

        window.addEventListener(
            "resize",
            updateNewsSpeed
        );

    }

}


/* LOAD SEPARATE HTML FILE */

async function loadRapidLatestNews() {

    const mount = document.getElementById(
        "latest-news-mount"
    );

    if (!mount) return;

    try {

        const response = await fetch(
            "sections/latest-news.html"
        );

        if (!response.ok) {
            throw new Error("Latest News HTML could not load.");
        }

        const html = await response.text();

        mount.innerHTML = html;

        initializeRapidLatestNews();

    } catch (error) {

        console.error(
            "RAPID Latest News Error:",
            error
        );

    }

}


/* START */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        loadRapidLatestNews,
        { once: true }
    );

} else {

    loadRapidLatestNews();

}
