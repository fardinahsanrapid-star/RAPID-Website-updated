RAPID WEBSITE — AUTHOR LINKS & HOMEPAGE PUBLICATION NAVIGATION
===============================================================
This is the FULL website project. Open the extracted project root in VS Code,
start Live Server on index.html, and hard-refresh the browser.

WHAT'S NEW
- Author names on Policy Brief details and Working Paper details link to a
  dedicated on-site author publications page: authors/index.html?name=...
- Each author page shows Policy Briefs and Working Papers by that author.
- If a matching member exists in the 42-person RAPID Team directory, the author
  page offers an additional 'View Team Profile' link.
- Common published name variants are consolidated (e.g. Deen Islam/Md. Deen
  Islam and Mohammad Abdur Razzaque/M. A. Razzaque).
- On the homepage, all Policy Brief cover images and 'Read More' links now
  open their individual Policy Brief detail pages (not the old pop-up).
- On the homepage, all five Working Paper cover images now open their own
  Working Paper detail pages rather than opening the cover image file.

FILES CHANGED
index.html
js/section2.js
js/section4.js
js/policy-details.js
js/working-details.js
policy-briefs/details.html
working-papers/details.html
css/policy-detail.css

FILES ADDED
authors/index.html
js/author-directory.js
js/author-publications.js
css/author-publications.css
README_AUTHOR_NAVIGATION.txt

EXAMPLES
Homepage: index.html
Policy Brief details: policy-briefs/details.html?id=rap-002
Working Paper details: working-papers/details.html?id=wp-missing-revenues-june-2026
Author page: authors/index.html?name=mohammad%20abdur%20razzaque
Team Profile link shown on author page when a Team member matches.

NOTES
Existing Policy Brief and Working Paper content and covers have not been edited.
Existing Our Team, DISPATCH and other pages have not been redesigned.
There are 46 Policy Briefs and 7 Working Papers in the current input archive.
This package was statically checked and rendered in a browser DOM in memory.
A full local HTTP-server browser flow was blocked by the execution environment.
