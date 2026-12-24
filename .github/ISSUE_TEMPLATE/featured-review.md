---
name: Featured review request
about: Ask for your game to move from Show your Creativity to Featured Games
title: "[Featured review] "
labels: ["featured-review"]
---

## The game

- **Title:**
- **Folder / slug:** `games/…`
- **Play link:** (e.g. `https://bhairabmahanta.github.io/fcs-game-site/games/…/`)
- **Maker / owner:** your name and `@github-handle`

## How to play

- **Goal:**
- **Controls:** (tap / click / keyboard keys…)
- **Play time:**
- **Win / lose / restart:**

## Why it is ready for Featured Games

A sentence or two: what works now, what you polished, anything you want the
reviewer to look at first. (It does not need to be big or commercial-grade —
just playable and finished enough to be highlighted.)

## Checklist

- [ ] My game lives in `games/<slug>/` with `index.html` as its entry.
- [ ] It is registered in `js/games.js` (or this issue links the PR that does it)
      with the folder matching `slug`.
- [ ] I played a full round on a phone-width screen (360–390 px) and on desktop.
- [ ] Touch and keyboard controls both work; restarting works.
- [ ] The browser console has no errors.
- [ ] A **← FCS Arcade** link goes back to `../../index.html`.
- [ ] `npm test` passes.
- [ ] `games/<slug>/README.md` explains how to play and what is inside.
- [ ] Art/audio is original or properly credited.
- [ ] Content is suitable for a college community; no secrets or tracking.
- [ ] I have not edited `games/_template/`, `assets/brand/`, `fcs-site` or
      another maker's game folder without their approval.

**Design freedom:** reviewers do not ask you to use the FCS theme, tokens or
fonts. Your game keeps its own look.

## Maintainer notes

*Leave blank for maintainers.*

- Reviewer:
- Tried on: (device/browser/width)
- Notes / follow-ups:
- Approved: status changed to `"featured"` in PR #
