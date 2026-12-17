(() => {
  'use strict';
  const view = document.getElementById('dl-view');
  const issues = window.RAPID_DL_ISSUES;
  if (!view || !Array.isArray(issues) || !issues.length) return;
  const latest = issues[0];
  const allArticles = issues.flatMap(issue => issue.articles.map(item => ({item,issue})));
  const tabs = Array.from(document.querySelectorAll('[data-dl-tab]'));
  const root = './development-letters/index.html';
  const submission = 'https://form.jotform.com/253052657409459/';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const slug = value => String(value).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const arrow = '<svg class="dl-arrow" width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true"><path d="M2 8h17m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const searchIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="6.5" stroke="currentColor" stroke-width="1.7"/><path d="m15 15 5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  const local = hash => root + '#' + hash;
  const issuePath = issue => local('issue-' + issue.id);
  const issueMeta = issue => `Vol. ${issue.vol} · Issue ${issue.num} · ${issue.date}`;
  const readerHash = (issue, item) => 'read-' + issue.id + (item ? '-article-' + (issue.articles.indexOf(item) + 1) : '');
  function pdf(issue,label,cls='dl-link',name=label,item=null) {
    return `<a class="${cls}" href="${local(readerHash(issue,item))}" aria-label="${escape(name)}">${escape(label)}${arrow}</a>`;
  }
  function documentSource(raw) {
    try {
      const u = new URL(raw, document.baseURI);
      const drive = u.pathname.match(/^\/file\/d\/([\w-]+)/);
      if (u.protocol==='https:' && u.hostname==='drive.google.com' && drive) {
        return {embed:'https://drive.google.com/file/d/'+drive[1]+'/preview',direct:u.href};
      }
      if (u.origin===location.origin && /\.pdf$/i.test(u.pathname)) return {embed:u.href,direct:u.href};
      if (u.protocol==='https:' && ['www.rapidbd.org','rapidbd.org'].includes(u.hostname)
          && /^\/wp-content\/uploads\/.+\.pdf$/i.test(u.pathname)) return {embed:u.href};
    } catch {}
    return null;
  }
  function nav(href,label,cls='dl-link') {
    return `<a class="${cls}" href="${escape(href)}">${escape(label)}${arrow}</a>`;
  }
  function cover(issue) {
    if (!issue.cover) return '';
    return `<img class="dl-issue-cover" src="${escape(issue.cover)}" width="725" height="1024" alt="Development Letters, Volume ${issue.vol}, Issue ${issue.num} cover" decoding="async">`;
  }
  function row(item,issue,withIssue) {
    return `<article class="dl-row">
      <div>
        <h3><a href="${local(readerHash(issue,item))}">${escape(item.title)}</a></h3>
        ${item.authors ? `<p class="dl-byline">${escape(item.authors)}</p>` : ''}
        ${withIssue ? `<a class="dl-meta dl-meta-link" href="${issuePath(issue)}">${escape(issueMeta(issue))}</a>` : ''}
      </div>
      <div class="dl-row-action">${item.pages ? `<span class="dl-meta">pp. ${escape(item.pages)}</span>` : ''}
        ${pdf(issue,'View PDF','dl-link','View PDF: '+item.title,item)}
      </div>
    </article>`;
  }
  const currentCard = () => `<aside class="dl-current-card" aria-labelledby="dl-current-title">
    <p class="dl-kicker">Current Issue</p>
    <h2 id="dl-current-title">${escape(latest.date)}</h2>
    <p class="dl-meta">Volume ${latest.vol} · Issue ${latest.num}</p>
    ${cover(latest)}
    ${pdf(latest,'Read full issue','dl-btn','Read full issue: '+latest.date)}
    ${nav(local('all-issues'),'Browse all issues','dl-link dl-browse')}
  </aside>`;
  function about() {
    view.innerHTML = `<section class="dl-about" aria-label="About Development Letters">
      <p>Development Letters (ISSN: 3079-7934 online) is a peer-reviewed academic periodical journal published by Research and Policy Integration for Development (RAPID) that aims to promote research findings on economic and development issues that have practical relevance for developing countries such as Bangladesh. It seeks to achieve this objective through clearly written short articles with minimal technical complexities, aiming to engage academics, development practitioners, and young researchers, including students. Through this process, the journal intends to become a platform for fostering academic exploration among students, where they can explore academic ideas, share their work, receive expert feedback, and have their contributions featured.</p>
      <h2 id="dl-layout-title" tabindex="-1">Latest Articles:</h2>
      <ul>${latest.articles.slice(0,4).map(item => `<li>
        <a href="${local(readerHash(latest,item))}">${escape(item.title)}</a>
        ${item.authors ? `<span>${/ and |,/.test(item.authors) ? 'Authors' : 'Author'}: ${escape(item.authors)}</span>` : ''}
      </li>`).join('')}</ul>
    </section>`;
  }
  function articles() {
    view.innerHTML = `<div class="dl-grid">
      <section aria-labelledby="dl-layout-title">
        <h2 class="dl-view-title" id="dl-layout-title" tabindex="-1">Browse articles</h2>
        <form class="dl-search" role="search" aria-label="Search Development Letters" id="dl-search">
          <label>${searchIcon}<span class="dl-sr">Search by title or author</span><input id="dl-query" type="search" placeholder="Search by title or author"></label>
          <button class="dl-btn" type="submit">Search${arrow}</button>
        </form>
        <h3 class="dl-list-title" id="dl-list-title">Articles in the current issue</h3>
        <p class="dl-sr" role="status" id="dl-results-status"></p>
        <div class="dl-rows" id="dl-rows"></div>
      </section>
      ${currentCard()}
    </div>`;
    const q = view.querySelector('#dl-query');
    const list = view.querySelector('#dl-rows');
    const title = view.querySelector('#dl-list-title');
    const status = view.querySelector('#dl-results-status');
    function show() {
      const words = slug(q.value).split(' ').filter(Boolean);
      let items = latest.articles.map(item => ({item,issue:latest}));
      if (words.length) {
        items = allArticles.filter(({item}) => {
          const corpus = slug(item.title + ' ' + item.authors);
          return words.every(word => corpus.includes(word));
        });
      }
      title.textContent = words.length ? 'Search results' : 'Articles in the current issue';
      status.textContent = `${items.length} ${items.length===1?'article':'articles'} shown.`;
      list.innerHTML = items.length ? items.map(({item,issue}) => row(item,issue,true)).join('') : '<p class="dl-empty">No articles match that title or author.</p>';
    }
    view.querySelector('#dl-search').addEventListener('submit', e => { e.preventDefault(); show(); });
    q.addEventListener('input', show);
    show();
  }
  function current(issue) {
    const idx=issues.indexOf(issue);
    view.innerHTML = `<div class="dl-issue-grid">
      <aside class="dl-issue-panel">
        ${cover(issue)}
        <p class="dl-kicker">Volume ${issue.vol} · Issue ${issue.num}</p>
        ${nav(local('all-issues'),'Browse all issues')}
      </aside>
      <section aria-labelledby="dl-layout-title">
        <p class="dl-kicker">Volume ${issue.vol} · Issue ${issue.num}</p>
        <div class="dl-issue-title-line"><h2 class="dl-view-title" id="dl-layout-title" tabindex="-1">${escape(issue.date)}</h2>
          ${pdf(issue,'Read full issue','dl-btn','Read full issue: '+issue.date)}
        </div>
        ${issue.articles.length ? `<h3 class="dl-list-title">Table of Contents</h3><div class="dl-rows">${issue.articles.map(a => row(a,issue,false)).join('')}</div>` : '<p class="dl-empty">The full issue PDF contains the table of contents and articles.</p>'}
        <div class="dl-issue-pager">${issues[idx+1] ? nav(issuePath(issues[idx+1]),'Previous issue: '+issues[idx+1].date) : ''}${issues[idx-1] ? nav(issuePath(issues[idx-1]),'Newer issue: '+issues[idx-1].date) : ''}</div>
      </section>
    </div>`;
  }
  function archive() {
    const years = [...new Set(issues.map(x=>x.year))];
    view.innerHTML = `<div class="dl-archive">
      <aside class="dl-archive-filter" aria-label="Browse issues by year">
        <h2>Browse by year</h2>
        <div class="dl-year-options">
          <button data-year="all" type="button" aria-pressed="true">All years</button>
          ${years.map(y=>`<button data-year="${y}" type="button" aria-pressed="false">${y}</button>`).join('')}
        </div>
      </aside>
      <section aria-labelledby="dl-layout-title">
        <h2 id="dl-layout-title" class="dl-view-title" tabindex="-1">All Issues</h2>
        <p class="dl-sr" role="status" id="dl-issue-status"></p>
        <div id="dl-archive-list"></div>
        <p class="dl-source-link">${nav(local('articles'),'Browse articles')}</p>
      </section>
    </div>`;
    const list = view.querySelector('#dl-archive-list');
    function show(year) {
      let filtered = issues.filter(i=>year==='all' || String(i.year)===year);
      view.querySelectorAll('[data-year]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.year===year)));
      view.querySelector('#dl-issue-status').textContent = `${filtered.length} issues shown.`;
      list.innerHTML = years.filter(y=>filtered.some(i=>i.year===y)).map(y=>{
        const entries = filtered.filter(i=>i.year===y);
        return `<section class="dl-volume"><h3>Volume ${entries[0].vol} (${y})</h3><div>${entries.map(i=>`<article class="dl-archive-row">
          <div><p class="dl-meta">Issue ${i.num}</p><h4>${escape(i.date)}</h4></div>
          <div>${nav(issuePath(i),'View Issue')}${pdf(i,'Full issue PDF','dl-link','Full issue PDF: '+i.date)}</div>
        </article>`).join('')}</div></section>`;
      }).join('');
    }
    view.querySelectorAll('[data-year]').forEach(btn=>btn.addEventListener('click',()=>show(btn.dataset.year)));
    show('all');
  }
  function guide() {
    view.innerHTML = `<section class="dl-doc">
      <h2 class="dl-view-title" id="dl-layout-title" tabindex="-1">Guide for Authors</h2>
      <p>Use this summary to prepare your manuscript. Review the full checklist in the submission form before sending it.</p>
      <ul>
        <li>Prepare separate editable DOC or DOCX files for the title page and anonymised manuscript. Include author and affiliation details, corresponding author contact information, signed and dated disclosures of competing interests and AI use. Include an unsigned AI statement before the references.</li>
        <li>Use British English and APA referencing. The submission form specifies up to 2,000 words excluding references, an abstract of up to 150 words, and one to seven English keywords.</li>
        <li>Number and cite all tables and figures, supply editable tables and separate labelled figure files with their editable sources, and include captions, sources and any needed permissions.</li>
        <li>Confirm the work is original and not under review elsewhere, disclose any preprint, obtain the required approvals, and make data and code available to editors or explain restrictions.</li>
      </ul>
      ${nav(local('submit'),'Submit Your Article','dl-btn')}
    </section>`;
  }
  function submit() {
    view.innerHTML = `<section>
      <h2 class="dl-view-title" id="dl-layout-title" tabindex="-1">Submit Your Article</h2>
      <p class="dl-doc-note">If the form does not load here, <a href="${submission}" target="_blank" rel="noopener noreferrer">open the submission form in a new tab</a>.</p>
      <iframe class="dl-frame dl-form" title="Development Letters submission form" src="${submission}"></iframe>
    </section>`;
  }
  function reader(issue,item) {
    const name = item?.title || 'Development Letters · ' + issue.date;
    const src = documentSource(item ? item.url : issue.url);
    view.innerHTML = `<section>
      <p class="dl-doc-note">${nav(issuePath(issue),'Back to issue')}</p>
      <h2 class="dl-view-title" id="dl-layout-title" tabindex="-1">${escape(name)}</h2>
      ${item?.authors ? `<p class="dl-doc-note">${escape(item.authors)}</p>` : ''}
      ${src ? `${src.direct ? `<p class="dl-doc-note"><a href="${escape(src.direct)}" target="_blank" rel="noopener noreferrer">Open source PDF in a new tab</a></p>` : ''}
      <iframe class="dl-frame" title="${escape(name)} PDF preview" src="${escape(src.embed)}"></iframe>` : '<p class="dl-empty">A PDF preview is not available for this record.</p>'}
    </section>`;
  }
  function render(focus=false) {
    const hash = location.hash.slice(1);
    const read = hash.match(/^read-(\d{4}-\d+)(?:-article-(\d+))?$/);
    const readIssue = read && issues.find(i=>i.id===read[1]);
    const readArticle = readIssue && read[2] ? readIssue.articles[Number(read[2])-1] : null;
    const selected = hash.startsWith('issue-') ? issues.find(i=>i.id===hash.slice(6)) : null;
    let section = 'about';
    if (readIssue && (!read[2] || readArticle)) { section='all-issues'; reader(readIssue,readArticle); }
    else if (selected || hash==='current-issue') { section='all-issues'; current(selected || latest); }
    else if (hash==='all-issues') { section='all-issues'; archive(); }
    else if (hash==='articles') { section='all-issues'; articles(); }
    else if (hash==='guide-for-authors') { section=hash; guide(); }
    else if (hash==='submit') { section=hash; submit(); }
    else about();
    tabs.forEach(a=>{ if(a.dataset.dlTab===section) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
    if (focus) view.querySelector('#dl-layout-title')?.focus({preventScroll:true});
  }
  addEventListener('hashchange',()=>render(true));
  render();
})();
