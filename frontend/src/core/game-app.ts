// ============================================================
// Central game application — state machine + update/draw orchestration
// ============================================================

import { GameLoop } from './game-loop.js';
import { Renderer } from './renderer.js';
import { KeyboardInput } from '../input/keyboard-input.js';
import { createGameSession, createLevelState, createPlayerShip } from './session-state.js';
import type { GameState, SessionStatus } from './types.js';

// Systems — imported per phase; stubs filled in here, replaced as phases land
import { updatePlayerMovement } from '../systems/player-movement-system.js';
import { updateWeapon } from '../systems/weapon-system.js';
import { updateLifeSystem } from '../systems/life-system.js';
import { updateProjectiles } from '../systems/weapon-system.js';
import { checkProjectileAsteroidCollisions } from '../systems/asteroid-collision-system.js';
import { checkShipHazardCollisions } from '../systems/life-system.js';
import { spawnAsteroidWave } from '../systems/asteroid-spawn-system.js';
import { tickLevelSystem } from '../systems/level-system.js';
import { tickAlienSpawn } from '../systems/alien-spawn-system.js';
import { updateAlienBehavior } from '../systems/alien-behavior-system.js';
import { checkAlienCollisions } from '../systems/alien-collision-system.js';
import { wrap } from '../systems/collision-system.js';

// UI
import { SessionOverlay } from '../ui/session-overlay.js';
import { HUD } from '../ui/hud.js';

export class GameApp {
  private renderer: Renderer;
  private loop: GameLoop;
  private input: KeyboardInput;
  private overlay: SessionOverlay;
  private hud: HUD;
  private state: GameState;
  private nowMs = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new Renderer(canvas);
    this.input = new KeyboardInput();
    this.overlay = new SessionOverlay();
    this.hud = new HUD();
    this.state = this.buildInitialState();
    this.loop = new GameLoop(
      (dt) => this.update(dt),
      (_interp) => this.draw(),
    );
  }

  start(): void {
    this.overlay.showReady();
    this.loop.start();
  }

  // ---- Private helpers ----

  private buildInitialState(): GameState {
    const session = createGameSession();
    const ship = createPlayerShip(this.renderer.width, this.renderer.height);
    const level = createLevelState(1, 0);
    return {
      session,
      ship,
      projectiles: [],
      asteroids: [],
      alienShips: [],
      level,
    };
  }

  private resetForNewGame(): void {
    this.state = this.buildInitialState();
    this.state.session.status = 'running';
    this.state.session.startedAtMs = this.nowMs;
    this.state.level = createLevelState(1, this.nowMs);
    this.state.asteroids = spawnAsteroidWave(
      this.state.level,
      this.renderer.width,
      this.renderer.height,
    );
  }

  private advanceLevel(): void {
    const nextLevel = this.state.session.levelNumber + 1;
    this.state.session.levelNumber = nextLevel;
    this.state.projectiles = [];
    this.state.alienShips = [];
    this.state.level = createLevelState(nextLevel, this.nowMs);
    this.state.asteroids = spawnAsteroidWave(
      this.state.level,
      this.renderer.width,
      this.renderer.height,
    );
    this.state.ship = createPlayerShip(this.renderer.width, this.renderer.height);
    this.overlay.showLevelTransition(nextLevel);
    setTimeout(() => this.overlay.hide(), 1500);
  }

  private transitionTo(status: SessionStatus): void {
    this.state.session.status = status;
    if (status === 'game_over') {
      this.overlay.showGameOver(this.state.session.score);
    } else if (status === 'ready') {
      this.overlay.showReady();
    }
  }

  private update(fixedDeltaMs: number): void {
    const { session } = this.state;
    this.nowMs += fixedDeltaMs;

    // --- Handle start / restart ---
    if (this.input.isJustPressed('Enter')) {
      if (session.status === 'ready' || session.status === 'game_over') {
        this.resetForNewGame();
        this.overlay.hide();
      }
    }

    if (session.status !== 'running') {
      this.input.clearFrame();
      return;
    }

    session.elapsedMs += fixedDeltaMs;

    // Player movement
    this.state.ship.thrustActive = this.input.isHeld('ArrowUp');
    this.state.ship.turnLeftActive = this.input.isHeld('ArrowLeft');
    this.state.ship.turnRightActive = this.input.isHeld('ArrowRight');
    updatePlayerMovement(this.state.ship, fixedDeltaMs, this.renderer.width, this.renderer.height);

    // Shooting
    updateWeapon(this.state, this.input, this.nowMs);

    // Projectile lifetime
    updateProjectiles(this.state, this.nowMs, this.renderer.width, this.renderer.height);

    // Move asteroids
    for (const a of this.state.asteroids) {
      a.position.x = wrap(a.position.x + a.velocity.x, this.renderer.width);
      a.position.y = wrap(a.position.y + a.velocity.y, this.renderer.height);
      a.rotationDeg = ((a.rotationDeg + a.rotationSpeed) % 360 + 360) % 360;
    }

    // Asteroid wave collision
    checkProjectileAsteroidCollisions(this.state);

    // Alien behavior
    updateAlienBehavior(this.state, fixedDeltaMs, this.renderer.width, this.renderer.height);
    checkAlienCollisions(this.state, this.nowMs);

    // Life system (ship vs hazards)
    const died = checkShipHazardCollisions(this.state, this.nowMs);
    if (died) {
      updateLifeSystem(this.state, this.nowMs);
      if (session.livesRemaining <= 0) {
        this.transitionTo('game_over');
      }
    }

    // Level progression
    tickLevelSystem(this.state);
    if (this.state.level.asteroidCleared && this.state.asteroids.length === 0) {
      this.advanceLevel();
    }

    // Alien spawning
    tickAlienSpawn(this.state, this.nowMs, this.renderer.width, this.renderer.height);

    this.input.clearFrame();
  }

  private draw(): void {
    this.renderer.clear();
    const { ctx, width, height } = this.renderer;

    if (this.state.session.status !== 'running') return;

    drawShip(ctx, this.state.ship);
    drawProjectiles(ctx, this.state.projectiles);
    drawAsteroids(ctx, this.state.asteroids);
    drawAliens(ctx, this.state.alienShips);

    this.hud.update(this.state.session, width, height);
  }
}

