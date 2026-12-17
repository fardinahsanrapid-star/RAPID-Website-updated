RAPID WORKING PAPERS — matching Policy Brief website layout

Scope: The seven Working Papers already present in the uploaded website.

New files:
  working-papers/details.html
  js/working-paper-details-data.js
  js/working-archive.js
  js/working-details.js
  css/working-detail.css

Changed existing file:
  working-papers/index.html

The Policy Brief pages, Team pages, Homepage and all other assets have been preserved.

Features:
  Working Papers listing: search, year, author, sort, matching 3-column cards.
  Clicking a card or View publication opens its dynamic detail page.
  Details: author/date, abstract or overview, verified key findings, source-backed
  section summaries if available, right-hand TOC, related papers, Share, Save,
  original PDF/open file links, and mobile-responsive layout.

Source limitations:
  Five recent PDFs are hosted on Google Drive and could not be read in full here.
  Their public RAPID archive links are included; online text is an overview only.
  January 2026 and January 2023 papers have direct public PDFs and more detail.
  The original 7 covers and catalog titles are unchanged.
  To add more full online text, edit js/working-paper-details-data.js sections.

How to view:
  Start a local web server (such as VS Code Live Server).
  Open working-papers/index.html and click a working paper.

Do not open index.html using file:// because the navbar is loaded with fetch().
