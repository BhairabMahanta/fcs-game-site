# Learning path — from first page to shipped cabinet

This is the FCS Arcade curriculum: a self-paced, project-based path that takes
you from "I have never written HTML" to "my game is live on the shelf and a
mentor reviewed my pull request".

You learn by shipping small things in public. Every module ends with something
you can show, and every cabinet on the shelf is a real project by a real
person.

## How to use this guide

- **Juniors:** go in order. Do the exercises in a scratch copy
  (`games/practice-yourname/`, not registered on the shelf) or directly in your
  own cabinet folder once you have claimed a slot.
- **Mentors:** each module is roughly one 60–90 minute session, or two shorter
  ones. Appendix A has a four-session workshop plan and check-in questions.
- **Everyone:** if you already know a module, skim the "Done when" line and
  move on. If you get stuck, use the debugging checklist in Appendix B, ask in
  a Learning task issue, or bring it to a mentor.

**What you will have at the end:** one playable cabinet on the FCS Arcade
shelf, a pull request you can link to, a game README explaining what you
learned, and an entry in the public build log (`docs/PROGRESS.md`).

**Before you start:** a computer with a browser, a text editor (VS Code,
Notepad++, anything), Python 3 (for the local server), Git, and a GitHub
account. You do not need Node unless you want to run `npm test` — though it is
useful and easy to install.

## The rules of the arcade

Keep these in mind from day one — they shape every decision:

1. **Plain HTML, CSS and JavaScript.** No frameworks, no build step, no
   libraries from a CDN. Browser APIs can do more than you think.
2. **One folder per game:** `games/<slug>/` with `index.html`, `style.css`,
   `game.js` and `README.md`. Everything your game needs lives there.
3. **Mobile-first and keyboard friendly.** Playable at 360 px wide, touch and
   keyboard, visible focus, announced updates.
4. **Both themes.** Use the `var(--...)` colour tokens from `css/fcs.css`.
5. **No network calls, no tracking.** Best scores stay in `localStorage`.
6. **Original work.** No copied characters, art or music. Keep it suitable for
   a college community.

---

## Module 0 — Set up your dojo

**Goal:** run the arcade locally and open the starter cabinet in your browser.

**Concepts:** local web server, browser DevTools, folder structure, the
difference between opening a file and serving a site.

**Do it:**

1. Clone the repo (or pull the latest `main`) and open a terminal in the repo
   root.
2. Start a local server:

   ```bash
   python -m http.server 8000
   ```

   On Windows use `python`; on Linux/macOS use `python3` if `python` is missing.
3. Open <http://localhost:8000/>. Click **Games → Guess the Number**.
4. Open the starter template at
   <http://localhost:8000/games/_template/>. It is a working tap counter.
5. Open DevTools (`F12`, or `Ctrl+Shift+I` / `Cmd+Option+I`). Find the
   **Console** tab and the **Elements** tab. Keep them handy.
6. Toggle the moon/sun button in the top-right nav. Refresh — your choice
   should stick.

**Why a server?** Some browser features (like `fetch` and clean paths) behave
differently on `file://` than on `http://`. A server also matches how the real
site runs, so "it works locally" means something.

**Done when:** you can load the home page, the starter cabinet and Cabinet 01
from `http://localhost:8000/`.

---

## Module 1 — HTML is the skeleton

**Goal:** understand how the page is structured and change what the starter
cabinet says.

**Concepts:** elements, tags, attributes, nesting, semantic sections
(`header`, `main`, `section`, `nav`, `footer`), labels and buttons.

**Look at:** `games/_template/index.html` from top to bottom.

- `<head>`: title, description, fonts, stylesheets, scripts. Nothing visible.
- `<nav>`: the black bar with the brand, "All games" back link and theme
  toggle. Leave it working.
- `<main>`: your game's content.
  - `.game-head`: kicker, title, intro.
  - `.console`: the cabinet frame — top bar, screen, controls.
  - `.game-notes`: three cards you should rewrite for your game.
