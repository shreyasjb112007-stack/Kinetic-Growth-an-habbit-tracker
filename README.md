# Kinetic Growth

A full-stack habit and workout tracker built with React 19, TypeScript, Tailwind CSS v4, Express, and SQLite (Prisma ORM). Track daily habits, visualize streaks and weekly consistency, share milestone cards, and discover new routines — styled with light and dark tokens from Stitch MCP project `17957283240193916277`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + TypeScript + Vite 8 + React Router 7 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`, `@theme` & `.dark` CSS variables) |
| State | TanStack Query (server state) + Zustand (auth & theme) |
| Charts | Recharts |
| Backend | Node.js + Express + TypeScript |
| Database | SQLite (`backend/prisma/dev.db`) + Prisma ORM |
| Auth | JWT (30-day expiry) + bcryptjs |

---

## Project Structure

```
workout/
├── frontend/                   # React + Vite app
│   └── src/
│       ├── api/                # Axios client + TanStack Query hooks
│       ├── components/
│       │   ├── auth/           # AuthPage (login / register)
│       │   ├── challenges/     # ChallengeList, LeaderboardView (WIP)
│       │   ├── layout/         # AppShell, Sidebar, BottomNav, TopBar
│       │   └── ui/             # ProgressRing, HabitCard, RecommendationCard, ShareCard, ShareModal
│       ├── pages/              # Dashboard, Progress, Discover, AddHabit, Profile, ShareView, Challenges
│       ├── store/              # Zustand stores (useAuthStore, useThemeStore)
│       ├── types/              # Shared TypeScript interfaces
│       └── index.css           # Tailwind v4 @theme tokens + .dark overrides
│
├── backend/                    # Express API
│   ├── prisma/
│   │   ├── schema.prisma       # SQLite schema
│   │   ├── dev.db              # Local SQLite database
│   │   └── seed.ts             # Demo seed script
│   ├── dist/                   # Compiled JS output (`npm start`)
│   └── src/
│       ├── jobs/               # Scheduled jobs
│       ├── lib/                # prisma.ts, streaks.ts
│       ├── middleware/         # auth.ts (JWT), error.ts
│       └── routes/             # auth, habits, logs, stats, dashboard, recommendations, moments
│
├── api-contract.md             # Frontend ↔ backend API contract
└── README.md
```

---

## Setup

### Prerequisites
- Node.js 18+
- npm

### 1. Install dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure environment

Copy `backend/.env.example` to `backend/.env` if not already present:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="a-long-random-secret-string-change-this"
PORT=3001
NODE_ENV=development
```

Frontend (`frontend/.env`):
```env
VITE_API_URL=http://localhost:3001
```

### 3. Set up the database

```bash
cd backend

# Run Prisma migrations (creates/updates dev.db)
npm run db:migrate

# Seed demo user, habits, and 30 days of logs
npm run db:seed
```

**Demo credentials** (created by seed):
- Email: `demo@kineticgrowth.app`
- Password: `password123`

### 4. Run development servers

Open two terminals:

**Terminal 1 — Backend (`http://localhost:3001`)**
```bash
cd backend
npm start
```
*(Note: `npm start` runs the compiled `dist/index.js`.)*

**Terminal 2 — Frontend (`http://localhost:5173`)**
```bash
cd frontend
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## API Endpoints

See [`api-contract.md`](./api-contract.md) for full request/response shapes.

| Method | Path | Auth | Description |
|---|---|---|---|
| `POST` | `/auth/register` | — | Create account |
| `POST` | `/auth/login` | — | Sign in, receive JWT |
| `GET` | `/habits` | ✓ | List user's habits |
| `POST` | `/habits` | ✓ | Create habit |
| `PATCH` | `/habits/:id` | ✓ | Update habit |
| `DELETE` | `/habits/:id` | ✓ | Soft delete habit |
| `POST` | `/habits/:id/log` | ✓ | Mark complete/incomplete |
| `GET` | `/habits/:id/stats` | ✓ | Streak + 30-day history |
| `GET` | `/dashboard/summary` | ✓ | Today's habits + weekly % |
| `GET` | `/recommendations` | ✓ | Curated habit recommendations |
| `POST` | `/moments` | ✓ | Create shareable streak/recap moment |
| `GET` | `/moments/:id` | — | Public share moment lookup |
| `GET` | `/health` | — | Health check |

---

## Features

- **JWT Authentication** — Register, login, 30-day token, auto-logout on `401`
- **Core Screens** — `Dashboard`, `Progress`, `Discover`, `AddHabit`, `Profile`, and public `ShareView`
- **Real-Time Habit Toggling** — Completing habits updates streaks and dashboard completion % immediately
- **Live Streak Calculation** — Current streak, longest streak, and weekly completion backed by SQLite
- **Recharts Visualizations** — Weekly completion bar charts with CSS variable-driven light/dark colors and tooltips
- **Monthly Calendar & Hall of Fame** — Monthly overview, per-habit streak leaderboard, and 7-day deep dive cards
- **Curated Recommendations** — Browse by category and add templates directly to your habit list
- **Shareable Streak Cards** — Generate and export milestone cards via `html-to-image`
- **Light / Dark Mode** — Persisted in `localStorage` via `useThemeStore`, driven by `.dark` CSS custom properties in `frontend/src/index.css`
- **Responsive Navigation** — Desktop `Sidebar` + `TopBar`, mobile `BottomNav` + floating quick-add button

---

## Design System 

Light and dark palettes are defined via `@theme` and `.dark` CSS custom properties in `frontend/src/index.css`:

| Token | Light | Dark (`.dark`) | Role |
|---|---|---|---|
| `--color-primary` | `#006c49` | `#4edea3` | Primary brand accent |
| `--color-primary-container` | `#10b981` | `#10b981` | Emerald highlight |
| `--color-secondary` | `#0058be` | `#adc6ff` | Secondary accent |
| `--color-tertiary-container` | `#e29100` | `#fc7c78` | Streak card accent |
| `--color-surface` | `#f8f9ff` | `#131313` | App background |
| `--color-surface-container-lowest` | `#ffffff` | `#0e0e0e` | Base surface |
| `--color-surface-container-high` | `#dce9ff` | `#2a2a2a` | Elevated dark card surface |
| `--color-on-surface` | `#0b1c30` | `#e2e2e2` | Primary text |
| Headline font | **Lexend** | **Lexend** | Headings & display numbers |
| Body font | **Plus Jakarta Sans** | **Plus Jakarta Sans** | Body copy & labels |
| Icons | **Material Symbols Outlined** | **Material Symbols Outlined** | UI & habit icons |

---

## Scripts Reference

```bash
# Backend
npm start            # Run compiled server (node dist/index.js)
npm run build        # Compile TypeScript
npm run db:migrate   # Run Prisma migrations
npm run db:seed      # Seed demo data
npm run db:studio    # Open Prisma Studio
npm run db:reset     # Reset + re-migrate

# Frontend
npm run dev          # Vite dev server (port 5173)
npm run build        # Type-check and build production bundle
npm run lint         # Run oxlint
npm run preview      # Preview production build
```

---

## Environment Variables

### Backend (`backend/.env`)
| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✓ | SQLite connection string (e.g. `file:./dev.db`) |
| `JWT_SECRET` | ✓ | Secret key for signing JWTs |
| `PORT` | — | API port (default: `3001`) |
| `NODE_ENV` | — | `development` or `production` |
| `FRONTEND_URL` | — | CORS origin (default: `http://localhost:5173`) |

### Frontend (`frontend/.env`)
| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | ✓ | Backend API base URL (e.g. `http://localhost:3001`) |

---

## License

MIT
