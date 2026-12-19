# Production Readiness Report — Zynovate Technologies

Branch: `feature/production-deployment` · Target: `https://zynovatetechnologies.com` (+ `www`) · Ubuntu 22.04, Node 20.20.2, MySQL 8.0, Nginx, PM2.
Nothing in this work connected to, or modified, the real production server or its database.

## 1. Issues identified

| # | Area | Issue |
|---|---|---|
| 1 | Domain | Old domain `zynovate.in` in seed settings (`website_url`), frontend defaults, footer/contact links, WhatsApp messages, `<meta keywords>`, README, `.env.example` (`admin@zynovate.in`), admin login placeholder. |
| 2 | Frontend | Production fallback API/asset base was hard-coded `http://localhost:5000` — a build without env vars would call the visitor's own machine. No canonical/OG/robots/sitemap. |
| 3 | Backend | Bound to all interfaces on `PORT` only; no `trust proxy` (every visitor would share one IP behind Nginx → rate limiter and stored `ip_address` wrong); wildcard-capable CORS that threw 500s; helmet CORP `cross-origin` and HSTS from the app; no graceful shutdown; `uncaughtException` swallowed and process kept running. |
| 4 | Secrets | Insecure defaults accepted silently: `DB_USER=root`, empty DB password, any `JWT_SECRET`, seed admin `admin@zynovate.in` / `ChangeMe@Zynovate2026!` hard-coded fallback. |
| 5 | Errors | Raw `err.message` returned for 5xx (SQL/driver text), DB error responses mentioning ports/`npm run setup`, `/api/health` echoed MySQL error codes, unknown `/api` paths returned Express' HTML 404. |
| 6 | Uploads | Multer 1.x (deprecated; known vulnerabilities). Client-supplied MIME trusted; stored extension taken from the client filename (`x.php` with `image/png` was accepted); SVG with `<script>` accepted; thumbnail limit was 100 MB; rejected-request files left on disk; fileFilter errors surfaced as HTTP 500. |
| 7 | Database | `seed` overwrote admin-edited content on every run (`ON DUPLICATE KEY UPDATE title/description/syllabus/label/setting_value`), re-hashed and renamed the admin, and `website_url` was reset. `db:init` ran `CREATE DATABASE` + `USE` and string-replaced the DB name; server start ran DDL. `test:api` writes fake rows to whichever DB is configured. |
| 8 | CSV export | Public enquiry data exported without spreadsheet-formula neutralisation (CSV injection). |
| 9 | Auth | JWT algorithm not pinned; login crashed (500) on non-string input; user-enumeration timing difference. |
| 10 | Repo | Uploaded media not git-ignored (could be committed/conflict on pull). |
| 11 | Dependencies | `multer` 1.x; Vite ≤ 6.4.5 / esbuild (critical + moderate, dev server); `react-router` 6.x advisories (see §7). |
| 12 | Business claims | Seed/fallback content that must be verified before publication (see §7). |

## 2. Files modified / added

**Backend:** `src/server.js` (rewritten) · `src/config/env.js` **new** · `src/config/db.js` · `src/middleware/upload.js` (rewritten) · `src/middleware/rateLimit.js` · `src/middleware/auth.js` · `src/controllers/authController.js` · `src/controllers/settingsController.js` · `src/utils/initDb.js` (rewritten) · `src/utils/seed.js` (runner rewritten; data arrays untouched except `website_url`) · `src/utils/csvExport.js` · `src/utils/testForms.js` · `package.json` / `package-lock.json` · `.env.example` · `scripts/check-syntax.js` **new** · `test/{env,upload,server}.test.js` **new**
**Frontend:** `src/services/api.js` · `src/utils/siteUrl.js` **new** · `src/utils/whatsapp.js` · `src/config/siteConfig.js` · `src/components/common/{Footer,FloatingWhatsApp}.jsx` · `src/components/sections/{ContactSection,ProjectsSection,TrainingVideoSection}.jsx` · `src/pages/AdminLoginPage.jsx` · `index.html` · `public/robots.txt` **new** · `public/sitemap.xml` **new** · `vite.config.js` · `.env.example` · `package.json` / `package-lock.json`
**Deployment:** `ecosystem.config.js` **new** · `deploy/nginx/zynovatetechnologies.com.conf` **new** · `DEPLOYMENT.md` **new** · `docs/PRODUCTION_READINESS_REPORT.md` **new** · `README.md` · `.gitignore` · `database/schema.sql` (comments only)

