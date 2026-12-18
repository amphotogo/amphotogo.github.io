// ============================================================================
// HERO HEADLINE TYPING ANIMATION
// Cycles through the offerings list in js/config.js.
// Only updates the #typingText span, so the subheader and buttons stay intact.
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const typingEl = document.getElementById('typingText');
  if (!typingEl || !cfg || !cfg.heroTyping || !cfg.heroTyping.offerings.length) return;

  const items = cfg.heroTyping.offerings;

  // If the visitor prefers reduced motion, just show the first offering statically
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typingEl.textContent = items[0];
    return;
  }

  let itemIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  // Typing speeds (milliseconds)
  const TYPE_SPEED = 65;      // Speed per character while typing
  const DELETE_SPEED = 32;    // Speed per character while deleting
  const PAUSE_AFTER_WORD = 1800; // Pause when a full phrase is typed
  const PAUSE_BEFORE_NEXT = 350; // Short pause before typing the next phrase

  function tick() {
    const currentWord = items[itemIndex];

    if (!isDeleting) {
      // Typing forward one character at a time
      charIndex++;
      typingEl.textContent = currentWord.slice(0, charIndex);

      if (charIndex === currentWord.length) {
        // Whole phrase typed: pause so visitors can read it
        isDeleting = true;
        setTimeout(tick, PAUSE_AFTER_WORD);
        return;
      }
      setTimeout(tick, TYPE_SPEED);
    } else {
      // Deleting backward one character at a time
      charIndex--;
      typingEl.textContent = currentWord.slice(0, charIndex);

      if (charIndex === 0) {
        // Move to next offering phrase
        isDeleting = false;
        itemIndex = (itemIndex + 1) % items.length;
        setTimeout(tick, PAUSE_BEFORE_NEXT);
        return;
      }
      setTimeout(tick, DELETE_SPEED);
    }
  }

  // Start with the first offering typed out after a brief delay
  setTimeout(tick, 400);
})();
