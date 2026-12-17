(function () {
  'use strict';
  const get = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const catalog = () => window.SITE_DATA?.workingPapers || [];
  const details = () => window.RAPID_WORKING_DETAILS || {};
  const canonicalAuthor = name => String(name).trim().replace(/^Deen Islam$/i, 'Md. Deen Islam');
  const authorsFor = item => Array.isArray(details()[item.id]?.authors) ? details()[item.id].authors.filter(Boolean).map(canonicalAuthor) : [];
  let visible = 12;
  const url = id => `./working-papers/details.html?id=${encodeURIComponent(id)}`;
  const monthValue = item => {
    const date = Date.parse('1 ' + (item.month || ''));
    return Number.isNaN(date) ? 0 : date;
  };

  function card(item) {
    const link = url(item.id);
    return `<article class="group relative z-0 flex h-full min-w-0 flex-col overflow-hidden rounded-[15px] bg-white shadow-[0_5px_20px_rgba(22,53,68,0.055)] transform-[scale(1)] transition-[transform,box-shadow] duration-[560ms] ease-in-out hover:z-20 hover:transform-[scale(1.04)] hover:shadow-[0_18px_40px_rgba(22,53,68,0.16)] focus-within:z-20 focus-within:transform-[scale(1.04)] focus-within:shadow-[0_18px_40px_rgba(22,53,68,0.16)] motion-reduce:transition-none motion-reduce:hover:transform-[scale(1)]">
      <a href="${link}" class="block aspect-[650/380] overflow-hidden bg-[#f2f6fd]" aria-label="Read ${esc(item.title)}"><img src="${esc(item.image)}" alt="Cover of ${esc(item.title)}" class="h-full w-full object-cover" loading="lazy"></a>
      <div class="flex flex-1 flex-col px-5 pb-5 pt-4"><div class="text-[11px] font-bold uppercase tracking-[0.09em] text-[#5d79a3]">WORKING PAPER <span class="mx-1 text-[#b3c2d1]">•</span> ${esc(item.month)}</div><h2 class="mt-3 line-clamp-3 text-[16px] font-semibold leading-[1.42] tracking-[-0.012em] text-[#132a4f]">${esc(item.title)}</h2><a href="${link}" class="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-[13px] font-bold text-[#20409A] hover:underline">View publication <span aria-hidden="true">→</span></a></div>
    </article>`;
  }
  function matches(item) {
    const q = get('working-paper-search')?.value.trim().toLowerCase() || '';
    const year = get('working-paper-year')?.value || 'all';
    const author = get('working-paper-author')?.value || 'all';
    const ys = item.month?.split(' ').pop() || '';
    const authors = authorsFor(item);
    return (year === 'all' || ys === year) &&
      (author === 'all' || (author === 'unlisted' ? !authors.length : authors.some(n=>window.RAPID_AUTHOR_DIRECTORY?.normalize(n)===author))) &&
      `${item.title} ${item.month} ${authors.join(' ')}`.toLowerCase().includes(q);
  }
  function render() {
    const docs = catalog().filter(matches);
    const sort = get('working-paper-sort')?.value || 'newest';
    docs.sort((a, b) => sort === 'title' ? a.title.localeCompare(b.title) : sort === 'oldest' ? monthValue(a) - monthValue(b) : monthValue(b) - monthValue(a));
    get('working-paper-archive-grid').innerHTML = docs.slice(0, visible).map(card).join('');
    get('working-paper-count').textContent = `Showing ${Math.min(docs.length, visible)} of ${docs.length} working papers`;
    get('working-paper-empty').classList.toggle('hidden', !!docs.length);
    get('working-paper-more')?.classList.toggle('hidden', docs.length <= visible);
  }
  function init() {
    const grid = get('working-paper-archive-grid');
    if (!grid) return;
    const papers = catalog();
    const years = [...new Set(papers.map(item => item.month?.split(' ').pop()).filter(Boolean))].sort((a,b) => b.localeCompare(a));
    years.forEach(year => { const option = new Option(year, year); get('working-paper-year').add(option); });
    const authors=window.RAPID_AUTHOR_DIRECTORY?.teamAuthorOptions(papers.flatMap(authorsFor))||[];
    authors.forEach(({label,value})=>get('working-paper-author').add(new Option(label,value)));
    if (papers.some(p => !authorsFor(p).length)) get('working-paper-author').add(new Option('Author not listed','unlisted'));
    ['working-paper-search','working-paper-year','working-paper-author','working-paper-sort'].forEach(id => {
      get(id)?.addEventListener(id === 'working-paper-search' ? 'input' : 'change', () => { visible = 12; render(); });
    });
    get('working-paper-more')?.addEventListener('click', () => { visible += 12; render(); });
    render();
  }
  window.initWorkingArchive = init;
})();
