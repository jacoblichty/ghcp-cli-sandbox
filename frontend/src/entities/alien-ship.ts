// AlienShip entity factory
import type { AlienShip, AlienTier } from '../core/types.js';

export const ALIEN_RADIUS: Record<AlienTier, number> = {
  basic: 18,
  advanced: 14,
};

export function createAlienShip(
  tier: AlienTier,
  x: number,
  y: number,
  nowMs: number,
): AlienShip {
  const speed = tier === 'advanced' ? 1.8 : 1.2;
  const angle = Math.random() * Math.PI * 2;
  return {
    id: crypto.randomUUID(),
    tier,
    position: { x, y },
    velocity: { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed },
    spawnedAtMs: nowMs,
    behaviorSeed: Math.floor(Math.random() * 10_000),
    radius: ALIEN_RADIUS[tier],
  };
}
