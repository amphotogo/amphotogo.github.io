// ============================================================================
// HERO TESTIMONIALS RENDERER — CONTINUOUS SLOW RIGHT-TO-LEFT LOOP
// - Renders compact review cards from window.SITE_CONFIG.testimonials
// - Duplicates the card group so the marquee loops seamlessly
// - Pauses automatically when hovered/focused so quotes can be read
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

  function buildCards(ariaHidden) {
    return cfg.testimonials.map(item => {
      const initial = getInitial(item);
      const meta = item.meta || item.role || '';
      const badgeHtml = item.badge
        ? `<span class="testimonial-badge">${item.badge}</span>`
        : '';

      return `
        <article class="testimonial-card" ${ariaHidden ? 'aria-hidden="true"' : ''}>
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
          </div>
          <p class="testimonial-quote">${item.quote}</p>
        </article>
      `;
    }).join('');
  }

  // Two identical groups side-by-side allow a seamless -50% translate loop
  mount.innerHTML = `
    <div class="testimonials-track" aria-label="Client testimonials">
      <div class="testimonials-group">
        ${buildCards(false)}
      </div>
      <div class="testimonials-group" aria-hidden="true">
        ${buildCards(true)}
      </div>
    </div>
  `;
})();
