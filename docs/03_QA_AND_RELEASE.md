# 03 — QA Report and Release Checklist

## Automated verification — PASS
Run from the `RAPID Website` directory:

```sh
npm run check
```

**Observed result on 26 November 2026:**
`PASS: 39 HTML files, 39 JavaScript files, and 502 local references checked.`

Validator checks: available local assets in full HTML pages, key homepage markup/mount order, compiled Tailwind CSS, standalone JavaScript syntax, Publications main link / submenu, RAPID Profile order. A missing homepage news destination from the input archive was supplied as a minimal source-backed event-summary page before this check.

## Archive QA — performed after ZIP creation
The final release archive is checked with Python `ZipFile.testzip()` and the file count recorded in release metadata.

## Browser verification — NOT COMPLETED
Automated Chromium navigation to the local preview server was blocked by the execution environment (`net::ERR_BLOCKED_BY_ADMINISTRATOR`). This is a tooling restriction; it is **not** a verified browser pass or evidence that browser rendering is correct. The backend developer must perform this test on the extracted package.

## Manual acceptance checklist before deployment
- [ ] `index.html` loads over local HTTP with all homepage sections and ticker.
- [ ] RAPID Profile dropdown desktop/mobile order is correct and four links work.
- [ ] Publications label opens `/publications/index.html`; chevron opens category menu; "All Publications" item absent.
- [ ] Policies shows 13 complete displayed policy descriptions and headings; no additional PDF Read More links.
- [ ] Contact details match official RAPID records; map loads and pin marks correct building (not just Gulshan 2).
- [ ] Policy Briefs and Working Papers: no gap between navbar and banner at 1440px and 390px; covers are not cropped or altered unexpectedly.
- [ ] Hover animations, keyboard navigation, focus styles, reduced-motion behavior and responsive cards function.
- [ ] Every publication detail page, author profile, project anchor, newsletter PDF and Spotlight video resolves correctly.
- [ ] News event detail page summary approved as an interim page or replaced with complete RAPID-supplied article.
- [ ] Browser console contains no uncaught JavaScript errors or failed local assets.
- [ ] Test mobile 390×844, tablet 768×1024, desktop 1440×900 and 1920×1080.
- [ ] Confirm HTTPS, SEO metadata, analytics consent, caching, redirects and all future form/API behavior before production.

## Known constraints
- This is a full static frontend delivery, not a working backend/CMS.
- Third-party embedded map and external video links require network access.
- Address-based Google Maps embed does not prove the precise office pin is correct.
- The policy descriptions are reproduced from the prior project; editorial verification against current official policies is a separate task.
- RAPID Webinars was explicitly deferred and is not implemented here.
