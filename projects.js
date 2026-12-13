/* =====================================================
   PROJECTS — filterable cards + detailed gallery pop-up
   - Reads PORTFOLIO.projects from config.js
   - Screenshots are never cropped (contain + blurred backdrop)
   - Slideshows pause on hover, off-screen and for reduced motion
   - Bilingual (EN / FR) and accessible
   ===================================================== */
(() => {
  "use strict";

  const grid = document.getElementById("projectsGrid");
  const filterBar = document.getElementById("projectFilters");
  const modal = document.getElementById("projectModal");
  if (!grid || !filterBar || !modal || typeof PORTFOLIO === "undefined") return;

  const PROJECTS = PORTFOLIO.projects || [];
  const t = (en, fr) => ({ en, fr });
  const lang = () => ((document.documentElement.lang || "en").toLowerCase().startsWith("fr") ? "fr" : "en");
  const txt = (o) => (o && typeof o === "object" ? (o[lang()] ?? o.en) : o);
  const field = (p, k) => (lang() === "fr" && p.fr && p.fr[k]) || p[k];
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const icon = (cls) => {
    const i = el("i", cls);
    i.setAttribute("aria-hidden", "true");
    return i;
  };
  const hasUrl = (u) => !!u && u !== "#";
  const reducedMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const UI = {
    all: t("All", "Tous"),
    fullstack: t("Full-stack", "Full-stack"),
    frontend: t("Frontend", "Frontend"),
    filterLabel: t("Filter projects", "Filtrer les projets"),
    live: t("LIVE", "EN LIGNE"),
    view: t("View project", "Voir le projet"),
    liveBtn: t("View live project", "Voir le projet en ligne"),
    github: t("GitHub", "GitHub"),
    prevImg: t("Previous screenshot", "Capture précédente"),
    nextImg: t("Next screenshot", "Capture suivante"),
    shot: t("Screenshot", "Capture"),
    of: t("of", "sur"),
    project: t("PROJECT", "PROJET"),
    stack: t("Tech stack", "Technologies"),
    about: t("About this project", "À propos du projet"),
    prevPrj: t("Previous project", "Projet précédent"),
    nextPrj: t("Next project", "Projet suivant"),
    close: t("Close", "Fermer"),
    gallery: t("Screenshots", "Captures d’écran")
  };
  const ui = (k) => txt(UI[k]);

  /* ---------- State ---------- */
  let filter = "all";
  let cards = []; // { index, p, n, root, img, bg, count, hover, inView }
  let previousFocus = null;
  let modalProject = -1;
  let modalImage = 0;
  const shown = PROJECTS.map(() => 0); // current screenshot per project (shared by card + modal)

  /* ---------- Image helper ---------- */
  function paint(frame, bg, img, src, alt) {
    const url = encodeURI(src);
    bg.style.backgroundImage = 'url("' + url + '")';
    img.src = url;
    img.alt = alt || "";
  }

  /* ---------- Filters ---------- */
  function counts() {
    const c = { all: PROJECTS.length, fullstack: 0, frontend: 0 };
    PROJECTS.forEach((p) => { if (c[p.type] !== undefined) c[p.type]++; });
    return c;
  }

  function renderFilters() {
    const c = counts();
    filterBar.textContent = "";
    filterBar.setAttribute("aria-label", ui("filterLabel"));
    ["all", "fullstack", "frontend"].forEach((key) => {
      if (key !== "all" && !c[key]) return;
      const b = el("button", "pj-filter" + (filter === key ? " is-active" : ""));
      b.type = "button";
      b.dataset.filter = key;
      b.setAttribute("aria-pressed", filter === key ? "true" : "false");
      b.append(el("span", "", ui(key)), el("em", "", String(c[key])));
      filterBar.appendChild(b);
    });
  }

  filterBar.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-filter]");
    if (!b || b.dataset.filter === filter) return;
    filter = b.dataset.filter;
    renderFilters();
    renderGrid(true);
  });

  /* ---------- Cards ---------- */
  function renderGrid(animate) {
    grid.textContent = "";
    cards = [];
    grid.classList.toggle("is-all", filter === "all");

    const list = PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => filter === "all" || p.type === filter);

    list.forEach(({ p, i }, pos) => {
      const root = el("article", "pj-card" + (pos === 0 && filter === "all" ? " is-featured" : ""));
      if (animate) {
        root.classList.add("is-new");
        root.style.animationDelay = pos * 70 + "ms";
      }

      /* media */
      const media = el("div", "pj-media");
      const bg = el("div", "pj-bg");
      const img = el("img", "pj-img");
      img.decoding = "async";
      if (pos > 1) img.loading = "lazy";
      paint(media, bg, img, p.images[shown[i]], field(p, "title"));
      media.append(bg, img);

      if (hasUrl(p.liveUrl)) {
        const badge = el("span", "pj-badge");
        badge.append(el("i"), document.createTextNode(ui("live")));
        media.appendChild(badge);
      }

      const count = el("span", "pj-count");
      media.appendChild(count);

      if (p.images.length > 1) {
        const arrows = el("div", "pj-arrows");
        const prev = el("button", "pj-arrow");
        prev.type = "button";
        prev.setAttribute("aria-label", ui("prevImg"));
        prev.appendChild(icon("fa-solid fa-chevron-left"));
        prev.addEventListener("click", () => step(card, -1));
        const next = el("button", "pj-arrow");
        next.type = "button";
        next.setAttribute("aria-label", ui("nextImg"));
        next.appendChild(icon("fa-solid fa-chevron-right"));
        next.addEventListener("click", () => step(card, 1));
        arrows.append(prev, next);
        media.appendChild(arrows);
      }

      /* body */
      const body = el("div", "pj-body");
      body.append(
        el("span", "pj-cat", field(p, "category")),
        el("h3", "pj-title", field(p, "title")),
        el("p", "pj-sub", field(p, "subtitle")),
        el("p", "pj-desc", field(p, "description"))
      );
      const chips = el("div", "pj-chips");
      p.tech.forEach((x) => chips.appendChild(el("span", "", x)));
      body.appendChild(chips);

      const actions = el("div", "pj-actions");
      const open = el("button", "pj-open");
      open.type = "button";
      open.setAttribute("aria-haspopup", "dialog");
      open.setAttribute("aria-controls", "projectModal");
      open.append(el("span", "", ui("view")), icon("fa-solid fa-arrow-right"));
      open.addEventListener("click", () => openModal(i, open));
      actions.appendChild(open);
      if (hasUrl(p.liveUrl)) {
        const a = el("a", "pj-link");
        a.href = p.liveUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.append(el("span", "", ui("liveBtn")), icon("fa-solid fa-arrow-up-right-from-square"));
        actions.appendChild(a);
      }
      body.appendChild(actions);

      root.append(media, body);
      grid.appendChild(root);

      const card = { index: i, p, root, img, bg, count, hover: false, inView: false };
      cards.push(card);
      root.addEventListener("mouseenter", () => { card.hover = true; });
      root.addEventListener("mouseleave", () => { card.hover = false; });
      root.addEventListener("focusin", () => { card.hover = true; });
      root.addEventListener("focusout", () => { card.hover = false; });
      updateCount(card);
      if (observer) observer.observe(root);
    });
  }

  function updateCount(card) {
    const n = card.p.images.length;
    card.count.textContent = String(shown[card.index] + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0");
  }

  function setCardImage(card, n, fade) {
    const p = card.p;
    shown[card.index] = (n + p.images.length) % p.images.length;
    const apply = () => {
      paint(null, card.bg, card.img, p.images[shown[card.index]], field(p, "title"));
      card.img.style.opacity = "";
      updateCount(card);
    };
    if (fade && !reducedMotion()) {
      card.img.style.opacity = "0";
      setTimeout(apply, 180);
    } else {
      apply();
    }
  }

  function step(card, d) {
    setCardImage(card, shown[card.index] + d, true);
  }

  /* Slideshow: only cards that are visible and not hovered advance */
  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          const c = cards.find((x) => x.root === e.target);
          if (c) c.inView = e.isIntersecting;
        });
      }, { threshold: 0.35 })
    : null;

  setInterval(() => {
    if (document.hidden || reducedMotion() || !modal.hidden) return;
    cards.forEach((c, k) => {
      if (c.p.images.length > 1 && !c.hover && (c.inView || !observer)) {
        setTimeout(() => setCardImage(c, shown[c.index] + 1, true), k * 250);
      }
    });
  }, 5000);

  /* ---------- Modal ---------- */
  function renderModal() {
    const p = PROJECTS[modalProject];
    modal.textContent = "";

    const backdrop = el("div", "pjm-backdrop");
    backdrop.addEventListener("click", closeModal);

    const panel = el("div", "pjm-panel");

    /* gallery */
    const gallery = el("div", "pjm-gallery");
    const frame = el("div", "pjm-frame");
    const bg = el("div", "pj-bg");
    const img = el("img", "pj-img");
    img.id = "pjmImg";
    paint(frame, bg, img, p.images[modalImage], field(p, "title") + " — " + ui("shot") + " " + (modalImage + 1));
    frame.append(bg, img);

    if (hasUrl(p.liveUrl)) {
      const badge = el("span", "pj-badge");
      badge.append(el("i"), document.createTextNode(ui("live")));
      frame.appendChild(badge);
    }
    const count = el("span", "pj-count", String(modalImage + 1).padStart(2, "0") + " / " + String(p.images.length).padStart(2, "0"));
    frame.appendChild(count);

    if (p.images.length > 1) {
      const arrows = el("div", "pj-arrows is-modal");
      const prev = el("button", "pj-arrow");
      prev.type = "button";
      prev.setAttribute("aria-label", ui("prevImg"));
      prev.appendChild(icon("fa-solid fa-chevron-left"));
      prev.addEventListener("click", () => gotoImage(modalImage - 1));
      const next = el("button", "pj-arrow");
      next.type = "button";
      next.setAttribute("aria-label", ui("nextImg"));
      next.appendChild(icon("fa-solid fa-chevron-right"));
      next.addEventListener("click", () => gotoImage(modalImage + 1));
      arrows.append(prev, next);
      frame.appendChild(arrows);
    }

    let touchStart = 0;
    frame.addEventListener("touchstart", (e) => { touchStart = e.changedTouches[0].screenX; }, { passive: true });
    frame.addEventListener("touchend", (e) => {
      const d = e.changedTouches[0].screenX - touchStart;
      if (Math.abs(d) > 40) gotoImage(modalImage + (d < 0 ? 1 : -1));
    }, { passive: true });

    gallery.appendChild(frame);

    if (p.images.length > 1) {
      const thumbs = el("div", "pjm-thumbs");
      thumbs.setAttribute("role", "group");
      thumbs.setAttribute("aria-label", ui("gallery"));
      p.images.forEach((src, n) => {
        const b = el("button", "pjm-thumb" + (n === modalImage ? " is-active" : ""));
        b.type = "button";
        b.setAttribute("aria-label", ui("shot") + " " + (n + 1) + " " + ui("of") + " " + p.images.length);
        if (n === modalImage) b.setAttribute("aria-current", "true");
        const ti = el("img");
        ti.src = encodeURI(src);
        ti.alt = "";
        ti.loading = "lazy";
        b.appendChild(ti);
        b.addEventListener("click", () => gotoImage(n));
        thumbs.appendChild(b);
      });
      gallery.appendChild(thumbs);
    }

    /* info */
    const info = el("div", "pjm-info");
    const close = el("button", "pjm-close");
    close.type = "button";
    close.setAttribute("aria-label", ui("close"));
    close.appendChild(el("span", "", "✕"));
    close.addEventListener("click", closeModal);

    const inner = el("div", "pjm-scroll");
    inner.id = "pjmScroll";
    const eyebrow = el("div", "pjm-eyebrow");
    eyebrow.append(
      el("span", "", ui("project") + " " + String(modalProject + 1).padStart(2, "0") + " / " + String(PROJECTS.length).padStart(2, "0")),
      el("span", "pjm-cat", field(p, "category"))
    );
    const h2 = el("h2", "pjm-title", field(p, "title"));
    h2.id = "pjmTitle";
    h2.tabIndex = -1;
    inner.append(eyebrow, h2, el("p", "pjm-sub", field(p, "subtitle")));

    const aboutH = el("h4", "pjm-h", ui("about"));
    inner.append(aboutH, el("p", "pjm-desc", field(p, "description")));

    const stackH = el("h4", "pjm-h", ui("stack"));
    const chips = el("div", "pj-chips is-modal");
    p.tech.forEach((x) => chips.appendChild(el("span", "", x)));
    inner.append(stackH, chips);

    const links = el("div", "pjm-links");
    if (hasUrl(p.liveUrl)) {
      const a = el("a", "btn primary");
      a.href = p.liveUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = ui("liveBtn") + " ↗";
      links.appendChild(a);
    }
    if (hasUrl(p.githubUrl)) {
      const a = el("a", "btn ghost");
      a.href = p.githubUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = ui("github") + " ↗";
      links.appendChild(a);
    }
    if (links.children.length) inner.appendChild(links);

    const nav = el("div", "pjm-nav");
    const pb = el("button", "pjm-navbtn");
    pb.type = "button";
    pb.appendChild(el("span", "", "← " + ui("prevPrj")));
    pb.addEventListener("click", () => gotoProject(-1));
    const nb = el("button", "pjm-navbtn");
    nb.type = "button";
    nb.appendChild(el("span", "", ui("nextPrj") + " →"));
    nb.addEventListener("click", () => gotoProject(1));
    nav.append(pb, nb);

    info.append(close, inner, nav);
    panel.append(gallery, info);
    modal.append(backdrop, panel);
  }

  function gotoImage(n) {
    const p = PROJECTS[modalProject];
    modalImage = (n + p.images.length) % p.images.length;
    shown[modalProject] = modalImage;
    const c = cards.find((x) => x.index === modalProject);
    if (c) setCardImage(c, modalImage, false);
    const scroll = modal.querySelector("#pjmScroll");
    const top = scroll ? scroll.scrollTop : 0;
    renderModal();
    const s2 = modal.querySelector("#pjmScroll");
    if (s2) s2.scrollTop = top;
  }

  function gotoProject(d) {
    modalProject = (modalProject + d + PROJECTS.length) % PROJECTS.length;
    modalImage = shown[modalProject];
    renderModal();
    const h = modal.querySelector("#pjmTitle");
    if (h) h.focus();
  }

  function openModal(index, trigger) {
    previousFocus = trigger || document.activeElement;
    modalProject = index;
    modalImage = shown[index];
    renderModal();
    modal.hidden = false;
    document.body.classList.add("playground-open");
    requestAnimationFrame(() => {
      const h = modal.querySelector("#pjmTitle");
      if (h) h.focus();
    });
  }

  function closeModal() {
    if (modal.hidden) return;
    const card = cards.find((c) => c.index === modalProject);
    const target = card ? card.root.querySelector(".pj-open") : null;
    modal.hidden = true;
    modal.textContent = "";
    modalProject = -1;
    document.body.classList.remove("playground-open");
    const back = target || previousFocus;
    if (back && typeof back.focus === "function") back.focus({ preventScroll: true });
  }

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
    if (e.key === "ArrowLeft") { e.preventDefault(); e.altKey ? gotoProject(-1) : gotoImage(modalImage - 1); return; }
    if (e.key === "ArrowRight") { e.preventDefault(); e.altKey ? gotoProject(1) : gotoImage(modalImage + 1); return; }
    if (e.key === "Tab") {
      const nodes = [...modal.querySelectorAll("button, a[href], #pjmTitle")].filter((n) => n.offsetParent !== null);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === modal.querySelector("#pjmTitle"))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    }
  });

  new MutationObserver(() => {
    renderFilters();
    renderGrid(false);
    if (!modal.hidden && modalProject >= 0) {
      const scroll = modal.querySelector("#pjmScroll");
      const top = scroll ? scroll.scrollTop : 0;
      renderModal();
      const s2 = modal.querySelector("#pjmScroll");
      if (s2) s2.scrollTop = top;
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  renderFilters();
  renderGrid(false);
})();
