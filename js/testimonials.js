// ============================================================================
// HERO TESTIMONIALS RENDERER — CONTINUOUS SLOW MARQUEE
// - Renders compact review cards from window.SITE_CONFIG.testimonials
// - Shows author, 5 stars, and a clickable social handle with platform icon
// - Platform icon changes automatically based on socialPlatform in config.js
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const mount = document.getElementById('heroTestimonials');
  if (!mount || !cfg || !Array.isArray(cfg.testimonials) || !cfg.testimonials.length) return;

  // Small inline SVG icons for social links (16x16 visual size)
  const SOCIAL_ICONS = {
    instagram: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    dribbble: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm9.885 11.441c-2.575-.422-4.943-.445-7.103-.073-.244-.56-.61-1.354-1.048-2.155 2.715-1.145 4.756-2.652 6.001-3.92a9.845 9.845 0 0 1 2.15 6.148zm-3.367-7.469c-1.13 1.165-3.018 2.56-5.606 3.607-1.733-3.195-3.666-5.85-3.965-6.27a9.888 9.888 0 0 1 9.571 2.663zM7.218 1.833c.282.378 2.186 3.028 3.935 6.18-3.965 1.054-7.47 1.037-7.85 1.03a9.92 9.92 0 0 1 3.915-7.21zM2.008 12.01c0-.094.002-.188.003-.281.367.008 4.487.06 8.706-1.206.245.476.478.96.693 1.442-3.42 1.02-6.41 3.42-7.33 4.23A9.912 9.912 0 0 1 2.008 12.01zm3.163 5.805c.62-.72 3.108-2.863 6.515-3.86 1.168 3.032 1.647 5.576 1.77 6.308a9.94 9.94 0 0 1-8.285-2.448zm10.022 1.62c-.09-.532-.535-2.96-1.63-5.95 2.025-.325 3.996-.292 6.203.08a9.946 9.946 0 0 1-4.573 5.87z"/></svg>`,
    behance: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
  };

  function getInitial(item) {
    if (item.initial) return item.initial;
    const name = (item.author || 'A').trim();
    return name.charAt(0).toUpperCase();
  }

  function buildSocialHtml(item) {
    if (!item.socialHandle) return '';

    const platform = (item.socialPlatform || 'instagram').toLowerCase();
    const icon = SOCIAL_ICONS[platform] || SOCIAL_ICONS.instagram;
    const url = item.socialUrl || '#';

    return `
      <a class="testimonial-social" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${platform} profile ${item.socialHandle}">
        <span class="testimonial-social-icon" aria-hidden="true">${icon}</span>
        <span class="testimonial-social-handle">${item.socialHandle}</span>
      </a>
    `;
  }

  function buildCards(ariaHidden) {
    return cfg.testimonials.map(item => {
      const initial = getInitial(item);
      const socialHtml = buildSocialHtml(item);

      return `
        <article class="testimonial-card" ${ariaHidden ? 'aria-hidden="true"' : ''}>
          <div class="testimonial-top">
            <div class="testimonial-avatar" aria-hidden="true">${initial}</div>
            <div class="testimonial-head">
              <div class="testimonial-author">${item.author}</div>
              <div class="testimonial-sub">
                <span class="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</span>
                ${socialHtml}
              </div>
            </div>
          </div>
          <p class="testimonial-quote">${item.quote}</p>
        </article>
      `;
    }).join('');
  }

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
