export declare class GameApp {
    private renderer;
    private loop;
    private input;
    private overlay;
    private hud;
    private state;
    private nowMs;
    constructor(canvas: HTMLCanvasElement);
    start(): void;
    private buildInitialState;
    private resetForNewGame;
    private advanceLevel;
    private transitionTo;
    private update;
    private draw;
}
//# sourceMappingURL=game-app.d.ts.map