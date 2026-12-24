# FCS Arcade

**Small games. Free code. No lock.**

A public arcade by [The Free Code Subculture](https://thefreecodesubculture.github.io/fcs-site/):
an open floor for games built in public. Two shelves, unlimited games, no
numbered slots, and **every game keeps its own theme** — the arcade shell stays
FCS, while each game folder does its own thing.

**Live site:** https://bhairabmahanta.github.io/fcs-game-site/

> **Repo home:** currently hosted under [BhairabMahanta/fcs-game-site](https://github.com/BhairabMahanta/fcs-game-site)
> while the arcade gets on its feet. It will move under the
> [TheFreeCodeSubculture](https://github.com/TheFreeCodeSubculture) organisation
> when the time comes, and accounts/WIP uploads/Featured approvals are planned
> for the FCS backend on Hostinger.

## Two shelves, unlimited games

| Shelf | `status` in `js/games.js` | What it is |
|-------|---------------------------|------------|
| **Featured Games** | `"featured"` | The highlight shelf: ready, approved games. Every approved game gets featured — no cap, no replacements. |
| **Show your Creativity** | `"wip"` | The open floor: anyone can push a game while it is still being built. The community can play the latest build, test it, and send ideas. |

There is **no slot system** — no "Cabinet 04", no "claim a slot", no limit on
how many games exist. A game's identity is its folder name (`games/<slug>/`).

### What is on the shelves right now

| Shelf | Game | Status | Built by |
|-------|------|--------|----------|
| Featured Games | [Sky Stack](games/sky-stack/) | Playable | FCS Arcade |
| Show your Creativity | *No builds on the floor yet — be the first* | Open | — |

The full story of how this repo got here — decisions, what shipped, what we
learned — lives in [`docs/PROGRESS.md`](docs/PROGRESS.md).

## How building works

1. **Pick any unused folder** under `games/` — e.g. `games/moon-bakery/`. Copy
   [`games/_template/`](games/_template/) or start from a blank `index.html`.
2. **Build in your own theme.** Colours, fonts, layout, canvas, libraries,
   single file or many — inside your folder, you make the rules. The only
   requirement is that the game runs from `games/<slug>/index.html`.
3. **Push it as you build.** Register it in `js/games.js` with
   `status: "wip"`. Once merged, it appears on **Show your Creativity** and
   anyone can play the current build, test it, and send feedback while you keep
   pushing. Prefer to keep it private until it is ready? Develop locally or on
   a fork and open the PR when you are done.
4. **Request Featured.** When it feels ready, open a **Featured review request**
   issue with the game's slug. A maintainer plays it; once approved, it moves
   to **Featured Games** on the highlight shelf. Unlimited, always.

Community members can suggest changes and open PRs on any game; the game's
maker approves changes to their folder (maintainers step in only if a maker is
unreachable). With accounts on the future FCS backend, ownership and approvals
will move into proper authentication.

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

The checks validate the game registry, each game's folder + `index.html`,
optional cover images, local links, JavaScript syntax and the FCS brand tokens
— the same command runs on every deploy. They do not impose a theme, library or
file-structure rule on your game folder.

## Project map

```text
fcs-game-site/
├─ index.html               # FCS landing page: hero, Featured Games, Show your Creativity, build guide
├─ css/
│  ├─ fcs.css               # FCS brand layer for the arcade shell (tokens, light/dark, nav, footer)
│  └─ arcade.css            # Landing-page style: hero collage, game cards, open-floor panel
├─ js/
│  ├─ theme-init.js         # applies saved/system theme before first paint
│  ├─ theme.js              # light/dark toggle (localStorage key "fcs-theme")
│  ├─ games.js              # THE registry: unlimited entries, status "featured" or "wip"
│  └─ site.js               # renders both shelves, covers, counters, mobile nav
├─ games/
│  ├─ _template/            # blank-canvas starter folder with its own sample theme + README
│  └─ sky-stack/            # Featured Game: one-tap tower builder (its own sunset theme)
├─ assets/brand/            # favicons, Icarus mark, icon sprite for the arcade shell
├─ docs/
│  ├─ LEARNING.md           # learning path for builders and mentors
│  └─ PROGRESS.md           # dated build log — shipped, decisions, learned, next
├─ .github/
│  ├─ workflows/pages.yml   # runs `npm test`, deploys the repo root to GitHub Pages
│  ├─ ISSUE_TEMPLATE/       # game idea, featured review request, bug report, learning task
│  └─ pull_request_template.md
├─ scripts/check.mjs        # zero-dependency checks (`npm test`)
├─ CONTRIBUTING.md          # open-floor workflow, ownership, review etiquette
└─ LICENSE                  # MIT (code); brand assets noted in assets/brand/README.md
```

## How the site is put together

- **Static, no framework, no backend yet.** Every page is plain HTML, CSS and
  JS served by GitHub Pages. `js/games.js` sets `window.FCS_GAMES`;
  `js/site.js` splits entries into `featured` and `wip` and renders the two
  shelves. The shape of a registry entry is ready for a future API from the FCS
  backend to serve the same fields.
- **FCS shell, free games.** The homepage, cards, docs and navigation use The
  Free Code Subculture brand (Cream `#FFF7E4`, Yellow `#FCCE37`, Black, Red
  `#D12D2D`; Archivo + Archivo Mono) via `css/fcs.css`. Game pages do **not**
  import `fcs.css` — Sky Stack has its own sunset theme in `games/sky-stack/`,
  and the starter folder has a completely different demo theme.
- **Cards can show a game's personality.** Optional `cover` (an image inside
  the game folder) and `accent` (hex colour) fields make the shelf card echo
  the game's own look while the arcade shell stays FCS.
- **GitHub Pages via Actions.** `.github/workflows/pages.yml` runs `npm test`,
  uploads the repo root and deploys on every push to `main` (or manually from
  the Actions tab). Pages source is set to **GitHub Actions**.
- **Local-first, no tracking.** No analytics, no cookies, no accounts yet. Best
  scores live in each game's own `localStorage`.

## Add a game in five steps

1. **Pick a folder** — copy `games/_template/` to `games/<slug>/` (lowercase,
   dashes). Copying is optional; a single `index.html` is enough.
2. **Build your game** — your theme, your code, your rules inside that folder.
   Add a link back to `../../index.html` so players can return to the arcade.
3. **Register it** — add one entry to `js/games.js` with `slug`, `title`,
   `blurb`, `author`, `tags`, `status: "wip"` (plus optional `owner`, `cover`,
   `accent`).
4. **Test it** — local server, phone width, desktop, keyboard, and `npm test`.
5. **Open a PR** — merging puts a `wip` game live on **Show your Creativity**.
   When it is ready, open a **Featured review request**; once approved, flip
   `status` to `"featured"` and it moves to **Featured Games**.

The detailed checklist lives in
[`games/_template/README.md`](games/_template/README.md).

## Documentation for learners and mentors

| Doc | Who it is for | What is inside |
|-----|---------------|----------------|
| [`docs/LEARNING.md`](docs/LEARNING.md) | Builders and mentors | Six-module path from first page to shipped game, mentor session plan, debugging checklist, glossary |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Everyone | Open-floor workflow, WIP → Featured path, folder ownership, review etiquette |
| [`games/_template/README.md`](games/_template/README.md) | Builders | Copy-me steps, registry fields, two shelves, testing, PR flow |
| [`docs/PROGRESS.md`](docs/PROGRESS.md) | Everyone | Dated build log: shipped work, decisions, lessons, next steps |
| [`games/sky-stack/README.md`](games/sky-stack/README.md) | Builders | Worked example: how the first Featured Game is built |

## Credits and licence

- **Sky Stack** and the arcade's own code: [MIT](LICENSE) © The Free Code
  Subculture contributors.
- **Brand assets** of the arcade shell (Icarus mark, favicons, icon sprite,
  colours, shell fonts): The Free Code Subculture identity — copied unchanged
  from `fcs-site` for theme fidelity. See
  [`assets/brand/README.md`](assets/brand/README.md). Game folders are free to
  use their own themes and assets.
- **Icons:** [pixelarticons](https://pixelarticons.com) 2.4.1 (MIT) inside
  `assets/brand/icons.svg`.
- **Shell fonts:** Archivo and Archivo Mono via Google Fonts (SIL Open Font
  License).
- **Quote:** “No great thing is created suddenly.” — Epictetus.

Play must stay public.
