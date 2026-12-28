# Dungeon Deck

A React-based deck-building dungeon crawler game. Sprint 0 sets up the project skeleton with frontend, E2E testing, Docker, and CI/CD infrastructure.

## Project Structure

```
/
├── frontend/              # Vite + React application
│   ├── src/
│   │   ├── data/         # Game data (cards, enemies, templates)
│   │   ├── App.jsx       # Root component
│   │   ├── App.test.jsx  # Unit tests
│   │   ├── main.jsx      # Entry point
│   │   └── index.css     # Tailwind CSS
│   ├── Dockerfile        # Multi-stage build (Node → Nginx)
│   ├── nginx.conf        # Nginx SPA configuration
│   └── package.json
├── e2e/                  # Cypress E2E tests (separate from frontend)
│   ├── cypress/
│   │   └── e2e/
│   │       └── smoke.cy.js
│   ├── cypress.config.js
│   └── package.json
├── docker-compose.yml    # Docker Compose orchestration
└── .github/workflows/
    └── ci.yml            # GitHub Actions CI pipeline
```

## Quick Start

### 1. Install Dependencies

```bash
# Frontend dependencies
cd frontend
npm install
cd ..

# E2E dependencies
cd e2e
npm install
cd ..
```

### 2. Run Frontend Locally

**Development mode** (with hot reload):
```bash
cd frontend
npm run dev
# Navigate to http://localhost:5173
```

**Production build preview**:
```bash
cd frontend
npm run build
npm run preview
```

### 3. Run Unit Tests

```bash
cd frontend
npm run lint       # Check source files for lint errors
npm test          # Run once
npm run test:watch  # Watch mode
```

The unit test verifies that the app renders the "Dungeon Deck" title.

### 4. Run with Docker Compose

Build and start the frontend container:
```bash
docker compose up --build
# Navigate to http://localhost:8080
```

Stop the containers:
```bash
docker compose down
```

### 5. Run E2E Tests

**Against a running frontend** (via Docker Compose or dev server):
```bash
cd e2e
npm run test:e2e        # Headless mode
npm run test:e2e:open   # Interactive Cypress UI
```

By default, Cypress uses `http://localhost:8080`. To test against the dev server (`http://localhost:5173`), set:
```bash
CYPRESS_BASE_URL=http://localhost:5173 npm run test:e2e:open
```

## CI/CD Pipeline

The GitHub Actions workflow (`.github/workflows/ci.yml`) runs on every push and pull request to `main`:

1. **Unit Tests Job** (`unit-tests`)
   - Checks out code
   - Installs Node 20
   - Runs `npm ci`, `npm run lint`, and `npm test` in `frontend/`

2. **E2E Tests Job** (`e2e-tests`)
   - Runs after unit tests pass
   - Builds and starts the frontend Docker container
   - Waits for health check to confirm readiness
   - Runs Cypress tests from `e2e/`
   - Uploads screenshots/videos on failure
   - Always tears down containers

## Tech Stack

**Frontend:**
- React 19.3.1
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

**Testing:**
- Vitest + React Testing Library (unit tests)
- Cypress (E2E tests)

**DevOps:**
- Docker & Docker Compose
- Nginx (SPA routing)
- GitHub Actions

## Development Workflow

1. **Make changes** in `frontend/src/`
2. **Run unit tests** to verify correctness: `cd frontend && npm test`
3. **Test locally** in dev mode: `npm run dev`
4. **Build and test with Docker**: `docker compose up --build && cd e2e && npm run test:e2e`
5. **Push to main** → CI pipeline automatically verifies everything

## Architecture Notes

- **Frontend & E2E separation**: E2E tests live in a completely separate directory with their own `package.json` and dependencies. This keeps test infrastructure isolated from production code.
- **SPA routing**: The Nginx configuration uses `try_files` to fallback to `index.html`, enabling React Router deep linking without 404 errors.
- **Docker health check**: The Docker Compose service includes a health check to ensure the frontend is fully ready before E2E tests run.
- **Modal portal**: `index.html` includes `<div id="modal-root"></div>` for future React portals (modals, tooltips, etc.).

## Next Steps (Future Sprints)

- Implement game card components and deck management
- Build enemy encounter logic
- Add game state management (Redux, Context API, Zustand, etc.)
- Create battle system mechanics
- Expand E2E tests for game scenarios
- Add accessibility testing
- Performance optimization

## License

MIT
