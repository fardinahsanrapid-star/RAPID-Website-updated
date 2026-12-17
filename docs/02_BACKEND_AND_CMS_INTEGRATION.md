# 02 — Backend and CMS Integration Notes

## Current state
This is a **static frontend**. No backend framework, database, migrations, CMS admin, authentication, persistent newsletter submission, or API contract is present. Treat this directory as a visual/content reference for backend implementation.

## Recommended migration mapping
| Content or feature | Current source | Suggested backend ownership |
|---|---|---|
| Main navigation | `navbar.html`, `js/data.js` | Site settings / navigation entries |
| Policy briefs | `js/policy-archive-data.js`, `js/policy-brief-details-data.js` | Publications collection, stable IDs |
| Working papers | `js/working-paper-details-data.js` and archive scripts | Publications collection, stable IDs |
| Reports | `js/report-data.js` | Reports collection, document assets |
| Team & authors | `js/team-data.js`, `js/team-profile-data.js`, author directory scripts | People and authors relations |
| Projects | `js/projects.js` | Projects collection |
| Latest news | `js/latest-news.js`, homepage content | News/events collection |
| Newsletter PDFs | `RAPID_Newsletter_PDFs/`, `js/newsletter.js` | Newsletter collection + PDFs |
| Policies | `policies/index.html` | Optional CMS static/rich-text page |
| Contact | `contact/index.html` | Site settings: address/phone/email/map location |

## Suggested fields (design proposal, not existing API)
A publication record may contain: `id`, `title`, `type`, `summary`, `authors[]`, `publishedAt`, `coverImage`, `documentUrl`, `topics[]`, `status`, `externalUrl`. A newsletter may use `id`, `issueDate`, `coverImage`, `pdfUrl`, `description`.

## Migration order
1. Make a copy of the source and create a staging deployment.
2. Inventory JavaScript data objects and reconcile with official RAPID records.
3. Implement storage/asset upload with stable filenames or a URL mapping.
4. Create read-only APIs/CMS queries, replacing one frontend dataset at a time.
5. Preserve existing public URLs and publication detail IDs, or implement 301 redirects.
6. Wire newsletter subscriptions/forms only after backend, validation, abuse prevention, storage and consent requirements are agreed.
7. Regression-test mobile/desktop menus, filters, hero, hover effects, search, newsletter and all PDFs before release.

## Security / production checklist
- Validate and sanitize all user-controlled HTML and query parameters.
- Escape output and use content security controls suitable for Google Maps/video embeds.
- Apply server-side validation and abuse protections to future forms.
- Configure HTTPS, cache headers, MIME types, accessible routing/404 behavior.
- Verify external link targets and contact/map coordinates with RAPID.
- Obtain approvals for content and assets and any third-party analytics tracking.

## Important editorial note
The Policies page contains 13 policy *descriptions/summaries* as currently represented in this frontend; it does **not** bundle all separate full policy PDF documents. The missing-revenues news destination displays the already present homepage summary, not invented full proceedings. Both should be verified by the editorial owner before launch.
