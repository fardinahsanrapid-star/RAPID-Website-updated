
(function(){
'use strict';
const ISSUES={"2026-09":{"label":"September 2026","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2026-09.pdf"},"2026-08":{"label":"August 2026","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2026-08.pdf"},"2026-07":{"label":"July 2026","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2026-07.pdf"},"2026-06":{"label":"June 2026","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2026-06.pdf"},"2026-05":{"label":"May 2026","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2026-05.pdf"},"2026-04":{"label":"April 2026","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2026-04.pdf"},"2026-03":{"label":"March 2026","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2026-03.pdf"},"2026-02":{"label":"February 2026","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2026-02.pdf"},"2026-01":{"label":"January 2026","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2026-01.pdf"},"2025-12":{"label":"December 2025","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2025-12.pdf"},"2025-11":{"label":"November 2025","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2025-11.pdf"},"2025-10":{"label":"October 2025","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2025-10.pdf"},"2025-09":{"label":"September 2025","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2025-09.pdf"},"2025-08":{"label":"August 2025","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2025-08.pdf"},"2025-06":{"label":"June 2025","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2025-06.pdf"},"2025-05":{"label":"May 2025","pdf":"RAPID_Newsletter_PDFs/DISPATCH_2025-05.pdf"},"2025-04":{"label":"April 2025","pdf":""}};
let filter='all';
function render(){
  const search=(document.getElementById('nl-search')?.value||'').toLowerCase().trim();let count=0;
  document.querySelectorAll('#nl-grid .nl-card').forEach(card=>{
    const shown=(filter==='all'||card.dataset.nlYear===filter)&&card.dataset.nlLabel.includes(search);
    card.style.display=shown?'':'none';if(shown)count++;
  });
  document.getElementById('nl-count').textContent=`Showing ${count} of 17 editions`;
  document.getElementById('nl-empty').style.display=count?'none':'block';
  document.querySelectorAll('[data-nl-filter]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.nlFilter===filter)));
}
function open(key){
  const x=ISSUES[key];if(!x)return;
  const card=document.querySelector(`#nl-grid .nl-card [data-nl-open="${key}"] img`);
  const image=card||document.querySelector('#nl-grid .nl-card[data-nl-label="'+x.label.toLowerCase()+'"] img');
  const lightbox=document.getElementById('rapid-newsletter-lightbox');
  document.getElementById('nl-modal-cover').src=image?.src||'';
  document.getElementById('nl-modal-title').textContent='DISPATCH · '+x.label;
  const acts=document.getElementById('nl-modal-actions');acts.replaceChildren();
  if(x.pdf){
    const read=document.createElement('a');read.href=x.pdf;read.target='_blank';read.rel='noopener';read.textContent='Open Original PDF ↗';acts.appendChild(read);
    const download=document.createElement('a');download.href=x.pdf;download.download='';download.className='nl-outline';download.textContent='Download PDF ↓';acts.appendChild(download);
    document.getElementById('nl-modal-note').textContent='Explore the complete original DISPATCH issue, including RAPID research, publications and events.';
  }else{
    document.getElementById('nl-modal-note').textContent='Cover preview available. The original April 2025 PDF was not provided.';
  }
  lightbox.classList.add('is-open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';document.getElementById('nl-modal-close').focus();
}
function close(){const box=document.getElementById('rapid-newsletter-lightbox');box.classList.remove('is-open');box.setAttribute('aria-hidden','true');document.body.style.overflow='';}
function init(){
 document.addEventListener('click',event=>{
   const filterBtn=event.target.closest('[data-nl-filter]');if(filterBtn){filter=filterBtn.dataset.nlFilter;render();return;}
   const card=event.target.closest('[data-nl-open]');if(card){event.preventDefault();open(card.dataset.nlOpen);return;}
   if(event.target.closest('#nl-modal-close')||event.target.id==='rapid-newsletter-lightbox')close();
   const scroll=event.target.closest('[data-nl-scroll]');if(scroll){event.preventDefault();document.getElementById('newsletter-archive').scrollIntoView({behavior:'smooth',block:'start'});}
 });
 document.getElementById('nl-search')?.addEventListener('input',render);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 render();
}
window.initRapidNewsletter=init;
// Initialized by js/app.js after page content is ready.
})();
