# Zynovate Technologies — Production Deployment Guide

Runbook for deploying the React (Vite) frontend and Node/Express API behind Nginx on the shared Ubuntu 22.04 server.

| Item | Value |
|---|---|
| Domains | `https://zynovatetechnologies.com` (canonical), `https://www.zynovatetechnologies.com` (redirects to canonical) |
| Server | Ubuntu 22.04 LTS · 2 vCPU · 1 GB RAM · 2 GB swap · **shared with other production apps** |
| Runtime | Node.js 20.20.2 · MySQL 8.0 · Nginx · PM2 |
| Repository path | `/var/www/html/zynovate/Zynovate-website` |
| Public web root | `frontend/dist` (built SPA) — nothing else in the repo is web-accessible |
| API | Express on `127.0.0.1:5000`, reached only through Nginx (`/api/`) |
| Uploads | `backend/uploads/` → served by Nginx at `/uploads/` |
| Database | `zynovate_db` on `127.0.0.1:3306`, user `zynovate_user` |
| PM2 app | `zynovate_backend` (fork mode, 1 instance) |

```
Browser ──HTTPS──▶ Nginx ─┬─ /            → frontend/dist (SPA, React Router fallback to index.html)
                          ├─ /uploads/    → backend/uploads (static, read-only)
                          └─ /api/        → 127.0.0.1:5000 (PM2: zynovate_backend) ──▶ MySQL zynovate_db
```

## 0. Ground rules for the shared server

* Touch only Zynovate resources: the `zynovate_backend` PM2 app, the `zynovatetechnologies.com` Nginx site, the `zynovate_db` database and the repository directory.
* **Never** run `pm2 restart all`, `pm2 delete all`, `pm2 kill`, `pm2 update`, `npm install -g …`, `apt upgrade`, `systemctl restart nginx` or `systemctl restart mysql`. Use `pm2 reload zynovate_backend` and `sudo systemctl reload nginx`.
* Do not upgrade the global Node/npm/PM2 versions for this project. The app runs on Node 20.20.2 as-is.
* Run PM2 commands as the same Linux user that already owns the server's PM2 apps.
* Run everything from the repository root unless a step says otherwise: `cd /var/www/html/zynovate/Zynovate-website`.

---

## 1. First-time deployment

### 1.1 Back up first (2 minutes, makes rollback trivial)

```bash
mkdir -p ~/backups && chmod 700 ~/backups
STAMP=$(date +%F-%H%M)

# Database dump (only zynovate_db; prompts for the zynovate_user password)
mysqldump -h 127.0.0.1 -u zynovate_user -p --single-transaction --no-tablespaces \
  --default-character-set=utf8mb4 zynovate_db > ~/backups/zynovate_db-$STAMP.sql
chmod 600 ~/backups/zynovate_db-$STAMP.sql

# Current Nginx site file(s) for these domains (adjust the file name to what exists)
sudo cp -a /etc/nginx/sites-available/zynovatetechnologies.com ~/backups/nginx-zynovate-$STAMP.conf

# Which commit is live right now (for code rollback)
git rev-parse HEAD | tee ~/backups/zynovate-commit-$STAMP.txt
pm2 list
```

### 1.2 Pull the code (Git)

```bash
cd /var/www/html/zynovate/Zynovate-website
git status                      # must be clean; backend/.env is git-ignored and does not count
git fetch origin
git checkout feature/production-deployment      # after the PR is merged use: git checkout main
git pull --ff-only
git log -1 --oneline
```

### 1.3 Configure the backend environment

```bash
cd backend
cp .env.example .env
chmod 600 .env
nano .env
```

Set these values (all documented in `backend/.env.example`):

| Variable | Production value |
|---|---|
| `NODE_ENV` | `production` |
| `HOST` | `127.0.0.1` |
| `PORT` | `5000` (must match the `upstream` in the Nginx file) |
| `CORS_ORIGIN` | `https://zynovatetechnologies.com,https://www.zynovatetechnologies.com` |
| `DB_HOST` / `DB_PORT` | `127.0.0.1` / `3306` |
| `DB_USER` / `DB_NAME` | `zynovate_user` / `zynovate_db` |
| `DB_PASSWORD` | the real password (never `root`, never empty) |
| `JWT_SECRET` | 64+ random characters — generate with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `JWT_EXPIRES_IN` | `12h` |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | the first admin. Use a mailbox that really exists. Password: 12+ characters, mixed character types |

