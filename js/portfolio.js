// ============================================================================
// PORTFOLIO PAGE: SHOOT GROUPING, CATEGORY FILTER, PAGINATION,
// SINGLE-STEP FULLSCREEN GALLERY WITH FILMSTRIP
// - No reveal.js delay: cards render immediately
// - Supports per-photo cover selection (is_cover), crop focal point (cover_position),
//   and fit mode (thumb_fit: 'cover' or 'contain') from Supabase
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const categoryBar = document.getElementById('portfolioCategoryBar');
  const shootsGrid = document.getElementById('shootsGrid');
  const paginationEl = document.getElementById('portfolioPagination');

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

  let galleryPhotos = [];
  let galleryIndex = 0;
  let galleryShootTitle = '';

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

  // Pick the thumbnail photo for a shoot:
  // 1) row with is_cover = true, else 2) first photo in sort order
  function pickCoverPhoto(photos) {
    if (!photos || !photos.length) return null;
    const flagged = photos.find(p => p.is_cover === true);
    return flagged || photos[0];
  }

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

      allShoots = Array.from(map.values()).map(shoot => {
        const cover = pickCoverPhoto(shoot.photos);
        return {
          ...shoot,
          count: shoot.photos.length,
          coverPhoto: cover,
          coverImage: cover?.image_url || '',
          coverPosition: cover?.cover_position || '50% 25%',
          thumbFit: (cover?.thumb_fit || 'cover').toLowerCase() === 'contain' ? 'contain' : 'cover'
        };
      });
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

    shootsGrid.innerHTML = pageShoots.map((shoot, idx) => {
      const fitStyle = shoot.thumbFit === 'contain' ? 'contain' : 'cover';
      const posStyle = shoot.coverPosition || '50% 25%';
      const imgClass = shoot.thumbFit === 'contain' ? 'shoot-cover-contain' : '';

      return `
        <article class="shoot-card" data-index="${idx}">
          <div class="shoot-cover-wrap">
            <img
              class="${imgClass}"
              src="${shoot.coverImage}"
              alt="${shoot.title}"
              loading="eager"
              style="object-fit:${fitStyle}; object-position:${posStyle};"
            >
            ${shoot.count > 1 ? `<span class="shoot-count-badge">${shoot.count} photos</span>` : ''}
          </div>
          <div class="shoot-card-body">
            <div class="shoot-card-title">${shoot.title}</div>
            <div class="shoot-card-meta">${shoot.category}</div>
          </div>
        </article>
      `;
    }).join('');

    shootsGrid.querySelectorAll('.shoot-card').forEach(card => {
      card.addEventListener('click', () => {
        const pageIdx = Number(card.dataset.index);
        const shoot = pageShoots[pageIdx];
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
    galleryPhotos = shoot.photos || [];
    galleryShootTitle = shoot.title || '';
    galleryIndex = 0;

    if (!galleryPhotos.length) return;

    filmstripEl.innerHTML = galleryPhotos.map((photo, idx) => {
      const pos = photo.cover_position || '50% 25%';
      return `
        <button class="gallery-thumb" type="button" data-index="${idx}" aria-label="View photo ${idx + 1}">
          <img src="${photo.image_url}" alt="${photo.title || ''}" loading="eager" style="object-position:${pos};">
        </button>
      `;
    }).join('');

    const single = galleryPhotos.length <= 1;
    prevBtn.style.display = single ? 'none' : '';
    nextBtn.style.display = single ? 'none' : '';

    updateGalleryView(true);

    lightbox.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeGallery() {
    lightbox.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  function updateGalleryView(initial) {
    if (!galleryPhotos.length) return;

    if (galleryIndex < 0) galleryIndex = galleryPhotos.length - 1;
    if (galleryIndex >= galleryPhotos.length) galleryIndex = 0;

    const item = galleryPhotos[galleryIndex];

    imageEl.src = item.image_url;
    imageEl.alt = item.title || '';

    counterEl.textContent = `${galleryIndex + 1} / ${galleryPhotos.length}`;

    titleEl.textContent = item.title || galleryShootTitle || '';
    const subParts = [];
    if (item.category) subParts.push(item.category);
    if (item.description) subParts.push(item.description);
    if (!subParts.length && galleryShootTitle) subParts.push(galleryShootTitle);
    subtitleEl.textContent = subParts.join(' · ');

    const thumbs = filmstripEl.querySelectorAll('.gallery-thumb');
    thumbs.forEach((t, idx) => {
      t.classList.toggle('is-active', idx === galleryIndex);
    });

    const activeThumb = thumbs[galleryIndex];
    if (activeThumb) {
      const targetLeft = activeThumb.offsetLeft - (filmstripEl.clientWidth / 2) + (activeThumb.clientWidth / 2);
      filmstripEl.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: initial ? 'auto' : 'smooth'
      });
    }

    const preloadNext = galleryPhotos[galleryIndex + 1] || galleryPhotos[0];
    const preloadPrev = galleryPhotos[galleryIndex - 1] || galleryPhotos[galleryPhotos.length - 1];
    [preloadNext, preloadPrev].forEach(p => {
      if (p && p.image_url) {
        const img = new Image();
        img.src = p.image_url;
      }
    });
  }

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

  filmstripEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.gallery-thumb');
    if (!btn) return;
    galleryIndex = Number(btn.dataset.index);
    updateGalleryView(false);
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowLeft') { galleryIndex--; updateGalleryView(false); }
    if (e.key === 'ArrowRight') { galleryIndex++; updateGalleryView(false); }
  });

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
