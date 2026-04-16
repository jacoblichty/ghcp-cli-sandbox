export const ALIEN_RADIUS = {
    basic: 18,
    advanced: 14,
};
export function createAlienShip(tier, x, y, nowMs) {
    const speed = tier === 'advanced' ? 1.8 : 1.2;
    const angle = Math.random() * Math.PI * 2;
    return {
        id: crypto.randomUUID(),
        tier,
        position: { x, y },
        velocity: { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed },
        spawnedAtMs: nowMs,
        behaviorSeed: Math.floor(Math.random() * 10_000),
        radius: ALIEN_RADIUS[tier],
    };
}
//# sourceMappingURL=alien-ship.js.map