The server **refuses to start** (and `db:init`/`seed` refuse to run) in production if `JWT_SECRET`, `DB_PASSWORD`, `DB_USER` or `CORS_ORIGIN` are missing, still placeholders, too short, or `root`/`*`. There is no default admin password anywhere.

Sanity-check the credentials before going further (expects the 10 tables listed in step 1.5):

```bash
mysql -h 127.0.0.1 -u zynovate_user -p zynovate_db -e "SHOW TABLES;"
```

### 1.4 Install backend dependencies (production only)

```bash
cd /var/www/html/zynovate/Zynovate-website/backend
npm ci --omit=dev --no-audit --no-fund
npm audit --omit=dev            # expected: found 0 vulnerabilities
```

`nodemon` (dev dependency) is not installed with `--omit=dev`.

### 1.5 Initialise the database (safe, repeatable)

```bash
npm run db:init
```

* Runs only `CREATE TABLE IF NOT EXISTS …` from `database/schema.sql` against `DB_NAME`. No `DROP`, `TRUNCATE`, `ALTER` or `DELETE`; existing rows are untouched.
* In production it does **not** create or switch databases — `zynovate_db` must already exist (it does).
* Expected output on the already-initialised server: `Done. 10 tables in "zynovate_db" (0 newly created, existing tables and data untouched).` The 10 tables: `achievements, admin_users, course_enquiries, courses, media_assets, projects, promotional_videos, service_enquiries, services, website_settings`.

### 1.6 Seed the initial content (safe, repeatable)

```bash
npm run seed
```

* **Admin account:** created only when `admin_users` is empty, from `ADMIN_*`, bcrypt-hashed (cost 12). An existing admin is never changed. If `ADMIN_PASSWORD` is missing, a known default, or weak, the seed aborts before writing anything. If any existing admin still has the old default password (`ChangeMe@…`), the seed prints a security warning — change it immediately (see *Changing an admin password* in §7).
* **Content:** courses, services, achievements and website settings are inserted **only if missing** (matched by slug / metric key / setting key). Anything you edited in the admin panel is preserved on every re-run. Sample projects are inserted only into an empty `projects` table. (A seeded item you deliberately deleted in the admin panel will be re-created by a later seed run.)
* **Domain:** `website_url` is seeded as `https://zynovatetechnologies.com`; if the database still holds the untouched legacy value (`www.zynovate.in`) it is migrated automatically, a customised value is never overwritten.
* At the end the seed prints the content that **must be verified before you promote the site** (see §6).

After the first successful run **delete `ADMIN_PASSWORD` from `backend/.env`** (`nano .env`) — it is not needed again.

### 1.7 Build the frontend

The build needs ~350 MB; cap Node's heap and lower its priority so other apps are not starved. Do **not** create a frontend `.env` — production builds call the same origin (`/api`, `/uploads`).

```bash
cd /var/www/html/zynovate/Zynovate-website/frontend
npm ci --no-audit --no-fund
NODE_OPTIONS=--max-old-space-size=384 nice -n 10 npm run build
ls dist                         # index.html  assets/  robots.txt  sitemap.xml  site.webmanifest
```

Alternative with zero build load on the server: run the same commands on a workstation and copy the result (`rsync -av --delete frontend/dist/ server:/var/www/html/zynovate/Zynovate-website/frontend/dist/`).

### 1.8 File permissions (Nginx must be able to read the site)

```bash
cd /var/www/html/zynovate/Zynovate-website
namei -l frontend/dist/index.html backend/uploads/images     # every directory must be traversable (x) by www-data
chmod 600 backend/.env                                        # secrets: owner only
chmod 755 backend/uploads backend/uploads/images backend/uploads/videos
```

Uploaded files are written by the PM2 user (mode 644) and read by Nginx (`www-data`). If a parent directory is `700`, add `o+x` to that directory only.

