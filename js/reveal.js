// ============================================================================
// SCROLL REVEAL ANIMATION
// - Adds a snappy fade + lift effect to sections and cards as they enter view.
// - Resets when scrolled out so elements animate again when scrolling up/down.
// - Automatically handles cards added later by Supabase (portfolio + blog).
// - Fully respects "prefers-reduced-motion" for accessibility.
// ============================================================================

(function () {
  const html = document.documentElement;

  // If the visitor prefers reduced motion, skip animations entirely
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  // Enable CSS reveal rules only when JS is available (prevents hidden content if JS fails)
  html.classList.add('js-reveal');

  // Elements that should animate in when scrolled into view
  const STATIC_SELECTORS = [
    '.hero-copy',
    '.hero-media',
    '.category-bar',
    '.page-section > .container > h1',
    '.contact-section',
    '.site-footer',
    '.blog-post-content'
  ];

  // Elements rendered dynamically by main.js / blog.js
  const DYNAMIC_SELECTORS = [
    '#portfolioGrid .card',
    '#blogList .blog-card'
  ];

  // IntersectionObserver watches when elements enter/leave the screen
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        // Remove class when out of view so it animates again on scroll up/down
        entry.target.classList.remove('is-visible');
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -32px 0px'
  });

  // Apply reveal class + stagger delay to a list of elements
  function tagElements(selector, staggerMs) {
    const nodes = document.querySelectorAll(selector);
    nodes.forEach((el, index) => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
        if (staggerMs > 0) {
          const delay = (index % 6) * staggerMs;
          el.style.setProperty('--reveal-delay', `${delay}ms`);
        }
        observer.observe(el);
      }
    });
  }

  // Run on initial elements
   function scan() {
    STATIC_SELECTORS.forEach(sel => tagElements(sel, 0));
    tagElements('.packs-grid .pack-card', 60);
    tagElements('.extras-grid .extra-box', 80);
    tagElements('.extras-cta', 0);
    DYNAMIC_SELECTORS.forEach(sel => tagElements(sel, 60));
  }

  // Re-scan when main.js or blog.js injects new cards after Supabase loads
  const mutationObserver = new MutationObserver(() => {
    DYNAMIC_SELECTORS.forEach(sel => tagElements(sel, 65));
  });

  const start = () => {
    scan();
    mutationObserver.observe(document.body, { childList: true, subtree: true });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
