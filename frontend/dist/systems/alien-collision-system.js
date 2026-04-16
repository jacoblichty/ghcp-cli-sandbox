// ============================================================
// Alien collision system — projectile vs alien, alien vs ship handled in life-system
// ============================================================
import { circlesOverlap } from './collision-system.js';
const PROJECTILE_RADIUS = 3;
const ALIEN_SCORE = {
    basic: 200,
    advanced: 500,
};
export function checkAlienCollisions(state, _nowMs) {
    const survivingProjectiles = new Set(state.projectiles.map((p) => p.id));
    for (const alien of [...state.alienShips]) {
        for (const projectile of state.projectiles) {
            if (!survivingProjectiles.has(projectile.id))
                continue;
            if (circlesOverlap(projectile.position, PROJECTILE_RADIUS, alien.position, alien.radius)) {
                survivingProjectiles.delete(projectile.id);
                state.alienShips = state.alienShips.filter((a) => a.id !== alien.id);
                state.session.score += ALIEN_SCORE[alien.tier] ?? 0;
                break;
            }
        }
    }
    state.projectiles = state.projectiles.filter((p) => survivingProjectiles.has(p.id));
}
//# sourceMappingURL=alien-collision-system.js.map