### 1.9 Start the API with PM2

```bash
cd /var/www/html/zynovate/Zynovate-website
pm2 start ecosystem.config.js          # starts ONLY the app named zynovate_backend
pm2 logs zynovate_backend --lines 20   # expect: MySQL connected … listening on http://127.0.0.1:5000 (production)
curl -fsS http://127.0.0.1:5000/api/health
pm2 list                               # confirm the other apps are unchanged
pm2 save                               # persist the list for reboot-resurrection
```

* `pm2 save` writes the whole process list of this PM2 daemon. Make sure `pm2 list` shows every app you expect to be online first.
* The server already runs PM2 apps, so boot persistence (`pm2 startup`) is presumably configured. Check with `systemctl status pm2-$(whoami)`; if it is missing, run `pm2 startup`, execute the one command it prints, then `pm2 save`.
* `ecosystem.config.js`: fork mode, 1 instance, `NODE_ENV=production`, auto-restart, restart at 256 MB RSS, 12 s graceful-stop window. It contains no secrets.

### 1.10 Install the Nginx site

The existing Let's Encrypt setup is **kept**: do not re-run certbot, do not edit other virtual hosts.

```bash
cd /var/www/html/zynovate/Zynovate-website
# Compare the sample with the site file that already exists for these domains:
sudo diff -u /etc/nginx/sites-available/zynovatetechnologies.com deploy/nginx/zynovatetechnologies.com.conf | less
```

Two ways, pick one:

* **Merge (recommended when certbot already wrote the vhost):** keep your existing `listen 443 ssl`, `ssl_certificate`, `ssl_certificate_key`, `include …/options-ssl-nginx.conf` and `ssl_dhparam` lines and the port-80 redirect; copy in the `upstream`, `map`, headers, proxy settings and `location` blocks from the sample.
* **Replace:** `sudo cp deploy/nginx/zynovatetechnologies.com.conf /etc/nginx/sites-available/zynovatetechnologies.com`, then confirm the `ssl_certificate*` paths point at the certificate you already have (`sudo ls /etc/letsencrypt/live/`) and that the site is symlinked in `sites-enabled/`.

Then validate and apply **without restarting**:

```bash
sudo nginx -t                    # must say: syntax is ok / test is successful
sudo systemctl reload nginx
sudo tail -n 20 /var/log/nginx/zynovatetechnologies.com.error.log
```

If `nginx -t` fails, nothing has changed yet — fix the file (or restore the backup from step 1.1) and re-test. Never reload on a failing test.

What the sample configures: `frontend/dist` as document root · `/api/` proxied to `127.0.0.1:5000` **without** stripping the prefix (`proxy_pass` has no URI part) · `/uploads/` served from disk · SPA fallback (`try_files $uri /index.html`) · `X-Forwarded-For/Proto/Host` headers · body limits 2 MB (API) / 8 MB (admin image uploads) / 105 MB (admin video uploads, streamed unbuffered) matching the backend's 5 MB / 100 MB file limits · security headers incl. CSP and HSTS (no `includeSubDomains`) · 404 for dotfiles, `.git`, `.env`, `backend/`, `database/`, `deploy/`, package files and server-side script extensions · `www` → apex 301 redirect.

### 1.11 Health checks

```bash
# API directly, then through Nginx/TLS
curl -fsS http://127.0.0.1:5000/api/health
curl -fsS https://zynovatetechnologies.com/api/health
# expected body: {"status":"ok","database":"connected","service":"Zynovate Technologies API","timestamp":"…"}
# (503 + "degraded"/"disconnected" if MySQL is unreachable — details are only in `pm2 logs`)

curl -fsS https://zynovatetechnologies.com/api/public/bootstrap | head -c 300; echo
curl -sI https://zynovatetechnologies.com/            | head -n 12      # 200, no-cache, security headers
curl -sI https://www.zynovatetechnologies.com/        | head -n 3       # 301 → https://zynovatetechnologies.com/
curl -sI http://zynovatetechnologies.com/             | head -n 3       # 301 → https
curl -sI https://zynovatetechnologies.com/admin/login | grep -i -E "HTTP|x-robots"   # 200 + noindex
for p in /.env /.git/config /backend/.env.example /package.json /database/schema.sql; do
  printf '%s -> ' "$p"; curl -s -o /dev/null -w '%{http_code}\n' "https://zynovatetechnologies.com$p"   # all 404
done
curl -s -o /dev/null -w 'robots %{http_code}\n'  https://zynovatetechnologies.com/robots.txt
curl -s -o /dev/null -w 'sitemap %{http_code}\n' https://zynovatetechnologies.com/sitemap.xml
```

