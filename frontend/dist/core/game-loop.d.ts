export type UpdateFn = (fixedDeltaMs: number) => void;
export type DrawFn = (interpolation: number) => void;
export declare class GameLoop {
    private readonly update;
    private readonly draw;
    private rafId;
    private lastMs;
    private accumulated;
    private running;
    constructor(update: UpdateFn, draw: DrawFn);
    start(): void;
    stop(): void;
    private tick;
}
//# sourceMappingURL=game-loop.d.ts.map