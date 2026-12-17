/* Reports/Summaries homepage: original covers, same gentle zoom hover family as Policy Briefs. */
(function(){'use strict';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function entryFor(id){
    const rep=(window.RAPID_REPORTS||[]).find(r=>r.id===id);
    if(rep)return {...rep,url:'./reports/details.html?id='+encodeURIComponent(id)};
    const wp=(window.SITE_DATA?.workingPapers||[]).find(w=>w.id===id);
    if(wp)return {...wp,category:'Working Paper',url:'./working-papers/details.html?id='+encodeURIComponent(id),overview:window.RAPID_WORKING_DETAILS?.[id]?.overview||''};
    return null;
  }
  function mini(x){return `<article class="rapid-report-mini"><a class="rapid-report-mini-cover" href="${esc(x.url)}" aria-label="Read ${esc(x.title)}"><img loading="lazy" src="${esc(x.image)}" alt="Cover of ${esc(x.title)}"></a><div class="rapid-report-mini-copy"><div class="rapid-report-mini-label"><span class="rapid-report-tag">${esc(x.category)}</span><span class="rapid-report-date">${esc(x.month)}</span></div><h3>${esc(x.title)}</h3><p>${esc(x.overview||'')}</p><a href="${esc(x.url)}">Read summary →</a></div></article>`}
  function render(){const target=document.getElementById('home-reports-showcase');if(!target)return;
    const featured=entryFor('rep-jobless-growth');
    const minis=['wp-missing-revenues-june-2026','wp-export-pricing-may-2026','wp-tariff-pass-through-february-2026','rep-bpo-skills'].map(entryFor).filter(Boolean);
    if(!featured)return;
    target.innerHTML=`<article class="rapid-report-feature"><a href="${esc(featured.url)}" class="rapid-report-feature-cover" aria-label="Read ${esc(featured.title)}"><img loading="lazy" src="${esc(featured.image)}" alt="Cover of ${esc(featured.title)}"></a><div class="rapid-report-feature-info"><span class="rapid-report-tag">Research Report</span><p>${esc(featured.overview)}</p><a href="${esc(featured.url)}">Read Report <span aria-hidden="true">→</span></a></div></article><div class="rapid-report-mini-grid">${minis.map(mini).join('')}</div>`;
  }
  window.initReportsHome=render;
})();
