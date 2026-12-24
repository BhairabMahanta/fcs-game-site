# FCS Arcade — build log

A running public record of what we shipped, what we decided, what we learned
and what comes next. **Newest entries go at the top.** Old entries are never
rewritten — if something changes, add a new entry that says so.

| Field | What to write |
|-------|---------------|
| **Shipped** | Concrete things someone can click or read now |
| **Decisions** | Choices that will matter later, with the reason |
| **Learned** | What worked, what broke, what we would do differently |
| **Next** | The smallest useful next step |

Leads update this log when a milestone finishes or a game merges. Juniors
record their own learning in `games/<slug>/README.md` and in the "What I
learned" section of their pull request.

---

## 2026-12-24 — M3: Featured Games + Show your Creativity (no more slots)

**Shipped**

- Retired the slot system completely — no numbered cabinets, no "open slots",
  no cap. The arcade now has two shelves driven by `status` in `js/games.js`:
  - **Featured Games** (`status: "featured"`) — the approved highlight shelf.
  - **Show your Creativity** (`status: "wip"`) — the open floor where anyone
    can push a work-in-progress build and the community can play, test and help.
- New **Sky Stack** Featured Game (`games/sky-stack/`) replaces Guess the
  Number as the showcase build: a one-tap tower stacker with its own sunset-sky
  theme, Canvas 2D, PERFECT snaps, falling overhang debris and a local best
  score. It uses no FCS CSS at all — proof that game folders own their theme.
- `games/guess/` removed (superseded by Sky Stack); all docs and checks updated.
- New blank-canvas starter (`games/_template/`) with its own playful lilac/lime
  demo theme, a back link and a rewritten README: one folder under `games/`,
  `index.html` as the only required file, full freedom inside.
- Home page restructured: hero, `01 Featured Games`, `02 Show your
  Creativity` (with open-floor invitation when empty), `03 Build in Public`
  (pick folder → push as wip → request Featured), updated CTA and build-log strip.
- Registry schema updated: `slug`, `title`, `blurb`, `author`, optional `owner`,
  `status: "wip" | "featured"`, `tags`, optional `cover` (image inside the game
  folder) and `accent` (hex colour). No `number`, no `open` status.
- Cards show a game's own `cover` art and `accent` shadow; fallback art uses
  initials when no cover is supplied.
- `scripts/check.mjs` relaxed to the new rule set: a game needs only
  `games/<slug>/index.html`; optional `cover` is validated; statuses are
  `wip`/`featured`; no numbers or slots.
- GitHub workflow docs/templates updated: new **Featured review request** issue
  template; Game idea, Bug report, Learning task and PR template rewritten for
  the two-shelf model. `CONTRIBUTING.md`, `README.md` and `docs/LEARNING.md`
  updated (freedom-first rules, WIP → Featured path, ownership).
- New `featured-review` label on the repo.

**Decisions**

- **Unlimited by design:** every builder gets a folder/slug; every approved game
  lands on Featured Games. No slots, no queue numbers, no displacement.
- **Two states only:** `"wip"` (Show your Creativity) and `"featured"`
  (Featured Games). Hidden/private development is the opt-out: build locally or
  on a fork and open the PR only when ready.
- **Folder containment is the only hard rule:** full design and code freedom
  inside `games/<slug>/`; the FCS brand stays on the arcade shell. The starter
  and Sky Stack use two different, non-FCS themes to make the freedom obvious.
- **Featured review is a quality pass, not a style pass:** reviewers check that
  it runs, plays start-to-finish, is safe/appropriate, and has a README — never
  that it matches the FCS look.
- **Static registry stays the source of truth for now**, shaped so the planned
  FCS backend on Hostinger (accounts/auth, WIP uploads, Featured approvals) can
  serve the same fields to `js/site.js` later.
- **Owner field added** for the future auth/approval flow; until then, community
  PRs to a game need the maker's approval via normal GitHub review.

**Learned**

- With no slots, the hard part for a builder is finishing and polishing, not
  getting permission — so the site should celebrate rough WIP builds loudly
  instead of hiding them.
- Separating the arcade shell from game pages (no shared CSS import) makes game
  folders truly independent and lets the shelf cards borrow each game's accent
  and cover art without breaking the FCS theme.
