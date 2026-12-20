// ============================================================================
// HERO TESTIMONIALS RENDERER
// Reads window.SITE_CONFIG.testimonials and renders a sleek horizontal strip.
// Edit quotes/names in js/config.js — no need to change this file.
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const mount = document.getElementById('heroTestimonials');
  if (!mount || !cfg || !Array.isArray(cfg.testimonials) || !cfg.testimonials.length) return;

  const cardsHtml = cfg.testimonials.map(item => `
    <article class="testimonial-card">
      <div class="testimonial-stars" aria-hidden="true">★★★★★</div>
      <p class="testimonial-quote">“${item.quote}”</p>
      <div class="testimonial-author">
        ${item.author}${item.role ? ` <span class="testimonial-role">· ${item.role}</span>` : ''}
      </div>
    </article>
  `).join('');

  mount.innerHTML = `
    <div class="testimonials-track" tabindex="0" aria-label="Client testimonials">
      ${cardsHtml}
    </div>
  `;
})();
