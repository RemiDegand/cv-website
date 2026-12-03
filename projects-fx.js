// Projects page, upgrade (3 Nov 2026, web design pass). Loaded by projects.html only, after
// script.js (which handles the filters and the equal card heights). Styles in projects-fx.css,
// switched on by the .pfx class on <html>. The cards and tiles are generated from
// content/projects.json: everything here reads them, nothing here needs editing when projects change.
(() => {
  const t = window.t || ((s) => s);   // French version: i18n.js (9 Nov 2026)
  const page = document.getElementById("projects");
  const overview = page && page.querySelector(".cat-overview");
  if (!overview) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  const sections = [...page.querySelectorAll(".cat-section")];
  const cards = [...page.querySelectorAll(".cat-grid > .card.project")];
  const tiles = [...overview.querySelectorAll(".cat-tile")];
  document.documentElement.classList.add("pfx");
  tiles.forEach((tile, i) => tile.style.setProperty("--i", i));
  sections.forEach((section) => [...section.querySelectorAll(".cat-grid > .card")].forEach((card, i) => card.style.setProperty("--i", i)));

  // 1. (Numbers under the title removed 7 Nov 2026, user's request)

  // 2. Sticky category bar: same links as the overview tiles, shown once the tiles are passed
  const nav = document.createElement("nav");
  nav.className = "proj-nav";
  nav.setAttribute("aria-label", t("Jump to a category"));
  const inner = document.createElement("div");
  inner.className = "proj-nav-inner";
  const bar = document.createElement("span");
  bar.className = "proj-nav-bar";
  bar.setAttribute("aria-hidden", "true");
  const links = tiles.map((tile) => {
    const a = document.createElement("a");
    a.href = tile.getAttribute("href");
    const icon = tile.querySelector(".cat-icon svg");
    a.innerHTML = (icon ? icon.outerHTML : "") + `<span>${tile.querySelector("strong").textContent}</span>`;
    a.hidden = tile.hidden;
    inner.append(a);
    return a;
  });
  inner.append(bar);
  nav.append(inner);
  (page.querySelector(".filters") || overview).after(nav);

  // the filters hide tiles (and their sections): hide the matching links too
  new MutationObserver(() => { tiles.forEach((tile, i) => { links[i].hidden = tile.hidden; }); queue(); })
    .observe(overview, { attributes: true, subtree: true, attributeFilter: ["hidden"] });

  const menuHeight = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--menu-height")) || 64;
  // Where a section's top lands after a click on its tile or link: the page's scroll-padding + the section's scroll-margin.
  // A section is "current" from that line (plus a little room) down, so a clicked category is always the one selected
  // (3 Dec 2026, user: a click on Dashboards & Reporting selected Automation; the line was 40 px above the landing point).
  const landing = (section) => {
    const px = (v) => parseFloat(v) || 0;
    return px(getComputedStyle(document.documentElement).scrollPaddingTop) + px(getComputedStyle(section).scrollMarginTop);
  };
  let current = null, queued = false, pinned = null, unpin = 0;
  // A click on a tile or a bar link keeps its category selected while the page scrolls to it (even if the end of the
  // page stops the scroll before the section reaches the line); any scroll by the visitor afterwards frees it again.
  const release = () => { if (pinned) { pinned = null; clearTimeout(unpin); queue(); } };
  [...tiles, ...links].forEach((a) => a.addEventListener("click", () => {
    const section = document.getElementById(a.getAttribute("href").slice(1));
    if (!section || section.hidden) return;
    pinned = section;
    clearTimeout(unpin);
    unpin = setTimeout(() => { addEventListener("wheel", release, { once: true, passive: true }); addEventListener("touchstart", release, { once: true, passive: true }); addEventListener("keydown", release, { once: true }); }, 50);
    queue();
  }));
  const moveBar = (link) => {
    if (!link || link.hidden) { bar.style.width = "0px"; return; }
    bar.style.width = link.offsetWidth + "px";
    bar.style.transform = `translateX(${link.offsetLeft}px)`;
  };
  const update = () => {
    queued = false;
    const top = menuHeight();
    nav.classList.toggle("is-shown", overview.getBoundingClientRect().bottom < top);
    // current category: the clicked one while the page scrolls to it; otherwise the last visible section whose top has
    // reached the landing line; at the very end of the page, the last section if it is on screen
    const shown = sections.filter((s) => !s.hidden);
    let found = null;
    if (pinned && !pinned.hidden) found = pinned;
    else {
      shown.forEach((section) => { if (section.getBoundingClientRect().top <= landing(section) + 40) found = section; });
      const last = shown[shown.length - 1];
      if (last && innerHeight + scrollY >= document.documentElement.scrollHeight - 2 && last.getBoundingClientRect().top < innerHeight * 0.6) found = last;
      if (!found) found = shown[0] || null;
    }
    if (found !== current) {
      current = found;
      sections.forEach((s) => s.classList.toggle("is-current", s === current));
      links.forEach((a) => a.classList.toggle("is-current", current && a.getAttribute("href") === "#" + current.id));
      const link = links.find((a) => a.classList.contains("is-current"));
      moveBar(link);
      if (link && nav.classList.contains("is-shown")) link.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", () => { moveBar(links.find((a) => a.classList.contains("is-current"))); queue(); });
  update();

  // 3. Sections come in as you scroll; cards shown again by a filter pop back in
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting || entry.boundingClientRect.top < 0) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    sections.forEach((s) => io.observe(s));
    new MutationObserver((records) => records.forEach((r) => {
      const card = r.target;
      if (!card.hidden && r.oldValue !== null) {   // was hidden, now shown
        card.classList.remove("pfx-back");
        void card.offsetWidth;   // restart the animation
        card.classList.add("pfx-back");
        card.addEventListener("animationend", () => card.classList.remove("pfx-back"), { once: true });
      }
    })).observe(page, { attributes: true, subtree: true, attributeFilter: ["hidden"], attributeOldValue: true });
  } else {
    sections.forEach((s) => s.classList.add("in"));
  }

  // 4. Cards: arrow button, slight tilt towards the mouse with a light in the company colour
  cards.forEach((card) => {
    const go = document.createElement("span");
    go.className = "proj-go";
    go.setAttribute("aria-hidden", "true");
    go.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    card.append(go);
    if (!finePointer || reduce) return;
    let frame = 0;
    card.addEventListener("pointermove", (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--ry", ((x - 0.5) * 5).toFixed(2) + "deg");
        card.style.setProperty("--rx", ((0.5 - y) * 5).toFixed(2) + "deg");
        card.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
      });
    });
    card.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });
})();