- Canvas games with normalized positions (`0..1` of the playfield) resize
  cleanly between phone and desktop.

**Next**

- First community build lands on **Show your Creativity** (status `"wip"`).
- Wire up the FCS backend on Hostinger: authentication, WIP submissions,
  Featured review approvals, owner-linked game folders.
- Add screenshots for the new shelves once a few WIP builds exist.

---

## 2026-12-21 — M2: Learning path, templates and the first cabinet

**Shipped**

- `docs/LEARNING.md` — six-module learning path from local setup to shipped
  pull request, plus a four-session mentor plan, debugging checklist and
  glossary.
- `CONTRIBUTING.md` — GitHub flow, branch/commit style, arcade rules, PR
  checklist and review etiquette.
- `docs/PROGRESS.md` — this build log.
- `games/_template/` — a working starter cabinet (tap counter) with heavy
  comments and a step-by-step `README.md` copy checklist.
- `games/guess/` — **Cabinet 01: Guess the Number**, the first playable game
  and worked example (state → render → events, input validation, range bar,
  10-guess limit, `localStorage` best score).
- `.github/ISSUE_TEMPLATE/` — Game idea, Bug report and Learning task
  templates; `.github/pull_request_template.md` with learning notes and a
  phone/theme/keyboard checklist.
- `scripts/check.mjs` + `package.json` — zero-dependency `npm test` checks:
  required files, registry validity, cabinet folders, local links, JS syntax,
  brand tokens. Runs before every deploy.
- GitHub labels for the workflow: `game-idea`, `learning`, `bug`, `docs`,
  `good first issue`, `help wanted`.

**Decisions**

- **Cabinet 01 is "Guess the Number"** rather than a blank template: juniors
  get a complete, working reference for rules, validation, accessibility and
  `localStorage` without paying for a framework.
- **`games/_template/` is excluded from the registry and checks-as-a-game** so
  it can stay a clean copy-me starter; the check script still validates its
  links and syntax.
- **Issue templates use plain Markdown with frontmatter**, matching the
  no-tooling style of the repo.
- **Progress entries are maintained by leads**, while juniors write game
  READMEs and PR learning notes — avoids merge conflicts when several PRs land
  near each other.
- **Guessing game best score is local-only** (`fcs-arcade.guess.best`), true to
  the no-backend, no-tracking rule.

**Learned**

- A tiny state object plus one `render()` function is enough structure for a
  real game, and it is easy to explain in a review.
- FCS brand fidelity + arcade energy comes from reusing the exact tokens and
  RFC skeleton, then adding slanted yellow/red slabs, halftone plates, tilted
  cabinets and the calling-card collage — no extra image assets beyond the
  mark and icons.
- A zero-dependency check script is a gentle first CI lesson: it gives
  immediate, specific feedback without asking juniors to learn npm tooling.

**Next**

- First junior claims **Slot 02** via a Game idea issue.
- Try the learning path with a real junior cohort and note what needs clearer
  explanation.

---

## 2026-12-21 — M1: GitHub repository and Pages deploy

**Shipped**

