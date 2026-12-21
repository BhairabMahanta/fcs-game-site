# FCS Arcade

**Small games. Free code. No lock.**

A public arcade by [The Free Code Subculture](https://thefreecodesubculture.github.io/fcs-site/):
tiny browser games built in the open by students, with every cabinet's source
readable, remixable and free. Plain HTML, CSS and JavaScript — no framework,
no build step, no tracking.

**Live site:** https://bhairabmahanta.github.io/fcs-game-site/

> **Repo home:** currently hosted under [BhairabMahanta/fcs-game-site](https://github.com/BhairabMahanta/fcs-game-site)
> while the arcade gets on its feet. It will move under the
> [TheFreeCodeSubculture](https://github.com/TheFreeCodeSubculture) organisation
> once the first junior cohort is onboarded — links will be updated in one pass.

## What is on the shelf

| Cabinet | Game | Status | Built by |
|---------|------|--------|----------|
| 01 | [Guess the Number](games/guess/) | Playable | FCS starter cabinet |
| 02 | Slot open | Waiting for a builder | You? |
| 03 | Slot open | Waiting for a builder | You? |

The full story of how this repo got here — decisions, what shipped, what we
learned — lives in [`docs/PROGRESS.md`](docs/PROGRESS.md).

## Run it locally

No install, no build step. From the repo root:

```bash
python -m http.server 8000
```

Open <http://localhost:8000/>. (On Windows use `python`; on Linux/macOS use
`python3` if `python` is not available.)

Run the repo checks (Node 20+, zero dependencies):

```bash
npm test
```

The checks validate the game registry, required cabinet files, local links,
JavaScript syntax and the FCS brand tokens — the same command runs on every
deploy.

## Project map

```text
fcs-game-site/
├─ index.html               # RFC-memo landing page: hero, game shelf, build guide
├─ css/
│  ├─ fcs.css               # FCS brand layer: tokens, light/dark, nav, buttons, footer
│  └─ arcade.css            # Home page: hero collage, cabinet cards, build section
├─ js/
│  ├─ theme-init.js         # applies saved/system theme before first paint
│  ├─ theme.js              # light/dark toggle (localStorage key "fcs-theme")
│  ├─ games.js              # THE registry: one entry per cabinet on the shelf
│  └─ site.js               # renders the shelf, mobile nav, scroll spy, year
├─ games/
│  ├─ _template/            # copy-me starter cabinet + README checklist
│  └─ guess/                # Cabinet 01 — Guess the Number (worked example)
├─ assets/brand/            # favicons, Icarus mark, icon sprite (from fcs-site)
├─ docs/
│  ├─ LEARNING.md           # step-by-step learning path for juniors and mentors
│  └─ PROGRESS.md           # dated build log of everything shipped/decided
├─ .github/
│  ├─ workflows/pages.yml   # runs `npm test`, deploys the repo root to GitHub Pages
│  ├─ ISSUE_TEMPLATE/       # game idea, bug report, learning task
│  └─ pull_request_template.md
├─ scripts/check.mjs        # zero-dependency checks (`npm test`)
├─ CONTRIBUTING.md          # GitHub flow, arcade rules, review etiquette
└─ LICENSE                  # MIT (code); brand assets noted in assets/brand/README.md
```

## Add a game in five steps

1. **Claim a slot** — open a *Game idea* issue or pick an open cabinet (02, 03, …).
2. **Copy the starter** — copy `games/_template/` to `games/<slug>/` (lowercase,
   dashes, e.g. `games/memory-grid/`).
3. **Build it** — replace the tap-counter demo with your game in `index.html`,
   `game.js` and `style.css`. Follow the pattern: **state → render → events**,
   and use the `var(--...)` colour tokens so both themes work.
4. **Register it** — add one entry to `js/games.js` (`slug: "<slug>"`,
   `status: "live"`).
5. **Open a PR** — branch, test locally (`npm test` + phone width + both
   themes), fill in the PR template, ask for review. Merging to `main` deploys
   the arcade automatically.

The detailed version, with a checklist for every file, is in
[`games/_template/README.md`](games/_template/README.md).

## How the site is put together

- **Static, no framework.** Every page is plain HTML, CSS and JS. Game pages
  live in their own folder under `games/` and share `css/fcs.css` plus
  `js/theme-init.js` / `js/theme.js`. One broken game cannot break the shelf.
- **Shelf comes from one registry.** `js/games.js` sets `window.FCS_GAMES`;
  `js/site.js` renders the cards on load. Open slots (`slug: null`,
  `status: "open"`) send visitors to the build guide.
- **FCS theme, arcade energy.** Same brand tokens, fonts, RFC memo header,
  hard rules and offset shadows as the main [fcs-site](https://github.com/BhairabMahanta/fcs-site)
  (reference only — never edited from this repo). On top: slanted yellow/red
  slabs, halftone dots, tilted cabinets, hazard tape and a calling-card hero.
  Colours: FCS Cream `#FFF7E4`, FCS Yellow `#FCCE37`, Black `#000000`, FCS Red
  `#D12D2D`. Type: Archivo + Archivo Mono. Light/dark theme shares the
  `fcs-theme` storage key with the main site.
- **GitHub Pages via Actions.** `.github/workflows/pages.yml` runs `npm test`,
  uploads the repo root and deploys on every push to `main` (or manually from
  the Actions tab). Pages source is set to **GitHub Actions**.
- **Zero backends.** No accounts, no database, no analytics, no cookies. Best
  scores stay in each visitor's `localStorage`.

## Documentation for learners and mentors

| Doc | Who it is for | What is inside |
|-----|---------------|----------------|
| [`docs/LEARNING.md`](docs/LEARNING.md) | Juniors and mentors | Six-module path from first HTML page to shipped cabinet, session plan, debugging checklist, glossary |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Everyone | GitHub flow, branch/commit style, arcade rules, PR checklist, review etiquette |
| [`games/_template/README.md`](games/_template/README.md) | Builders | Copy-me steps, the state → render pattern, registering a game, testing |
| [`docs/PROGRESS.md`](docs/PROGRESS.md) | Everyone | Dated build log: shipped work, decisions, lessons, next steps |
| [`games/guess/README.md`](games/guess/README.md) | Builders | Worked example: what the first cabinet does and how it is structured |

## Credits and licence

- **Code:** [MIT](LICENSE) © The Free Code Subculture contributors.
- **Brand assets** (Icarus mark, favicons, icon sprite, colours, fonts):
  The Free Code Subculture identity — copied unchanged from `fcs-site` for
  theme fidelity. See [`assets/brand/README.md`](assets/brand/README.md).
- **Icons:** [pixelarticons](https://pixelarticons.com) 2.4.1 (MIT) inside
  `assets/brand/icons.svg`.
- **Fonts:** Archivo and Archivo Mono via Google Fonts (SIL Open Font License).
- **Quote:** “No great thing is created suddenly.” — Epictetus.

Play must stay public.
