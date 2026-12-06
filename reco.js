// Recommendation letter window (Web Designer, 6 Dec 2026). Loaded only by experience pages that have a recommendation
// (tools/build-experience-pages.js, field "recommendation"). Styles: "Recommendation letter" in experience-pages.css.
// A native <dialog>: Escape closes it, the page behind can't be reached while it is open, focus comes back to the button.
(() => {
  const dialog = document.querySelector(".reco-dialog");
  const open = document.querySelector(".reco-open");
  if (!dialog || !open || typeof dialog.showModal !== "function") return;

  open.addEventListener("click", () => {
    dialog.showModal();
    dialog.querySelector(".reco-card").scrollTop = 0;
  });
  const close = () => {
    if (!dialog.open || dialog.classList.contains("is-closing")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { dialog.close(); return; }
    dialog.classList.add("is-closing");   // fade out, then close
    setTimeout(() => { dialog.classList.remove("is-closing"); dialog.close(); }, 180);
  };
  dialog.querySelector(".reco-close").addEventListener("click", close);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) close(); });   // a click on the dark backdrop
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); close(); });      // Escape, with the same fade

  // Opened from a link: experience-glovo.html#recommendation (Ada's "Read his manager's recommendation →";
  // Platform & Data, 6 Dec 2026, logic only). Also when the visitor is already on this page (hashchange).
  // The #recommendation is taken off the address on close, so the same link opens the letter again.
  const fromLink = () => {
    if (location.hash !== "#recommendation" || dialog.open) return;
    dialog.showModal();
    dialog.querySelector(".reco-card").scrollTop = 0;
  };
  dialog.addEventListener("close", () => {
    if (location.hash === "#recommendation") history.replaceState(null, "", location.pathname + location.search);
  });
  window.addEventListener("hashchange", fromLink);
  fromLink();
})();
