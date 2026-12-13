# Development notes

How the application is put together, which test pins which rule, and how to add the next thing without breaking what is there.

## Commands

| Where | Command | What it does |
| --- | --- | --- |
| backend | `npm run dev` | API on http://localhost:4000 with reload |
| backend | `npm test` | the whole suite, 105 tests |
| backend | `npm run test:coverage` | the suite plus a coverage table |
| backend | `npm run migrate` | applies every file in `migrations/`, safe to re-run |
| backend | `npm run seed` | demo accounts only; no fictional listings |
| backend | `npm run build` | compiles TypeScript to `dist/` |
| frontend | `npm run dev` | Vite on http://localhost:5173, proxies `/api` to port 4000 |
| frontend | `npm run build` | static bundle in `frontend/dist` |
| frontend | `npm run typecheck` | TypeScript with no emit |

## How the backend is layered

```
routes/        HTTP only: read the request, call a service, send the response
services/      the rules, the validation, the SQL, the transactions
middleware/    requireAuth and requireAdmin
errors.ts      ApiError and the helpers that carry a status code
db.ts          one connection, migrations, and resetDatabase() for tests
app.ts         middleware, routers, the 404, the single error handler
```

Nothing in `routes/` decides anything. That is what makes the services testable and the error shape consistent: a service throws `badRequest`, `forbidden`, `notFound` or `conflict`, and `app.ts` turns it into `{ "error": "..." }` with the right status.

## Where the rules live

- **Unique event code.** `codeExists()` in `services/event.service.ts` checks it on create and on update, excluding the event's own id. The column is also `UNIQUE COLLATE NOCASE`, so a race cannot slip a duplicate in.
- **Ticket validation.** `parseTickets()` in `services/booking.service.ts`. Whole number, at least 1. The seat check against `seats_available` happens inside the same transaction as the decrement.
- **Assigned seats.** `parseSeats()` validates seat labels and count; `booking_seats` enforces one active booking per event seat. `cancelBooking` releases the active assignment while preserving ticket history.
- **Profile.** `updateProfile()` validates and persists the account name and phone; email remains read-only.
- **No past events.** `bookTickets` compares `starts_at` to now before it touches seats; the list and search queries filter on the same comparison.
- **Total price at booking time.** `total_price` is written on the booking row. Nothing recomputes it from the event later.
- **Cancellation.** `cancelBooking` is a transaction: it checks the owner, checks the status, checks the event has not started, then flips the status and returns the seats. Every one of those checks is needed to stop a double cancel from doubling the seats.
- **Concurrency.** Both `bookTickets` and `cancelBooking` are `db.transaction(...)`, so the read and the write cannot interleave with another request.
- **External catalogue data.** `services/catalogue.service.ts` calls Ticketmaster and TMDb from the backend only. Missing credentials and upstream errors are explicit; no fake catalogue fallback is used.
- **OAuth identities.** Google ID tokens are verified against the configured client ID. Microsoft credentials are checked by calling Microsoft Graph; linked subjects are stored separately from password hashes.
- **Demo payment.** Only one of the predefined demo method IDs is stored with a booking. No payment gateway or payment details are used.
- **Movie schedules.** TMDb has no cinema showtimes; an admin must add a real session and associate its TMDb movie ID before the detail page offers booking.

## The test map

Each row is a rule from the brief and the suite that pins it. Run one file with `npm test -- <name>`.

| Area | Test file | Rules covered |
| --- | --- | --- |
| Register | `tests/auth.register.test.ts` | creates a user, hashes the password, rejects a duplicate email, rejects a bad email and a short password, nobody can self-promote to admin |
| Login | `tests/auth.login.test.ts` | right credentials return a token, wrong password and unknown email both return the same 401 |
| Profile | `tests/profile.update.test.ts` | name and phone updates, invalid data is rejected, migrations can be reapplied |
| Catalogue and OAuth | `tests/catalogue.test.ts` | provider status does not leak credentials, no fake fallback, TMDb mapping, Ticketmaster city/image/source mapping, stale-feed hiding, missing OAuth config |
| Guard | `tests/auth.guard.test.ts` | no token, malformed token, expired token, valid token |
| Create event | `tests/events.create.test.ts` | admin only, missing field, invalid date, duplicate code, negative price, fractional seats, category default |
| Update event | `tests/events.update.test.ts` | admin only, duplicate code rejected and nothing changed, own code allowed, 404, partial update keeps the rest |
| Delete event | `tests/events.delete.test.ts` | admin only, 404, the event leaves the list |
| List events | `tests/events.list.test.ts` | public access, upcoming only, ordered by start, empty array when there is nothing, public event details |
| Search | `tests/events.search.test.ts` | public access, name, venue, category, date range, price range, two filters with AND, empty result, past events excluded, invalid price filter |
| Book | `tests/bookings.create.test.ts` | seats decrement, booking record and total price, assigned-seat validation and conflicts, more than available, zero, negative, fractional, exactly the remainder, sold out, already started, 404, no token, price change later does not rewrite the total |
| Add seats | `tests/events.add-seats.test.ts` | admin only, zero and negative rejected, 404 |
| My bookings | `tests/bookings.mine.test.ts` | only the caller's bookings, empty array, token required |
| Cancel | `tests/bookings.cancel.test.ts` | seats and assigned seats returned, someone else's booking refused, double cancel refused, after start refused, 404, token required |
| Error shape | `tests/errors.test.ts` | every failure answers `{ error: string }`, bad JSON is a 400 |
| Last seat | `tests/bookings.concurrency.test.ts` | two buyers for one seat, and six attempts for three seats, never oversold |

Tests use a fresh in-memory database per file (`tests/jest.setup.ts`) and reset the schema before each case (`resetDb()` in `tests/helpers.ts`), so no test depends on another one's leftovers.

## Adding a rule

1. Write the failing test in the file that owns the area, named after the rule.
2. Run it: `npm test -- <area>` and read the failure. If it fails for the wrong reason, the test is wrong.
3. Change the service, not the route.
4. Run the whole suite before committing.
5. If the rule needs a schema change, add a new file in `migrations/` rather than editing `001_init.sql`.

## Commit convention

```
test: <the rule the failing test pins>
feat: <the behaviour that makes it pass>
refactor: <what changed and why, tests still green>
chore: <setup, tooling>
docs: <README, notes>
```

Any commit where an AI tool helped carries the co-author trailer: the message, then a blank line, then **two empty lines**, then the trailer. A heredoc keeps the blank lines:

```bash
git add -A && git commit -F- <<'MSG'
feat: reject a duplicate event code on update

The update path now checks the code against every other event.



Co-authored-by: Claude Code <noreply@anthropic.com>
MSG
```

## Frontend notes

- `lib/api.ts` is the only place that talks to the API. It attaches the token from `localStorage`, turns a non-2xx into `ApiError` with the server's message, and returns typed data.
- `context/AuthContext.tsx` restores the session on load by calling `/auth/me`, so a stale token signs the person out instead of breaking the page. Social sign-in client IDs are configured through the frontend environment file.
- `components/Dialog.tsx` centralizes Escape handling and scroll locking for dialogs.
- The theme lives in `theme.ts`: a `dark` class on `<html>`, remembered in `localStorage`, and set before first paint by a small inline script in `index.html` so there is no white flash.
- Category colours are in `lib/categories.ts`, so a new category is one entry, not a hunt through components.
