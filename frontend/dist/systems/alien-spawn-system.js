// ============================================================
// Alien spawn system — escalating mid-level spawns
// ============================================================
import { createAlienShip } from '../entities/alien-ship.js';
const MAX_ACTIVE_ALIENS = 3;
export function tickAlienSpawn(state, nowMs, worldWidth, worldHeight) {
    const { level } = state;
    if (nowMs < level.nextAlienSpawnAtMs)
        return;
    if (state.alienShips.length >= MAX_ACTIVE_ALIENS)
        return;
    // Spawn from a random edge
    const edge = Math.floor(Math.random() * 4);
    let x = 0;
    let y = 0;
    switch (edge) {
        case 0:
            x = Math.random() * worldWidth;
            y = 0;
            break;
        case 1:
            x = worldWidth;
            y = Math.random() * worldHeight;
            break;
        case 2:
            x = Math.random() * worldWidth;
            y = worldHeight;
            break;
        default:
            x = 0;
            y = Math.random() * worldHeight;
            break;
    }
    // Advanced aliens appear from level 3 onward
    const tier = state.session.levelNumber >= 3 && Math.random() < 0.4 ? 'advanced' : 'basic';
    state.alienShips.push(createAlienShip(tier, x, y, nowMs));
    // Schedule next spawn with compounding pressure (reduce interval by 10% each spawn)
    level.alienSpawnIntervalMs = Math.max(4_000, level.alienSpawnIntervalMs * 0.9);
    level.nextAlienSpawnAtMs = nowMs + level.alienSpawnIntervalMs;
}
//# sourceMappingURL=alien-spawn-system.js.map