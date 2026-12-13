/* =====================================================
   SERVICES — cards + detail pop-up
   - 6 focused services, each with full details
   - Bilingual (EN / FR), follows the site language live
   - Accessible dialog: focus trap, Esc, focus restore
   ===================================================== */
(() => {
  "use strict";

  const t = (en, fr) => ({ en, fr });
  const lang = () => ((document.documentElement.lang || "en").toLowerCase().startsWith("fr") ? "fr" : "en");
  const pick = (v) => (v && typeof v === "object" ? (v[lang()] ?? v.en) : v);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  /* ---------- Interface strings ---------- */
  const UI = {
    details: t("View details", "Voir les détails"),
    service: t("SERVICE", "SERVICE"),
    overview: t("Overview", "Présentation"),
    includes: t("What’s included", "Ce qui est inclus"),
    process: t("How we’ll work together", "Comment nous travaillerons ensemble"),
    tools: t("Tools & technologies", "Outils et technologies"),
    deliverables: t("Typical deliverables", "Livrables types"),
    goodFor: t("Ideal for", "Idéal pour"),
    related: t("In my portfolio", "Dans mon portfolio"),
    note: t("Good to know", "Bon à savoir"),
    cta: t("Discuss this service", "Parler de ce service"),
    email: t("Email me about it", "M’écrire à ce sujet"),
    prev: t("Previous", "Précédent"),
    next: t("Next", "Suivant"),
    close: t("Close", "Fermer"),
    timeline: t("Timelines and pricing depend on the scope of your project — send me a message and we’ll agree on both before any work starts.", "Les délais et les tarifs dépendent de l’ampleur de votre projet — écrivez-moi et nous les fixerons ensemble avant le début du travail."),
    mailSubject: t("Enquiry about: ", "Demande à propos de : ")
  };
  const ui = (k) => pick(UI[k]);

  /* ---------- Content ---------- */
  const SERVICES = [
    {
      id: "web",
      icon: "fa-solid fa-code",
      title: t("Web & Full-Stack Development", "Développement Web & Full-Stack"),
      summary: t(
        "Responsive websites and complete web applications — from the interface to the server and the database.",
        "Des sites web responsifs et des applications web complètes — de l’interface jusqu’au serveur et à la base de données."
      ),
      overview: t(
        "I design and build websites and web applications that are fast, responsive and easy to maintain. Whether you need a simple presentation site or a database-driven system with accounts and dashboards, I take care of the interface, the server-side logic and the data behind it.",
        "Je conçois et développe des sites et des applications web rapides, responsifs et faciles à maintenir. Qu’il s’agisse d’un simple site vitrine ou d’un système avec comptes utilisateurs et tableaux de bord, je m’occupe de l’interface, de la logique serveur et des données."
      ),
      includes: [
        t("Responsive websites: portfolios, business sites and landing pages", "Sites responsifs : portfolios, sites d’entreprise et pages d’atterrissage"),
        t("Full-stack web applications with authentication and user roles", "Applications web full-stack avec authentification et rôles utilisateurs"),
        t("Admin dashboards with data tables, search and filtering", "Tableaux de bord d’administration avec tables de données, recherche et filtres"),
        t("Forms with validation, stored safely in a database", "Formulaires avec validation, enregistrés dans une base de données"),
        t("Printable documents and PDF generation (receipts, enrollment forms…)", "Documents imprimables et génération de PDF (reçus, fiches d’inscription…)"),
        t("Custom software built around a specific workflow", "Logiciels sur mesure adaptés à un processus précis")
      ],
      steps: [
        { h: t("Discovery", "Découverte"), d: t("We clarify your goals, users and must-have features.", "Nous clarifions vos objectifs, vos utilisateurs et les fonctionnalités indispensables.") },
        { h: t("Plan", "Planification"), d: t("I propose the structure, pages and data model before coding.", "Je propose la structure, les pages et le modèle de données avant de coder.") },
        { h: t("Build", "Développement"), d: t("I develop in small steps so you can see progress and give feedback.", "Je développe par petites étapes pour que vous voyiez l’avancement et puissiez réagir.") },
        { h: t("Test & hand over", "Tests et livraison"), d: t("I test on phone and desktop, fix issues, then publish and explain how it works.", "Je teste sur mobile et ordinateur, corrige les problèmes, puis je publie et j’explique le fonctionnement.") }
      ],
      stackKind: "tools",
      stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "jQuery", "PHP", "MySQL", "Node.js", "Git / GitHub"],
      goodFor: [
        t("Small businesses and brands going online", "Petites entreprises et marques qui se lancent en ligne"),
        t("Schools and organisations managing records", "Écoles et organisations qui gèrent des dossiers"),
        t("Individuals who need a professional website", "Particuliers qui ont besoin d’un site professionnel"),
        t("Early ideas that need a working prototype", "Idées en démarrage qui ont besoin d’un prototype fonctionnel")
      ],
      related: t("B-TICKET · Student Enrollment System · LinkUp", "B-TICKET · Système d’inscription des étudiants · LinkUp")
    },
    {
      id: "database",
      icon: "fa-solid fa-database",
      title: t("Database Design", "Conception de Bases de Données"),
      summary: t(
        "Well-organised data structures, clear relationships and reliable data management.",
        "Des structures de données bien organisées, des relations claires et une gestion fiable des données."
      ),
      overview: t(
        "Good software starts with a good data model. I turn your requirements into a clean relational database so information stays consistent, easy to query and ready to grow with your project.",
        "Un bon logiciel commence par un bon modèle de données. Je transforme vos besoins en une base de données relationnelle propre, pour que l’information reste cohérente, facile à interroger et prête à évoluer avec votre projet."
      ),
      includes: [
        t("Requirements analysis and identification of entities", "Analyse des besoins et identification des entités"),
        t("ER diagrams and relational schemas", "Diagrammes entité-relation et schémas relationnels"),
        t("Normalised MySQL tables with keys and relationships", "Tables MySQL normalisées avec clés et relations"),
        t("SQL queries, reports and data import / export", "Requêtes SQL, rapports et import / export de données"),
        t("CRUD interfaces connected to your database", "Interfaces CRUD connectées à votre base de données"),
        t("Cleaning and reorganising existing data", "Nettoyage et réorganisation de données existantes")
      ],
      steps: [
        { h: t("Understand", "Comprendre"), d: t("We list what must be stored and how the pieces relate.", "Nous listons ce qu’il faut stocker et comment les éléments sont liés.") },
        { h: t("Model", "Modéliser"), d: t("I draw the ER diagram and validate it with you.", "Je dessine le diagramme entité-relation et le valide avec vous.") },
        { h: t("Implement", "Mettre en place"), d: t("I create the tables, constraints and sample data.", "Je crée les tables, les contraintes et des données d’exemple.") },
        { h: t("Document", "Documenter"), d: t("You receive the schema and the SQL file for easy backup and reuse.", "Vous recevez le schéma et le fichier SQL pour la sauvegarde et la réutilisation.") }
      ],
      stackKind: "tools",
      stack: ["MySQL", "SQL", "phpMyAdmin", "ER diagrams", "Prisma ORM"],
      goodFor: [
        t("Management systems (students, stock, bookings…)", "Systèmes de gestion (étudiants, stock, réservations…)"),
        t("Projects whose data has become messy", "Projets dont les données sont devenues désordonnées"),
        t("Students who need a solid database for a project", "Étudiants qui ont besoin d’une base solide pour un projet")
      ],
      related: t("Department & Specialty Manager · Student Enrollment System", "Gestionnaire de départements et spécialités · Système d’inscription des étudiants")
    },
    {
      id: "uiux",
      icon: "fa-solid fa-pen-ruler",
      title: t("UI/UX Design", "Design UI/UX"),
      summary: t(
        "Clean, intuitive interfaces that make digital products easy and pleasant to use.",
        "Des interfaces claires et intuitives qui rendent les produits numériques simples et agréables à utiliser."
      ),
      overview: t(
        "A product people can’t figure out is a product people leave. I design interfaces with a clear structure, consistent visuals and smooth navigation, so your visitors find what they need quickly on any screen.",
        "Un produit que l’on ne comprend pas est un produit que l’on quitte. Je conçois des interfaces à la structure claire, au visuel cohérent et à la navigation fluide, pour que vos visiteurs trouvent vite ce qu’ils cherchent sur n’importe quel écran."
      ),
      includes: [
        t("Page layouts and wireframes before development", "Maquettes de pages et wireframes avant le développement"),
        t("Mobile-first, responsive design for every screen size", "Design responsive « mobile d’abord » pour toutes les tailles d’écran"),
        t("Consistent colours, typography and components", "Couleurs, typographie et composants cohérents"),
        t("Clear navigation, forms and calls to action", "Navigation, formulaires et appels à l’action clairs"),
        t("Redesign and modernisation of an existing interface", "Refonte et modernisation d’une interface existante"),
        t("Accessibility basics: contrast, labels and keyboard use", "Bases de l’accessibilité : contraste, libellés et usage au clavier")
      ],
      steps: [
        { h: t("Listen", "Écouter"), d: t("We define your audience and what they need to do on the page.", "Nous définissons votre public et ce qu’il doit pouvoir faire sur la page.") },
        { h: t("Sketch", "Esquisser"), d: t("I propose the layout and the visual direction.", "Je propose la mise en page et la direction visuelle.") },
        { h: t("Refine", "Affiner"), d: t("We adjust together until it feels right.", "Nous ajustons ensemble jusqu’à ce que cela vous convienne.") },
        { h: t("Deliver", "Livrer"), d: t("The design is built into working, responsive code.", "Le design est transformé en code fonctionnel et responsive.") }
      ],
      stackKind: "tools",
      stack: ["HTML5", "CSS3", "Bootstrap 5", "FontAwesome", "Responsive design"],
      goodFor: [
        t("Websites that look dated or confusing", "Sites qui paraissent datés ou confus"),
        t("New products that need a strong first impression", "Nouveaux produits qui ont besoin d’une bonne première impression"),
        t("Admin tools that staff must use every day", "Outils d’administration utilisés chaque jour par une équipe")
      ],
      related: t("SIGERIS Management Dashboard · YouTube UI Recreation", "Tableau de bord de gestion SIGERIS · Recréation de l’interface YouTube")
    },
    {
      id: "maintenance",
      icon: "fa-solid fa-screwdriver-wrench",
      title: t("Maintenance & Deployment", "Maintenance & Déploiement"),
      summary: t(
        "Bug fixes, updates, performance improvements and getting your site live online.",
        "Corrections de bugs, mises à jour, améliorations de performance et mise en ligne de votre site."
      ),
      overview: t(
        "Launching is only the beginning. I keep existing websites running smoothly — fixing problems, updating content and features — and I help publish new projects online with the right hosting and a clean workflow.",
        "Le lancement n’est que le début. Je maintiens vos sites existants en bon état — correction de problèmes, mise à jour du contenu et des fonctionnalités — et j’aide à publier de nouveaux projets en ligne avec le bon hébergement et une méthode propre."
      ),
      includes: [
        t("Bug fixing and troubleshooting on existing websites", "Correction de bugs et dépannage de sites existants"),
        t("Content, design and feature updates", "Mises à jour du contenu, du design et des fonctionnalités"),
        t("Performance improvements: lighter images and cleaner code", "Améliorations de performance : images allégées et code plus propre"),
        t("Publishing static sites on Netlify or GitHub Pages", "Publication de sites statiques sur Netlify ou GitHub Pages"),
        t("Hosting PHP / MySQL projects on shared hosting", "Hébergement de projets PHP / MySQL sur un hébergement mutualisé"),
        t("Version control with Git and GitHub, so changes are tracked", "Gestion de versions avec Git et GitHub pour suivre les modifications")
      ],
      steps: [
        { h: t("Diagnose", "Diagnostiquer"), d: t("I reproduce the problem or review what must be updated.", "Je reproduis le problème ou j’examine ce qui doit être mis à jour.") },
        { h: t("Fix", "Corriger"), d: t("I make the change carefully, keeping what already works.", "J’effectue la modification avec soin, en préservant ce qui fonctionne déjà.") },
        { h: t("Verify", "Vérifier"), d: t("I test on several screens before anything goes live.", "Je teste sur plusieurs écrans avant toute mise en ligne.") },
        { h: t("Publish", "Publier"), d: t("I deploy the update and confirm everything works online.", "Je déploie la mise à jour et je confirme que tout fonctionne en ligne.") }
      ],
      stackKind: "tools",
      stack: ["Netlify", "GitHub / GitHub Pages", "Git", "Shared PHP hosting", "Debugging"],
      goodFor: [
        t("A site that broke or stopped looking right", "Un site cassé ou dont l’affichage a changé"),
        t("Owners who want updates handled for them", "Propriétaires qui veulent déléguer les mises à jour"),
        t("Finished projects waiting to go online", "Projets terminés qui attendent d’être mis en ligne")
      ],
      related: t("B-TICKET and the To-Do App are live on the web", "B-TICKET et l’application To-Do sont en ligne")
    },
    {
      id: "creative",
      icon: "fa-solid fa-palette",
      title: t("Graphic Design & Video Editing", "Design Graphique & Montage Vidéo"),
      summary: t(
        "Logos, banners, social media visuals and engaging video edits for your brand.",
        "Logos, bannières, visuels pour les réseaux sociaux et montages vidéo attrayants pour votre marque."
      ),
      overview: t(
        "Your visuals are often the first thing people notice. I create clean, consistent graphics and short videos that match your identity and fit each platform, from a logo to a promotional clip.",
        "Vos visuels sont souvent la première chose que l’on remarque. Je crée des graphismes propres et cohérents ainsi que des vidéos courtes qui reflètent votre identité et s’adaptent à chaque plateforme, du logo au clip promotionnel."
      ),
      includes: [
        t("Logo design and simple brand identity", "Création de logos et identité visuelle simple"),
        t("Banners, posters and promotional graphics", "Bannières, affiches et visuels promotionnels"),
        t("Social media posts and covers sized for each platform", "Publications et couvertures pour réseaux sociaux aux bons formats"),
        t("Short video edits for social media and promotions", "Montages vidéo courts pour les réseaux sociaux et les promotions"),
        t("Titles, captions, music and basic motion", "Titres, sous-titres, musique et animations simples"),
        t("Files delivered in formats ready to publish", "Fichiers livrés dans des formats prêts à publier")
      ],
      steps: [
        { h: t("Brief", "Brief"), d: t("You share your idea, audience, colours and any existing material.", "Vous partagez votre idée, votre public, vos couleurs et vos éléments existants.") },
        { h: t("Draft", "Première version"), d: t("I send a first version for your feedback.", "J’envoie une première version pour recueillir vos retours.") },
        { h: t("Revise", "Retouches"), d: t("We refine details until you are satisfied.", "Nous peaufinons les détails jusqu’à votre satisfaction.") },
        { h: t("Deliver", "Livraison"), d: t("You receive final files optimised for web and social media.", "Vous recevez les fichiers finaux optimisés pour le web et les réseaux sociaux.") }
      ],
      stackKind: "deliverables",
      stack: [t("Logos", "Logos"), t("Banners", "Bannières"), t("Social media posts", "Publications sociales"), t("Promo videos", "Vidéos promo"), t("Short edits", "Montages courts")],
      goodFor: [
        t("New businesses building their image", "Nouvelles entreprises qui construisent leur image"),
        t("Creators and brands that post regularly", "Créateurs et marques qui publient régulièrement"),
        t("Events and promotions that need eye-catching visuals", "Événements et promotions qui ont besoin de visuels percutants")
      ]
    },
    {
      id: "support",
      icon: "fa-solid fa-headset",
      title: t("IT Support & Digital Services", "Support Informatique & Services Numériques"),
      summary: t(
        "Computer troubleshooting, software setup, everyday tech help and TikTok account guidance.",
        "Dépannage informatique, installation de logiciels, aide technique au quotidien et accompagnement TikTok."
      ),
      overview: t(
        "Technology should help you, not slow you down. I solve everyday computer problems, set up the software you need, and guide you through getting started on digital platforms such as TikTok.",
        "La technologie doit vous aider, pas vous ralentir. Je résous les problèmes informatiques du quotidien, j’installe les logiciels dont vous avez besoin et je vous accompagne pour démarrer sur les plateformes numériques comme TikTok."
      ),
      includes: [
        t("Computer troubleshooting and everyday technical assistance", "Dépannage informatique et assistance technique au quotidien"),
        t("Software installation, configuration and updates", "Installation, configuration et mise à jour de logiciels"),
        t("Help organising files, accounts and basic security habits", "Aide pour organiser fichiers et comptes, et adopter de bonnes habitudes de sécurité"),
        t("TikTok account setup and profile optimisation", "Création de compte TikTok et optimisation du profil"),
        t("Content planning: ideas, posting rhythm and formats", "Planification de contenu : idées, rythme de publication et formats"),
        t("Guidance on monetisation eligibility and requirements", "Conseils sur l’éligibilité et les conditions de monétisation")
      ],
      steps: [
        { h: t("Describe", "Décrire"), d: t("You explain the problem or goal, with screenshots if possible.", "Vous expliquez le problème ou l’objectif, avec des captures d’écran si possible.") },
        { h: t("Diagnose", "Diagnostiquer"), d: t("I identify the cause or the best approach.", "J’identifie la cause ou la meilleure approche.") },
        { h: t("Resolve", "Résoudre"), d: t("I fix it or set it up, explaining each step.", "Je règle le problème ou la configuration en expliquant chaque étape.") },
        { h: t("Follow up", "Suivre"), d: t("I check that everything works and answer remaining questions.", "Je vérifie que tout fonctionne et je réponds aux questions restantes.") }
      ],
      stackKind: "deliverables",
      stack: [t("Troubleshooting", "Dépannage"), t("Software setup", "Installation de logiciels"), t("Account setup", "Création de compte"), t("Content planning", "Planification de contenu")],
      goodFor: [
        t("Individuals and small teams without an IT person", "Particuliers et petites équipes sans informaticien"),
        t("Creators starting out on TikTok", "Créateurs qui débutent sur TikTok"),
        t("Anyone stuck on a technical problem", "Toute personne bloquée par un problème technique")
      ],
      note: t(
        "Monetisation on TikTok is decided by the platform and depends on its rules at the time. I explain the requirements and help you prepare, but I cannot guarantee approval or earnings.",
        "La monétisation sur TikTok est décidée par la plateforme et dépend de ses règles du moment. J’explique les conditions et je vous aide à vous préparer, mais je ne peux garantir ni l’approbation ni les revenus."
      )
    }
  ];

  /* ---------- Cards ---------- */
  const grid = document.getElementById("servicesGrid");
  const modal = document.getElementById("serviceModal");
  if (!grid || !modal) return;

  const cardRefs = [];
  let openIndex = -1;
  let previousFocus = null;

  function buildCards() {
    SERVICES.forEach((s, i) => {
      const card = el("article", "service-card reveal");
      const num = el("span", "service-num", String(i + 1).padStart(2, "0"));
      num.setAttribute("aria-hidden", "true");
      const icon = el("div", "service-icon");
      const ic = el("i", s.icon);
      ic.setAttribute("aria-hidden", "true");
      icon.appendChild(ic);
      const h3 = el("h3");
      const p = el("p");
      const tags = el("div", "service-tags");
      const more = el("button", "service-more");
      more.type = "button";
      more.setAttribute("aria-haspopup", "dialog");
      more.setAttribute("aria-controls", "serviceModal");
      const moreText = el("span");
      const arrow = el("i", "fa-solid fa-arrow-right");
      arrow.setAttribute("aria-hidden", "true");
      more.append(moreText, arrow);
      more.addEventListener("click", () => openModal(i, more));

      card.append(num, icon, h3, p, tags, more);
      grid.appendChild(card);
      cardRefs.push({ h3, p, tags, moreText, more });
    });
    renderCards();
  }

  function renderCards() {
    SERVICES.forEach((s, i) => {
      const r = cardRefs[i];
      r.h3.textContent = pick(s.title);
      r.p.textContent = pick(s.summary);
      r.moreText.textContent = ui("details");
      r.more.setAttribute("aria-label", ui("details") + ": " + pick(s.title));
      r.tags.textContent = "";
      s.stack.slice(0, 3).forEach((x) => r.tags.appendChild(el("span", "", pick(x))));
    });
  }

  /* ---------- Modal ---------- */
  function section(title, cls) {
    const box = el("section", "sv-block" + (cls ? " " + cls : ""));
    box.appendChild(el("h4", "sv-h", title));
    return box;
  }

  function renderModal() {
    const s = SERVICES[openIndex];
    modal.textContent = "";

    const backdrop = el("div", "sv-backdrop");
    backdrop.addEventListener("click", closeModal);

    const panel = el("div", "sv-panel");

    /* header */
    const head = el("div", "sv-header");
    const icon = el("div", "sv-icon");
    const ic = el("i", s.icon);
    ic.setAttribute("aria-hidden", "true");
    icon.appendChild(ic);
    const titles = el("div", "sv-titles");
    titles.appendChild(el("small", "", ui("service") + " " + String(openIndex + 1).padStart(2, "0") + " / " + String(SERVICES.length).padStart(2, "0")));
    const h2 = el("h2", "", pick(s.title));
    h2.id = "svTitle";
    h2.tabIndex = -1;
    titles.appendChild(h2);
    const close = el("button", "sv-close");
    close.type = "button";
    close.setAttribute("aria-label", ui("close"));
    close.appendChild(el("span", "", "✕"));
    close.addEventListener("click", closeModal);
    head.append(icon, titles, close);

    /* body */
    const body = el("div", "sv-body");
    body.id = "svBody";

    const overview = el("p", "sv-overview", pick(s.overview));
    body.appendChild(overview);

    const cols = el("div", "sv-cols");

    const inc = section(ui("includes"));
    const ul = el("ul", "sv-list");
    s.includes.forEach((x) => ul.appendChild(el("li", "", pick(x))));
    inc.appendChild(ul);

    const proc = section(ui("process"));
    const ol = el("ol", "sv-steps");
    s.steps.forEach((st) => {
      const li = el("li");
      li.appendChild(el("strong", "", pick(st.h)));
      li.appendChild(el("span", "", pick(st.d)));
      ol.appendChild(li);
    });
    proc.appendChild(ol);
    cols.append(inc, proc);
    body.appendChild(cols);

    const tools = section(ui(s.stackKind === "tools" ? "tools" : "deliverables"));
    const chips = el("div", "sv-chips");
    s.stack.forEach((x) => chips.appendChild(el("span", "", pick(x))));
    tools.appendChild(chips);
    body.appendChild(tools);

    const good = section(ui("goodFor"));
    const gl = el("ul", "sv-good");
    s.goodFor.forEach((x) => gl.appendChild(el("li", "", pick(x))));
    good.appendChild(gl);
    body.appendChild(good);

    if (s.related) {
      const rel = el("p", "sv-related");
      rel.appendChild(el("strong", "", ui("related") + ": "));
      const a = el("a", "", pick(s.related));
      a.href = "#projects";
      a.addEventListener("click", () => closeModal(true));
      rel.appendChild(a);
      body.appendChild(rel);
    }

    const note = el("div", "sv-note");
    note.appendChild(el("strong", "", ui("note")));
    note.appendChild(el("p", "", s.note ? pick(s.note) : ui("timeline")));
    body.appendChild(note);

    /* footer */
    const foot = el("div", "sv-footer");
    const nav = el("div", "sv-nav");
    const prev = el("button", "sv-navbtn");
    prev.type = "button";
    prev.appendChild(el("span", "", "← " + ui("prev")));
    prev.addEventListener("click", () => go(-1));
    const next = el("button", "sv-navbtn");
    next.type = "button";
    next.appendChild(el("span", "", ui("next") + " →"));
    next.addEventListener("click", () => go(1));
    nav.append(prev, next);

    const actions = el("div", "sv-actions");
    const talk = el("a", "btn primary", ui("cta") + " ↗");
    talk.href = "#contact";
    talk.addEventListener("click", () => closeModal(true));
    actions.appendChild(talk);
    const email = (typeof PORTFOLIO !== "undefined" && PORTFOLIO.email) || "";
    if (email) {
      const mail = el("a", "btn ghost", ui("email"));
      mail.href = "mailto:" + email + "?subject=" + encodeURIComponent(ui("mailSubject") + pick(s.title));
      actions.appendChild(mail);
    }
    foot.append(nav, actions);

    panel.append(head, body, foot);
    modal.append(backdrop, panel);
  }

  function go(step) {
    openIndex = (openIndex + step + SERVICES.length) % SERVICES.length;
    renderModal();
    const body = modal.querySelector("#svBody");
    if (body) body.scrollTop = 0;
    const h = modal.querySelector("#svTitle");
    if (h) h.focus();
  }

  function openModal(index, trigger) {
    previousFocus = trigger || document.activeElement;
    openIndex = index;
    renderModal();
    modal.hidden = false;
    document.body.classList.add("playground-open");
    requestAnimationFrame(() => {
      const h = modal.querySelector("#svTitle");
      if (h) h.focus();
    });
  }

  function closeModal(keepFocus) {
    if (modal.hidden) return;
    modal.hidden = true;
    modal.textContent = "";
    openIndex = -1;
    document.body.classList.remove("playground-open");
    if (keepFocus !== true && previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === "ArrowRight" && e.altKey) { e.preventDefault(); go(1); return; }
    if (e.key === "ArrowLeft" && e.altKey) { e.preventDefault(); go(-1); return; }
    if (e.key === "Tab") {
      const nodes = [...modal.querySelectorAll("button, a[href], [tabindex='-1']#svTitle")].filter((n) => n.offsetParent !== null);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === modal.querySelector("#svTitle"))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  new MutationObserver(() => {
    renderCards();
    if (!modal.hidden && openIndex >= 0) {
      const body = modal.querySelector("#svBody");
      const top = body ? body.scrollTop : 0;
      renderModal();
      const nb = modal.querySelector("#svBody");
      if (nb) nb.scrollTop = top;
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  buildCards();
})();
