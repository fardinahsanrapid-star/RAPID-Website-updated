RAPID — MODULAR CONNECTED WEBSITE (4 November 2026)
====================================================

This package is a refactor of the last working RAPID website. The design,
content, working-paper covers, Policy Brief banner, latest DISPATCH hero,
newsletter archive hover treatment and publication URLs are retained.

MAIN ENTRY: index.html (homepage)
SHARED NAVIGATION: navbar.html (loaded into every page via js/app.js)
HOME SECTIONS: sections/section1.html ... sections/section5.html
SHARED STYLES: css/tailwind.css, css/projects.css, css/newsletter.css
SITE DATA: js/data.js (navbar, slides, policy briefs, partners, papers, video)
POLICY ARCHIVE: js/policy-archive-data.js
PAGE LOGIC: js/*.js
LOCAL ASSETS: assets/images/ (53 original supplied images extracted from base64)
PDF LIBRARY: RAPID_Newsletter_PDFs/ (16 local PDFs)

ALL INDEPENDENT PAGE ENTRY POINTS:
  index.html                            Home page
  policy-briefs/index.html              Policy Briefs / search/filter
  working-papers/index.html             Working Papers / search/filter
  rapid-monthly-newsletter/index.html   DISPATCH archive / PDF modal
  rapid-projects/index.html             Projects dynamic timeline
  rapid-spotlight/index.html            RAPID video archive
  videos/index.html                     Video archive alias

HOW TO PREVIEW:
  1. Unzip; open folder in VS Code.
  2. Start VS Code Live Server extension on index.html, OR run:
        python -m http.server 8000
  3. Open http://localhost:8000 in a browser.
  4. Navigation links work across all pages; Vercel static deploy is compatible.

IMPORTANT: Double clicking an individual index.html via file:// will block
fetch('navbar.html') and fetch('sections/*.html') in modern browsers.
A local HTTP server (or Vercel deployment) is REQUIRED for modular HTML fragments.

TO UPDATE:
 - Navbar links: js/data.js (mainNavigation); markup: navbar.html
 - Home hero: sections/section1.html and js/section1.js / js/data.js
 - Policy cards: sections/section2.html and js/section2.js / js/data.js
 - Partner marquee: sections/section3.html and js/section3.js / js/data.js
 - Working papers: sections/section4.html, js/section4.js, js/data.js
 - Videos: sections/section5.html, js/section5.js, js/data.js
 - DISPATCH archive: rapid-monthly-newsletter/index.html, js/newsletter.js, css/newsletter.css
 - Project timeline: js/projects.js, css/projects.css
 - Original image assets: assets/images/, policy banner: assets/policy-briefs-banner-8k.webp

All old page filenames (e.g. policy-briefs.html) redirect to their modular
/index.html equivalent for backwards compatibility.
