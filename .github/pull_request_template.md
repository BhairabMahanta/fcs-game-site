## What does this PR do?

A short description of the change, and why. Link the issue it closes if there
is one (`Closes #12`).

## Type

- [ ] New game (`status: "wip"` on Show your Creativity)
- [ ] Update to an existing game
- [ ] Featured promotion (approved in a Featured review request)
- [ ] Arcade shell, theme or bug fix
- [ ] Docs / learning material

## If this is a new game or game update

- **Folder / slug:** `games/…`
- **Status in `js/games.js`:** `"wip"` (Show your Creativity) / `"featured"` (approved Featured game)
- **Registered in `js/games.js`:** yes / no
- **Cover / accent (optional):** `cover.svg` / `#ff7a59`
- **Controls:** (tap, click, keyboard keys…)
- **Play time:**
- **Theme idea:** (your game's look is completely yours — tell us what you went for)
- **What I learned / found tricky:**
- **What I would add next:**
- **Anything a reviewer should look at?**

## Checklist

- [ ] `npm test` passes (run from the repo root).
- [ ] My game lives inside `games/<slug>/` with an `index.html` entry.
- [ ] There is a link back to the arcade (`../../index.html`) inside the game.
- [ ] I played a full round locally: start → win/lose/finish → restart.
- [ ] It works at 360 px wide / on a phone.
- [ ] Touch and keyboard controls work, and focus is visible.
- [ ] No console errors.
- [ ] I did **not** edit `games/_template/`, `assets/brand/`, `fcs-site`, or
      another maker's game folder without their approval.
- [ ] For a Featured promotion: a maintainer approved the Featured review
      request (link it above).
- [ ] Art/audio is original or credited with a clear licence.

## Screenshots

Phone-width screenshot(s) for any visual change. Drag them into this section —
before/after is even better for fixes.

## Notes for the reviewer

Anything you are unsure about, questions you have, or parts you want a second
pair of eyes on. "Not ready for merge yet, please look at X" is welcome.
