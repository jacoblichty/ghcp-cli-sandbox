// Asteroid entity factory
import type { Asteroid, AsteroidSize } from '../core/types.js';
import { wrap } from '../systems/collision-system.js';

export const ASTEROID_RADIUS: Record<AsteroidSize, number> = {
  large: 40,
  medium: 22,
  small: 11,
};

const ASTEROID_SPEED: Record<AsteroidSize, number> = {
  large: 0.8,
  medium: 1.4,
  small: 2.0,
};

export function createAsteroid(
  size: AsteroidSize,
  x: number,
  y: number,
  levelOrigin: number,
  seed: number,
): Asteroid {
  const angle = Math.random() * Math.PI * 2;
  const speed = ASTEROID_SPEED[size] * (0.8 + Math.random() * 0.4);
  return {
    id: crypto.randomUUID(),
    size,
    position: { x, y },
    velocity: { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed },
    rotationDeg: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 2,
    levelOrigin,
    radius: ASTEROID_RADIUS[size],
    behaviorSeed: seed,
  };
}

/** Split a destroyed asteroid into smaller fragments. */
export function splitAsteroid(a: Asteroid): Asteroid[] {
  if (a.size === 'small') return [];
  const nextSize: AsteroidSize = a.size === 'large' ? 'medium' : 'small';
  return [
    createAsteroid(nextSize, a.position.x, a.position.y, a.levelOrigin, Math.floor(Math.random() * 100)),
    createAsteroid(nextSize, a.position.x, a.position.y, a.levelOrigin, Math.floor(Math.random() * 100)),
  ];
}

/** Wraps asteroid position to stay within playfield bounds. */
export function wrapAsteroid(a: Asteroid, width: number, height: number): void {
  a.position.x = wrap(a.position.x, width);
  a.position.y = wrap(a.position.y, height);
}
