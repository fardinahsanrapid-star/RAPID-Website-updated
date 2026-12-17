/**
 * RAPID Homepage (2026)
 * Scope: video cards, accessible preview modal and homepage search link.
 * All publication, project and team records remain in the existing data files.
 * No unverified YouTube URL is assumed to exist.
 */
(() => {
  'use strict';

  const byId = (id) => document.getElementById(id);
  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  const PLAY_ICON = '<span class="rh-play-bubble" aria-hidden="true">▶</span>';
  let previousFocus = null;

  /** Existing video art and original archive videos; no invented playback URLs. */
  function getHomeVideos() {
    const archive = Array.isArray(window.SITE_DATA?.videos)
      ? window.SITE_DATA.videos
      : [];

    return [
      {
        id: 'homepage-policy-dialogue',
        title: 'Policy Dialogue: Jobs, Skills and the Future of Work',
        category: 'Featured RAPID Spotlight',
        image: './assets/images/home-spotlight-featured.jpg',
        youtubeUrl: null
      },
      {
        id: 'homepage-validation-workshop',
        title: 'Validation Workshop: Workers in the Textile Recycling Value Chain',
        category: '12:36 · Workshop',
        image: './assets/images/home-video-validation.jpg',
        youtubeUrl: null
      },
      {
        id: 'homepage-inception-meeting',
        title: 'Inception Meeting: National Tariff Policy 2023 Study',
        category: '14:07 · Meeting',
        image: './assets/images/home-video-inception.jpg',
        youtubeUrl: null
      },
      ...archive.slice(0, 2)
    ];
  }

  function featuredVideoCard(video) {
    return `<button type="button" class="rh-featured-video-button"
      data-rapid-video="${escapeHTML(video.id)}"
      aria-label="View video preview: ${escapeHTML(video.title)}">
      <span class="rh-featured-video-thumb">
        <img src="${escapeHTML(video.image)}" alt="${escapeHTML(video.title)}" loading="lazy">
        ${PLAY_ICON}
      </span>
      <span class="rh-latest-label">Latest Spotlight</span>
      <strong class="rh-featured-video-title">${escapeHTML(video.title)}</strong>
    </button>`;
  }

  function smallVideoCard(video) {
    return `<button type="button" class="rh-mini-video"
      data-rapid-video="${escapeHTML(video.id)}"
      aria-label="View video preview: ${escapeHTML(video.title)}">
      <span class="rh-mini-video-photo">
        <img src="${escapeHTML(video.image)}" alt="" loading="lazy">
        ${PLAY_ICON}
      </span>
      <span class="rh-mini-video-text">
        <strong>${escapeHTML(video.title)}</strong>
        <small>${escapeHTML(video.category)}</small>
      </span>
    </button>`;
  }

  /** Reject arbitrary iframe URLs; only verified 11-character YouTube IDs work. */
  function verifiedYouTubeEmbed(url) {
    if (!url) return null;
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'https:') return null;
      let id = '';
      if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(parsed.hostname)) {
        id = parsed.searchParams.get('v') ||
          parsed.pathname.match(/^\/(?:shorts|embed)\/([\w-]{11})$/)?.[1] || '';
      } else if (parsed.hostname === 'youtu.be') {
        id = parsed.pathname.slice(1);
      }
      return /^[\w-]{11}$/.test(id)
        ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`
        : null;
    } catch {
      return null;
    }
  }

  function showVideo(video, trigger) {
    const modal = byId('rh-video-modal');
    const body = byId('rh-modal-body');
    const heading = byId('rh-modal-title');
    if (!modal || !body || !heading) return;

    previousFocus = trigger;
    heading.textContent = video.title;
    const embed = verifiedYouTubeEmbed(video.youtubeUrl);

    if (embed) {
      body.innerHTML = `<iframe title="${escapeHTML(video.title)}"
        src="${escapeHTML(embed)}"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    } else {
      body.innerHTML = `<img src="${escapeHTML(video.image)}" alt="${escapeHTML(video.title)}">
        <p>Preview thumbnail only. Add a verified video URL in
        <code>js/homepage-redesign.js</code> or <code>js/data.js</code>
        to enable playback.</p>`;
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    byId('rh-modal-close')?.focus();
  }

  function closeVideo() {
    const modal = byId('rh-video-modal');
    if (!modal) return;
    modal.hidden = true;
    byId('rh-modal-body')?.replaceChildren();
    document.body.style.overflow = '';
    previousFocus?.focus?.();
  }

  /** Called by js/app.js AFTER navbar.html has loaded. */
  window.initHomepageNavigation = () => {
    const row = byId('site-header')?.querySelector(':scope > div');
    if (!row || byId('rh-header-search')) return;

    const link = document.createElement('a');
    link.id = 'rh-header-search';
    link.href = './publications/index.html';
    link.setAttribute('aria-label', 'Search RAPID publications');
    link.title = 'Search RAPID publications';
    link.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
      aria-hidden="true"><circle cx="11" cy="11" r="7"></circle>
      <path d="m20 20-4-4"></path></svg>`;
    row.insertBefore(link, byId('mobile-toggle'));
  };

  function initHomepageVideos() {
    const videos = getHomeVideos();
    const featured = byId('rh-featured-video');
    const moreVideos = byId('rh-video-grid');
    if (featured && videos[0]) featured.innerHTML = featuredVideoCard(videos[0]);
    if (moreVideos) moreVideos.innerHTML = videos.slice(1, 5).map(smallVideoCard).join('');

    byId('section5')?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-rapid-video]');
      if (!button) return;
      const selected = videos.find((video) => video.id === button.dataset.rapidVideo);
      if (selected) showVideo(selected, button);
    });

    byId('rh-modal-close')?.addEventListener('click', closeVideo);
    byId('rh-video-modal')?.addEventListener('click', (event) => {
      if (event.target === event.currentTarget) closeVideo();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && byId('rh-video-modal')?.hidden === false) {
        closeVideo();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomepageVideos, { once: true });
  } else {
    initHomepageVideos();
  }
})();
