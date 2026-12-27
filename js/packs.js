// ============================================================================
// PACKS SECTION RENDERER (INFORMATIONAL CARDS)
// - Reads window.SITE_CONFIG.packs
// - Renders badge row, title, description, price, and divided spec rows
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const grid = document.getElementById('packsGrid');
  if (!grid || !cfg || !Array.isArray(cfg.packs) || !cfg.packs.length) return;

  grid.innerHTML = cfg.packs.map(pack => {
    const isFeatured = Boolean(pack.featured || pack.badge);

    const badgeHtml = pack.badge
      ? `<span class="pack-badge">${pack.badge}</span>`
      : '';

    const specsHtml = (pack.specs || []).map(spec => `
      <div class="pack-spec">
        <span class="pack-spec-label">${spec.label}</span>
        <span class="pack-spec-value">${spec.value}</span>
      </div>
    `).join('');

    const descHtml = pack.descLead || pack.descText
      ? `<p class="pack-desc">
           ${pack.descLead ? `<strong>${pack.descLead}</strong> ` : ''}${pack.descText || ''}
         </p>`
      : '';

    return `
      <article class="pack-card ${isFeatured ? 'pack-card--featured' : ''}">
        <div class="pack-badge-row">${badgeHtml}</div>
        <h3 class="pack-name">${pack.name}</h3>
        ${descHtml}
        <div class="pack-price">${pack.price}</div>
        <div class="pack-specs">
          ${specsHtml}
        </div>
      </article>
    `;
  }).join('');
})();
