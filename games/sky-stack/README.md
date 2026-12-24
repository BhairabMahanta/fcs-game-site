# Sky Stack

The first **Featured Game** on FCS Arcade: a one-tap tower builder with its own
sunset-sky theme. It exists to show what "your folder, your theme" means — no
shared arcade CSS is used here. Everything in this folder is Sky Stack's own
design.

## Play

Open the home page and press **Play now** on the Featured shelf, or go straight
to `games/sky-stack/` (locally: `http://localhost:8000/games/sky-stack/`).

- A block slides back and forth above the tower. **Tap / click anywhere**, press
  **Space**, or hit the **DROP** button to let it fall.
- Where it overlaps the block below becomes your new top; the overhang tumbles
  off. Miss the tower completely and the run ends.
- Drop it almost exactly lined up for a **PERFECT!** — the block snaps into
  place and grows a little wider.
- The blocks get a bit faster as your tower climbs. Your best score is saved on
  this device only (`fcs-arcade.skystack.best`).

## How it is built

| File | What it does |
|------|--------------|
| `index.html` | Full-screen stage: sky backdrop, HUD, canvas, controls, start/game-over card |
| `style.css` | Sky Stack's own theme (sunset gradient, clouds, sun, rounded cream cards, chunky type) |
| `game.js` | Canvas 2D game loop: sliding block, overlap math, perfect snap, falling debris, camera, best score |
| `cover.svg` | Cover art shown on the Featured Games card |

No libraries, no build step, no images besides `cover.svg` (all scenery is CSS).

## What to look at if you are building your own

1. `resetScene()` and `startGame()` — how a round begins.
2. `spawnMoving()` — how each sliding block gets its width, side and speed.
3. `drop()` — overlap calculation, PERFECT snap, overhang debris, game-over.
4. `frame()` — one `requestAnimationFrame` loop updating movement, camera and
   effects, then drawing.
5. `drawBlock()` — rounded block drawing with a clipped shade and highlight.

## What was learned building it

- Keeping block positions as fractions (`0..1`) of the playfield width means the
  game adapts to phones and desktop without recalculating the tower on resize.
- A single smoothed camera (`cam` easing toward `targetCam()`) keeps the top of
  the tower in view and turns a tall stack into a sense of height.
- A short PERFECT tolerance (6% of the top block, minimum 0.01) feels fair on a
  touchscreen; snapping and growing the block rewards the risk.
- `localStorage` must be wrapped in `try/catch` so private browsing still plays.

## Ideas to remix it

- Add a combo score or streak counter for consecutive PERFECTs.
- Change the theme completely: night neon, paper sketch, pixel art, pastel
  bakery — your folder, your rules.
- Add a moving camera tilt, background parallax or sound effects.
- Add a daily seed so everyone gets the same sequence of blocks.

Want to build your own? Read [`docs/LEARNING.md`](../../docs/LEARNING.md) and
[`CONTRIBUTING.md`](../../CONTRIBUTING.md), then copy `games/_template/` into a
new folder under `games/`.
