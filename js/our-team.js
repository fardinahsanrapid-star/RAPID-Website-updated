"use strict";

const TEAM_MEMBERS = Array.isArray(window.RAPID_TEAM_MEMBERS)
  ? window.RAPID_TEAM_MEMBERS
  : [];

const teamGrid = document.getElementById("team-grid");
const teamEmpty = document.getElementById("team-empty");
const teamSearch = document.getElementById("team-search");

const ICONS = {
  email: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M4 6h16v12H4z"></path>
      <path d="m4 8 8 6 8-6"></path>
    </svg>
  `,
  linkedin: `
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.94 8.5A1.44 1.44 0 1 1 6.93 5.62a1.44 1.44 0 0 1 .01 2.88ZM5.7 9.8h2.48V18H5.7V9.8Zm4.02 0h2.38v1.12h.03c.33-.63 1.14-1.3 2.35-1.3 2.51 0 2.97 1.65 2.97 3.8V18h-2.48v-4.02c0-.96-.02-2.2-1.34-2.2-1.34 0-1.55 1.05-1.55 2.13V18H9.72V9.8Z"/>
    </svg>
  `,
  external: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M14 4h6v6"></path>
      <path d="M10 14 20 4"></path>
      <path d="M20 14v6H4V4h6"></path>
    </svg>
  `,
  arrow: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 12h14"></path>
      <path d="m12 5 7 7-7 7"></path>
    </svg>
  `
};

function safeText(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getEmailHref(email) {
  if (!email) return "";
  const clean = String(email).trim();
  return clean.startsWith("mailto:") ? clean : `mailto:${clean}`;
}

function getMatchingMembers() {
  const keyword = teamSearch.value.trim().toLowerCase();

  return TEAM_MEMBERS.filter((member) => {
    const haystack = `${member.name || ""} ${member.role || ""}`.toLowerCase();
    return haystack.includes(keyword);
  });
}

function iconLink({ href, label, icon, disabled = false, newTab = false }) {
  if (disabled || !href) {
    return `<span class="team-icon is-disabled" aria-hidden="true">${icon}</span>`;
  }

  const targetAttrs = newTab
    ? ` target="_blank" rel="noopener noreferrer"`
    : "";

  return `
    <a class="team-icon" href="${safeText(href)}" aria-label="${safeText(label)}"${targetAttrs}>
      ${icon}
    </a>
  `;
}

function buildCard(member) {
  const emailHref = getEmailHref(member.email || "");
  const linkedinHref = member.linkedin || "";
  const profileHref = `./our-team/profile.html?id=${encodeURIComponent(member.id)}`;

  return `
    <article class="team-card" data-member-id="${safeText(member.id)}">
      <div class="team-card__media">
        <div class="team-card__image-shell">
          <a class="team-card__portrait-link" href="${safeText(profileHref)}" aria-label="View profile of ${safeText(member.name || 'member')}">
          <img
            class="team-card__image"
            src="${safeText(member.photo || "")}"
            alt="${safeText(member.name || "Team member")}"
            loading="lazy"
            decoding="async"
          />
          </a>
        </div>
      </div>

      <div class="team-card__body">
        <h2 class="team-card__name"><a class="team-card__name-link" href="${safeText(profileHref)}">${safeText(member.name || "")}</a></h2>
        <p class="team-card__role">${safeText(member.role || "")}</p>
        <span class="team-card__rule"></span>

        <div class="team-card__footer">
          <div class="team-card__links">
            ${iconLink({
    href: emailHref,
    label: `Email ${member.name || "member"}`,
    icon: ICONS.email
  })}
            ${iconLink({
    href: linkedinHref,
    label: `LinkedIn of ${member.name || "member"}`,
    icon: ICONS.linkedin,
    newTab: true
  })}
            ${iconLink({
    href: profileHref,
    label: `Profile of ${member.name || "member"}`,
    icon: ICONS.external,
    newTab: false
  })}
          </div>

        </div>
      </div>
    </article>
  `;
}

function renderTeam() {
  const members = getMatchingMembers();

  if (!members.length) {
    teamGrid.innerHTML = "";
    teamEmpty.hidden = false;
    return;
  }

  teamEmpty.hidden = true;
  teamGrid.innerHTML = members.map(buildCard).join("");
}

teamSearch.addEventListener("input", renderTeam);

renderTeam();
// Open a member profile when a visitor clicks elsewhere on the card.
teamGrid?.addEventListener("click", (event) => {
  if (event.target.closest("a,button")) return;
  const card = event.target.closest(".team-card");
  const memberId = card?.dataset.memberId;
  if (memberId) window.location.href = `./our-team/profile.html?id=${encodeURIComponent(memberId)}`;
});
