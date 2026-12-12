# Test Report — StagePass Event Ticket Booking System

This report summarizes the automated test suites, code coverage, concurrency verifications, and live end-to-end checks executed against the application.

---

## 1. Automated Test Summary

| Workspace | Runner | Test Files | Tests Passed | Database / Environment |
| --- | --- | ---: | ---: | --- |
| `apps/api` (`@event-booking/api`) | Vitest + Supertest | 6 | 55 / 55 | Real PostgreSQL 16 (`event_booking_test`) |
| `apps/web` (`@event-booking/web`) | Vitest + React Testing Library | 5 | 9 / 9 | `jsdom` |
| **Total** | **Vitest** | **11** | **64 / 64** | **100% Pass Rate** |

---

## 2. Backend Integration Suites (`apps/api`)

Executed with `npm run test:coverage` against PostgreSQL 16 (`event_booking_test`), using `truncateTestDatabase` safeguards (`NODE_ENV === 'test'`, local host validation, `_test` suffix check, and live `SELECT current_database()` verification).

| Test File | Tests | Key Behaviors Verified |
| --- | ---: | --- |
| `tests/auth.test.ts` | 9 | Registration, email normalization, bcrypt hashing, forced `USER` role (ignores client `role=ADMIN`), case-insensitive duplicate email (`409`), login success/failure (`401`), `GET /api/auth/me` with valid/missing/invalid JWT. |
| `tests/events.test.ts` | 8 | Auth enforcement (`401`), Admin RBAC (`403`), event creation (`201`), case-insensitive unique `eventCode` (`409`), price/seat validation (`400`), upcoming-only chronological listing, Admin-only `?includePast=true`. |
| `tests/events-search.test.ts` | 8 | Auth enforcement (`401`), case-insensitive partial `name` and `venue` search, case-insensitive `category` filter, inclusive date and price range filters, combined AND queries, invalid range rejection (`400`). |
| `tests/events-admin.test.ts` | 13 | Admin RBAC (`403`), `PUT /api/events/:id` updates (including keeping own `eventCode`), strict rejection of direct `seatsAvailable` updates (`400`), duplicate `eventCode` rejection (`409`), `DELETE /api/events/:id` success when unbooked and `409 EVENT_HAS_BOOKINGS` when bookings exist, atomic `POST /api/events/:id/add-seats` and invalid seat count rejection (`400`). |
| `tests/bookings.test.ts` | 10 | Auth enforcement (`401`), transactional booking with `SELECT ... FOR UPDATE`, exact BigInt-cent `totalPrice` (`19.99 * 3 = 59.97`), historical price snapshot immutability after admin price update, invalid ticket counts (`0`, `-1`, `1.5`, string -> `400`), insufficient seats (`409`), past event booking rejection (`409`), `GET /api/bookings/me` isolation and descending order, **6-way concurrent overbooking test**. |
| `tests/bookings-cancel.test.ts` | 7 | Auth enforcement (`401`), owner-only cancellation and seat restoration, `403` for other users and non-owner admins, double-cancel rejection (`409`) without double-returning seats, post-start cancellation rejection (`409`), invalid/missing ID handling (`400`/`404`), **5-way concurrent duplicate cancellation test**. |

### Backend Code Coverage (`v8`)