// ---- Inline draw helpers (simple canvas rendering) ----

import type { PlayerShip, Projectile, Asteroid, AlienShip } from './types.js';

function drawShip(ctx: CanvasRenderingContext2D, ship: PlayerShip): void {
  const { x, y } = ship.position;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ship.rotationDeg * (Math.PI / 180));

  // Invulnerability flicker
  if (ship.invulnerableUntilMs !== null) {
    ctx.globalAlpha = Math.floor(Date.now() / 100) % 2 === 0 ? 0.4 : 1;
  }

  ctx.strokeStyle = '#0f9';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.lineTo(10, 12);
  ctx.lineTo(0, 7);
  ctx.lineTo(-10, 12);
  ctx.closePath();
  ctx.stroke();

  if (ship.thrustActive) {
    ctx.strokeStyle = '#f80';
    ctx.beginPath();
    ctx.moveTo(-5, 10);
    ctx.lineTo(0, 22);
    ctx.lineTo(5, 10);
    ctx.stroke();
  }

  ctx.restore();
}

function drawProjectiles(ctx: CanvasRenderingContext2D, projectiles: Projectile[]): void {
  ctx.fillStyle = '#ff0';
  for (const p of projectiles) {
    ctx.beginPath();
    ctx.arc(p.position.x, p.position.y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawAsteroids(ctx: CanvasRenderingContext2D, asteroids: Asteroid[]): void {
  ctx.strokeStyle = '#888';
  ctx.lineWidth = 1.5;
  for (const a of asteroids) {
    ctx.save();
    ctx.translate(a.position.x, a.position.y);
    ctx.rotate(a.rotationDeg * (Math.PI / 180));
    ctx.beginPath();
    const sides = a.size === 'large' ? 10 : a.size === 'medium' ? 8 : 6;
    for (let i = 0; i < sides; i++) {
      const angle = (i / sides) * Math.PI * 2;
      const jitter = a.radius * (0.8 + 0.2 * ((a.behaviorSeed + i) % 5) / 4);
      const px = Math.cos(angle) * jitter;
      const py = Math.sin(angle) * jitter;
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }
}

function drawAliens(ctx: CanvasRenderingContext2D, aliens: AlienShip[]): void {
  for (const a of aliens) {
    ctx.save();
    ctx.translate(a.position.x, a.position.y);
    const color = a.tier === 'advanced' ? '#f44' : '#f90';
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, a.radius, a.radius * 0.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -a.radius * 0.3, a.radius * 0.5, a.radius * 0.3, 0, 0, Math.PI);
    ctx.stroke();
    ctx.restore();
  }
}
