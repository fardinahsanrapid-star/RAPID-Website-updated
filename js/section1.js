
/* =====================================================
   RAPID SECTION 1
   FIVE IMAGE SLIDER
   FINAL APPROVED MOSAIC GRID
===================================================== */

(function () {

  'use strict';

  /* ================================================
     SLIDE CONTENT
  ================================================ */

  const slides = [

    {
      headline: 'Session',

      title:
        'Learning and Professional Growth: Inspired by the Jack Lovell Fellowship',

      image:
        './assets/images/session-1.png'
    },

    {
      headline: 'Workshop',

      title:
        'Empowering Women Entrepreneurs through Financial Literacy and Business Management',

      image:
        './assets/images/workshop-1.png'
    },

    {
      headline: 'Validation Workshop',

      title:
        'Findings of the study “Workers in the Textile Recycling Value Chain, Bangladesh”',

      image:
        './assets/images/workshop-2.png'
    },

    {
      headline: 'FGDs & Stakeholder Consultation',

      title:
        'FGDs and stakeholder consultation under the Bangladesh Regional Connectivity Project-1 (BRCP-1), implemented by the Ministry of Commerce',

      image:
        './assets/images/BRCP-1.png'
    },

    {
      headline: 'Lecture',

      title:
        'The Changing Landscape of Bangladesh–EU Trade Relations: LDC Graduation, Preference Erosion and Intensifying Competition',

      image:
        './assets/images/lecture-1.png'
    }

  ];


  /* ================================================
     SETTINGS
  ================================================ */

  const SLIDE_INTERVAL = 5500;

  let activeIndex = 0;

  let visibleLayer = 0;

  let intervalId = null;

  let transitionId = 0;

  let isHovered = false;

  let isFocused = false;


  /* ================================================
     HELPERS
  ================================================ */

  const get = (id) =>
    document.getElementById(id);


  /* ================================================
     INITIALIZATION
  ================================================ */

  function initSection1() {

    const section = get('section1');

    const slider = get('rapid-main-slider');

    if (!section || !slider) {
      return;
    }

    // Prevent duplicate initialization.

    if (slider.dataset.sliderReady === 'true') {
      return;
    }

    slider.dataset.sliderReady = 'true';


    /* DOM ELEMENTS */

    const titleElement =
      get('rapid-slide-title');

    const descriptionElement =
      get('rapid-slide-description');

    const dotsContainer =
      get('rapid-slider-dots');

    const previousButton =
      get('rapid-slide-prev');

    const nextButton =
      get('rapid-slide-next');

    const images = [

      get('rapid-slide-image-1'),

      get('rapid-slide-image-2')

    ];


    if (
      !titleElement ||
      !descriptionElement ||
      !dotsContainer ||
      !previousButton ||
      !nextButton ||
      images.some(image => !image)
    ) {

      console.error(
        '[RAPID] Section 1 slider elements missing.'
      );

      return;
    }


    /* ============================================
       NAVBAR HEIGHT
    ============================================ */

    function updateNavbarHeight() {

      const navbar = get('navbar-root');

      let height = 64;

      if (navbar) {

        const measured =
          navbar.getBoundingClientRect().height;

        if (measured > 0) {
          height = Math.ceil(measured);
        }

      }

      section.style.setProperty(
        '--rapid-navbar-height',
        height + 'px'
      );

    }

    updateNavbarHeight();

    window.addEventListener(
      'resize',
      updateNavbarHeight,
      { passive: true }
    );


    /* ============================================
       PRELOAD SLIDE IMAGES
    ============================================ */

    slides.forEach((slide, index) => {

      if (index === 0) return;

      const preload = new Image();

      preload.src = slide.image;

    });


    /* ============================================
       CREATE DOTS
    ============================================ */

    dotsContainer.replaceChildren();

    slides.forEach((slide, index) => {

      const dot =
        document.createElement('button');

      dot.type = 'button';

      dot.className = 'rapid-dot';

      dot.dataset.slideIndex = String(index);

      dot.setAttribute(
        'aria-label',
        `Go to slide ${index + 1}: ${slide.headline}`
      );

      dot.setAttribute(
        'aria-current',
        String(index === 0)
      );

      dotsContainer.appendChild(dot);

    });


    /* ============================================
       UPDATE DOTS
    ============================================ */

    function updateDots() {

      const dots =
        dotsContainer.querySelectorAll(
          '.rapid-dot'
        );

      dots.forEach((dot, index) => {

        dot.setAttribute(
          'aria-current',
          String(index === activeIndex)
        );

      });

    }


    /* ============================================
       IMAGE CROSSFADE
    ============================================ */

    function changeImage(imageUrl) {

      const requestId = ++transitionId;

      const currentImage =
        images[visibleLayer];

      const nextLayer =
        1 - visibleLayer;

      const nextImage =
        images[nextLayer];

      let revealed = false;


      function reveal() {

        if (
          revealed ||
          requestId !== transitionId
        ) {
          return;
        }

        revealed = true;

        nextImage.classList.add(
          'is-visible'
        );

        currentImage.classList.remove(
          'is-visible'
        );

        visibleLayer = nextLayer;

      }


      nextImage.onload = reveal;

      nextImage.onerror = function () {

        if (requestId !== transitionId) {
          return;
        }

        console.error(
          '[RAPID] Image loading failed:',
          imageUrl
        );

      };


      nextImage.src = imageUrl;


      // Handle cached images.

      if (
        nextImage.complete &&
        nextImage.naturalWidth > 0
      ) {

        reveal();

      }

    }


    /* ============================================
       SHOW SLIDE
    ============================================ */

    function showSlide(index, updateImage = true) {

      activeIndex =
        (index + slides.length) % slides.length;

      const slide =
        slides[activeIndex];


      // Headline.

      titleElement.textContent =
        slide.headline;


      // Full description.

      descriptionElement.textContent =
        slide.title;


      // Image.

      if (updateImage) {

        changeImage(slide.image);

      }


      // Dots.

      updateDots();

    }


    /* ============================================
       STOP AUTOPLAY
    ============================================ */

    function stopAutoplay() {

      if (intervalId !== null) {

        window.clearInterval(intervalId);

        intervalId = null;

      }

    }


    /* ============================================
       START AUTOPLAY
    ============================================ */

    function startAutoplay() {

      stopAutoplay();

      if (
        isHovered ||
        isFocused ||
        document.hidden
      ) {

        return;

      }


      intervalId = window.setInterval(
        function () {

          showSlide(activeIndex + 1);

        },
        SLIDE_INTERVAL
      );

    }


    /* ============================================
       MANUAL NAVIGATION
    ============================================ */

    function goToSlide(index) {

      showSlide(index);

      startAutoplay();

    }


    /* NEXT */

    nextButton.addEventListener(
      'click',
      function () {

        goToSlide(activeIndex + 1);

      }
    );


    /* PREVIOUS */

    previousButton.addEventListener(
      'click',
      function () {

        goToSlide(activeIndex - 1);

      }
    );


    /* ============================================
       DOT CLICK
    ============================================ */

    dotsContainer.addEventListener(
      'click',
      function (event) {

        const dot = event.target.closest(
          '[data-slide-index]'
        );

        if (!dot) return;

        goToSlide(
          Number(dot.dataset.slideIndex)
        );

      }
    );


    /* ============================================
       PAUSE ON HOVER
    ============================================ */

    slider.addEventListener(
      'mouseenter',
      function () {

        isHovered = true;

        stopAutoplay();

      }
    );


    slider.addEventListener(
      'mouseleave',
      function () {

        isHovered = false;

        startAutoplay();

      }
    );


    /* ============================================
       KEYBOARD FOCUS
    ============================================ */

    slider.addEventListener(
      'focusin',
      function () {

        isFocused = true;

        stopAutoplay();

      }
    );


    slider.addEventListener(
      'focusout',
      function (event) {

        if (
          !slider.contains(event.relatedTarget)
        ) {

          isFocused = false;

          startAutoplay();

        }

      }
    );


    /* ============================================
       TAB VISIBILITY
    ============================================ */

    document.addEventListener(
      'visibilitychange',
      startAutoplay
    );


    /* ============================================
       MOBILE SWIPE
    ============================================ */

    let touchStartX = null;

    slider.addEventListener(
      'touchstart',
      function (event) {

        touchStartX =
          event.changedTouches[0].screenX;

      },
      { passive: true }
    );


    slider.addEventListener(
      'touchend',
      function (event) {

        if (touchStartX === null) return;

        const touchEndX =
          event.changedTouches[0].screenX;

        const distance =
          touchEndX - touchStartX;

        touchStartX = null;


        if (Math.abs(distance) > 60) {

          if (distance < 0) {

            goToSlide(activeIndex + 1);

          } else {

            goToSlide(activeIndex - 1);

          }

        }

      },
      { passive: true }
    );


    /* ============================================
       INITIAL SLIDE
    ============================================ */

    showSlide(0, false);


    /* ============================================
       START SLIDER
    ============================================ */

    startAutoplay();


    console.log(
      '[RAPID] Section 1 initialized successfully. ' +
      slides.length + ' slides loaded.'
    );

  }


  /* ================================================
     CONNECT WITH EXISTING APP.JS
  ================================================ */

  window.initSection1 = initSection1;

})();