- Public repository: [`BhairabMahanta/fcs-game-site`](https://github.com/BhairabMahanta/fcs-game-site)
  (personal account for now; org transfer planned once the cohort is ready).
- `.github/workflows/pages.yml` — on every push to `main` (and manual
  `workflow_dispatch`): checkout → Node 20 → `npm test` → configure Pages →
  upload site artifact → deploy. Pages source set to **GitHub Actions**.
- Live at **https://bhairabmahanta.github.io/fcs-game-site/**.
- First deploy verified on 2026-12-21: workflow run succeeded, the live shelf
  renders all three cards, Cabinet 01 opens and Archivo / Archivo Mono load.
- Labels created for issues/PRs: `game-idea`, `learning`, `bug`, `docs`,
  `good first issue`, `help wanted`.

**Decisions**

- **Repo lives under Bhairab's account for now** so the site can ship and be
  tested immediately; moving to `TheFreeCodeSubculture` later is a repo
  transfer plus one pass over the hard-coded GitHub links in the HTML/docs.
- **Deploy the repo root as a static artifact** (no Jekyll build), like
  `fcs-site`; `.nojekyll` keeps folders like `games/_template/` served as-is.
- **Workflow runs `npm test` before deploy** so a broken registry or missing
  game file blocks publishing.
- **Branch protection deferred** until juniors are onboarded; until then the
  PR flow is taught and followed by habit.

**Learned**

- Explicitly setting Pages `build_type` to `workflow` avoids the legacy Jekyll
  deploy race seen on other FCS repos.
- Keeping the site dependency-free means the deploy workflow needs no
  `npm install` and finishes quickly.

**Next**

- Verify the first deploy and the live shelf from a phone.
- Onboard the first junior and turn on branch protection (PR + one approval).

---

## 2026-12-21 — M0: Foundations

**Shipped**

- Empty folder → working static site in `fcs-game-site`:
  - `css/fcs.css` — FCS brand layer: light/dark tokens (cream `#FFF7E4`,
    yellow `#FCCE37`, black `#000000`, red `#D12D2D`), RFC memo header, sticky
    nav, buttons, tags, footer, game-page nav, reduced-motion support.
  - `css/arcade.css` — arcade twist: slanted hero slabs, calling-card hero
    collage with the Icarus mark, halftone dots, hazard tape, tilted cabinet
    cards, numbered build steps, slab CTA band, build-log strip.
  - `index.html` — RFC 0002 home page: hero, shelf (`01`), build section (`02`),
    footer. Semantic landmarks, skip link, accessible theme toggle.
  - `js/theme-init.js` / `js/theme.js` — pre-paint theme + toggle using the
    shared `fcs-theme` key.
  - `js/games.js` — the single game registry; `js/site.js` renders cabinet
    cards, counts, mobile nav, scroll spy and year.
  - `assets/brand/` — favicons, `fcs-mark.png` and `icons.svg` copied
    unchanged from `fcs-site`, with source notes.
- Base docs: `README.md`, `LICENSE` (MIT), `.gitignore`, `.nojekyll`,
  `assets/brand/README.md`.

**Decisions**

- **Plain static HTML/CSS/JS, no framework, no build step** — matches
  `fcs-site`, keeps the learning curve on fundamentals and makes every page
  readable in View Source.
- **`fcs-site` stays read-only reference**; only the needed brand assets are
  copied. Theme tokens mirror `fcs-site/css/style.css`.
- **Visual direction:** keep the FCS RFC memo structure and typography exactly,
  then layer arcade + Persona 5-*inspired* energy (angular slabs, tilted
  cabinets, slanted stickers, halftone, red/yellow/black punching through
  cream) using only original CSS shapes — no copied characters, logos or art.
- **One registry (`js/games.js`) drives the shelf.** Cards are rendered by
  `js/site.js`; open slots are first-class cards that point to the build
  section.
- **Game folders are self-contained** (`games/<slug>/`), with shared theme/nav
  only. The first game is the worked example.

**Learned**

- `fcs.css` tokens transfer cleanly to an arcade skin: most of the energy came
  from transforms and layered CSS shapes, not new colours.
- The Icarus mark is black ink on transparency, so its hero mount must stay
  cream in both themes.
- Same `fcs-theme` key means a visitor's theme choice carries between the main
  site and the arcade on `github.io`.

**Next**

- M1: put it on GitHub with a Pages workflow.
- M2: write the learning path, template and first playable cabinet.

---

## Open floor and next steps

- [ ] First community build on **Show your Creativity** (`status: "wip"`).
- [ ] Onboard first cohort; enable branch protection (PR + 1 approval, checks).
- [ ] **FCS backend on Hostinger:** builder accounts/authentication, WIP game
      uploads, Featured review approvals, owner-linked game folders — serve the
      same fields `js/site.js` reads from `window.FCS_GAMES`.
- [ ] Move repo to `TheFreeCodeSubculture` org when ready; update Pages URL and
      GitHub links in `index.html`, footer, README, CONTRIBUTING, docs and issue
      config in one pass.
- [ ] Add a Playwright smoke check (both shelves render, Sky Stack starts and
      drops, starter runs, mobile nav, theme toggle) once games multiply.
- [ ] Add link-preview cards (1200×630) drawn at deploy time, like `fcs-site`.
- [ ] Optional: shared high-score helper if several games repeat the same
      `localStorage` pattern — only when the duplication is real.
