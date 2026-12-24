/*
 * Starter folder (game.js)
 * ------------------------------------------------------------------
 * A tiny working counter that proves the wiring works. Replace it all.
 *
 * You are free to structure your game however you like — keep separate
 * files, put everything in index.html, use a canvas, a framework, a
 * single button... Inside this folder, you decide.
 *
 * This demo only shows one simple pattern:
 *   elements -> state -> render() -> events -> change state -> render()
 */
(function () {
  "use strict";

  var countEl = document.getElementById("count");
  var noteEl = document.getElementById("note");
  var tapBtn = document.getElementById("tap");
  var resetBtn = document.getElementById("reset");

  var state = { count: 0 };

  function render() {
    countEl.textContent = String(state.count);
  }

  tapBtn.addEventListener("click", function () {
    state.count += 1;
    noteEl.textContent =
      state.count === 1 ? "It works. Now replace this with your game." : "Still working. Delete it whenever you're ready.";
    render();
  });

  resetBtn.addEventListener("click", function () {
    state.count = 0;
    noteEl.textContent = "Back to zero. Your game goes here.";
    render();
  });

  render();
})();
