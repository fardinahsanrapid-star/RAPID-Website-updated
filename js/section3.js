
/* RAPID Section 3: smooth, video-style continuous right-to-left logo marquee.
 * Real supplied organization marks; move linearly, fade at viewport edges.
 * No handwritten CSS — Tailwind utility classes and Web Animations API.
 */
(function () {
  'use strict';
  let animation = null;
  let observer = null;
  let scheduled = false;
  let lastDistance = 0;
  const byId = id => document.getElementById(id);
  const escapeText = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

  function logoItem(item) {
    const name = escapeText(item.name);
    const url = escapeText(item.image);
    const shape = item.slug === 'fes' ? 'max-w-[95px] max-h-[70px]' :
      item.slug === 'ilo' ? 'max-w-[180px] max-h-[62px]' :
      item.slug === 'undp' ? 'max-w-[68px] max-h-[68px]' :
      item.slug === 'unicef' ? 'max-w-[159px] max-h-[69px]' :
      item.slug === 'world-bank' ? 'max-w-[184px] max-h-[62px]' :
      'max-w-[73px] max-h-[73px]';
    return `<div class="flex h-[76px] w-[220px] shrink-0 items-center justify-center" role="img" aria-label="${name}">
       <img src="${url}" alt="${name}" loading="eager" decoding="async"
         class="${shape} h-auto w-auto select-none object-contain" draggable="false"/>
    </div>`;
  }

  function stop() { if (animation) { animation.cancel(); animation = null; } }
  function move(keepPhase = false) {
    const track = byId('section3-logo-track');
    const first = track?.querySelector('[data-logo-group]');
    if (!first) return;
    const distance = first.getBoundingClientRect().width;
    if (distance < 1) return;
    let phase = 0;
    if (keepPhase && animation && lastDistance) {
      const duration = animation.effect?.getComputedTiming().duration;
      if (typeof duration === 'number' && duration > 0) {
        phase = (((animation.currentTime || 0) / duration) % 1 + 1) % 1;
      }
    }
    stop();
    lastDistance = distance;
    track.style.transform = 'translate3d(0,0,0)';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    // Match earlier reference: stable 41 CSS px/second; no ease, no pause, no jump.
    const duration = Math.round(distance / 41 * 1000);
    animation = track.animate([
      { transform:'translate3d(0,0,0)' },
      { transform:`translate3d(-${distance}px,0,0)` }
    ], { duration, iterations:Infinity, easing:'linear', fill:'both' });
    if (keepPhase && phase) animation.currentTime = phase * duration;
  }
  function render() {
    const track = byId('section3-logo-track');
    if (!track) return;
    const logos = Array.isArray(window.SITE_DATA?.trustedLogos) ? window.SITE_DATA.trustedLogos : [];
    stop();
    if (!logos.length) { track.innerHTML = ''; return; }
    const inner = logos.map(logoItem).join('');
    // Identical copies, including identical trailing gap: animation resets invisibly.
    const groupClass = 'flex h-full shrink-0 items-center gap-[28px] pr-[28px]';
    track.innerHTML = `<div data-logo-group class="${groupClass}">${inner}</div><div aria-hidden="true" class="${groupClass}">${inner}</div>`;
    move(false);
  }
  function init() {
    const root = byId('section3');
    if (!root) return;
    render();
    if (root.dataset.bound === 'true') return;
    root.dataset.bound = 'true';
    if ('ResizeObserver' in window) {
      observer = new ResizeObserver(() => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => { scheduled = false; move(true); });
      });
      observer.observe(byId('section3-logo-window'));
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) animation?.pause(); else animation?.play();
    });
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.addEventListener?.('change', () => move(false));
  }
  window.initSection3 = init;
  window.renderSection3 = render;
})();

