// ============================================================================
// PACKS SECTION RENDERER (INFORMATIONAL ONLY)
// - Reads window.SITE_CONFIG.packs and displays flat pack cards
// - No buttons or booking logic — purely showcases what each pack includes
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
      </article>
    `;
  }).join('');
})();
