import type { Asteroid, AsteroidSize } from '../core/types.js';
export declare const ASTEROID_RADIUS: Record<AsteroidSize, number>;
export declare function createAsteroid(size: AsteroidSize, x: number, y: number, levelOrigin: number, seed: number): Asteroid;
/** Split a destroyed asteroid into smaller fragments. */
export declare function splitAsteroid(a: Asteroid): Asteroid[];
/** Wraps asteroid position to stay within playfield bounds. */
export declare function wrapAsteroid(a: Asteroid, width: number, height: number): void;
//# sourceMappingURL=asteroid.d.ts.map