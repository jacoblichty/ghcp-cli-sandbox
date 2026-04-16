# Quickstart: Canvas Asteroids Game

## Prerequisites
- Node.js 20.x
- npm 10+

## Setup
1. Install dependencies.
2. Build TypeScript assets for the frontend.
3. Start the Express static server.

## Suggested Commands
```bash
# Install all dependencies (from repo root)
npm run install:all

# Build frontend TypeScript and copy assets
npm run build

# Start the Express static server (serves frontend/public/)
npm run start
# Navigate to http://localhost:3000
```

## Development Loop
```bash
npm run dev
```
Expected behavior:
- A browser-accessible page serves the game shell and canvas.
- Arrow keys rotate/thrust the ship.
- A fire control triggers projectiles to destroy asteroids and alien ships.
- Asteroids spawn at level start.
- Alien ships spawn during levels with increasing pressure.

## Manual Verification Checklist
1. Start a new session and verify ship movement with arrow keys.
2. Fire projectiles and verify asteroid collisions.
3. Advance level and verify initial asteroid wave appears immediately.
4. Stay active in-level and verify alien ships begin spawning and increase in frequency.
5. Lose all lives and verify game over appears with restart option.

## Static Hosting Validation
1. Build frontend assets.
2. Serve built assets from any static host (or local static file server).
3. Verify core gameplay works without requiring server-side game logic.
