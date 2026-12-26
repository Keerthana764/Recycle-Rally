# Recycle Rally — Backend API (Next.js 14)

REST API backend for **Recycle Rally**, built with Next.js 14 App Router, MongoDB, and Nodemailer.

## API Endpoints
- `POST /api/adduser` — Register a new user (salted `scrypt` password hashing + full field validation)
- `POST /api/user` — Authenticate user and issue signed HMAC-SHA256 session token (rate-limited)
- `POST /api/forgot-password` — Send 6-digit email OTP to registered users & reset password (rate-limited)
- `POST /api/user/userdetails` — Fetch authenticated user profile (Bearer token required)
- `GET /api/posts` — List all recyclable material listings
- `POST / PATCH / DELETE /api/posts` — Create, mark sold/available, or delete own listings (Bearer token required)
- `POST /api/posts/getpost` — Fetch authenticated user's listings (Bearer token required)
- `POST /api/sendqurey` — Email buyer inquiry to seller (Bearer token required)
- `POST /api/contact` — Send contact form inquiry to admin email (rate-limited)

## Scripts
- `npm run dev` — Start Next.js dev server on `http://localhost:3000`
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run check-email` — Verify Gmail SMTP credentials from `.env`
