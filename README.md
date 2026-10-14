# TAMBOBE VADEN JONG — Professional Portfolio

A mobile-first, offline-library-ready developer portfolio.

## OFFLINE LIBRARIES
This project intentionally uses **local/offline** Bootstrap, Font Awesome and jQuery. There are no CDN dependencies.

Copy your existing libraries into:
```text
vendor/
├── bootstrap/
│   ├── css/bootstrap.min.css
│   └── js/bootstrap.bundle.min.js
├── fontawesome/
│   ├── css/all.min.css
│   └── webfonts/ ... (if required by your version)
└── jquery/
    └── jquery.min.js
```

## YOUR PHOTO
Put your photo in `assets/profile.jpg`, then in `index.html` change `assets/profile-placeholder.svg` to `assets/profile.jpg`.

## PROJECT SCREENSHOTS
Put your real screenshots in `assets/projects/`. Each project can have 1, 2, 3 or more screenshots. Update the `images` array in `config.js`.

## PROJECT LINKS
In `config.js`, replace `liveUrl: "#"` with the deployed project URL and `githubUrl: "#"` with the GitHub repository. The **VIEW PROJECT** popup and **VIEW LIVE PROJECT** button will use those links automatically.

## CV / SOCIALS
Set the real CV filename and social URLs in `config.js`.

## ADDING A NEW PROJECT
Copy a project object in `config.js` and edit its title, description, technologies, images and links. No HTML changes are required.

## MOBILE RESPONSIVENESS
The layout is mobile-first and tuned for small phones, tablets, desktop, landscape phones, safe-area insets, touch targets and reduced-motion preferences. Project slides can be swiped on touch screens.

## DEPLOY
Because this is plain HTML/CSS/JS, it can be deployed to Vercel, Netlify or GitHub Pages without a build command.

## English / French switcher
The header includes 🇬🇧 EN and 🇫🇷 FR buttons. They work offline and remember the visitor's choice in the browser using localStorage. The interface labels/headings switch between English and French without reloading the page.
