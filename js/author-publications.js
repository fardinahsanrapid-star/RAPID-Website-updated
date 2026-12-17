/* On-site author-specific list spanning all Policy Briefs and Working Papers. */
(function () {
  'use strict';
  const get = id => document.getElementById(id);
  const authorAPI = () => window.RAPID_AUTHOR_DIRECTORY;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const normalize = n => authorAPI().normalize(n);
  const authorMatch = (data, key) => Array.isArray(data?.authors) && data.authors.some(n => normalize(n) === key);
  const urlFor = (kind, id) => `./${kind === 'policy' ? 'policy-briefs' : 'working-papers'}/details.html?id=${encodeURIComponent(id)}`;
  const dateKey = paper => {
    if (paper.datetime) return paper.datetime;
    const t=Date.parse('1 ' + String(paper.month || ''));
    return Number.isNaN(t) ? '' : new Date(t).toISOString().slice(0,7);
  };

  function collect() {
    const policies=(window.RAPID_POLICY_ARCHIVE||[]).map(item=>({
      ...item, kind:'policy', authors:window.RAPID_POLICY_DETAILS?.[item.id]?.authors||[]
    }));
    const working=(window.SITE_DATA?.workingPapers||[]).map(item=>({
      ...item, kind:'working', authors:window.RAPID_WORKING_DETAILS?.[item.id]?.authors||[]
    }));
    return [...policies,...working].sort((a,b)=>dateKey(b).localeCompare(dateKey(a)));
  }
  function card(paper) {
    const url=urlFor(paper.kind,paper.id);
    const category=paper.kind==='policy'?'Policy Brief':'Working Paper';
    return `<article class="author-paper-card">
      <a class="author-paper-cover" href="${esc(url)}" aria-label="Read ${esc(paper.title)}">
        <img src="${esc(paper.image)}" alt="Cover of ${esc(paper.title)}" loading="lazy"></a>
      <div class="author-paper-content">
        <p class="author-paper-meta">${category} <span aria-hidden="true">·</span> ${esc(paper.month||'')}</p>
        <h3><a href="${esc(url)}">${esc(paper.title)}</a></h3>
        <a class="author-paper-open" href="${esc(url)}">View publication →</a>
      </div>
    </article>`;
  }
  function showDirectory(all) {
    const directory = get('author-directory-section');
    directory.hidden = false;
    const names = new Map();
    all.forEach(p => (p.authors || []).forEach(name => {
      const member = authorAPI().memberFor(name);
      if (!member) return; // Do not present external coauthors as RAPID Team members.
      const current = names.get(member.id) || {member, publications:new Set()};
      current.publications.add(p.kind + ':' + p.id);
      names.set(member.id,current);
    }));
    get('author-heading-name').textContent='RAPID Team Authors';
    get('author-breadcrumb-title').textContent='Team Authors';
    get('author-heading-description').textContent='RAPID Team members who have authored publications in the website archive.';
    get('author-stats').textContent=`${names.size} RAPID Team authors · ${all.length} archived publications`;
    get('author-directory-grid').innerHTML=[...names.values()].sort((a,b)=>a.member.name.localeCompare(b.member.name)).map(item =>
      `<a class="author-directory-name" href="./our-team/profile.html?id=${encodeURIComponent(item.member.id)}">
        <span>${esc(item.member.name)}</span><small>${item.publications.size} ${item.publications.size===1?'publication':'publications'} · View RAPID Team profile →</small>
      </a>`).join('');
  }
  function init() {
    if (!get('author-heading-name')) return;
    const publications=collect();
    const raw=new URLSearchParams(window.location.search).get('name')||'';
    const key=normalize(raw);
    if (!key){showDirectory(publications);return;}

    const found=publications.filter(p=>authorMatch(p,key));
    // Prefer the author's name as shown in the existing Team member directory.
    const member=authorAPI().memberFor(raw);
    const label=member?.name || found.flatMap(p=>p.authors).find(n=>normalize(n)===key) || raw;
    get('author-heading-name').textContent=label;
    get('author-breadcrumb-title').textContent=label;
    get('author-heading-description').textContent='Policy briefs and working papers contributed by this author.';
    document.title=`${label} | RAPID Publications`;
    get('author-stats').textContent=`${found.length} ${found.length===1?'publication':'publications'} · ${found.filter(p=>p.kind==='policy').length} policy briefs · ${found.filter(p=>p.kind==='working').length} working papers`;
    if(member){
      const teamLink=get('author-team-link');
      teamLink.href='./our-team/profile.html?id='+encodeURIComponent(member.id);
      teamLink.hidden=false;
    }
    for(const kind of ['policy','working']){
      const items=found.filter(p=>p.kind===kind);
      const prefix=kind==='policy'?'author-policy':'author-working';
      get(prefix+'-section').hidden=!items.length;
      if(items.length)get(prefix+'-grid').innerHTML=items.map(card).join('');
    }
    get('author-no-results').hidden=found.length>0;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
  window.RAPID_AUTHOR_PUBLICATIONS = { collect };
})();
