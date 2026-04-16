// ============================================================
// Player movement system — rotation, thrust, world-wrap
// ============================================================

import type { PlayerShip } from '../core/types.js';
import { wrap } from './collision-system.js';

const ROTATION_SPEED = 4.5; // degrees per fixed tick
const THRUST_FORCE = 0.18;  // acceleration per fixed tick
const DRAG = 0.988;          // velocity multiplier per tick
const MAX_SPEED = 7;

export function updatePlayerMovement(
  ship: PlayerShip,
  _fixedDeltaMs: number,
  worldWidth: number,
  worldHeight: number,
): void {
  if (ship.turnLeftActive) ship.rotationDeg -= ROTATION_SPEED;
  if (ship.turnRightActive) ship.rotationDeg += ROTATION_SPEED;
  ship.rotationDeg = ((ship.rotationDeg % 360) + 360) % 360;

  if (ship.thrustActive) {
    const rad = (ship.rotationDeg - 90) * (Math.PI / 180);
    ship.velocity.x += Math.cos(rad) * THRUST_FORCE;
    ship.velocity.y += Math.sin(rad) * THRUST_FORCE;
  }

  // Clamp speed
  const speed = Math.hypot(ship.velocity.x, ship.velocity.y);
  if (speed > MAX_SPEED) {
    const scale = MAX_SPEED / speed;
    ship.velocity.x *= scale;
    ship.velocity.y *= scale;
  }

  // Apply drag
  ship.velocity.x *= DRAG;
  ship.velocity.y *= DRAG;

  // Move and wrap
  ship.position.x = wrap(ship.position.x + ship.velocity.x, worldWidth);
  ship.position.y = wrap(ship.position.y + ship.velocity.y, worldHeight);
}
