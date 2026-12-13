# Test report

The backend suite uses Jest and Supertest against the Express app and an in-memory SQLite database.

Command: `npm run test:coverage` in `backend/`

Result: **105 tests across 17 suites, all passing.**

| Coverage | Result |
| --- | ---: |
| Statements | 83.14% |
| Branches | 57.75% |
| Functions | 89.71% |
| Lines | 84.79% |

Coverage includes authentication and profile updates, event CRUD and search, external catalogue mapping and provider status, demo payment validation, assigned-seat booking and release, cancellation, migration re-runs, and concurrent seat-capacity checks.

Event, movie and show browsing is public. Booking, profile and account pages require sign-in. Checkout is a demo flow and does not process payments.
