# Backend developer handover

## Ground rules
This is a static-site handoff. Do not remove or rename `assets/` paths or
query-string `?id=` routes without providing a compatibility redirect layer.

## Routing
- `/index.html` homepage
- `/policy-briefs/index.html` and `/policy-briefs/details.html?id=...`
- `/working-papers/index.html` and `/working-papers/details.html?id=...`
- `/reports/index.html` and `/reports/details.html?id=...`
- `/publications/index.html` combined publication listing
- `/authors/index.html` team-aligned author list
- `/our-team/index.html`, `/our-team/profile.html?id=team-01`
- `/rapid-projects/index.html#rapid-001` etc.
- `/rapid-spotlight/index.html`, `/rapid-monthly-newsletter/index.html`

## Sources of truth
- `js/data.js`: shared navigation / videos and core site datasets.
- `js/policy-archive-data.js` and `js/policy-brief-details-data.js`: policy data.
- `js/working-paper-details-data.js`: working-paper data.
- `js/report-data.js`: reports and linked metadata.
- `js/team-data.js`, `js/team-profile-data.js`: team profiles.
- `js/latest-news.js`: ticker entries.
- `js/homepage-redesign.js`: homepage video feature and video modal.
If moving to a CMS, migrate these existing records first and preserve their identifiers.

## Homepage requirements
1. Hero and RAPID News full-bleed; other editorial cards remain centered.
2. The original `session-1.png` is 1600x679 (~2.36:1), **not exactly 16:9**.
   Preserve the entire image with `object-fit: contain`, accept subtle letterboxing;
   do not stretch or crop it, or replace it without approval.
3. Header remains ~70px desktop / 60px mobile; hero height is bounded
   by viewport height so the first fold includes the ticker where practical.
4. RAPID News is a sibling after the hero, not an absolutely positioned overlay.
5. Navbar must retain all real links and dropdowns; search icon leads to the
   existing publication search page, not a nonfunctional placeholder.
6. Follow reduced-motion settings for animated news/video hovers.
7. Preserve current project/author/detail navigation.

## Tailwind build
- Entry: `src/styles/tailwind.css`
- Output: `css/tailwind.css`
- Official `@tailwindcss/cli` / `tailwindcss` v4 dependencies declared in `package.json`.
- Development: `npm run watch:css`.
- Production: `npm run build:css`.
- Keep `css/homepage-redesign.css` scoped to `body[data-page="homepage-2026"]`
  when adding new selectors that could otherwise affect inner pages.

## Checks before launch
- Desktop viewports: 1920x1080, 1440x900, 1366x768, and short 1280x600.
- Tablet: 768x1024; phone: 390x844.
- Check no horizontal scroll, full hero photo visibility, ticker outside hero.
- Test dropdown navigation by mouse and keyboard; check mobile menu and search.
- Click publication, project, team/author, reports, and newsletter links.
- Open and dismiss Spotlight preview and verify Esc restores focus.
- Verify canonical URLs, SEO metadata, real video URLs and analytics
  with the deploying team before production.

## Asset policy
No new or fabricated project metadata, publication PDFs, staff identities,
event dates, or video playback URLs have been added.
The original meeting photo and all previously approved homepage images remain.
