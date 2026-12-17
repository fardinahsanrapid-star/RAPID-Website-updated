/* Shared archive renderers extracted from the original interactive preview. */
(function(){'use strict';
const videos=()=>window.SITE_DATA?.videos||[];
const papers=()=>window.SITE_DATA?.workingPapers||[];
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function renderWorking(){
const list=papers(),grid=document.getElementById('working-paper-archive-grid'),input=document.getElementById('working-paper-search'),year=document.getElementById('working-paper-year'),sort=document.getElementById('working-paper-sort'),count=document.getElementById('working-paper-count'),empty=document.getElementById('working-paper-empty');if(!grid||!input)return;
const q=input.value.toLowerCase().trim(),yr=year?.value||'all',type=sort?.value||'newest';
const found=list.filter(p=>(yr==='all'||p.month.includes(yr))&&(p.title+' '+p.month).toLowerCase().includes(q)).sort((a,b)=>type==='title'?a.title.localeCompare(b.title):type==='oldest'?Date.parse('1 '+a.month)-Date.parse('1 '+b.month):Date.parse('1 '+b.month)-Date.parse('1 '+a.month));
grid.innerHTML=found.map(p=>`<article class="group relative z-0 overflow-hidden rounded-[14px] bg-white shadow-[0_5px_20px_rgba(22,53,68,0.055)] transform-[scale(1)] transition-[transform,box-shadow] duration-[560ms] ease-in-out hover:z-20 hover:transform-[scale(1.04)] hover:shadow-[0_18px_40px_rgba(22,53,68,0.16)]"><a href="${esc(p.image)}" target="_blank" class="block"><img src="${esc(p.image)}" class="w-full" alt="${esc(p.title)}" loading="lazy"/></a><div class="px-5 pb-5 pt-4"><p class="text-[11px] font-bold uppercase tracking-[0.09em] text-[#5d79a3]">WORKING PAPER · ${esc(p.month)}</p><h2 class="mt-2 text-[15px] font-semibold leading-6 text-[#102b5d]">${esc(p.title)}</h2><a href="${esc(p.image)}" target="_blank" class="mt-3 inline-block text-[#20409A] text-[12px]">View cover ↗</a></div></article>`).join('');
count.textContent=`Showing ${found.length} of ${list.length} working papers`;empty.classList.toggle('hidden',found.length>0);
}
function renderVideos(){const items=videos(),grid=document.getElementById('all-videos-grid'),input=document.getElementById('video-search'),count=document.getElementById('video-count'),empty=document.getElementById('video-empty');if(!grid||!input)return;const q=input.value.toLowerCase().trim();const filtered=items.filter(v=>(v.title+' '+v.category).toLowerCase().includes(q));const ui=window.RAPID_VIDEO_UI;grid.innerHTML=filtered.map(v=>ui.card(v).replace('w-[264px]','w-full').replace('sm:w-[284px]','sm:w-full')).join('');count.textContent=`Showing ${filtered.length} of ${items.length} videos`;empty.classList.toggle('hidden',filtered.length>0);}

function initWorkingArchive(){
 const papers=()=>window.SITE_DATA?.workingPapers||[];
 const sel=document.getElementById('working-paper-year');
 if(!sel) return;
 for(const y of [...new Set(papers().map(p=>p.month.split(' ').pop()))].sort((a,b)=>b-a)){
   const option=document.createElement('option');option.value=y;option.textContent=y;sel.appendChild(option);
 }
 ['working-paper-search','working-paper-year','working-paper-sort'].forEach(id=>
   document.getElementById(id)?.addEventListener(id.endsWith('search')?'input':'change',renderWorking)
 );
 renderWorking();
}
function initVideosArchive(){
 const container=document.getElementById('all-videos-grid');if(!container)return;
 document.getElementById('video-search')?.addEventListener('input',renderVideos);
 container.addEventListener('click',e=>{const b=e.target.closest('[data-video]');if(b)window.RAPID_VIDEO_UI?.open(b.dataset.video,b);});
 renderVideos();
 const close=document.getElementById('rapid-video-close');
 close?.addEventListener('click',()=>window.RAPID_VIDEO_UI?.close());
 document.getElementById('rapid-video-backdrop')?.addEventListener('click',e=>{
   if(e.target.id==='rapid-video-backdrop')window.RAPID_VIDEO_UI?.close();
 });
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape')window.RAPID_VIDEO_UI?.close();
 });
}
window.initWorkingArchive=initWorkingArchive;
window.initVideosArchive=initVideosArchive;
})();
