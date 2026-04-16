// ============================================================
// Session overlay — ready / game-over / level-transition states
// ============================================================
export class SessionOverlay {
    el;
    titleEl;
    messageEl;
    constructor() {
        this.el = document.getElementById('session-overlay');
        this.titleEl = document.getElementById('overlay-title');
        this.messageEl = document.getElementById('overlay-message');
    }
    showReady() {
        this.titleEl.textContent = 'SMASH PILOT';
        this.messageEl.innerHTML = 'Press <kbd>Enter</kbd> to start';
        this.el.classList.remove('hidden');
        this.el.setAttribute('aria-hidden', 'false');
    }
    showGameOver(score) {
        this.titleEl.textContent = 'GAME OVER';
        this.messageEl.innerHTML = `Score: ${score}<br>Press <kbd>Enter</kbd> to play again`;
        this.el.classList.remove('hidden');
        this.el.setAttribute('aria-hidden', 'false');
    }
    showLevelTransition(levelNumber) {
        this.titleEl.textContent = `LEVEL ${levelNumber}`;
        this.messageEl.textContent = 'Get ready…';
        this.el.classList.remove('hidden');
        this.el.setAttribute('aria-hidden', 'false');
    }
    hide() {
        this.el.classList.add('hidden');
        this.el.setAttribute('aria-hidden', 'true');
    }
}
//# sourceMappingURL=session-overlay.js.map