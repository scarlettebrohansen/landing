/* ==========================================================================
   gallery.js – preview grid, category filters and accessible lightbox
   Items come from config.js → gallery.items. Nothing to edit here.
   ========================================================================== */
(function () {
  "use strict";

  var U = window.SiteUtils;
  var items = [];
  var visible = []; // indexes of items currently shown (after filtering)
  var current = -1; // position inside `visible`
  var lb = null;    // lightbox <dialog>
  var touchX = null;

  function sizeClass(size) {
    return { tall: "g-tall", wide: "g-wide", big: "g-big" }[size] || "";
  }

  function itemHtml(it, i) {
    var isVideo = it.type === "video";
    var thumb = U.asset(it.thumb || it.poster || it.src);
    var label = it.title || it.alt || "Preview " + (i + 1);
    return (
      '<li class="g-cell ' + sizeClass(it.size) + '" data-index="' + i + '" data-cat="' + U.esc(it.category || "") + '">' +
      '<button type="button" class="g-item" data-open="' + i + '" aria-label="' +
      U.esc((isVideo ? "Play video preview: " : "Open preview: ") + label) + '">' +
      '<img src="' + U.esc(thumb) + '" alt="' + U.esc(it.alt || label) + '" loading="lazy" decoding="async">' +
      '<span class="g-fallback" aria-hidden="true">' + U.icon(isVideo ? "video" : "image") + "</span>" +
      '<span class="g-badge">' + (isVideo ? U.icon("play") + " Video preview" : "Free preview") + "</span>" +
      '<span class="g-caption"><span class="g-title">' + U.esc(label) + "</span>" +
      (it.category ? '<span class="g-cat">' + U.esc(it.category) + "</span>" : "") +
      "</span></button></li>"
    );
  }

  function unlockTile(g) {
    var t = g.unlockTile || {};
    return (
      '<li class="g-cell g-unlock" data-always="1"><a class="g-unlock__inner" href="' + U.esc(U.safeUrl(t.href) || "#platforms") + '">' +
      '<span class="g-unlock__icon">' + U.icon("lock") + "</span>" +
      "<strong>" + U.esc(t.title || "Want more?") + "</strong>" +
      "<span>" + U.esc(t.text || "") + "</span>" +
      '<span class="g-unlock__cta">' + U.esc(t.label || "See platforms") + " " + U.icon("arrow") + "</span>" +
      "</a></li>"
    );
  }

  function buildLightbox() {
    lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.setAttribute("aria-label", "Preview viewer");
    lb.innerHTML =
      '<div class="lb__inner">' +
      '<button type="button" class="lb__btn lb__close" data-lb="close" aria-label="Close preview">' + U.icon("close") + "</button>" +
      '<button type="button" class="lb__btn lb__prev" data-lb="prev" aria-label="Previous preview">' + U.icon("chevronLeft") + "</button>" +
      '<button type="button" class="lb__btn lb__next" data-lb="next" aria-label="Next preview">' + U.icon("chevronRight") + "</button>" +
      '<figure class="lb__figure"><div class="lb__media" data-lb-media></div>' +
      '<figcaption class="lb__caption"><span class="lb__title" data-lb-title></span>' +
      '<span class="lb__meta"><span data-lb-count></span> · Free promotional preview – not paid content</span></figcaption></figure>' +
      "</div>";

    lb.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-lb]");
      if (btn) {
        var a = btn.getAttribute("data-lb");
        if (a === "close") closeLb();
        else if (a === "prev") step(-1);
        else if (a === "next") step(1);
        return;
      }
      // click on the dark backdrop closes the viewer
      if (e.target === lb || e.target.classList.contains("lb__inner")) closeLb();
    });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    });
    lb.addEventListener("close", function () {
      stopMedia();
      document.documentElement.classList.remove("scroll-locked");
    });
    lb.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX == null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  function stopMedia() {
    var media = lb && lb.querySelector("[data-lb-media]");
    if (!media) return;
    var v = media.querySelector("video");
    if (v) { try { v.pause(); } catch (e) { /* ignore */ } }
    media.innerHTML = "";
  }

  function show(pos) {
    var idx = visible[pos];
    var it = items[idx];
    if (!it) return;
    current = pos;
    stopMedia();
    var media = lb.querySelector("[data-lb-media]");
    var label = it.title || it.alt || "Preview";
    if (it.type === "video" && it.src) {
      media.innerHTML =
        '<video class="lb__video" controls playsinline preload="metadata" poster="' + U.esc(U.asset(it.poster || "")) +
        '" aria-label="' + U.esc(it.alt || label) + '"><source src="' + U.esc(U.asset(it.src)) + '">' +
        "Your browser can't play this video.</video>";
    } else if (it.type === "video") {
      // No video file configured yet – show the poster with a friendly note
      media.innerHTML =
        '<img src="' + U.esc(U.asset(it.poster || "")) + '" alt="' + U.esc(it.alt || label) + '">' +
        '<p class="lb__note">No video file has been added yet. See the README to add yours.</p>';
    } else {
      media.innerHTML = '<img src="' + U.esc(U.asset(it.src)) + '" alt="' + U.esc(it.alt || label) + '">';
    }
    var img = media.querySelector("img");
    if (img) {
      img.addEventListener("error", function () {
        media.innerHTML = '<p class="lb__note">This image could not be loaded. Check the file path in config.js.</p>';
      });
    }
    lb.querySelector("[data-lb-title]").textContent = label;
    lb.querySelector("[data-lb-count]").textContent = pos + 1 + " / " + visible.length;
    var single = visible.length < 2;
    lb.querySelector(".lb__prev").hidden = single;
    lb.querySelector(".lb__next").hidden = single;
  }

  function openLb(index) {
    var pos = visible.indexOf(index);
    if (pos < 0 || !lb) return;
    show(pos);
    if (!lb.open) {
      if (typeof lb.showModal === "function") lb.showModal();
      else lb.setAttribute("open", "");
    }
    document.documentElement.classList.add("scroll-locked");
  }

  function closeLb() {
    if (lb && lb.open) lb.close();
  }

  function step(dir) {
    if (visible.length < 2) return;
    show((current + dir + visible.length) % visible.length);
  }

  function applyFilter(root, cat) {
    visible = [];
    root.querySelectorAll(".g-cell[data-index]").forEach(function (cell) {
      var match = !cat || cat === "all" || cell.getAttribute("data-cat") === cat;
      cell.hidden = !match;
      if (match) visible.push(Number(cell.getAttribute("data-index")));
    });
    root.querySelectorAll("[data-filter]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === (cat || "all")));
    });
    var live = root.querySelector("[data-live]");
    if (live) live.textContent = "Showing " + visible.length + " preview" + (visible.length === 1 ? "" : "s") + (cat && cat !== "all" ? " in " + cat : "");
  }

  function init(g, root) {
    if (!root) return;
    items = (g.items || []).filter(function (it) { return it && (it.src || it.poster); });
    buildLightbox();

    var cats = [];
    items.forEach(function (it) { if (it.category && cats.indexOf(it.category) < 0) cats.push(it.category); });

    var filters = "";
    if (cats.length > 1) {
      filters =
        '<div class="g-filters" role="group" aria-label="Filter previews by category">' +
        '<button type="button" class="chip-btn" data-filter="all" aria-pressed="true">All</button>' +
        cats.map(function (c) {
          return '<button type="button" class="chip-btn" data-filter="' + U.esc(c) + '" aria-pressed="false">' + U.esc(c) + "</button>";
        }).join("") + "</div>";
    }

    root.innerHTML =
      (g.note ? '<p class="g-note">' + U.icon("shield") + "<span>" + U.esc(g.note) + "</span></p>" : "") +
      filters +
      '<p class="sr-only" role="status" aria-live="polite" data-live></p>' +
      '<ul class="g-grid" role="list">' +
      items.map(itemHtml).join("") +
      (g.showUnlockTile ? unlockTile(g) : "") +
      "</ul>";

    root.addEventListener("click", function (e) {
      var f = e.target.closest("[data-filter]");
      if (f) { applyFilter(root, f.getAttribute("data-filter")); return; }
      var o = e.target.closest("[data-open]");
      if (o) openLb(Number(o.getAttribute("data-open")));
    });

    // Graceful fallback for missing images (no broken-image icons)
    root.querySelectorAll(".g-item img").forEach(function (img) {
      img.addEventListener("error", function () { img.closest(".g-item").classList.add("is-broken"); });
    });

    applyFilter(root, "all");

    // expose so category cards can filter the gallery
    window.SiteGallery.filter = function (cat) {
      if (cat && cats.indexOf(cat) < 0) cat = "all";
      applyFilter(root, cat || "all");
    };
  }

  window.SiteGallery = { init: init, filter: function () {} };
})();
