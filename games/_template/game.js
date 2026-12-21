/*
 * Starter cabinet (game.js)
 * ------------------------------------------------------------------
 * A tiny working tap counter that shows the pattern every game on
 * this shelf follows:
 *
 *   1. Elements  — grab the pieces of the page you will change
 *   2. State     — one object holds everything the game knows
 *   3. Render    — paint the page from state (no game rules in here)
 *   4. Actions   — change state when the player does something
 *   5. Events    — connect buttons/keys to actions
 *
 * TODO: replace the counter with your game. Keep the pattern:
 *       player input → change state → call render().
 * ------------------------------------------------------------------
 */
(function () {
  "use strict";

  /* ---------------------------------------------------------- 1. elements */
  var scoreEl = document.getElementById("score");
  var messageEl = document.getElementById("message");
  var counterEl = document.getElementById("counter");
  var lampEl = document.getElementById("console-lamp");
  var actionBtn = document.getElementById("action-btn");
  var resetBtn = document.getElementById("reset-btn");

  /* ------------------------------------------------------------- 2. state */
  // TODO: replace these fields with your game's state.
  // Examples: secret number, score, lives, timer, current player, board cells.
  var state = {
    taps: 0,
  };

  /* ------------------------------------------------------------ 3. render */
  // Paint the screen from state. Do not decide rules here.
  function render() {
    var label = state.taps === 1 ? "tap" : "taps";
    scoreEl.textContent = state.taps + " " + label;
    counterEl.textContent = String(state.taps);
    lampEl.textContent = state.taps === 0 ? "Ready" : "Playing";
  }

  /* ----------------------------------------------------------- 4. actions */
  // TODO: write your game rules. Change state, update the message, render().
  function handleAction() {
    state.taps += 1;

    if (state.taps === 1) {
      messageEl.textContent = "Nice — first tap. Now replace this counter with your own game.";
    } else if (state.taps === 10) {
      messageEl.textContent = "Ten taps! The starter works. Time to build something stranger.";
    } else {
      messageEl.textContent = "Keep tapping — or open game.js and make the rules yours.";
    }

    render();
  }

  function resetGame() {
    state.taps = 0;
    messageEl.textContent = "Counter reset. Swap this demo for your own idea.";
    render();
  }

  /* ------------------------------------------------------------ 5. events */
  actionBtn.addEventListener("click", handleAction);
  resetBtn.addEventListener("click", resetGame);

  /* Go! */
  render();
})();