## 3. Security fixes implemented

* **Startup validation (`config/env.js`)** — in production the server, `db:init` and `seed` refuse to run with a missing/placeholder/short (<32) `JWT_SECRET`, empty/placeholder `DB_PASSWORD`, `DB_USER=root`, `*` in `CORS_ORIGIN`, `TRUST_PROXY=true`, malformed origins/`DB_NAME`/ports. Development only warns.
* **Admin seed** — no default e-mail/password; first admin is created only when `admin_users` is empty; production password policy (12–72 chars, ≥3 character classes, not a known default, not containing the e-mail name); bcrypt cost 12; existing admins are never modified; warns if any admin still uses the old default password.
* **Network** — binds `HOST=127.0.0.1` (configurable), `trust proxy = loopback` only, Nginx overwrites `X-Forwarded-For` with the TCP peer; verified a client-sent `X-Forwarded-For: 6.6.6.6` is ignored and rate limiting keys on the real client IP. Added a broad `/api` rate limiter (300/min/IP) next to the existing login (15/15 min) and enquiry (10/10 min) limiters; `/api/health` exempt.
* **CORS** — production: the two production domains + `CORS_ORIGIN`; development: localhost/127.0.0.1 on 5173/4173 + `CORS_ORIGIN`. Disallowed origins simply get no CORS headers (no more 500s). `*` only works in development.
* **Helmet** — strict API CSP (`default-src 'none'`), CORP `same-site` in production, HSTS owned by Nginx (no accidental `includeSubDomains` on a shared host).
* **Errors** — generic messages for 5xx and DB failures in production; MySQL duplicate/too-long errors mapped to 409/400; malformed JSON / oversize bodies → 400/413; stack traces only in server logs; JSON 404 for unknown `/api` routes.
* **`/api/health`** — `{status, database, service, timestamp}` only, 3 s DB timeout, `no-store`; 503 on DB failure without error codes (details only in PM2 logs).
* **Graceful shutdown** — SIGTERM/SIGINT: stop accepting, drain in-flight requests, close MySQL pool, 10 s force-exit guard; `uncaughtException` → graceful exit(1) (PM2 restarts); `EADDRINUSE` reported clearly; Node keep-alive timeouts raised above Nginx's to avoid sporadic 502s.
* **Uploads (Multer 2.5.0)** — MIME **and** extension allow-lists that must agree; stored extension derived from the validated MIME type; random, sanitised filenames (path traversal verified); magic-byte verification (PNG/JPEG/WEBP/MP4/MOV/WebM) and script scan for SVG (script, `on*=`, `javascript:`, `foreignObject`, entities…); 5 MB images / 100 MB videos (thumbnail field now 5 MB); field/part/file-count limits; rejected or 4xx-ended requests leave no orphan files; upload errors are proper 400/413. `/uploads` served with `nosniff`, sandboxing CSP, no dotfiles/listing.
* **Auth** — HS256 pinned for sign/verify; non-string credentials → 400; constant-time-ish unknown-user path; new-password max 72 chars.
* **CSV export** — formula-injection neutralisation (phone numbers kept readable).
* **Database safety** — `db:init` allow-lists `CREATE TABLE IF NOT EXISTS` only, validates `DB_NAME` (no string replace), never creates/switches databases in production; runtime no longer runs DDL in production; pool limited to 5 connections with a bounded queue; `test:api` refuses to run in production.
* **Frontend** — loopback API URLs ignored in production builds; same-origin `/api` and `/uploads`; admin-editable links (`website_url`, social links, project demo URL) only rendered if `http(s)`; source maps off; no secrets in bundle (scanned).
* **Nginx** — CSP/HSTS/nosniff/frame/referrer/permissions headers, noindex for `/admin`, dotfile/VCS/secret/backup/script/source-directory denial, body limits aligned with backend, unbuffered streaming for video uploads, uploaded SVG sandboxing.
* **Dependencies** — `multer` 1.4.5-lts.2 → **2.5.0**; `vite` 5.4 → **6.4.6** (clears the critical advisory + esbuild); `react-router-dom` → 6.30.6; `nodemon` stays a devDependency.

