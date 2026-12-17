RAPID Homepage — New Editorial Design
===================================
Source: RAPID_Updated_Full_Website(2).zip (user upload)

HOW TO VIEW
1. Extract the full website ZIP.
2. Open the RAPID_Updated_Full_Website folder in VS Code.
3. Run Live Server from index.html. Do not use file:// because the existing navbar and news ticker are fetched as fragments.

WHAT CHANGED
- index.html: new homepage only; existing internal pages remain as supplied.
- css/homepage-redesign.css: homepage-only responsive layout and hover styles.
- js/homepage-redesign.js: one featured Spotlight video plus four small videos, with a working preview modal.
- assets/images/home-spotlight-featured.jpg: crop from user-approved homepage screenshot.
- assets/images/home-video-validation.jpg: crop from user-supplied workshop screenshot.
- assets/images/home-video-inception.jpg: crop from user-supplied inception screenshot.
- sections/latest-news.html: changed fixed ticker label to RAPID News.
- js/latest-news.js: replaced broken placeholder PDF path with valid existing site route.
- js/projects.js: added project anchor IDs so homepage project links jump to the corresponding entries.
- js/data.js: fixed existing Nobel thumbnail path from img-47.webp to actual img-47.png.

LAYOUT
- Top: original RAPID meeting photo, navy banner, RAPID News ticker.
- Next: original Policy Brief Alert poster + Staff of the Month + Nobel Prize thumbnail.
- Next: Latest Publications (actual policy brief, working paper, report covers) + RAPID Projects (real project names / commissioners).
- Bottom: RAPID Spotlight — one large featured thumbnail + four smaller thumbnail videos, no Our Impact box.

IMPORTANT
- The supplied website data do not include verified YouTube video playback URLs; modal shows the original preview and explanatory message. To enable playback, put real youtubeUrl values into js/homepage-redesign.js for its three custom thumbnails and js/data.js for the other videos.
- Three cropped screenshot-based video thumbnails are limited by the original screenshot resolution; they were not generated or face-retouched.
- The source ZIP's other sections and subpages are preserved. Reports/Summaries can still be opened via Publications > Reports / Summaries.

FILES TO COPY FOR PATCH-ONLY ZIP
Copy the patch ZIP contents into the root of RAPID_Updated_Full_Website, keeping folders/relative paths and allowing replacement of same-name files.
LATEST HERO FIT UPDATE — 21 NOVEMBER 2026
----------------------------------------
- The hero keeps its original vertical order: full-width photo first, separate navy text panel directly below.
- On desktop, the photo and the complete navy text/CTA panel are fitted into the first viewport below the navbar, so users do not need to scroll just to see the hero text.
- The photo remains edge-to-edge with no side gaps. A controlled object-fit crop is necessary to fit the available height; the navy panel is not moved beside the image.
- Normal page scrolling continues below the hero for the rest of the homepage.
- Tablet and mobile keep the responsive 16:9 photo frame and natural vertical page flow.

