
/* Section 4: user-approved 2+3 grid. Only original Working Paper cover assets are shown.
   Data comes from SITE_DATA, so changes to the catalog propagate to the grid. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const data = () => Array.isArray(window.SITE_DATA?.workingPapers) ? window.SITE_DATA.workingPapers : [];
  const order = [ 'wp-missing-revenues-june-2026', 'wp-export-pricing-may-2026', 'wp-rcep-april-2026', 'wp-social-protection-march-2026', 'wp-tariff-pass-through-february-2026' ];
  function render() {
    const featured=$('working-papers-featured'),more=$('working-papers-more');
    if(!featured || !more)return;
    const items=order.map(id=>data().find(p=>p.id===id)).filter(Boolean);
    function card(p){
      const a=document.createElement('a');
      a.href='./working-papers/details.html?id='+encodeURIComponent(p.id);
      a.className='group relative z-0 block min-w-0 transform-[scale(1)] overflow-hidden rounded-[15px] bg-white shadow-[0_8px_22px_rgba(20,45,80,0.16)] transition-[transform,box-shadow] duration-[560ms] ease-in-out hover:z-20 hover:transform-[scale(1.04)] hover:shadow-[0_18px_40px_rgba(22,53,68,0.16)] focus-visible:z-20 focus-visible:transform-[scale(1.04)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20409A] motion-reduce:transition-none motion-reduce:hover:transform-[scale(1)]';
      a.setAttribute('aria-label',`Read working paper: ${p.title} (${p.month})`);
      const img=document.createElement('img');
      img.src=p.image;img.alt=p.title+' — '+p.month; if(p.image8k){img.srcset=p.image+' 650w, '+p.image8k+' 7680w';img.sizes='(max-width: 768px) 90vw, (max-width: 1280px) 46vw, 650px';}
      img.className='block w-full h-auto';img.loading='eager';img.decoding='async';img.draggable=false;
      a.append(img);return a;
    }
    featured.replaceChildren(...items.slice(0,2).map(card));
    more.replaceChildren(...items.slice(2,5).map(card));
  }
  window.initSection4=render;window.renderSection4=render;
  window.RAPID_WORKING_PAPERS_UI={papers:data,render};
})();
