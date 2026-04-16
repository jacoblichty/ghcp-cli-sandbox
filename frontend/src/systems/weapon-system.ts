// ============================================================
// Weapon system — firing, projectile lifetime
// ============================================================

import type { GameState } from '../core/types.js';
import type { KeyboardInput } from '../input/keyboard-input.js';
import { createProjectile } from '../entities/projectile.js';
import { SHIP_RADIUS } from '../entities/player-ship.js';
import { wrap } from './collision-system.js';

const FIRE_COOLDOWN_MS = 250;
let lastFireMs = -FIRE_COOLDOWN_MS;

export function updateWeapon(
  state: GameState,
  input: KeyboardInput,
  nowMs: number,
): void {
  if (input.isJustPressed('Space') && nowMs - lastFireMs >= FIRE_COOLDOWN_MS) {
    lastFireMs = nowMs;
    const { ship } = state;
    const rad = (ship.rotationDeg - 90) * (Math.PI / 180);
    const spawnX = ship.position.x + Math.cos(rad) * (SHIP_RADIUS + 4);
    const spawnY = ship.position.y + Math.sin(rad) * (SHIP_RADIUS + 4);
    state.projectiles.push(createProjectile(spawnX, spawnY, ship.rotationDeg, nowMs));
  }
}

export function updateProjectiles(
  state: GameState,
  nowMs: number,
  worldWidth: number,
  worldHeight: number,
): void {
  // Remove expired projectiles
  state.projectiles = state.projectiles.filter(
    (p) => nowMs - p.spawnedAtMs < p.ttlMs,
  );

  // Move and wrap remaining projectiles
  for (const p of state.projectiles) {
    p.position.x = wrap(p.position.x + p.velocity.x, worldWidth);
    p.position.y = wrap(p.position.y + p.velocity.y, worldHeight);
  }
}
