# RAPID Team – Individual Member Profile Pages

This update adds one internal profile page design for **all 42 RAPID team members**, without replacing the existing Our Team grid layout, search, filters, colours, member names, or member photos.

## Preview with VS Code Live Server

Open this project folder in VS Code, run Live Server, and browse:

- Team directory: `our-team/index.html`
- Member example: `our-team/profile.html?id=team-02`
- Any other profile: `our-team/profile.html?id=team-01` through `team-42`

The browser should use a local web server. Do not open the pages using the `file://` protocol, because the shared navigation is loaded with `fetch()`.

## Which files changed?

- `js/team-data.js` — added stable `id` values for all 42 existing team members. All original photos, roles and groups were retained.
- `js/our-team.js` — image, name, external/profile icon, arrow button, and non-link areas of member cards now open the local member profile. Existing email and LinkedIn links retain their original purpose.
- `css/our-team.css` — tiny supplementary rules for clickable image/name links; existing grid visuals are retained.

## New files

- `our-team/profile.html` — one shared profile page for all 42 members.
- `css/team-profile.css` — minimal white and navy layout, based on the approved visual design.
- `js/team-profile.js` — dynamic profile loading, biography Read More and 7 working tabs.
- `js/team-profile-data.js` — additional verified biography, education, experience, and research data for selected members.

## How to add or edit a member's details

1. In `js/team-data.js`, find the member's `id`, e.g. `"id": "team-02"`.
2. Open `js/team-profile-data.js` and find the corresponding key (e.g. `"team-02"`).
3. Add or edit any of the supported optional fields in that record:
   - `affiliation`: plain text
   - `bio`: array of paragraphs
   - `education`: array of `{degree, subject, institution, country, year}` objects
   - `experience`, `research`, `membership`, `publication`, `award`: arrays of text
   - `resume`: fully qualified HTTP(S) URL for an actual resume
4. If a member does not have a record in `js/team-profile-data.js`, the page still loads with the original photo, name, role, available contact links and official RAPID profile link. Unverified information is intentionally not fabricated.

## Notes

- Profile links open inside the website in the same browser tab.
- The external `profile` field already present in `js/team-data.js` is preserved as an **Official RAPID Profile** link inside each member's local profile page.
- `email` and `linkedin` links are shown only when provided in the original data.
- Resume buttons are shown only when a real `resume` URL is entered. Otherwise, the verified original official-profile link is used (if available).
- Team member photographs were not edited or regenerated.
- Other website areas (Policy Briefs, DISPATCH, Working Papers, homepage and Projects) were not changed.
