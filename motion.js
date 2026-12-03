// Pause the never-ending animations that can't be seen (Web Designer, 3 Dec 2026, speed brief point 2).
// One line on every page, before chatbot.js:  <script src="motion.js" defer></script>
// - A block with a looping animation gets .fx-off while it is off screen: its animations (and its children's,
//   pseudo-elements included) are paused, so the browser stops redrawing them. They resume where they were.
// - The whole page gets .fx-hidden while the tab is hidden.
// A new looping animation = add its block to BLOCKS.
(() => {
  const BLOCKS = [
    ".hero-live", ".marquee", ".pl-stages",                    // Home: hero (blobs, ring, chips, pings…), logo strip, toolbox pipe
    ".page-scroll-mouse", ".scroll-hint",                      // project pages: "scroll" mouse, screenshot hint
    ".xp-dot", ".xp-more-arrow",                               // Experiences: timeline dots, "see more" arrow
    ".edu-pick-icon", ".edu-pick-arrow", ".edu-pick-preview",  // Education
    ".ct-pulse",                                               // Contact
  ].join(",");
  const css = document.createElement("style");
  css.textContent = `.fx-off, .fx-off *, .fx-off::before, .fx-off::after, .fx-off *::before, .fx-off *::after,
.fx-hidden *, .fx-hidden *::before, .fx-hidden *::after { animation-play-state: paused !important; }`;
  document.head.append(css);

  const html = document.documentElement;
  document.addEventListener("visibilitychange", () => html.classList.toggle("fx-hidden", document.hidden));

  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle("fx-off", !e.isIntersecting));
  }, { rootMargin: "100px 0px" });   // resume a little before the block comes back on screen
  document.querySelectorAll(BLOCKS).forEach((el) => io.observe(el));
})();
