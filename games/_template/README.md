# Starter cabinet — copy me!

This folder is a **working starter game** (a tiny tap counter) and the template
for every new cabinet in FCS Arcade. Do **not** edit the files inside
`games/_template/` directly — copy the folder first so the next builder still
has a clean starting point.

## 1. Copy the folder

From the repo root:

```bash
cp -r games/_template games/my-game
```

On Windows PowerShell:

```powershell
Copy-Item -Recurse games/_template games/my-game
```

Use a short lowercase name with dashes for the folder, e.g. `snake`,
`memory-grid`, `rock-paper-scissors`. That folder name is the game's `slug`.

## 2. Rename the game

Open each file in `games/my-game/` and replace the starter text:

- **`index.html`** — `<title>`, meta description, kicker tag (`Cabinet 0?`),
  game title, intro, console labels, the three note cards and footer.
- **`game.js`** — replace the tap-counter state and `handleAction()` with your
  game rules. Keep the comments' pattern: elements → state → render → actions
  → events.
- **`style.css`** — restyle the console for your game. Keep colours as
  `var(--...)` tokens from `../../css/fcs.css` so dark mode keeps working.

Search for `TODO` in the copies — those are the spots to change first.

## 3. The pattern every cabinet uses

```js
// 1. Grab the elements you will update
var scoreEl = document.getElementById("score");

// 2. One state object is the source of truth
var state = { score: 0, playing: true };

// 3. Paint the screen from state
function render() {
  scoreEl.textContent = state.score;
}

// 4. Change state on player input, then re-render
function handleAction() {
  state.score += 1;
  render();
}

// 5. Connect events
button.addEventListener("click", handleAction);
render();
```

**Rules of the arcade**

- Plain HTML, CSS and JavaScript only — no frameworks, no build step, no CDN
  libraries needed for v1.
- Keep everything inside your `games/<slug>/` folder. Your folder name in
  `../../` paths stays the same depth as this template, so relative links work
  as-is.
- Mobile-first: it must be playable on a 360 px wide phone.
- Keyboard accessible: use real `<button>`s, labels for inputs, and keep visible
  focus rings (they come from `fcs.css`).
- Announce important changes with `role="status"` / `aria-live="polite"`.
- Both themes: test light and dark with the toggle in the top-right.
- No tracking, no accounts, no network calls. If you keep a best score, use
  `localStorage` inside `try/catch`.
- Original art and sound only (or properly licensed assets credited in your
  README).
- Include a `<a href="../../index.html">← All games</a>` way back — it is
  already in the template nav.

## 4. Register the cabinet on the shelf

Open `js/games.js` and add an entry (or replace an open slot card):

```js
{
  slug: "my-game",
  title: "My Game",
  blurb: "One or two sentences that make someone want to press Play.",
  author: "Your Name",
  status: "live", // use "wip" while it is still being built
  tags: ["Arcade", "2 min"],
  number: "02",
},
```

Rules for the registry:

- `slug` must match the folder name under `games/` exactly.
- `number` is a unique two-digit cabinet number (`"01"`, `"02"`, …).
- `status` is `"live"`, `"wip"` or `"open"`.
- `title`, `blurb` and `tags` are shown on the shelf card.

## 5. Test locally

From the repo root:

```bash
python -m http.server 8000
```

Then open:

- `http://localhost:8000/` — check your card appears on the shelf
- `http://localhost:8000/games/my-game/` — play your game
- Full-screen the browser at a phone width (DevTools → Toggle device toolbar)
- Toggle light/dark and refresh — no flash of wrong theme, no unstyled pieces
- Play using only the keyboard
- Run the repo checks (needs Node 20+):

```bash
npm test
```

## 6. Write your game README

In `games/my-game/README.md`, note:

- The game in one paragraph (goal + controls)
- What you learned or found tricky
- What you would add next
- Anything a mentor should look at in review

This is part of documenting the learning process — your README is linked from
your PR, and the leads add the game to `docs/PROGRESS.md`.

## 7. Open a pull request

1. Create a branch: `git switch -c game/my-game-yourname`
2. Commit in small pieces, e.g. `feat(game): add my-game cabinet`
3. Push and open a PR using the repository template
4. Fill in the checklist, attach a phone-width screenshot, and tag a lead for
   review
5. Once merged, GitHub Actions deploys the arcade automatically — your cabinet
   is live in about a minute.

Stuck? That is normal. Open a **Learning task** or **Game idea** issue, ask in
your PR, or read [`docs/LEARNING.md`](../../docs/LEARNING.md) and
[`CONTRIBUTING.md`](../../CONTRIBUTING.md).
