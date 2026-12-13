# Event Ticket Booking System

A full-stack event ticket booking application: visitors explore events without an account, sign in when they are ready to book, and manage their tickets; admins manage the catalogue and top up seats. Built test-first for the Incubyte Software Craftsperson Apprenticeship assessment.

![Events dashboard](docs/screenshots/dashboard.png)

## What it does

- **Accounts.** Register and sign in. Passwords are hashed with bcrypt, sessions are stateless JWTs, and booking, cancellations and account-specific routes require a valid token.
<<<<<<< HEAD
- **Browse.** The local seed provides a curated catalogue of Mumbai listings with locally stored event artwork. Ticketmaster/TMDb provider data remains optional. Seeded prices reflect published starting prices; seat counts are illustrative demo inventory, not live availability.
=======
- **Browse.** Anyone can explore real Mumbai events from Ticketmaster and currently playing movies from TMDb, filter event listings, and open details without signing in. There are no fictional fallback listings.
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
- **Book.** Movies, concerts and theatre use assigned seats; sports and other events use ticket quantities. Choose a demo card, UPI or pay-at-venue option; no payment credentials are collected and no money is processed.
- **Real movie screenings.** TMDb supplies movie metadata and artwork, not cinema showtimes. Admins can add verified screening sessions and link them to the movie's TMDb ID.
- **Sign in.** Password accounts plus optional Google and Microsoft OAuth, enabled only when provider credentials are configured.
- **Tickets.** View an entry QR code and print or save a ticket. Booking history is split into upcoming and past.
- **Account.** Edit your name and phone number, save movies, and manage local preferences. Only the selected demo payment option is stored; card or UPI details are never collected.
- **Cancel.** A booking can be cancelled by the person who made it, before the event starts, and the seats go back on sale. Cancelling twice is refused.
- **Admin.** Create, edit and delete events, and add seats to an event that is selling.
- **Light and dark themes**, responsive down to a 375px phone, with the theme remembered between visits.

## Tech stack

| Layer | Choice |
| --- | --- |
| Backend | Node.js 22, TypeScript, Express |
| Database | SQLite (file-based) through better-sqlite3 |
| Auth | JWT with bcrypt password hashing |
| Tests | Jest with Supertest, 105 tests |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, React Router |

## Repository layout

```
backend/
  src/
    routes/       auth, catalogue, events, bookings, health
    services/     business rules and external catalogue adapters
    middleware/   the auth guard and the admin check
    db.ts         connection, migrations, test reset
  migrations/    001-004, schema, seats, catalogue metadata and OAuth identities
<<<<<<< HEAD
  scripts/       migrate.ts, seed.ts, seed-catalogue.ts, seed-movies.ts
=======
  scripts/       migrate.ts, seed.ts
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  tests/         17 suites, 105 tests
frontend/
  src/
    pages/        landing, events, movies, shows, seat booking, account, admin
    components/   layout, cards, dialogs, toasts, theme toggle
    context/      auth context
    lib/          API client, formatters, category styles, saved events
docs/
  screenshots/    the images in this README
  test-report.md  the output of the final test run
prompts/          AI session history for this assessment
DEVELOPMENT.md    architecture, the test map, and how to extend it
DEPLOY.md         deploying the frontend to Vercel and where the API can live
```

## Run it locally

Prerequisites: Node.js 22.x, and npm.

### 1. Backend

```bash
cd backend
npm install
npm run migrate               # create the SQLite database and schema
<<<<<<< HEAD
npm run seed                  # demo accounts and curated catalogue listings
=======
npm run seed                  # optional: demo accounts only; no sample event listings
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
npm run dev                   # http://localhost:4000
```

Copy `backend/.env.example` to `backend/.env` and configure the provider values you want to use. Copy `frontend/.env.example` to `frontend/.env` for Google/Microsoft public client IDs. Keep all provider secrets in `backend/.env`; never commit `.env` files.

