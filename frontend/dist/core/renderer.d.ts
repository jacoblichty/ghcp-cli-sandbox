export declare class Renderer {
    private readonly canvas;
    readonly ctx: CanvasRenderingContext2D;
    private resizeObserver;
    constructor(canvas: HTMLCanvasElement);
    get width(): number;
    get height(): number;
    /** Clear the entire canvas for a new frame. */
    clear(): void;
    destroy(): void;
    private resize;
}
//# sourceMappingURL=renderer.d.ts.map