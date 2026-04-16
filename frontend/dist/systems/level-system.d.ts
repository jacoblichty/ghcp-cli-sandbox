import type { GameState } from '../core/types.js';
/**
 * Evaluate level completion.
 * A level is cleared when all asteroids (including fragments) are gone.
 * game-app reads asteroidCleared + asteroids.length === 0 to trigger advance.
 */
export declare function tickLevelSystem(state: GameState): void;
//# sourceMappingURL=level-system.d.ts.map