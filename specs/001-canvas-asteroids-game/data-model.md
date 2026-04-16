# Data Model: Canvas Asteroids Game

## Entity: GameSession
- Description: Top-level runtime container for one play session.
- Fields:
  - id: string (session identifier)
  - status: enum(`ready`, `running`, `paused`, `game_over`)
  - levelNumber: number (current level, starts at 1)
  - score: number (player score)
  - livesRemaining: number
  - startedAtMs: number
  - elapsedMs: number
- Validation Rules:
  - levelNumber >= 1
  - livesRemaining >= 0
  - status transitions must follow allowed state flow

## Entity: PlayerShip
- Description: User-controlled ship entity.
- Fields:
  - position: { x: number, y: number }
  - velocity: { x: number, y: number }
  - rotationDeg: number
  - thrustActive: boolean
  - turnLeftActive: boolean
  - turnRightActive: boolean
  - invulnerableUntilMs: number | null
- Validation Rules:
  - position remains wrapped or clamped within playfield bounds according to world rules
  - rotationDeg normalized to [0, 360)

## Entity: Projectile
- Description: Shot fired by player ship.
- Fields:
  - id: string
  - position: { x: number, y: number }
  - velocity: { x: number, y: number }
  - spawnedAtMs: number
  - ttlMs: number
- Validation Rules:
  - ttlMs > 0
  - projectile removed when lifetime expires or collision occurs

## Entity: Asteroid
- Description: Hazard spawned at level start and carried until cleared/destroyed.
- Fields:
  - id: string
  - size: enum(`large`, `medium`, `small`)
  - position: { x: number, y: number }
  - velocity: { x: number, y: number }
  - rotationSpeed: number
  - levelOrigin: number
- Validation Rules:
  - levelOrigin equals level where spawned
  - velocity magnitude must be > 0

## Entity: AlienShip
- Description: Hostile mid-level hazard with increasing spawn pressure.
- Fields:
  - id: string
  - tier: enum(`basic`, `advanced`)
  - position: { x: number, y: number }
  - velocity: { x: number, y: number }
  - spawnedAtMs: number
  - behaviorSeed: number
- Validation Rules:
  - spawnedAtMs occurs during active level state
  - active alien count respects configured limits

## Entity: LevelState
- Description: Tracks per-level hazard composition and progression.
- Fields:
  - levelNumber: number
  - asteroidSpawnCount: number
  - asteroidCleared: boolean
  - alienSpawnIntervalMs: number
  - nextAlienSpawnAtMs: number
- Validation Rules:
  - asteroidSpawnCount >= 1 at level start
  - alienSpawnIntervalMs decreases or stays equal as pressure increases

## Relationships
- GameSession has one PlayerShip.
- GameSession has many Projectiles.
- GameSession has many Asteroids.
- GameSession has many AlienShips.
- GameSession has one active LevelState.
- LevelState configuration governs Asteroid and AlienShip spawn behavior.

## State Transitions
- GameSession:
  - ready -> running (start game)
  - running -> paused (pause input)
  - paused -> running (resume input)
  - running -> game_over (livesRemaining reaches 0)
- LevelState:
  - initialized -> active (asteroids spawned)
  - active -> cleared (all level objectives met)
  - cleared -> next_initialized (new level setup)
