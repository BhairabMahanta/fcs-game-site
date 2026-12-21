/*
 * js/games.js
 * ------------------------------------------------------------------
 * The single list of cabinets shown on the shelf.
 *
 * To add a game:
 *   1. Copy games/_template/ to games/<slug>/
 *   2. Build and test it locally
 *   3. Add one entry below with slug: "<slug>" and status: "live"
 *
 * Fields:
 *   slug    folder name inside games/ (lowercase-with-dashes). Use null
 *           for an empty "slot open" card.
 *   title   cabinet title shown on the card and game page.
 *   blurb   one or two short sentences for the shelf card.
 *   author  who built it (a name, handle, or team).
 *   status  "live" (playable), "wip" (being built), or "open" (unclaimed).
 *   tags    up to two short labels, e.g. ["Logic", "1 min"].
 *   number  two-digit cabinet number, e.g. "01".
 *   link    optional. Used for an open/wip card that should point
 *           somewhere other than its own game folder (default #build).
 * ------------------------------------------------------------------
 */
window.FCS_GAMES = [
  {
    slug: "guess",
    title: "Guess the Number",
    blurb:
      "The cabinet picked a number from 1 to 100. You get ten guesses and a shrinking range. Crack the code.",
    author: "FCS starter cabinet",
    status: "live",
    tags: ["Logic", "1 min"],
    number: "01",
  },
  {
    slug: null,
    title: "Slot 02 — Your game",
    blurb:
      "An empty cabinet waiting for a builder. Think small, strange and playable — a reflex test, a memory game, a tiny puzzle.",
    author: "Waiting for a builder",
    status: "open",
    tags: ["Open slot"],
    number: "02",
    link: "#build",
  },
  {
    slug: null,
    title: "Slot 03 — Your game",
    blurb:
      "Your second chance to leave a mark on the shelf. Copy the starter cabinet, make it yours, and open a pull request.",
    author: "Waiting for a builder",
    status: "open",
    tags: ["Open slot"],
    number: "03",
    link: "#build",
  },
];
