/* Unified Publications: the category filter appears ONLY on this combined page. */
(function(){'use strict';
const get=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let visible=12;
function collect(){
const policies=(window.RAPID_POLICY_ARCHIVE||[]).map(x=>({...x,kind:'policy',category:'Policy Brief',url:'./policy-briefs/details.html?id='+encodeURIComponent(x.id),authors:window.RAPID_POLICY_DETAILS?.[x.id]?.authors||[]}));
const working=(window.SITE_DATA?.workingPapers||[]).map(x=>({...x,kind:'working',category:'Working Paper',datetime:new Date('1 '+(x.month||'')).toISOString().slice(0,7),url:'./working-papers/details.html?id='+encodeURIComponent(x.id),authors:window.RAPID_WORKING_DETAILS?.[x.id]?.authors||[]}));
const reports=(window.RAPID_REPORTS||[]).map(x=>({...x,url:'./reports/details.html?id='+encodeURIComponent(x.id)}));
return [...policies,...working,...reports].map(x=>({...x,year:x.datetime?.slice(0,4)||'',month:x.month||''}));
}
const reportsSubset=new Set(['wp-missing-revenues-june-2026','wp-export-pricing-may-2026','wp-tariff-pass-through-february-2026']);
function render(){const onlyReports=document.body.dataset.page==='report-archive';const all=collect();
  const query=get('allpub-search').value.trim().toLowerCase(),category=onlyReports?'reports':get('allpub-category').value,year=get('allpub-year').value,author=get('allpub-author').value,order=get('allpub-sort').value;
  const list=all.filter(x=>{const catMatch=category==='all'||(category==='reports'?(x.kind==='report'||x.kind==='final'||reportsSubset.has(x.id)):x.kind===category);return catMatch&&(year==='all'||x.year===year)&&(author==='all'||x.authors.some(a=>window.RAPID_AUTHOR_DIRECTORY?.normalize(a)===author))&&(`${x.title} ${x.month} ${x.category} ${x.authors.join(' ')}`).toLowerCase().includes(query)});
  list.sort((a,b)=>order==='title'?a.title.localeCompare(b.title):order==='oldest'?a.datetime.localeCompare(b.datetime):b.datetime.localeCompare(a.datetime));
  get('allpub-grid').innerHTML=list.slice(0,visible).map(x=>`<article class="rapid-allpub-card"><a class="rapid-allpub-cover" href="${esc(x.url)}" aria-label="Read ${esc(x.title)}"><img src="${esc(x.image)}" alt="Cover of ${esc(x.title)}" loading="lazy"></a><div class="rapid-allpub-content"><div class="rapid-allpub-category">${esc(x.category)} &nbsp;·&nbsp; ${esc(x.month)}</div><h2>${esc(x.title)}</h2><a class="rapid-allpub-open" href="${esc(x.url)}">View publication →</a></div></article>`).join('');
  get('allpub-count').textContent=`Showing ${Math.min(visible,list.length)} of ${list.length} publications`;
  get('allpub-more').hidden=list.length<=visible;get('allpub-empty').hidden=list.length>0;
}
function init(){if(!get('allpub-grid'))return;
  const onlyReports=document.body.dataset.page==='report-archive';
  const all=collect();const pool=onlyReports?all.filter(x=>x.kind==='report'||x.kind==='final'||reportsSubset.has(x.id)):all;
  const yr=get('allpub-year'),author=get('allpub-author');
  [...new Set(pool.map(x=>x.year).filter(Boolean))].sort().reverse().forEach(y=>yr.add(new Option(y,y)));
  const teamAuthors=window.RAPID_AUTHOR_DIRECTORY?.teamAuthorOptions(pool.flatMap(x=>x.authors||[]))||[];
  teamAuthors.forEach(({label,value})=>author.add(new Option(label,value)));
  if(onlyReports){get('allpub-category-wrap').remove();get('allpub-heading').textContent='Reports / Summaries';get('breadcrumb-page').textContent='Reports / Summaries';get('allpub-intro').textContent='Research reports, policy papers, and selected working papers from RAPID.';}
  ['allpub-search','allpub-category','allpub-year','allpub-author','allpub-sort'].forEach(id=>{const e=get(id);if(e)e.addEventListener(id==='allpub-search'?'input':'change',()=>{visible=12;render()})});
  get('allpub-more').addEventListener('click',()=>{visible+=12;render()});render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
