# EcoEcho 🌿

**Deployed URL link:** https://ecoechocp.netlify.app

EcoEcho helps people **log eco-friendly actions**, **earn points**, **earn badges**, and **compete on a leaderboard** to track and be mindful of the impact they have on this planet we call home, and to join a community with people that are making a difference.

---

## What EcoEcho Does

EcoEcho is a full-stack sustainability app. Users can:

- Create an account and sign in.
- Browse a catalog of **repeatable** and **one-time** sustainable actions.
- Log actions and **instantly see points update**.
- Earn **badges**.
- Track personal progress on a **dashboard**.
- Climb a global **leaderboard**.
- Toggle **dark/light mode** across the whole site.

Actions and badges are modeled in structured data files (`sustainableActionsRated.js`, `badges.json`) and persisted in MongoDB. The backend is a clean REST API with JWT auth.

---

## Key Features

1. **Auth (Sign up / Sign in / Sign out)**
   - JWT-based authentication with protected routes.
   - Navbar **Login** transforms into **Sign out** when authenticated.

2. **Actions Catalog**
   - Two sections:
     - **Repeatable Actions** (e.g., biking, recycling) – scored 10–50.
     - **One-Time Actions** (e.g., installing solar panels) – scored 100–500.
   - Organized by categories; built from `backend/data/sustainableActionsRated.js`.

3. **Action Logging**
   - Log an action with a click; app records timestamp, category, and points.
   - Real-time feedback (toast) that auto-dismisses.

4. **Stats**
   - Shows **personal sustainability score** and action history.

5. **Badges System**
   - Definitions in `backend/data/badges.json`.
   - Badges awarded automatically based on rules.

6. **Leaderboard**
   - Global ranking by total points; ties broken by recency.

7. **Dashboard**
   - Single-page overview: score, recent actions and earned badges.

8. **Dark Mode**
   - 🌞 / 🌙 toggle persists preference and updates all pages in real time.

---

## Tests & How to Run Them

> We organized tests for both backend and frontend.

### Backend tests
- **Where:** `backend/tests/`
- **Covers:** auth flows, protected routes, actions logging, badges award logic, leaderboard, and core controllers/services.
- **Tech:** Jest + Supertest (mocking MongoDB via test DB or in-memory server).
- **Run:**
  ```bash
  cd backend
  npm install
  npm test
  ```

### Frontend tests
- **Where:** `frontend/src/__tests__/`
- **Covers:** navbar auth UI (login or sign out), dark mode toggle, actions dropdowns, logging form, and leaderboard rendering.
- **Tech:** Vitest (or Jest) + React Testing Library + jsdom.
- **Run (Vitest example):**
  ```bash
  cd frontend
  npm install
  npm test
  ```

---

## Standard User Flow

1. **Visit** the site → land on Home.
2. **Sign up or Sign in**.
3. **Browse actions**:
   - Choose **Repeatable** or **One-Time**.
   - Filter by **category**, then pick an action.
4. **Log the action** → see confirmation toast and updated score.
5. **View Dashboard**:
   - Check **personal score**, **recent actions**, **badges** earned.
6. **Peek at Leaderboard** to compare with others.
7. **Toggle Dark/Light Mode** as preferred.
8. **Sign out** from the navbar.

---

## How our Backend/API Works

- **Architecture:** Node.js + Express + MongoDB (Mongoose)
- **Auth:** JWT
- **Core Resources:**
  - **Users**: auth, profile, stats
  - **Actions**: catalog (from data files) + logs
  - **Badges**: rules from `badges.json`, evaluated on log events
  - **Leaderboard**: aggregated user scores

---

## Technology Stack

**Frontend**
- React
- React Router
- Tailwind CSS
- Vite (or CRA)
- Vitest (or Jest) + React Testing Library for tests

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT
- Jest + Supertest for tests

**Data / Config**
- `backend/data/sustainableActionsRated.js`
- `backend/data/badges.json`
- `.env` / `.env.example`

**Deployment**
- **Frontend:** Netlify (`ecoechocp.netlify.app`)
- **Backend:** local dev (and deploy-ready for your preferred host)
