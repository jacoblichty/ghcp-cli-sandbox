export type GameKey = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'Space' | 'Enter';
export declare class KeyboardInput {
    private pressed;
    private justPressed;
    constructor();
    isHeld(key: GameKey): boolean;
    isJustPressed(key: GameKey): boolean;
    /** Call at the end of each game-tick to clear edge-triggered state. */
    clearFrame(): void;
    destroy(): void;
    private onKeyDown;
    private onKeyUp;
    /** Release all keys when window loses focus to avoid stuck inputs. */
    private onBlur;
}
//# sourceMappingURL=keyboard-input.d.ts.map