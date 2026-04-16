// ============================================================
// HUD — lives, score, and level display
// ============================================================
const LIFE_SYMBOL = '●';
export class HUD {
    livesEl;
    scoreEl;
    levelEl;
    constructor() {
        this.livesEl = document.getElementById('hud-lives');
        this.scoreEl = document.getElementById('hud-score');
        this.levelEl = document.getElementById('hud-level');
    }
    update(session, _width, _height) {
        this.livesEl.textContent = LIFE_SYMBOL.repeat(Math.max(0, session.livesRemaining));
        this.livesEl.setAttribute('aria-label', `Lives remaining: ${session.livesRemaining}`);
        this.scoreEl.textContent = String(session.score);
        this.scoreEl.setAttribute('aria-label', `Score: ${session.score}`);
        this.levelEl.textContent = `Level ${session.levelNumber}`;
    }
}
//# sourceMappingURL=hud.js.map