// ============================================================
// Fixed-step game loop with delta-time accumulation
// ============================================================

export type UpdateFn = (fixedDeltaMs: number) => void;
export type DrawFn = (interpolation: number) => void;

const FIXED_STEP_MS = 1000 / 60; // 60 Hz physics tick
const MAX_ACCUMULATED_MS = FIXED_STEP_MS * 8; // avoid death spiral

export class GameLoop {
  private rafId: number | null = null;
  private lastMs: number | null = null;
  private accumulated = 0;
  private running = false;

  constructor(
    private readonly update: UpdateFn,
    private readonly draw: DrawFn,
  ) {}

  start(): void {
    if (this.running) return;
    this.running = true;
    this.rafId = requestAnimationFrame((ts) => this.tick(ts));
  }

  stop(): void {
    this.running = false;
    this.lastMs = null;
    this.accumulated = 0;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private tick(nowMs: number): void {
    if (!this.running) return;

    if (this.lastMs === null) {
      this.lastMs = nowMs;
    }

    let frameMs = nowMs - this.lastMs;
    this.lastMs = nowMs;

    // Clamp to prevent spiral of death after tab becomes active again
    if (frameMs > MAX_ACCUMULATED_MS) frameMs = MAX_ACCUMULATED_MS;

    this.accumulated += frameMs;

    while (this.accumulated >= FIXED_STEP_MS) {
      this.update(FIXED_STEP_MS);
      this.accumulated -= FIXED_STEP_MS;
    }

    this.draw(this.accumulated / FIXED_STEP_MS);

    this.rafId = requestAnimationFrame((ts) => this.tick(ts));
  }
}
