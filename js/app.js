/* RAPID modular site bootstrap. Each route is a real HTML page. */
(function () {
  'use strict';
  async function loadFragment(selector, path) {
    const el = document.querySelector(selector); if (!el) return;
    const res = await fetch(path, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`Could not load ${path}: ${res.status}`);
    const html = await res.text();
    if (selector === '#navbar-root') {
      // The shared navbar may already have mounted while this fetch was pending.
      if (!el.isConnected || document.getElementById('site-header')) return;
      const parsed = new DOMParser().parseFromString(html, 'text/html');
      const newNavbar = parsed.querySelector('#site-header');
      if (!newNavbar) throw new Error('New RAPID navbar is missing #site-header');
      el.replaceWith(document.importNode(newNavbar, true));
    } else {
      el.innerHTML = html;
    }
  }
  async function start() {
    const mode = document.body.dataset.page;
    try {
      const fragments = [loadFragment('#navbar-root', './navbar.html')];
      if (mode === 'home') {
        for (let i = 1; i <= 5; i++)fragments.push(loadFragment(`#section${i}-root`, `./sections/section${i}.html`));
        fragments.push(loadFragment('#reports-home-root', './sections/reports-summaries.html'));
      }
      await Promise.all(fragments);
      window.initNavbar?.();
      if (mode === 'homepage-2026') window.initHomepageNavigation?.();
      if (mode === 'home') {
        for (let i = 1; i <= 5; i++)window[`initSection${i}`]?.();
        window.initReportsHome?.();
      } else if (mode === 'policy') {
        window.initPolicyArchive?.();
      } else if (mode === 'working') {
        window.initWorkingArchive?.();
      } else if (mode === 'videos') {
        window.initSection5?.();
        window.initVideosArchive?.();
      } else if (mode === 'projects') {
        window.initRapidProjects?.();
      } else if (mode === 'newsletter') {
        window.initRapidNewsletter?.();
      }
      // The navigation and all section anchors work with normal page links.
      if (mode === 'home' && window.location.hash) {
        const target = document.getElementById(window.location.hash.slice(1));
        if (target) requestAnimationFrame(() => target.scrollIntoView());
      }
    } catch (err) {
      console.error('[RAPID] Could not initialize page', err);
      const root = document.getElementById('navbar-root');
      if (root && !root.children.length) root.innerHTML = '<div style="padding:16px">Could not load shared navigation. Run through a local web server such as VS Code Live Server (not file://).</div>';
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
