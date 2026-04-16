// Projectile entity factory
import type { Projectile } from '../core/types.js';

export const PROJECTILE_SPEED = 8; // pixels per fixed tick
export const PROJECTILE_TTL_MS = 1200;

export function createProjectile(
  x: number,
  y: number,
  rotationDeg: number,
  nowMs: number,
): Projectile {
  const angleRad = (rotationDeg - 90) * (Math.PI / 180);
  return {
    id: crypto.randomUUID(),
    position: { x, y },
    velocity: {
      x: Math.cos(angleRad) * PROJECTILE_SPEED,
      y: Math.sin(angleRad) * PROJECTILE_SPEED,
    },
    spawnedAtMs: nowMs,
    ttlMs: PROJECTILE_TTL_MS,
  };
}
