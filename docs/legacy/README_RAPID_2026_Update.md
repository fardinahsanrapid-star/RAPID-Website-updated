# RAPID Website – November 2026 Update

The original website was edited in place. Section 1, Policy Brief listing, Working Paper listing, Team filters, author data, and existing publication cover files were retained.

## New routes
- `/publications/index.html`: combined listing. Only here does the `Category` dropdown appear.
- `/reports/index.html`: reports/summaries listing, no Category dropdown.
- `/reports/details.html?id=rep-jobless-growth` and other report IDs: detail pages based on the Policy Brief layout.

## Homepage
- `sections/reports-summaries.html` is mounted immediately after the Latest News ticker, before Section 2 Policy Briefs.
- Data: `js/report-data.js`; module: `js/reports-home.js`; styles: `css/reports-home.css`.
- The user-approved 1 featured + 4 compact card design is used, without the bottom full-width card.
- Working Paper entries in the homepage Reports section link to their ORIGINAL Working Paper detail pages, not duplicate content.

## Publications navbar
- Clicking the **Publications** label opens all categories on `/publications/index.html`.
- Dropdown **Policy Briefs** and **Working Papers** still open their old pages with existing filters and without a Category filter.
- Dropdown **Reports / Summaries** opens the new archive.

## Team and authors
- The large round arrow was removed from Team cards. Photograph, name, external icon and clicking the rest of a card continue to navigate to that person's profile.
- Author links from Policy Brief and Working Paper detail pages lead DIRECTLY to a matching team member's `our-team/profile.html?id=...` page.
- If an author is not in the 42-person Team data, links continue to their original on-site publications listing instead.

## Report data limitations
- Cropped originals of the three report covers were obtained from the RAPID screenshot supplied by the user, not invented covers.
- Research-report original PDFs were not supplied. The website links to verified official RAPID project/archive pages, clearly labelled as source pages, never as downloadable PDF files.
- Beyond Jobless Growth original report date is not verified; it is intentionally shown as such. Missing report authors are also not invented.
- The summary and report listing are limited to the six publications visible in the user-provided screenshot; it is not claimed to be RAPID's complete historical archive.

## Test
Open `index.html` through VS Code Live Server (not file://), then check Homepage, Publications, category filter, Reports detail, Policy Brief/Working Paper author links, and Team cards.
