# AI Session Prompts — StagePass (Event Ticket Booking System)

- **AI Tool:** Google Antigravity (powered by Gemini & Claude)
- **Repository:** `event-booking-system`
- **Workflow:** Phased, manually gated development (Planning → Phase 0 DB Foundation → Phase 1 Backend TDD → Phase 2 Frontend SPA → Phase 3 Verification & Docs → UI/UX Design Iterations)

---

## 1. Initial Architecture & Implementation Planning

> Thoroughly review the Event Ticket Booking System assessment requirements. We will implement this project incrementally in well-defined phases, with a manual review and approval after each phase.
>
> Before writing any code, prepare a detailed implementation plan covering:
> - Proposed technology stack and its rationale (normal monorepo hierarchy: `apps/api`, `apps/web`, `packages/db` using npm workspaces).
> - Project structure and architectural decisions.
> - Database schema, relationships, constraints, and indexes.
> - API endpoints, authentication, authorization, validation, and business logic.
> - Transaction handling, concurrency, and data consistency.
> - Frontend pages, components, and user flows.
> - Testing strategy and TDD workflow.
> - Phase-wise implementation breakdown with clear completion criteria.
>
> Identify any ambiguous or unspecified requirements and propose sensible decisions for them. Do not write code, install dependencies, scaffold the project, or make commits yet. Wait for review and explicit approval.

---

## 2. Locking Stack, Business Decisions & Finalizing Plan

> **1. Stack**
> - Frontend: Vite + React + TypeScript + Tailwind + shadcn/ui.
> - Backend: Express + TypeScript.
> - Database: PostgreSQL via Docker Compose, with separate development and test databases.
> - ORM: Drizzle.
> - Testing: Vitest + Supertest.
> - Monorepo: `apps/web`, `apps/api`, `packages/db`.
>
> **2. Git & TDD**
> - Maintain genuine Red-Green-Refactor checkpoints with concise, descriptive commit messages and AI co-authorship trailers.
>
> **3. Business Decisions**
> - Admin: Seed an admin account. Public registration must only create regular users (`USER`).
> - Authentication: Protect all event and booking endpoints with JWT.
> - Deletion: Reject deletion with `409 Conflict` if the event has any existing bookings to preserve booking history.
> - Past events: Reject booking or cancellation once an event's start time has passed.
>
> **4. Scope**
> - Keep everything production-ready without introducing unnecessary abstractions, dependencies, or out-of-scope features.
>
> Prepare the complete implementation plan before starting implementation.

---

## 3. Phase 0 — Database & Project Foundation

> The implementation plan is approved. Make these adjustments before proceeding:
> - Remove direct modification of `seatsAvailable` through the event update endpoint (`PUT /api/events/:id`). Initial seats are configured during creation, and subsequent additions go through the dedicated `add-seats` endpoint.
> - Ensure `total_price` has sufficient database precision (`numeric(14, 2)`) to accommodate ticket price multiplied by ticket count.
> - Add explicit safeguards preventing test database cleanup or truncation from running against development or production databases.
>
> Start implementing **Phase 0 — Database & Project Foundation** only. Verify migrations, seed data, and test-DB safety guards before proceeding.

---

## 4. Phase 0 — Logical Git Commits

> Phase 0 is approved. Inspect the working tree and group the completed Phase 0 changes into logical, self-contained commits (monorepo initialization, Postgres Docker configuration, Drizzle schema and initial migration, DB client/migration utilities, idempotent development seed, and test database safety guards) with AI co-authorship attribution.

---

## 5. Phase 1 — Backend API (Strict TDD)

> Phase 0 is approved and locked in. Proceed with **Phase 1 — Backend API**, strictly following the approved implementation plan:
> - Implement each of the six backend slices in order (Auth, Events List/Create, Events Search, Admin Update/Delete/Add-Seats, Transactional Bookings + Concurrency, Cancellations + Concurrency).
> - Follow genuine Red-Green-Refactor cycles: write and execute failing tests before implementing the corresponding functionality, committing meaningful Red, Green, and Refactor checkpoints separately.
> - Use the real PostgreSQL test database for integration tests.
> - Ensure all business rules, authorization checks, transactional guarantees (`SELECT ... FOR UPDATE`), concurrency scenarios, and error responses are properly tested.

---

## 6. Phase 2 — Frontend Application

> Phase 1 is approved and locked in. Proceed with **Phase 2 — Frontend Application**:
> - Implement all required user and admin interfaces (registration, login, upcoming events dashboard, search & filter, ticket booking dialog, My Bookings with cancellation, Admin Studio CRUD & add seats).
> - Integrate exclusively with the live backend API — no mock data or placeholder functionality.
> - Focus on a cohesive, responsive, accessible ticket-booking experience with proper loading, empty, error, and success states.
> - Follow TDD for key frontend flows and verify all user and admin workflows end-to-end against the running backend and PostgreSQL database.

---

## 7. Phase 3 — Final Verification & Documentation

> Phase 2 is approved and locked in. Proceed with **Phase 3 — Final Verification & Documentation**:
> - Cross-check the entire application against every requirement in the assessment.
> - Run the complete backend and frontend test suites, coverage reports, typechecks, and production builds.
> - Verify remaining flows including new user registration, expired JWT handling, past-event restrictions, fresh-clone build order, and mobile responsiveness.
> - Generate `TEST_REPORT.md` and complete a comprehensive `README.md` with project overview, stack, local setup instructions, environment variables, seeded demo credentials, live application screenshots, and the mandatory `"My AI Usage"` section.

---

## 8. Landing Page & Design Engineering Iterations

> Build a dedicated public landing page for StagePass and iterate on typography, visual hierarchy, and motion using design engineering best practices (`pbakaus/impeccable`, `emilkowalski/skills`, `Leonxlnx/taste-skill`, `heydamir/unslop`, plus motion and layout hardening principles):
> - Adopt `Geist` and `Geist Mono` typography with a cohesive warm stone (`#F7F6F2`), obsidian (`#0E0E0F`), and Signal Orange (`#FF4D1C`) palette and art-directed architectural venue photography.
> - Add `<300ms` ease-out motion tokens, directional skeleton shimmers, smooth CSS panel reveals, and text/overflow hardening (`line-clamp`, `truncate`, responsive alignment) across desktop (`1280×800`) and mobile (`390×844`).
> - Eliminate repetitive SaaS card grids, tinted pill badges, and generic UI boilerplate across both the landing page and internal app views — redesigning Upcoming Events, My Bookings, and Admin Studio as clean ruled editorial schedules/ledgers, and crafting a poster-scale landing page with a ruled programme, interactive thermal box-office receipt, full-bleed dark venue stage, and live organizer inventory ledger.
> - Re-run all frontend tests and production builds, verify live in the browser with zero console/network errors, refresh documentation screenshots, and push to `main`.
