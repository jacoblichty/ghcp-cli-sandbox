// ============================================================
// Keyboard input manager — safe multi-key state tracking
// ============================================================
const TRACKED_KEYS = new Set([
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'Space',
    'Enter',
]);
export class KeyboardInput {
    pressed = new Set();
    justPressed = new Set();
    constructor() {
        window.addEventListener('keydown', this.onKeyDown);
        window.addEventListener('keyup', this.onKeyUp);
        window.addEventListener('blur', this.onBlur);
    }
    isHeld(key) {
        return this.pressed.has(key);
    }
    isJustPressed(key) {
        return this.justPressed.has(key);
    }
    /** Call at the end of each game-tick to clear edge-triggered state. */
    clearFrame() {
        this.justPressed.clear();
    }
    destroy() {
        window.removeEventListener('keydown', this.onKeyDown);
        window.removeEventListener('keyup', this.onKeyUp);
        window.removeEventListener('blur', this.onBlur);
    }
    onKeyDown = (e) => {
        if (!TRACKED_KEYS.has(e.code))
            return;
        e.preventDefault();
        const key = e.code;
        if (!this.pressed.has(key)) {
            this.justPressed.add(key);
        }
        this.pressed.add(key);
    };
    onKeyUp = (e) => {
        if (!TRACKED_KEYS.has(e.code))
            return;
        e.preventDefault();
        this.pressed.delete(e.code);
    };
    /** Release all keys when window loses focus to avoid stuck inputs. */
    onBlur = () => {
        this.pressed.clear();
        this.justPressed.clear();
    };
}
//# sourceMappingURL=keyboard-input.js.map