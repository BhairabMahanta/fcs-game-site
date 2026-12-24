/*
 * js/site.js
 * ------------------------------------------------------------------
 * Home page behaviour for FCS Arcade. Classic script (no modules, no
 * build step) so it runs from any static server — and even from a
 * double-clicked index.html.
 *
 * What it does:
 *   1. Renders the two shelves from window.FCS_GAMES (js/games.js):
 *        Featured Games      -> status "featured"
 *        Show your Creativity -> status "wip"
 *   2. Updates the shelf counters and the open-floor invitation copy
 *   3. Mobile navigation + scroll spy + footer year
 * ------------------------------------------------------------------
 */
(function () {
  "use strict";

  var STATUS_META = {
    featured: {
      label: "Featured",
      top: "Featured game",
      cta: "Play now",
      cardClass: "is-featured",
      statusClass: "featured",
    },
    wip: {
      label: "In progress",
      top: "Community build",
      cta: "Play the build",
      cardClass: "is-wip",
      statusClass: "wip",
    },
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

  function safeAccent(value) {
    return typeof value === "string" && /^#[0-9a-fA-F]{3,8}$/.test(value.trim()) ? value.trim() : "";
  }

  function safeCoverPath(slug, cover) {
    if (!slug || typeof cover !== "string" || !cover.trim()) return "";
    var clean = cover.trim().replace(/\\/g, "/").replace(/^\.\//, "");
    if (!clean || clean.startsWith("/") || clean.split("/").some(function (part) { return !part || part === "." || part === ".."; })) {
      return "";
    }
    return "games/" + encodeURIComponent(slug) + "/" + clean.split("/").map(encodeURIComponent).join("/");
  }

  function initialsFor(title) {
    var words = String(title || "Game").trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return "★";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function gameCardHTML(game) {
    var status = game.status === "featured" ? "featured" : "wip";
    var meta = STATUS_META[status];
    var slug = typeof game.slug === "string" ? game.slug.trim() : "";
    var tags = Array.isArray(game.tags) ? game.tags.filter(Boolean) : [];
    var accent = safeAccent(game.accent);
    var cover = safeCoverPath(slug, game.cover);
    var styleAttr = accent ? ' style="--card-accent:' + escapeAttribute(accent) + '"' : "";

    var plate;
    if (cover) {
      plate =
        '<div class="game-plate game-plate--cover" aria-hidden="true">' +
        '<img src="' + escapeAttribute(cover) + '" alt="" loading="lazy" decoding="async" />' +
        "</div>";
    } else {
      plate =
        '<div class="game-plate game-plate--fallback' + (status === "wip" ? " game-plate--wip" : "") + '">' +
        '<span class="game-plate-glyph" aria-hidden="true">' + escapeHTML(initialsFor(game.title)) + "</span>" +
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
      '<article class="game-card ' + meta.cardClass + '"' + styleAttr + ">" +
      '<a class="game-card-link" href="games/' + encodeURIComponent(slug) + '/">' +
      '<span class="game-status game-status--' + meta.statusClass + '"><span>' + meta.label + "</span></span>" +
      '<div class="game-card-top"><span>' + meta.top + "</span></div>" +
      plate +
      '<div class="game-card-body">' +
      '<h3 class="game-card-title">' + escapeHTML(game.title || "Untitled game") + "</h3>" +
      '<p class="game-card-blurb">' + escapeHTML(game.blurb || "") + "</p>" +
      '<div class="game-card-meta">' + tagsHTML + authorHTML + "</div>" +
      '<span class="game-card-cta"><span class="game-card-cta-text">' + meta.cta + "</span>" +
      '<span class="game-card-arrow" aria-hidden="true">→</span></span>' +
      "</div>" +
      "</a>" +
      "</article>"
    );
  }

  function renderShelf(id, games, emptyMessage) {
    var grid = document.getElementById(id);
    if (!grid) return;
    if (games.length === 0) {
      grid.innerHTML = emptyMessage ? '<p class="game-empty">' + escapeHTML(emptyMessage) + "</p>" : "";
      return;
    }
    grid.innerHTML = games.map(gameCardHTML).join("");
  }

  function renderGames() {
    var games = (Array.isArray(window.FCS_GAMES) ? window.FCS_GAMES : []).filter(function (game) {
      return game && typeof game.slug === "string" && game.slug.trim();
    });
    var featured = games.filter(function (game) {
      return game.status === "featured";
    });
    var wip = games.filter(function (game) {
      return game.status !== "featured";
    });

    renderShelf(
      "featured-grid",
      featured,
      "No Featured Games yet. The first approved build will land here soon."
    );
    renderShelf(
      "creative-grid",
      wip,
      ""
    );

    var featuredCount = document.getElementById("featured-count");
    if (featuredCount) {
      featuredCount.innerHTML =
        "<strong>" + featured.length + "</strong> featured " + (featured.length === 1 ? "game" : "games");
    }

    var creativeCount = document.getElementById("creative-count");
    if (creativeCount) {
      creativeCount.innerHTML =
        "<strong>" + wip.length + "</strong> " + (wip.length === 1 ? "build" : "builds") + " on the floor";
    }

    // When there are no WIP builds yet, the invitation stays the main event in
    // Show your Creativity. Once builds arrive, the copy welcomes the next one.
    var floorTitle = document.querySelector("[data-floor-title]");
    if (floorTitle) {
      floorTitle.textContent =
        wip.length === 0 ? "No builds on the floor yet — be the first." : "The floor is open — add your build next.";
    }
    var floorOpen = document.getElementById("floor-open");
    if (floorOpen) floorOpen.classList.toggle("floor-open--with-builds", wip.length > 0);
    var creativeGrid = document.getElementById("creative-grid");
    if (creativeGrid) creativeGrid.hidden = wip.length === 0;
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
