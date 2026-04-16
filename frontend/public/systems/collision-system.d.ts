import type { Vec2 } from '../core/types.js';
/** Euclidean distance squared between two points (avoids sqrt). */
export declare function distSq(a: Vec2, b: Vec2): number;
/** Returns true when two circles overlap. */
export declare function circlesOverlap(posA: Vec2, radiusA: number, posB: Vec2, radiusB: number): boolean;
/** Wrap a coordinate value within [0, max). */
export declare function wrap(value: number, max: number): number;
//# sourceMappingURL=collision-system.d.ts.map