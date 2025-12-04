# Portfolio — Rama Gaikwad

This is a small static portfolio demo for Rama Gaikwad. It uses Tailwind via CDN and a simple client-side admin panel that saves profile data to your browser's `localStorage`.

The site now uses a dark (black) theme with expanded About, Skills, Projects and Contact sections. The design includes subtle animations and gradients for a more polished look.

Files:

- `index.html` — Public portfolio page. Renders data from `localStorage` key `portfolioData`.
- `admin.html` — Local admin panel to update name, summary, skills and profile image.
- `css/styles.css` — small custom styles and animations.
- `js/app.js` — reads `portfolioData` and renders the site.
- `js/admin.js` — admin UI that writes `portfolioData`.

How to try locally:

1. Open `index.html` in a browser to view the portfolio.
2. Open `admin.html` to edit profile (image upload is stored as a data URL in `localStorage`).
3. Save in the admin panel, then refresh `index.html` to see changes. Data is stored only in your browser.

Notes:
- This is a static, client-side demo intentionally built for quick editing without a server.
- If you want a server-backed admin later, I can scaffold a tiny Node/Express endpoint to accept uploads and persist data.
