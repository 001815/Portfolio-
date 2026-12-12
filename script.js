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

/* ==========================
   INTERACTIVE CODING PLAYGROUND
   ========================== */
(() => {
    function initPlayground() {
        const modal = document.getElementById("playgroundModal");
        const openButton = document.getElementById("openPlayground");
        const closeButton = document.getElementById("closePlayground");
        const challengeSelect = document.getElementById("playgroundChallenge");
        const editor = document.getElementById("playgroundEditor");
        const checkButton = document.getElementById("checkPlayground");
        const resetButton = document.getElementById("resetPlayground");
        const result = document.getElementById("playgroundResult");
        const challengeTitle = document.getElementById("playgroundChallengeTitle");
        const challengePrompt = document.getElementById("playgroundChallengePrompt");
        const example = document.getElementById("playgroundExample");

        if (
            !modal || !openButton || !closeButton ||
            !challengeSelect || !editor || !checkButton ||
            !resetButton || !result || !challengeTitle ||
            !challengePrompt || !example
        ) {
            console.error("Playground initialization failed: an expected HTML element is missing.");
            return;
        }

        // Prevent duplicate event listeners if initialization is repeated.
        if (modal.dataset.playgroundInitialized === "true") return;
        modal.dataset.playgroundInitialized = "true";

        const challenges = {
            add: {
                title: {
                    en: "Challenge 1: Add two numbers",
                    fr: "Défi 1 : Additionner deux nombres"
                },
                prompt: {
                    en: "Write a function named add(a, b) that returns the sum of two numbers.",
                    fr: "Écrivez une fonction add(a, b) qui renvoie la somme de deux nombres."
                },
                example: {
                    en: "Example: add(3, 4) should return 7.",
                    fr: "Exemple : add(3, 4) doit renvoyer 7."
                },
                starter: "function add(a, b) {\n    return a + b;\n}",
                accepted: [
                    "function add(a, b) { return a + b; }",
                    "const add = (a, b) => a + b;",
                    "const add = (a, b) => { return a + b; };",
                    "const add = function(a, b) { return a + b; };"
                ],
                output: "add(3, 4) → 7"
            },

            reverse: {
                title: {
                    en: "Challenge 2: Reverse a string",
                    fr: "Défi 2 : Inverser une chaîne"
                },
                prompt: {
                    en: "Write reverseString(value) to return the string in reverse order.",
                    fr: "Écrivez reverseString(value) pour renvoyer la chaîne à l'envers."
                },
                example: {
                    en: 'Example: reverseString("hello") should return "olleh".',
                    fr: 'Exemple : reverseString("hello") doit renvoyer "olleh".'
                },
                starter: 'function reverseString(value) {\n    return value.split("").reverse().join("");\n}',
                accepted: [
                    'function reverseString(value) { return value.split("").reverse().join(""); }',
                    "const reverseString = value => value.split('').reverse().join('');",
                    'const reverseString = (value) => value.split("").reverse().join("");'
                ],
                output: 'reverseString("hello") → "olleh"'
            },

            even: {
                title: {
                    en: "Challenge 3: Check an even number",
                    fr: "Défi 3 : Vérifier un nombre pair"
                },
                prompt: {
                    en: "Write isEven(number) to return true when the number is even.",
                    fr: "Écrivez isEven(number) pour renvoyer true si le nombre est pair."
                },
                example: {
                    en: "Example: isEven(8) returns true; isEven(5) returns false.",
                    fr: "Exemple : isEven(8) renvoie true ; isEven(5) renvoie false."
                },
                starter: "function isEven(number) {\n    return number % 2 === 0;\n}",
                accepted: [
                    "function isEven(number) { return number % 2 === 0; }",
                    "const isEven = number => number % 2 === 0;",
                    "const isEven = (number) => number % 2 === 0;",
                    "const isEven = function(number) { return number % 2 === 0; };"
                ],
                output: "isEven(8) → true; isEven(5) → false"
            }
        };

        let previousFocus = null;

        function isFrench() {
            return document.documentElement.lang
                .toLowerCase()
                .startsWith("fr");
        }

        function translated(values) {
            return isFrench() ? values.fr : values.en;
        }

        function normalizeCode(code) {
            return code
                .replace(/\/\*[\s\S]*?\*\//g, "")
                .replace(/\/\/.*$/gm, "")
                .replace(/\s+/g, "")
                .replace(/["'`]/g, "")
                .replace(/;+/g, "")
                .toLowerCase();
        }

        function currentChallenge() {
            return challenges[challengeSelect.value] || challenges.add;
        }

        function showResult(message, status = "") {
            result.textContent = message;
            result.classList.remove("is-success", "is-error");

            if (status) result.classList.add(status);
        }

        function loadChallenge() {
            const challenge = currentChallenge();

            challengeTitle.textContent = translated(challenge.title);
            challengePrompt.textContent = translated(challenge.prompt);
            example.textContent = translated(challenge.example);
            editor.value = challenge.starter;

            showResult(
                isFrench()
                    ? "Modifiez votre code, puis vérifiez votre réponse."
                    : "Edit your code, then check your answer."
            );
        }

        function openModal() {
            previousFocus = document.activeElement;

            // Make the modal visible and interactive.
            modal.hidden = false;
            modal.removeAttribute("inert");
            modal.setAttribute("aria-hidden", "false");
            document.body.classList.add("playground-open");

            loadChallenge();

            requestAnimationFrame(() => closeButton.focus());
        }

        function closeModal() {
            modal.setAttribute("aria-hidden", "true");
            modal.setAttribute("inert", "");
            modal.hidden = true;
            document.body.classList.remove("playground-open");

            if (previousFocus && typeof previousFocus.focus === "function") {
                previousFocus.focus();
            }
        }

        openButton.addEventListener("click", openModal);
        closeButton.addEventListener("click", closeModal);

        modal.querySelector(".playground-modal-backdrop")
            ?.addEventListener("click", closeModal);

        document.addEventListener("keydown", event => {
            if (modal.hidden) return;

            if (event.key === "Escape") {
                event.preventDefault();
                closeModal();
            }
        });

        challengeSelect.addEventListener("change", loadChallenge);
        resetButton.addEventListener("click", loadChallenge);

        checkButton.addEventListener("click", () => {
            const challenge = currentChallenge();
            const submitted = normalizeCode(editor.value);
            const accepted = challenge.accepted.map(normalizeCode);

            if (accepted.includes(submitted)) {
                showResult(
                    (isFrench() ? "Bonne réponse ! " : "Correct! ") +
                    (isFrench() ? "Résultat attendu : " : "Expected output: ") +
                    challenge.output,
                    "is-success"
                );
            } else {
                showResult(
                    isFrench()
                        ? "Pas encore. Vérifiez le nom de la fonction, sa logique et sa valeur de retour."
                        : "Not quite yet. Check the function name, its logic and its return value.",
                    "is-error"
                );
            }
        });

        // Keep challenge labels and instructions in sync with the EN/FR switcher.
        document.querySelectorAll(".lang-btn").forEach(button => {
            button.addEventListener("click", () => {
                if (!modal.hidden) {
                    const challenge = currentChallenge();
                    challengeTitle.textContent = translated(challenge.title);
                    challengePrompt.textContent = translated(challenge.prompt);
                    example.textContent = translated(challenge.example);
                }
            });
        });

        loadChallenge();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initPlayground, { once: true });
    } else {
        initPlayground();
    }
})();


                   
        
