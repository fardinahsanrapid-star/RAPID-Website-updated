# RAPID Website — Full Source Handover

**Release:** 2026-11-26 | **Package type:** complete static frontend + media/PDF assets + developer documentation.  
**Recipient:** backend / deployment developer.  
**Main entry point:** `index.html`.

## 1. What you are receiving
The package includes **all files from the latest approved 2026-11-26 full archive**, plus a small compatibility fix for an existing missing news destination, more precise automated checks, and documentation. It is **not** a frontend-to-backend conversion and does not contain a functioning CMS, API, database, server or user administration system.

### Implementation snapshot
- Responsive HTML, Tailwind CSS v4 compiled locally, vanilla JavaScript, scoped CSS components.
- Shared nav: `navbar.html`, `navbar.js`, `js/navbar.js`, `js/app.js`, `js/data.js`.
- Content datasets in `js/*.js`; publication detail pages use query-string IDs.
- Original `assets/`, `images/`, `RAPID_Newsletter_PDFs/` are included without deliberate resizing or exclusion.
- Frontend design is intended to be preserved when integrating a backend.

## 2. Start locally

```bash
# In this directory (RAPID Website/)
python -m http.server 5500
# Open http://localhost:5500/index.html
```

Or open `index.html` with VS Code **Live Server**. A web server is necessary: fragment loading may fail from `file://`.

### Edit/build CSS (only if changing styles)
```bash
npm install
npm run build:css
npm run check
```

Node.js 20+ is recommended; compiled `css/tailwind.css` is already included. Do not run the CSS build unless you need to change the styles, and review any large generated CSS diff before committing it.

## 3. Approved UI scope
- RAPID Profile menu order: **RAPID At a Glance → Our Team → Policies → Contact Us**.
- Policies: 13 expanded policy summaries, no separate Read More buttons.
- Contact Us: left contact panel + Google Maps iframe on the right; accurate building pin **must be visually verified**.
- Publications: clicking **Publications** opens the full archive; separate chevron opens Policy Briefs, Working Papers, Reports/Summaries; there is no redundant "All Publications" dropdown item.
- Policy Briefs / Working Papers: original hero covers preserved; `js/rapid-archive-gap.js` adjusts spacing beneath the sticky navbar.
- RAPID Webinars redesign **was deferred** and is not part of this release.

## 4. Navigation and backend integration
Read these in order:
1. [`docs/01_ARCHITECTURE_AND_ROUTES.md`](docs/01_ARCHITECTURE_AND_ROUTES.md) — route map and dependencies.
2. [`docs/02_BACKEND_AND_CMS_INTEGRATION.md`](docs/02_BACKEND_AND_CMS_INTEGRATION.md) — data boundaries, integration sequencing, content risks.
3. [`docs/03_QA_AND_RELEASE.md`](docs/03_QA_AND_RELEASE.md) — automated tests and manual launch checklist.
4. [`docs/04_CHANGELOG.md`](docs/04_CHANGELOG.md) — delivery differences from the input archive.
5. [`docs/ASSET_MANIFEST_SHA256.csv`](docs/ASSET_MANIFEST_SHA256.csv) — file inventory and integrity hashes.

## 5. Important constraints for the backend developer
- Preserve paths and case, including names with spaces; links to PDFs and images rely on them.
- Preserve existing `?id=` slug behavior until redirects or a routing adapter are implemented.
- Do **not** edit or remove approved design, responsive hover interactions, navbar glass effects or original cover imagery as a side effect of integration.
- If migrating hardcoded datasets into database records, preserve original IDs and URLs and test sort/filter/search.
- Google Maps is embedded; it may be blocked by network/privacy restrictions, and its pin precision is not guaranteed by query-string address alone.
- Newsletter subscription UI is a frontend surface, not confirmation of a connected mailing-list backend.
- Review security, forms, contact details, metadata/SEO and external embeds with the owner prior to production.

## 6. Verification
From the project directory, run `npm run check`. This validates local HTML references and JS syntax. **It is not a replacement for desktop/mobile browser testing.** See release QA file for check status and limitations.

## 7. How to hand this over
Send this **one complete ZIP archive**. The receiving developer extracts the `RAPID Website` folder, starts a local server, reads the docs above, and runs the check. All source files and assets remain together; no patch-merge or multipart extraction is required.
