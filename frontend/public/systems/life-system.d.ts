import type { GameState } from '../core/types.js';
/**
 * Check if the ship overlaps any hazard (asteroid or alien).
 * Returns true if the ship was hit this tick.
 * Skips check when ship is invulnerable.
 */
export declare function checkShipHazardCollisions(state: GameState, nowMs: number): boolean;
/**
 * Deduct a life and apply invulnerability window.
 * Call only after checkShipHazardCollisions returns true.
 */
export declare function updateLifeSystem(state: GameState, nowMs: number): void;
//# sourceMappingURL=life-system.d.ts.map