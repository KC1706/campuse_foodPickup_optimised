# College Food App – MVP Scaffold

Foundational monorepo for a college food ordering + real‑time queue tracking app.

## Structure
- backend — Node.js + Express + Prisma + Socket.IO (TypeScript)
- frontend — React Native (Expo) with Expo Router, Redux Toolkit

## Prerequisites
- Node.js LTS
- PostgreSQL

## Backend – Setup
1. Copy env: `cp backend/.env.example backend/.env` and set `DATABASE_URL` and `JWT_SECRET`.
2. Install deps: `cd backend && npm install`.
3. Prisma: `npx prisma generate && npx prisma migrate dev --name init`.
4. Seed sample data (optional): `npm run prisma:seed`.
5. Run dev server: `npm run dev` (listens on http://localhost:3000). Health check: GET `/health`.

API routes:
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/restaurants`
- GET `/api/restaurants/:id`
- PATCH `/api/restaurants/:id/queue` (auth required)

## Frontend – Setup
1. Install deps: `cd frontend && npm install`.
2. Update base URLs if needed:
   - `frontend/services/api.ts` (http://<your-ip>:3000/api)
   - `frontend/services/socket.ts` (http://<your-ip>:3000)
3. Start Expo: `npm start`. Use `i` (iOS) or `a` (Android). The app uses Expo Router with a tabs layout: Home and Orders.

## Notes
- Real-time queue updates broadcast on `queueUpdate` via Socket.IO.
- Expo assets are not required; defaults are used (icon/splash removed from config).
- This is a scaffold—extend with orders, menus, owner dashboard, and role-based auth.
