// ============================================================================
// PORTFOLIO PAGE: SHOOT GROUPING, CATEGORY FILTER, PAGINATION,
// AND SINGLE-STEP FULLSCREEN GALLERY WITH FILMSTRIP
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const categoryBar = document.getElementById('portfolioCategoryBar');
  const shootsGrid = document.getElementById('shootsGrid');
  const paginationEl = document.getElementById('portfolioPagination');

  // Fullscreen gallery elements
  const lightbox = document.getElementById('galleryLightbox');
  const counterEl = document.getElementById('galleryCounter');
  const closeBtn = document.getElementById('galleryClose');
  const stageEl = document.getElementById('galleryStage');
  const imageEl = document.getElementById('galleryImage');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');
  const titleEl = document.getElementById('galleryTitle');
  const subtitleEl = document.getElementById('gallerySubtitle');
  const filmstripEl = document.getElementById('galleryFilmstrip');

  if (!shootsGrid) return;

  const PAGE_SIZE = 12;

  let allShoots = [];
  let filteredShoots = [];
  let currentCategory = 'All';
  let currentPage = 1;

  // Active gallery state
  let galleryPhotos = [];
  let galleryIndex = 0;
  let galleryShootTitle = '';
  let activeShoot = null;

  // Category helpers
  function normalizeCategory(value) {
    return String(value || '')
      .replace(/[\u200B-\u200D\uFEFF\u00A0]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase()
      .replace(/\s*\/\s*/g, '/');
  }

  function getCategoryKeys(raw) {
    const cleaned = normalizeCategory(raw);
    if (!cleaned) return [];
    return cleaned
      .split(/[,;|/]+/)
      .map(part => part.trim())
      .filter(Boolean)
      .map(part => (part === 'landscape/nature' || part === 'landscape' ? 'nature' : part));
  }

  // Fetch rows from Supabase and group into shoots
  async function loadShoots() {
    try {
      const url = `${cfg.supabaseUrl}/rest/v1/portfolio?select=*&order=sort_order.asc,created_at.desc`;
      const res = await fetch(url, {
        headers: { apikey: cfg.supabaseKey }
      });
      if (!res.ok) throw new Error('Supabase fetch failed: ' + res.status);
      const rows = await res.json();

      const map = new Map();

      rows.forEach(row => {
        const rawSlug = (row.shoot_slug || '').trim();
        const key = rawSlug ? rawSlug.toLowerCase() : `single-${row.id}`;

        if (!map.has(key)) {
          map.set(key, {
            key,
            title: (row.shoot_title || row.title || rawSlug || 'Untitled Shoot').trim(),
            category: row.category || 'Uncategorized',
            photos: []
          });
        }
        map.get(key).photos.push(row);
      });

      allShoots = Array.from(map.values()).map(shoot => ({
        ...shoot,
        count: shoot.photos.length,
        coverImage: shoot.photos[0]?.image_url || ''
      }));
    } catch (err) {
      console.error(err);
      allShoots = [];
    }

    const params = new URLSearchParams(location.search);
    const urlCat = params.get('category');
    if (urlCat) {
      const match = ['All', ...cfg.categories].find(
        c => normalizeCategory(c) === normalizeCategory(urlCat)
      );
      if (match) currentCategory = match;
    }
    const urlPage = parseInt(params.get('page'), 10);
    if (urlPage > 0) currentPage = urlPage;

    buildCategoryBar();
    applyShootFilter(true);
  }

  function buildCategoryBar() {
    const cats = ['All', ...cfg.categories];
    const activeKey = normalizeCategory(currentCategory);

    categoryBar.innerHTML = cats.map(c =>
      `<button class="category-btn ${normalizeCategory(c) === activeKey ? 'active' : ''}" data-cat="${c}">${c}</button>`
    ).join('');

    categoryBar.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        currentCategory = btn.dataset.cat;
        currentPage = 1;
        buildCategoryBar();
        applyShootFilter(true);
      });
    });
  }

  function applyShootFilter(resetPage) {
    if (resetPage) currentPage = 1;

    if (currentCategory === 'All') {
      filteredShoots = [...allShoots];
    } else {
      const target = normalizeCategory(currentCategory);
      filteredShoots = allShoots.filter(shoot => {
        const keys = getCategoryKeys(shoot.category);
        return keys.includes(target);
      });
    }

    const totalPages = Math.max(1, Math.ceil(filteredShoots.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;

    renderShoots();
    renderPagination(totalPages);
    syncUrl();
  }

  function syncUrl() {
    const params = new URLSearchParams();
    if (currentCategory !== 'All') params.set('category', currentCategory);
    if (currentPage > 1) params.set('page', String(currentPage));
    const query = params.toString();
    const newUrl = location.pathname + (query ? `?${query}` : '');
    history.replaceState(null, '', newUrl);
  }

  function renderShoots() {
    const start = (currentPage - 1) * PAGE_SIZE;
    const pageShoots = filteredShoots.slice(start, start + PAGE_SIZE);

    if (!pageShoots.length) {
      shootsGrid.innerHTML = `<p style="color:var(--text-muted)">No shoots in this category yet.</p>`;
      return;
    }

    shootsGrid.innerHTML = pageShoots.map((shoot, idx) => `
      <article class="shoot-card" data-index="${idx}">
        <div class="shoot-cover-wrap">
          <img src="${shoot.coverImage}" alt="${shoot.title}" loading="lazy">
          ${shoot.count > 1 ? `<span class="shoot-count-badge">${shoot.count} photos</span>` : ''}
        </div>
        <div class="shoot-card-body">
          <div class="shoot-card-title">${shoot.title}</div>
          <div class="shoot-card-meta">${shoot.category}</div>
        </div>
      </article>
    `).join('');

    shootsGrid.querySelectorAll('.shoot-card').forEach(card => {
      card.addEventListener('click', () => {
        const pageIdx = Number(card.dataset.index);
        const shoot = pageShoots[pageIdx];
        // Open fullscreen gallery immediately at photo 0
        openGallery(shoot);
      });
    });
  }

  function renderPagination(totalPages) {
    if (totalPages <= 1) {
      paginationEl.innerHTML = '';
      return;
    }

    const buttons = [];
    buttons.push(`<button class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>← Prev</button>`);

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
        buttons.push(`<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`);
      } else if (Math.abs(i - currentPage) === 2) {
        buttons.push(`<span class="page-ellipsis">…</span>`);
      }
    }

    buttons.push(`<button class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>Next →</button>`);

    paginationEl.innerHTML = buttons.join('');

    paginationEl.querySelectorAll('button[data-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.page);
        if (target >= 1 && target <= totalPages && target !== currentPage) {
          currentPage = target;
          applyShootFilter(false);
          window.scrollTo({ top: shootsGrid.offsetTop - 80, behavior: 'smooth' });
        }
      });
    });
  }

  // ==========================================================================
  // SINGLE-STEP FULLSCREEN GALLERY
  // ==========================================================================

  function openGallery(shoot) {
    activeShoot = shoot;
    galleryPhotos = shoot.photos || [];
    galleryShootTitle = shoot.title || '';
    galleryIndex = 0;

    if (!galleryPhotos.length) return;

    // Build filmstrip once for this shoot
    filmstripEl.innerHTML = galleryPhotos.map((photo, idx) => `
      <button class="gallery-thumb" type="button" data-index="${idx}" aria-label="View photo ${idx + 1}">
        <img src="${photo.image_url}" alt="${photo.title || ''}" loading="lazy">
      </button>
    `).join('');

    // Show/hide nav arrows if single photo
    const single = galleryPhotos.length <= 1;
    prevBtn.style.display = single ? 'none' : '';
    nextBtn.style.display = single ? 'none' : '';

    updateGalleryView(true);

    lightbox.classList.add('open');
    document.body.classList.add('modal-open'); // Locks scroll & hides floating badge
  }

  function closeGallery() {
    lightbox.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  function updateGalleryView(initial) {
    if (!galleryPhotos.length) return;

    // Wrap around index
    if (galleryIndex < 0) galleryIndex = galleryPhotos.length - 1;
    if (galleryIndex >= galleryPhotos.length) galleryIndex = 0;

    const item = galleryPhotos[galleryIndex];

    // Main image
    imageEl.src = item.image_url;
    imageEl.alt = item.title || '';

    // Counter top-left
    counterEl.textContent = `${galleryIndex + 1} / ${galleryPhotos.length}`;

    // Caption below image
    titleEl.textContent = item.title || galleryShootTitle || '';
    const subParts = [];
    if (item.category) subParts.push(item.category);
    if (item.description) subParts.push(item.description);
    if (!subParts.length && galleryShootTitle) subParts.push(galleryShootTitle);
    subtitleEl.textContent = subParts.join(' · ');

    // Highlight active filmstrip thumb
    const thumbs = filmstripEl.querySelectorAll('.gallery-thumb');
    thumbs.forEach((t, idx) => {
      t.classList.toggle('is-active', idx === galleryIndex);
    });

    // Center active thumbnail in the filmstrip horizontally
    const activeThumb = thumbs[galleryIndex];
    if (activeThumb) {
      const targetLeft = activeThumb.offsetLeft - (filmstripEl.clientWidth / 2) + (activeThumb.clientWidth / 2);
      filmstripEl.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: initial ? 'auto' : 'smooth'
      });
    }

    // Preload immediate neighbors so next/prev feels instant
    const preloadNext = galleryPhotos[galleryIndex + 1] || galleryPhotos[0];
    const preloadPrev = galleryPhotos[galleryIndex - 1] || galleryPhotos[galleryPhotos.length - 1];
    [preloadNext, preloadPrev].forEach(p => {
      if (p && p.image_url) {
        const img = new Image();
        img.src = p.image_url;
      }
    });
  }

  // Navigation controls
  prevBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    galleryIndex--;
    updateGalleryView(false);
  });

  nextBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    galleryIndex++;
    updateGalleryView(false);
  });

  closeBtn?.addEventListener('click', closeGallery);

  // Clicking filmstrip thumbnail jumps to that photo
  filmstripEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.gallery-thumb');
    if (!btn) return;
    galleryIndex = Number(btn.dataset.index);
    updateGalleryView(false);
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowLeft') { galleryIndex--; updateGalleryView(false); }
    if (e.key === 'ArrowRight') { galleryIndex++; updateGalleryView(false); }
  });

  // Touch swipe on main stage
  let touchStartX = 0;
  stageEl?.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  stageEl?.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 40) {
      if (diff < 0) galleryIndex++;
      else galleryIndex--;
      updateGalleryView(false);
    }
  }, { passive: true });

  loadShoots();
})();
