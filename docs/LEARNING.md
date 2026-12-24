# Learning path — from first page to Featured Game

This is the FCS Arcade curriculum: a self-paced, project-based path that takes
you from "I have never written HTML" to "my game is live on Show your
Creativity and a mentor reviewed my pull request".

You learn by shipping small things in public. Every module ends with something
you can show, and every game on the arcade is a real project by a real person.

## How to use this guide

- **Builders:** go in order. Do the exercises in a scratch copy
  (`games/practice-yourname/`, not registered in `js/games.js`) or directly in
  your own game folder — there are no slots to claim and no permission needed.
- **Mentors:** each module is roughly one 60–90 minute session, or two shorter
  ones. Appendix A has a four-session workshop plan and check-in questions.
- **Everyone:** if you already know a module, skim the "Done when" line and
  move on. If you get stuck, use the debugging checklist in Appendix B, ask in
  a Learning task issue, or bring it to a mentor.

**What you will have at the end:** a playable game under `games/<slug>/`, live
on **Show your Creativity** (and maybe **Featured Games** after a review), a
pull request you can link to, a game README explaining what you learned, and an
entry in the public build log (`docs/PROGRESS.md`).

**Before you start:** a computer with a browser, a text editor (VS Code,
Notepad++, anything), Python 3 (for the local server), Git, and a GitHub
account. You do not need Node unless you want to run `npm test` — though it is
useful and easy to install.

## The only rule: stay in your folder

1. **One folder per game:** `games/<slug>/`, with `index.html` as the entry
   point. Everything your game needs lives inside that folder.
2. **Your theme, your rules.** Inside your folder you have complete design and
   code freedom — colours, fonts, layout, canvas, single file or many files,
   libraries, audio, images. You do **not** have to use the arcade's FCS colours,
   fonts, CSS or theme. The FCS look belongs to the arcade shell (homepage,
   shelves, docs).
3. **Works in a browser.** The arcade runs on GitHub Pages with no server-side
   runtime in this repo, so your game must run from static files.
4. **Be a good neighbour.** Original or properly credited assets, nothing
   unsafe or harassing, no secrets. Keep the arcade fun for a college community.

Everything else — mobile-first layout, keyboard support, accessibility, best
scores, REDUCED motion, performance — is a **good practice** that makes a game
pleasant (and helps it pass a Featured review), not a rule that limits your
creativity.

---

## Module 0 — Set up your dojo

**Goal:** run the arcade locally and open the showcase game + starter folder.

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
3. Open <http://localhost:8000/>. Play **Sky Stack** from the Featured Games
   shelf.
4. Open the starter folder at <http://localhost:8000/games/_template/> — a tiny
   working tap counter in its own theme.
5. Open DevTools (`F12`, or `Ctrl+Shift+I` / `Cmd+Option+I`). Find the
   **Console** tab and the **Elements** tab. Keep them handy.
6. Toggle the moon/sun button in the top-right nav of the arcade home page —
   that's the shell's theme toggle. Notice that Sky Stack and the starter folder
   each have their own completely different look.

**Why a server?** Some browser features (like `fetch` and clean paths) behave
differently on `file://` than on `http://`. A server also matches how the real
site runs, so "it works locally" means something.

**Done when:** you can load the arcade home page, Sky Stack and the starter
folder from `http://localhost:8000/`.

---

## Module 1 — HTML is the skeleton

**Goal:** understand how a page is structured and change what the starter folder
says.

**Concepts:** elements, tags, attributes, nesting, semantic sections
(`header`, `main`, `section`, `nav`, `footer`), labels and buttons.

**Look at:** `games/_template/index.html` from top to bottom.

- `<head>`: title, description, stylesheet. Nothing visible.
- The back link (`<a href="../../index.html">`) that returns players to the
  arcade. Keep one in your game so people can find their way back.
- `<main class="starter">`: the visible content.
  - `h1` and `.pitch`: your game's title and one-line pitch.
  - `.toy`: the starter demo card (counter, message, buttons).
  - `.hint`: a short note about the folder rule.
- `<script src="game.js" defer>`: loads your behaviour after the HTML is ready.

**Do it (in a scratch copy of the template):**

1. Copy the starter:

   ```bash
   cp -r games/_template games/practice-yourname
   ```

   Windows PowerShell: `Copy-Item -Recurse games/_template games/practice-yourname`.

