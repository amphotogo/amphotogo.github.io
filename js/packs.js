// ============================================================================
// PACKS + ADD-ONS + BOOKING TERMS RENDERER
// - Renders 3 informational pack cards with old price, new price, and auto % OFF pill
// - Renders Optional Add-Ons and Booking Terms boxes after Featured Work
// - Renders the extra CTA push below the boxes
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const grid = document.getElementById('packsGrid');
  const extrasGrid = document.getElementById('extrasGrid');
  const extrasCta = document.getElementById('extrasCta');

  // Helper to extract numbers from price strings like "₹1,299"
  function parsePrice(value) {
    return Number(String(value || '').replace(/[^\d]/g, ''));
  }

  // --------------------------------------------------------------------------
  // 1. PACK CARDS
  // --------------------------------------------------------------------------
  if (grid && cfg && Array.isArray(cfg.packs) && cfg.packs.length) {
    grid.innerHTML = cfg.packs.map(pack => {
      const isFeatured = Boolean(pack.featured || pack.badge);

      const badgeHtml = pack.badge
        ? `<span class="pack-badge">${pack.badge}</span>`
        : '';

      const oldNum = parsePrice(pack.oldPrice);
      const newNum = parsePrice(pack.price);
      let discountHtml = '';
      if (oldNum > newNum && oldNum > 0) {
        const pct = Math.round(((oldNum - newNum) / oldNum) * 100);
        discountHtml = `<span class="pack-discount-pill">${pct}% OFF</span>`;
      }

      const oldPriceHtml = pack.oldPrice
        ? `<span class="pack-price-old">${pack.oldPrice}</span>`
        : '';

      const metaHtml = pack.meta
        ? `<div class="pack-meta">${pack.meta}</div>`
        : '';

      const specsHtml = (pack.specs || []).map(spec => `
        <div class="pack-spec">
          <span class="pack-spec-label">${spec.label}</span>
          <span class="pack-spec-value">${spec.value}</span>
        </div>
      `).join('');

      return `
        <article class="pack-card ${isFeatured ? 'pack-card--featured' : ''}">
          <div class="pack-badge-row">${badgeHtml}</div>
          <h3 class="pack-name">${pack.name}</h3>
          ${metaHtml}
          <div class="pack-price-row">
            ${oldPriceHtml}
            <span class="pack-price">${pack.price}</span>
            ${discountHtml}
          </div>
          <div class="pack-specs">
            ${specsHtml}
          </div>
        </article>
      `;
    }).join('');
  }

  // --------------------------------------------------------------------------
  // 2. OPTIONAL ADD-ONS + BOOKING TERMS
  // --------------------------------------------------------------------------
  if (extrasGrid && cfg) {
    const addOnsHtml = (cfg.addOns || []).map(item => `<li>${item}</li>`).join('');
    const termsHtml = (cfg.bookingTerms || []).map(item => `<li>${item}</li>`).join('');

    extrasGrid.innerHTML = `
      <div class="extra-box">
        <h3 class="extra-title">Optional Add-Ons</h3>
        <ul class="extra-list">${addOnsHtml}</ul>
      </div>
      <div class="extra-box">
        <h3 class="extra-title">Booking Terms</h3>
        <ul class="extra-list">${termsHtml}</ul>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 3. EXTRA CTA PUSH BELOW ADD-ONS & TERMS
  // --------------------------------------------------------------------------
  if (extrasCta && cfg && cfg.extrasCta) {
    const cta = cfg.extrasCta;
    extrasCta.innerHTML = `
      <p>${cta.text || ''}</p>
      <a class="btn btn-green" href="${cta.buttonHref || '#contact'}">${cta.buttonText || 'Get in touch'}</a>
    `;
  }
})();
