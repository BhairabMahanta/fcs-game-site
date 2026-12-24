/*
 * scripts/check.mjs
 * ------------------------------------------------------------------
 * Zero-dependency repo checks, run by `npm test` locally and by the
 * GitHub Pages workflow before every deploy.
 *
 * It checks:
 *   - required site and doc files exist
 *   - js/games.js entries are valid (status "featured" or "wip", unique slug,
 *     title/blurb/author/tags, optional cover exists in the game folder)
 *   - every registered game has games/<slug>/index.html
 *   - every folder under games/ (except _template) is registered
 *   - local href/src paths in HTML files point to files that exist
 *   - JavaScript files pass `node --check`
 *   - the FCS brand tokens are still defined in css/fcs.css
 *
 * The only hard rule for a game is that it lives in its own folder under
 * games/ with an index.html — everything inside the folder is free.
 *
 * Run:  npm test   (or: node scripts/check.mjs)
 * ------------------------------------------------------------------
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
let passed = 0;

function ok(label) {
  passed += 1;
  console.log("  OK    " + label);
}

function fail(message) {
  errors.push(message);
  console.log("  FAIL  " + message);
}

function check(condition, okLabel, failMessage) {
  if (condition) ok(okLabel);
  else fail(failMessage);
}

function exists(rel) {
  return fs.existsSync(path.join(ROOT, rel));
}

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

console.log("\nFCS Arcade checks\n");

/* ------------------------------------------------------------ 1. required files */
const REQUIRED = [
  "index.html",
  ".nojekyll",
  "LICENSE",
  "README.md",
  "CONTRIBUTING.md",
  "package.json",
  "css/fcs.css",
  "css/arcade.css",
  "js/theme-init.js",
  "js/theme.js",
  "js/games.js",
  "js/site.js",
  "assets/brand/favicon-32.png",
  "assets/brand/favicon-192.png",
  "assets/brand/fcs-mark.png",
  "assets/brand/icons.svg",
  "games/_template/index.html",
  "games/_template/README.md",
  "docs/LEARNING.md",
  "docs/PROGRESS.md",
  "scripts/check.mjs",
  ".github/workflows/pages.yml",
  ".github/pull_request_template.md",
  ".github/ISSUE_TEMPLATE/game-idea.md",
  ".github/ISSUE_TEMPLATE/featured-review.md",
  ".github/ISSUE_TEMPLATE/bug-report.md",
  ".github/ISSUE_TEMPLATE/learning-task.md",
];

const missingRequired = REQUIRED.filter((rel) => !exists(rel));
check(
  missingRequired.length === 0,
  `all ${REQUIRED.length} required files exist`,
  `missing required file(s): ${missingRequired.join(", ")}`
);

/* ------------------------------------------------------------ 2. registry */
let games = null;
try {
  const sandbox = { window: {} };
  vm.runInNewContext(read("js/games.js"), sandbox, { filename: "js/games.js" });
  games = sandbox.window.FCS_GAMES;
} catch (error) {
  fail("js/games.js could not be evaluated: " + error.message);
}

const registeredSlugs = new Set();
let featuredCount = 0;
let wipCount = 0;

