# Manual Smoke Verification Checklist

Run these checks after every build to confirm all user stories pass independently.

## US1 — Pilot the spaceship and survive

- [ ] Press `Enter` on the ready screen and confirm the game starts.
- [ ] Hold `Arrow Left` / `Arrow Right` and confirm the ship rotates smoothly.
- [ ] Hold `Arrow Up` and confirm the ship accelerates in its facing direction.
- [ ] Press `Space` and confirm a projectile fires.
- [ ] Steer the ship into an asteroid and confirm one life is lost with visual feedback.
- [ ] Lose all three lives and confirm the game-over overlay appears.
- [ ] Press `Enter` on the game-over screen and confirm a new session begins.

## US2 — Clear level-start asteroid waves

- [ ] Confirm asteroids appear immediately when the game starts (no delay).
- [ ] Destroy all asteroids and confirm the next level starts with a fresh wave.
- [ ] Confirm the second-level asteroid wave has at least as many asteroids as level 1.

## US3 — React to mid-level alien threats

- [ ] Wait at least 20 seconds into a level and confirm an alien ship enters the playfield.
- [ ] Wait for subsequent spawn intervals and confirm aliens appear more frequently.
- [ ] Fire at an alien ship and confirm it is destroyed with score increase.
- [ ] Let an alien ship collide with the player ship and confirm a life is lost.

## General

- [ ] Resize the browser window and confirm the canvas adapts without layout breakage.
- [ ] Switch to another tab and back; confirm no stuck-key movement continues.
- [ ] Open browser DevTools console and confirm no runtime errors during standard play.
