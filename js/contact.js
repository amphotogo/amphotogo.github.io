(function () {
  const cfg = window.SITE_CONFIG;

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

  window.renderContactSection = function (mount) {
    if (!mount) return;
    mount.innerHTML = `
      <section class="contact-section" id="contact">
        <div class="container contact-grid">
          <div class="contact-info">
            <h2>${cfg.contact.heading}</h2>
            <p>${cfg.contact.text}</p>
            <p><strong>Email:</strong> ${cfg.contact.email}<br><strong>Location:</strong> ${cfg.contact.location}</p>
          </div>
          <form class="contact-form" id="contactForm">
            <input type="text" name="name" placeholder="Your name" required>
            <input type="email" name="email" placeholder="Your email" required>
            <textarea name="message" placeholder="Tell me about your shoot or project..." required></textarea>
            <button class="btn" type="submit">Send Message</button>
            <div class="form-status" id="formStatus"></div>
          </form>
        </div>
      </section>
    `;

    const form = mount.querySelector('#contactForm');
    const status = mount.querySelector('#formStatus');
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