2. Change the `<title>`, meta description, `<h1>`, `.pitch` and button labels
   to describe a game you would like to build.
3. Add one new element inside `<main>`, e.g. a paragraph with a link to a game
   you love for inspiration.
4. Reload. Use DevTools → Elements to find your new element in the tree.
5. Break something on purpose (remove a closing `</div>`), reload, and look at
   how the page changes. Fix it.

**Remember:** HTML is for *meaning*, not looks. A button is a `<button>`, an
input has a `<label>`, a main heading is `<h1>`. That makes the page work for
keyboards and screen readers too — and you can style it however you want.

**Done when:** your scratch page has your own title and copy, and you can
explain what each section inside `<main>` is for.

**Reference:** MDN — [HTML basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content).

---

## Module 2 — CSS: make it yours

**Goal:** understand how styling works and give the starter folder a look that
is completely your own.

**Concepts:** selectors, classes, the box model, borders and shadows, flexbox,
grid, transforms, media queries, CSS custom properties (variables).

**Look at:** `games/_template/style.css` and `games/sky-stack/style.css`.

- The starter uses its own variables at the top of `style.css`:
  `--bg`, `--ink`, `--violet`, `--lime`, and its own rounded, playful look.
- Sky Stack uses another set entirely (`--night`, `--gold`, `--coral`) plus a
  CSS sunset sky: gradients, stars, clouds, a sun and hills — all CSS.
- **Neither game uses `css/fcs.css`.** That file is only for the arcade shell
  (homepage, shelves, docs), where tokens like `--paper`, `--accent` and
  `[data-theme="dark"]` keep the FCS site consistent.
- Look at `css/arcade.css` only if you are curious how the arcade shell gets
  its tilted cards and slanted buttons. You do not need any of it in your game.

**Do it:**

1. Open `games/practice-yourname/style.css`.
2. Change the palette: pick 3–4 colours that fit your game's idea and replace
   the starter's values. Try a different font stack (system fonts work offline;
   web fonts are fine too).
3. Restyle the `.toy` card — different corners, shadows, background, maybe a
   gradient or a subtle pattern. Make one button feel completely different.
4. Add one game-specific class of your own (e.g. `.my-score-board`) and style
   it. Add it to your HTML.
5. Resize the browser to 360 px wide. Fix anything that overflows or is hard to
   tap (aim for at least 40 px tall tap targets).
6. If you have a laptop/desktop, also check a wide window — does your game
   still look intentional?

**Good-practice notes (not rules):**

- Keep CSS variables for colours so you can retheme quickly.
- Style with classes, not deep tag nesting. Keep game CSS in your folder.
- Use `rem` for font sizes and spacing; `clamp()` is your friend for big
  headings that adapt to phone and desktop.
- Respect `prefers-reduced-motion` for non-essential animation.
- Think about colour contrast and never rely on colour alone to carry meaning.

**Done when:** your game looks like *your* game at 360 px and on desktop, and
you can explain where its colours and fonts come from.

**Reference:** MDN — [Learn CSS](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics).

---

## Module 3 — JavaScript: state → render → events

**Goal:** understand the pattern behind most browser games and make the starter
counter behave differently.

**Concepts:** variables, objects, functions, `document.getElementById`,
`textContent`, `addEventListener`, `event.preventDefault()`, state-driven UI.

**Look at:** `games/_template/game.js`. It is short on purpose:

1. **Elements** — grab the page pieces you will update (`countEl`, `noteEl`,
   `tapBtn`, `resetBtn`).
2. **State** — one object holds everything the game knows (`{ count: 0 }`).
3. **Render** — `render()` paints the page from state. No rules here.
4. **Events** — handlers change state, update the message, then call `render()`.

The loop is always:

```text
player does something  →  change state  →  render()  →  screen matches state
```

**Do it:**

1. In `games/practice-yourname/game.js`, add a `lives` field to `state`
   (start with 3) and show it in the page.
2. Make every 5th tap cost a life, and stop the counter when lives reach 0
   (the tap button should no longer add taps; a reset brings lives back).
3. Add a new message for the "game over" state.
4. Check that all display text is updated from `render()` or a helper — never
   leave the screen and state disagreeing.

**Debugging habit:** put `console.log(state)` inside the click handler and
watch the state change in DevTools → Console. Remove it before committing.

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

