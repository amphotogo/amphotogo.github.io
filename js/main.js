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

  const fallbackItems = [
    { id: 1, title: "Golden Hour Portrait", category: "Portrait", image_url: "https://picsum.photos/seed/amp1/800/1050", description: "Natural light portrait session." },
    { id: 2, title: "Mountain Mist", category: "Landscape/Nature", image_url: "https://picsum.photos/seed/amp2/800/650", description: "Early morning fog over hills." },
    { id: 3, title: "Festival Lights", category: "Festival", image_url: "https://picsum.photos/seed/amp3/800/950", description: "Street celebration at dusk." },
    { id: 4, title: "Studio Portrait", category: "Portrait", image_url: "https://picsum.photos/seed/amp4/800/800", description: "Warm editorial lighting." },
    { id: 5, title: "Coastline", category: "Landscape/Nature", image_url: "https://picsum.photos/seed/amp5/800/1100", description: "Long exposure shoreline." },
    { id: 6, title: "Drum Circle", category: "Festival", image_url: "https://picsum.photos/seed/amp6/800/620", description: "Documentary festival frame." }
  ];

  let allItems = [];
  let visibleItems = [];
  let currentCategory = 'All';
  let modalIndex = 0;

  async function loadPortfolio() {
    try {
      const url = `${cfg.supabaseUrl}/rest/v1/portfolio?select=*&order=sort_order.asc,created_at.desc`;
      const res = await fetch(url, {
        headers: {
          apikey: cfg.supabaseKey,
          Authorization: `Bearer ${cfg.supabaseKey}`
        }
      });
      if (!res.ok) throw new Error('Supabase fetch failed');
      const data = await res.json();
      allItems = data.length ? data : fallbackItems;
    } catch (err) {
      allItems = fallbackItems;
    }
    buildCategories();
    applyFilter(currentCategory);
  }

  function buildCategories() {
    const cats = ['All', ...cfg.categories];
    catBar.innerHTML = cats.map(c =>
      `<button class="category-btn ${c === currentCategory ? 'active' : ''}" data-cat="${c}">${c}</button>`
    ).join('');
    catBar.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        currentCategory = btn.dataset.cat;
        buildCategories();
        applyFilter(currentCategory);
      });
    });
  }

  function applyFilter(cat) {
    visibleItems = cat === 'All' ? [...allItems] : allItems.filter(i => i.category === cat);
    renderGrid();
  }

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

  function openModal(idx) {
    modalIndex = idx;
    updateModal();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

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

  document.getElementById('modalPrev')?.addEventListener('click', (e) => { e.stopPropagation(); modalIndex--; updateModal(); });
  document.getElementById('modalNext')?.addEventListener('click', (e) => { e.stopPropagation(); modalIndex++; updateModal(); });
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') { modalIndex--; updateModal(); }
    if (e.key === 'ArrowRight') { modalIndex++; updateModal(); }
  });

  // touch swipe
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
