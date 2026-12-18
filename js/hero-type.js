// ============================================================================
// HERO HEADLINE FLIP ANIMATION
// Cycles through offerings in js/config.js.
// Each phrase flips/fades out, swaps to the next phrase, flips/fades in,
// then stays on screen long enough to read comfortably.
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const typingEl = document.getElementById('typingText');
  if (!typingEl || !cfg || !cfg.heroTyping || !cfg.heroTyping.offerings.length) return;

  const items = cfg.heroTyping.offerings;

  // Show the first offering immediately
  typingEl.textContent = items[0];

  // If the visitor prefers reduced motion, keep the first phrase static
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  let index = 0;

  // Timing controls (milliseconds) — tweak these if you want it slower/faster
  const HOLD_TIME = 3400;  // How long each phrase stays fully visible
  const EXIT_TIME = 480;   // Must match the CSS exit transition (480ms)

  function cycle() {
    // 1. Flip/fade the current phrase out
    typingEl.classList.add('is-out');

    // 2. Once it has faded out, swap to the next phrase and reset it below
    setTimeout(() => {
      index = (index + 1) % items.length;

      typingEl.classList.remove('is-out');
      typingEl.classList.add('is-in');
      typingEl.textContent = items[index];

      // Force browser reflow so the upcoming enter transition plays
      void typingEl.offsetWidth;

      // 3. Flip/fade the new phrase in
      requestAnimationFrame(() => {
        typingEl.classList.remove('is-in');
      });

      // 4. Hold it on screen, then repeat
      setTimeout(cycle, HOLD_TIME);
    }, EXIT_TIME);
  }

  // Wait out the first phrase's hold time before starting the cycle
  setTimeout(cycle, HOLD_TIME);
})();
