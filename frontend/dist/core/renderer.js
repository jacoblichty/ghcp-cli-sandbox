// ============================================================
// Canvas renderer — bootstrap, resize handling, and draw helpers
// ============================================================
export class Renderer {
    canvas;
    ctx;
    resizeObserver;
    constructor(canvas) {
        this.canvas = canvas;
        const ctx = canvas.getContext('2d');
        if (!ctx)
            throw new Error('Canvas 2D context unavailable');
        this.ctx = ctx;
        this.resizeObserver = new ResizeObserver(() => this.resize());
        this.resizeObserver.observe(canvas.parentElement ?? canvas);
        this.resize();
    }
    get width() { return this.canvas.width; }
    get height() { return this.canvas.height; }
    /** Clear the entire canvas for a new frame. */
    clear() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.width, this.height);
    }
    destroy() {
        this.resizeObserver.disconnect();
    }
    resize() {
        const parent = this.canvas.parentElement;
        if (!parent)
            return;
        this.canvas.width = parent.clientWidth;
        this.canvas.height = parent.clientHeight;
    }
}
//# sourceMappingURL=renderer.js.map