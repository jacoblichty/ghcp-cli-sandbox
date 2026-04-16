// ============================================================
// Alien behavior system — movement updates
// ============================================================
import { wrap } from './collision-system.js';
/** Advanced aliens steer loosely toward the player. */
export function updateAlienBehavior(state, _fixedDeltaMs, worldWidth, worldHeight) {
    const { ship } = state;
    for (const alien of state.alienShips) {
        if (alien.tier === 'advanced') {
            const dx = ship.position.x - alien.position.x;
            const dy = ship.position.y - alien.position.y;
            const dist = Math.hypot(dx, dy) || 1;
            const steer = 0.015;
            alien.velocity.x += (dx / dist) * steer;
            alien.velocity.y += (dy / dist) * steer;
            // Clamp speed
            const speed = Math.hypot(alien.velocity.x, alien.velocity.y);
            const maxSpeed = 2.2;
            if (speed > maxSpeed) {
                alien.velocity.x = (alien.velocity.x / speed) * maxSpeed;
                alien.velocity.y = (alien.velocity.y / speed) * maxSpeed;
            }
        }
        alien.position.x = wrap(alien.position.x + alien.velocity.x, worldWidth);
        alien.position.y = wrap(alien.position.y + alien.velocity.y, worldHeight);
    }
}
//# sourceMappingURL=alien-behavior-system.js.map