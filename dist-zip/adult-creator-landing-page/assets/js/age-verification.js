/* ==========================================================================
   age-verification.js – 18+ notice (front-end only)
   --------------------------------------------------------------------------
   HONEST NOTE: this is a self-declaration pop-up. It is NOT legally
   compliant age verification and does not prove anyone's age. Some
   countries/states require stronger checks – ask a lawyer.

   Text and behaviour come from config.js → ageGate.
   Storage key: "acl:age-confirmed" (see the privacy notice).
   ========================================================================== */
(function () {
  "use strict";

  var U = window.SiteUtils;
  var KEY = "acl:age-confirmed";
  var cfg = null;
  var dlg = null;
  var storage = null;
  var onChange = function () {};

  function clearCover() {
    document.documentElement.classList.remove("age-pending");
  }

  function isConfirmed() {
    var raw = storage.get(KEY);
    if (!raw) return false;
    try {
      var data = JSON.parse(raw);
      if (!data || data.v !== 1) return false;
      if (cfg.storage === "local" && cfg.rememberDays > 0) {
        var maxAge = cfg.rememberDays * 24 * 60 * 60 * 1000;
        if (Date.now() - data.t > maxAge) return false;
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function lockScroll(lock) {
    document.documentElement.classList.toggle("scroll-locked", lock);
  }

  function open() {
    if (!dlg) return;
    if (!dlg.open) {
      if (typeof dlg.showModal === "function") dlg.showModal();
      else dlg.setAttribute("open", "");
    }
    lockScroll(true);
    clearCover();
    var enter = dlg.querySelector("[data-age-enter]");
    if (enter) enter.focus();
    onChange(false);
  }

  function close() {
    if (dlg && dlg.open) dlg.close();
    lockScroll(false);
    clearCover();
    onChange(true);
  }

  function confirm() {
    storage.set(KEY, JSON.stringify({ v: 1, t: Date.now() }));
    close();
  }

  function leave() {
    var url = U.safeUrl(cfg.exitUrl) || "https://www.google.com/";
    window.location.href = url;
  }

  /** Forget the visitor's choice and show the notice again. */
  function reset() {
    storage.remove(KEY);
    // also clear the other storage type, in case the config was changed
    U.store(cfg.storage === "session" ? "local" : "session").remove(KEY);
    open();
  }

  function render() {
    dlg.innerHTML =
      '<div class="age-gate__panel">' +
      '<div class="age-gate__badge" aria-hidden="true">18+</div>' +
      '<h2 id="age-gate-title" class="age-gate__title">' + U.esc(cfg.title) + "</h2>" +
      '<p id="age-gate-desc" class="age-gate__text">' + U.esc(cfg.message) + "</p>" +
      '<div class="age-gate__actions">' +
      '<button type="button" class="btn btn--primary" data-age-enter>' + U.esc(cfg.enterLabel) + "</button>" +
      '<button type="button" class="btn btn--ghost" data-age-exit>' + U.esc(cfg.exitLabel) + "</button>" +
      "</div>" +
      (cfg.legalNote ? '<p class="age-gate__legal">' + U.esc(cfg.legalNote) + "</p>" : "") +
      "</div>";
    dlg.querySelector("[data-age-enter]").addEventListener("click", confirm);
    dlg.querySelector("[data-age-exit]").addEventListener("click", leave);
  }

  function init(config, opts) {
    cfg = config || {};
    onChange = (opts && opts.onChange) || onChange;
    dlg = document.getElementById("age-gate");
    storage = U.store(cfg.storage === "session" ? "session" : "local");

    if (!dlg || cfg.enabled === false) {
      clearCover();
      if (dlg) dlg.remove();
      onChange(true);
      return;
    }

    dlg.setAttribute("aria-labelledby", "age-gate-title");
    dlg.setAttribute("aria-describedby", "age-gate-desc");
    render();

    // The notice must be answered: Esc must not dismiss it.
    dlg.addEventListener("cancel", function (e) { e.preventDefault(); });

    if (isConfirmed()) {
      clearCover();
      onChange(true);
    } else {
      open();
    }
  }

  window.AgeGate = { init: init, reset: reset, open: open };
})();
