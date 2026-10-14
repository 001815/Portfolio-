# VADEN JONG Portfolio — Deployment Checklist

## Before publishing
1. Replace the placeholder social profile URLs in `config.js` with your real GitHub, LinkedIn, Facebook, Instagram, or Telegram profile URLs. Unconfigured profiles are intentionally hidden.
2. Confirm your email, phone number, WhatsApp link, CV, project descriptions, and image permissions are correct.
3. In `config.js`, replace every `liveUrl: "#"` and `githubUrl: "#"` with a real project/demo/repository URL when available. Keep `#` if the project is not public yet.
4. Test English and French, all menu links, project galleries/modal, contact links, CV download, and mobile layout.
5. Keep a backup of the current working folder.

## Deploy to Apache/XAMPP or Apache shared hosting
- Upload the contents of this folder (not the outer ZIP folder) to the site's document root, commonly `public_html/` on shared hosting.
- Keep `assets/`, `vendor/`, `jquery-3.7.1.min.js`, `config.js`, `script.js`, and `style.css` in their existing relative locations.
- Ensure HTTPS is enabled by the host before sharing the public site. Do not add a fake canonical URL: set canonical and sitemap URLs only after your real domain is known.
- `.htaccess` supplies basic Apache headers and disables directory listings. Some hosts disallow overrides; if the site returns HTTP 500 after upload, temporarily rename `.htaccess` to `.htaccess-disabled` and ask the host about supported directives.
- This is a static front-end site. The contact links open email/phone/WhatsApp; there is no server-side contact form or database. Do not put API keys, passwords, or private credentials in `config.js`.

## SEO and sharing
- Open Graph/Twitter metadata and Person structured data are included. Social preview crawlers may require an absolute image URL and a real domain after deployment.
- After the final domain is known, create `sitemap.xml`, add its URL to `robots.txt`, and add a canonical URL to `index.html`.
- Search engines may take time to index a new site; use the search engine's webmaster tools after publishing.

## Security notes
- HTTPS and server configuration are provided by the hosting environment; `.htaccess` works only on Apache with permitted overrides/modules.
- No Content Security Policy is set because the current project uses inline styles/markup in places; a strict CSP should be introduced only after those are refactored and tested.
- Review third-party libraries periodically and keep local copies updated.

## Final smoke test
- Load the homepage over HTTPS with no console errors or failed asset requests.
- Test at desktop and phone widths, with keyboard navigation and reduced-motion enabled.
- Verify every external link and remove any placeholder links.