- `<footer>`: shared links.

**Do it (in a scratch copy of the template):**

1. Copy the starter: `cp -r games/_template games/practice-yourname`
   (PowerShell: `Copy-Item -Recurse games/_template games/practice-yourname`).
2. Change the `<title>`, meta description, kicker, `<h1>`, intro and the three
   note cards to describe a game you would like to build.
3. Add one new element inside the notes section, e.g. a paragraph with a link
   to a game you love for inspiration.
4. Reload. Use DevTools → Elements to find your new element in the tree.
5. Break something on purpose (remove a closing `</div>`), reload, and look at
   how the page changes. Fix it.

**Remember:** HTML is for *meaning*, not looks. A button is a `<button>`, an
input has a `<label>`, a main heading is `<h1>`. That makes the page work for
keyboards and screen readers too.

**Done when:** your scratch page has your own title and copy, and you can
explain what `.console`, `.readout` and `.game-notes` are for.

**Reference:** MDN — [HTML basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content).

---

## Module 2 — CSS and the FCS look

**Goal:** understand how the theme works and style one new piece of your
cabinet without breaking dark mode.

**Concepts:** selectors, classes, the box model, borders and shadows, flexbox,
grid, transforms, media queries, CSS custom properties (variables).

**Look at:** `css/fcs.css` (brand layer) and `games/_template/style.css`
(cabinet layer).

- Every colour resolves through a token in `css/fcs.css`:
  `--paper` (cream), `--ink` (black/cream text), `--accent` (FCS yellow),
  `--red` (FCS alert red), `--slab` (black panels), and so on.
- `[data-theme="dark"]` swaps the token values. That is the whole theme system.
- Hard rules, offset shadows and slanted tags give the arcade its FCS +
  calling-card look: `border: 3px solid var(--ink);
  box-shadow: 5px 5px 0 var(--ink); transform: skewX(-6deg);`.
- `games/_template/style.css` styles the console: `.console-screen` (yellow
  halftone readout), `.slab-box` (black counters), `.note-card` (notes).

**Do it:**

1. Open `games/practice-yourname/style.css`.
2. Change the readout plate from yellow halftone to another combination of
   brand tokens — e.g. a red screen with cream text (`background-color:
   var(--red); color: var(--red-ink);`). Check it in **both** themes.
3. Make one button or card **slant** on hover (look at `.btn-slant` in
   `fcs.css` for the idea). Keep it subtle and make sure it still works with
   keyboard focus.
4. Add one game-specific class of your own (e.g. `.my-score-board`) and style
   it. Add it to your HTML.
5. Resize the browser to 360 px wide. Fix anything that overflows or is hard to
   tap (aim for at least 40 px tall tap targets).

**Rules of thumb:**

- Never write `#fff` or `black` for UI colours; use `var(--...)` tokens.
- Style with classes, not deep tag nesting. Keep game CSS in your folder.
- Use `rem` for font sizes and spacing; `clamp()` is your friend for headings.
- Respect `prefers-reduced-motion`: avoid essential motion, keep transitions
  short.

**Done when:** your cabinet has at least one custom-styled piece, looks right
in light and dark themes at 360 px, and no colour is hard-coded outside
`fcs.css` (fixed brand plate colours like the yellow halftone screen are the
only exception, and are already in the template).

**Reference:** MDN — [Learn CSS](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics).

---

## Module 3 — JavaScript: state → render → events

**Goal:** understand the pattern every cabinet uses and make the starter
counter behave differently.

**Concepts:** `const`/`let`, objects, functions, `document.getElementById`,
`textContent`, `addEventListener`, `event.preventDefault()`, state-driven UI.

**Look at:** `games/_template/game.js`. It has five numbered parts:

1. **Elements** — grab the page pieces you will update.
2. **State** — one object holds everything the game knows (`taps: 0`).
3. **Render** — `render()` paints the page from state. No rules here.
4. **Actions** — event handlers change state, then call `render()`.
5. **Events** — connect buttons and forms to actions.

