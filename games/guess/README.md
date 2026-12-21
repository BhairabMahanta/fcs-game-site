# Cabinet 01 — Guess the Number

The first playable cabinet in FCS Arcade and the worked example for juniors:
a complete little game in one HTML file, one CSS file and one JavaScript file,
with no libraries and no build step.

## Play

Open `games/guess/` through the local server (`python -m http.server 8000`
from the repo root) or on the live arcade shelf.

- The cabinet picks a secret whole number from 1 to 100.
- You get 10 guesses. After each wrong guess it says **Too low** or **Too high**
  and narrows the possible-range bar.
- Win by finding the number before the guesses run out.
- Your best score (fewest guesses to win) is stored in `localStorage` under
  `fcs-arcade.guess.best` on this device only.

## Files

| File | What it does |
|------|--------------|
| `index.html` | Page shell: shared nav/footer, game console markup, notes |
| `style.css` | Cabinet-specific styles built from the `fcs.css` tokens |
| `game.js` | Game state, rendering, validation and events — read top to bottom |

## What to look at first

1. `game.js` → `state` object: the single source of truth for one round.
2. `render()`: paints attempts, pips, best score and the range bar from state.
3. `handleGuess()`: validates input, updates state, then calls `render()` or
   `finishGame()`.
4. `loadBest()` / `saveBest()`: `localStorage` wrapped in `try/catch` so the
   game still works if storage is blocked.

## Ideas to remix it

- Change the range (1–50, 1–1000) or the number of attempts.
- Add difficulty levels before the round starts.
- Replace numbers with words, colours or a hidden pattern.
- Add a streak counter alongside the best score.
- Add a two-player pass-the-phone mode.

## Building your own?

Copy `games/_template/` instead of editing this folder, then follow
[`docs/LEARNING.md`](../../docs/LEARNING.md) and [`CONTRIBUTING.md`](../../CONTRIBUTING.md).
