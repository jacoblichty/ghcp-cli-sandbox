// ============================================================
// Collision detection primitives (circle-based)
// ============================================================

import type { Vec2 } from '../core/types.js';

/** Euclidean distance squared between two points (avoids sqrt). */
export function distSq(a: Vec2, b: Vec2): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return dx * dx + dy * dy;
}

/** Returns true when two circles overlap. */
export function circlesOverlap(
  posA: Vec2,
  radiusA: number,
  posB: Vec2,
  radiusB: number,
): boolean {
  const minDist = radiusA + radiusB;
  return distSq(posA, posB) < minDist * minDist;
}

/** Wrap a coordinate value within [0, max). */
export function wrap(value: number, max: number): number {
  if (value < 0) return value + max;
  if (value >= max) return value - max;
  return value;
}
