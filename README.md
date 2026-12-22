# ZYNOVATE TECHNOLOGIES — Complete Full-Stack Website & Admin CMS

**Brand:** ZYNOVATE TECHNOLOGIES  
**Tagline:** Learn • Build • Deploy  
**Vision:** Your Vision, Our Development.  
**Website:** https://zynovatetechnologies.com  
**Email:** zynovatetechnologys@gmail.com  
**Instagram:** https://www.instagram.com/zynovatetechnologies?hvrq=MnF4OGd3ZmdqdHg3  
**YouTube:** https://www.youtube.com/@zynovatetechnologies  
**Contacts:** +91 9344603824 | +91 9360742844

---

## What Was Updated
1. **Form & MySQL Database Connectivity Fixed:**
   - Fixed CORS origin handling and Vite `/api` dev proxy compatibility.
   - Added live database health check at `GET /api/health` and clear MySQL error diagnostics.
   - Added strict phone/email validation and 10-minute duplicate submission protection (`409 Conflict`) on both Course and Service enquiry forms.
   - Added database reference confirmation codes (`ZYN-CRS-<id>`, `ZYN-SRV-<id>`) and frontend in-flight submit locking.
   - Added `npm run setup` (`db:init` + `seed`) so MySQL tables and initial data initialize cleanly. Both steps are additive and idempotent: they never drop, truncate or overwrite existing data.
2. **Footer Social Media & Contact Links:**
   - Added clickable Instagram, YouTube (opening in a new tab), and `mailto:zynovatetechnologys@gmail.com` links with matching icons in the responsive footer.
3. **Upgraded AI-Powered Promotional Video Showcase:**
   - Added `promotional_videos` MySQL table, `/api/public/videos`, and `/api/admin/videos` CRUD + file upload endpoints.
   - Upgraded `TrainingVideoSection.jsx` into a futuristic, responsive promotional video gallery supporting YouTube embeds and uploaded MP4/WebM/MOV files, with auto-thumbnails, category filters, and play controls.
   - Added `/admin/videos` (**Promo Videos**) in the Admin Dashboard so new AI promotional videos can be added anytime without editing code.

4. **Light Theme Redesign & SEO (homepage now follows the approved design):**
   - New light theme (white surfaces with navy, blue and green accents), simplified header (Home · Courses · Services · About · Contact + Get Started), new hero, "Our Offerings" cards and capabilities strip. Services show the first 6 cards with a "Show all" button.
   - Complete SEO setup: meta/Open Graph/Twitter tags, branded 1200×630 share image, web manifest and icons, JSON-LD structured data (organization, courses, services, FAQ), `sitemap.xml`, a no-JavaScript fallback and `noindex` on admin/login/404 pages.
   - Faster pages: admin code is lazy-loaded, GSAP was removed, logos are optimized. Accessibility: keyboard-accessible modals (Escape, focus trap), labelled form fields, AA colour contrast.

---

## Design System & SEO (frontend)

**Colours.** The whole palette lives in `frontend/tailwind.config.js` under `zyn-*` (ink, body, muted · blue, deep, sky · green, leaf, teal · mist, cloud, mint, line). Use only these tokens. Shared component styles are in `frontend/src/index.css`: `.zyn-card`, `.zyn-btn-primary` (blue), `.zyn-btn-green`, `.zyn-btn-outline`, `.zyn-band`. Green is for learning actions, blue for service/quote actions. Use `text-zyn-green` / `text-zyn-blue` for text (verified AA contrast); the bright `zyn-leaf` is decoration only.

**Hero copy.** `hero_heading` / `hero_subtitle` are editable under *Admin → Website & Media*. The old seeded wording is ignored automatically (`src/utils/brand.js`), so no database update is needed.

**SEO files.**
| What | Where |
|---|---|
| Title, description, Open Graph, Twitter, icons | `frontend/index.html` |
| JSON-LD, `<noscript>` fallback, `sitemap.xml` (generated on every build) | `frontend/vite-plugin-seo.js` + `frontend/src/seo/structuredData.js` |
| JSON-LD refreshed from live admin data in the browser | `frontend/src/hooks/useStructuredData.js` |
| `noindex` for admin, login and 404 pages | `frontend/src/hooks/usePageMeta.js` (+ Nginx `X-Robots-Tag` for `/admin`) |
| Share image / icons / manifest | `frontend/public/assets/og-image.png`, `icon-*.png`, `frontend/public/site.webmanifest` |

The build-time JSON-LD and `<noscript>` text come from the defaults in `src/config/siteConfig.js`, so rebuild (`npm run build`) after changing those defaults. After deploying, submit `https://zynovatetechnologies.com/sitemap.xml` in Google Search Console and add the business address/map listing if you want local search visibility.

---

## Local Setup & Run Commands

Requires Node.js 18.18+ (production runs Node 20) and MySQL 8.

### 1. Backend & MySQL 8+ Database Setup
```bash
cd backend
cp .env.example .env
# Edit backend/.env: DB_USER / DB_PASSWORD / JWT_SECRET, plus ADMIN_EMAIL and ADMIN_PASSWORD
# (there is no default admin password; the seed refuses to run without one)
npm install
npm run setup      # = db:init (create tables if missing) + seed (additive, safe to re-run)
npm run dev
```
The API listens on `127.0.0.1:5000` by default (`HOST` / `PORT` in `.env`). Verify the API and database connection at `http://127.0.0.1:5000/api/health`.

Useful scripts: `npm run check` (syntax check of every backend file) and `npm test` (unit/integration tests on Node's built-in test runner; no database needed).
`npm run test:api` inserts fake enquiries into the connected database and refuses to run when `NODE_ENV=production`.

### 2. Frontend Setup (React 18 + Vite + Tailwind CSS)
```bash
cd frontend
npm install
npm run dev
```
No frontend `.env` is needed: the Vite dev server proxies `/api` and `/uploads` to the backend, and production builds call the same origin. Open `http://localhost:5173` for the website and `http://localhost:5173/admin/login` for the Admin Dashboard.

---

## Production Deployment

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for the complete runbook (Ubuntu 22.04, Nginx, PM2, MySQL 8, rollback and server migration).
Deployment files: [`ecosystem.config.js`](ecosystem.config.js) (PM2) and [`deploy/nginx/zynovatetechnologies.com.conf`](deploy/nginx/zynovatetechnologies.com.conf) (Nginx sample).

---

## Adding New AI Promotional Videos
1. Log in to `/admin/login` and open **Promo Videos** (`/admin/videos`).
2. Choose **YouTube Embed** (paste any `youtube.com/watch?v=...`, `youtu.be/...`, or `youtube.com/shorts/...` URL) or **Upload Video File** (MP4/WebM/MOV up to 100 MB).
3. Add a title, description, category, optional custom thumbnail, and click **Add Promotional Video**.
