RAPID Spotlight + Publications Navbar + Team Author Filtering Update
====================================================================
Source: RAPID_Updated_Full_Website(1).zip

1. Homepage: sections/section5.html is now the Featured + List Spotlight layout.
   It is slightly larger than the screenshot example and is mobile-responsive.
   It uses the original videos and existing modal; no motion ticker or looping animation.
   Card clicks show details; playback is unavailable until verified youtubeUrl values are
   added to js/data.js (the uploaded data currently has youtubeUrl: null for every video).

2. Spotlight page: rapid-spotlight/index.html now displays the original homepage
   lead layout (intro left, large featured video right), followed by the existing
   searchable video archive, without the formerly animated video marquee.

3. Publications navbar: removed redundant "All Publications" SUBMENU entry.
   The Publications top-level nav label STILL opens publications/index.html,
   while category links in the dropdown remain unchanged.

4. Authors directory AND Author dropdown options in combined Publications, Policy Briefs,
   Working Papers and Reports are restricted to names matched to the 42 RAPID Team
   records in js/team-data.js. Spelling aliases are normalized using author-directory.js.
   RAPID Team members link to their individual team profiles.
   Important: External coauthors are NOT removed from real paper metadata, bylines,
   free-text search, or individual non-team author's paper page. They are simply not
   misrepresented as RAPID Team authors in directories/filter options.

No other homepage sections or existing 42 member records are edited.

How to view: Extract the full ZIP and launch index.html through VS Code Live Server.
Spotlight path: rapid-spotlight/index.html
Publications path: publications/index.html
Author directory: authors/index.html
