const PORTFOLIO = {
  name: "TAMBOBE VADEN JONG",
  role: "SOFTWARE ENGINEER",
  tagline: "I build modern, responsive web applications that solve real-world problems.",
  phone: "+237 650147030",
  email: "tambobevaden@gmail.com",
  cv: "TAMBOBE_VADEN_JONG_CV-1.pdf",

  fr: {
    tagline: "Je crée des applications web modernes et responsives qui résolvent des problèmes concrets.",
    about: "Étudiant en génie logiciel et développeur, je me concentre sur des applications web pratiques, des systèmes pilotés par des bases de données et des interfaces responsives et soignées. Mon stage chez SIGERIS SARL m’a permis d’acquérir une expérience concrète en développement frontend, en systèmes PHP/MySQL, en conception de bases de données, en débogage, en tests et en génération de PDF."
  },

  socials: {
    github: "https://github.com/001815",
    linkedin: "https://www.linkedin.com/in/vaden-tambobe-168062431",
    whatsapp: "https://wa.me/237650147030",
    facebook: "https://www.facebook.com/profile.php?id=61584021176374",
    instagram: "https://www.instagram.com/newtaker415"
  },

  about: "Software Engineering student and developer focused on practical web applications, database-driven systems and clean responsive interfaces. My internship experience at SIGERIS SARL gave me hands-on experience in frontend development, PHP/MySQL systems, database design, debugging, testing and PDF generation.",

  skills: [
    ["HTML5", 92, "fa-brands fa-html5"], ["CSS3", 88, "fa-brands fa-css3-alt"],
    ["JavaScript", 84, "fa-brands fa-js"], ["Bootstrap", 90, "fa-brands fa-bootstrap"],
    ["PHP", 86, "fa-brands fa-php"], ["MySQL", 84, "fa-solid fa-database"],
    ["jQuery", 80, "fa-solid fa-code"], ["Git / GitHub", 78, "fa-brands fa-github"]
  ],

  experience: {
    company: "SIGERIS SARL", role: "Software Engineering Intern",
    period: "06 July – 31 August 2026",
    description: "Worked on frontend interfaces, PHP/MySQL applications, database systems, administration dashboards, debugging, testing and technical enhancements.",
    fr: {
      role: "Stagiaire en génie logiciel",
      period: "06 juillet – 31 août 2026",
      description: "J’ai travaillé sur des interfaces frontend, des applications PHP/MySQL, des systèmes de bases de données, des tableaux de bord d’administration, le débogage, les tests et des améliorations techniques."
    }
  },

  projects: [
    {
      title: "B-TICKET", type: "fullstack", subtitle: "Online Bus Ticket Reservation System", category: "FULL-STACK WEB APPLICATION",
      description: "A bus ticket reservation platform with authentication, agency management, trips, buses, bookings and seat selection.",
      fr: {
        category: "APPLICATION WEB FULL-STACK",
        subtitle: "Système de réservation de billets de bus en ligne",
        description: "Une plateforme de réservation de billets de bus avec authentification, gestion des agences, trajets, bus, réservations et sélection des places."
      },
      tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
      images: ["bticket3.png", "bticket1.png", "bticket2.png"],
      liveUrl: "https://bticket05.infinityfreeapp.com/?i=1", githubUrl: "#", featured: true
    },
    {
      title: "Student Enrollment System", type: "fullstack", subtitle: "Database Management & Enrollment Platform", category: "PHP / MYSQL",
      description: "Student enrollment management with departments, specialties, levels, student records, profile-picture upload and printable enrollment documents.",
      fr: {
        title: "Système d’inscription des étudiants",
        category: "PHP / MYSQL",
        subtitle: "Gestion de base de données et plateforme d’inscription",
        description: "Gestion des inscriptions étudiantes avec départements, spécialités, niveaux, dossiers d’étudiants, téléversement de photo de profil et documents d’inscription imprimables."
      },
      tech: ["PHP", "MySQL", "Bootstrap", "FPDF"],
      images: ["crud1.png", "crud2.png", "crud3.png"],
      liveUrl: "#", githubUrl: "#", featured: true
    },
    {
      title: "SIGERIS Management Dashboard", type: "frontend", subtitle: "Admin Dashboard & Management Interfaces", category: "FRONTEND / ADMIN UI",
      description: "Responsive management interfaces with authentication, DataTables, search/filtering, forms and interactive dashboard components.",
      fr: {
        title: "Tableau de bord de gestion SIGERIS",
        category: "FRONTEND / INTERFACE ADMIN",
        subtitle: "Tableau de bord d’administration et interfaces de gestion",
        description: "Interfaces de gestion responsives avec authentification, DataTables, recherche et filtrage, formulaires et composants de tableau de bord interactifs."
      },
      tech: ["HTML", "Bootstrap", "JavaScript", "jQuery"],
      images: ["sis1.png", "sis2.png", "sis3.png"],
      liveUrl: "#", githubUrl: "#", featured: true
    },
    {
      title: "YouTube UI Recreation", type: "frontend", subtitle: "Watch & Home Page Recreation", category: "FRONTEND",
      description: "A responsive recreation of YouTube watch and home interfaces using Bootstrap 5 and FontAwesome.",
      fr: {
        title: "Recréation de l’interface YouTube",
        category: "FRONTEND",
        subtitle: "Recréation des pages d’accueil et de lecture",
        description: "Une recréation responsive des interfaces d’accueil et de lecture de YouTube avec Bootstrap 5 et FontAwesome."
      },
      tech: ["HTML", "Bootstrap 5", "FontAwesome"],
      images: ["you1.png", "you2.png"],
      liveUrl: "#", githubUrl: "#", featured: false
    },
    {
      title: "Department & Specialty Manager", type: "fullstack", subtitle: "Relational CRUD System", category: "PHP / MYSQL",
      description: "A CRUD system connecting departments to specialties through a dynamic relational dropdown and live database integration.",
      fr: {
        title: "Gestionnaire de départements et spécialités",
        category: "PHP / MYSQL",
        subtitle: "Système CRUD relationnel",
        description: "Un système CRUD reliant les départements aux spécialités grâce à une liste déroulante relationnelle dynamique et à une intégration en direct avec la base de données."
      },
      tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
      images: ["dep1.png", "dep2.png"],
      liveUrl: "#", githubUrl: "#", featured: false
    },
     {
      title: "LinkUp — WhatsApp-like Messaging App", type: "fullstack", subtitle: "Real-time messaging with verified profiles", category: "NODE.JS / PRISMA",
      description: "A WhatsApp-like messaging web application built with Node.js and Prisma. It brings together core messaging features such as private chats, group conversations, media sharing, voice and video communication, status updates, and more, with an additional verification badge to help identify verified users.",
      fr: {
        title: "LinkUp — Application de messagerie type WhatsApp",
        category: "NODE.JS / PRISMA",
        subtitle: "Messagerie en temps réel avec profils vérifiés",
        description: "Une application web de messagerie de type WhatsApp, construite avec Node.js et Prisma. Elle réunit les fonctions essentielles de messagerie : discussions privées, conversations de groupe, partage de médias, communication vocale et vidéo, statuts et plus encore, avec un badge de vérification pour identifier les utilisateurs vérifiés."
      },
      tech: ["Node.js", "Prisma ORM", "Real-time Messaging", "Verification Badges"],
      images: ["linkup1.png", "linkup2.png","linkup3.png"],
      liveUrl: "#", githubUrl: "#", featured: false
    },
    {
      title: "Interactive To-Do App", type: "frontend", subtitle: "Task Management Interface", category: "JAVASCRIPT",
      description: "A clean task-management interface with dynamic creation, completion toggles and deletion.",
      fr: {
        title: "Application To-Do interactive",
        category: "JAVASCRIPT",
        subtitle: "Interface de gestion de tâches",
        description: "Une interface de gestion de tâches épurée avec création dynamique, bascule de l’état terminé et suppression."
      },
      tech: ["HTML", "CSS", "JavaScript"],
      images: ["Screenshot_20261014-141800.png", "Screenshot_20261014-141806.png", "Screenshot_20261014-141815.png"],
      liveUrl: "https://fanciful-profiterole-7641ab.netlify.app", githubUrl: "#", featured: false
    }
  ]
};