The loop is always:

```text
player does something  →  change state  →  render()  →  screen matches state
```

**Do it:**

1. In `games/practice-yourname/game.js`, add a `lives` field to `state`
   (start with 3) and show it in the starter's slab box or message.
2. Make every 5th tap cost a life, and stop the counter when lives reach 0
   (the action button should no longer add taps; a reset brings lives back).
3. Add a new message for the "game over" state.
4. Check that all display text is updated inside `render()` or via a helper —
   never leave the screen and state disagreeing.

**Debugging habit:** put `console.log(state)` at the top of `handleAction()`
and watch the state change in DevTools → Console. Remove it before committing.

**Done when:** your modified counter has a second rule (lives, combo, timer —
your choice) and the screen always matches the state after every click and
reset.

**Reference:** MDN — [JavaScript first steps](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting)
and [DOM scripting](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting).

---

## Module 4 — Make it a game

**Goal:** turn the pattern into real rules: a goal, a win/lose condition and a
clean restart.

**Concepts:** game loop thinking, `Math.random()`, input validation, timing
(`setTimeout`, `setInterval`, `requestAnimationFrame`), arrays and objects for
boards/lists, `<canvas>` basics if you want drawing.

**Worked example:** read `games/guess/game.js` and play Cabinet 01.

- One `state` object: `secret`, `attemptsLeft`, `low`, `high`, `over`,
  `result`, `guesses`, `best`.
- `handleGuess()` validates the input (empty, decimals, out of range), then
  branches: correct → `finishGame("win", …)`; too low/high → shrink the range;
  no attempts left → `finishGame("loss", …)`.
- `render()` updates attempts, pips, best score, the range bar and history.
- `finishGame()` reveals the secret and moves focus to **New number** so a
  keyboard player can restart with Enter.

**Pick one idea** (small is good — one screen, one core mechanic):

- Number guess (change the range, add difficulty, or a hot/cold meter)
- Memory match (grid of cards, pairs, move counter)
- Reaction timer (wait for green, click fast, best time)
- Rock–paper–scissors (best of five, scoreboard)
- Tic-tac-toe (two players on one phone, win detection)
- A tiny canvas game (paddle + ball, dodge the blocks)

**Do it:**

1. Write your game's **rules in plain sentences** as comments at the top of
   `game.js`. Example: "A round lasts 30 seconds. Tapping a mole scores 1.
   Missing costs nothing. Highest score wins."
2. List the fields your `state` needs. Start minimal — add fields only when a
   rule needs them.
3. Build the smallest playable version first: one action, one outcome. Test.
4. Add the second rule (win/lose, timer, difficulty). Test again.
5. Always handle bad input (empty, wrong type, out of range) with a friendly
   message — never let `NaN` reach your state.
6. Make **Reset / New game** work from any state (playing, won, lost).

**Performance note:** only use a loop for things that move. `requestAnimationFrame`
for canvas animation; `setInterval` for clocks/countdowns; plain events for
turn-based games. Clear intervals/timeouts on reset.

**Done when:** a stranger can open your cabinet, understand the goal from the
page, play a complete round, win or lose, and start again — with no console
errors.

---

## Module 5 — Polish, scores and accessibility

**Goal:** make the game feel good on a phone and usable by everyone.

**Concepts:** `localStorage` with `try/catch`, focus management,
`role="status"` / `aria-live`, button semantics, reduced motion, safe DOM
updates (`textContent` vs `innerHTML`), testing on real devices.

**Saving a best score (optional):**

```js
var BEST_KEY = "fcs-arcade.my-game.best";

function loadBest() {
  try {
    var value = parseInt(localStorage.getItem(BEST_KEY) || "", 10);
    return Number.isInteger(value) && value > 0 ? value : null;
  } catch (error) {
    return null; // storage blocked — game still works
  }
}

function saveBest(value) {
  try {
    localStorage.setItem(BEST_KEY, String(value));
  } catch (error) {
    /* ignore */
  }
}
```

