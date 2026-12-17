# 04 — Release Change Log

## Features already present in the 2026-11-26 full project
- RAPID Profile pages: At a Glance, Policies, Contact Us, plus existing Our Team.
- Policies displayed as 13 expanded sections without additional Read More links.
- Contact page with contact information and embedded Google Maps.
- Publications main link directs to the combined archive while chevron opens categories.
- Removed redundant All Publications submenu item.
- Archive banner spacing helper added to Policy Briefs and Working Papers; original cover artwork retained.

## Additional changes in this professional handoff packaging
- Added `README_FOR_BACKEND_DEVELOPER.md`.
- Added developer docs for architecture, backend integration, release tests and this change log.
- Added file inventory with SHA-256 hashes for handoff integrity.
- Added minimal `news/missing-revenues-bangladesh/index.html` based exclusively on content already present in `homepage.html`, fixing 3 references to a missing local destination. This is an event summary, not a fabricated full article.
- Updated one outdated assertion in `scripts/verify-project.mjs` to validate the currently approved split Publications control and RAPID Profile menu.
- Existing image/PDF assets, styling, archive pages, navbar and content datasets were otherwise retained.

## Deferred / out-of-scope
- RAPID Webinars page redesign and navigation integration (user deferred).
- A live backend/API/CMS, email subscription service, analytics or production hosting.
- CMS editorial verification of every policy and live map pin.
