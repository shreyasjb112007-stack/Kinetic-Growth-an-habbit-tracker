# Software Requirements Specification (SRS) — Kinetic Growth

**Version History:** `v1.0` (Core Habit Tracker) → `v2.0` (Social Sharing & Challenges) → `v3.0` (Gamified "Strava for Habits")

---

## 1. Product Vision

**Kinetic Growth** evolves from a clean, personal habit/workout tracker (`v1.0`) into a social, competitive, Strava-inspired habit and fitness platform (`v3.0`) where consistency earns XP, unlocks badges, powers weekly leagues, and drives friendly competition through challenges, kudos, and live leaderboards.

---

## 2. Version Roadmap Overview

| Version | Theme | Core Focus | Status |
|---|---|---|---|
| **v1.0** | Simple Habit Tracker | Auth, habit CRUD, daily logging, streaks, analytics, Stitch light/dark UI | Implemented |
| **v2.0** | Social Sharing & Challenges | Shareable milestone cards, Friend League, public/private Challenges UI | Partially Implemented (Share cards live; Challenges backend pending) |
| **v3.0** | Gamified "Strava for Habits" | XP & levels, Strava-style activity feed + kudos, tiered leagues, badges, clubs, anti-cheat | Planned (Newest Target) |

---

## 3. Functional Requirements by Version

### 3.1 `v1.0` — Core Habit Tracker (Baseline)
- **FR-1.1 Authentication:** Email/password registration and login with JWT (30-day expiry) and bcrypt hashing; auto-logout on `401`.
- **FR-1.2 Habit Management:** Create, edit, and soft-delete habits with name, category, frequency (`daily` / `weekly`), reminder time, icon, and color; quick-start templates on `AddHabit`.
- **FR-1.3 Daily Logging & Streaks:** Toggle habit completion for today; recalculate current streak, longest streak, and weekly completion percentage in real time.
- **FR-1.4 Analytics & Discovery:**
  - `Dashboard`: Progress ring, streak summary card, weekly Recharts bar chart, today's checklist, and recommended habits.
  - `Progress`: 7d/30d consistency chart, monthly calendar view, Hall of Fame, and per-habit 7-day deep dive cards.
  - `Discover`: Category-filtered curated habit recommendations with one-tap add.
- **FR-1.5 Theme & Navigation:** Light/Dark mode persisted in `localStorage` using Stitch MCP `17957283240193916277` CSS variables; responsive `Sidebar`, `TopBar`, and `BottomNav`.

---

### 3.2 `v2.0` — Social Sharing & Challenges
- **FR-2.1 Shareable Milestone Cards:** Auto-prompt `ShareModal` on streak milestones and allow manual sharing of overall streak or weekly consistency via `/moments` and public `/s/:shareId` links (`html-to-image` export).
- **FR-2.2 Friend Connections:** Add friends by email/username to form a private Friend League.
- **FR-2.3 Challenges:** Create public or private challenges (`streak` or `completion_count` goal types, start/end dates), browse active challenges, and join/leave challenges.
- **FR-2.4 Basic Leaderboards:** Rank participants in Friend League and Global Leaderboard by weekly consistency percentage.

---

### 3.3 `v3.0` — Gamified "Strava for Habits" (Newest)

#### A. Progression, XP & Streak Mechanics
- **FR-3.1 XP & Leveling System:** Award XP for each completed habit log, scaled by habit difficulty/frequency and active streak multiplier (e.g., 7-day = `1.25x`, 30-day = `1.5x`).
- **FR-3.2 Streak Freeze / Recovery:** Allow users to earn or spend Streak Freeze tokens to protect a streak during a missed day (capped per week/month to preserve fairness).
- **FR-3.3 Personal Records (PRs) & Badges:** Automatically track and celebrate PRs (longest streak, highest weekly XP, perfect week) and award unlockable badges displayed on `Profile`.

#### B. Strava-Style Social Feed & Kudos
- **FR-3.4 Activity Feed:** Display a chronological feed of friends' and club members' completed workouts/habits, streak milestones, and newly earned badges.
- **FR-3.5 Kudos & Comments:** Let users give "Kudos" (one-tap reaction) and leave short encouragement comments on friends' logged sessions and milestone cards.
- **FR-3.6 Privacy Controls:** Per-user and per-habit visibility settings (`Public`, `Friends Only`, `Private`).

#### C. Competitive Leagues, Clubs & Challenges
- **FR-3.7 Weekly Tiered Leagues:** Group active users into weekly cohorts (e.g., `Bronze` → `Silver` → `Gold` → `Emerald` → `Obsidian`) based on weekly XP/consistency, with top performers promoted and inactive/bottom tier relegated each week.
- **FR-3.8 Clubs / Squads:** Allow users to create or join topic/fitness clubs (e.g., "Morning Runners", "Deep Work") with club-scoped leaderboards and group challenges.
- **FR-3.9 Challenge Progress & Winner Podium:** Track live progress bars per participant inside each challenge and display a final podium + badge reward when a challenge ends.

#### D. Notifications & Retention
- **FR-3.10 In-App Notifications:** Populate the `TopBar` notifications panel with real events (kudos received, friend requests, league promotion/demotion alerts, challenge invites, and streak-at-risk reminders).

---

## 4. Non-Functional Requirements (`v3.0`)

- **NFR-1 Performance:** Feed and leaderboard queries must respond in `< 300ms` p95 using indexed aggregations/cached weekly scores.
- **NFR-2 Integrity & Anti-Cheat:** Enforce server-side date validation, idempotent daily log toggles (no duplicate XP farming by toggling on/off), and rate limiting on `/habits/:id/log` and `/kudos`.
- **NFR-3 Scalability:** Support migration from SQLite (`dev.db`) to PostgreSQL via Prisma without changing API contracts.
- **NFR-4 Visual & Theme Consistency:** All new `v3.0` views (Feed, Leagues, Clubs, Badges) must use the Stitch  `@theme` / `.dark` CSS tokens defined in `frontend/design.md`.
- **NFR-5 Accessibility:** Maintain WCAG AA contrast in both light and dark modes, keyboard navigation, and mobile-first touch targets (`BottomNav` + responsive grids).

---

## 5. High-Level Data Additions for `v3.0`

- `User`: `xpTotal`, `level`, `leagueTier`, `streakFreezes`, `privacyDefault`
- `Friendship`: `requesterId`, `addresseeId`, `status` (`pending` | `accepted`)
- `Challenge` & `ChallengeParticipant`: `targetValue`, `currentScore`, `rank`
- `ActivityPost` / `Kudos`: `userId`, `habitId`, `type`, `xpEarned`, `kudosCount`
- `Badge` & `UserBadge`: `slug`, `name`, `criteria`, `unlockedAt`
- `Notification`: `userId`, `type`, `payload`, `readAt`
