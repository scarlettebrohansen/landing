/* ==========================================================================
   utils.js – small shared helpers (asset paths, safe storage, icons)
   Loaded before every other script. No need to edit.
   ========================================================================== */
(function () {
  "use strict";

  /** Escape text before putting it into HTML. */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Resolve an asset path from config.js.
   * Paths stay RELATIVE so the site works at both
   *   https://user.github.io/   and   https://user.github.io/repo-name/
   * (A leading "/" or "./" is stripped on purpose.)
   * __ASSET_MAP__ only exists in the single-file preview build.
   */
  function asset(path) {
    if (!path) return "";
    if (/^(https?:)?\/\//i.test(path) || /^data:/i.test(path)) return path;
    var key = String(path).replace(/^\.?\//, "");
    var map = window.__ASSET_MAP__;
    return (map && map[key]) || key;
  }

  /** localStorage / sessionStorage that never throws (private mode, blocked cookies…). */
  function store(kind) {
    var area = null;
    try {
      area = kind === "session" ? window.sessionStorage : window.localStorage;
      var t = "__acl_test__";
      area.setItem(t, "1");
      area.removeItem(t);
    } catch (e) {
      area = null;
    }
    return {
      get: function (k) { try { return area ? area.getItem(k) : null; } catch (e) { return null; } },
      set: function (k, v) { try { if (area) area.setItem(k, v); } catch (e) { /* ignore */ } },
      remove: function (k) { try { if (area) area.removeItem(k); } catch (e) { /* ignore */ } }
    };
  }

  /* ---------- Icons (inline SVG, no external requests) ---------- */
  // s = stroke icon (Feather-style), f = filled brand glyph
  var ICONS = {
    sun: { s: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>' },
    moon: { s: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>' },
    menu: { s: '<path d="M3 6h18M3 12h18M3 18h18"/>' },
    close: { s: '<path d="M18 6L6 18M6 6l12 12"/>' },
    arrow: { s: '<path d="M5 12h14M13 5l7 7-7 7"/>' },
    external: { s: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>' },
    chevronLeft: { s: '<path d="M15 18l-6-6 6-6"/>' },
    chevronRight: { s: '<path d="M9 18l6-6-6-6"/>' },
    mail: { s: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6"/>' },
    phone: { s: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>' },
    lock: { s: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>' },
    film: { s: '<rect x="2" y="3" width="20" height="18" rx="2.5"/><path d="M7 3v18M17 3v18M2 12h20M2 7.5h5M2 16.5h5M17 7.5h5M17 16.5h5"/>' },
    image: { s: '<rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="8.5" cy="8.5" r="1.6"/><path d="M21 15l-5-5L5 21"/>' },
    video: { s: '<rect x="2" y="5" width="14" height="14" rx="2.5"/><path d="M22 7l-6 5 6 5V7z"/>' },
    sparkles: { s: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>' },
    crown: { s: '<path d="M3 18L2 7l5.5 4.5L12 4l4.5 7.5L22 7l-1 11zM3 21h18"/>' },
    star: { s: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.9 6.9-1z"/>' },
    heart: { s: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>' },
    camera: { s: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>' },
    play: { f: '<path d="M7 4.5v15a1 1 0 0 0 1.5.9l12.5-7.5a1 1 0 0 0 0-1.8L8.5 3.6A1 1 0 0 0 7 4.5z"/>' },
    pin: { s: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>' },
    briefcase: { s: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>' },
    users: { s: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>' },
    shield: { s: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
    check: { s: '<path d="M20 6L9 17l-5-5"/>' },
    link: { s: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>' },
    form: { s: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>' },
    refresh: { s: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>' },
    /* social brand glyphs */
    instagram: { s: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>' },
    x: { f: '<path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24H16.17l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z"/>' },
    reddit: { s: '<ellipse cx="12" cy="14" rx="8" ry="5.5"/><circle cx="4.3" cy="11.2" r="1.8"/><circle cx="19.7" cy="11.2" r="1.8"/><circle cx="9" cy="13.5" r=".9" fill="currentColor"/><circle cx="15" cy="13.5" r=".9" fill="currentColor"/><path d="M9.2 16.6c1.7 1.1 3.9 1.1 5.6 0M12 8.5l1.1-5 4.4 1"/><circle cx="18.2" cy="4.8" r="1.4"/>' },
    tiktok: { f: '<path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.3V2h-3.4v13.7a2.9 2.9 0 1 1-2-2.8V9.4a6.3 6.3 0 1 0 5.4 6.2V9a8.2 8.2 0 0 0 4.8 1.5V7.1a4.9 4.9 0 0 1-1-.4z"/>' },
    youtube: { f: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/>' },
    telegram: { f: '<path d="M9.8 18.7l.3-4.2 7.7-6.9c.3-.3-.1-.5-.5-.2L7.7 13.3 3.6 12c-.9-.3-.9-.9.2-1.3l16-6.2c.7-.3 1.4.2 1.1 1.3l-2.7 12.8c-.2.9-.7 1.1-1.5.7l-4.1-3-2 1.9c-.2.2-.4.4-.8.4z"/>' }
  };

  /** Return an inline <svg> string for an icon name. */
  function icon(name, cls) {
    var def = ICONS[name] || ICONS.link;
    var attrs = def.f
      ? 'fill="currentColor"'
      : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
    return (
      '<svg class="icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" ' + attrs +
      ' aria-hidden="true" focusable="false">' + (def.f || def.s) + "</svg>"
    );
  }

  /** "#d4306d" -> "212, 48, 109" (or null when invalid). */
  function hexToRgb(hex) {
    var m = /^#?([a-f\d]{3}|[a-f\d]{6})$/i.exec(String(hex || "").trim());
    if (!m) return null;
    var h = m[1];
    if (h.length === 3) h = h.replace(/(.)/g, "$1$1");
    var n = parseInt(h, 16);
    return ((n >> 16) & 255) + ", " + ((n >> 8) & 255) + ", " + (n & 255);
  }

  /** Only allow http(s), mailto and relative/hash links in config-provided URLs. */
  function safeUrl(url) {
    var u = String(url || "").trim();
    if (!u) return "";
    if (/^(https?:|mailto:|tel:|#|\.{0,2}\/)/i.test(u) || !/^[a-z][a-z0-9+.-]*:/i.test(u)) return u;
    return "";
  }

  window.SiteUtils = { esc: esc, asset: asset, store: store, icon: icon, hexToRgb: hexToRgb, safeUrl: safeUrl };
})();
