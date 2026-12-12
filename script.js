$(function () {
  // Keep the loading screen from trapping users if page resources take longer than expected.
  const hideLoader = () => $("#loader").addClass("hide");
  window.addEventListener("load", hideLoader, { once: true });
  setTimeout(hideLoader, 1800);

  // Accessible scroll progress and floating back-to-top control.
  const progress = document.querySelector("#scrollProgress span");
  const floatingTop = document.getElementById("floatingTop");
  let scrollTicking = false;
  function updateScrollUI() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    if (progress) progress.style.width = (ratio * 100) + "%";
    if (floatingTop) floatingTop.classList.toggle("visible", window.scrollY > 420);
    scrollTicking = false;
  }
  window.addEventListener("scroll", function () {
    if (!scrollTicking) { window.requestAnimationFrame(updateScrollUI); scrollTicking = true; }
  }, { passive: true });
  updateScrollUI();
  if (floatingTop) floatingTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  // Highlight the navigation link for the section currently in view.
  const navLinks = Array.from(document.querySelectorAll(".links a[href^='#']"));
  if ("IntersectionObserver" in window && navLinks.length) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-28% 0px -62% 0px", threshold: 0 });
    document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));
  }

  const L = (o, k) => (document.documentElement.lang === "fr" && o.fr && o.fr[k]) || o[k];
  $("#tagline").text(PORTFOLIO.tagline);
  $("#aboutText").text(PORTFOLIO.about);
  $("#cv").attr("href", PORTFOLIO.cv);
  $("#email").attr("href", "mailto:" + PORTFOLIO.email);
  $("#wa").attr("href", PORTFOLIO.socials.whatsapp);
  $("#emailText").text(PORTFOLIO.email);
  $("#phoneText").text(PORTFOLIO.phone);
  $("#contactEmailLink").attr("href", "mailto:" + PORTFOLIO.email);
  $("#contactEmailValue").text(PORTFOLIO.email);
  $("#contactPhoneLink").attr("href", "tel:" + PORTFOLIO.phone.replace(/[^+\d]/g, ""));
  $("#contactPhoneValue").text(PORTFOLIO.phone);
  $("#contactWhatsAppLink").attr("href", PORTFOLIO.socials.whatsapp);
  $("#year").text(new Date().getFullYear());

  const icons = { github: "fa-brands fa-github", linkedin: "fa-brands fa-linkedin-in", whatsapp: "fa-brands fa-whatsapp", facebook: "fa-brands fa-facebook-f", instagram: "fa-brands fa-instagram", telegram: "fa-brands fa-telegram" };
  $("#socials").html(Object.entries(PORTFOLIO.socials).filter(([k, u]) => u && u !== "#" && !u.includes("YOUR_USERNAME")).map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener"><i class="${icons[k] || "fa-solid fa-link"}"></i></a>`).join(""));

  $("#expRole").text(PORTFOLIO.experience.role);
  $("#expCompany").text(PORTFOLIO.experience.company);
  $("#expPeriod").text(PORTFOLIO.experience.period);
  $("#expDescription").text(PORTFOLIO.experience.description);

  $("#skillsGrid").html(PORTFOLIO.skills.map((s, i) => `<div class="skill reveal" style="transition-delay:${i * 50}ms"><div class="skilltop"><i class="${s[2]}"></i><b>${s[0]}</b><small>${s[1]}%</small></div><div class="bar"><i data-level="${s[1]}"></i></div></div>`).join(""));

  let state = PORTFOLIO.projects.map(() => 0);
  $("#projectsGrid").html(PORTFOLIO.projects.map((p, i) => `<article class="project reveal"><div class="media"><img id="img${i}" src="${p.images[0]}" alt="${p.title}"><div class="shade"></div><span class="count" id="count${i}">01 / ${String(p.images.length).padStart(2, "0")}</span><div class="arr"><button data-p="${i}" aria-label="Previous screenshot">‹</button><button data-n="${i}" aria-label="Next screenshot">›</button></div></div><div class="body"><span class="cat">${p.category}</span><h3>${p.title}</h3><p class="sub">${p.subtitle}</p><p class="desc">${p.description}</p><div class="chips">${p.tech.map(t => `<span>${t}</span>`).join("")}</div><button class="view" data-open="${i}">VIEW PROJECT →</button></div></article>`).join(""));

  function change(i, d) {
    const p = PORTFOLIO.projects[i];
    state[i] = (state[i] + d + p.images.length) % p.images.length;
    $("#img" + i).attr("src", p.images[state[i]]);
    $("#count" + i).text(`${String(state[i] + 1).padStart(2, "0")} / ${String(p.images.length).padStart(2, "0")}`);
  }
  $(document).on("click", "[data-p]", function () { change(+$(this).data("p"), -1); });
  $(document).on("click", "[data-n]", function () { change(+$(this).data("n"), 1); });
  setInterval(function () { if (!document.hidden) PORTFOLIO.projects.forEach((_, i) => change(i, 1)); }, 4500);

  let mi = 0, ms = 0;
  function render() {
    const p = PORTFOLIO.projects[mi];
    $("#mImg").attr("src", p.images[ms]); $("#mCat").text(L(p, "category")); $("#mTitle").text(L(p, "title")); $("#mDesc").text(L(p, "description"));
    $("#mTech").html(p.tech.map(t => `<span>${t}</span>`).join("")); $("#live").attr("href", p.liveUrl).attr("rel", "noopener noreferrer").prop("hidden", !p.liveUrl || p.liveUrl === "#"); $("#git").attr("href", p.githubUrl).attr("rel", "noopener noreferrer").prop("hidden", !p.githubUrl || p.githubUrl === "#");
    $("#dots").html(p.images.map((_, i) => `<i class="${i === ms ? "active" : ""}"></i>`).join(""));
  }
  function openProject(i) { mi = i; ms = state[i]; render(); $("#modal").addClass("open"); $("body").addClass("modal-open"); }
  function closeProject() { $("#modal").removeClass("open"); $("body").removeClass("modal-open"); }
  $(document).on("click", "[data-open]", function () { openProject(+$(this).data("open")); });
  $(document).on("click", "[data-close]", closeProject);
  $("#prev").on("click", function () { ms = (ms - 1 + PORTFOLIO.projects[mi].images.length) % PORTFOLIO.projects[mi].images.length; render(); });
  $("#next").on("click", function () { ms = (ms + 1) % PORTFOLIO.projects[mi].images.length; render(); });
  $(document).on("keydown", function (e) { if (e.key === "Escape") closeProject(); if (!$("#modal").hasClass("open")) return; if (e.key === "ArrowLeft") $("#prev").trigger("click"); if (e.key === "ArrowRight") $("#next").trigger("click"); });

  let start = 0;
  $("#mImg").on("touchstart", function (e) { start = e.originalEvent.changedTouches[0].screenX; });
  $("#mImg").on("touchend", function (e) { let d = e.originalEvent.changedTouches[0].screenX - start; if (Math.abs(d) > 40) d < 0 ? $("#next").trigger("click") : $("#prev").trigger("click"); });

  const obs = new IntersectionObserver(function (entries) { entries.forEach(function (e) { if (e.isIntersecting) { $(e.target).addClass("visible"); $(e.target).find(".bar i").each(function () { $(this).css("width", $(this).data("level") + "%"); }); obs.unobserve(e.target); } }); }, { threshold: .12 });
  $(".reveal").each(function () { obs.observe(this); });

  $("#menu").on("click", function () { $("#links").toggleClass("open"); });
  $(document).on("click", ".links a", function () { $("#links").removeClass("open"); });

  const ring = $(".ring"), dot = $(".dot");
  $(document).on("mousemove", function (e) { dot.css({ left: e.clientX, top: e.clientY }); ring.stop(true).animate({ left: e.clientX, top: e.clientY }, 180); });
  $(document).on("mouseenter", "a,button,.project", function () { ring.addClass("big"); });
  $(document).on("mouseleave", "a,button,.project", function () { ring.removeClass("big"); });

  $(document).on("mousemove", ".tilt", function (e) { if (window.innerWidth < 901) return; let r = this.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; $(this).css("transform", `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`); });
  $(document).on("mouseleave", ".tilt", function () { $(this).css("transform", ""); });

  // English / French language switcher
  const translations = {
    en: { title: "TAMBOBE VADEN JONG | Software Engineer" },
    fr: { title: "TAMBOBE VADEN JONG | Ingénieur Logiciel" }
  };
  // Re-apply the text loaded from config.js in the selected language
  function applyDynamic() {
    const fr = document.documentElement.lang === "fr";
    $("#tagline").text(L(PORTFOLIO, "tagline"));
    $("#aboutText").text(L(PORTFOLIO, "about"));
    const e = PORTFOLIO.experience;
    $("#expRole").text(L(e, "role"));
    $("#expPeriod").text(L(e, "period"));
    $("#expDescription").text(L(e, "description"));
    PORTFOLIO.projects.forEach((p, i) => {
      const card = $("#projectsGrid .project").eq(i);
      card.find(".cat").text(L(p, "category"));
      card.find("h3").text(L(p, "title"));
      card.find(".sub").text(L(p, "subtitle"));
      card.find(".desc").text(L(p, "description"));
      card.find(".view").text(fr ? "VOIR LE PROJET →" : "VIEW PROJECT →");
      $("#img" + i).attr("alt", L(p, "title"));
    });
    $("#projectsGrid [data-p]").attr("aria-label", fr ? "Capture précédente" : "Previous screenshot");
    $("#projectsGrid [data-n]").attr("aria-label", fr ? "Capture suivante" : "Next screenshot");
    if ($("#modal").hasClass("open")) render();
  }
  function setLanguage(lang) {
    const safeLang = lang === "fr" ? "fr" : "en";
    $("[data-en][data-fr]").each(function () {
      const value = $(this).attr("data-" + safeLang);
      if (value !== undefined) $(this).html(value);
    });
    $(".lang-btn").removeClass("active").attr("aria-pressed", "false");
    $(".lang-btn[data-lang='" + safeLang + "']").addClass("active").attr("aria-pressed", "true");
    $("html").attr("lang", safeLang);
    applyDynamic();
    document.title = translations[safeLang].title;
    localStorage.setItem("portfolio-language", safeLang);
  }
  $(document).on("click", ".lang-btn", function () { setLanguage($(this).data("lang")); });
  const savedLanguage = localStorage.getItem("portfolio-language") || "en";
  setLanguage(savedLanguage);

});
