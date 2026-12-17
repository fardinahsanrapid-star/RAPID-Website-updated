(function() {
    'use strict';

    var lastFocus = null;

    function get(id) {
        return document.getElementById(id);
    }

    function esc(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function safeSrc(source) {
        var url = String(source || '');

        var localImage =
            /^\.\/assets\/[a-z0-9%._/ ()-]+\.(png|jpe?g|webp)$/i.test(url);

        var base64Image =
            /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(url);

        return localImage || base64Image ? url : '';
    }

    function titleKey(value) {
        return String(value || '')
            .toLowerCase()
            .normalize('NFKD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[’‘]/g, "'")
            .replace(/[^a-z0-9]+/g, ' ')
            .trim();
    }

    // Add hover CSS directly to the document
    function addHoverCSS() {
        if (get('rapid-section2-hover-style')) return;

        var style = document.createElement('style');
        style.id = 'rapid-section2-hover-style';

        style.textContent = `
            #section2 .rapid-policy-card {
                position: relative;
                transition: transform .4s ease, box-shadow .4s ease;
            }

            #section2 .rapid-policy-card__content {
                background-color: #ffffff;
                transition: background-color .4s ease;
            }

            #section2 .rapid-policy-card:hover .rapid-policy-card__content,
            #section2 .rapid-policy-card:focus-within .rapid-policy-card__content {
                background-color: #20409A !important;
            }

            #section2 .rapid-policy-card:hover .rapid-policy-card__meta,
            #section2 .rapid-policy-card:focus-within .rapid-policy-card__meta {
                color: #E5ECFF !important;
            }

            #section2 .rapid-policy-card:hover .rapid-policy-card__title,
            #section2 .rapid-policy-card:hover .rapid-policy-card__read-more,
            #section2 .rapid-policy-card:focus-within .rapid-policy-card__title,
            #section2 .rapid-policy-card:focus-within .rapid-policy-card__read-more {
                color: #ffffff !important;
            }

            #section2 .rapid-policy-card:hover .rapid-policy-card__dot {
                background-color: #ffffff !important;
            }

            #section2 .rapid-policy-card:hover .rapid-policy-card__separator {
                color: #CBD8FF !important;
            }

            #section2 .rapid-policy-card:hover {
                transform: translateY(-4px);
                box-shadow: 0 18px 40px rgba(22,53,68,.16);
                z-index: 10;
            }

            @media (prefers-reduced-motion: reduce) {
                #section2 .rapid-policy-card,
                #section2 .rapid-policy-card__content {
                    transition: none !important;
                }
            }
        `;

        document.head.appendChild(style);
    }

    // Directly change the card's inline styles
    function setCardHover(card, active) {
        if (!card) return;

        var panel = card.querySelector('.rapid-policy-card__content');
        var meta = card.querySelector('.rapid-policy-card__meta');
        var title = card.querySelector('.rapid-policy-card__title');
        var readMore = card.querySelector('.rapid-policy-card__read-more');
        var dot = card.querySelector('.rapid-policy-card__dot');
        var separator = card.querySelector('.rapid-policy-card__separator');

        if (active) {
            if (panel) panel.style.setProperty('background-color', '#20409A', 'important');
            if (meta) meta.style.setProperty('color', '#E5ECFF', 'important');
            if (title) title.style.setProperty('color', '#FFFFFF', 'important');
            if (readMore) readMore.style.setProperty('color', '#FFFFFF', 'important');
            if (dot) dot.style.setProperty('background-color', '#FFFFFF', 'important');
            if (separator) separator.style.setProperty('color', '#CBD8FF', 'important');

            card.style.zIndex = '10';
            card.style.transform = 'translateY(-4px)';
            card.style.boxShadow = '0 18px 40px rgba(22,53,68,.16)';
        } else {
            if (panel) panel.style.removeProperty('background-color');
            if (meta) meta.style.removeProperty('color');
            if (title) title.style.removeProperty('color');
            if (readMore) readMore.style.removeProperty('color');
            if (dot) dot.style.removeProperty('background-color');
            if (separator) separator.style.removeProperty('color');

            card.style.zIndex = '';
            card.style.transform = '';
            card.style.boxShadow = '';
        }
    }

    // Event delegation: works for dynamically generated cards
    function bindHoverEvents(grid) {
        if (grid.getAttribute('data-rapid-hover-bound') === 'true') return;

        grid.setAttribute('data-rapid-hover-bound', 'true');

        grid.addEventListener('pointerover', function(event) {
            var element = event.target;
            var card = element && element.closest ?
                element.closest('.rapid-policy-card') :
                null;

            if (!card || !grid.contains(card)) return;

            if (event.relatedTarget && card.contains(event.relatedTarget)) return;

            setCardHover(card, true);
        });

        grid.addEventListener('pointerout', function(event) {
            var element = event.target;
            var card = element && element.closest ?
                element.closest('.rapid-policy-card') :
                null;

            if (!card || !grid.contains(card)) return;

            if (event.relatedTarget && card.contains(event.relatedTarget)) return;

            setCardHover(card, false);
        });

        grid.addEventListener('focusin', function(event) {
            var card = event.target.closest ?
                event.target.closest('.rapid-policy-card') :
                null;

            if (card && grid.contains(card)) {
                setCardHover(card, true);
            }
        });

        grid.addEventListener('focusout', function(event) {
            var card = event.target.closest ?
                event.target.closest('.rapid-policy-card') :
                null;

            if (!card || !grid.contains(card)) return;

            if (event.relatedTarget && card.contains(event.relatedTarget)) return;

            setCardHover(card, false);
        });
    }

    function detailUrl(item) {
        var archive = Array.isArray(window.RAPID_POLICY_ARCHIVE) ?
            window.RAPID_POLICY_ARCHIVE : [];

        var record = archive.find(function(entry) {
            return titleKey(entry.title) === titleKey(item.title);
        });

        return record ?
            './policy-briefs/details.html?id=' + encodeURIComponent(record.id) :
            './policy-briefs/index.html';
    }

    function render() {
        var grid = get('policy-brief-grid');
        if (!grid) return;

        addHoverCSS();

        var items = window.SITE_DATA &&
            Array.isArray(window.SITE_DATA.policyBriefs) ?
            window.SITE_DATA.policyBriefs : [];

        grid.innerHTML = items.map(function(item) {
            var image = safeSrc(item.image);
            var destination = detailUrl(item);

            return `
                <article class="rapid-policy-card flex h-full min-w-0 flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_5px_20px_rgba(22,53,68,0.055)]">

                    <a href="${destination}"
                       class="block w-full overflow-hidden text-left"
                       aria-label="Read ${esc(item.title)}">

                        <img
                            src="${image}"
                            loading="lazy"
                            alt="Cover of ${esc(item.title)}"
                            class="aspect-[650/380] w-full object-cover"
                        />
                    </a>

                    <div class="rapid-policy-card__content flex min-h-[184px] flex-1 flex-col px-5 pb-5 pt-4">

                        <div class="rapid-policy-card__meta flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.11em] text-[#6a775d]">

                            <span class="rapid-policy-card__dot h-[6px] w-[6px] rounded-full bg-[#72984a]"></span>

                            ${esc(item.type)}

                            <span class="rapid-policy-card__separator text-[#98a2a9]">•</span>

                            ${esc(item.month)}

                        </div>

                        <h3 class="rapid-policy-card__title mt-[10px] line-clamp-3 text-[16px] font-semibold leading-[1.36] tracking-[-0.016em] text-[#152d38] sm:text-[17px]">
                            ${esc(item.title)}
                        </h3>

                        <a href="${destination}"
                           class="rapid-policy-card__read-more mt-auto inline-flex w-fit items-center gap-2 pt-[17px] text-[12px] font-semibold text-[#18436c]">

                            Read More <span aria-hidden="true">→</span>

                        </a>

                    </div>

                </article>
            `;
        }).join('');

        bindHoverEvents(grid);
    }

    function close() {
        var backdrop = get('policy-detail-backdrop');
        if (!backdrop) return;

        backdrop.classList.add('hidden');
        backdrop.classList.remove('flex');

        document.body.classList.remove('overflow-hidden');

        if (lastFocus && typeof lastFocus.focus === 'function') {
            lastFocus.focus();
        }
    }

    function open(index) {
        var items = window.SITE_DATA && window.SITE_DATA.policyBriefs;
        var item = items && items[index];

        if (!item) return;

        lastFocus = document.activeElement;

        var title = get('policy-modal-title');
        var meta = get('policy-modal-meta');
        var cover = get('policy-modal-cover');
        var link = get('policy-modal-link');
        var backdrop = get('policy-detail-backdrop');

        if (!title || !meta || !cover || !link || !backdrop) return;

        title.textContent = item.title;
        meta.textContent = item.type + ' · ' + item.month;

        cover.src = safeSrc(item.image);
        cover.alt = 'Cover of ' + item.title;

        link.href = item.href ||
            'https://www.rapidbd.org/category/publications/policy-briefs/';

        backdrop.classList.remove('hidden');
        backdrop.classList.add('flex');

        document.body.classList.add('overflow-hidden');

        var closeButton = get('policy-modal-close');
        if (closeButton) closeButton.focus();
    }

    function init() {
        var section = get('section2');
        if (!section) return;

        addHoverCSS();
        render();

        if (section.dataset.bound === 'true') return;

        section.dataset.bound = 'true';

        var closeButton = get('policy-modal-close');
        if (closeButton) {
            closeButton.addEventListener('click', close);
        }

        var backdrop = get('policy-detail-backdrop');
        if (backdrop) {
            backdrop.addEventListener('click', function(event) {
                if (event.target === event.currentTarget) close();
            });
        }

        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') close();
        });
    }

    window.initSection2 = init;
    window.renderSection2 = render;

    // Also initialize when this script loads after the section is present
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();