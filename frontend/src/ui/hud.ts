// ============================================================
// HUD — lives, score, and level display
// ============================================================

import type { GameSession } from '../core/types.js';

const LIFE_SYMBOL = '●';

export class HUD {
  private livesEl: HTMLElement;
  private scoreEl: HTMLElement;
  private levelEl: HTMLElement;

  constructor() {
    this.livesEl = document.getElementById('hud-lives')!;
    this.scoreEl = document.getElementById('hud-score')!;
    this.levelEl = document.getElementById('hud-level')!;
  }

  update(session: GameSession, _width: number, _height: number): void {
    this.livesEl.textContent = LIFE_SYMBOL.repeat(Math.max(0, session.livesRemaining));
    this.livesEl.setAttribute('aria-label', `Lives remaining: ${session.livesRemaining}`);

    this.scoreEl.textContent = String(session.score);
    this.scoreEl.setAttribute('aria-label', `Score: ${session.score}`);

    this.levelEl.textContent = `Level ${session.levelNumber}`;
  }
}
