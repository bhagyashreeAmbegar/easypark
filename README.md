# EasyPark
Smart parking app: find free slots, book in advance and manage reservations.

## Features
Login with driver/admin roles, lot search, slot availability, booking without double-booking, cancel, admin lot management.

## Technologies and architecture
MongoDB, Mongoose, Express 5, React (Vite), Node.js 20.6+.
React -> `/api` (Vite proxy) -> routes -> middleware -> controllers/services -> models.
Each booking stores 30-minute blocks; a unique index on slot + block stops clashes.

## Setup (PowerShell, in the easypark folder)
    cd server
    npm install
    copy .env.example .env    # then edit .env
    npm run seed
    npm run dev
Second terminal:

    cd client
    npm install
    npm run dev
Open http://localhost:5173. The admin login is ADMIN_EMAIL / ADMIN_PASSWORD from .env.

## Tests (server folder)
    npm test
This erases the database in MONGO_URI_TEST.

## Manual checklist
- Register with a bad email or short password: error shown.
- Book a past time, or end before start: error shown.
- Book the same slot and time from two accounts: second one fails.
- Open /admin as a driver: sent to home.
- Call /api/bookings/mine without a token: 401.
- Cancel a booking: the slot becomes free.
- Stop the server and reload: error shown.

## Known limitations
No payments, maps, live updates, password reset or login rate limit. Token is kept in localStorage. Lots cannot be edited, only activated or deactivated.

## Screenshots
Add after running the app.

## AI development experience
Add your own notes: what you asked, how it helped, what you verified, the outcome.
