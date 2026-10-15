const PORTFOLIO = {
  name: "TAMBOBE VADEN JONG",
  role: "SOFTWARE ENGINEER",
  tagline: "I build modern, responsive web applications that solve real-world problems.",
  phone: "+237 650147030",
  email: "tambobevaden@gmail.com",
  cv: "TAMBOBE_VADEN_JONG_CV-1.pdf",

  socials: {
    github: "https:/github.com/001815",
    linkedin: "https:/www.linkin.com/in/vaden-tambobe-168062431",
    whatsapp: "https://wa.me/237650147030",
    facebook: "httos:/www.facebook.com/profile.php?id=61584021176374",
    instagram: "https:/www.instagram.com/newtaker415?dlrf=N212dGQ4cjluNnph",
    telegram: "https:/t.me/"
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
    description: "Worked on frontend interfaces, PHP/MySQL applications, database systems, administration dashboards, debugging, testing and technical enhancements."
  },

  projects: [
    {
      title: "B-TICKET", subtitle: "Online Bus Ticket Reservation System", category: "FULL-STACK WEB APPLICATION",
      description: "A bus ticket reservation platform with authentication, agency management, trips, buses, bookings and seat selection.",
      tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
      images: ["bticket3.png", "bticket1.png", "bticket2.png"],
      liveUrl: "https://bticket05.infinityfreeapp.com/?i=1", githubUrl: "#", featured: true
    },
    {
      title: "STUDENT ENROLLMENT SYSTEM", subtitle: "Database Management & Enrollment Platform", category: "PHP / MYSQL",
      description: "Student enrollment management with departments, specialties, levels, student records, profile-picture upload and printable enrollment documents.",
      tech: ["PHP", "MySQL", "Bootstrap", "FPDF"],
      images: ["crud1.png", "crud2.png", "crud3.png"],
      liveUrl: "#", githubUrl: "#", featured: true
    },
    {
      title: "SIGERIS MANAGEMENT DASHBOARD", subtitle: "Admin Dashboard & Management Interfaces", category: "FRONTEND / ADMIN UI",
      description: "Responsive management interfaces with authentication, DataTables, search/filtering, forms and interactive dashboard components.",
      tech: ["HTML", "Bootstrap", "JavaScript", "jQuery"],
      images: ["sis1.png", "sis2.png", "sis3.png"],
      liveUrl: "#", githubUrl: "#", featured: true
    },
    {
      title: "YOUTUBE UI RECREATION", subtitle: "Watch & Home Page Recreation", category: "FRONTEND",
      description: "A responsive recreation of YouTube watch and home interfaces using Bootstrap 5 and FontAwesome.",
      tech: ["HTML", "Bootstrap 5", "FontAwesome"],
      images: ["you1.png", "you2.png"],
      liveUrl: "#", githubUrl: "#", featured: false
    },
    {
      title: "DEPARTMENT & SPECIALTY MANAGER", subtitle: "Relational CRUD System", category: "PHP / MYSQL",
      description: "A CRUD system connecting departments to specialties through a dynamic relational dropdown and live database integration.",
      tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
      images: ["dep1.png", "dep2.png"],
      liveUrl: "#", githubUrl: "#", featured: false
    },
     {
      title: "LINKUP — WHATSAPP-LIKE MESSAGING APP", subtitle: "Real-time messaging with verified profiles", category: "NODE.JS / PRISMA",
      description: "A WhatsApp-like messaging web application built with Node.js and Prisma. It brings together core messaging features such as private chats, group conversations, media sharing, voice and video communication, status updates, and more, with an additional verification badge to help identify verified users.",
      tech: ["Node.js", "Prisma ORM", "Real-time Messaging", "Verification Badges"],
      images: ["linkup1.png", "linkup2.png","linkup3.png"],
      liveUrl: "#", githubUrl: "#", featured: false
    },
    {
      title: "INTERACTIVE TO-DO APP", subtitle: "Task Management Interface", category: "JAVASCRIPT",
      description: "A clean task-management interface with dynamic creation, completion toggles and deletion.",
      tech: ["HTML", "CSS", "JavaScript"],
      images: ["Screenshot_20261014-141806.png", "Screenshot_20261014-141806.png","Screenshot_20261014-141815.png"],
      liveUrl: "https://fanciful-profiterole-7641ab.netlify.app", githubUrl: "#", featured: false
    }
  ]
};