<<<<<<< HEAD
Ticketmaster requires `TICKETMASTER_API_KEY`; the app requests events for Mumbai, India. Ticketmaster may return no results for this region. If `TMDB_ACCESS_TOKEN` is unset, `/movies` uses the curated local film catalogue and poster files; when configured, the existing live TMDb feed is used. TMDb does not provide cinema schedules; seeded local screenings are demo examples, not live showtimes. Add verified screenings from the admin area and set the matching TMDb movie ID for real sessions. Google requires `GOOGLE_CLIENT_ID` on the backend and `VITE_GOOGLE_CLIENT_ID` on the frontend. Microsoft requires `MICROSOFT_CLIENT_ID` and `MICROSOFT_TENANT_ID` in both environments. OAuth buttons remain unavailable until configured.
=======
Ticketmaster requires `TICKETMASTER_API_KEY`; the app requests events for Mumbai, India. Ticketmaster may return no results for this region, in which case the app shows an explicit empty state. TMDb requires `TMDB_ACCESS_TOKEN` for real movie data and posters. The TMDb API does not provide cinema schedules; add verified sessions from the admin area and set the matching TMDb movie ID. Google requires `GOOGLE_CLIENT_ID` on the backend and `VITE_GOOGLE_CLIENT_ID` on the frontend. Microsoft requires `MICROSOFT_CLIENT_ID` and `MICROSOFT_TENANT_ID` in both environments. OAuth buttons remain unavailable until configured.
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

The local default database is `backend/data/app.db`. For anything other than local testing, set `JWT_SECRET` to a long random value through the host or a private environment file.

Check it is up:

```bash
curl http://localhost:4000/api/health
# {"status":"ok"}
```

### 2. Frontend

In a second terminal, with the backend running:

```bash
cd frontend
npm install
npm run dev                   # http://localhost:5173
```

The Vite dev proxy sends `/api` to the backend. If your frontend and API are hosted separately, set `VITE_API_URL` at build time to your API URL followed by `/api`.

### Demo accounts

<<<<<<< HEAD
The seed script creates two demo accounts, 20 curated Mumbai event listings, and 8 movie catalogue entries:
=======
The seed script creates two demo accounts and does not create fictional listings:
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

| Role | Email | Password |
| --- | --- | --- |
| User | `user@ticketbox.dev` | `User@12345` |
| Admin | `admin@ticketbox.dev` | `Admin@12345` |

## Tests

```bash
cd backend
npm test                      # 105 tests, 17 suites
npm run test:coverage         # with a coverage table
```

Current state: **105 passing**. Coverage details are in [docs/test-report.md](docs/test-report.md).

The suite covers auth and profile updates, event CRUD and search, assigned-seat booking and release, ticket validation, cancellation rules, migration re-runs, and the race for the last seat. `DEVELOPMENT.md` maps each business rule to the test that pins it.

## API

All routes are under `/api`. Event browsing routes, register, login, and health are public. Booking, account, and admin routes require `Authorization: Bearer <token>`.

| Method | Path | Access | Notes |
| --- | --- | --- | --- |
| GET | /health | Public | `{ "status": "ok" }` |
| POST | /auth/register | Public | `{ name, email, password }` returns `{ token, user }` |
| POST | /auth/login | Public | `{ email, password }` returns `{ token, user }` |
| POST | /auth/oauth/google | Public | `{ credential }`; verifies the Google ID token on the server |
| POST | /auth/oauth/microsoft | Public | `{ credential }`; verifies the Microsoft Graph identity on the server |
| GET | /auth/me | Token | The signed-in user |
| PATCH | /auth/me | Token | Update `{ name, phone }` |
| GET | /events | Public | Upcoming events, soonest first |
| GET | /events/search | Public | `name`, `venue`, `category`, `from`, `to`, `minPrice`, `maxPrice` |
| GET | /catalogue/status | Public | Configured provider status and catalogue city |
<<<<<<< HEAD
| GET | /catalogue/movies | Public | TMDb currently-playing movies for India, or local curated movies when no TMDb token is configured |
| GET | /catalogue/movies/:id | Public | TMDb movie detail when configured; local curated movie details otherwise |
=======
| GET | /catalogue/movies | Public | TMDb currently-playing movies for India |
| GET | /catalogue/movies/:id | Public | TMDb movie detail, cast, credits and official trailer |
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
| GET | /events/:id | Public | One event |
| GET | /events/:id/seats | Public | Seat labels already reserved |
| POST | /events | Admin | `{ eventCode, name, venue, category, startsAt, price, seatsAvailable }` |
| PUT | /events/:id | Admin | Any subset of the fields above |
| DELETE | /events/:id | Admin | 204 on success |
| POST | /events/:id/book | Token | `{ tickets, seats?, paymentMethod? }`; payment options are demo-only |
| POST | /events/:id/add-seats | Admin | `{ seats }` |
| GET | /bookings/me | Token | The caller's bookings, event details and assigned seats |
| POST | /bookings/:id/cancel | Owner | Returns the seats |

