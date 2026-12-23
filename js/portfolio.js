// ============================================================================
// PORTFOLIO PAGE: SHOOT GROUPING, CATEGORY FILTER, PAGINATION,
// SHOOT LIGHTBOX + FULLSCREEN MODAL CAROUSEL (SHOOT-ONLY)
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const categoryBar = document.getElementById('portfolioCategoryBar');
  const shootsGrid = document.getElementById('shootsGrid');
  const paginationEl = document.getElementById('portfolioPagination');

  const shootLightbox = document.getElementById('shootLightbox');
  const shootLightboxTitle = document.getElementById('shootLightboxTitle');
  const shootLightboxMeta = document.getElementById('shootLightboxMeta');
  const shootThumbs = document.getElementById('shootThumbs');
  const shootLightboxClose = document.getElementById('shootLightboxClose');

  const modal = document.getElementById('photoModal');
  const modalImg = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalCounter = document.getElementById('modalCounter');

  if (!shootsGrid) return;

  const PAGE_SIZE = 12; // Number of shoots per page

  let allShoots = [];
  let filteredShoots = [];
  let currentCategory = 'All';
  let currentPage = 1;

  let modalPhotos = [];
  let modalIndex = 0;

  // Normalize category names (handles spaces, case, invisible chars, legacy names)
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

  // Fetch all photos and group them into shoots by shoot_slug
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
        // Photos with the same shoot_slug are grouped into one shoot card.
        // Photos with no shoot_slug become individual single-photo shoots.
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

    // Optional shareable URL params (?category=Portrait&page=2)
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
        openShootLightbox(shoot);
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

  // SHOOT LIGHTBOX: thumbnail grid of all photos in the clicked shoot
  function openShootLightbox(shoot) {
    shootLightboxTitle.textContent = shoot.title;
    shootLightboxMeta.textContent = `${shoot.category} · ${shoot.count} ${shoot.count === 1 ? 'photo' : 'photos'}`;

    shootThumbs.innerHTML = shoot.photos.map((photo, idx) => `
      <button class="shoot-thumb" type="button" data-idx="${idx}" aria-label="Open ${photo.title}">
        <img src="${photo.image_url}" alt="${photo.title}" loading="lazy">
      </button>
    `).join('');

    shootThumbs.querySelectorAll('.shoot-thumb').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        openFullscreenModal(shoot.photos, idx);
      });
    });

    shootLightbox.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeShootLightbox() {
    shootLightbox.classList.remove('open');
    if (!modal.classList.contains('open')) {
      document.body.classList.remove('modal-open');
    }
  }

  shootLightboxClose?.addEventListener('click', closeShootLightbox);
  shootLightbox?.addEventListener('click', (e) => {
    if (e.target === shootLightbox) closeShootLightbox();
  });

  // FULLSCREEN MODAL: swipes only through the current shoot's photos
  function openFullscreenModal(photos, startIndex) {
    modalPhotos = photos;
    modalIndex = startIndex;
    updateModal();
    modal.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeFullscreenModal() {
    modal.classList.remove('open');
    if (!shootLightbox.classList.contains('open')) {
      document.body.classList.remove('modal-open');
    }
  }

  function updateModal() {
    if (!modalPhotos.length) return;
    if (modalIndex < 0) modalIndex = modalPhotos.length - 1;
    if (modalIndex >= modalPhotos.length) modalIndex = 0;
    const item = modalPhotos[modalIndex];
    modalImg.src = item.image_url;
    modalImg.alt = item.title || '';
    modalTitle.textContent = item.title || '';
    modalDesc.textContent = item.description || '';
    modalCounter.textContent = `${modalIndex + 1} / ${modalPhotos.length}`;
  }

  document.getElementById('modalPrev')?.addEventListener('click', (e) => {
    e.stopPropagation();
    modalIndex--;
    updateModal();
  });
  document.getElementById('modalNext')?.addEventListener('click', (e) => {
    e.stopPropagation();
    modalIndex++;
    updateModal();
  });
  document.getElementById('modalClose')?.addEventListener('click', closeFullscreenModal);

  modal?.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal-stage')) {
      closeFullscreenModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('open')) {
      if (e.key === 'Escape') closeFullscreenModal();
      if (e.key === 'ArrowLeft') { modalIndex--; updateModal(); }
      if (e.key === 'ArrowRight') { modalIndex++; updateModal(); }
      return;
    }
    if (shootLightbox.classList.contains('open')) {
      if (e.key === 'Escape') closeShootLightbox();
    }
  });

  let touchStartX = 0;
  modal?.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  modal?.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 40) {
      if (diff < 0) modalIndex++; else modalIndex--;
      updateModal();
    }
  }, { passive: true });

  loadShoots();
})();
