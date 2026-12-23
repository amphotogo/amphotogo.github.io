// ============================================================================
// PORTFOLIO GRID, CATEGORY FILTER & FULLSCREEN MODAL CAROUSEL
// - Pulls photo rows from Supabase 'portfolio' table (with only apikey header)
// - Normalizes category names so extra spaces/case/legacy values still match
// - Clicking any photo opens the fullscreen modal carousel
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const grid = document.getElementById('portfolioGrid');
  const catBar = document.getElementById('categoryBar');
  const modal = document.getElementById('photoModal');
  const modalImg = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalCounter = document.getElementById('modalCounter');

  if (!grid) return;

  // Placeholder photos shown only if Supabase returns no rows or fails
  const fallbackItems = [
    { id: 1, title: "Golden Hour Portrait", category: "Portrait", image_url: "https://picsum.photos/seed/amp1/800/1050", description: "Natural light portrait session." },
    { id: 2, title: "Mountain Mist", category: "Nature", image_url: "https://picsum.photos/seed/amp2/800/650", description: "Early morning fog over hills." },
    { id: 3, title: "Festival Lights", category: "Festival", image_url: "https://picsum.photos/seed/amp3/800/950", description: "Street celebration at dusk." },
    { id: 4, title: "Studio Portrait", category: "Portrait", image_url: "https://picsum.photos/seed/amp4/800/800", description: "Warm editorial lighting." },
    { id: 5, title: "Coastline", category: "Nature", image_url: "https://picsum.photos/seed/amp5/800/1100", description: "Long exposure shoreline." },
    { id: 6, title: "Drum Circle", category: "Festival", image_url: "https://picsum.photos/seed/amp6/800/620", description: "Documentary festival frame." }
  ];

  let allItems = [];
  let visibleItems = [];
  let currentCategory = 'All';
  let modalIndex = 0;

  // Clean up category text: remove invisible characters, collapse spaces, lowercase
  function normalizeCategory(value) {
    return String(value || '')
      .replace(/[\u200B-\u200D\uFEFF\u00A0]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase()
      .replace(/\s*\/\s*/g, '/');
  }

  // Turn a category cell into a list of matching keys.
  // Handles legacy "Landscape/Nature" and multiple categories like "Portrait, Experimental"
  function getCategoryKeys(raw) {
    const cleaned = normalizeCategory(raw);
    if (!cleaned) return [];
    return cleaned
      .split(/[,;|/]+/)
      .map(part => part.trim())
      .filter(Boolean)
      .map(part => (part === 'landscape/nature' || part === 'landscape' ? 'nature' : part));
  }

   // Fetch ONLY featured photos for the homepage.
  // If none are marked featured yet, fall back to the latest 16 so the page isn't empty.
  async function loadPortfolio() {
    try {
      const featuredUrl = `${cfg.supabaseUrl}/rest/v1/portfolio?select=*&featured=eq.true&order=sort_order.asc,created_at.desc`;
      const res = await fetch(featuredUrl, {
        headers: { apikey: cfg.supabaseKey }
      });
      if (!res.ok) throw new Error('Supabase fetch failed: ' + res.status);
      let data = await res.json();

      // Safe fallback while you haven't marked any featured rows yet
      if (!data.length) {
        const fallbackUrl = `${cfg.supabaseUrl}/rest/v1/portfolio?select=*&order=sort_order.asc,created_at.desc&limit=16`;
        const fallbackRes = await fetch(fallbackUrl, {
          headers: { apikey: cfg.supabaseKey }
        });
        if (fallbackRes.ok) data = await fallbackRes.json();
      }

      allItems = data.length ? data : fallbackItems;
    } catch (err) {
      console.error(err);
      allItems = fallbackItems;
    }
    buildCategories();
    applyFilter(currentCategory);
  }

  // Build category buttons in the filter bar
  function buildCategories() {
    const cats = ['All', ...cfg.categories];
    const activeKey = normalizeCategory(currentCategory);

    catBar.innerHTML = cats.map(c =>
      `<button class="category-btn ${normalizeCategory(c) === activeKey ? 'active' : ''}" data-cat="${c}">${c}</button>`
    ).join('');

    catBar.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        currentCategory = btn.dataset.cat;
        buildCategories();
        applyFilter(currentCategory);
      });
    });
  }

  // Filter items by selected category using normalized matching
  function applyFilter(cat) {
    if (cat === 'All') {
      visibleItems = [...allItems];
    } else {
      const target = normalizeCategory(cat);
      visibleItems = allItems.filter(item => {
        const keys = getCategoryKeys(item.category);
        return keys.includes(target);
      });
    }
    renderGrid();
  }

  // Render masonry cards
  function renderGrid() {
    if (!visibleItems.length) {
      grid.innerHTML = `<p style="color:var(--text-muted)">No photos in this category yet.</p>`;
      return;
    }
    grid.innerHTML = visibleItems.map((item, idx) => `
      <article class="card" data-index="${idx}">
        <img src="${item.image_url}" alt="${item.title}" loading="lazy">
        <div class="card-overlay">
          <div class="card-title">${item.title}</div>
          <div class="card-meta">${item.category}</div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.card').forEach(card => {
      card.addEventListener('click', () => openModal(Number(card.dataset.index)));
    });
  }

  // Open fullscreen modal
  function openModal(idx) {
    modalIndex = idx;
    updateModal();
    modal.classList.add('open');
    document.body.classList.add('modal-open'); // Hides floating green badge
  }

  // Close fullscreen modal
  function closeModal() {
    modal.classList.remove('open');
    document.body.classList.remove('modal-open'); // Brings floating badge back
  }

  // Update modal image, caption, and counter
  function updateModal() {
    if (!visibleItems.length) return;
    if (modalIndex < 0) modalIndex = visibleItems.length - 1;
    if (modalIndex >= visibleItems.length) modalIndex = 0;
    const item = visibleItems[modalIndex];
    modalImg.src = item.image_url;
    modalImg.alt = item.title;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.description || '';
    modalCounter.textContent = `${modalIndex + 1} / ${visibleItems.length}`;
  }

  // Modal buttons & keyboard / touch navigation
  document.getElementById('modalPrev')?.addEventListener('click', (e) => { e.stopPropagation(); modalIndex--; updateModal(); });
  document.getElementById('modalNext')?.addEventListener('click', (e) => { e.stopPropagation(); modalIndex++; updateModal(); });
  document.getElementById('modalClose')?.addEventListener('click', closeModal);

  modal?.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal-stage')) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') { modalIndex--; updateModal(); }
    if (e.key === 'ArrowRight') { modalIndex++; updateModal(); }
  });

  let touchStartX = 0;
  modal?.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  modal?.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 40) {
      if (diff < 0) modalIndex++; else modalIndex--;
      updateModal();
    }
  }, { passive: true });

  loadPortfolio();
})();
