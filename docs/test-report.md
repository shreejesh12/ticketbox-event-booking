# Test report

The backend suite is run with Jest and Supertest against the real Express app and a real SQLite database, in memory, reset between tests.

Command: `npm run test:coverage` in `backend/`

Result: **88 tests across 15 suites, all passing.** Statement coverage 96.1%, branch coverage 79.16%, function coverage 100%.

What the suite covers: authentication and the guard, event creation, update and deletion with the admin checks and the unique event code rule, listing and every search filter, booking with seat accounting and the ticket validation rules, seat top-up, the caller's own bookings, cancellation rules, the shared error shape, and the last-seat race.

## Event access

The listed event API requires a valid account token. Visitors must sign in before browsing the app.

## Full output of the final run

```text
> event-ticket-booking-backend@1.0.0 test:coverage
> jest --runInBand --coverage

PASS tests/bookings.create.test.ts (7.727 s)
PASS tests/events.search.test.ts
PASS tests/bookings.cancel.test.ts
PASS tests/events.update.test.ts
PASS tests/events.create.test.ts
PASS tests/bookings.mine.test.ts
PASS tests/auth.register.test.ts
PASS tests/events.add-seats.test.ts
PASS tests/events.list.test.ts
PASS tests/bookings.concurrency.test.ts
PASS tests/events.delete.test.ts
PASS tests/errors.test.ts
PASS tests/auth.login.test.ts
PASS tests/auth.guard.test.ts
PASS tests/health.test.ts
---------------------|---------|----------|---------|---------|-------------------
File                 | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
---------------------|---------|----------|---------|---------|-------------------
All files            |    96.1 |    79.16 |     100 |   95.98 |
 src                 |   95.71 |       30 |     100 |      95 |
  app.ts             |    92.3 |       50 |     100 |    92.3 | 36-37
  db.ts              |      96 |    33.33 |     100 |      96 | 9
  errors.ts          |     100 |        0 |     100 |     100 | 13-15
 src/middleware      |   84.61 |    66.66 |     100 |   84.61 |
  auth.ts            |   84.61 |    66.66 |     100 |   84.61 | 25-26,39-40
 src/routes          |     100 |       50 |     100 |     100 |
  auth.ts            |     100 |       50 |     100 |     100 | 8-13
  bookings.ts        |     100 |      100 |     100 |     100 |
  events.ts          |     100 |       50 |     100 |     100 | 36-44
  health.ts          |     100 |      100 |     100 |     100 |
 src/services        |   96.68 |    86.84 |     100 |   96.68 |
  auth.service.ts    |     100 |       76 |     100 |     100 | 24-32,42,89-92
  booking.service.ts |   95.83 |       80 |     100 |   95.83 | 37,135
  event.service.ts   |   95.79 |    91.89 |     100 |   95.79 | 66,203-209
---------------------|---------|----------|---------|---------|-------------------

Test Suites: 15 passed, 15 total
Tests:       88 passed, 88 total
Snapshots:   0 total
Time:        14.972 s, estimated 18 s
Ran all test suites.
```
