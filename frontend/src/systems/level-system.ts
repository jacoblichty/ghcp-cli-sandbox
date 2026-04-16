// ============================================================
// Level system — progression and asteroid wave tracking
// ============================================================

import type { GameState } from '../core/types.js';

/**
 * Evaluate level completion.
 * A level is cleared when all asteroids (including fragments) are gone.
 * game-app reads asteroidCleared + asteroids.length === 0 to trigger advance.
 */
export function tickLevelSystem(state: GameState): void {
  if (!state.level.asteroidCleared && state.asteroids.length === 0) {
    state.level.asteroidCleared = true;
  }
}
