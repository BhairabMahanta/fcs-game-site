/*
 * Cabinet 01 — Guess the Number (game.js)
 * ------------------------------------------------------------------
 * A complete tiny game in plain JavaScript. Read top to bottom:
 *   1. Constants and page elements
 *   2. State (one object holds everything the screen needs)
 *   3. Read / save the local best score
 *   4. Render: paint the screen from state
 *   5. Start a new game
 *   6. Handle a guess
 *   7. Wire up events
 *
 * No libraries, no build step, nothing leaves this device.
 * ------------------------------------------------------------------
 */
(function () {
  "use strict";

  /* ---------------------------------------------------------- 1. setup */
  var MIN = 1;
  var MAX = 100;
  var MAX_ATTEMPTS = 10;
  var BEST_KEY = "fcs-arcade.guess.best";

  var consoleEl = document.getElementById("game");
  var feedbackEl = document.getElementById("feedback");
  var detailEl = document.getElementById("feedback-detail");
  var attemptsEl = document.getElementById("attempts-left");
  var pipRowEl = document.getElementById("pip-row");
  var bestEl = document.getElementById("best-score");
  var bestUnitEl = document.getElementById("best-unit");
  var lampEl = document.getElementById("console-lamp");
  var rangeLowEl = document.getElementById("range-low");
  var rangeHighEl = document.getElementById("range-high");
  var rangeFillEl = document.getElementById("range-fill");
  var formEl = document.getElementById("guess-form");
  var inputEl = document.getElementById("guess-input");
  var submitEl = document.getElementById("guess-submit");
  var resetEl = document.getElementById("guess-reset");
  var historyEl = document.getElementById("guess-history");

  /* ---------------------------------------------------------- 2. state */
  var state = {
    secret: 0,
    attemptsLeft: MAX_ATTEMPTS,
    low: MIN,
    high: MAX,
    over: false,
    result: "playing", // "playing" | "win" | "loss"
    guesses: [], // { value, verdict } where verdict is "low" | "high" | "win"
    best: null, // fewest guesses to win, or null
  };

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /* ---------------------------------------------------- 3. best score */
  function loadBest() {
    try {
      var raw = localStorage.getItem(BEST_KEY);
      var value = raw ? parseInt(raw, 10) : NaN;
      return Number.isInteger(value) && value > 0 ? value : null;
    } catch (error) {
      return null; // storage blocked — the game still works, best is just not kept
    }
  }

  function saveBest(value) {
    try {
      localStorage.setItem(BEST_KEY, String(value));
    } catch (error) {
      /* ignore — storage unavailable */
    }
  }

  /* --------------------------------------------------------- 4. render */
  function render() {
    var used = MAX_ATTEMPTS - state.attemptsLeft;

    attemptsEl.textContent = String(state.attemptsLeft);

    var pips = "";
    for (var i = 0; i < MAX_ATTEMPTS; i++) {
      pips += '<span class="pip' + (i < used ? " is-used" : "") + '"></span>';
    }
    pipRowEl.innerHTML = pips;

    bestEl.textContent = state.best === null ? "—" : String(state.best);
    bestUnitEl.textContent = state.best === 1 ? "guess" : "fewest guesses";

    rangeLowEl.textContent = String(state.low);
    rangeHighEl.textContent = String(state.high);

    var total = MAX - MIN + 1;
    var left = ((state.low - MIN) / total) * 100;
    var width = ((state.high - state.low + 1) / total) * 100;
    rangeFillEl.style.left = Math.max(0, Math.min(100, left)) + "%";
    rangeFillEl.style.width = Math.max(0, Math.min(100, width)) + "%";

    consoleEl.setAttribute("data-state", state.result);

    if (state.guesses.length === 0) {
      historyEl.hidden = true;
      historyEl.innerHTML = "";
      return;
    }

    historyEl.hidden = false;
    historyEl.innerHTML = state.guesses
      .map(function (guess) {
        var label =
          guess.verdict === "win" ? "win" : guess.verdict === "low" ? "too low" : "too high";
        return (
          '<span class="history-chip is-' +
          guess.verdict +
          '">' +
          guess.value +
          " · " +
          label +
          "</span>"
        );
      })
      .join("");
  }

  function setReadout(main, detail, lamp) {
    feedbackEl.textContent = main;
    detailEl.textContent = detail;
    lampEl.textContent = lamp;
  }

  /* ---------------------------------------------------- 5. start a game */
  function newGame(focusInput) {
    state.secret = randomInt(MIN, MAX);
    state.attemptsLeft = MAX_ATTEMPTS;
    state.low = MIN;
    state.high = MAX;
    state.over = false;
    state.result = "playing";
    state.guesses = [];
    state.best = loadBest();

    inputEl.disabled = false;
    submitEl.disabled = false;
    inputEl.value = "";
    setReadout("Pick a number from 1 to 100.", "Ten guesses. Make them count.", "Ready");
    render();

    if (focusInput) inputEl.focus();
  }

  /* ------------------------------------------------------ 6. play a turn */
  function showValidationError(message) {
    setReadout("Pick a whole number from 1 to 100.", message, "Check it");
    inputEl.focus();
    inputEl.select();
  }

  function finishGame(result, main, detail, lamp) {
    state.over = true;
    state.result = result;

    if (result === "win") {
      var used = state.guesses.length;
      if (state.best === null || used < state.best) {
        state.best = used;
        saveBest(used);
      }
      // Show the exact number as a point on the range bar.
      state.low = state.secret;
      state.high = state.secret;
    } else {
      // Reveal where the secret was hiding.
      state.low = state.secret;
      state.high = state.secret;
    }

    inputEl.disabled = true;
    submitEl.disabled = true;
    setReadout(main, detail, lamp);
    render();
    resetEl.focus();
  }

  function handleGuess() {
    if (state.over) return;

    var raw = inputEl.value.trim();
    if (raw === "") {
      showValidationError("The box is empty — type a number first.");
      return;
    }

    var guess = Number(raw);
    if (!Number.isInteger(guess) || guess < MIN || guess > MAX) {
      showValidationError("Whole numbers from " + MIN + " to " + MAX + " only — no decimals or letters.");
      return;
    }

    if (guess === state.secret) {
      state.guesses.push({ value: guess, verdict: "win" });
      var used = state.guesses.length;
      finishGame(
        "win",
        "Locked in!",
        "You cracked it in " + used + " " + (used === 1 ? "guess" : "guesses") + ". The number was " + state.secret + ".",
        "Locked in"
      );
      return;
    }

    state.attemptsLeft -= 1;

    if (guess < state.secret) {
      state.guesses.push({ value: guess, verdict: "low" });
      state.low = Math.max(state.low, guess + 1);
      setReadout("Too low.", "The number is higher than " + guess + ".", "Go higher");
    } else {
      state.guesses.push({ value: guess, verdict: "high" });
      state.high = Math.min(state.high, guess - 1);
      setReadout("Too high.", "The number is lower than " + guess + ".", "Go lower");
    }

    if (state.attemptsLeft === 0) {
      finishGame(
        "loss",
        "Out of guesses.",
        "The number was " + state.secret + ". Hit “New number” and take another run.",
        "Game over"
      );
      return;
    }

    render();
    inputEl.value = "";
    inputEl.focus();
  }

  /* -------------------------------------------------------- 7. wire it up */
  formEl.addEventListener("submit", function (event) {
    event.preventDefault();
    handleGuess();
  });

  resetEl.addEventListener("click", function () {
    newGame(true);
  });

  /* Start! No focus on first load, so phones do not pop the keyboard early. */
  newGame(false);
})();