Namespace keys with `fcs-arcade.<slug>.` so cabinets do not overwrite each
other on the same origin.

**Accessibility checklist:**

- Every control is a real `<button>` or a labelled input (`<label for="…">`).
- Important changes appear in an element with `role="status"` or
  `aria-live="polite"` (do not announce every animation frame).
- Focus ring stays visible (`:focus-visible` comes from `fcs.css`).
- After a game ends, move focus to a sensible control such as **New game**.
- Do not rely on colour alone to say "too high" / "correct" / "wrong" — pair
  colour with words or icons.
- If you use `innerHTML`, only with values you control or after escaping user
  text; prefer `textContent` for user input.
- Keep tap targets at least ~40 × 40 px.

**Do it:**

1. Add a best score, streak or personal record (optional but recommended).
2. Play your game using only the keyboard (Tab, Enter, Space, arrows).
3. Open it on a phone if you have one (same Wi-Fi: `http://<your-computer-ip>:8000/games/<slug>/`).
4. Test at 360 px, refresh in dark mode, check for flash of wrong theme.
5. Read every visible sentence aloud. Is there any jargon a new player would
   miss? Rewrite it.
6. Update the three note cards with honest instructions and what you learned.

**Done when:** keyboard-only play works end to end, mobile layout has no
horizontal scrolling, important feedback is announced, and the console is clean.

---

## Module 6 — Ship it with Git and GitHub

**Goal:** get your cabinet reviewed and live on the arcade shelf.

**Concepts:** Git working tree, branch, commit, push, pull request, code
review, GitHub Actions deploy.

**Do it:**

1. Make sure `main` is up to date and create a branch:

   ```bash
   git switch main
   git pull
   git switch -c game/my-game-yourname
   ```

2. Check what changed:

   ```bash
   git status
   git diff
   ```

3. Stage and commit in small logical chunks:

   ```bash
   git add games/my-game
   git commit -m "feat(game): add my-game cabinet"
   git add js/games.js games/my-game/README.md
   git commit -m "docs(game): register my-game and add cabinet notes"
   ```

4. Run the checks from the repo root:

   ```bash
   npm test
   ```

   Fix anything it reports. It checks the registry, files, links and syntax.

5. Push your branch:

   ```bash
   git push -u origin game/my-game-yourname
   ```

6. Open a pull request on GitHub using the template. Include:
   - what the game is and how to play,
   - one phone-width screenshot in light mode and one in dark mode,
   - **what you learned / found tricky**,
   - anything you want a reviewer to look at.
7. Respond to review comments with new commits on the same branch. When the
   reviewer approves and checks pass, a maintainer merges it.
8. Watch the **Actions** tab. The workflow runs `npm test` and deploys the site
   to GitHub Pages. Open the live arcade and find your cabinet on the shelf.
9. Ask a lead to add your game to `docs/PROGRESS.md` (or include a suggested
   entry in your PR description). Your game README is your own learning record.

**Git cheat sheet:**

| Task | Command |
|------|---------|
| See status | `git status` |
| See changes | `git diff` |
| Create + switch branch | `git switch -c <name>` |
| Stage one file | `git add <file>` |
| Commit | `git commit -m "message"` |
| Push new branch | `git push -u origin <branch>` |
| Update branch after review push | `git push` |
| Sync main | `git switch main && git pull` |

**Done when:** your PR is merged, the deploy is green, your cabinet appears on
the live shelf, and the build log has an entry mentioning your game.

---

## Appendix A — A four-session mentor plan

Each session is ~90 minutes: 15 minutes demo/discussion, 50–60 minutes
building, 15 minutes show-and-tell. Juniors work in pairs or solo.

