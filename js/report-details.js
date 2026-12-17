/* Report/Summary detail page, using the same CSS and structure as Policy Brief details. */
(function(){'use strict';
  const $=id=>document.getElementById(id);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function init(){
    const id=new URLSearchParams(location.search).get('id');
    const archive=window.RAPID_REPORTS||[];
    const item=archive.find(x=>x.id===id);
    if(!item){if($('detail-not-found'))$('detail-not-found').hidden=false;return;}
    const article=$('report-detail');if(article)article.hidden=false;
    document.title=item.title+' | RAPID Reports';
    [['breadcrumb-title',item.title],['detail-title',item.title],['detail-date',item.month],['detail-number',item.category+' · '+item.id],['about-date',item.month],['sidebar-date',item.month],['about-number',item.id],['sidebar-number',item.id],['detail-overview',item.overview],['overview-source',item.overviewSource?'Source: '+item.overviewSource:''],['report-type',item.category.toUpperCase()]].forEach(([id,value])=>{const e=$(id);if(e)e.textContent=value||''});
    document.querySelectorAll('.report-category-label').forEach(el=>el.textContent=item.category);
    const cover=$('detail-cover');if(cover){cover.src=item.image;cover.alt='Cover of '+item.title;}
    const authors=item.authors||[];window.RAPID_AUTHOR_DIRECTORY?.render('detail-authors',authors,'Author details not available');window.RAPID_AUTHOR_DIRECTORY?.render('about-author',authors,'Not listed');window.RAPID_AUTHOR_DIRECTORY?.render('sidebar-author',authors,'Not listed');
    // Follow source only when grounded; never pretend a project page is a downloadable PDF.
    const source=item.sourceUrl||'';
    const sourceLinks=['download-pdf','full-publication-download'];sourceLinks.forEach(id=>{const a=$(id);if(!a)return;a.textContent=item.sourceLabel||'View Official RAPID Source';if(source){a.href=source;a.target='_blank';a.rel='noopener noreferrer';}else{a.removeAttribute('href');a.classList.add('is-disabled');}});
    const original=$('pdf-open-new');if(original){if(source){original.href=source;original.textContent='Open official source ↗';}else original.hidden=true;}
    const related=$('related-publications');if(related)related.innerHTML=archive.filter(e=>e.id!==id).map(e=>`<a class="rapid-related-item" href="./reports/details.html?id=${encodeURIComponent(e.id)}"><img src="${esc(e.image)}" alt="" loading="lazy"><span><strong>${esc(e.shortTitle||e.title)}</strong><small>${esc(e.month)}</small></span></a>`).join('');
    const toc=$('detail-toc');if(toc)toc.innerHTML='<a href="#publication-abstract" data-toc-link="publication-abstract">Overview</a><a href="#publication-about" data-toc-link="publication-about">About this Publication</a><a href="#read-publication" data-toc-link="read-publication">Original RAPID Source</a>';
    const sections=$('article-sections');if(sections)sections.innerHTML='';
    const abstractHeader=document.querySelector('#publication-abstract h2');if(abstractHeader)abstractHeader.textContent='Overview';
    const share=$('share-publication');share?.addEventListener('click',async()=>{try{if(navigator.share)await navigator.share({title:item.title,url:location.href});else{await navigator.clipboard.writeText(location.href);$('share-feedback').textContent='Link copied';}}catch(_){if($('share-feedback'))$('share-feedback').textContent='Copy the address to share';}});
    const save=$('save-publication');save?.addEventListener('click',()=>{let entries=[];try{entries=JSON.parse(localStorage.getItem('rapid-saved-reports')||'[]')}catch(_){}const saved=entries.includes(id);entries=saved?entries.filter(x=>x!==id):[...entries,id];try{localStorage.setItem('rapid-saved-reports',JSON.stringify(entries))}catch(_){}save.textContent=saved?'Save':'✓ Saved';save.setAttribute('aria-pressed',String(!saved));});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
