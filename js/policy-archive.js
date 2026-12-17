(function () {
    'use strict';
    const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
    const get = id => document.getElementById(id);
    let visible = 12;
    const detailsUrl = id => `./policy-briefs/details.html?id=${encodeURIComponent(id)}`;
    function card(x) {
        return `<article class="group relative z-0 flex h-full min-w-0 flex-col overflow-hidden rounded-[15px] bg-white shadow-[0_5px_20px_rgba(22,53,68,0.055)] transform-[scale(1)] transition-[transform,box-shadow] duration-[560ms] ease-in-out hover:z-20 hover:transform-[scale(1.04)] hover:shadow-[0_18px_40px_rgba(22,53,68,0.16)] focus-within:z-20 focus-within:transform-[scale(1.04)] focus-within:shadow-[0_18px_40px_rgba(22,53,68,0.16)] motion-reduce:transition-none motion-reduce:hover:transform-[scale(1)] motion-reduce:focus-within:transform-[scale(1)]">
 <a href="${detailsUrl(x.id)}" class="block aspect-[650/380] overflow-hidden bg-[#f2f6fd]"><img class="h-full w-full object-cover" loading="lazy" src="${esc(x.image)}" alt="Cover of ${esc(x.title)}" /></a>
 <div class="flex flex-1 flex-col px-5 pb-5 pt-4"><div class="text-[11px] font-bold uppercase tracking-[0.09em] text-[#5d79a3]">POLICY BRIEF <span class="mx-1 text-[#b3c2d1]">•</span> ${esc(x.month)}</div><h2 class="mt-3 line-clamp-3 text-[16px] font-semibold leading-[1.42] tracking-[-0.012em] text-[#132a4f]">${esc(x.title)}</h2><a href="${detailsUrl(x.id)}" class="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-[13px] font-bold text-[#20409A] hover:underline">View publication <span aria-hidden="true">→</span></a></div></article>`;
    }
    function authorsFor(item) {
        const people = window.RAPID_POLICY_DETAILS?.[item.id]?.authors;
        return Array.isArray(people) ? people.filter(name => typeof name === 'string' && name.trim()) : [];
    }
    function filtered() {
        const query = get('brief-search')?.value.toLowerCase().trim() || '';
        const yr = get('brief-year')?.value || 'all';
        const author = get('brief-author')?.value || 'all';
        const order = get('brief-sort')?.value || 'newest';
        const items = (window.RAPID_POLICY_ARCHIVE || []).filter(x => {
            const authors = authorsFor(x);
            const authorMatch = author === 'all' || (author === 'unlisted' ? !authors.length : authors.some(n=>window.RAPID_AUTHOR_DIRECTORY?.normalize(n)===author));
            const searchText = `${x.title} ${x.month} ${x.year} ${authors.join(' ')}`.toLowerCase();
            return (yr === 'all' || x.year === yr) && authorMatch && searchText.includes(query);
        });
        items.sort((a, b) => order === 'title' ? a.title.localeCompare(b.title) : order === 'oldest' ? a.datetime.localeCompare(b.datetime) : b.datetime.localeCompare(a.datetime));
        return items;
    }
    function render() { const items = filtered(), grid = get('archive-grid'); if (!grid) return; grid.innerHTML = items.slice(0, visible).map(card).join(''); get('brief-count').textContent = `Showing ${Math.min(visible, items.length)} of ${items.length} policy briefs`; get('archive-empty').classList.toggle('hidden', items.length > 0); get('archive-more').classList.toggle('hidden', items.length <= visible); }
    function init() {
        if (!get('policy-archive')) return;
        const docs = window.RAPID_POLICY_ARCHIVE || [];

        const yr = get('brief-year');
        const years = [...new Set(docs.map(x => x.year))].sort((a, b) => b.localeCompare(a));
        years.forEach(y => {
            const opt = document.createElement('option'); opt.value = y; opt.textContent = y; yr.append(opt);
        });

        const authorSelect = get('brief-author');
        if (authorSelect) {
            const teamAuthors=window.RAPID_AUTHOR_DIRECTORY?.teamAuthorOptions(docs.flatMap(authorsFor))||[];
            teamAuthors.forEach(({label,value})=>{
                const option=document.createElement('option');
                option.value=value;option.textContent=label;authorSelect.append(option);
            });
            if (docs.some(item => !authorsFor(item).length)) {
                const option = document.createElement('option');
                option.value = 'unlisted'; option.textContent = 'Author not listed'; authorSelect.append(option);
            }
        }

        ['brief-search', 'brief-year', 'brief-author', 'brief-sort'].forEach(id => {
            const input = get(id); if (!input) return;
            input.addEventListener(id === 'brief-search' ? 'input' : 'change', () => { visible = 12; render(); });
        });
        get('archive-more').addEventListener('click', () => { visible += 12; render(); });
        render();
    }
    window.initPolicyArchive = init;
})();
