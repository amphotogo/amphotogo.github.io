// ============================================================================
// THEME TOGGLE + REUSABLE CONTACT SECTION + SOCIAL LINKS
// This file handles:
// 1. Light / Dark mode toggle (saved in browser)
// 2. Rendering the reusable contact section with Formspree
// 3. Rendering social links in the footer
// 4. Rendering the AMPHOTOGO logo (SVG replica that switches for light/dark)
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;

  // --------------------------------------------------------------------------
  // A. LIGHT / DARK THEME TOGGLE
  // --------------------------------------------------------------------------
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('amphotogo_theme', theme);
    const btn = document.querySelector('[data-theme-toggle]');
    if (btn) btn.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
  }

  window.initTheme = function () {
    const saved = localStorage.getItem('amphotogo_theme') || 'light';
    setTheme(saved);
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-theme-toggle]')) {
        const current = document.documentElement.getAttribute('data-theme');
        setTheme(current === 'dark' ? 'light' : 'dark');
      }
    });
  };

  // --------------------------------------------------------------------------
  // B. INLINE SVG LOGO (Matches uploaded logo; adapts to light/dark theme)
  // Includes: gradient ring, 4 colorful petals, "by amrit", "amphotogo"
  // --------------------------------------------------------------------------
  window.getLogoMarkup = function () {
    return `
      <svg class="brand-logo" viewBox="0 0 520 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="amphotogo by amrit">
        <defs>
          <linearGradient id="ampRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#EC6426"/>
            <stop offset="45%" stop-color="#F8A91F"/>
            <stop offset="75%" stop-color="#34b369"/>
            <stop offset="100%" stop-color="#25a9e0"/>
          </linearGradient>
        </defs>

        <!-- Outer gradient ring -->
        <circle cx="55" cy="55" r="48" fill="none" stroke="url(#ampRingGrad)" stroke-width="7"/>

        <!-- Inner black circle in light mode (uses currentColor via CSS class) -->
        <circle class="logo-inner-disc" cx="55" cy="55" r="40" fill="currentColor"/>

        <!-- Four quarter-circle pinwheel petals -->
        <!-- Red top-left -->
        <path d="M55 55 L55 29 A26 26 0 0 0 29 55 Z" fill="#e5534b"/>
        <!-- Orange/yellow top-right -->
        <path d="M55 55 L81 55 A26 26 0 0 0 55 29 Z" fill="#f7a623"/>
        <!-- Blue bottom-left -->
        <path d="M55 55 L29 55 A26 26 0 0 0 55 81 Z" fill="#25a9e0"/>
        <!-- Teal bottom-right -->
        <path d="M55 55 L55 81 A26 26 0 0 0 81 55 Z" fill="#39b8b0"/>

        <!-- Brand wordmark -->
        <text x="118" y="78" class="logo-wordmark" font-family="Poppins, sans-serif" font-weight="800" font-size="58" letter-spacing="-2">amphotogo</text>

        <!-- Byline -->
        <text x="425" y="27" class="logo-byline" font-family="Poppins, sans-serif" font-weight="400" font-size="16" letter-spacing="2">by amrit</text>
      </svg>
    `;
  };

  // Inject logo into every element with class .logo-mount
  window.mountLogos = function () {
    document.querySelectorAll('.logo-mount').forEach(el => {
      el.innerHTML = window.getLogoMarkup();
    });
  };

  // --------------------------------------------------------------------------
  // C. SOCIAL LINKS (Dribbble, Behance, IG, YT, Facebook — all /amphotogo)
  // --------------------------------------------------------------------------
  window.renderSocialLinks = function () {
    document.querySelectorAll('[data-social-links]').forEach(mount => {
      mount.innerHTML = cfg.socials.map(s =>
        `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name}</a>`
      ).join('');
    });
  };

  // --------------------------------------------------------------------------
  // D. REUSABLE CONTACT SECTION (Formspree)
  // Can be inserted on any page using <div id="contactMount"></div>
  // --------------------------------------------------------------------------
  window.renderContactSection = function (mount) {
    if (!mount) return;
    mount.innerHTML = `
      <section class="contact-section" id="contact">
        <div class="container contact-grid">
          <div class="contact-info">
            <h2>${cfg.contact.heading}</h2>
            <p>${cfg.contact.text}</p>
            <p>
              <strong>Email:</strong> ${cfg.contact.email}<br>
              <strong>Location:</strong> ${cfg.contact.location}
            </p>
            <div class="social-links" style="margin-top:14px;" data-social-links></div>
          </div>

          <form class="contact-form" id="contactForm">
            <input type="text" name="name" placeholder="Your name" required>
            <input type="email" name="email" placeholder="Your email" required>
            <textarea name="message" placeholder="Tell me about your shoot or project..." required></textarea>
            <button class="btn btn-green" type="submit">Send Message</button>
            <div class="form-status" id="formStatus"></div>
          </form>
        </div>
      </section>
    `;

    // Re-render social links inside the contact section
    window.renderSocialLinks();

    const form = mount.querySelector('#contactForm');
    const status = mount.querySelector('#formStatus');

    // Submit to Formspree without leaving the page
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.textContent = 'Sending...';
      const data = new FormData(form);
      try {
        const res = await fetch(cfg.formspreeEndpoint, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' }
        });
        if (res.ok) {
          status.textContent = 'Thanks! Your message has been sent.';
          form.reset();
        } else {
          status.textContent = 'Something went wrong. Please try again.';
        }
      } catch {
        status.textContent = 'Network error. Please try again.';
      }
    });
  };
})();
