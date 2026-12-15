# ZYNOVATE TECHNOLOGIES — Complete Full-Stack Website & Admin CMS

**Brand:** ZYNOVATE TECHNOLOGIES  
**Tagline:** Learn • Build • Deploy  
**Vision:** Your Vision, Our Development.  
**Website:** www.zynovate.in  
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
   - Added `npm run setup` (`db:init` + `seed`) so MySQL tables and initial data initialize cleanly.
2. **Footer Social Media & Contact Links:**
   - Added clickable Instagram, YouTube (opening in a new tab), and `mailto:zynovatetechnologys@gmail.com` links with matching icons in the responsive footer.
3. **Upgraded AI-Powered Promotional Video Showcase:**
   - Added `promotional_videos` MySQL table, `/api/public/videos`, and `/api/admin/videos` CRUD + file upload endpoints.
   - Upgraded `TrainingVideoSection.jsx` into a futuristic, responsive promotional video gallery supporting YouTube embeds and uploaded MP4/WebM/MOV files, with auto-thumbnails, category filters, and play controls.
   - Added `/admin/videos` (**Promo Videos**) in the Admin Dashboard so new AI promotional videos can be added anytime without editing code.

---

## Local Setup & Run Commands

### 1. Backend & MySQL 8+ Database Setup
```bash
cd backend
cp .env.example .env
# Edit backend/.env with your MySQL DB_USER, DB_PASSWORD, and JWT_SECRET
npm install
npm run setup
npm run dev
```
Verify the API and database connection at `http://localhost:5000/api/health`.

### 2. Frontend Setup (React 18 + Vite + Tailwind CSS)
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open `http://localhost:5173` for the website and `http://localhost:5173/admin/login` for the Admin Dashboard.

---

## Adding New AI Promotional Videos
1. Log in to `/admin/login` and open **Promo Videos** (`/admin/videos`).
2. Choose **YouTube Embed** (paste any `youtube.com/watch?v=...`, `youtu.be/...`, or `youtube.com/shorts/...` URL) or **Upload Video File** (MP4/WebM/MOV up to 100 MB).
3. Add a title, description, category, optional custom thumbnail, and click **Add Promotional Video**.