| Module / File | % Stmts | % Branch | % Funcs | % Lines |
| --- | ---: | ---: | ---: | ---: |
| **All files (`apps/api/src`)** | **86.70** | **88.07** | **97.18** | **86.70** |
| `src/app.ts` | 96.92 | 66.66 | 100.00 | 96.92 |
| `src/errors/app-error.ts` | 100.00 | 100.00 | 100.00 | 100.00 |
| `src/modules/auth` | 95.91 | 87.50 | 100.00 | 95.91 |
| `src/modules/events` | 98.51 | 95.65 | 100.00 | 98.51 |
| `src/modules/bookings` | 94.11 | 84.09 | 100.00 | 94.11 |
| `src/utils/jwt.ts` | 93.54 | 88.88 | 100.00 | 93.54 |
| `src/utils/money.ts` | 100.00 | 100.00 | 100.00 | 100.00 |
| `src/middleware/auth.middleware.ts` | 84.61 | 83.33 | 100.00 | 84.61 |
| `src/middleware/validate.middleware.ts` | 100.00 | 93.75 | 100.00 | 100.00 |
| `src/middleware/error.middleware.ts` | 20.00 | 14.28 | 50.00 | 20.00 |
| `src/config/env.ts` | 0.00 | 0.00 | 0.00 | 0.00 |

> *Note:* `src/config/env.ts` is the process bootstrap loader (`server.ts` entry point), and the uncovered lines in `error.middleware.ts` are defensive PostgreSQL constraint fallback branches (`23505`/`23503`/`22P02`) preempted by service-level validation in normal execution.

---

## 3. Frontend Component & Flow Suites (`apps/web`)

Executed with `npm run test:web`:

| Test File | Tests | Key Behaviors Verified |
| --- | ---: | --- |
| `src/pages/__tests__/LandingPage.test.tsx` | 1 | Renders public landing page hero, auth links, and interactive ticket preview switcher + live total calculation without making unauthenticated API calls. |
| `src/pages/__tests__/AuthPages.test.tsx` | 3 | Login submission & API `401` error banner; registration password-match validation & successful signup redirect; expired/invalid JWT cleared from `localStorage` on boot with redirect to `/login`. |
| `src/components/__tests__/EventsDashboard.test.tsx` | 3 | `Book` button disabled when sold out (`seatsAvailable === 0`) or event already started; `BookEventDialog` exact cent-based total (`19.99 × 3 = $59.97`) and `POST /api/events/:id/book` submission; `EventsPage` initial load (`GET /api/events`) and search (`GET /api/events/search`). |
| `src/pages/__tests__/MyBookingsPage.test.tsx` | 1 | `Cancel` button rendered only for confirmed upcoming bookings (hidden for cancelled bookings and started events); cancellation modal submits `POST /api/bookings/:id/cancel` and updates UI state. |
| `src/pages/__tests__/AdminEventsPage.test.tsx` | 1 | Event edit omits `seatsAvailable` from `PUT /api/events/:id`; `Add Seats` calls `POST /api/events/:id/add-seats`; `DELETE /api/events/:id` surfaces `409 EVENT_HAS_BOOKINGS` error clearly. |

---

## 4. Concurrency & Live End-to-End Verification

- **Concurrent Overbooking Prevention:** 6 parallel requests for 2 tickets each on a 5-seat event -> exactly 2 succeeded (`201`), 4 rejected (`409 INSUFFICIENT_SEATS`), final `seatsAvailable === 1`.
- **Concurrent Cancellation Prevention:** 5 parallel cancellations of a 4-ticket booking -> exactly 1 succeeded (`200`), 4 rejected (`409 BOOKING_ALREADY_CANCELLED`), seats restored exactly once (`6 -> 10`).
- **Live Browser E2E (Express API + Vite SPA + PostgreSQL):**
  - Verified unauthenticated redirect, Demo User login, seeded upcoming events display, Sold Out disabled state, category search/clear, live ticket booking and seat decrement, My Bookings cancellation and seat restoration, Admin Studio event create/edit/add-seats/delete, `409` delete conflict handling, past-event search showing disabled `Event Started` state, new user registration and `/admin` non-admin redirect, live expired JWT `401` rejection, and mobile responsiveness at `390×844` with zero console errors.

---

## 5. Reproducing Locally

```bash
# Run all backend & frontend tests
npm test

# Run backend tests with v8 coverage report
npm run test:coverage

# Run frontend tests only
npm run test:web

# Typecheck and production build across all workspaces
npm run typecheck
npm run build
```
