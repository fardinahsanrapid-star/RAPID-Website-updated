/* One local profile template, shared by all 42 RAPID team members. */
(function () {
  'use strict';
  const memberList = Array.isArray(window.RAPID_TEAM_MEMBERS) ? window.RAPID_TEAM_MEMBERS : [];
  const profileRecords = window.RAPID_TEAM_PROFILE_DATA || {};
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);

  const ICONS = {
    education: '<path d="m2 10 10-6 10 6-10 6-10-6ZM6 12v6c3 2 9 2 12 0v-6M22 10v6"/>',
    research: '<path d="m5 21 7-7M14 2l8 8M9 7l8 8M14 2l-5 5 8 8 5-5-8-8ZM3 21h11"/>',
    publication: '<path d="M12 7c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V6c-3-1-6-1-9 1ZM12 7v14"/>',
    contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7M7 7v.2M11 17v-7m0 3a3 3 0 0 1 6 0v4"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6ZM14 2v6h6M8 13h8M8 17h8"/>',
    building: '<path d="M2 10 12 4l10 6M4 11v9M9 11v9M15 11v9M20 11v9M2 21h20"/>'
  };
  const svg = (name, extra = '') => `<svg ${extra} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

  const SECTIONS = [
    ['education', 'Education'],
    ['research', 'Research Activities'],
    ['publication', 'Publication'],
    ['contact', 'Contact']
  ];
  const allowedUrl = value => {
    try {
      const parsed = new URL(String(value || '').trim(), document.baseURI);
      return ['https:', 'http:'].includes(parsed.protocol) ? parsed.href : '';
    } catch (_) { return ''; }
  };
  const getEmail = value => {
    const email = String(value || '').trim().replace(/^mailto:/i, '');
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : '';
  };
  const unavailable = label => `<p class="rapid-profile-empty">${esc(label)} details have not been added for this member yet.</p>`;
  let currentMember = null;
  let currentDetails = {};
  let currentTab = 'education';
  let expandedBio = false;

  function renderBiography() {
    const el = $('profile-biography');
    const more = $('profile-read-more');
    if (!el || !more) return;
    const paras = Array.isArray(currentDetails.bio) ? currentDetails.bio.filter(Boolean) : [];
    if (!paras.length) {
      el.innerHTML = '<p>Biography details have not yet been added to this profile.</p>';
      more.hidden = true;
      return;
    }
    const text = paras.join('\n\n');
    const shouldTruncate = text.length > 360;
    const shortText = shouldTruncate ? `${text.slice(0, 355).trimEnd()}…` : text;
    const display = expandedBio || !shouldTruncate ? text : shortText;
    el.innerHTML = display.split('\n\n').map(part => `<p>${esc(part)}</p>`).join('');
    more.hidden = !shouldTruncate;
    more.innerHTML = expandedBio ? 'Read less <span aria-hidden="true">⌃</span>' : 'Read more <span aria-hidden="true">›</span>';
    more.setAttribute('aria-expanded', String(expandedBio));
  }

  function actions() {
    const links = [];
    const email = getEmail(currentMember.email);
    const linkedin = allowedUrl(currentMember.linkedin);
    if (email) links.push(`<a class="rapid-profile-button" href="mailto:${esc(email)}">${svg('email')} Email</a>`);
    if (linkedin) links.push(`<a class="rapid-profile-button" href="${esc(linkedin)}" target="_blank" rel="noopener noreferrer">${svg('linkedin')} LinkedIn</a>`);
    $('profile-actions').innerHTML = links.join('');
  }

  function education() {
    const degrees = Array.isArray(currentDetails.education) ? currentDetails.education : [];
    if (!degrees.length) return unavailable('Education');
    return `<div class="rapid-profile-table-scroll"><table class="rapid-profile-education-table">
      <thead><tr><th>Degree Name</th><th>Group/Major Subject</th><th>Board/Institute</th><th>Country</th><th>Passing Year</th></tr></thead>
      <tbody>${degrees.map(d => `<tr><td>${esc(d.degree || '—')}</td><td>${esc(d.subject || '—')}</td><td>${esc(d.institution || '—')}</td><td>${esc(d.country || '—')}</td><td>${esc(d.year || '—')}</td></tr>`).join('')}</tbody>
    </table></div>`;
  }

  function renderList(key, label) {
    const entries = Array.isArray(currentDetails[key])
      ? currentDetails[key].filter(Boolean)
      : [];

    // Only Publication uses the compact document-row design.
    // All other tabs keep their existing list formatting.
    if (key === 'publication') {
      const indexUrl = allowedUrl(currentDetails.publicationIndexUrl);
      if (!entries.length && !indexUrl) return unavailable(label);

      const rows = entries.map(item => {
        const record = typeof item === 'string' ? { title: item } : item;
        const title = esc(record.title || 'Untitled publication');
        const publisher = record.publisher ? esc(record.publisher) : '';
        const year = record.year ? esc(record.year) : '';
        const url = allowedUrl(record.url);
        const meta = [publisher, year].filter(Boolean).join(' <span aria-hidden="true">·</span> ');
        const action = url
          ? `<a class="rapid-publication-action" href="${esc(url)}" target="_blank" rel="noopener noreferrer">View publication <span aria-hidden="true">↗</span></a>`
          : `<span class="rapid-publication-action is-disabled" title="Publication link not added" aria-disabled="true">Link pending</span>`;
        return `
          <li class="rapid-publication-row">
            <span class="rapid-publication-icon" aria-hidden="true">${svg('file')}</span>
            <div class="rapid-publication-information">
              <strong class="rapid-publication-title">${title}</strong>
              ${meta ? `<small class="rapid-publication-details">${meta}</small>` : ''}
            </div>
            ${action}
          </li>`;
      }).join('');

      const allLink = indexUrl
        ? `<a class="rapid-all-publications" href="${esc(indexUrl)}" target="_blank" rel="noopener noreferrer">View all publications on LinkedIn ↗</a>`
        : '';

      return `${rows ? `<ul class="rapid-publications-rows">${rows}</ul>` : ''}${allLink}`;
    }

    if (!entries.length) return unavailable(label);
    return `<ul class="rapid-profile-list">${entries.map(item => {
      if (typeof item === 'string') return `<li>${esc(item)}</li>`;
      const title = esc(item.title || 'Untitled');
      const url = allowedUrl(item.url);
      return `<li>${url
        ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`
        : title}</li>`;
    }).join('')}</ul>`;
  }

  function contact() {
    const email = getEmail(currentMember.email);
    const linkedin = allowedUrl(currentMember.linkedin);
    const entries = [
      email ? `<div><dt>Email</dt><dd><a href="mailto:${esc(email)}">${esc(email)}</a></dd></div>` : '',
      linkedin ? `<div><dt>LinkedIn</dt><dd><a href="${esc(linkedin)}" target="_blank" rel="noopener noreferrer">View LinkedIn profile ↗</a></dd></div>` : '',
    ].filter(Boolean);
    return entries.length ? `<dl class="rapid-profile-contact-list">${entries.join('')}</dl>` : unavailable('Contact');
  }

  function renderTab(key) {
    currentTab = key;
    const label = SECTIONS.find(([id]) => id === key)?.[1] || 'Education';
    $('profile-tabs').querySelectorAll('[role="tab"]').forEach(tab => {
      const selected = tab.dataset.tab === key;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    const panel = $('profile-tab-panel');
    const html = key === 'education' ? education() :
      key === 'contact' ? contact() : renderList(key, label);
    panel.setAttribute('aria-labelledby', `rapid-tab-${key}`);
    panel.innerHTML = `<h2>${label}</h2>${html}`;
  }

  function makeTabs() {
    const tabs = $('profile-tabs');
    tabs.innerHTML = SECTIONS.map(([key, title]) => `<button type="button" id="rapid-tab-${key}" class="rapid-profile-tab" data-tab="${key}" role="tab" aria-controls="profile-tab-panel" aria-selected="false" tabindex="-1">${svg(key)}<span>${title}</span></button>`).join('');
    tabs.addEventListener('click', e => {
      const tab = e.target.closest('[data-tab]');
      if (tab) renderTab(tab.dataset.tab);
    });
    tabs.addEventListener('keydown', e => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
      const buttons = [...tabs.querySelectorAll('[data-tab]')];
      const old = buttons.findIndex(button => button.dataset.tab === currentTab);
      let next = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1 :
        (old + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
      e.preventDefault();
      renderTab(buttons[next].dataset.tab);
      buttons[next].focus();
    });
    renderTab('education');
  }

  function init() {
    const id = new URLSearchParams(window.location.search).get('id');
    currentMember = memberList.find(member => member.id === id);
    if (!currentMember) { $('profile-not-found').hidden = false; return; }
    currentDetails = profileRecords[id] || {};
    $('profile-article').hidden = false;
    document.title = `${currentMember.name} | RAPID Team`;
    $('profile-breadcrumb-name').textContent = currentMember.name;
    $('profile-name').textContent = currentMember.name;
    $('profile-role').textContent = currentMember.role || 'Team Member';
    const affiliation = $('profile-affiliation');
    if (currentDetails.affiliation) {
      affiliation.hidden = false;
      affiliation.innerHTML = `${svg('building')} <span>${esc(currentDetails.affiliation)}</span>`;
    } else {
      affiliation.hidden = false;
      affiliation.innerHTML = `${svg('building')} <span>Research and Policy Integration for Development (RAPID)</span>`;
    }
    const photo = $('profile-photo');
    photo.src = currentMember.photo || '';
    photo.alt = `Portrait of ${currentMember.name}`;
    expandedBio = false;
    renderBiography();
    $('profile-read-more').addEventListener('click', () => { expandedBio = !expandedBio; renderBiography(); });
    actions();
    makeTabs();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
