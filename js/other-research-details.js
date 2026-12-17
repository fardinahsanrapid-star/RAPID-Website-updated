(function () {
  'use strict';

  const get = name => document.getElementById('or-' + name);
  const id = new URLSearchParams(location.search).get('id');
  const item = window.RAPID_OTHER_RESEARCH?.find(publication => publication.id === id);
  if (!item) {
    document.title = 'Publication not found | RAPID';
    get('missing').hidden = false;
    return;
  }

  document.title = item.title + ' | RAPID';
  for (const [name, value] of Object.entries({
    title: item.title, crumb: item.title, type: item.type, summary: item.summary,
    authors: item.authors, date: item.date
  })) {
    if (!value) continue;
    const node = get(name);
    node.textContent = value;
    node.hidden = false;
  }
  get('divider').hidden = false;

  if (item.cover) {
    get('cover').src = item.cover;
    get('cover-wrap').hidden = false;
  } else {
    get('hero').classList.add('or-no-cover');
  }
  const source = get('original');
  source.href = item.href;
  if (item.href.startsWith('https://')) {
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.setAttribute('aria-label', 'Open original source (opens in a new tab)');
  } else {
    source.textContent = 'Visit the journal';
  }

  for (const [label, value] of [['Type', item.type], ['Topic', item.topic],
      ['Author', item.authors], ['Published', item.date]]) {
    if (!value) continue;
    const group = document.createElement('div');
    const name = document.createElement('dt');
    const text = document.createElement('dd');
    name.textContent = label;
    text.textContent = value;
    group.append(name, text);
    get('about').append(group);
  }

  if (item.pdf) {
    const open = get('view-pdf');
    get('download').href = item.pdf;
    open.hidden = false;
    open.addEventListener('click', () => {
      if (get('pdf').hidden) {
        const viewer = document.createElement('iframe');
        viewer.title = item.title + ' — full publication PDF';
        viewer.src = item.pdf;
        get('document').append(viewer);
        get('pdf').hidden = false;
        open.setAttribute('aria-expanded', 'true');
      }
      get('pdf-heading').focus();
    });
  }

  get('detail').hidden = false;
})();
