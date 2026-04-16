// ============================================================
// Asteroid spawn system — level-start wave generation
// ============================================================
import { createAsteroid } from '../entities/asteroid.js';
/** Safe spawn margin so asteroids never appear directly on the ship. */
const SAFE_CENTER_RADIUS = 120;
export function spawnAsteroidWave(level, worldWidth, worldHeight) {
    const asteroids = [];
    const cx = worldWidth / 2;
    const cy = worldHeight / 2;
    for (let i = 0; i < level.asteroidSpawnCount; i++) {
        let x;
        let y;
        do {
            x = Math.random() * worldWidth;
            y = Math.random() * worldHeight;
        } while (Math.hypot(x - cx, y - cy) < SAFE_CENTER_RADIUS);
        asteroids.push(createAsteroid('large', x, y, level.levelNumber, i));
    }
    return asteroids;
}
//# sourceMappingURL=asteroid-spawn-system.js.map