| Session | Focus | Mentor check-in questions |
|---------|-------|---------------------------|
| **1. Skeleton & style** | Modules 0–2. Setup, copy template, write HTML copy, restyle one piece in both themes | "Show me your page at 360 px. Which token colours did you use? What does this button do?" |
| **2. Rules & state** | Modules 3–4. Modify starter, write game rules in comments, build smallest playable loop | "What is in your `state`? Where do you change it? Where does the screen update?" |
| **3. Finish & polish** | Modules 4–5. Win/lose/restart, best score, keyboard test, phone test, README | "Play a full round for me. Now do it with only the keyboard. What happens if you type a letter / press reset mid-game?" |
| **4. Ship & celebrate** | Module 6. Branch, commits, `npm test`, PR, review swap, deploy, build log | "What was the hardest bug? What did you learn? What would you tell the next builder?" |

**Mentor ground rules**

- Let the junior type and make the mistakes. Pair-program from the side, do not
  take the keyboard.
- Keep scope small: a finished tiny game beats an unfinished ambitious one.
- Every session ends with a commit or a note of where to pick up.
- Aim to review a junior's PR within two days. Use the review etiquette in
  [`CONTRIBUTING.md`](../CONTRIBUTING.md).
- Record the session in `docs/PROGRESS.md`: who built what, what clicked, what
  was hard.

## Appendix B — Debugging checklist

When something does not work, go down this list before asking for help:

1. **Read the console** (DevTools → Console). Red messages usually name the
   file and line.
2. **Hard refresh** (`Ctrl+Shift+R`) or disable cache while editing CSS/JS.
3. **Check the URL** — are you on `http://localhost:8000/games/<slug>/`?
4. **Check paths and case** — `Style.css` and `style.css` are different files
   on GitHub Pages. Paths from a game folder start with `../../`.
5. **Check IDs** — does `getElementById("score")` match `id="score"` in HTML?
6. **Look for the first error only** — later errors are often consequences.
7. **Add a temporary `console.log(state)`** before and after a change; remove
   it afterwards.
8. **Undo recent changes** with `git diff` (see what changed) or
   `git restore <file>` (careful: discards uncommitted edits).
9. **Run `npm test`** — it catches missing files, broken links and syntax errors.
10. Still stuck after 20 minutes? Write down what you tried and ask in a
    Learning task issue or bring it to the next session. Getting unstuck is part
    of learning; asking with detail is a skill.

## Appendix C — Mini glossary

| Term | Plain meaning |
|------|---------------|
| **HTML** | The content and structure of the page |
| **CSS** | How the page looks (colours, spacing, layout) |
| **JavaScript** | The behaviour — rules, calculations, reactions to clicks |
| **DOM** | The browser's live model of the page that JS can change |
| **Element** | One piece of HTML, e.g. a button or paragraph |
| **State** | The variables that describe what is happening in the game right now |
| **Render** | Updating the page so it matches the state |
| **Event** | Something that happens, like a click, key press or submit |
| **Responsive** | A layout that adapts to screen size |
| **Accessibility** | Making the game usable by keyboard, screen reader and different devices |
| **Token** | A named colour variable in `fcs.css`, e.g. `--accent` |
| **Repository (repo)** | The project folder tracked by Git and hosted on GitHub |
| **Branch** | A parallel line of work where you make changes safely |
| **Commit** | A saved snapshot with a message |
| **Pull request (PR)** | A request to review and merge your branch into `main` |
| **Deploy** | Publishing the site so anyone can open it |

## Where to learn more

- MDN Web Docs — [Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- MDN — [HTML](https://developer.mozilla.org/en-US/docs/Web/HTML), [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS), [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript), [Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- GitHub Skills — [GitHub Pages](https://github.com/skills/github-pages) and [review pull requests](https://github.com/skills/review-pull-requests)
- The main FCS site source — [`fcs-site`](https://github.com/BhairabMahanta/fcs-site) (reference only; do not edit it from this repo)
- The arcade's own worked example — [`games/guess/game.js`](../games/guess/game.js)
