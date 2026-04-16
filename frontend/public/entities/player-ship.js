export const SHIP_RADIUS = 14;
export function createPlayerShipEntity(x, y) {
    return {
        position: { x, y },
        velocity: { x: 0, y: 0 },
        rotationDeg: 0,
        thrustActive: false,
        turnLeftActive: false,
        turnRightActive: false,
        invulnerableUntilMs: null,
    };
}
//# sourceMappingURL=player-ship.js.map