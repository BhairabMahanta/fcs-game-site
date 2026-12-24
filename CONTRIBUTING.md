# Contributing to FCS Arcade

Welcome! FCS Arcade is an **open floor**: anyone can build a game, push it
while it is still taking shape, and get it featured once it is ready. There are
**no slots, no numbering and no cap** — and inside your game folder, the design
and code are completely yours.

If this is your first contribution, read [`docs/LEARNING.md`](docs/LEARNING.md)
first, then come back here for the workflow.

## The two shelves

| Shelf | Registry status | What it means |
|-------|-----------------|---------------|
| **Show your Creativity** | `"wip"` | The open floor. Merge a working first version early; it goes live and the community can play the latest build, test it, and send ideas while you keep pushing. |
| **Featured Games** | `"featured"` | The highlight shelf. When the maker feels a game is ready, they open a **Featured review request**. A maintainer plays it; once approved, every game gets featured — there is no limit and nothing gets replaced. |

You can stay on Show your Creativity for as long as you like. If you would
rather keep a game private until it is ready, build locally or on a fork and
open the PR only when you want it on the arcade.

> **Coming later:** accounts, WIP uploads and Featured approvals are planned to
> move to the FCS backend on Hostinger, where authentication will manage game
> makers and ownership. Right now, everything runs through this repo and GitHub
> PRs with the same mental model.

## The only rule: one folder per game

A game lives in its own folder: `games/<slug>/`, where `<slug>` is lowercase
with dashes (e.g. `sky-stack`, `moon-bakery`, `tiny-racers`). The only required
file is **`games/<slug>/index.html`**.

**Inside your folder: full freedom.** Colours, fonts, layout, full-screen
canvas, pixel art, single-file HTML with inline CSS/JS, separate files, static
libraries, audio, images, whatever your game needs. You do **not** have to use
the arcade's FCS styles, tokens, fonts or theme. The FCS look belongs to the
arcade shell (homepage, shelves, docs); your game is its own world.

What goes outside your folder (home page, shelves, shared scripts and docs) is
maintained by the arcade. Keep your game's files inside `games/<slug>/`, register
it in `js/games.js`, and include a way back to `../../index.html` so players can
find the rest of the arcade.

**Housekeeping that keeps the arcade running for everyone**

- A game must run from static browser files (`index.html` in its folder) — the
  arcade is hosted on GitHub Pages and has no server-side runtime in this repo.
