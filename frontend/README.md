# Recycle Rally — Frontend (React + Vite)

Frontend web application for **Recycle Rally**, built with React 18, Vite, React Router v6, React Hook Form, and Leaflet.

## Scripts
- `npm run dev` — Start Vite dev server at `http://localhost:5173`
- `npm run build` — Build production bundle into `dist/`
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build locally

## Environment Variables
- `VITE_API_BASE` — Base URL of the Recycle Rally backend API (defaults to `http://localhost:3000` in development).

## Deployment
Configured for Vercel SPA routing via `vercel.json`. Set **Root Directory** to `frontend`, **Build Command** to `npm run build`, and **Output Directory** to `dist`.
