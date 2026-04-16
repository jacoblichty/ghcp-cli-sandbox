// ============================================================
// Game session and level state factory / initialisation
// ============================================================

import type { GameSession, LevelState, PlayerShip } from './types.js';

const STARTING_LIVES = 3;
const BASE_ASTEROID_COUNT = 4;
const BASE_ALIEN_INTERVAL_MS = 20_000;

export function createGameSession(id?: string): GameSession {
  return {
    id: id ?? crypto.randomUUID(),
    status: 'ready',
    levelNumber: 1,
    score: 0,
    livesRemaining: STARTING_LIVES,
    startedAtMs: 0,
    elapsedMs: 0,
  };
}

export function createPlayerShip(canvasWidth: number, canvasHeight: number): PlayerShip {
  return {
    position: { x: canvasWidth / 2, y: canvasHeight / 2 },
    velocity: { x: 0, y: 0 },
    rotationDeg: 0,
    thrustActive: false,
    turnLeftActive: false,
    turnRightActive: false,
    invulnerableUntilMs: null,
  };
}

export function createLevelState(levelNumber: number, nowMs: number): LevelState {
  // Asteroid count increases by 1 per level; alien interval decreases by 1 s per level (min 6 s)
  const asteroidSpawnCount = BASE_ASTEROID_COUNT + (levelNumber - 1);
  const alienSpawnIntervalMs = Math.max(
    6_000,
    BASE_ALIEN_INTERVAL_MS - (levelNumber - 1) * 1_000,
  );

  return {
    levelNumber,
    asteroidSpawnCount,
    asteroidCleared: false,
    alienSpawnIntervalMs,
    nextAlienSpawnAtMs: nowMs + alienSpawnIntervalMs,
  };
}
