// ============================================================
// Core domain types for Smash Pilot
// ============================================================

export interface Vec2 {
  x: number;
  y: number;
}

export type SessionStatus = 'ready' | 'running' | 'paused' | 'game_over';

export type AsteroidSize = 'large' | 'medium' | 'small';

export type AlienTier = 'basic' | 'advanced';

export interface GameSession {
  id: string;
  status: SessionStatus;
  levelNumber: number;
  score: number;
  livesRemaining: number;
  startedAtMs: number;
  elapsedMs: number;
}

export interface PlayerShip {
  position: Vec2;
  velocity: Vec2;
  rotationDeg: number;
  thrustActive: boolean;
  turnLeftActive: boolean;
  turnRightActive: boolean;
  invulnerableUntilMs: number | null;
}

export interface Projectile {
  id: string;
  position: Vec2;
  velocity: Vec2;
  spawnedAtMs: number;
  ttlMs: number;
}

export interface Asteroid {
  id: string;
  size: AsteroidSize;
  position: Vec2;
  velocity: Vec2;
  rotationDeg: number;
  rotationSpeed: number;
  levelOrigin: number;
  radius: number;
  behaviorSeed: number;
}

export interface AlienShip {
  id: string;
  tier: AlienTier;
  position: Vec2;
  velocity: Vec2;
  spawnedAtMs: number;
  behaviorSeed: number;
  radius: number;
}

export interface LevelState {
  levelNumber: number;
  asteroidSpawnCount: number;
  asteroidCleared: boolean;
  alienSpawnIntervalMs: number;
  nextAlienSpawnAtMs: number;
}

export interface GameState {
  session: GameSession;
  ship: PlayerShip;
  projectiles: Projectile[];
  asteroids: Asteroid[];
  alienShips: AlienShip[];
  level: LevelState;
}
