(function(){
  "use strict";
  // Keep original hero sizes and cover artwork; remove only any blank strip.
  let tries=0;
  function closeGap(){
    const header=document.getElementById('site-header');
    const wrapper=document.getElementById('policy-preview') || document.getElementById('working-papers-preview');
    const hero=wrapper?.querySelector('#policy-archive > div:first-child, main > section:first-child') || wrapper?.querySelector('#policy-archive');
    if(!header || !wrapper || !hero || !header.classList.contains('rapid-sticky')){
      if(tries++<45) requestAnimationFrame(closeGap);
      return;
    }
    // Measured after shared fixed-navbar spacer is set.
    const difference=Math.round(hero.getBoundingClientRect().top - header.getBoundingClientRect().bottom);
    if(difference>4 && difference<220){
      wrapper.style.marginTop=`-${difference}px`;
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(closeGap));
  else requestAnimationFrame(closeGap);
  window.addEventListener('load',closeGap,{once:true});
})();