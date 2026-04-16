// ============================================================
// Asteroid spawn system — level-start wave generation
// ============================================================

import type { LevelState, Asteroid } from '../core/types.js';
import { createAsteroid } from '../entities/asteroid.js';

/** Safe spawn margin so asteroids never appear directly on the ship. */
const SAFE_CENTER_RADIUS = 120;

export function spawnAsteroidWave(
  level: LevelState,
  worldWidth: number,
  worldHeight: number,
): Asteroid[] {
  const asteroids: Asteroid[] = [];
  const cx = worldWidth / 2;
  const cy = worldHeight / 2;

  for (let i = 0; i < level.asteroidSpawnCount; i++) {
    let x: number;
    let y: number;
    do {
      x = Math.random() * worldWidth;
      y = Math.random() * worldHeight;
    } while (Math.hypot(x - cx, y - cy) < SAFE_CENTER_RADIUS);

    asteroids.push(createAsteroid('large', x, y, level.levelNumber, i));
  }

  return asteroids;
}
