/* ==========================================================================
   main.js – builds the page from config.js, theme switch, navigation, SEO
   Nothing to edit here for normal customisation – edit config.js instead.
   ========================================================================== */
(function () {
  "use strict";

  var U = window.SiteUtils;
  var C = window.SITE_CONFIG;
  var THEME_KEY = "acl:theme";
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  /* ------------------------------------------------------------------ */
  /* Theme                                                               */
  /* ------------------------------------------------------------------ */
  var themeStore = U.store("local");

  function systemPrefersLight() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  }

  function resolveTheme() {
    var saved = themeStore.get(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    var mode = (C.theme && C.theme.defaultMode) || "dark";
    if (mode === "system") return systemPrefersLight() ? "light" : "dark";
    return mode === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#faf7fb" : "#0b0a10");
    var btn = $("#theme-toggle");
    if (btn) {
      var toLight = theme === "dark";
      btn.innerHTML = U.icon(toLight ? "sun" : "moon");
      btn.setAttribute("aria-label", toLight ? "Switch to light theme" : "Switch to dark theme");
      btn.setAttribute("title", toLight ? "Light theme" : "Dark theme");
    }
  }

  function applyAccent() {
    var t = C.theme || {};
    var root = document.documentElement.style;
    var rgb = U.hexToRgb(t.accent);
    if (rgb) { root.setProperty("--accent", t.accent); root.setProperty("--accent-rgb", rgb); }
    if (U.hexToRgb(t.accentAlt)) root.setProperty("--accent-2", t.accentAlt);
  }

  /* ------------------------------------------------------------------ */
  /* SEO / metadata (static tags exist in index.html; this keeps them    */
  /* in sync with config.js)                                             */
  /* ------------------------------------------------------------------ */
  function absUrl(path) {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    var base = (C.site.url || "").replace(/\/?$/, "/");
    return base + path.replace(/^\.?\//, "");
  }

  function setMeta(selector, attr, value) {
    var el = $(selector);
    if (el && value) el.setAttribute(attr, value);
  }

  function applyMeta() {
    var s = C.site || {};
    var cr = C.creator || {};
    if (s.title) document.title = s.title;
    if (s.language) document.documentElement.setAttribute("lang", s.language);
    setMeta('meta[name="description"]', "content", s.description);
    setMeta('meta[property="og:title"]', "content", s.title);
    setMeta('meta[property="og:description"]', "content", s.description);
    setMeta('meta[property="og:url"]', "content", s.url);
    setMeta('meta[property="og:site_name"]', "content", cr.displayName);
    setMeta('meta[property="og:image"]', "content", absUrl(s.ogImage));
    setMeta('meta[name="twitter:title"]', "content", s.title);
    setMeta('meta[name="twitter:description"]', "content", s.description);
    setMeta('meta[name="twitter:image"]', "content", absUrl(s.ogImage));
    setMeta('link[rel="canonical"]', "href", s.url);

    // Structured data (schema.org) – public info only, no private details.
    var ld = $("#ld-json");
    if (ld) {
      var data = {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        name: s.title,
        description: s.description,
        url: s.url,
        isAccessibleForFree: true,
        audience: { "@type": "PeopleAudience", suggestedMinAge: 18 },
        mainEntity: {
          "@type": "Person",
          name: cr.name,
          alternateName: cr.displayName,
          description: cr.shortBio,
          image: absUrl(s.ogImage),
          sameAs: (C.socials || []).filter(isOn).map(function (x) { return x.url; })
        }
      };
      ld.textContent = JSON.stringify(data);
    }
  }

  function isOn(x) {
    return x && x.enabled !== false && !!U.safeUrl(x.url);
  }

  /* ------------------------------------------------------------------ */
  /* Renderers                                                           */
  /* ------------------------------------------------------------------ */
  function sectionHead(key) {
    var s = C.sections[key];
    return (
      '<header class="section__head reveal">' +
      '<p class="eyebrow">' + U.esc(s.eyebrow) + "</p>" +
      '<h2 class="section__title" id="' + key + '-title">' + U.esc(s.title) + "</h2></header>"
    );
  }

  function extLink(url, html, cls, extra) {
    return (
      '<a class="' + cls + '" href="' + U.esc(url) + '" target="_blank" rel="noopener noreferrer"' + (extra || "") + ">" + html +
      '<span class="sr-only"> (opens an external website in a new tab)</span></a>'
    );
  }

  function socialLinks(cls, withLabel) {
    return (C.socials || []).filter(isOn).map(function (s) {
      return (
        '<li><a class="' + cls + '" href="' + U.esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' +
        U.esc(s.label + (s.handle ? " – " + s.handle : "") + " (opens in a new tab)") + '" title="' + U.esc(s.label) + '">' +
        U.icon(s.id, "icon--social") +
        (withLabel ? '<span class="soc__text"><strong>' + U.esc(s.label) + "</strong><small>" + U.esc(s.handle || "") + "</small></span>" : "") +
        "</a></li>"
      );
    }).join("");
  }

  function renderHeader() {
    var cr = C.creator;
    $("#brand").innerHTML = '<span class="brand__mark" aria-hidden="true">' + U.esc((cr.displayName || "?").charAt(0)) + "</span><span>" + U.esc(cr.displayName) + "</span>";
    var links = Object.keys(C.sections).filter(function (k) { return C.sections[k].enabled; }).map(function (k) {
      return '<li><a href="#' + k + '" data-nav="' + k + '">' + U.esc(C.sections[k].nav) + "</a></li>";
    }).join("");
    $("#nav-list").innerHTML = links;
    if (C.theme && C.theme.allowToggle === false) $("#theme-toggle").remove();
  }

  function renderHero() {
    var cr = C.creator;
    var bg = $("#hero-bg");
    if (cr.heroBackground) {
      bg.innerHTML = '<img src="' + U.esc(U.asset(cr.heroBackground)) + '" alt="" decoding="async" fetchpriority="low">';
    }
    if (cr.heroVideo) {
      bg.innerHTML += '<video autoplay muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"><source src="' + U.esc(U.asset(cr.heroVideo)) + '"></video>';
      var vid = $("video", bg);
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) vid.remove();
    }
    var cta1 = cr.primaryCta || {};
    var cta2 = cr.secondaryCta || {};
    $("#hero-content").innerHTML =
      '<p class="eyebrow">' + U.esc(cr.eyebrow) + "</p>" +
      '<h1 class="hero__name">' + U.esc(cr.displayName) + "</h1>" +
      '<p class="hero__tagline">' + U.esc(cr.tagline) + "</p>" +
      '<p class="hero__bio">' + U.esc(cr.shortBio) + "</p>" +
      '<div class="hero__cta">' +
      (cta1.label ? '<a class="btn btn--primary btn--lg" href="' + U.esc(U.safeUrl(cta1.href) || "#platforms") + '">' + U.esc(cta1.label) + U.icon("arrow") + "</a>" : "") +
      (cta2.label ? '<a class="btn btn--ghost btn--lg" href="' + U.esc(U.safeUrl(cta2.href) || "#gallery") + '">' + U.esc(cta2.label) + "</a>" : "") +
      "</div>" +
      '<ul class="social-row" role="list" aria-label="Social media">' + socialLinks("social-btn") + "</ul>" +
      '<p class="hero__disclaimer">' + U.icon("shield") + "<span>" + U.esc(C.footer.ageNotice) + " · Promotional previews only. Paid content is on external platforms.</span></p>";
    $("#hero-portrait").innerHTML =
      '<div class="portrait__ring"></div>' +
      '<div class="portrait__frame"><img src="' + U.esc(U.asset(cr.profileImage)) + '" alt="' + U.esc(cr.profileAlt) + '" width="640" height="800" decoding="async" fetchpriority="high"></div>' +
      '<div class="portrait__tag">' + U.icon("pin") + "<span>" + U.esc(cr.location) + "</span></div>";
  }

  function renderAbout() {
    var a = C.about;
    var el = $("#about");
    if (!C.sections.about.enabled) return el.remove();
    var facts = (a.facts || []).map(function (f) {
      return "<div><dt>" + U.esc(f.label) + "</dt><dd>" + U.esc(f.value) + "</dd></div>";
    }).join("");
    $("#about-inner").innerHTML =
      sectionHead("about") +
      '<div class="about__grid">' +
      '<div class="about__text reveal">' +
      (a.bio || []).map(function (p) { return "<p>" + U.esc(p) + "</p>"; }).join("") +
      (a.intro ? '<blockquote class="pullquote">' + U.esc(a.intro) + "</blockquote>" : "") +
      (a.interests && a.interests.length
        ? '<h3 class="mini-title">Interests</h3><ul class="chips" role="list">' + a.interests.map(function (i) { return "<li>" + U.esc(i) + "</li>"; }).join("") + "</ul>"
        : "") +
      "</div>" +
      '<aside class="about__side reveal">' +
      (a.personality ? '<div class="card card--glow"><h3 class="mini-title">My vibe</h3><p>' + U.esc(a.personality) + "</p></div>" : "") +
      (facts ? '<dl class="facts card">' + facts + "</dl>" : "") +
      "</aside></div>";
  }

  function renderCategories() {
    var el = $("#categories");
    if (!C.sections.categories.enabled) return el.remove();
    var cards = (C.categories || []).map(function (c, i) {
      return (
        '<li class="cat-card card reveal" style="--d:' + i * 60 + 'ms">' +
        '<span class="cat-card__icon">' + U.icon(c.icon || "star") + "</span>" +
        "<h3>" + U.esc(c.title) + "</h3><p>" + U.esc(c.description) + "</p>" +
        (c.galleryCategory
          ? '<button type="button" class="link-btn" data-gallery-cat="' + U.esc(c.galleryCategory) + '">See previews ' + U.icon("arrow") + "</button>"
          : "") +
        "</li>"
      );
    }).join("");
    $("#categories-inner").innerHTML = sectionHead("categories") + '<ul class="cat-grid" role="list">' + cards + "</ul>";
    $$("[data-gallery-cat]", el).forEach(function (b) {
      b.addEventListener("click", function () {
        window.SiteGallery.filter(b.getAttribute("data-gallery-cat"));
        var g = $("#gallery");
        if (g) g.scrollIntoView({ behavior: smooth(), block: "start" });
      });
    });
  }

  function renderPlatforms() {
    var el = $("#platforms");
    if (!C.sections.platforms.enabled) return el.remove();
    var list = (C.platforms || []).filter(function (p) { return p && p.enabled !== false && U.safeUrl(p.url); });
    var cards = list.map(function (p, i) {
      var logo = p.logo
        ? '<img src="' + U.esc(U.asset(p.logo)) + '" alt="" loading="lazy" decoding="async">'
        : '<span aria-hidden="true">' + U.esc(p.monogram || (p.name || "?").slice(0, 2)) + "</span>";
      return (
        '<li class="plat card reveal' + (p.featured ? " plat--featured" : "") + '" style="--d:' + i * 60 + 'ms">' +
        (p.featured ? '<span class="plat__flag">' + U.icon("star") + " Main platform</span>" : "") +
        '<div class="plat__head"><span class="plat__logo">' + logo + "</span>" +
        '<div><h3>' + U.esc(p.name) + '</h3><p class="plat__host">' + U.esc(hostOf(p.url)) + "</p></div></div>" +
        "<p>" + U.esc(p.description) + "</p>" +
        (p.price ? '<p class="plat__price">' + U.icon("heart") + "<span>" + U.esc(p.price) + "</span></p>" : "") +
        (p.perks && p.perks.length ? '<ul class="plat__perks" role="list">' + p.perks.map(function (k) { return "<li>" + U.icon("check") + "<span>" + U.esc(k) + "</span></li>"; }).join("") + "</ul>" : "") +
        extLink(p.url, "<span>" + U.esc(p.cta || "Visit " + p.name) + "</span>" + U.icon("external"), "btn " + (p.featured ? "btn--primary" : "btn--outline") + " btn--block") +
        "</li>"
      );
    }).join("");
    $("#platforms-inner").innerHTML =
      sectionHead("platforms") +
      '<ul class="plat-grid" role="list">' + cards + "</ul>" +
      (C.platformsNote ? '<p class="fine-print reveal">' + U.icon("external") + "<span>" + U.esc(C.platformsNote) + "</span></p>" : "");
  }

  function hostOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return ""; }
  }

  function renderSocial() {
    var el = $("#social");
    if (!C.sections.social.enabled || !(C.socials || []).some(isOn)) return el.remove();
    $("#social-inner").innerHTML =
      sectionHead("social") +
      '<ul class="soc-grid reveal" role="list">' + socialLinks("soc-card", true) + "</ul>";
  }

  function renderContact() {
    var el = $("#contact");
    if (!C.sections.contact.enabled) return el.remove();
    var k = C.contact;
    var cards = [];
    function mail(email, subject) {
      return "mailto:" + email + (subject ? "?subject=" + encodeURIComponent(subject) : "");
    }
    if (k.email) {
      cards.push('<li class="card contact-card reveal"><span class="cat-card__icon">' + U.icon("mail") + "</span><h3>" + U.esc(k.emailLabel || "Business enquiries") +
        '</h3><p>' + U.esc(k.email) + '</p><a class="btn btn--outline" href="' + U.esc(mail(k.email, "Business enquiry")) + '">Send email</a></li>');
    }
    if (k.collab && k.collab.enabled && k.collab.email) {
      cards.push('<li class="card contact-card reveal"><span class="cat-card__icon">' + U.icon("users") + "</span><h3>" + U.esc(k.collab.label) +
        '</h3><p>' + U.esc(k.collab.email) + '</p><a class="btn btn--outline" href="' + U.esc(mail(k.collab.email, k.collab.subject)) + '">Propose a collab</a></li>');
    }
    if (k.management && k.management.enabled && (k.management.email || k.management.phone)) {
      var m = k.management;
      cards.push('<li class="card contact-card reveal"><span class="cat-card__icon">' + U.icon("briefcase") + "</span><h3>" + U.esc(m.label) + "</h3>" +
        (m.name ? "<p><strong>" + U.esc(m.name) + "</strong></p>" : "") +
        (m.email ? "<p>" + U.esc(m.email) + "</p>" : "") +
        (m.phone ? "<p>" + U.esc(m.phone) + "</p>" : "") +
        (m.email ? '<a class="btn btn--outline" href="' + U.esc(mail(m.email, "Management enquiry")) + '">Contact management</a>' : "") + "</li>");
    }
    var form = U.safeUrl(k.formUrl);
    if (/^https?:/i.test(form)) {
      cards.push('<li class="card contact-card reveal"><span class="cat-card__icon">' + U.icon("form") + "</span><h3>Contact form</h3><p>Opens a form hosted by a third-party provider.</p>" +
        extLink(form, "<span>" + U.esc(k.formLabel || "Open contact form") + "</span>" + U.icon("external"), "btn btn--outline") + "</li>");
    }
    $("#contact-inner").innerHTML =
      sectionHead("contact") +
      (k.intro ? '<p class="section__lead reveal">' + U.esc(k.intro) + "</p>" : "") +
      '<ul class="contact-grid" role="list">' + cards.join("") + "</ul>" +
      '<p class="fine-print reveal">' + U.icon("shield") + "<span>This website has no contact form of its own and stores no messages. Emails open in your own mail app.</span></p>";
  }

  function renderFooter() {
    var f = C.footer;
    var year = f.copyrightYear === "auto" || !f.copyrightYear ? String(new Date().getFullYear()) : String(f.copyrightYear);
    var range = f.startYear && String(f.startYear) !== year ? f.startYear + "–" + year : year;
    var legal = ["privacy", "terms"].map(function (k) {
      var l = f[k];
      if (!l) return "";
      var url = U.safeUrl(l.url);
      return url
        ? "<li>" + extLink(url, U.esc(l.label), "foot-link") + "</li>"
        : '<li><button type="button" class="foot-link" data-legal="' + k + '">' + U.esc(l.label) + "</button></li>";
    }).join("");
    var extra = (f.extraLinks || []).filter(function (l) { return U.safeUrl(l.url); }).map(function (l) {
      return "<li>" + extLink(U.safeUrl(l.url), U.esc(l.label), "foot-link") + "</li>";
    }).join("");
    $("#footer-inner").innerHTML =
      '<div class="footer__top"><div class="footer__brand"><span class="brand"><span class="brand__mark" aria-hidden="true">' +
      U.esc((C.creator.displayName || "?").charAt(0)) + "</span><span>" + U.esc(C.creator.displayName) + "</span></span>" +
      "<p>" + U.esc(C.creator.tagline) + "</p></div>" +
      '<ul class="social-row" role="list" aria-label="Social media">' + socialLinks("social-btn") + "</ul></div>" +
      '<div class="footer__age"><span class="age-pill">18+</span><p>' + U.esc(f.disclaimer) + "</p></div>" +
      '<div class="footer__bottom"><p>© ' + U.esc(range) + " " + U.esc(f.copyrightHolder || C.creator.name) + ". All rights reserved. " + U.esc(f.ageNotice || "") + "</p>" +
      '<ul class="footer__links" role="list">' + legal + extra +
      '<li><button type="button" class="foot-link" id="age-reset">' + U.icon("refresh") + " Show age notice again</button></li></ul></div>";

    $("#age-reset").addEventListener("click", function () { window.AgeGate.reset(); });
    $$("[data-legal]").forEach(function (b) {
      b.addEventListener("click", function () { openLegal(b.getAttribute("data-legal")); });
    });
  }

  function openLegal(key) {
    var l = C.footer[key];
    var dlg = $("#legal");
    if (!l || !dlg) return;
    dlg.innerHTML =
      '<div class="legal__panel"><button type="button" class="lb__btn legal__close" aria-label="Close">' + U.icon("close") + "</button>" +
      '<h2 id="legal-title">' + U.esc(l.title || l.label) + "</h2>" +
      (l.text || []).map(function (p) { return "<p>" + U.esc(p) + "</p>"; }).join("") +
      '<button type="button" class="btn btn--outline legal__ok">Close</button></div>';
    dlg.setAttribute("aria-labelledby", "legal-title");
    var close = function () { dlg.close(); };
    $(".legal__close", dlg).addEventListener("click", close);
    $(".legal__ok", dlg).addEventListener("click", close);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }

  /* ------------------------------------------------------------------ */
  /* Behaviour                                                           */
  /* ------------------------------------------------------------------ */
  function smooth() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  }

  function wireNav() {
    var toggle = $("#nav-toggle");
    var nav = $("#site-nav");
    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.innerHTML = U.icon(open ? "close" : "menu");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    setOpen(false);
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setOpen(false); toggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 860) setOpen(false); });

    var header = $("#site-header");
    function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 12); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // highlight current section in the nav
    if ("IntersectionObserver" in window) {
      var links = {};
      $$("[data-nav]").forEach(function (a) { links[a.getAttribute("data-nav")] = a; });
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
          var a = links[en.target.id];
          if (a) a.setAttribute("aria-current", "true");
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(links).forEach(function (k) { var s = document.getElementById(k); if (s) obs.observe(s); });
    }
  }

  function wireReveal() {
    var els = $$(".reveal");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduce) {
      els.forEach(function (e) { e.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    els.forEach(function (e) { io.observe(e); });
    document.documentElement.classList.add("reveal-ready");
  }

  function wireBrokenImages() {
    $$(".portrait__frame img, .plat__logo img").forEach(function (img) {
      img.addEventListener("error", function () { img.style.visibility = "hidden"; });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                                */
  /* ------------------------------------------------------------------ */
  ready(function () {
    if (!C) {
      document.body.innerHTML = '<p style="padding:2rem;font-family:sans-serif">The site could not load assets/js/config.js. Check the file exists and has no typos.</p>';
      return;
    }
    document.documentElement.classList.add("js");
    applyAccent();
    applyTheme(resolveTheme());
    applyMeta();

    renderHeader();
    renderHero();
    renderAbout();
    renderCategories();

    var gSection = $("#gallery");
    if (C.sections.gallery.enabled) {
      $("#preview-head").innerHTML = sectionHead("gallery");
      window.SiteGallery.init(C.gallery || {}, $("#gallery-root"));
    } else if (gSection) {
      gSection.remove();
    }

    renderPlatforms();
    renderSocial();
    renderContact();
    renderFooter();
    wireNav();
    wireBrokenImages();
    wireReveal();

    var tt = $("#theme-toggle");
    if (tt) {
      tt.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
        themeStore.set(THEME_KEY, next);
        applyTheme(next);
      });
    }

    // Age notice last, so the page behind it is ready.
    window.AgeGate.init(C.ageGate, {
      onChange: function (ok) {
        var page = $("#page");
        if (!page) return;
        if (ok) page.removeAttribute("aria-hidden"); else page.setAttribute("aria-hidden", "true");
      }
    });
  });
})();
