# Research: Canvas Asteroids Game

## Decision 1: TypeScript for game and frontend runtime code
- Decision: Use TypeScript for all gameplay code with ES module output for browser execution.
- Rationale: Strong typing improves reliability for entity state updates, collision logic, and timed spawn systems while keeping browser runtime simple.
- Alternatives considered: Plain JavaScript (faster initial coding but weaker safety for state-heavy logic), framework-heavy setup (unnecessary complexity for canvas game loop).

## Decision 2: Static-first deployment with optional Express static server
- Decision: Produce static frontend assets that run independently; use a minimal Express server only to serve static files in local/dev or basic Node deployment.
- Rationale: Meets static-first constitution requirements and keeps deployment flexible across static hosts and simple server environments.
- Alternatives considered: Server-rendered app (not needed for canvas gameplay), backend game loop authority (out of scope for single-player local simulation).

## Decision 3: No database and in-memory session state only
- Decision: Keep all gameplay/session state in browser memory with reset on new game.
- Rationale: Single-player gameplay does not require persistence and avoiding storage reduces complexity and security footprint.
- Alternatives considered: LocalStorage persistence (possible future enhancement, not needed for current scope), server persistence (violates simplicity and static-first goals).

## Decision 4: Test strategy using unit logic tests plus browser smoke verification
- Decision: Use Vitest for deterministic unit tests (movement, collisions, spawn scheduling) plus browser smoke checks for controls and render loop behavior.
- Rationale: Captures high-value correctness in core simulation while keeping end-to-end overhead low.
- Alternatives considered: Manual-only testing (too fragile), full end-to-end automation suite first (higher cost than needed for current scope).

## Decision 5: Game-loop timing and spawn model
- Decision: Use fixed-step simulation updates with delta-time accumulation and independent spawn schedulers for asteroids and alien ships.
- Rationale: Fixed-step updates improve deterministic behavior for collision and spawn pressure progression.
- Alternatives considered: Variable-step-only updates (less deterministic), frame-count-only spawn timing (less resilient across FPS variation).

## Decision 6: Accessibility and input baseline for canvas gameplay
- Decision: Provide keyboard-first controls with clear focus handling, semantic HTML shell around canvas, and visible game-state feedback.
- Rationale: Canvas alone can hide accessibility affordances; shell UI ensures baseline usability and constitution compliance.
- Alternatives considered: Canvas-only UI without semantic wrappers (poor accessibility), mouse/touch-only controls (does not satisfy keyboard-first requirement).
