/*
 * js/theme.js
 * ------------------------------------------------------------------
 * The initial theme is applied before first paint by js/theme-init.js.
 * This file handles the toggle button and keeps its aria state in sync.
 * ------------------------------------------------------------------
 */
(function () {
  var STORAGE_KEY = "fcs-theme";

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") || "light";
  }

  function syncButton(theme) {
    var button = document.getElementById("theme-toggle");
    if (!button) return;
    var isDark = theme === "dark";
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", "Switch to " + (isDark ? "light" : "dark") + " mode");
    button.setAttribute("title", "Switch to " + (isDark ? "light" : "dark") + " mode");
  }

  function apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    syncButton(theme);
  }

  window.FCSTheme = {
    apply: apply,
    current: currentTheme,
    toggle: function () {
      apply(currentTheme() === "dark" ? "light" : "dark");
    },
  };

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("theme-toggle");
    syncButton(currentTheme());
    if (!button) return;

    button.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (error) {
        /* Storage unavailable — the theme still applies for this page view. */
      }
      apply(next);
    });
  });
})();
