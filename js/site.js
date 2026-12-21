/*
 * js/site.js
 * ------------------------------------------------------------------
 * Home page behaviour for FCS Arcade. Classic script (no modules, no
 * build step) so it runs from any static server — and even from a
 * double-clicked index.html.
 *
 * What it does:
 *   1. Mobile navigation toggle
 *   2. Renders the game shelf from window.FCS_GAMES (js/games.js)
 *   3. Updates the shelf counter, active nav link and footer year
 * ------------------------------------------------------------------
 */
(function () {
  "use strict";

  var STATUS_LABELS = {
    live: "Playable",
    wip: "In progress",
    open: "Slot open",
  };

  var CTA_LABELS = {
    live: "Play now",
    wip: "Peek inside",
    open: "Claim this slot",
  };

  function escapeHTML(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttribute(value) {
    return escapeHTML(value).replace(/`/g, "&#96;");
  }

  function gameCardHTML(game, index) {
    var status = STATUS_LABELS[game.status] ? game.status : "open";
    var isOpen = status === "open";
    var number = escapeHTML(game.number || String(index + 1).padStart(2, "0"));
    var slug = typeof game.slug === "string" ? game.slug.trim() : "";
    var tags = Array.isArray(game.tags) ? game.tags.filter(Boolean) : [];
    var href = !isOpen && slug ? "games/" + encodeURIComponent(slug) + "/" : game.link || "#build";
    var statusLabel = STATUS_LABELS[status];
    var cta = CTA_LABELS[status];
    var arrow = isOpen ? "↓" : "→";

    var plate;
    if (isOpen) {
      plate =
        '<div class="game-plate game-plate--open">' +
        '<span class="game-plate-open-label"><span class="game-plate-plus" aria-hidden="true">+</span>Your game here</span>' +
        '<span class="game-plate-num" aria-hidden="true">' + number + "</span>" +
        "</div>";
    } else {
      var plateClass = status === "wip" ? "game-plate--wip" : "game-plate--live";
      plate =
        '<div class="game-plate ' + plateClass + '">' +
        '<span class="game-plate-num" aria-hidden="true">' + number + "</span>" +
        '<span class="game-plate-tag"><span>' + escapeHTML(tags[0] || "Game") + "</span></span>" +
        "</div>";
    }

    var tagsHTML = tags
      .map(function (tag) {
        return '<span class="game-tag">' + escapeHTML(tag) + "</span>";
      })
      .join("");

    var authorHTML = game.author
      ? '<span class="game-card-author">by ' + escapeHTML(game.author) + "</span>"
      : "";

    return (
      '<article class="game-card ' + (isOpen ? "is-open" : "is-" + status) + '">' +
      '<a class="game-card-link" href="' + escapeAttribute(href) + '">' +
      '<span class="game-status game-status--' + status + '"><span>' + statusLabel + "</span></span>" +
      '<div class="game-card-top"><span class="game-card-cabinet">Cabinet ' + number + "</span></div>" +
      plate +
      '<div class="game-card-body">' +
      '<h3 class="game-card-title">' + escapeHTML(game.title || "Untitled game") + "</h3>" +
      '<p class="game-card-blurb">' + escapeHTML(game.blurb || "") + "</p>" +
      '<div class="game-card-meta">' + tagsHTML + authorHTML + "</div>" +
      '<span class="game-card-cta"><span class="game-card-cta-text">' + cta + "</span>" +
      '<span class="game-card-arrow" aria-hidden="true">' + arrow + "</span></span>" +
      "</div>" +
      "</a>" +
      "</article>"
    );
  }

  function renderGames() {
    var grid = document.getElementById("game-grid");
    if (!grid) return;

    var games = Array.isArray(window.FCS_GAMES) ? window.FCS_GAMES : [];
    var liveCount = games.filter(function (game) {
      return game && game.status === "live";
    }).length;
    var openCount = games.filter(function (game) {
      return game && game.status === "open";
    }).length;

    var countEl = document.getElementById("shelf-count");
    if (countEl) {
      countEl.innerHTML =
        "<strong>" + liveCount + "</strong> cabinet" + (liveCount === 1 ? "" : "s") + " live";
    }

    var openEl = document.getElementById("shelf-open");
    if (openEl) {
      openEl.innerHTML =
        "<strong>" + openCount + "</strong> slot" + (openCount === 1 ? "" : "s") + " open";
    }

    if (games.length === 0) {
      grid.innerHTML =
        '<p class="game-empty">No cabinets yet. Copy <code>games/_template/</code> and add the first game to <code>js/games.js</code>.</p>';
      return;
    }

    grid.innerHTML = games.map(gameCardHTML).join("");
  }

  function setupMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      links.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    links.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (!links.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1040) setOpen(false);
    });
  }

  function setupScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
    if (links.length === 0 || !("IntersectionObserver" in window)) return;

    var sections = links
      .map(function (link) {
        var id = link.getAttribute("href").slice(1);
        return { link: link, section: document.getElementById(id) };
      })
      .filter(function (item) {
        return item.section;
      });

    if (sections.length === 0) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var match = sections.find(function (item) {
            return item.section === entry.target;
          });
          if (!match) return;
          links.forEach(function (link) {
            link.classList.toggle("is-active", link === match.link);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach(function (item) {
      observer.observe(item.section);
    });
  }

  function setYear() {
    var yearEls = document.querySelectorAll("[data-year]");
    var year = String(new Date().getFullYear());
    yearEls.forEach(function (el) {
      el.textContent = year;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupMobileNav();
    renderGames();
    setupScrollSpy();
    setYear();
  });
})();
