# Paeko frontend — integrated with the existing project

**PAEKO — Simplified Payments Beyond Borders.**

This is the existing React + Vite landing-page project, with sign-in, OTP verification,
and a protected account dashboard integrated. Do **not** start a second frontend project.

## Requirements

- Node.js compatible with the installed Vite / React Router versions (Node 20.19+ or 22.12+ recommended).
- The existing Paeko Express backend running at `http://localhost:4000`.
- PostgreSQL and Prisma configured in the backend, with valid database credentials.
- Backend `.env` `FRONTEND_URL=http://localhost:5173` if Vite runs on that port.

## Local setup

1. Back up your current frontend folder first.
2. Extract this ZIP **over the existing frontend folder**, keeping local `.env` files private.
3. Run `npm install` in your frontend folder.
4. In the backend folder, start PostgreSQL and run `npm run dev`.
5. In the frontend folder, run `npm run dev`.
6. Open `http://localhost:5173`.

No `VITE_API_URL` is needed locally. Vite proxies `/api/*` to `http://localhost:4000`.
The browser remains on the same origin, and session cookies can work with `credentials: 'include'`.
Do not set `VITE_API_URL=http://localhost:4000` unnecessarily for local development.

If Vite uses another port, update `FRONTEND_URL` in the backend `.env` to the exact browser origin.
The backend checks `Origin` on all non-GET requests and rejects mismatches.

## Pages

| URL | Purpose |
| --- | --- |
| `/` | Existing public Paeko landing page |
| `/signin` | Email OTP request |
| `/verify` | Enter OTP and create an authenticated session |
| `/dashboard` | Protected profile, wallet overview and activity |

Login buttons in the desktop and mobile navbar lead to `/signin`.
`src/App.jsx` checks `GET /api/auth/me` on initial load; unauthenticated users are
redirected away from `/dashboard`.

## Actual backend endpoints verified in the uploaded Backend.zip

| Request | Result |
| --- | --- |
| `POST /api/auth/request-otp` with `{ email }` | Requests a six-digit OTP |
| `POST /api/auth/verify-otp` with `{ email, code }` | Verifies OTP and sets HTTP-only cookie |
| `GET /api/auth/me` | Returns current authenticated user |
| `POST /api/auth/logout` | Invalidates the session and clears the cookie |

The backend returns `{ status, message, data }`; `src/lib/api.js` unwraps `data`.

### Wallet data is not live yet

The uploaded backend has **no** `/api/wallet/summary` or `/api/transactions` routes.
The dashboard intentionally shows an unavailable balance (`—`) and an explanation
until those protected, real-data endpoints are implemented. No fake balances or
transactions are inserted. Wallet endpoints must validate the session on the server.

### Production setup

When deploying, set `VITE_API_URL` to your real HTTPS API origin, or configure your
hosting proxy to forward `/api` to the backend. For cookies to work, review
frontend/API domains, `SameSite`, `Secure`, CORS and the backend Origin check.
Never put `DATABASE_URL`, `OTP_SECRET`, or Brevo/provider API keys in frontend env vars.

## Main files

- `src/App.jsx`: routes, session restoration, logout
- `src/pages/HomePage.jsx`: existing landing page
- `src/pages/SignIn.jsx`: OTP request form
- `src/pages/Verify.jsx`: OTP confirmation, resend, navigation
- `src/pages/Dashboard.jsx`: private wallet-style overview
- `src/components/AuthShell.jsx`: shared auth page layout
- `src/components/Brand.jsx`: shared Paeko brand asset
- `src/lib/api.js`: API requests and session cookie handling
- `src/auth.css`: vertical, scoped auth/dashboard styles
- `src/styles.css`: existing landing-page styles
- `vite.config.js`: development API proxy

## Verification status

- Source imports, JSX/JS syntax and CSS structure were checked.
- A full Vite build **could not run here** because installing npm dependencies
did not complete in this execution environment. Run `npm install && npm run build`
locally after extracting.
- Live email, database, and OTP flows require your running backend, database and
email delivery configuration; they were not exercised in this environment.
