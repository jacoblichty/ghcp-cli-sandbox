// ============================================================
// Collision detection primitives (circle-based)
// ============================================================
/** Euclidean distance squared between two points (avoids sqrt). */
export function distSq(a, b) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return dx * dx + dy * dy;
}
/** Returns true when two circles overlap. */
export function circlesOverlap(posA, radiusA, posB, radiusB) {
    const minDist = radiusA + radiusB;
    return distSq(posA, posB) < minDist * minDist;
}
/** Wrap a coordinate value within [0, max). */
export function wrap(value, max) {
    if (value < 0)
        return value + max;
    if (value >= max)
        return value - max;
    return value;
}
//# sourceMappingURL=collision-system.js.map