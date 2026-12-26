// ============================================================================
// FLOATING DRAGGABLE "BOOK YOUR SLOT NOW" GREEN BADGE
// - Creates an irregular green organic circle with stacked white text
// - Can be dragged anywhere with mouse or finger
// - Gentle floating animation when idle
// - Clicking/tapping (without dragging) scrolls smoothly to the contact form
// - Automatically hides when the fullscreen photo modal is open
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg || !cfg.bookingBadge) return;

  // Create the badge element once the page loads
  const badge = document.createElement('div');
  badge.className = 'booking-blob';
  badge.setAttribute('role', 'button');
  badge.setAttribute('aria-label', 'Farm your aura now');
  badge.title = 'Drag me anywhere — tap to get in touch';

  // Put each word on its own line inside the irregular green shape
  badge.innerHTML = cfg.bookingBadge.lines
    .map(line => `<span>${line}</span>`)
    .join('');

  document.body.appendChild(badge);

  // Position coordinates relative to viewport
  let posX = 0;
  let posY = 0;
  let isDragging = false;
  let movedDistance = 0;
  let startX = 0;
  let startY = 0;

  // Keep badge inside visible screen bounds
  function clampPosition(x, y) {
    const margin = 8;
    const maxX = window.innerWidth - badge.offsetWidth - margin;
    const maxY = window.innerHeight - badge.offsetHeight - margin;
    return {
      x: Math.max(margin, Math.min(x, maxX)),
      y: Math.max(margin, Math.min(y, maxY))
    };
  }

  // Apply left/top position
  function applyPosition(x, y) {
    const clamped = clampPosition(x, y);
    posX = clamped.x;
    posY = clamped.y;
    badge.style.left = `${posX}px`;
    badge.style.top = `${posY}px`;
  }

  // Start at bottom-right on first load (responsive)
  function setInitialPosition() {
    const x = window.innerWidth - badge.offsetWidth - 24;
    const y = window.innerHeight - badge.offsetHeight - 28;
    applyPosition(x, y);
  }

  // Wait a tick so badge dimensions are measurable
  setTimeout(setInitialPosition, 50);

  // --------------------------------------------------------------------------
  // POINTER EVENTS (works for both mouse drag and finger swipe)
  // --------------------------------------------------------------------------
  badge.addEventListener('pointerdown', (e) => {
    isDragging = true;
    movedDistance = 0;
    startX = e.clientX;
    startY = e.clientY;
    badge.setPointerCapture(e.pointerId);
    badge.classList.add('is-dragging');
  });

  badge.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    movedDistance += Math.hypot(dx, dy);
    startX = e.clientX;
    startY = e.clientY;
    applyPosition(posX + dx, posY + dy);
  });

  badge.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    badge.classList.remove('is-dragging');

    // If the user barely moved the badge (< 6px), treat it as a tap/click
    if (movedDistance < 6) {
      const target = document.querySelector(cfg.bookingBadge.targetSelector);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });

  badge.addEventListener('pointercancel', () => {
    isDragging = false;
    badge.classList.remove('is-dragging');
  });

  // Keep badge inside viewport if the window is resized or rotated
  window.addEventListener('resize', () => {
    applyPosition(posX, posY);
  });
})();