**Worked example:** read `games/sky-stack/game.js` and play Sky Stack.

- Sky Stack stores blocks as fractions (`x` and `w` from `0..1` of the playfield
  width), so the tower adapts to phone and desktop without recomputing.
- `spawnMoving()` gives each sliding block its width, starting side, speed and
  colour. Speed increases gradually with `score`.
- `drop()` does the real game logic: overlap with the block below becomes the
  new top; the overhang becomes falling debris; a near-perfect drop snaps,
  grows the block and shows **PERFECT!**; a complete miss ends the game.
- `frame()` is one `requestAnimationFrame` loop: move the block, ease the camera
  toward the tower top, update falling pieces, draw.
- `endGame()` updates the best score (`localStorage` in `try/catch`), fills the
  game-over card and moves focus to **Play again**.

**Pick one idea** (small is good — one screen, one core mechanic):

- Tower stacker (Sky Stack's cousin with your own twist)
- Memory match (grid of cards, pairs, move counter)
- Reaction timer (wait for green, click fast, best time)
- Rock–paper–scissors (best of five, scoreboard)
- Tic-tac-toe (two players on one phone, win detection)
- A tiny canvas game (paddle + ball, dodge the blocks, flappy jumper)

**Do it:**

1. Write your game's **rules in plain sentences** as comments at the top of
   `game.js`. Example: "A round lasts 30 seconds. Tapping a mole scores 1.
   Missing costs nothing. Highest score wins."
2. List the fields your `state` needs. Start minimal — add fields only when a
   rule needs them.
3. Build the smallest playable version first: one action, one outcome. Test.
4. Add the second rule (win/lose, timer, difficulty). Test again.
5. Handle bad input (empty, wrong type, out of range) with a friendly message —
   never let `NaN` reach your state.
6. Make **Reset / Play again** work from any state (playing, won, lost).

**Performance note:** only use a loop for things that move.
`requestAnimationFrame` for canvas animation; `setInterval` for clocks and
countdowns; plain events for turn-based games. Clear intervals/timeouts on
reset.

**Done when:** a stranger can open your game, understand the goal from the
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

Namespace keys with `fcs-arcade.<slug>.` so games do not overwrite each other on
the same origin.

**Accessibility checklist (good practice for every game):**

- Every control is a real `<button>` or a labelled input (`<label for="…">`).
- Important changes appear in an element with `role="status"` or
  `aria-live="polite"` (do not announce every animation frame).
- Focus ring stays visible — style `:focus-visible` for your own theme.
- After a game ends, move focus to a sensible control such as **Play again**.
- Do not rely on colour alone to say "correct" / "wrong" / "perfect" — pair
  colour with words, icons or shape.
- If you use `innerHTML`, only with values you control or after escaping user
  text; prefer `textContent` for user input.
- Keep tap targets at least ~40 × 40 px.
- Support keyboard alongside touch: e.g. Sky Stack accepts tap, `Space` and a
  visible **DROP** button.

**Do it:**

1. Add a best score, streak or personal record (optional but recommended).
2. Play your game using only the keyboard (Tab, Enter, Space, arrows).
3. Open it on a phone if you have one (same Wi-Fi:
   `http://<your-computer-ip>:8000/games/<slug>/`).
4. Test at 360 px and on desktop. Rotate the phone — does it still work?
5. Read every visible sentence aloud. Is there any jargon a new player would
   miss? Rewrite it.
6. Add a short `README.md` in your game folder: how to play, what you learned,
   what you want feedback on.

**Done when:** keyboard-only play works end to end, the layout has no
unintended horizontal scrolling, important feedback is announced, and the
console is clean.

---

## Module 6 — Ship it: WIP first, Featured when ready

**Goal:** get your game live on **Show your Creativity**, then (when it feels
ready) through a Featured review onto **Featured Games**.

**Concepts:** Git working tree, branch, commit, push, pull request, code
review, GitHub Actions deploy, WIP vs Featured.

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
   git commit -m "feat(game): add my-game build"
   git add js/games.js games/my-game/README.md
   git commit -m "feat(game): register my-game as wip"
   ```

4. In `js/games.js`, give your game an entry with `status: "wip"` (no numbers,
   no slots — just a unique `slug` matching your folder). Run the checks:

   ```bash
   npm test
   ```

   Fix anything it reports. It checks the registry fields, your folder +
   `index.html`, local links and JavaScript syntax — not your theme or code
   style.

5. Push your branch:

   ```bash
   git push -u origin game/my-game-yourname
   ```

6. Open a pull request on GitHub using the template. Include:
   - what the game is and how to play,
   - a phone-width screenshot,
   - **what you learned / found tricky**,
   - anything you want a reviewer to look at.
7. Respond to review comments with new commits on the same branch. When the
   reviewer approves and checks pass, a maintainer merges it.
8. Watch the **Actions** tab. The workflow runs `npm test` and deploys the site
   to GitHub Pages. Open the live arcade — your game is now on **Show your
   Creativity**, playable by everyone.
9. Keep building! Push updates whenever; each merged PR refreshes the live
   build on the floor.
10. **When it feels ready:** open a **Featured review request** issue with your
    game's slug. A maintainer plays it and gives notes or approves. Once
    approved, the status flips to `"featured"` and your game moves to
    **Featured Games** — every approved game gets featured, no cap. Ask a lead
    to add it to `docs/PROGRESS.md` (or suggest the entry in your PR). Your
    game README is your own learning record.

> Prefer to keep your game private until it is ready? Build locally or in a
> fork and open the PR only when you want a Featured review. The open floor is
> opt-in by pushing early.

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

**Done when:** your PR is merged, the deploy is green, your game appears on
Show your Creativity (and later Featured Games if you request it), and the
build log mentions it.

---

## Appendix A — A four-session mentor plan

Each session is ~90 minutes: 15 minutes demo/discussion, 50–60 minutes
building, 15 minutes show-and-tell. Juniors work in pairs or solo.

| Session | Focus | Mentor check-in questions |
|---------|-------|---------------------------|
| **1. Skeleton & style** | Modules 0–2. Setup, copy template, write HTML copy, restyle one piece in their own theme | "Show me your page at 360 px. Where did your colours/fonts come from? What does this button do?" |
| **2. Rules & state** | Modules 3–4. Modify starter, write game rules in comments, build smallest playable loop | "What is in your `state`? Where do you change it? Where does the screen update?" |
| **3. Finish & polish** | Modules 4–5. Win/lose/restart, best score, keyboard test, phone test, README | "Play a full round for me. Now do it with only the keyboard. What happens if you press reset mid-game?" |
| **4. Ship & celebrate** | Module 6. Branch, commits, `npm test`, PR, review swap, WIP launch, Featured request | "What was the hardest bug? What did you learn? What would you tell the next builder?" |

**Mentor ground rules**

- Let the builder type and make the mistakes. Pair-program from the side, do
  not take the keyboard.
- Keep scope small: a finished tiny game beats an unfinished ambitious one.
- **Do not sand off their style.** If a game's theme is weird, let it be weird —
  coach usability and bugs, not taste.
- Encourage pushing a `"wip"` build early so the community can playtest.
- Aim to review a PR within two days. Use the review etiquette in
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
9. **Run `npm test`** — it catches missing files, broken links, registry typos
   and syntax errors.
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
| **Token** | A named CSS variable, e.g. `--accent`; the arcade shell keeps its FCS colours in `css/fcs.css` |
| **Repository (repo)** | The project folder tracked by Git and hosted on GitHub |
| **Branch** | A parallel line of work where you make changes safely |
| **Commit** | A saved snapshot with a message |
| **Pull request (PR)** | A request to review and merge your branch into `main` |
| **WIP** | Work in progress — on FCS Arcade, `status: "wip"` puts a game on Show your Creativity |
| **Featured review** | The friendly check a game passes to move from Show your Creativity to Featured Games |
| **Deploy** | Publishing the site so anyone can open it |

## Where to learn more

- MDN Web Docs — [Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- MDN — [HTML](https://developer.mozilla.org/en-US/docs/Web/HTML), [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS), [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript), [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API), [Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- GitHub Skills — [GitHub Pages](https://github.com/skills/github-pages) and [review pull requests](https://github.com/skills/review-pull-requests)
- The main FCS site source — [`fcs-site`](https://github.com/BhairabMahanta/fcs-site) (the arcade shell's brand reference; do not edit it from this repo)
- The arcade's Featured worked example — [`games/sky-stack/game.js`](../games/sky-stack/game.js)
- The blank-canvas starter — [`games/_template/`](../games/_template/)
