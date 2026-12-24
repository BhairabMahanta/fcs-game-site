/*
 * js/games.js
 * ------------------------------------------------------------------
 * THE registry of games on FCS Arcade. Unlimited entries, no slots,
 * no numbering. Each entry points at one folder under games/.
 *
 * There are two shelves:
 *   status: "featured"  -> Featured Games (ready, approved highlight shelf)
 *   status: "wip"       -> Show your Creativity (open floor: playable builds
 *                          while they are still being made)
 *
 * To add a game:
 *   1. Copy games/_template/ to games/<slug>/ and build whatever you like
 *      inside that folder — your design, your theme, your rules.
 *   2. Add one entry below with slug: "<slug>" and status: "wip".
 *   3. When it feels ready, request a Featured review. Once approved,
 *      status becomes "featured" and it moves to the Featured Games shelf.
 *
 * Fields:
 *   slug    folder name inside games/ (lowercase-with-dashes). Must be unique.
 *   title   game title shown on the card and page title.
 *   blurb   one or two short sentences for the shelf card.
 *   author  who built it (name, handle, or team).
 *   owner   optional GitHub handle of the maker (used for future accounts /
 *           approvals when the FCS backend lands).
 *   status  "wip" | "featured".
 *   tags    short labels, e.g. ["Arcade", "1 min"].
 *   cover   optional image inside your game folder, e.g. "cover.svg" —
 *           shown as the card art so your own theme shines on the shelf.
 *   accent  optional hex colour for card accents, e.g. "#ff7a59".
 *
 * NOTE: This static list is the source of truth while the arcade runs on
 * GitHub Pages. It is shaped so a future backend (accounts, WIP uploads,
 * Featured approvals) can serve the same fields to js/site.js.
 * ------------------------------------------------------------------
 */
window.FCS_GAMES = [
  {
    slug: "sky-stack",
    title: "Sky Stack",
    blurb:
      "One tap, one tower. Drop each sliding block as close as you can, chase PERFECT snaps and see how high your skyline climbs.",
    author: "FCS Arcade",
    owner: "@BhairabMahanta",
    status: "featured",
    tags: ["Arcade", "1 min"],
    cover: "cover.svg",
    accent: "#ff7a59",
  },
];
