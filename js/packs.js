// ============================================================================
// PACKS SECTION RENDERER + "BOOK THIS PACK" ACTION
// - Reads window.SITE_CONFIG.packs and renders flat pack cards
// - Clicking "Book this Pack" scrolls to the contact form and pre-fills
//   the message with the selected pack name
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const grid = document.getElementById('packsGrid');
  if (!grid || !cfg || !Array.isArray(cfg.packs) || !cfg.packs.length) return;

  grid.innerHTML = cfg.packs.map(pack => {
    const badgeHtml = pack.badge
      ? `<span class="pack-badge">${pack.badge}</span>`
      : '';

    const featuresHtml = (pack.features || []).map(f =>
      `<li>${f}</li>`
    ).join('');

    return `
      <article class="pack-card ${pack.badge ? 'pack-card--featured' : ''}">
        <div class="pack-head">
          <div>
            <h3 class="pack-name">${pack.name}</h3>
            ${pack.meta ? `<div class="pack-meta">${pack.meta}</div>` : ''}
          </div>
          ${badgeHtml}
        </div>

        <div class="pack-price">${pack.price}</div>

        <ul class="pack-features">
          ${featuresHtml}
        </ul>

        <button class="btn btn-green pack-cta" type="button" data-pack="${pack.name}">
          Book this Pack
        </button>
      </article>
    `;
  }).join('');

  // Wire up "Book this Pack" buttons
  grid.querySelectorAll('.pack-cta').forEach(btn => {
    btn.addEventListener('click', () => {
      const packName = btn.dataset.pack;
      const messageBox = document.getElementById('message') ||
        document.querySelector('#contactForm textarea[name="message"]');
      const nameInput = document.querySelector('#contactForm input[name="name"]');

      if (messageBox) {
        messageBox.value = `Hi Amrit, I'd like to book "${packName}". Here are my preferred dates and details: `;
      }

      const contact = document.getElementById('contact');
      if (contact) {
        contact.scrollIntoView({ behavior: 'smooth' });
      }

      // Focus the name field shortly after scroll starts so it feels natural
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 500);
      }
    });
  });
})();