if (Array.isArray(games)) {
  ok(`js/games.js defines window.FCS_GAMES (${games.length} ${games.length === 1 ? "entry" : "entries"})`);

  let entriesOk = true;

  games.forEach((game, index) => {
    const label = game && game.title ? `"${game.title}"` : `entry #${index + 1}`;
    const statuses = ["featured", "wip"];

    if (!game || !statuses.includes(game.status)) {
      entriesOk = false;
      fail(`${label}: status must be "featured" (Featured Games) or "wip" (Show your Creativity)`);
    } else if (game.status === "featured") {
      featuredCount += 1;
    } else {
      wipCount += 1;
    }

    if (!game || typeof game.title !== "string" || !game.title.trim()) {
      entriesOk = false;
      fail(`${label}: title is required`);
    }
    if (!game || typeof game.blurb !== "string" || !game.blurb.trim()) {
      entriesOk = false;
      fail(`${label}: blurb is required`);
    }
    if (!game || typeof game.author !== "string" || !game.author.trim()) {
      entriesOk = false;
      fail(`${label}: author is required`);
    }
    if (!game || !Array.isArray(game.tags) || game.tags.length === 0) {
      entriesOk = false;
      fail(`${label}: add at least one tag, e.g. ["Arcade", "1 min"]`);
    }
    if (game && game.owner !== undefined && typeof game.owner !== "string") {
      entriesOk = false;
      fail(`${label}: owner must be a string (e.g. "@your-handle") when present`);
    }
    if (game && game.accent !== undefined && (typeof game.accent !== "string" || !/^#[0-9a-fA-F]{3,8}$/.test(game.accent.trim()))) {
      entriesOk = false;
      fail(`${label}: accent must be a hex colour like "#ff7a59"`);
    }

    const slug = game && typeof game.slug === "string" ? game.slug.trim() : "";
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      entriesOk = false;
      fail(`${label}: slug must be lowercase-with-dashes (got "${slug}")`);
      return;
    }
    if (registeredSlugs.has(slug)) {
      entriesOk = false;
      fail(`${label}: slug "${slug}" is registered twice`);
      return;
    }
    registeredSlugs.add(slug);

    if (!exists(`games/${slug}`)) {
      entriesOk = false;
      fail(`${label}: missing folder games/${slug}/`);
      return;
    }
    if (!exists(`games/${slug}/index.html`)) {
      entriesOk = false;
      fail(`${label}: missing games/${slug}/index.html (the only file a game must have)`);
    }

    // Optional cover art must stay inside the game's own folder.
    if (game && game.cover !== undefined) {
      const cover = typeof game.cover === "string" ? game.cover.trim().replace(/\\/g, "/").replace(/^\.\//, "") : "";
      const parts = cover.split("/");
      const valid =
        !!cover &&
        !cover.startsWith("/") &&
        !cover.includes("\0") &&
        parts.every((part) => part && part !== "." && part !== "..");
      if (!valid) {
        entriesOk = false;
        fail(`${label}: cover must be a relative image path inside games/${slug}/`);
      } else {
        const gameDir = path.resolve(ROOT, "games", slug);
        const coverPath = path.resolve(gameDir, cover);
        if (!coverPath.startsWith(gameDir + path.sep) || !fs.existsSync(coverPath)) {
          entriesOk = false;
          fail(`${label}: cover image games/${slug}/${cover} does not exist`);
        }
      }
    }
  });

  if (entriesOk) {
    ok(`every registry entry is valid (${featuredCount} featured, ${wipCount} on Show your Creativity)`);
  }
} else if (games !== null) {
  fail("js/games.js must set window.FCS_GAMES to an array");
}

/* ------------------------------------------- 3. every game folder registered */
if (exists("games")) {
  const folders = fs
    .readdirSync(path.join(ROOT, "games"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== "_template" && !entry.name.startsWith("."))
    .map((entry) => entry.name);

  const unregistered = folders.filter((folder) => !registeredSlugs.has(folder));
  check(
    unregistered.length === 0,
    `every folder under games/ is registered (${folders.length} ${folders.length === 1 ? "game" : "games"})`,
    `game folder(s) not registered in js/games.js: ${unregistered.join(", ")}`
  );

  // A game folder's only hard requirement: an index.html.
  const allGameFolders = ["_template", ...folders];
  allGameFolders.forEach((folder) => {
    if (!exists(`games/${folder}/index.html`)) {
      fail(`games/${folder}: missing index.html (the entry point for the game)`);
    }
  });
}

/* ------------------------------------------------------------ 4. local refs */
function checkLocalRefs(relFile) {
  if (!exists(relFile)) return;
  const html = read(relFile);
  const dir = path.dirname(path.join(ROOT, relFile));
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
  const bad = [];

  refs.forEach((ref) => {
    if (
      !ref ||
      ref.startsWith("#") ||
      ref.startsWith("http://") ||
      ref.startsWith("https://") ||
      ref.startsWith("mailto:") ||
      ref.startsWith("tel:") ||
      ref.startsWith("data:") ||
      ref.startsWith("javascript:")
    ) {
      return;
    }
    const clean = ref.split("#")[0].split("?")[0];
    if (!clean) return;
    const target = path.resolve(dir, decodeURIComponent(clean));
    if (!fs.existsSync(target)) bad.push(ref);
  });

  check(
    bad.length === 0,
    `${relFile}: local links and assets resolve`,
    `${relFile}: broken local reference(s): ${bad.join(", ")}`
  );
}

const htmlFiles = ["index.html"];
if (exists("games")) {
  fs.readdirSync(path.join(ROOT, "games"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .forEach((entry) => {
      if (exists(`games/${entry.name}/index.html`)) htmlFiles.push(`games/${entry.name}/index.html`);
    });
}
htmlFiles.forEach(checkLocalRefs);

/* ---------------------------------------------------------- 5. JS syntax */
const jsFiles = ["js/theme-init.js", "js/theme.js", "js/games.js", "js/site.js", "scripts/check.mjs"];
if (exists("games")) {
  fs.readdirSync(path.join(ROOT, "games"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .forEach((entry) => {
      if (exists(`games/${entry.name}/game.js`)) jsFiles.push(`games/${entry.name}/game.js`);
    });
}

const syntaxErrors = [];
let checkedJs = 0;
jsFiles.forEach((rel) => {
  if (!exists(rel)) return;
  checkedJs += 1;
  const result = spawnSync(process.execPath, ["--check", path.join(ROOT, rel)], { encoding: "utf8" });
  if (result.status !== 0) {
    syntaxErrors.push(`${rel}: ${(result.stderr || "syntax error").trim().split("\n")[0]}`);
  }
});
check(
  syntaxErrors.length === 0,
  `JavaScript syntax OK (${checkedJs} files)`,
  `JavaScript syntax error(s): ${syntaxErrors.join(" | ")}`
);

/* ---------------------------------------------------------- 6. brand tokens */
if (exists("css/fcs.css")) {
  const css = read("css/fcs.css").toLowerCase();
  const tokens = ["--paper: #fff7e4", "--accent: #fcce37", "--red: #d12d2d", '[data-theme="dark"]'];
  const missingTokens = tokens.filter((token) => !css.includes(token));
  check(
    missingTokens.length === 0,
    "FCS brand tokens are defined in css/fcs.css",
    `css/fcs.css is missing brand token(s): ${missingTokens.join(", ")}`
  );
}

/* ---------------------------------------------------------------- summary */
console.log("");
if (errors.length > 0) {
  console.log(`${errors.length} check(s) failed, ${passed} passed.`);
  process.exitCode = 1;
} else {
  console.log(`All checks passed (${passed}).`);
}
