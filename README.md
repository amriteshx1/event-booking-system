# StagePass — Event Ticket Booking System

A full-stack Event Ticket Booking System built with Test-Driven Development (TDD), featuring real-time transactional seat management, JWT authentication with role-based access control (RBAC), advanced event search, and a responsive React single-page application.

---

## Key Features

- **Authentication & Authorization:** User registration and login with bcrypt password hashing and JWT Bearer tokens. Public registration strictly assigns the `USER` role; admin capabilities require the `ADMIN` role. All `/api/events/*` and `/api/bookings/*` routes are JWT-protected.
- **Upcoming Events & Multi-Criteria Search:** Browse upcoming events chronologically or filter by event name, venue, category, date range, and price range.
- **Transactional Ticket Booking:** Row-level PostgreSQL locking (`SELECT ... FOR UPDATE`) inside database transactions prevents overbooking under concurrent requests. Bookings store an immutable unit-price snapshot and exact `BigInt`-cent total price (`numeric(14, 2)`).
- **Self-Service Cancellations:** Users can cancel their own confirmed bookings before an event starts. Row locking guarantees a booking cannot be cancelled twice and restores seats atomically.
- **Admin Studio:** Admins can create events (with unique case-insensitive event codes), update event details (excluding direct seat overrides), atomically add seats via a dedicated endpoint, and delete events that have no booking history (`409 Conflict` protects historical booking records).

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| **Monorepo** | npm Workspaces (`apps/api`, `apps/web`, `packages/db`) |
| **Backend API (`apps/api`)** | Node.js, Express 5, TypeScript, Zod, `jsonwebtoken`, `bcryptjs`, `helmet`, `cors` |
| **Database (`packages/db`)** | PostgreSQL 16 (Docker Compose), Drizzle ORM, `pg`, `drizzle-kit` |
| **Frontend SPA (`apps/web`)** | Vite, React 19, TypeScript, Tailwind CSS, shadcn/ui (Radix UI), React Router, Sonner |
| **Testing** | Vitest, Supertest, React Testing Library, `@vitest/coverage-v8` |

---

## Project Structure

```text
event-booking-system/
├── apps/
│   ├── api/                 # Express REST API & PostgreSQL integration tests
│   └── web/                 # React + Vite + Tailwind SPA & component tests
├── packages/
│   └── db/                  # Drizzle schema, SQL migrations, DB client, seed, test-DB guards
├── docker/
│   └── init-dbs.sql         # Creates event_booking_dev & event_booking_test
├── docs/
│   └── screenshots/         # Application screenshots
├── prompts/
│   └── antigravity-prompts.md # Major sequential AI session prompts
├── docker-compose.yml       # PostgreSQL 16 container configuration
├── .env.example             # Documented environment variables
├── TEST_REPORT.md           # Full automated test & coverage report
└── package.json             # Workspace scripts
```

---

## Local Setup Instructions

### Prerequisites

- **Node.js** `>= 20` (tested on Node `v24.13.1` / npm `11.8.0`)
- **Docker** & **Docker Compose** (for PostgreSQL 16)

### 1. Clone and Configure Environment

```bash
git clone <repository-url>
cd event-booking-system
cp .env.example .env
```

> On Windows PowerShell: `Copy-Item .env.example .env`

### 2. Install Dependencies

```bash
npm install
```

### 3. Start PostgreSQL (Dev & Test Databases)

```bash
npm run db:up
```

Docker Compose starts PostgreSQL 16 on port `5433` (configurable via `POSTGRES_PORT` to avoid colliding with local Postgres on `5432`) and automatically creates both `event_booking_dev` and `event_booking_test`.

### 4. Run Migrations and Seed Development Data

```bash
npm run db:migrate
npm run db:migrate:test
npm run db:seed
```

The seed script is idempotent and creates a default Admin account, a Demo User account, and 6 sample upcoming events (including 1 sold-out event).

### 5. Run the Backend API and Frontend SPA

Open two terminals from the repository root:

```bash
# Terminal 1 — Express API (http://localhost:4000)
npm run dev:api
```

```bash
# Terminal 2 — React SPA (http://localhost:5173)
npm run dev:web
```

In local development, Vite automatically proxies `/api/*` requests to `http://localhost:4000`.

### 6. Build for Production

```bash
npm run typecheck
npm run build
```

Start the compiled API with `npm --workspace=@event-booking/api run start` and serve the static SPA bundle from `apps/web/dist`.

---

## Environment Variables

| Variable | Required | Default (`.env.example`) | Description |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | `postgresql://postgres:postgres@localhost:5433/event_booking_dev` | Primary PostgreSQL connection string for API and migrations |
| `TEST_DATABASE_URL` | For tests | `postgresql://postgres:postgres@localhost:5433/event_booking_test` | Dedicated local PostgreSQL test database (must end with `_test`) |
| `POSTGRES_PORT` | No | `5433` | Host port mapped to Docker Compose PostgreSQL |
| `PORT` | No | `4000` | Port for the Express API server |
| `JWT_SECRET` | Yes | *(change in prod)* | Secret key (minimum 16 characters) for signing/verifying JWTs |
| `JWT_EXPIRES_IN` | No | `7d` | JWT expiration duration |
| `CORS_ORIGIN` | No | `http://localhost:5173` | Allowed frontend origin(s); supports comma-separated origins |
| `VITE_API_URL` | Prod SPA | *(unset in dev)* | Full API origin for production builds served separately from the API |
| `SEED_ADMIN_*` / `SEED_USER_*` | Dev seed | See `.env.example` | Credentials used by `npm run db:seed` |

---

## Seeded Demo Credentials

