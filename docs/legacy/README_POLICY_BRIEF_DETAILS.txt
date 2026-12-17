RAPID Policy Brief detail pages update

Included files:
- policy-briefs/details.html: one reusable detail-page template. Every publication has its own URL through ?id=rap-001 ... rap-046.
- js/policy-brief-details-data.js: concise publication overviews and author metadata.
- js/policy-details.js: detail-page renderer and embedded PDF viewer.
- js/policy-archive.js: archive cards now open the local RAPID detail page instead of sending visitors directly to a PDF/Drive page.

The existing archive data, card ordering, cover images, filters, search and pagination are preserved.

PDF display:
- PDFs hosted directly on RAPID or partner websites are embedded in the RAPID page.
- Google Drive-hosted PDFs are embedded through their preview frame. Visitors remain on the RAPID website and do not navigate to Drive, although Drive remains the underlying file host for those specific PDFs.
- To remove Drive as the file host entirely, the original PDFs must be downloaded and uploaded to RAPID's own assets/pdfs folder, then the PDF URLs updated.

Accuracy notes for the site owner (not displayed to public visitors):
- Author names are shown only where they could be verified in the accessible PDF text or an official RAPID publication announcement. Where unavailable, the page directs visitors to the publication PDF rather than guessing.
- January 2026: the supplied cover/linked PDF title differs from the headline currently shown in RAPID’s archive listing. Confirm which headline RAPID wants to publish.
- March 2025 urban-poverty record: the archive title differs from the title printed inside its linked PDF. The archive title is retained on the page.
- September 2024 agricultural-export record: the supplied cover/archive date differs from the linked PDF’s printed year (May 2023). Confirm the intended publication date/PDF before final public release.

Installation:
Merge the updated project folder into your website root. The changed archive script replaces js/policy-archive.js. The new details page and two new JavaScript files must keep the paths shown above. Run the site through VS Code Live Server or a web server, not file://.
