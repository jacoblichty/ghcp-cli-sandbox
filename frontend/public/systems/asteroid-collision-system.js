// ============================================================
// Asteroid collision system — projectile vs asteroid
// ============================================================
import { circlesOverlap } from './collision-system.js';
import { splitAsteroid } from '../entities/asteroid.js';
const PROJECTILE_RADIUS = 3;
const SCORE_PER_SIZE = {
    large: 20,
    medium: 50,
    small: 100,
};
export function checkProjectileAsteroidCollisions(state) {
    const survivingProjectiles = new Set(state.projectiles.map((p) => p.id));
    const newFragments = [];
    for (const asteroid of [...state.asteroids]) {
        for (const projectile of state.projectiles) {
            if (!survivingProjectiles.has(projectile.id))
                continue;
            if (circlesOverlap(projectile.position, PROJECTILE_RADIUS, asteroid.position, asteroid.radius)) {
                survivingProjectiles.delete(projectile.id);
                state.asteroids = state.asteroids.filter((a) => a.id !== asteroid.id);
                state.session.score += SCORE_PER_SIZE[asteroid.size] ?? 0;
                newFragments.push(...splitAsteroid(asteroid));
                break;
            }
        }
    }
    state.asteroids.push(...newFragments);
    state.projectiles = state.projectiles.filter((p) => survivingProjectiles.has(p.id));
}
//# sourceMappingURL=asteroid-collision-system.js.map