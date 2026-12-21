# Contributing to FCS Arcade

Welcome! This repo is a **learning arcade**: juniors build real, playable
games in public and mentors help them ship. You do not need to be an expert to
start — you need a small idea, a branch and a pull request.

If this is your first contribution, read [`docs/LEARNING.md`](docs/LEARNING.md)
first, then come back here for the rules of the road.

## Ways to help

- **Build a cabinet** — claim an open slot (02, 03, …) or propose your own idea.
- **Improve an existing cabinet** — bug fix, accessibility, mobile polish, new
  feature (open an issue or PR and say what you are changing).
- **Improve the arcade shell** — theme, shelf, docs, checks.
- **Write learning notes** — a short how-to or a gotcha you hit in `docs/`.
- **Mentor a review** — kind, specific feedback on a junior's PR is a
  contribution too.

## The GitHub flow we teach

Every change goes through a branch and a pull request (PR). `main` is always
deployable.

1. **Find or open an issue.**
   - New game: use the **Game idea** issue template, or pick an open slot card
     and say you are claiming it.
   - Bug: use **Bug report**.
   - Not sure where to start? Open a **Learning task** issue and ask a mentor.
2. **Create a branch** from a fresh `main`:

   ```bash
   git switch main
   git pull
   git switch -c game/snake-yourname
   ```

   Branch names:

   | Work | Branch example |
   |------|----------------|
   | New game | `game/snake-yourname` |
   | Game update | `game/snake-fix-restart` |
   | Site / theme / bug | `fix/mobile-nav`, `feat/hero-banner` |
   | Docs | `docs/learning-session-1` |

3. **Do the work in small commits.** Commit messages in plain past/present
   tense, with a short prefix:

   ```text
   feat(game): add snake cabinet
   fix(game): keep snake inside the board on wrap
   docs: add snake notes to the build log
   ```

4. **Test locally** (see the checklist below) and run `npm test`.
5. **Open a PR** using the repository template. Fill in **what it does**,
   **what you learned / found tricky**, and the checklist. Attach a phone-width
   screenshot (light and dark) for any visual change.
6. **Review.** A mentor (or another builder) reads the code and plays the game.
   Expect questions and suggestions — that is the learning. Push fixes to the
   same branch; the PR updates automatically.
7. **Merge and ship.** Once approved and checks pass, a maintainer merges to
   `main`. GitHub Actions deploys the arcade automatically in a minute or two.

> **Please do not push directly to `main`.** Even maintainers use PRs for game
> work, so every change has a review trail.

### Working with a fork

If you are not a collaborator on the repo, click **Fork** on GitHub, do the
same branch/commit/PR steps on your fork, and open the PR against
`main`. If you are a collaborator, work on branches in the same repo (simpler
for reviewing and previewing).

## Arcade rules

Every cabinet lives in its own folder under `games/<slug>/` and must follow
these rules:

- **Plain HTML, CSS and JavaScript only.** No frameworks, no bundler, no build
  step, no CDN libraries. Browser APIs are enough.
- **Self-contained.** All files stay inside `games/<slug>/`. Shared theme
  styles come from `../../css/fcs.css`; do not edit shared files for a
  game-specific need.
- **Mobile-first.** Playable on a 360 px wide phone, in portrait, with touch.
  Test at phone width before opening a PR.
- **Keyboard accessible.** Use real `<button>` and labelled inputs, keep
  visible focus, make every action doable without a mouse, and use
  `role="status"` / `aria-live="polite"` for important feedback.
- **Both themes.** Use `var(--...)` tokens (`--paper`, `--ink`, `--accent`,
  `--red`, etc.) rather than hard-coded colours. Test the light/dark toggle.
- **No network calls, no tracking, no accounts.** Nothing leaves the player's
  device. Best scores belong in `localStorage` inside `try/catch`.
- **Original assets only.** Draw with CSS/SVG/canvas or use assets you made or
  that have a clear licence (credit them in your game README). Do not copy
  copyrighted characters, art, music or UI from other games (including the
  Persona 5-inspired look of the arcade itself — take the energy, not the
  assets). Keep content suitable for a college community.
