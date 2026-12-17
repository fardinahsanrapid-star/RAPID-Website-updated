/* Links any policy-brief/working-paper author to their own on-site publications page.
   Name variants are grouped only when they clearly refer to the same author. */
(function () {
  'use strict';
  function simple(name) {
    return String(name || '').normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/^(?:dr|prof|professor)\.?\s+/g, '')
      .replace(/[’']/g, '')
      .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  }

  const aliases = {
    'mohammad a razzaque': 'mohammad abdur razzaque',
    'm a razzaque': 'mohammad abdur razzaque',
    'm abdur razzaque': 'mohammad abdur razzaque',
    'md deen islam': 'md deen islam',
    'deen islam': 'md deen islam',
    'm abu eusuf': 'abu eusuf',
    'abu eusuf': 'abu eusuf',
    'md jillur rahman': 'jillur rahman',
    'jillur rahman': 'jillur rahman',
    'rakin zaman': 'rakin uz zaman',
    'rakin uz zaman': 'rakin uz zaman',
    'md khademul islam chowdhury': 'khademul islam chowdhury',
    'khademul i chowdhury': 'khademul islam chowdhury'
  };
  const normalize = name => aliases[simple(name)] || simple(name);
  const onSiteAuthorURL = name => './authors/index.html?name=' + encodeURIComponent(normalize(name));

  // Profile IDs are matched against the original user-provided Team directory.
  function memberFor(name) {
    const key = normalize(name);
    return (window.RAPID_TEAM_MEMBERS || []).find(person => normalize(person.name) === key) || null;
  }

  const destinationFor = name => { const member=memberFor(name); return member ? './our-team/profile.html?id=' + encodeURIComponent(member.id) : onSiteAuthorURL(name); };
  // Show only named RAPID Team members in Author directory and author FILTER dropdowns.
  // Non-team coauthors remain correctly credited in each original publication.
  function teamAuthorOptions(authorNames) {
    const members = new Map();
    (authorNames || []).forEach(author => {
      const member = memberFor(author);
      if(member) members.set(member.id, { value: normalize(member.name), label: member.name, id: member.id });
    });
    return [...members.values()].sort((a,b) => a.label.localeCompare(b.label));
  }

  function render(containerId, names, emptyText) {
    const host = document.getElementById(containerId);
    if (!host) return;
    host.replaceChildren();
    const filtered = Array.isArray(names) ? names.filter(n => typeof n === 'string' && n.trim()) : [];
    if (!filtered.length) { host.textContent = emptyText || 'See publication'; return; }
    filtered.forEach((name, i) => {
      if (i) host.append(document.createTextNode(', '));
      const link = document.createElement('a');
      link.className = 'rapid-author-link';
      link.href = destinationFor(name);
      link.textContent = name;
      link.title = memberFor(name) ? `View RAPID team profile of ${name}` : `View publications by ${name}`;
      host.append(link);
    });
  }

  window.RAPID_AUTHOR_DIRECTORY = { normalize, onSiteAuthorURL, memberFor, destinationFor, teamAuthorOptions, render };
})();
