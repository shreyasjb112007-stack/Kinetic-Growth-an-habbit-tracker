# Kinetic Growth 🚀

A full-stack habit-tracking web app built with React, TypeScript, Tailwind CSS, Node.js, and PostgreSQL. Track daily habits, visualize streaks, and discover new routines — with a pixel-faithful implementation of the Stitch design system.

![Kinetic Growth Dashboard](https://via.placeholder.com/1200x600/006c49/ffffff?text=Kinetic+Growth)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + TypeScript + Vite 8 |
| Styling | Tailwind CSS v4 (CSS-first config) |
| State | React Query (server) + Zustand (client/theme) |
| Charts | Recharts |
| Backend | Node.js + Express + TypeScript |
| Database | PostgreSQL + Prisma ORM |
| Auth | JWT (30-day expiry) + bcrypt |

---

## Project Structure

```
kinetic-growth/
├── frontend/          # React + Vite app
│   └── src/
│       ├── api/       # axios client + React Query hooks
│       ├── components/
│       │   ├── auth/  # AuthPage (login/register)
│       │   ├── layout/# AppShell, Sidebar, BottomNav, TopBar
│       │   └── ui/    # ProgressRing, HabitCard, RecommendationCard
│       ├── pages/     # Dashboard, Progress, Discover, AddHabit
│       ├── store/     # Zustand (auth + theme)
│       └── types/     # Shared TypeScript interfaces
│
├── backend/           # Express API
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── src/
│       ├── lib/       # prisma.ts, streaks.ts
│       ├── middleware/ # auth.ts (JWT), error.ts
│       └── routes/    # auth, habits, logs, stats, dashboard, recommendations
│
├── api-contract.md    # Frontend ↔ backend API contract
└── README.md
```

---

## Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 14+ running locally (or a cloud connection string)

---

### 1. Clone and install

```bash
git clone <your-repo-url>
cd kinetic-growth

# Install backend deps
cd backend && npm install

# Install frontend deps
cd ../frontend && npm install
```

---

### 2. Configure environment

**Backend** — copy and fill in:
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/kinetic_growth"
JWT_SECRET="a-long-random-secret-string-change-this"
PORT=3001
NODE_ENV=development
```

**Frontend** — already configured:
```bash
# frontend/.env
VITE_API_URL=http://localhost:3001
```

---

### 3. Set up the database

```bash
cd backend

# Create the database and run migrations
npm run db:migrate

# Seed with demo user + 5 habits + 30 days of logs
npm run db:seed
```

**Demo credentials** (created by seed):
- Email: `demo@kineticgrowth.app`
- Password: `password123`

---

### 4. Run development servers

Open two terminals:

**Terminal 1 — Backend (http://localhost:3001)**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend (http://localhost:5173)**
```bash
cd frontend
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

---

## API Endpoints

See [`api-contract.md`](./api-contract.md) for full request/response shapes.

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | — | Create account |
| POST | `/auth/login` | — | Sign in, receive JWT |
| GET | `/habits` | ✓ | List user's habits |
| POST | `/habits` | ✓ | Create habit |
| PATCH | `/habits/:id` | ✓ | Update habit |
| DELETE | `/habits/:id` | ✓ | Soft delete |
| POST | `/habits/:id/log` | ✓ | Mark complete/incomplete |
| GET | `/habits/:id/stats` | ✓ | Streak + weekly data |
| GET | `/dashboard/summary` | ✓ | Today's habits + weekly % |
| GET | `/recommendations` | ✓ | 12 curated habits |
| GET | `/health` | — | Health check |

---

## Features

- ✅ **JWT auth** — register, login, 30-day token, auto-logout on 401
- ✅ **4 screens** — Dashboard, Progress & Streaks, Discover, Add Habit
- ✅ **Real-time habit toggling** — completes update streak + dashboard % instantly
- ✅ **Live streak calculation** — current streak, longest streak, weekly completion from Postgres
- ✅ **Recharts bar charts** — weekly completion data pulled from real logs
- ✅ **Monthly calendar heatmap** — past completions visualized
- ✅ **Hall of Fame** — best streak per habit
- ✅ **Habit Deep Dive** — per-habit mini charts + streak status
- ✅ **Recommendations** — 12 curated habits, add directly to your list
- ✅ **Light/Dark mode** — theme toggle stored in localStorage
- ✅ **Responsive** — sidebar on desktop (1024px+), bottom nav on mobile
- ✅ **Empty states** — new users nudged to add habits / explore recommendations
- ✅ **Demo seed** — 5 habits + 30 days of history for immediate testing

---

## Design System

Pixel-faithful to Stitch project `17957283240193916277`. Key tokens:

| Token | Value | Role |
|---|---|---|
| `primary` | `#006c49` | Brand green |
| `primary-container` | `#10b981` | Emerald |
| `tertiary-container` | `#e29100` | Orange streak |
| `secondary-container` | `#2170e4` | Blue |
| `inverse-surface` | `#213145` | Dark mode bg |
| Headline font | **Lexend** | All titles |
| Body font | **Plus Jakarta Sans** | All body text |
| Icons | **Material Symbols Outlined** | All icons |

---

## Scripts Reference

```bash
# Backend
npm run dev          # ts-node-dev hot reload
npm run db:migrate   # prisma migrate dev
npm run db:seed      # seed demo data
npm run db:studio    # open Prisma Studio
npm run db:reset     # reset + re-migrate

# Frontend
npm run dev          # Vite dev server
npm run build        # production bundle
npm run preview      # preview production build
```

---

## Environment Variables

### Backend (`backend/.env`)
| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `JWT_SECRET` | ✅ | Random string for signing JWTs |
| `PORT` | — | API port (default: 3001) |
| `NODE_ENV` | — | `development` or `production` |
| `FRONTEND_URL` | — | CORS origin (default: http://localhost:5173) |

### Frontend (`frontend/.env`)
| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | ✅ | Backend base URL |

---

## License

MIT