## 4. Test results

| Check | Result |
|---|---|
| Backend syntax (`npm run check`, 28 files) | pass |
| Backend tests (`npm test`; env validation, upload verification, CSV, real server boot/health/shutdown/IP-spoof) | **19/19 pass** on Node 18.20.4, 20.20.2 and 22.23.3 |
| `npm audit --omit=dev` (backend) | 0 vulnerabilities |
| `npm audit` (backend, full) | 2 moderate — `nodemon → minimatch`, dev-only, not installed with `--omit=dev` |
| `npm audit` (frontend) | critical/esbuild **fixed**; 2 remain: `react-router`/`-dom` 6.x (accepted, §7) |
| Clean `npm ci` from both lockfiles (scratch copies) | pass; `npm ci --omit=dev` = 105 packages, no nodemon |
| Frontend `vite build` (Node 20.20.2) | pass, 4–5 s; peak RSS ≈ 350 MB with `--max-old-space-size=384` |
| Built bundle scan | no `localhost` API URL (only axios' internal constant), no old domain, no secrets |
| **MySQL 8.0.46 (throw-away instance, separate port)**: `db:init` ×2 | 10 tables created, then `0 newly created`; a second database on the same server untouched |
| `seed` abort paths | no admin env → abort before writing anything; legacy default password, weak password → rejected |
| `seed` ×3 incl. after editing settings/course/achievement/service rows | first run: 52 rows; later runs: 0 inserted; content hashes identical; admin untouched; custom `website_url` kept, legacy `www.zynovate.in` migrated |
| Server, production mode, real DB | health 200; login ok/401; client IP stored correctly behind proxy header; spoofed XFF ignored |
| Upload attacks (PHP-in-PNG, `.php` + image MIME, SVG script, 6 MB image, wrong field, `../../` filename, AVI, MP4-as-thumbnail) | all rejected or neutralised; no stray files; nothing written outside `uploads/` |
| **Nginx 1.24 + TLS (local copy of the sample config)**: SPA routes, `.env`/`.git`/`backend/`/`database/`/`package.json` → 404, `/uploads` Range 206, dir listing 403, dotfiles 404, www → apex 301, HTTP → HTTPS 301, header set, gzip, caching, `/api` prefix preserved, body limits (413 at 2/8/105 MiB), unauthenticated 30 MB upload rejected without Nginx buffering | pass |
| **Headless Chrome 151 through Nginx/TLS** | home + 7 sections render, all API calls same-origin, no broken images, admin-uploaded images/videos load from `/uploads`, YouTube embed works under the enforced CSP, course enquiry posts (201/409 duplicate guard), login + hard reload of 7 admin routes via SPA fallback, unknown route → `/`, no CSP violations or console errors |
| **PM2** (isolated `PM2_HOME`) | `zynovate_backend` online, fork, 1 instance, ≈ 77 MB RSS; `pm2 reload`/`stop` → graceful shutdown logged |
| Local development (backend dev mode + Vite proxy, CORS preflight from `localhost:5173`) | unchanged and working |

Not tested (cannot be, off the server): real certificate/certbot include files, Ubuntu 22.04's Nginx 1.18 itself (all directives used exist in 1.18), the production MySQL account's exact privileges, real mail/phone/social links.

## 5. Environment variables required (`backend/.env`, `chmod 600`, never committed)

`NODE_ENV=production` · `HOST=127.0.0.1` · `PORT=5000` · `CORS_ORIGIN=https://zynovatetechnologies.com,https://www.zynovatetechnologies.com` · `DB_HOST=127.0.0.1` · `DB_PORT=3306` · `DB_USER=zynovate_user` · `DB_PASSWORD=<secret>` · `DB_NAME=zynovate_db` · `JWT_SECRET=<64+ random chars>` · `JWT_EXPIRES_IN=12h` · `ADMIN_NAME` · `ADMIN_EMAIL` · `ADMIN_PASSWORD` (the last three only for the first seed; remove `ADMIN_PASSWORD` afterwards).
Optional: `TRUST_PROXY` (default `loopback`), `DB_CONNECTION_LIMIT` (default 5), `DB_AUTO_CREATE_TABLES` (default off in production). The frontend needs **no** env vars.

## 6. Exact production deployment commands

Full runbook with checks, rollback and migration: [`DEPLOYMENT.md`](../DEPLOYMENT.md).

```bash
# backups
mkdir -p ~/backups && chmod 700 ~/backups && STAMP=$(date +%F-%H%M)
mysqldump -h 127.0.0.1 -u zynovate_user -p --single-transaction --no-tablespaces --default-character-set=utf8mb4 zynovate_db > ~/backups/zynovate_db-$STAMP.sql
sudo cp -a /etc/nginx/sites-available/zynovatetechnologies.com ~/backups/nginx-zynovate-$STAMP.conf   # adjust file name

# code
cd /var/www/html/zynovate/Zynovate-website
git fetch origin && git checkout feature/production-deployment && git pull --ff-only   # later: main

# backend
cd backend && cp .env.example .env && chmod 600 .env && nano .env        # fill in values from §5
npm ci --omit=dev --no-audit --no-fund
npm run db:init            # idempotent; expect "10 tables … 0 newly created"
npm run seed               # additive; then delete ADMIN_PASSWORD from .env

# frontend
cd ../frontend && npm ci --no-audit --no-fund
NODE_OPTIONS=--max-old-space-size=384 nice -n 10 npm run build

# API
cd .. && pm2 start ecosystem.config.js && pm2 save

# nginx (merge deploy/nginx/zynovatetechnologies.com.conf into the existing certbot vhost, keep ssl_* lines)
sudo nginx -t && sudo systemctl reload nginx

# verify
curl -fsS https://zynovatetechnologies.com/api/health
```

## 7. Remaining issues / manual verification

1. **Business claims — verify before announcing** (nothing was deleted or rewritten): sample projects (esp. "Enterprise Business & Booking Web Platform", value ₹50,000), achievement "Project Delivery Value ₹50,000+", banner "Successfully Delivered a Project Worth ₹50,000+", About bullet "Proven commercial web development delivery (₹50,000+ project)" (`AboutSection.jsx`), "8+ tracks / 18+ services", placeholder course fees/durations, and the contact details (two phone numbers; e-mail `zynovatetechnologys@gmail.com` — spelled "technologys"; no mailbox on the new domain was assumed). `social_linkedin` is still a placeholder (hidden in the UI). `frontend/src/config/siteConfig.js` carries the same content as fallback when the API is empty.
2. **Accepted advisory:** `react-router`/`react-router-dom` 6.30.6 (latest v6) is still flagged; the only fix is React Router 7 (major, needs Node ≥ 20 tooling). The advisories concern SSR hydration, `redirect()` data routers, user-controlled navigation targets and a client-side ReDoS on crafted URLs; this client-only app navigates only to hard-coded paths. Upgrade deliberately (and test) when convenient.
3. **Accepted:** `nodemon → minimatch` (dev-only).
4. **No change-password screen in the admin UI** — use the documented API call (DEPLOYMENT.md §7) after first login. If an earlier `npm run setup` already created an admin with the old default password on production, change it immediately (the seed warns about it).
5. **Seed re-creation:** a seeded course/service/achievement you delete in the admin panel returns on the next `npm run seed`. Don't re-seed unless needed.
6. **Nginx sample assumptions:** certificate paths `/etc/letsencrypt/live/zynovatetechnologies.com/…`, vhost file name, `www` → apex redirect, ACME webroot `/var/www/html`. Merge with the existing certbot vhost; keep its `ssl_*` lines. The enforced CSP allows Google Fonts, YouTube embeds and any `https:` images; if something unexpected is blocked, rename the header to `Content-Security-Policy-Report-Only` while investigating.
7. **MySQL account:** runtime needs SELECT/INSERT/UPDATE/DELETE on `zynovate_db`; `db:init` additionally needs CREATE only if a table is missing. First connection of a `caching_sha2_password` user from Node may need one prior `mysql` CLI login (see Troubleshooting).
8. `pm2 save` stores the whole PM2 process list — check `pm2 list` first. Rate-limit counters are in memory (reset on restart); fine for the single instance.
9. Admin JWT is kept in `localStorage` (existing design); the CSP and input hardening reduce, but do not remove, the XSS-theft risk.
10. Changes are committed locally on `feature/production-deployment`; nothing was pushed or merged. Review the PR before merging to `main`.
