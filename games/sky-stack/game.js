/*
 * Sky Stack (game.js)
 * ------------------------------------------------------------------
 * A one-tap tower builder in plain JavaScript and Canvas 2D.
 *
 *   state: "ready" (start card) -> "playing" -> "over"
 *   each block slides across the playfield; drop it onto the tower.
 *   overlap with the block below becomes the new top; overhang falls off.
 *   a near-perfect drop snaps, counts as PERFECT and widens the block a bit.
 *
 * Everything in this folder is this game's own theme — no shared arcade CSS.
 * ------------------------------------------------------------------
 */
(function () {
  "use strict";

  var STORAGE_KEY = "fcs-arcade.skystack.best";
  var COLORS = ["#ffd166", "#ff6b8b", "#7bdff2", "#b8f2a0", "#c7b8ff", "#ff9f68", "#f7a8d8"];
  var BASE_WIDTH = 0.56; // relative to the playfield width
  var PERFECT_EPS = 0.01;

  /* ------------------------------------------------------------ elements */
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  var scoreEl = document.getElementById("score");
  var bestEl = document.getElementById("best");
  var overlayEl = document.getElementById("overlay");
  var overlayKicker = document.getElementById("overlay-kicker");
  var overlayTitle = document.getElementById("overlay-title");
  var overlayCopy = document.getElementById("overlay-copy");
  var overlayStats = document.getElementById("overlay-stats");
  var finalScoreEl = document.getElementById("final-score");
  var finalBestEl = document.getElementById("final-best");
  var overlayRecord = document.getElementById("overlay-record");
  var overlayBtn = document.getElementById("overlay-btn");
  var controlsEl = document.getElementById("controls");
  var dropBtn = document.getElementById("drop-btn");
  var liveStatus = document.getElementById("live-status");

  /* ----------------------------------------------------------- game state */
  var state = "ready"; // "ready" | "playing" | "over"
  var blocks = []; // { x, w, color } — x and w are 0..1 of the playfield width
  var moving = null; // { x, w, dir, speed, color }
  var debris = []; // screen-space falling pieces of overhang
  var floaters = []; // screen-space floating text like "PERFECT!"
  var score = 0;
  var best = loadBest();
  var cam = 0;

  /* --------------------------------------------------------- view metrics */
  var W = 0;
  var H = 0;
  var dpr = 1;
  var fieldW = 0;
  var fieldLeft = 0;
  var blockH = 36;
  var baseCam = 0;
  var focusY = 0;
  var lastTime = 0;

  /* ----------------------------------------------------------- best score */
  function loadBest() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var value = raw ? parseInt(raw, 10) : 0;
      return Number.isFinite(value) && value > 0 ? value : 0;
    } catch (error) {
      return 0; // storage blocked — game still works
    }
  }

  function saveBest(value) {
    try {
      localStorage.setItem(STORAGE_KEY, String(value));
    } catch (error) {
      /* ignore */
    }
  }

  /* --------------------------------------------------------------- layout */
  function bottomPad() {
    return Math.max(98, H * 0.145);
  }

  function targetCam() {
    if (blocks.length === 0) return baseCam;
    var topIndex = blocks.length - 1;
    return Math.max(baseCam, focusY + topIndex * blockH);
  }

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    canvas.width = Math.max(1, Math.round(W * dpr));
    canvas.height = Math.max(1, Math.round(H * dpr));
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    fieldW = Math.min(W, 460);
    fieldLeft = (W - fieldW) / 2;
    blockH = Math.max(26, Math.min(38, H / 19));
    baseCam = H - bottomPad() - blockH;
    focusY = Math.max(128, H * 0.42);

    if (state === "playing") cam = targetCam();
    else if (state === "ready") cam = baseCam;
  }

  /* ---------------------------------------------------------- scene setup */
  function spawnMoving() {
    var top = blocks[blocks.length - 1];
    var width = top.w;
    // Alternate sides: block 2 enters from the right, block 3 from the left, ...
    var dir = blocks.length % 2 === 1 ? -1 : 1;
    var x = dir === -1 ? 1 - width : 0;
    var speed = Math.min(0.74, 0.34 + Math.min(score, 26) * 0.013);
    moving = {
      x: x,
      w: width,
      dir: dir,
      speed: speed,
      color: COLORS[blocks.length % COLORS.length],
    };
  }

  function resetScene() {
    blocks = [{ x: (1 - BASE_WIDTH) / 2, w: BASE_WIDTH, color: COLORS[0] }];
    debris = [];
    floaters = [];
    moving = null;
    score = 0;
    cam = baseCam;
    scoreEl.textContent = "0";
    spawnMoving();
  }

  function startGame() {
    resetScene();
    state = "playing";
    overlayEl.hidden = true;
    overlayEl.dataset.screen = "start";
    controlsEl.hidden = false;
    lastTime = performance.now();
    announce("Game started. Tap anywhere or press Space to drop the block.");
  }

  function announce(message) {
    if (!liveStatus) return;
    liveStatus.textContent = "";
    // A tiny delay makes repeated messages announce reliably.
    window.setTimeout(function () {
      liveStatus.textContent = message;
    }, 20);
  }

  /* ----------------------------------------------------------- drop logic */
  function addDebris(fromX, toX, screenY, color, side) {
    if (toX - fromX <= 0.012) return;
    debris.push({
      x: fieldLeft + fromX * fieldW,
      y: screenY,
      w: (toX - fromX) * fieldW,
      h: blockH,
      color: color,
      vx: side * (40 + Math.random() * 60),
      vy: -70 - Math.random() * 50,
      rot: 0,
      vr: side * (2.2 + Math.random() * 1.8),
      life: 2.2,
    });
  }

  function endGame() {
    state = "over";
    moving = null;
    var isNewBest = score > best;
    if (isNewBest) {
      best = score;
      saveBest(best);
    }
    bestEl.textContent = String(best);

    overlayKicker.textContent = "Tower toppled";
    overlayTitle.innerHTML = "Nice<br /><span>stack!</span>";
    overlayCopy.textContent =
      score === 0
        ? "The first block missed the tower. Give it another go — drop when it lines up."
        : "You stacked " +
          score +
          " " +
          (score === 1 ? "block" : "blocks") +
          ". Line up a PERFECT next time and beat your best.";
    finalScoreEl.textContent = String(score);
    finalBestEl.textContent = String(best);
    overlayStats.hidden = false;
    overlayRecord.hidden = !isNewBest || score === 0;
    overlayBtn.textContent = "Play again";
    overlayEl.hidden = false;
    overlayEl.dataset.screen = "over";
    controlsEl.hidden = true;
    announce("Game over. Score " + score + ". Best " + best + ".");
    try {
      overlayBtn.focus({ preventScroll: true });
    } catch (error) {
      /* older browsers */
    }
  }

  function drop() {
    if (state !== "playing" || !moving) return;
    var top = blocks[blocks.length - 1];
    var m = moving;
    var movingScreenY = -blocks.length * blockH + cam;

    var overlapStart = Math.max(m.x, top.x);
    var overlapEnd = Math.min(m.x + m.w, top.x + top.w);
    var overlap = overlapEnd - overlapStart;

    if (overlap <= 0.0005) {
      // Missed the tower: the whole block tumbles away and the run ends.
      var centerCompare = m.x + m.w / 2 < top.x + top.w / 2 ? -1 : 1;
      debris.push({
        x: fieldLeft + m.x * fieldW,
        y: movingScreenY,
        w: m.w * fieldW,
        h: blockH,
        color: m.color,
        vx: centerCompare * 85,
        vy: -110,
        rot: 0,
        vr: centerCompare * 3.2,
        life: 2.2,
      });
      endGame();
      return;
    }

    var perfect = Math.abs(m.x - top.x) <= Math.max(PERFECT_EPS, top.w * 0.06);
    var newLeft = overlapStart;
    var newWidth = overlap;

    if (perfect) {
      newLeft = top.x;
      newWidth = Math.min(BASE_WIDTH, top.w + 0.024);
      var grow = newWidth - top.w;
      newLeft = Math.max(0, Math.min(1 - newWidth, top.x - grow / 2));
      floaters.push({
        x: fieldLeft + (newLeft + newWidth / 2) * fieldW,
        y: movingScreenY - 6,
        text: "PERFECT!",
        life: 1,
        color: "#ffd166",
      });
    }

    // The part of the moving block that hangs past the new top falls away.
    var placedRight = newLeft + newWidth;
    if (m.x < newLeft) {
      addDebris(m.x, Math.min(m.x + m.w, newLeft), movingScreenY, m.color, -1);
    }
    if (m.x + m.w > placedRight) {
      addDebris(Math.max(m.x, placedRight), m.x + m.w, movingScreenY, m.color, 1);
    }

    blocks.push({ x: newLeft, w: newWidth, color: m.color });
    score += 1;
    scoreEl.textContent = String(score);
    moving = null;
    spawnMoving();
    announce(perfect ? "Perfect! Score " + score : "Block placed. Score " + score);
  }

  /* ------------------------------------------------------------- effects */
  function updateEffects(dt) {
    for (var i = debris.length - 1; i >= 0; i--) {
      var d = debris[i];
      d.vy += 1500 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.rot += d.vr * dt;
      d.life -= dt;
      if (d.life <= 0 || d.y > H + 120) debris.splice(i, 1);
    }
    for (var j = floaters.length - 1; j >= 0; j--) {
      var f = floaters[j];
      f.y -= 36 * dt;
      f.life -= dt * 1.15;
      if (f.life <= 0) floaters.splice(j, 1);
    }
  }

  /* -------------------------------------------------------------- drawing */
  function roundRectPath(context, x, y, w, h, radius) {
    var r = Math.max(0, Math.min(radius, w / 2, h / 2));
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + w, y, x + w, y + h, r);
    context.arcTo(x + w, y + h, x, y + h, r);
    context.arcTo(x, y + h, x, y, r);
    context.arcTo(x, y, x + w, y, r);
    context.closePath();
  }

  function drawBlock(x, y, w, h, color) {
    if (w < 1.5) return;
    var r = Math.min(9, w / 2);
    ctx.save();
    // soft drop shadow under the block
    ctx.fillStyle = "rgba(20, 8, 48, 0.28)";
    roundRectPath(ctx, x, y + 5, w, h, r);
    ctx.fill();
    // block body
    ctx.fillStyle = color;
    roundRectPath(ctx, x, y, w, h, r);
    ctx.fill();
    // subtle bottom shade + top highlight, clipped to the rounded shape
    ctx.save();
    roundRectPath(ctx, x, y, w, h, r);
    ctx.clip();
    ctx.fillStyle = "rgba(20, 8, 48, 0.16)";
    ctx.fillRect(x, y + h * 0.72, w, h * 0.28);
    ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
    ctx.fillRect(x + 4, y + 4, Math.max(0, w - 8), Math.max(2, h * 0.1));
    ctx.restore();
    // friendly outline
    ctx.strokeStyle = "rgba(27, 16, 64, 0.55)";
    ctx.lineWidth = 2;
    roundRectPath(ctx, x, y, w, h, r);
    ctx.stroke();
    ctx.restore();
  }

  function draw() {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);

    // faint rails showing the playfield edges
    if (state !== "over") {
      ctx.save();
      ctx.strokeStyle = "rgba(255, 247, 234, 0.14)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 10]);
      ctx.beginPath();
      ctx.moveTo(fieldLeft, H * 0.16);
      ctx.lineTo(fieldLeft, H);
      ctx.moveTo(fieldLeft + fieldW, H * 0.16);
      ctx.lineTo(fieldLeft + fieldW, H);
      ctx.stroke();
      ctx.restore();
    }

    // tower blocks
    for (var i = 0; i < blocks.length; i++) {
      var screenY = -i * blockH + cam;
      if (screenY > H + blockH || screenY + blockH < -blockH) continue;
      drawBlock(fieldLeft + blocks[i].x * fieldW, screenY, blocks[i].w * fieldW, blockH, blocks[i].color);
    }

    // the sliding block (also animates behind the start card)
    if (moving && (state === "playing" || state === "ready")) {
      var movingY = -blocks.length * blockH + cam;
      drawBlock(fieldLeft + moving.x * fieldW, movingY, moving.w * fieldW, blockH, moving.color);
    }

    // falling overhang pieces
    for (var d = 0; d < debris.length; d++) {
      var piece = debris[d];
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, piece.life * 1.8));
      ctx.translate(piece.x + piece.w / 2, piece.y + piece.h / 2);
      ctx.rotate(piece.rot);
      drawBlock(-piece.w / 2, -piece.h / 2, piece.w, piece.h, piece.color);
      ctx.restore();
    }

    // floating "PERFECT!" text
    for (var f = 0; f < floaters.length; f++) {
      var floater = floaters[f];
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, floater.life * 1.6));
      ctx.font = "900 " + Math.round(Math.max(13, blockH * 0.5)) + "px 'Trebuchet MS', 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#1b1040";
      ctx.strokeText(floater.text, floater.x, floater.y);
      ctx.fillStyle = floater.color || "#ffd166";
      ctx.fillText(floater.text, floater.x, floater.y);
      ctx.restore();
    }
  }

  /* ----------------------------------------------------------- main loop */
  function frame(now) {
    var dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;

    if (moving && (state === "playing" || state === "ready")) {
      moving.x += moving.dir * moving.speed * dt;
      var maxX = 1 - moving.w;
      if (moving.x <= 0) {
        moving.x = 0;
        moving.dir = 1;
      } else if (moving.x >= maxX) {
        moving.x = maxX;
        moving.dir = -1;
      }
    }

    if (state === "playing") {
      var target = targetCam();
      cam += (target - cam) * Math.min(1, dt * 9);
      if (Math.abs(target - cam) < 0.1) cam = target;
    }

    updateEffects(dt);
    draw();
    window.requestAnimationFrame(frame);
  }

  /* --------------------------------------------------------------- wiring */
  overlayBtn.addEventListener("click", function () {
    if (state !== "playing") startGame();
  });

  dropBtn.addEventListener("click", function (event) {
    event.preventDefault();
    drop();
  });

  canvas.addEventListener("pointerdown", function (event) {
    event.preventDefault();
    if (state === "playing") drop();
  });

  window.addEventListener("keydown", function (event) {
    if (event.code !== "Space" && event.key !== " ") return;
    var tag = event.target && event.target.tagName;
    if (tag === "BUTTON" || tag === "A" || tag === "INPUT" || tag === "TEXTAREA") return; // let focused controls work
    event.preventDefault();
    if (state === "playing") drop();
    else if (state === "ready" || state === "over") startGame();
  });

  window.addEventListener("resize", resize);
  window.addEventListener("orientationchange", resize);

  /* -------------------------------------------------------------- startup */
  resize();
  bestEl.textContent = String(best);
  state = "ready";
  resetScene();
  lastTime = performance.now();
  window.requestAnimationFrame(frame);
})();
