/*
 * js/theme-init.js
 * ------------------------------------------------------------------
 * Loaded as a blocking <script> in <head> before the page paints, so
 * the correct theme is applied immediately and the page never flashes.
 *
 * Uses the same storage key ("fcs-theme") as the main FCS site, so a
 * reader's light/dark choice carries across both sites on github.io.
 * ------------------------------------------------------------------
 */
(function () {
  try {
    var stored = localStorage.getItem("fcs-theme");
    document.documentElement.setAttribute(
      "data-theme",
      stored || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    );
  } catch (error) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
