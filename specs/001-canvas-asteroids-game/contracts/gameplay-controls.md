# Contract: Gameplay Controls and Session UI

## Control Mapping (Keyboard)
- `ArrowLeft`: rotate ship counter-clockwise while key is held.
- `ArrowRight`: rotate ship clockwise while key is held.
- `ArrowUp`: apply forward thrust while key is held.
- `Space`: fire a projectile if fire cooldown permits.
- `Enter`: start game from ready state and restart from game over state.

## Input Semantics
- Controls are edge-triggered for start/restart (`Enter`) and continuous for movement (`ArrowLeft`, `ArrowRight`, `ArrowUp`).
- Simultaneous key presses are supported and must produce deterministic outcomes.
- Losing window focus pauses active key state to prevent stuck-input behavior.

## Session State UI Contract
- Ready state: display game title and start prompt.
- Running state: display lives, score, and current level.
- Game over state: display game-over message and restart prompt.

## Gameplay Feedback Contract
- On life loss: provide immediate visible feedback in the HUD or overlay.
- On level transition: show level increment feedback before active play resumes.
- On alien spawn escalation: player can observe increased spawn pressure over time.
