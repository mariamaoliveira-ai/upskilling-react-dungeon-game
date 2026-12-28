# Quick Start Guide - Dungeon Deck Sprint 0

## 🚀 Setup Complete!

Your Dungeon Deck project is fully configured and ready for development. All dependencies are installed and all tests pass.

---

## 📋 What's Been Setup

✅ **Frontend (Vite + React)**
- React 18 with Vite build tooling
- Tailwind CSS for styling
- Framer Motion for animations
- Lucide React for icons

✅ **Testing**
- Vitest for unit tests (1/1 passing)
- React Testing Library for component testing
- Cypress for E2E tests

✅ **Docker & DevOps**
- Multi-stage Dockerfile (optimized for production)
- Nginx with SPA routing
- Docker Compose for local orchestration
- GitHub Actions CI/CD pipeline

---

## 🎮 Running the App Locally

### Option 1: Dev Server (Recommended for Development)
```bash
cd frontend
npm run dev
```
Then visit: **http://localhost:5173**

Includes hot reload, so changes appear instantly.

### Option 2: Production Build + Serve
```bash
cd frontend
npm run build
npm run preview
```
Then visit: **http://localhost:5173**

### Option 3: Docker Compose (Full Stack Testing)
```bash
# Requires Docker to be running
docker-compose up --build
```
Then visit: **http://localhost:8080**

Stop with: `docker-compose down`

---

## ✅ Running Tests

### Unit Tests
```bash
cd frontend

# Run once
npm test

# Watch mode (re-run on file changes)
npm run test:watch
```

**Expected Output:**
```
✓ src/App.test.jsx  (1 test)
Test Files  1 passed (1)
Tests  1 passed (1)
```

### E2E Tests (Requires Frontend Running on Port 8080)

**Setup:**
```bash
# Terminal 1: Start frontend on port 8080
docker-compose up --build

# Terminal 2: Run E2E tests
cd e2e
npm run test:e2e        # Headless mode
npm run test:e2e:open   # Interactive Cypress UI
```

**Or test against dev server:**
```bash
# Terminal 1: Start dev server
cd frontend && npm run dev

# Terminal 2: Run E2E tests pointing to dev server
cd e2e
CYPRESS_BASE_URL=http://localhost:5173 npm run test:e2e:open
```

---

## 📁 Project Structure Overview

```
frontend/
├── src/
│   ├── App.jsx              # Main component
│   ├── App.test.jsx         # Unit test
│   ├── data/gameData.js     # Game data placeholder
│   ├── index.css            # Tailwind CSS
│   └── main.jsx             # Entry point
├── Dockerfile               # Production container
├── nginx.conf              # Web server config
└── package.json

e2e/
├── cypress/e2e/smoke.cy.js  # E2E tests
└── cypress.config.js        # Cypress config

docker-compose.yml          # Local orchestration
.github/workflows/ci.yml    # CI/CD pipeline
```

---

## 🔧 Available NPM Commands

### Frontend
```bash
npm run dev          # Start dev server on :5173
npm run build        # Build for production
npm run preview      # Preview production build
npm test             # Run unit tests (once)
npm run test:watch   # Run unit tests (watch mode)
```

### E2E Tests
```bash
npm run test:e2e     # Run tests headless
npm run test:e2e:open # Open interactive Cypress UI
```

---

## 🌐 App Currently Shows

- **Title:** "Dungeon Deck"
- **Tagline:** "Sprint 0 - Project skeleton initialized"
- **Styling:** Dark background (slate-950) with white text
- **Status:** ✅ Ready for feature development

---

## 🧪 CI/CD Pipeline

The GitHub Actions workflow automatically runs when you push to `main`:

1. **Unit Tests** (~1-2 min)
   - Runs all Vitest tests
   - Fails if any test doesn't pass

2. **E2E Tests** (~3-5 min)
   - Builds Docker image
   - Waits for health check
   - Runs Cypress test suite
   - Uploads failure artifacts

**Trigger:** Any push or PR to `main` branch

---

## 📚 Next Steps

1. **Explore the Code:**
   - Review `frontend/src/App.jsx` - the main component
   - Check `frontend/src/App.test.jsx` - example unit test
   - Look at `e2e/cypress/e2e/smoke.cy.js` - example E2E test

2. **Start Developing:**
   - Create new React components in `frontend/src/`
   - Add game logic and state management
   - Write tests for new features

3. **Extend the Game:**
   - Use `frontend/src/data/gameData.js` for game data
   - Implement card components
   - Build battle system
   - Add enemy encounters

---

## 🐛 Troubleshooting

### "Port 5173 already in use"
```bash
# Kill the process and try again
lsof -i :5173
kill -9 <PID>
```

### "Docker daemon not running" (macOS)
```bash
# Start Docker Desktop or Colima
open /Applications/Docker.app
# or
colima start
```

### Tests fail locally but pass in CI
- Ensure you're running the same Node version (20)
- Clear node_modules and reinstall: `rm -rf node_modules && npm ci`
- Check that ports 5173 and 8080 aren't in use

### Cypress can't find the app
- Verify frontend is running: `curl http://localhost:8080`
- Check `CYPRESS_BASE_URL` environment variable
- Ensure Docker Compose health check passes: `docker-compose ps`

---

## 📖 Full Documentation

For complete setup details, see:
- **README.md** - Full project documentation
- **SPRINT_0_SETUP.md** - Verification report and structure details

---

## ✨ You're Ready!

The project skeleton is complete and tested. Start building! 🎮

For questions or issues, refer to the README.md or check the specific config files.
