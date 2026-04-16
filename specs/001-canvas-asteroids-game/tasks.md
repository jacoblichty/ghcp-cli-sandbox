# Tasks: Canvas Asteroids Game

**Input**: Design documents from `/specs/001-canvas-asteroids-game/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: No mandatory automated test tasks were requested in the specification; this task list focuses on implementation and manual independent-test criteria per story.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and static web delivery scaffolding

- [x] T001 Initialize frontend TypeScript project configuration in frontend/package.json and frontend/tsconfig.json
- [x] T002 Initialize backend Express static server project in backend/package.json and backend/src/server.ts
- [x] T003 [P] Create static app shell files in frontend/public/index.html and frontend/public/assets/styles.css
- [x] T004 [P] Create frontend source entrypoint scaffolding in frontend/src/main.ts and frontend/src/core/game-app.ts

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core runtime architecture required before implementing user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Define shared game domain types in frontend/src/core/types.ts
- [x] T006 Implement fixed-step game loop timing core in frontend/src/core/game-loop.ts
- [x] T007 [P] Implement keyboard input manager with focus-safe key state handling in frontend/src/input/keyboard-input.ts
- [x] T008 [P] Implement game session and level state initialization in frontend/src/core/session-state.ts
- [x] T009 Implement common collision primitives and utilities in frontend/src/systems/collision-system.ts
- [x] T010 Implement canvas renderer bootstrap and resize handling in frontend/src/core/renderer.ts
- [x] T011 Implement central game state machine transitions in frontend/src/core/game-app.ts
- [x] T012 Wire app startup and animation loop integration in frontend/src/main.ts

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Pilot the spaceship and survive (Priority: P1) 🎯 MVP

**Goal**: Deliver controllable spaceship movement, firing, life loss, and game-over/restart loop

**Independent Test**: Start a session, steer and thrust with arrow keys, fire shots, take collision damage, and confirm life loss plus restart flow works without asteroid progression.

### Implementation for User Story 1

- [x] T013 [P] [US1] Create player ship entity model in frontend/src/entities/player-ship.ts
- [x] T014 [P] [US1] Create projectile entity model with lifetime fields in frontend/src/entities/projectile.ts
- [x] T015 [US1] Implement ship rotation and thrust update system in frontend/src/systems/player-movement-system.ts
- [x] T016 [US1] Implement firing system with Space input and cooldown in frontend/src/systems/weapon-system.ts
- [x] T017 [US1] Implement life-loss and invulnerability window resolution in frontend/src/systems/life-system.ts
- [x] T018 [US1] Implement session overlays for ready/running/game-over states in frontend/src/ui/session-overlay.ts
- [x] T019 [US1] Implement HUD lives and game-event feedback rendering in frontend/src/ui/hud.ts
- [x] T020 [US1] Integrate US1 systems into the main loop and state machine in frontend/src/core/game-app.ts

**Checkpoint**: User Story 1 is fully functional and independently testable

---

## Phase 4: User Story 2 - Clear level-start asteroid waves (Priority: P2)

**Goal**: Spawn asteroid waves at each level start and scale challenge across progression

**Independent Test**: Start and clear a level, verify immediate asteroid wave presence on new level start, and confirm next level wave is more challenging.

### Implementation for User Story 2

- [x] T021 [P] [US2] Create asteroid entity model and size variants in frontend/src/entities/asteroid.ts
- [x] T022 [US2] Implement level-start asteroid wave generator in frontend/src/systems/asteroid-spawn-system.ts
- [x] T023 [US2] Implement projectile-to-asteroid collision handling in frontend/src/systems/asteroid-collision-system.ts
- [x] T024 [US2] Implement level progression and asteroid difficulty scaling rules in frontend/src/systems/level-system.ts
- [x] T025 [US2] Add level transition messaging for asteroid-wave progression in frontend/src/ui/hud.ts
- [x] T026 [US2] Integrate asteroid and level systems into runtime orchestration in frontend/src/core/game-app.ts

**Checkpoint**: User Stories 1 and 2 are independently functional

---

## Phase 5: User Story 3 - React to mid-level alien threats (Priority: P3)

**Goal**: Spawn alien ships during active levels with increasing spawn pressure

**Independent Test**: Stay active in-level for several spawn intervals, verify alien appearances mid-level, and verify spawn intervals tighten over time.

### Implementation for User Story 3

- [x] T027 [P] [US3] Create alien ship entity model in frontend/src/entities/alien-ship.ts
- [x] T028 [US3] Implement mid-level alien spawn scheduler with escalating frequency in frontend/src/systems/alien-spawn-system.ts
- [x] T029 [US3] Implement alien movement and behavior updates in frontend/src/systems/alien-behavior-system.ts
- [x] T030 [US3] Implement ship/alien and projectile/alien collision outcomes in frontend/src/systems/alien-collision-system.ts
- [x] T031 [US3] Add alien-spawn escalation feedback in HUD updates in frontend/src/ui/hud.ts
- [x] T032 [US3] Integrate alien systems into main runtime orchestration in frontend/src/core/game-app.ts

**Checkpoint**: All user stories are now independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final quality improvements across the full feature set

- [x] T033 [P] Add semantic page landmarks and keyboard-help text in frontend/public/index.html
- [x] T034 [P] Optimize static asset loading and script delivery settings in frontend/public/index.html and backend/src/server.ts
- [x] T035 [P] Document manual smoke verification scenarios in frontend/tests/manual/smoke-checklist.md
- [x] T036 Validate quickstart run flow and update command notes in specs/001-canvas-asteroids-game/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies, can start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 and blocks all user story implementation
- **Phase 3 (US1)**: Depends on Phase 2 completion
- **Phase 4 (US2)**: Depends on Phase 2 completion; integrates safely after US1 runtime loop is in place
- **Phase 5 (US3)**: Depends on Phase 2 completion; best delivered after US2 hazard pipeline
- **Phase 6 (Polish)**: Depends on completed user stories

### User Story Completion Order

- **US1 (P1)** -> **US2 (P2)** -> **US3 (P3)**

### Within Each User Story

- Entity/model tasks first
- System logic tasks second
- UI feedback tasks next
- Runtime integration task last

---

## Parallel Execution Examples

### User Story 1

- Run T013 and T014 in parallel (separate entity files)
- After both complete, continue with T015, T016, T017 in sequence as they depend on shared runtime behavior

### User Story 2

- Start T021 in parallel with any remaining non-conflicting US1 UI task work
- Complete T022 and T023 in parallel only after T021, then merge through T024 and T026

### User Story 3

- Run T027 in parallel with setup for T028
- Complete T029 and T030 in parallel after T028 when entity contracts are fixed

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Finish Phase 1 and Phase 2
2. Deliver Phase 3 (US1)
3. Validate US1 independent test criteria
4. Demo as MVP

### Incremental Delivery

1. Deliver US1 for core playable loop
2. Add US2 for level-start asteroid progression
3. Add US3 for escalating alien pressure
4. Perform polish and quickstart validation

### Parallel Team Strategy

1. One developer drives foundational runtime tasks (T005-T012)
2. Another developer can prepare isolated entity/model tasks once foundational contracts stabilize
3. Rejoin on integration tasks in frontend/src/core/game-app.ts

---

## Notes

- [P] tasks are designed for different files with no direct dependency conflicts
- [US1], [US2], [US3] labels preserve traceability to the specification stories
- Each story includes an independent test criterion to allow incremental validation
- This plan intentionally avoids mandatory automated test-writing tasks because the specification did not require TDD
