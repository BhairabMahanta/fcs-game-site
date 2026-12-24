# Starter folder — build anything

This folder is a tiny working example with its own theme (a tap counter) so
you can see a game folder wired up. **Do not edit `games/_template/` itself** —
copy it, then make the copy yours so the next builder still has a clean start.

## The only rule: stay in your folder

Pick any unused name and make `games/<your-game>/`. Put an `index.html` in it
and build whatever you want inside:

- **Any theme** — colours, fonts, layout, full-screen canvas, pixel art,
  brutalist, pastel, whatever fits your game. Nothing has to match the arcade's
  FCS look. The starter's style is just an example.
- **Any structure** — keep `index.html` + `style.css` + `game.js`, or put
  everything in one `index.html`. Extra files, images, audio, fonts, libraries
  are all fine as long as they live in your folder and run in a browser.
- **Any idea** — arcade, puzzle, quiz, toy, experiment, story. Small and strange
  is welcome.

What lives outside your folder (the home page, shelves, shared docs, workflow)
is maintained by the arcade, not by your game. Keep your files inside
`games/<slug>/` and add a link back to `../../index.html` so players can find
the arcade again.

## 1. Copy and rename

From the repo root:

```bash
cp -r games/_template games/my-game
```

Windows PowerShell:

```powershell
Copy-Item -Recurse games/_template games/my-game
```

Use lowercase-with-dashes for the folder name (e.g. `sky-stack`, `moon-bakery`,
`tiny-racers`). That folder name is the game's `slug`.

## 2. Build your game

Open the files in `games/my-game/` and replace the starter demo. Search for
`TODO` in `index.html` for the first spots to change, then rewrite
`style.css` / `game.js` (or delete them and inline your own).

A few things worth doing (not enforced — just what makes a game pleasant):

- Works on a phone around 360 px wide AND on desktop.
- Buttons and inputs are reachable by keyboard; a visible `:focus-visible`
  style helps.
- Feedback for key moments (score, win/lose) is visible and announced — e.g.
  `role="status"` / `aria-live="polite"`.
- Your best score, if you keep one, uses `localStorage` inside `try/catch`.
- A link back to the arcade: `<a href="../../index.html">← FCS Arcade</a>`.
- Add a `README.md` in your folder: what the game is, how to play, what you
  learned, what you want help with.

## 3. Register your game

Open `js/games.js` and add one entry:

```js
{
  slug: "my-game",              // must match games/my-game/
  title: "My Game",
  blurb: "One or two sentences for the card on the arcade.",
  author: "Your Name",
  owner: "@your-github-handle", // optional for now; there for future accounts
  status: "wip",                // "wip" = Show your Creativity, "featured" = Featured Games
  tags: ["Arcade", "2 min"],
  // Optional — let your game's personality show on the card:
  // cover: "cover.svg",        // image inside your game folder
  // accent: "#ff7a59",         // any CSS hex colour
},
```

There are **no slots, no numbers and no cap** — add as many entries as there are
games; just give each one a unique `slug`. `cover` (relative to your game
folder) and `accent` are optional.

## 4. Two ways to be on the arcade

| Where | `status` | What it means |
|-------|----------|---------------|
| **Show your Creativity** | `"wip"` | Anyone can start here. Merge your first working version early and keep pushing updates — the community can play the latest build, test it and send ideas while you build. It is clearly marked as in progress. |
| **Featured Games** | `"featured"` | The highlight shelf for ready, approved games. When you feel your game is ready, open a **Featured review request** issue. A maintainer plays it; once approved, they move it to `"featured"` (or you do in the PR that closes the request). Every approved game gets featured — there is no limit. |

You can stay in `"wip"` as long as you like, or skip the open floor and open a
Featured review request straight away when your game is ready.

## 5. Test locally

From the repo root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/` and `http://localhost:8000/games/my-game/`, then:

- Play a full round: start → win/lose → restart.
- Check a phone-width viewport (360–390 px) and desktop.
- Run the repo checks (needs Node 20+): `npm test` — they verify your folder,
  `index.html`, registry fields and local links.

## 6. Open a pull request

1. Create a branch: `git switch -c game/my-game-yourname`
2. Commit in small pieces, e.g. `feat(game): add my-game`
3. Push and open a PR using the repository template
4. Fill in the checklist and add a phone screenshot — a mentor or maintainer
   will review. For a `"wip"` launch, the review is mostly a sanity check that
   the folder runs.
5. Merge to `main` → GitHub Actions deploys the arcade in a minute or two.
   Your game appears on the shelf (potentially with more backend/account tools
   coming later on the FCS server).

Stuck? Open a **Learning task** or **Game idea** issue, or read
[`docs/LEARNING.md`](../../docs/LEARNING.md) and
[`CONTRIBUTING.md`](../../CONTRIBUTING.md).
