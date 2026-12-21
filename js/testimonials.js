// ============================================================================
// HERO TESTIMONIALS RENDERER + DESKTOP DRAG-TO-SCROLL
// - Renders sleek compact review cards from window.SITE_CONFIG.testimonials
// - Shows avatar initial, author, inline stars + meta, optional badge, 3-dot icon
// - Desktop: click & drag to scroll horizontally (+ Shift + mouse wheel)
// - Mobile: smooth native touch swipe with no page width blowout
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const mount = document.getElementById('heroTestimonials');
  if (!mount || !cfg || !Array.isArray(cfg.testimonials) || !cfg.testimonials.length) return;

  function getInitial(item) {
    if (item.initial) return item.initial;
    const name = (item.author || 'A').trim();
    return name.charAt(0).toUpperCase();
  }

  const cardsHtml = cfg.testimonials.map(item => {
    const initial = getInitial(item);
    const meta = item.meta || item.role || '';
    const badgeHtml = item.badge
      ? `<span class="testimonial-badge">${item.badge}</span>`
      : '';

    return `
      <article class="testimonial-card">
        <div class="testimonial-top">
          <div class="testimonial-avatar" aria-hidden="true">${initial}</div>
          <div class="testimonial-head">
            <div class="testimonial-author">${item.author}</div>
            <div class="testimonial-sub">
              <span class="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</span>
              ${meta ? `<span class="testimonial-meta">${meta}</span>` : ''}
              ${badgeHtml}
            </div>
          </div>
          <span class="testimonial-dots" aria-hidden="true">⋮</span>
        </div>
        <p class="testimonial-quote">${item.quote}</p>
      </article>
    `;
  }).join('');

  mount.innerHTML = `
    <div class="testimonials-track" tabindex="0" aria-label="Client testimonials">
      ${cardsHtml}
    </div>
  `;

  const track = mount.querySelector('.testimonials-track');
  if (!track) return;

  // --------------------------------------------------------------------------
  // Desktop mouse drag-to-scroll (touch uses native scrolling)
  // --------------------------------------------------------------------------
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;

  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    isDown = true;
    startX = e.clientX;
    startScrollLeft = track.scrollLeft;
    track.classList.add('is-dragging');
    track.setPointerCapture(e.pointerId);
  });

  track.addEventListener('pointermove', (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    track.scrollLeft = startScrollLeft - dx;
  });

  const endDrag = (e) => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove('is-dragging');
    if (e && e.pointerId != null && track.hasPointerCapture?.(e.pointerId)) {
      track.releasePointerCapture(e.pointerId);
    }
  };

  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  track.addEventListener('dragstart', (e) => e.preventDefault());

  track.addEventListener('wheel', (e) => {
    if (e.shiftKey && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      track.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });
})();