After running `npm run db:seed`:

| Role | Email | Password |
| --- | --- | --- |
| **Admin** | `admin@eventbooking.local` | `Admin123!ChangeMe` |
| **User** | `user@eventbooking.local` | `User123!ChangeMe` |

---

## REST API Overview

| Method & Endpoint | Access | Description |
| --- | --- | --- |
| `GET /api/health` | Public | Health check |
| `POST /api/auth/register` | Public | Register a new `USER` account and return JWT |
| `POST /api/auth/login` | Public | Authenticate user and return JWT |
| `GET /api/auth/me` | Protected | Return current authenticated user profile |
| `GET /api/events` | Protected | List upcoming events (`?includePast=true` available to Admins) |
| `GET /api/events/search` | Protected | Search by `name`, `venue`, `category`, `startDate`, `endDate`, `minPrice`, `maxPrice` |
| `POST /api/events` | Admin | Create an event with unique `eventCode` |
| `PUT /api/events/:id` | Admin | Update event details (direct `seatsAvailable` edits rejected with `400`) |
| `DELETE /api/events/:id` | Admin | Delete an event (`409 Conflict` if any booking exists) |
| `POST /api/events/:id/add-seats` | Admin | Atomically add seats (`{ "seats": 50 }`) |
| `POST /api/events/:id/book` | Protected | Book tickets (`{ "tickets": 2 }`) inside a locked transaction |
| `GET /api/bookings/me` | Protected | View the logged-in user's bookings with event details |
| `POST /api/bookings/:id/cancel` | Protected (Owner) | Cancel a confirmed booking before event start and restore seats |

---

## Application Screenshots

### Landing Page
![StagePass Landing Page](docs/screenshots/landing.png)

### Sign In
![StagePass Sign In](docs/screenshots/login.png)

### Upcoming Events Dashboard & Search
![StagePass Upcoming Events Dashboard](docs/screenshots/events-dashboard.png)

### My Bookings
![StagePass My Bookings](docs/screenshots/my-bookings.png)

### Admin Studio — Event Inventory
![StagePass Admin Studio](docs/screenshots/admin-studio.png)

---

## Testing & Test Report

Run all backend and frontend tests:

```bash
npm test
npm run test:coverage
```

- **Backend (`apps/api`):** 6 suites, **55 / 55 passed** against real PostgreSQL (`event_booking_test`) — **86.70% line / 97.18% function coverage** (94%–98.5% across `auth`, `events`, and `bookings` modules). Includes parallel concurrency tests for overbooking prevention and duplicate cancellation prevention.
- **Frontend (`apps/web`):** 5 suites, **9 / 9 passed** covering the public landing page, login/register, expired JWT session handling, sold-out/started button guards, live total price calculation, search filtering, cancellation rules, and Admin CRUD + `409` delete conflict handling.

See [TEST_REPORT.md](TEST_REPORT.md) for the full test breakdown and coverage table.

---

## My AI Usage

### Tools Used
- **Google Antigravity (powered by Gemini)** — used interactively across architecture planning, database modeling, backend TDD implementation, frontend UI engineering, live browser verification, and documentation.

### How AI Was Used
1. **Architecture & Planning:** Collaborated with Antigravity to validate stack alignment (Express + TypeScript + PostgreSQL + Drizzle + Vite/React/Tailwind), resolve ambiguities in the specification (strict auth protection on all event routes, seeded admin vs. public user registration, `409 Conflict` delete protection, disallowing direct `seatsAvailable` updates on `PUT /api/events/:id`), and structure a 4-phase implementation plan.
2. **Database Foundation (`packages/db`):** Generated the Drizzle schema, constraints, case-insensitive unique indexes, `numeric(14, 2)` precision on `total_price`, idempotent seed script, and explicit multi-layer safeguards preventing test database truncation against development or production databases.
3. **Backend TDD (`apps/api`):** Followed strict Red-Green-Refactor cycles across 6 vertical feature slices. Antigravity wrote failing Supertest integration tests first, executed them against real PostgreSQL to verify Red, implemented minimal Express/Drizzle code to reach Green, and extracted shared helpers during Refactor — including parallel `Promise.all` concurrency tests verifying `SELECT ... FOR UPDATE` row locking.
4. **Frontend SPA (`apps/web`):** Built the React/Tailwind/shadcn UI wired directly to the live Express API, crafted a flat editorial concert-programme visual system (`Geist` and `Geist Mono` typography on a warm stone `#F7F6F2` / obsidian `#0E0E0F` / signal-orange `#FF4D1C` palette with a poster-scale landing page, interactive thermal box-office receipt, full-bleed venue stage, and ruled schedules/ledgers across Events, My Bookings, and Admin Studio), wrote React Testing Library suites, and executed live browser verification against the running full stack to capture real screenshots.
5. **Verification & Documentation:** Used AI to audit fresh-clone build order, CORS/body-limit configuration, expired JWT handling, and mobile responsiveness, then compile `TEST_REPORT.md` and this `README.md`.

### Reflection on Workflow Impact
Working with an AI coding assistant in structured, manually gated phases significantly accelerated boilerplate setup, edge-case test coverage (such as floating-point cent arithmetic, case-insensitive uniqueness, and concurrent booking/cancellation races), and UI iteration. Reviewing every phase before moving forward caught important practical issues early — including a local Windows port `5432` conflict (resolved by mapping Docker Compose to `5433`), alphabetical workspace build ordering on a fresh clone (fixed by explicitly building `@event-booking/db` first), and Vitest UI timeout sensitivity under load. AI acted as a high-speed pair programmer while keeping architectural decisions, verification standards, and git history disciplined and transparent.