Errors are always the same shape, with a message a person can read:

```json
{ "error": "Only 3 tickets left for this event" }
```

## Business rules the API enforces

- An event code is unique, case-insensitively, on create and on update. A clash is a 409 with the code in the message.
- Tickets must be a whole number of at least 1 and no more than the seats available. Anything else is a 400 and the seats do not move.
- Assigned seats must be valid, unique and available. Cancelling a booking releases its assigned seats.
- Ticketmaster event inventory and the seat map are simulated. The official event page remains the source for actual availability.
- Movie metadata and artwork are from TMDb; movie bookings exist only for organiser-entered screening sessions linked by TMDb ID.
- An event that has already started cannot be booked, and a booking for it cannot be cancelled.
- A booking stores the user, the event, the ticket count, the total price at the time of booking, the booking time and a status. A later price change does not rewrite history.
- Only the person who booked can cancel. A booking cannot be cancelled twice, and cancelling returns the seats.
- Seat checks and seat updates happen inside one SQLite transaction, so two people cannot buy the same last seat.

## Screenshots

| | |
| --- | --- |
| Events dashboard | ![Dashboard](docs/screenshots/dashboard.png) |
| Dark theme | ![Dark theme](docs/screenshots/dashboard-dark.png) |
| Search and filters | ![Search](docs/screenshots/search.png) |
| Booking | ![Booking](docs/screenshots/booking.png) |
| Sign in | ![Sign in](docs/screenshots/login.png) |
| Phone sign-in (390 px) | ![Mobile sign-in](docs/screenshots/login-mobile.png) |

Earlier screenshots of the booking history and admin workflows are in `docs/screenshots/`.

## Deployment

The frontend deploys to Vercel as a static build. The API needs a host that keeps a file on disk, because SQLite is a file: Vercel's serverless functions do not. [DEPLOY.md](DEPLOY.md) has both paths, step by step.

## My AI Usage

### Tools used

An AI coding assistant (Claude, through Instinct) was used for the whole build, working from my direction: the stack choice, the scope, and the review of every change.

### How I used them

- Planning the schema and the API surface from the assessment brief.
- Writing the implementation and the Jest suites area by area, starting with the tests for each rule.
- Debugging: the search filter combination, the duplicate-code path, and the last-seat race.
- Reviewing the running application in a browser, screen by screen, in both themes and on a phone viewport.

### Reflection

AI removed almost all of the typing and very little of the thinking. The parts that still needed me were the decisions the brief leaves open (what "upcoming" means, whether a cancelled booking still counts, how the total price is stored), and catching the places where the first version was plausible but wrong: a card layout that clipped its own badge, a test that asserted the wrong filter combination, a public register endpoint that would have let anyone make themselves an admin.

The honest summary: this is a build I directed and reviewed line by line, not one I typed by hand. Every rule in the brief has a test with its name on it, and I can walk through any of them.

Every AI session used for this assessment is in [`prompts/`](prompts/README.md), exported as the tool saved it.
