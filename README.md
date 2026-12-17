# RAPID Website — Developer Handover (November 2026)

This package is the **complete existing RAPID website**, not a homepage-only demo.
It preserves all existing policy briefs, working papers, reports, authors, team profiles,
publications, projects, Spotlight videos, newsletters and PDF assets.

## Stack
- Static semantic **HTML5** and responsive **vanilla JavaScript** (modern browser APIs).
- **Tailwind CSS v4** with the official CLI build workflow (declared in `package.json`).
- Scoped CSS components in `css/*.css` where necessary for the established design.
- No React, jQuery, server-side application, or required backend to preview.

## Quick start — view right away
1. Extract the ZIP.
2. Open this folder in VS Code.
3. Start Live Server from the root `index.html`, **or** run:
   `python3 -m http.server 5500`
4. Visit `http://localhost:5500/index.html`.

**Don't open `index.html` directly as file://** — shared HTML fragments are fetched.

## Tailwind CSS — local, production-ready build
Requirements for rebuilding CSS: Node.js 20+ and npm.

```bash
npm install
npm run build:css
npm run check
```

The compiled `css/tailwind.css` is included and linked locally by the HTML pages, so the
site does not depend on the Tailwind browser CDN at runtime. The ZIP can be previewed
without installing npm packages. After `npm install`, `npm run build:css` regenerates the
stylesheet using the Tailwind v4 dependencies declared in `package.json`.

## Key structure
```
index.html                    Homepage (full-width hero, separate ticker)
navbar.html                   Shared navigation fragment
js/data.js                    Site navigation + existing datasets
js/navbar.js                  Shared navigation behavior
js/app.js                     Fragment loader/bootstrap for shared pages
js/homepage-redesign.js       Homepage video cards + preview + search icon
js/latest-news.js             RAPID News ticker data, hover-to-pause loop
css/homepage-redesign.css     Only homepage visual overrides/layout
css/latest-news.css           RAPID News ticker styles
css/tailwind.css              Precompiled Tailwind utility stylesheet
src/styles/tailwind.css       Tailwind v4 source / design tokens
assets/images/               All original RAPID images
policy-briefs/                Policy Brief archive and details
working-papers/               Working Paper archive and details
reports/                      Reports/Summaries archive and details
publications/                 Combined Publications page
rapid-projects/               Projects archive
our-team/                     Team archive and individual profiles
rapid-spotlight/              Video library
rapid-monthly-newsletter/     DISPATCH newsletter
docs/BACKEND_HANDOFF.md       Backend integration and acceptance criteria
docs/legacy/                  Older project handover notes
```

## Exactly what changed in this handover
- Hero spans **100% of the browser width** and uses a responsive **16:9 photo frame**.
- Hero photos fill the frame edge-to-edge with a controlled crop; the navy information
  panel remains separate below the image, with its full text and CTA available.
- The hero slider keeps the same 16:9 frame when switching between source images.
- Horizontal overflow is clipped without disabling normal vertical page scrolling.
- The Featured News area is slightly more compact while preserving its existing stories.
- The homepage navbar, ticker, publications, partners, Spotlight and inner-page content
  retain their existing structure and links.
- All HTML pages use the bundled Tailwind stylesheet locally; no browser CDN is required.

## Integration caution
Video items without an actual verified playback URL open an image preview;
do not claim playback works before adding verified URLs.
There is no backend API, search index, CMS, authentication or database in this archive.
See `docs/BACKEND_HANDOFF.md` before integrating.

## Tests
`npm run check` validates homepage mounts, hero sizing, local asset references, local
Tailwind loading and JavaScript syntax. A final browser walkthrough on the deployment
environment is still recommended.
