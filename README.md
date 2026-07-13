# Salih's Calculator

Full-stack calculator (Sezzle take-home): React keypad UI + NestJS REST API. Every `=` hits the backend; advanced ops (power, √, %) sit behind a UI toggle.

**Stack:** Vite + React + TypeScript · NestJS · Docker Compose

## Setup

Requires Node.js 20+ and npm.

```bash
npm install
cp apps/frontend/.env.example apps/frontend/.env
```

`.env` sets `VITE_API_URL` (default `http://localhost:3000`). Skip this copy if you only use Docker — Compose passes `VITE_API_URL` as a frontend build arg, and it is baked into the bundle at image build time.

## Run locally

Two terminals from the repo root:

```bash
npm run backend   # http://localhost:3000
npm run frontend  # http://localhost:5173
```

## Docker

```bash
docker compose up --build
```

- UI: http://localhost:8080  
- API: http://localhost:3000

## API

All routes are `POST`. Binary ops use `{ "a", "b" }`; unary use `{ "a" }`.

| Path | Body |
| --- | --- |
| `/add` `/subtract` `/multiply` `/divide` | `{ "a", "b" }` |
| `/power` | `{ "a", "b" }` (`a ** b`) |
| `/sqrt` `/percentage` | `{ "a" }` (`a / 100` for %) |

```bash
curl -s -X POST http://localhost:3000/add \
  -H 'Content-Type: application/json' \
  -d '{"a":2,"b":3}'
# {"result":5}

curl -s -X POST http://localhost:3000/divide \
  -H 'Content-Type: application/json' \
  -d '{"a":1,"b":0}'
# 400 — division by zero
```

Success: `{ "result": number }` · Errors: Nest HTTP JSON (e.g. 400).

## Design decisions

- **Monorepo** (`apps/frontend`, `apps/backend`) — one install, shared scripts
- **NestJS over Go** — TypeScript end-to-end; assignment allowed any backend
- **One endpoint per op** — simple, explicit REST (no expression parser)
- **All math on the server** — UI only builds operands; `=` calls the API
- **Advanced mode toggle** — power / √ / % hidden until enabled
- **Operator chaining** — pending pair evaluates on the next operator (left-associative); swapping ops while waiting for the right operand does not re-evaluate
- **Unary ops mid-expression** — √ and % apply only to a standalone value; their keys are disabled while a binary expression is pending instead of silently dropping it
- **Percentage** — unary `n / 100`
- **Validation** — `class-validator` + Nest `BadRequestException` for domain errors (div by zero, negative √, etc.)
- **Tests** — Jest (backend service) · Vitest state unit tests (frontend) · coverage via `test:cov` on each workspace
- **No auth / DB** — out of scope for the assignment

## Tests

```bash
npm run backend:test          # Jest unit tests (service)
npm run test:e2e -w backend   # supertest e2e (HTTP + DTO validation)
npm run frontend:test         # Vitest unit tests (calculator state)
```

Coverage reports:

```bash
npm run test:cov -w backend   # apps/backend/coverage
npm run test:cov -w frontend  # apps/frontend/coverage
```

### Coverage summary

Unit tests target the logic layers; UI components and Nest wiring are exercised by the e2e suite and manual testing rather than unit coverage.

| File | Stmts | Branch | Funcs | Lines |
| --- | --- | --- | --- | --- |
| `backend/calculator.service.ts` | 100% | 100% | 100% | 100% |
| `frontend/calculator/state.ts` | 92% | 88% | 100% | 92% |

Backend: 10 unit + 2 e2e tests passing · Frontend: 12 unit tests passing.

## AI / approach

Built with Cursor using an incremental, review-driven workflow. I defined the stack, API shape, and phase order before implementation, then worked through one focused step at a time.

I used design discussions and commands such as `grill-me` to pressure-test consequential decisions, kept implementation requests tightly scoped, and reviewed the app against the assignment requirements before submission.
