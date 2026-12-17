# RAPID Website — merged project

**Source of truth:** current `RAPID Website(4).zip` homepage, navbar, Tailwind v4, JavaScript, design and English labels. The old internal pages were brought into this project without replacing the current homepage.

## Pages

- `index.html` — current homepage (via `homepage.html`)
- `policy-briefs/index.html`, `policy-briefs/details.html?id=...` — policy archive and detail
- `working-papers/index.html`, `working-papers/details.html?id=...` — working archive and detail
- `rapid-monthly-newsletter/index.html` — RAPID DISPATCH and issue PDFs
- `rapid-spotlight/index.html` — Spotlight videos
- `our-team/index.html`, `our-team/profile.html?id=...` — 42-member team directory and profiles (according to old data)
- `rapid-projects/index.html` — projects
- `publications/index.html` — combined publications
- `reports/index.html`, `authors/index.html` — supporting internal pages

## Navigation integration

The old routed pages retain their archive/detail styles in `/css`, data/controllers in `/js`, and media under `/assets`. `js/app.js` now mounts only `#site-header` from the current `navbar.html`, and `js/navbar.js` invokes the current root `navbar.js` for dropdown, search and mobile interactions.

**Important:** Run the project with a local server (`http://127.0.0.1:5500/index.html`) or deploy to static hosting. Opening with `file://` prevents HTML fragment fetch. Internet access is needed for the Tailwind v4 CDN and some external videos/publication PDF links.

The current homepage's Policy Brief / Working Paper links now open their respective detail pages. Placeholder working-paper cover preview art in the current homepage is retained as supplied; check official linked PDFs for original covers.
