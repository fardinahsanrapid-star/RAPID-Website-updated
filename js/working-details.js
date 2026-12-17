(function () {
  'use strict';

  const get = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);

  function safeHttp(url) {
    try {
      const parsed = new URL(String(url || ''), window.location.href);
      return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : '';
    } catch (_) { return ''; }
  }
  function driveFileId(url) {
    const match = String(url || '').match(/drive\.google\.com\/file\/d\/([^/]+)/i);
    return match ? match[1] : '';
  }
  function downloadUrl(url) {
    const id = driveFileId(url);
    return id ? `https://drive.google.com/uc?export=download&id=${id}` : safeHttp(url);
  }
  function setText(id, value) {
    const node = get(id);
    if (node) node.textContent = value || '';
  }

  // Article text is rendered as native website content, not inside a PDF iframe.
  // Only content supplied in the publication data or approved reference is rendered here.
  function articleContent(item, detail) {
    if (Array.isArray(detail.sections) && detail.sections.length) return detail.sections;

    return [];
  }

  function renderArticle(item, detail) {
    const host = get('article-sections');
    const toc = get('detail-toc');
    if (!host || !toc) return;

    const sections = articleContent(item, detail);
    host.innerHTML = '';

    // Keep the TOC in sync with sections actually present on the page.
    toc.innerHTML = `
      <a href="#publication-abstract" data-toc-link="publication-abstract">Abstract</a>
      ${detail.keyFindings?.length ? '<a href="#publication-key-findings" data-toc-link="publication-key-findings">Key Findings</a>' : ''}
      ${sections.map(section => `<a href="#article-${esc(section.id)}" data-toc-link="article-${esc(section.id)}">${esc(section.title)}</a>`).join('')}
      <a href="#publication-about" data-toc-link="publication-about">About this Publication</a>
      <a href="#read-publication" data-toc-link="read-publication">Full Publication</a>
    `;

    host.innerHTML = sections.map(section => `
      <section class="rapid-article-section" id="article-${esc(section.id)}">
        <h2>${esc(section.title)}</h2>
        ${(section.paragraphs || []).map(paragraph => `<p>${esc(paragraph)}</p>`).join('')}
        ${Array.isArray(section.bullets) && section.bullets.length
          ? `<ul>${section.bullets.map(item => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
      </section>
    `).join('');

    if (!sections.length) {
      host.innerHTML = `
        <section class="rapid-article-pending">
          <h2>Full Publication</h2>
          <p>The online reading text for this working paper has not yet been added. You can access the complete original publication using the download link below.</p>
        </section>`;
    }
  }

  function monthToISO(month) {
    const time = Date.parse('1 ' + (month || ''));
    if (Number.isNaN(time)) return '';
    const date = new Date(time);
    return `${date.getUTCFullYear()}-${String(date.getUTCMonth()+1).padStart(2,'0')}`;
  }

  function renderRelated(item, archive) {
    const target = get('related-publications');
    if (!target) return;
    const monthIndex = value => {
      const parts = String(value || '').split('-').map(Number);
      return (parts[0] || 0) * 12 + (parts[1] || 0);
    };
    const currentMonth = monthIndex(item.datetime || monthToISO(item.month));
    const related = archive.filter(entry => entry.id !== item.id)
      .sort((a, b) =>
        Math.abs(monthIndex(a.datetime || monthToISO(a.month)) - currentMonth) -
        Math.abs(monthIndex(b.datetime || monthToISO(b.month)) - currentMonth)
      ).slice(0, 3);

    target.innerHTML = related.map(entry => `
      <a class="rapid-related-item" href="./working-papers/details.html?id=${encodeURIComponent(entry.id)}">
        <img src="${esc(entry.image)}" alt="" loading="lazy">
        <span><strong>${esc(entry.title)}</strong><small>${esc(entry.month || entry.year || '')}</small></span>
      </a>
    `).join('');
  }

  function renderKeyFindings(findings) {
    const section = get('publication-key-findings');
    const list = get('key-findings-list');
    if (!section || !list || !Array.isArray(findings) || !findings.length) return;
    list.innerHTML = findings.map(finding => `
      <div class="rapid-finding-item">
        <strong>${esc(finding.title || '')}</strong>
        <p>${esc(finding.text || '')}</p>
      </div>
    `).join('');
    section.hidden = false;
  }

  function activateTableOfContents() {
    const links = [...document.querySelectorAll('[data-toc-link]')];
    const sections = links.map(link => get(link.dataset.tocLink)).filter(Boolean);
    links.forEach(link => link.addEventListener('click', event => {
      const target = get(link.dataset.tocLink);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${target.id}`);
    }));
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => link.classList.toggle(
          'is-active', link.dataset.tocLink === entry.target.id
        ));
      });
    }, { rootMargin: '-18% 0px -68% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }

  function activateActions(item) {
    const share = get('share-publication');
    const save = get('save-publication');
    const feedback = get('share-feedback');
    const shareData = {
      title: item.title || 'RAPID Working Paper',
      text: `${item.title || 'RAPID Working Paper'} — ${item.month || ''}`,
      url: window.location.href
    };
    if (share) share.addEventListener('click', async () => {
      try {
        if (navigator.share) await navigator.share(shareData);
        else if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(window.location.href);
          if (feedback) feedback.textContent = 'Link copied';
        } else if (feedback) feedback.textContent = 'Copy this page URL to share';
      } catch (error) {
        if (error?.name !== 'AbortError' && feedback) feedback.textContent = 'Could not share right now';
      }
    });

    if (save) {
      const key = 'rapid-saved-working-papers';
      let saved = [];
      try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch (_) {}
      const updateButton = () => {
        const isSaved = saved.includes(item.id);
        save.classList.toggle('is-saved', isSaved);
        save.innerHTML = isSaved ? '<span aria-hidden="true">✓</span> Saved' : '<span aria-hidden="true">♧</span> Save';
        save.setAttribute('aria-pressed', String(isSaved));
      };
      updateButton();
      save.addEventListener('click', () => {
        saved = saved.includes(item.id) ? saved.filter(id => id !== item.id) : [...saved, item.id];
        try { localStorage.setItem(key, JSON.stringify(saved)); } catch (_) {}
        updateButton();
      });
    }
  }

  function showNotFound() {
    const missing = get('detail-not-found');
    if (missing) missing.hidden = false;
  }

  function init() {
    const id = new URLSearchParams(window.location.search).get('id');
    const archive = window.SITE_DATA?.workingPapers || [];
    const details = window.RAPID_WORKING_DETAILS || {};
    const item = archive.find(entry => entry.id === id);
    if (!item) { showNotFound(); return; }

    const detail = details[id] || {};
    const article = get('working-detail');
    if (article) article.hidden = false;

    document.title = `${item.title} | RAPID Working Paper`;
    setText('detail-title', item.title || 'RAPID Working Paper');
    setText('breadcrumb-title', item.title || 'Working Paper');
    setText('detail-date', item.month || '');

    const authors = Array.isArray(detail.authors) ? detail.authors.filter(Boolean) : [];
    // Author links lead to a dedicated on-site page with that author's publications.
    window.RAPID_AUTHOR_DIRECTORY.render('detail-authors', authors, 'Author details in publication');
    window.RAPID_AUTHOR_DIRECTORY.render('about-author', authors, 'See publication');
    window.RAPID_AUTHOR_DIRECTORY.render('sidebar-author', authors, 'See publication');
    setText('about-date', item.month || item.month || 'Not specified');
    setText('sidebar-date', item.month || item.month || 'Not specified');
    setText('about-number', detail.seriesNo || item.seriesNo || item.id.toUpperCase());
    setText('sidebar-number', detail.seriesNo || item.seriesNo || item.id.toUpperCase());
    setText('detail-number', (detail.seriesNo || item.seriesNo) ? `Working Paper No. ${detail.seriesNo || item.seriesNo}` : `Publication ID: ${item.id.toUpperCase()}`);

    const cover = get('detail-cover');
    if (cover) {
      cover.src = item.image || '';
      cover.alt = `Cover of ${item.title || 'RAPID working paper'}`;
      cover.onerror = () => cover.classList.add('cover-unavailable');
    }

    setText('detail-overview', detail.overview ||
      'An abstract has not yet been added to the online record. Please use the full publication link below.');
    const source = get('overview-source');
    if (source) source.textContent = detail.overviewSource ? `Source: ${detail.overviewSource}` : '';

    renderKeyFindings(detail.keyFindings);
    renderArticle(item, detail);

    const original = safeHttp(detail.href || item.href);
    const pdf = downloadUrl(detail.href || item.href);
    const download = get('download-pdf');
    const fullDownload = get('full-publication-download');
    if (download) {
      download.href = pdf || '#';
      download.classList.toggle('is-disabled', !pdf);
    }
    if (fullDownload) {
      fullDownload.href = pdf || '#';
      fullDownload.classList.toggle('is-disabled', !pdf);
    }
    const openNew = get('pdf-open-new');
    if (openNew) {
      openNew.href = original || '#';
      openNew.hidden = !original;
    }

    renderRelated(item, archive);
    activateActions(item);
    activateTableOfContents();

    if (window.location.hash) {
      const target = get(decodeURIComponent(window.location.hash.slice(1)));
      if (target) window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 180);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else { init(); }
})();
