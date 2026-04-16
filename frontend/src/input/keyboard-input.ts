// ============================================================
// Keyboard input manager — safe multi-key state tracking
// ============================================================

export type GameKey =
  | 'ArrowLeft'
  | 'ArrowRight'
  | 'ArrowUp'
  | 'Space'
  | 'Enter';

const TRACKED_KEYS = new Set<string>([
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'Space',
  'Enter',
]);

export class KeyboardInput {
  private pressed = new Set<GameKey>();
  private justPressed = new Set<GameKey>();

  constructor() {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
  }

  isHeld(key: GameKey): boolean {
    return this.pressed.has(key);
  }

  isJustPressed(key: GameKey): boolean {
    return this.justPressed.has(key);
  }

  /** Call at the end of each game-tick to clear edge-triggered state. */
  clearFrame(): void {
    this.justPressed.clear();
  }

  destroy(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (!TRACKED_KEYS.has(e.code)) return;
    e.preventDefault();
    const key = e.code as GameKey;
    if (!this.pressed.has(key)) {
      this.justPressed.add(key);
    }
    this.pressed.add(key);
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    if (!TRACKED_KEYS.has(e.code)) return;
    e.preventDefault();
    this.pressed.delete(e.code as GameKey);
  };

  /** Release all keys when window loses focus to avoid stuck inputs. */
  private onBlur = (): void => {
    this.pressed.clear();
    this.justPressed.clear();
  };
}
