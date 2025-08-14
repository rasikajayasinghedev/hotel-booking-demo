# Hotel Booking Flow (Vue + Express + SQLite)

A minimal hotel booking flow implementing the exercise requirements:
- Room Search → Rooms → Contact Information → Confirmation
- Login/Register (masthead) and Dashboard (past & upcoming bookings)
- Bookings can be created by logged-in users and cancelled from Dashboard.
- No CSS framework; custom CSS with simple, modern aesthetic.

## Tech
- Frontend: Vue 3 + Vite + Vue Router + Axios
- Backend: Node.js + Express + SQLite (better-sqlite3), JWT auth

## 1) Prerequisites
- Node.js 18+ installed
- (Optional) PNPM/Yarn — the commands below use NPM

## 2) Setup & Run (two terminals)
### Terminal A — API
```bash
cd server
npm install
npm run dev
# API starts at http://localhost:4000
```
### Terminal B — Frontend
```bash
cd client
npm install
npm run dev
# App opens at http://localhost:5173
```

> If you need to change ports or CORS origin, edit `server/.env` (PORT, ORIGIN).

## 3) Flow to test
1. Open the app at http://localhost:5173
2. Click **Login / Register** → create an account → you’ll be redirected back.
3. Start at **Room Search** → pick dates and guests → **Search**.
4. On **Rooms**, click **Book** on a room (redirects to **Contact Information** if not logged in).
5. Fill **Guest Details** → **Confirm Booking** → see **Confirmation** page.
6. Go to **Dashboard** — view and cancel upcoming bookings.

## 4) Project Structure
```
hotel-booking-app/
  server/           # Express API + SQLite
    index.js
    package.json
    .env
    hotel.db        # auto-created on first run
  client/           # Vue 3 app
    index.html
    vite.config.js
    package.json
    src/
      main.js
      api.js
      App.vue
      assets/base.css
      pages/
        RoomSearch.vue
        Rooms.vue
        Contact.vue
        Confirmation.vue
        Login.vue
        Dashboard.vue
```

## 5) Notes
- Availability: each room type is single-inventory in this demo. The API prevents overlapping confirmed bookings per room.
- Security: demo-grade JWT handling; do not use JWT secret from `.env` in production.
- Aesthetics: no CSS framework as requested. You are free to tweak the styles.

## 6) Deploy (quick ideas)
- **Backend**: Render/Fly/Railway (Docker or Node). Persist `hotel.db` or use hosted SQLite (Turso) with a small adapter.
- **Frontend**: Netlify/Vercel/Cloudflare Pages (`npm run build` → deploy `dist/`).

Good luck with the review! ✨