### 1.12 Website and admin login test (browser)

1. Open `https://zynovatetechnologies.com` — page renders, no mixed-content warning, DevTools console free of red errors, Network tab shows only same-origin `/api/...` calls (plus Google Fonts / YouTube).
2. Footer and Contact section show `zynovatetechnologies.com`.
3. Submit the **Course Enquiry** and **Service Quote** forms with a clearly fake entry; expect a `ZYN-CRS-…`/`ZYN-SRV-…` reference. Then mark it *Closed* in the admin panel (do not use `npm run test:api` — it refuses to run in production).
4. `https://zynovatetechnologies.com/admin/login` — sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`. Reload `/admin/courses` (hard refresh) to confirm the SPA fallback keeps you logged in.
5. In the admin panel: upload a PNG/JPEG icon on a course and a short MP4 under *Promo Videos*; confirm both display on the public site (they load from `/uploads/…`). Try a non-media file — it must be rejected.
6. Download an enquiries CSV export.
7. Wrong password 16 times in 15 minutes returns HTTP 429 (login rate limit works per real client IP).

---

## 2. Routine update (every later deployment)

```bash
cd /var/www/html/zynovate/Zynovate-website
git fetch origin && git status                      # clean tree expected
PREV=$(git rev-parse HEAD); echo "$PREV" > ~/backups/last-good-commit.txt
git pull --ff-only

( cd backend  && npm ci --omit=dev --no-audit --no-fund && npm run db:init )   # no-op unless the schema grew
( cd frontend && npm ci --no-audit --no-fund && NODE_OPTIONS=--max-old-space-size=384 nice -n 10 npm run build )