- **Keep it light.** Aim for under ~1 MB of new files. Ask first in an issue if
  you need something bigger (audio, images).
- **Write a game README.** Include how to play, what you learned or found
  tricky, and what you would add next.
- **Do not edit `games/_template/`.** Copy the folder and rename the copy so
  the next builder starts clean.
- **Do not edit `fcs-site`.** It is the read-only brand/theme reference for
  this repo.

### Registering your cabinet

After your game works, add one entry to `js/games.js`:

```js
{
  slug: "my-game",          // must match games/my-game/
  title: "My Game",
  blurb: "One or two sentences for the shelf card.",
  author: "Your Name",
  status: "live",           // "live" | "wip" | "open"
  tags: ["Arcade", "2 min"],
  number: "02",             // unique two-digit cabinet number
},
```

Open slots use `slug: null`, `status: "open"`, and a `link` (default `#build`).
Leave slot placeholders alone unless you are claiming that specific slot.

### Build log

`docs/PROGRESS.md` is the public record of everything we ship and learn. Leads
update it when a game merges or a milestone finishes. In your PR description
(and game README), include a line or two under **What I learned / found
tricky** — whoever updates the build log will use it.

## Before opening a PR — checklist

- [ ] `python -m http.server 8000` serves the site; my cabinet opens at
      `http://localhost:8000/games/<slug>/` and my card appears on the shelf.
- [ ] I can play a full round: start, win/lose (if any), and restart.
- [ ] It works at **360 px width** and on a real phone if I have one.
- [ ] Light **and** dark theme both look right after a refresh (no flash).
- [ ] Keyboard-only play works; focus is visible; important updates are
      announced.
- [ ] Browser console has no errors.
- [ ] `npm test` passes (run from the repo root; needs Node 20+).
- [ ] Local paths are relative and all files live inside `games/<slug>/`.
- [ ] `games/<slug>/README.md` exists and explains how to play + what I learned.
- [ ] `js/games.js` has my entry (or the existing entry still works).
- [ ] No changes to `games/_template/`, `fcs-site`, or other people's games.

## Review etiquette

**For authors**

- Open the PR even if you are unsure — say "not ready for merge, please look
  at X". Ask questions early in the PR or in a Learning task issue.
- Review comments are about the code, not about you. If you disagree, explain
  why; if you are stuck, say so.
- After pushing fixes, re-request review or leave a comment ("ready for another
  look"). Do not silently disappear.

**For reviewers (mentors and peers)**

- Play the game first, then read the code. Say what works before what needs
  changing.
- Be specific and kind: point to a line, explain *why*, suggest a direction
  rather than rewriting it for them.
- Separate **must fix** (broken, inaccessible, rule violation) from **nice to
  have** (ideas, polish). Let the junior make the changes.
- Approve when it is playable, safe and meets the rules. Aim to review within a
  couple of days so learners keep momentum.
- If a PR needs a lot of work, offer a short pairing session or a Learning task
  instead of a wall of comments.

## Reporting bugs and proposing ideas

Use the issue templates:

- **Game idea** — pitch a cabinet, claim a slot, or bring your own idea.
- **Bug report** — something broken on the shelf or in a cabinet. Include page,
  device/browser, what happened, what you expected, and a screenshot if you can.
- **Learning task** — a small guided exercise for practice or a "how do I…"
  question.

## Roles (for now)

- **Leads / maintainers** — review and merge PRs, keep `docs/PROGRESS.md` up to
  date, onboard juniors, manage repo settings and deploy access.
- **Mentors** — review PRs, run pairing sessions, suggest `good first issue`
  tasks.
- **Builders** — everyone else, including first-timers. Your first PR can be a
  one-line fix or a whole cabinet.

Branch protection (require a PR + one approval before merging to `main`) will
be switched on once the first junior cohort has access. Until then, follow the
PR flow by habit.

## Licence

By contributing you agree your code is released under the repository's
[MIT licence](LICENSE). Brand assets in `assets/brand/` remain The Free Code
Subculture identity assets (see [`assets/brand/README.md`](assets/brand/README.md)).
