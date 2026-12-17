# 01 — Architecture and Routes

## Stack
Static HTML5 + Tailwind CSS v4 + scoped CSS + vanilla JavaScript. No production backend/database included. `src/styles/tailwind.css` is the Tailwind source; `css/tailwind.css` is compiled CSS. `package.json` supplies the CSS build and checks.

## Directory overview
| Location | Purpose |
|---|---|
| `index.html`, `homepage.html` | Entry page + dynamically mounted homepage content |
| `navbar.html`, `navbar.js`, `js/navbar.js`, `js/app.js`, `js/data.js` | Shared site navigation and loading |
| `css/`, `src/styles/` | Precompiled production CSS, component styles, Tailwind source |
| `js/` | View scripts, archives, filtering, content datasets, detail page routing |
| `assets/`, `images/` | Website media, original covers, team and report assets |
| `RAPID_Newsletter_PDFs/` | DISPATCH PDF archive |
| `policy-briefs/`, `working-papers/`, `reports/` | Publication archives + details |
| `publications/`, `authors/`, `our-team/` | Combined archive, author directory, team profiles |
| `rapid-projects/`, `rapid-spotlight/`, `rapid-monthly-newsletter/` | Project/video/newsletter areas |
| `rapid-at-a-glance/`, `policies/`, `contact/` | Approved RAPID Profile pages |
| `news/missing-revenues-bangladesh/` | Event-summary detail fallback for homepage link |
| `scripts/verify-project.mjs`, `docs/` | Static checks and handoff docs |

## Key public routes
- `/index.html`
- `/rapid-at-a-glance/index.html`
- `/our-team/index.html`, `/our-team/profile.html?id=team-01`
- `/policies/index.html`
- `/contact/index.html`
- `/publications/index.html`
- `/policy-briefs/index.html`, `/policy-briefs/details.html?id=...`
- `/working-papers/index.html`, `/working-papers/details.html?id=...`
- `/reports/index.html`, `/reports/details.html?id=...`
- `/authors/index.html`
- `/rapid-projects/index.html`, with internal anchors
- `/rapid-spotlight/index.html`
- `/rapid-monthly-newsletter/index.html`
- `/news/missing-revenues-bangladesh/index.html`

## Dependency guidelines
- Nested HTML pages use `<base href="../">` (two levels deep uses `../../`): relative asset paths resolve from website root.
- `js/app.js` loads shared fragments; do not open nested pages using `file://`.
- Keep original query parameters and stable content IDs during CMS/API migration.
- Site navigation has both desktop and mobile markup in `navbar.html`, with matching data values in `js/data.js`.
- Do not alter the media paths during an asset migration without a replacement URL/redirect map.
