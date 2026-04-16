// Player ship entity factory
import type { PlayerShip } from '../core/types.js';

export const SHIP_RADIUS = 14;

export function createPlayerShipEntity(x: number, y: number): PlayerShip {
  return {
    position: { x, y },
    velocity: { x: 0, y: 0 },
    rotationDeg: 0,
    thrustActive: false,
    turnLeftActive: false,
    turnRightActive: false,
    invulnerableUntilMs: null,
  };
}
