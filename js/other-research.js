(function () {
  'use strict';
  const items = window.RAPID_OTHER_RESEARCH || [];
  const get = id => document.getElementById('other-research-' + id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pageSize = 12;
  let visible = pageSize;
  function card(item) {
    const link = item.id === "development-letters" ? "./development-letters/index.html" : "./other-research/details.html?id=" + encodeURIComponent(item.id);
    return `<article class="rapid-research-card group relative z-0 flex h-full min-w-0 flex-col overflow-hidden rounded-[15px] bg-white shadow-[0_5px_20px_rgba(22,53,68,0.055)] transform-[scale(1)] transition-[transform,box-shadow] duration-[560ms] ease-in-out hover:z-20 hover:transform-[scale(1.04)] hover:shadow-[0_18px_40px_rgba(22,53,68,0.16)] focus-within:z-20 focus-within:transform-[scale(1.04)] focus-within:shadow-[0_18px_40px_rgba(22,53,68,0.16)] motion-reduce:transition-none motion-reduce:hover:transform-[scale(1)]">
      ${item.cover ? `<a href="${link}" class="block aspect-[650/380] overflow-hidden bg-[#eaf0f8]" aria-label="Read ${esc(item.title)}"><img src="${esc(item.cover)}" alt="" class="h-full w-full object-contain" loading="lazy"></a>` : ''}
      <div class="flex flex-1 flex-col px-5 pb-5 pt-4"><div class="text-[11px] font-bold uppercase tracking-[0.09em] text-[#5d79a3]">${esc(item.type)} <span class="mx-1 text-[#b3c2d1]">•</span> ${esc(item.topic)}</div><h2 class="mt-3 text-[16px] font-semibold leading-[1.42] tracking-[-0.012em] text-[#132a4f]"><a href="${link}" class="hover:underline">${esc(item.title)}</a></h2><a href="${link}" class="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-[13px] font-bold text-[#20409A] hover:underline">View publication <span aria-hidden="true">→</span></a></div>
    </article>`;
  }
  const grid = get('grid'), search = get('search'), topic = get('topic'), type = get('type'), sort = get('sort');
  for (const [control, key] of [[topic, 'topic'], [type, 'type']]) {
    [...new Set(items.map(item => item[key]))].sort().forEach(value => control.add(new Option(value, value)));
  }
  function render() {
    const q = search.value.trim().toLowerCase();
    const matches = items.filter(item =>
      (topic.value === 'all' || item.topic === topic.value) &&
      (type.value === 'all' || item.type === type.value) &&
      [item.title, item.topic, item.type, item.authors || ""].join(' ').toLowerCase().includes(q));
    if (sort.value === 'title') matches.sort((a,b) => a.title.localeCompare(b.title));
    grid.innerHTML = matches.slice(0, visible).map(card).join('');
    get('count').textContent = matches.length > visible
      ? `Showing ${visible} of ${matches.length} publications`
      : `${matches.length} publication${matches.length === 1 ? '' : 's'}`;
    get('empty').classList.toggle('hidden', matches.length > 0);
    get('more').classList.toggle('hidden', matches.length <= visible);
  }
  [search, topic, type, sort].forEach(control => control.addEventListener(control === search ? 'input' : 'change', () => {
    visible = pageSize;
    render();
  }));
  get('more').addEventListener('click', () => {
    const prev = visible;
    visible += pageSize;
    render();
    grid.children[prev]?.querySelector('a')?.focus({preventScroll: true});
  });
  render();
})();
