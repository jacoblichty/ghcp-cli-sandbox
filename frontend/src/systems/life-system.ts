// ============================================================
// Life system — collision detection with hazards, invulnerability
// ============================================================

import type { GameState } from '../core/types.js';
import { circlesOverlap } from './collision-system.js';
import { SHIP_RADIUS } from '../entities/player-ship.js';

const INVULNERABLE_MS = 2_000;

/**
 * Check if the ship overlaps any hazard (asteroid or alien).
 * Returns true if the ship was hit this tick.
 * Skips check when ship is invulnerable.
 */
export function checkShipHazardCollisions(state: GameState, nowMs: number): boolean {
  const { ship } = state;
  if (ship.invulnerableUntilMs !== null && nowMs < ship.invulnerableUntilMs) {
    return false;
  }

  for (const a of state.asteroids) {
    if (circlesOverlap(ship.position, SHIP_RADIUS, a.position, a.radius)) {
      return true;
    }
  }

  for (const alien of state.alienShips) {
    if (circlesOverlap(ship.position, SHIP_RADIUS, alien.position, alien.radius)) {
      return true;
    }
  }

  return false;
}

/**
 * Deduct a life and apply invulnerability window.
 * Call only after checkShipHazardCollisions returns true.
 */
export function updateLifeSystem(state: GameState, nowMs: number): void {
  state.session.livesRemaining = Math.max(0, state.session.livesRemaining - 1);
  state.ship.velocity = { x: 0, y: 0 };
  state.ship.invulnerableUntilMs = nowMs + INVULNERABLE_MS;
}
