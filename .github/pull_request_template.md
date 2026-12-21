## What does this PR do?

A short description of the change, and why. Link the issue it closes if there
is one (`Closes #12`).

## Type

- [ ] New game / cabinet
- [ ] Update to an existing game
- [ ] Site, theme or bug fix
- [ ] Docs / learning material

## If this is a new game

- **Folder:** `games/…`
- **Cabinet number:**
- **Registered in `js/games.js`:** yes / no
- **Controls:** (tap, click, keyboard keys…)
- **Play time:**
- **What I learned / found tricky:**
- **What I would add next:**
- **Anything a reviewer should look at?**

## Checklist

- [ ] `npm test` passes (run from the repo root).
- [ ] I played a full round locally: start → win/lose → restart.
- [ ] It works at 360 px wide / on a phone.
- [ ] Light **and** dark themes both look right after refresh.
- [ ] Keyboard-only play works, focus is visible, and important updates are
      announced (`role="status"` / `aria-live`).
- [ ] No console errors.
- [ ] Everything lives in my game folder; shared files were not changed for a
      game-specific tweak.
- [ ] No external libraries, CDNs, network calls, tracking or accounts.
- [ ] `games/<slug>/README.md` explains how to play and what I learned.
- [ ] I did **not** edit `games/_template/` or `fcs-site`.
- [ ] Art/audio is original or credited with a clear licence.

## Screenshots

Phone-width screenshots (one light, one dark) for any visual change. Drag them
into this section — before/after is even better for fixes.

## Notes for the reviewer

Anything you are unsure about, questions you have, or parts you want a second
pair of eyes on. "Not ready for merge yet, please look at X" is welcome.
