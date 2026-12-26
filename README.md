# Recycle Rally — Sustainable Waste Management Marketplace

**Recycle Rally** is a full-stack web platform that connects recyclable material sellers and verified buyers to promote a cleaner, circular economy. Users can list plastic, metal, paper, glass, and e-waste materials, browse listings, locate nearby scrap shops on an interactive map, and contact sellers directly via automated email notifications.

---

## Live Deployment
- **Frontend (Vercel):** https://recycle-rally-phi.vercel.app/
- **Backend API (Vercel):** https://recycle-rally-4ykk80p1y-keerthana764s-projects.vercel.app
  - Example endpoint: https://recycle-rally-4ykk80p1y-keerthana764s-projects.vercel.app/api/posts

---

## Key Features
- **Marketplace (`/buy` & `/sell`):** Search and filter recyclable listings by material, quantity, or location; upload material images (Firebase Storage with inline base64 fallback); mark listings as **Available / Sold** or delete them from your profile.
- **Authentication & Security:**
  - Salted `scrypt` password hashing (`crypto.scryptSync` + `crypto.timingSafeEqual`) with automatic legacy hash migration.
  - Signed HMAC-SHA256 session tokens (`Authorization: Bearer <token>`) protecting write/private APIs.
  - Two-step **Forgot Password** OTP verification via Gmail SMTP (`/forgot-password`).
  - Sliding-window rate limiting on login, password reset, and contact endpoints.
  - Layered HTML5 + JavaScript + server-side field validation.
- **Interactive Scrap Shop Map (`/MapWithSearch`):** Leaflet + OpenStreetMap geocoding search with quick Coimbatore scrap-shop markers.
- **Sustainability Blog (`/blog`):** Educational articles on plastic, paper, e-waste, and smart urban waste management.
- **Contact & Notifications:** Real-time email inquiry form (`/api/contact`), buyer-to-seller mail notifications (`/api/sendqurey`), and unified toast/alert/modal feedback.

---

## Tech Stack
- **Frontend (`frontend/`):** React 18, Vite, React Router v6, React Hook Form, React Icons, Leaflet / React-Leaflet.
- **Backend (`backend/`):** Next.js 14 (App Router), MongoDB Node.js Driver, Nodemailer (Gmail SMTP).
- **Database:** MongoDB Atlas (`wasteuserdtabase`).
- **Hosting:** Vercel (separate `frontend` and `backend` projects from this repository).

---

## Project Structure
```text
Project/
├── backend/                # Next.js API server (port 3000)
│   ├── app/api/            # adduser, user, forgot-password, posts, sendqurey, contact
│   ├── app/lib/            # mongodb.js, mail.js, auth.js, rateLimit.js
│   └── .env.example
<<<<<<< HEAD
├── frontend/               # React + Vite SPA (port 5173)
│   ├── public/             # Hero slider banners & logo
│   ├── src/                # Pages, components, CSS design system, DataContext
│   └── vercel.json         # SPA rewrite rules for Vercel

=======
└── frontend/               # React + Vite SPA (port 5173)
    ├── public/             # Hero slider banners & logo
    ├── src/                # Pages, components, CSS design system, DataContext
    └── vercel.json         # SPA rewrite rules for Vercel
>>>>>>> cb65476 (Add live Vercel backend link to README and exclude HANDOVER.md)
```

---

## Quick Start (Local Development)

### 1. Backend Setup
```powershell
cd backend
npm install
copy .env.example .env
# Fill in MONGODB_URI, EMAIL_USER, EMAIL_PASS, and AUTH_SECRET in backend/.env
npm run dev
```
The backend runs at `http://localhost:3000`. Verify Gmail SMTP anytime with `npm run check-email`.

### 2. Frontend Setup
```powershell
cd frontend
npm install
npm run dev
```
<<<<<<< HEAD
The frontend runs at `http://localhost:5173`. Set `VITE_API_BASE` when deploying to point to your live backend URL.

---

=======
The frontend runs at `http://localhost:5173`. Set `VITE_API_BASE` when deploying to point to your live backend URL (`https://recycle-rally-4ykk80p1y-keerthana764s-projects.vercel.app`).
>>>>>>> cb65476 (Add live Vercel backend link to README and exclude HANDOVER.md)
