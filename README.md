# Digital KYC — Full Stack Capstone

**Digital KYC** — Drop-off + OCR lift conversion — a full-stack capstone built with:
- Backend: Node.js, Express, MongoDB Atlas, Tesseract.js (OCR)
- Frontend: React + Vite
- Local file storage for uploads (replaceable with S3)

---

## Quick links
- Backend: `./backend`
- Frontend: `./frontend`

---

## Prereqs (local)
- Node.js 18+
- npm (or yarn/pnpm)
- MongoDB Atlas cluster and connection URI

---

## Setup — Backend
1. Copy `backend/.env.example` → `backend/.env` and fill:
   - `MONGO_URI` (MongoDB Atlas)
   - `JWT_ADMIN_SECRET`
   - `ADMIN_USERNAME`, `ADMIN_PASSWORD`
   - `OCR_ENABLED=true` (optional)
2. Install & run:
```bash
cd backend
npm install
npm run dev