pm2 reload zynovate_backend                          # graceful; only this app
sudo nginx -t && sudo systemctl reload nginx          # only if deploy/nginx/*.conf changed and you merged it
curl -fsS https://zynovatetechnologies.com/api/health
```

Run `npm run seed` again only when you want newly added default content; it never overwrites existing records.

---

## 3. Rollback

**Code (most common).** Uploads and `.env` are untracked and are not affected.

```bash
cd /var/www/html/zynovate/Zynovate-website
git log --oneline -5                                  # pick the last good commit (or: cat ~/backups/last-good-commit.txt)
git checkout <good-commit-or-tag>                     # detached HEAD is fine for a rollback
( cd backend  && npm ci --omit=dev --no-audit --no-fund )
( cd frontend && npm ci --no-audit --no-fund && NODE_OPTIONS=--max-old-space-size=384 nice -n 10 npm run build )
pm2 reload zynovate_backend
curl -fsS https://zynovatetechnologies.com/api/health
```

Do **not** use `git clean -fdx` or `git reset --hard` on a tree you have not backed up: `backend/.env` and `backend/uploads/*` are untracked/ignored and `-x` would delete them.

**Nginx.** Restore the file saved in step 1.1, then `sudo nginx -t && sudo systemctl reload nginx`.

**Database.** Deployments do not change the schema or existing rows, so a database rollback is rarely needed. If it is (for example after manual SQL damage), first export recent enquiries from the admin panel (CSV), then:

```bash
mysql -h 127.0.0.1 -u zynovate_user -p zynovate_db < ~/backups/zynovate_db-<STAMP>.sql
```

This replaces the contents of the `zynovate_db` tables with the backup state — enquiries received after the backup are lost unless exported first. It affects only `zynovate_db`.

**API process only.** `pm2 restart zynovate_backend` (or `pm2 stop zynovate_backend` to take the API offline while the static site stays up).

---

## 4. Migrating to another Ubuntu server

1. **Provision** the new server: Node.js 20.x, MySQL 8.0, Nginx, PM2, certbot, and a MySQL database `zynovate_db` with user `zynovate_user` (same credentials or update `.env`):
   ```sql
   CREATE DATABASE zynovate_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'zynovate_user'@'127.0.0.1' IDENTIFIED BY '<new-strong-password>';
   GRANT ALL PRIVILEGES ON zynovate_db.* TO 'zynovate_user'@'127.0.0.1';
   ```
   Lower the DNS TTL of both A/AAAA records a day ahead.
2. **Clone the repository** to `/var/www/html/zynovate/Zynovate-website` at the commit you are running today (`git rev-parse HEAD` on the old server).
3. **Secrets:** copy `backend/.env` over a secure channel (`scp`, then `chmod 600`) or recreate it; keep the same `JWT_SECRET` if you want admins to stay logged in. Never commit or e-mail it.
4. **Install & build** exactly as in §1.4 and §1.7.
5. **Freeze writes** on the old server briefly (stop the API: `pm2 stop zynovate_backend`), then move the data:
   ```bash
   # old server
   mysqldump -h 127.0.0.1 -u zynovate_user -p --single-transaction --no-tablespaces --default-character-set=utf8mb4 zynovate_db > zynovate_db.sql
   rsync -a backend/uploads/ newserver:/var/www/html/zynovate/Zynovate-website/backend/uploads/
   scp zynovate_db.sql newserver:~/
   # new server
   mysql -h 127.0.0.1 -u zynovate_user -p zynovate_db < ~/zynovate_db.sql
   cd backend && npm run db:init        # confirms 10 tables, changes nothing
   ```
   Do **not** run `npm run seed` on the new server after restoring the dump (the admin and content already exist).
6. **Start services:** `pm2 start ecosystem.config.js && pm2 save` (and `pm2 startup` on a fresh server). Install the Nginx site (§1.10) — on a fresh server first obtain a certificate, e.g. `sudo certbot certonly --nginx -d zynovatetechnologies.com -d www.zynovatetechnologies.com` once DNS points to the new server (or use the DNS-01 challenge before the cutover), then `sudo nginx -t && sudo systemctl reload nginx`.
7. **Test before switching DNS** without changing it: `curl --resolve zynovatetechnologies.com:443:<NEW_IP> https://zynovatetechnologies.com/api/health` and open the site with a hosts-file entry.
8. **Cut over** by changing the DNS records, then re-run the §1.11 checks. Keep the old server (API stopped, not deleted) for a few days as the rollback path; re-point DNS to it if needed.
9. Decommission the old server only after a fresh backup of the new one exists.

---

## 5. Troubleshooting

| Symptom | Cause / fix |
|---|---|
| `[ENV ERROR] Refusing to start …` | A production variable is missing or still a placeholder; the message names it. Fix `backend/.env`, then `pm2 restart zynovate_backend`. |
| PM2 shows `errored` after a few restarts | Same as above (PM2 gives up after 10 failed starts); read `pm2 logs zynovate_backend --lines 50`. |
| `502 Bad Gateway` on `/api/` | API not running or `PORT` ≠ the Nginx `upstream` port. `pm2 list`, `curl http://127.0.0.1:5000/api/health`. |
| `[SERVER] 127.0.0.1:5000 is already in use` | Another app owns the port. Pick a free `PORT` in `.env` **and** in the Nginx `upstream`, then restart `zynovate_backend` and reload Nginx. |
| `/api/health` → 503 `degraded` | MySQL unreachable or credentials wrong; the real error code is in `pm2 logs` (`[HEALTH] Database check failed: …`). |
| `PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED` from `db:init`/`seed` | MySQL 8 `caching_sha2_password` has not cached this user's hash yet. Log in once with `mysql -h 127.0.0.1 -u zynovate_user -p zynovate_db` (full TLS authentication), then retry. |
| Uploaded images/videos 403/404 | Nginx user cannot read `backend/uploads` (check `namei -l …`) or the `alias` path in the Nginx file differs from the real path. |
| Everyone gets `429 Too many requests` | Client IP detection is off (all traffic seen as one IP). Confirm Nginx sends `X-Forwarded-For $remote_addr` and `backend/.env` does not set `TRUST_PROXY=false`. |
| Browser CORS error | Only when calling the API from a different origin. Same-origin (default) needs none; otherwise add the origin to `CORS_ORIGIN`. |
| Uploads of large videos fail | Limit is 100 MB (backend) / 105 MB (Nginx). Compress the file. |

Logs: `pm2 logs zynovate_backend` (files: `~/.pm2/logs/zynovate-backend-{out,error}.log`), `/var/log/nginx/zynovatetechnologies.com.{access,error}.log`.

---

## 6. Content to verify before announcing the site

The seed data and built-in fallbacks contain business claims that I could not verify from the repository. Confirm each one is true, or edit it in the admin panel (and in the frontend defaults where noted):

* **Projects** (admin → Projects): "Enterprise Business & Booking Web Platform" (listed with a ₹50,000 value), "E-Commerce Storefront & Order Dashboard", "Business Analytics & KPI Reporting Suite" are generic sample entries without client, live URL or screenshot. Replace with real delivered work or delete them.
* **Achievements / banners:** "Project Delivery Value ₹50,000+" (achievements), `project_highlight_banner` setting "Successfully Delivered a Project Worth ₹50,000+", and the About-section bullet "Proven commercial web development delivery (₹50,000+ project)" (`frontend/src/components/sections/AboutSection.jsx`).
* "Career-Focused Tracks 8+" and "Web & Software Services 18+" — equal to the number of seeded courses/services; update if the offering differs.
* **Courses:** durations and fees are placeholders ("Configurable — Contact…"); check syllabus, technologies, project lists and career-outcome wording per course.
* **Contact details:** phone numbers `9344603824` / `9360742844`, e-mail `zynovatetechnologys@gmail.com` (note the spelling "technologys"), Instagram and YouTube URLs. No new mailbox was assumed for the new domain. `social_linkedin` is a placeholder (`https://linkedin.com`) and is hidden until replaced.
* Frontend fallback copies of this content live in `frontend/src/config/siteConfig.js` and are shown whenever the API/database is empty.

---

## 7. Operations notes

* **Backups:** schedule the §1.1 `mysqldump` (e.g. daily via cron with credentials in a `chmod 600 ~/.my.cnf` `[client]` section) and back up `backend/uploads/` and `backend/.env`.
* **Secrets:** rotating `JWT_SECRET` logs all admins out (acceptable). Rotate `DB_PASSWORD` in MySQL and `.env` together, then `pm2 restart zynovate_backend`.
* **Dependencies:** `cd backend && npm audit --omit=dev` and `cd frontend && npm audit` periodically. Known accepted advisory: `react-router` 6.x (see report) only has a fix in v7 and its issues concern server-side rendering / user-controlled redirect targets, neither of which this client-only app uses.
* **Changing an admin password.** The admin panel has no password screen; the API route does the job (min 8, max 72 characters; use 12+ with mixed characters). Typed at a prompt so it stays out of shell history:
  ```bash
  read -rp  'Admin e-mail: ' E; read -rsp 'Current password: ' CUR; echo; read -rsp 'New password: ' NEW; echo
  TOKEN=$(curl -s -H 'Content-Type: application/json' -d "$(node -e 'console.log(JSON.stringify({email:process.argv[1],password:process.argv[2]}))' "$E" "$CUR")" \
            https://zynovatetechnologies.com/api/auth/login | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')
  curl -s -X POST https://zynovatetechnologies.com/api/auth/change-password -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
       -d "$(node -e 'console.log(JSON.stringify({currentPassword:process.argv[1],newPassword:process.argv[2]}))' "$CUR" "$NEW")"; echo
  unset CUR NEW TOKEN
  ```
  Expected reply: `{"message":"Password updated successfully."}`. Do this right after the first login.
* **Memory:** `pm2 describe zynovate_backend` shows memory; PM2 restarts the process automatically above 256 MB.