- Do not commit secrets, API keys, or anything illegal/harassing.
- Do not edit another maker's game folder without their approval (see
  [Ownership](#ownership-and-community-changes)).
- Do not edit `games/_template/` — copy it instead so the next builder gets a
  clean start.
- Do not edit `assets/brand/` or `fcs-site` — those are the arcade shell's brand
  assets.

## Ways to help

- **Build a game** — start in any unused folder under `games/`. Start small.
- **Share a build early** — set `status: "wip"` and merge; it lands on Show your
  Creativity and people can playtest and help.
- **Help on someone else's WIP** — play it, open a helpful issue, or send a
  small PR. The maker decides what goes into their folder.
- **Improve the arcade shell** — homepage, shelves, docs, checks.
- **Write learning notes** — a short how-to or a gotcha you hit in `docs/`.
- **Mentor a review** — kind, specific feedback on a junior's PR is a
  contribution too.

## The GitHub flow we teach

1. **Start from an issue (optional but friendly).**
   - New build: use the **Game idea** template if you want feedback or
     collaborators. You do not need permission to start.
   - Ready for the highlight shelf: use **Featured review request**.
   - Bug: use **Bug report**. Stuck? Open a **Learning task**.
2. **Create a branch** from a fresh `main`:

   ```bash
   git switch main
   git pull
   git switch -c game/my-game-yourname
   ```

   | Work | Branch example |
   |------|----------------|
   | New game | `game/sky-stack-yourname` |
   | Game update | `game/sky-stack-fix-perfect` |
   | Arcade shell / bug | `fix/mobile-nav`, `feat/hero-banner` |
   | Docs | `docs/learning-session-1` |

3. **Work in small commits**, e.g.:

   ```text
   feat(game): add my-game starter
   feat(game): add scoring and best time
   fix(game): keep targets inside the playfield on mobile
   ```

4. **Test locally** (checklist below) and run `npm test`.
5. **Open a PR** using the repository template. Say what the game is, how to
   play, whether it is `"wip"` or a Featured review request, and attach a
   phone-width screenshot.
6. **Review.** For a new `"wip"` game, a maintainer mostly checks that the folder
   runs and the registry is valid. For Featured, expect a friendly quality pass:
   does it start, play and finish cleanly on a phone?
7. **Merge and ship.** Merging to `main` deploys the arcade automatically in a
   minute or two.

> **Please do not push directly to `main`.** Even maintainers use PRs for game
> work, so every change has a review trail.

If you are not a collaborator, fork the repo, do the same branch/commit/PR steps
on your fork, and open the PR against `main`.

## Registering your game

Add one entry to `js/games.js`:

```js
{
  slug: "my-game",              // must match games/my-game/
  title: "My Game",
  blurb: "One or two sentences for the shelf card.",
  author: "Your Name",
  owner: "@your-github-handle", // optional; for future accounts/approvals
  status: "wip",                // "wip" -> Show your Creativity, "featured" -> Featured Games
  tags: ["Arcade", "2 min"],
  cover: "cover.svg",           // optional image inside your folder
  accent: "#ff7a59",            // optional hex colour for card accents
},
```

- **No numbers, no slots, no cap.** Just a unique `slug` matching your folder.
- **`status: "wip"`** puts it on Show your Creativity.
- **`status: "featured"`** is for games that have passed a Featured review
  (maintainers flip it when approving, or the maker does in the approved PR).
- `cover` must be a relative path inside your game folder; `accent` is any hex
  colour. Both are optional — without them the card uses the arcade's fallback
  art.

## Ownership and community changes

- The listed `author` / `owner` is the game's maker and default approver for
  changes inside `games/<slug>/`.
- Anyone may open issues, playtest notes and PRs for any game. **Changes to a
  game folder need the maker's approval** before a maintainer merges them. If
  the maker is unreachable for a long time, maintainers may step in to keep the
  game working.
- If you are the maker and want to hand a game over or add a co-maker, say so
  in an issue or PR and update `owner`.
- Once the FCS backend on Hostinger is wired up, accounts/authentication will
  manage builders, uploads and Featured approvals properly. Until then, this
  policy plus PR review is how it works.

## Before opening a PR — checklist

- [ ] My game lives entirely inside `games/<slug>/` with an `index.html` entry.
- [ ] A way back to the arcade is in the game: `<a href="../../index.html">← FCS Arcade</a>`.
- [ ] `js/games.js` has one entry for my game with the right `status`
      (`"wip"` for Show your Creativity, or `"featured"` only when approved).
- [ ] I can play a complete round: start → win/lose/finish → restart.
- [ ] It works at **360 px wide** (phone) and on desktop.
- [ ] Keyboard and touch controls work; focus is visible.
- [ ] Browser console has no errors.
- [ ] `npm test` passes from the repo root (needs Node 20+).
- [ ] `games/<slug>/README.md` explains how to play and what I learned (nice
      to have; required by the PR template for a new game).
- [ ] No changes to `games/_template/`, `assets/brand/`, `fcs-site`, or another
      maker's game folder without their approval.
- [ ] Screenshots (phone width) attached for visual changes.

## Featured review — what maintainers check

Featured Games is a highlight shelf, not a gate on your theme. Reviewers look
for:

1. **It runs cleanly** — loads from `games/<slug>/`, no console errors, works on
   a phone at 360–390 px and on desktop.
2. **It is playable** — clear goal/controls, can finish or restart, no dead
   ends. (It does not need to be big or polished like a commercial game.)
3. **It is respectful and safe** — appropriate for a college community, no
   secrets/tracking/malware, assets are original or properly licensed.
4. **It has a README** — how to play, controls, what is inside.

Reviewers do **not** ask you to match the FCS theme. Your theme is yours.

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
- Separate **must fix** (broken, inaccessible, unsafe) from **nice to have**
  (ideas, polish). Let the maker make the changes.
- For a `"wip"` game, do not demand finishing touches — the point is that it is
  playable while it is still being built. Approve when it runs and the folder is
  sane.
- Aim to review within a couple of days so learners keep momentum.

## Reporting bugs and proposing ideas

Use the issue templates:

- **Game idea** — pitch a build, find collaborators, ask for feedback.
- **Featured review request** — request promotion from Show your Creativity to
  Featured Games (or submit a ready game directly for review).
- **Bug report** — something broken on the arcade or in a game. Include page,
  device/browser, what happened, expected, steps and a screenshot if you can.
- **Learning task** — a small guided exercise or a "how do I…?" question.

## Roles (for now)

- **Leads / maintainers** — review and merge PRs, approve Featured requests,
  keep `docs/PROGRESS.md` up to date, onboard builders, manage repo settings
  and deploy access.
- **Mentors** — review PRs, run pairing sessions, suggest `good first issue`
  tasks.
- **Builders / makers** — everyone with a game folder. Your first PR can be a
  `"wip"` build that is barely a toy — that is the point of the open floor.

Branch protection (require a PR + one approval before merging to `main`) will
be switched on once the first builder cohort has access. Until then, follow the
PR flow by habit.

## Licence

By contributing you agree your code is released under the repository's
[MIT licence](LICENSE). Brand assets in `assets/brand/` remain The Free Code
Subculture identity assets (see [`assets/brand/README.md`](assets/brand/README.md)).
Each game's own assets stay credited in that game's README.
