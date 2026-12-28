# Agent Guide

## Project

- `frontend/` contains the Vite + React app; application code and unit tests are in `frontend/src/`.
- `e2e/` contains Cypress end-to-end tests and has its own dependencies.
- `docker-compose.yml` runs the frontend on port 8080.

## Useful Commands

Run frontend commands from `frontend/`:

- `npm run dev` — start the development server.
- `npm run lint` — lint source files.
- `npm test` — run unit tests.
- `npm run build` — create a production build.

Run E2E tests from `e2e/` with the app running:

- `npm run test:e2e` — run Cypress headlessly.

## Guidelines

- Keep changes focused and follow existing React and JavaScript patterns.
- Add or update tests when changing behavior.
- Use the TDD Coach skill when designing or reviewing tests; keep them behavior-focused and follow existing project conventions.
- Run the relevant lint, test, or build command before finishing.
