/**
 * site.js - Shared binding script used by every page.
 *
 * Role: fill siteData.js values into HTML placeholders and render repeated lists.
 * This file contains logic only - no copy or image paths. Edit siteData.js for content.
 */
(function () {
  "use strict";
  var D = window.siteData;

  function get(path) {
    return path.split(".").reduce(function (o, k) {
      return o == null ? undefined : o[k];
    }, D);
  }
  function fmt(tpl, vars) {
    return tpl.replace(/\{(\w+)\}/g, function (_, k) {
      return vars[k] != null ? vars[k] : "";
    });
  }
  function pad(n) { return String(n + 1).padStart(2, "0"); }
  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function icon(id) {
    var key = id.indexOf("ico-") === 0 ? id.slice(4) : id;
    var svg = D.icons && D.icons[key];
    if (svg) {
      var tpl = document.createElement("template");
      tpl.innerHTML = svg;
      return tpl.content.cloneNode(true);
    }
    var t = document.getElementById(id);
    if (t) return t.content.cloneNode(true);
    console.warn("[AEONREALM] Missing icon: " + id);
    return document.createDocumentFragment();
  }
  /* Monochrome variant (footer social icons): falls back to the colored icon. */
  function monoIcon(id) {
    var key = id.indexOf("ico-") === 0 ? id.slice(4) : id;
    var svg = D.iconsMono && D.iconsMono[key];
    if (svg) {
      var tpl = document.createElement("template");
      tpl.innerHTML = svg;
      return tpl.content.cloneNode(true);
    }
    return icon(id);
  }
  /* Cache-buster: replaces images with the same filename must not show the old picture. */
  function assetUrl(src) {
    if (!src || !D.assetVersion) return src;
    if (/^(https?:)?\/\//i.test(src) || src.indexOf("data:") === 0) return src;
    return src + (src.indexOf("?") >= 0 ? "&" : "?") + "v=" + encodeURIComponent(D.assetVersion);
  }
  function addImage(tile, src, alt) {
    var old = tile.querySelector(":scope > img.photo-img");
    var img = old || make("img", "photo-img");
    img.alt = alt || "AEONREALM product image";
    // The CSS placeholder is hidden by default; reveal it only on a real load failure.
    img.onerror = function () { tile.classList.add("img-error"); };
    var url = assetUrl(src);
    if (img.getAttribute("src") !== url) img.src = url;
    if (!old) tile.insertBefore(img, tile.firstChild);
    return img;
  }
  /* Swap an <img> only after the next image is fully decoded. The previous
     frame stays on screen until then, so no old-image "ghost" can linger. */
  function swapImage(img, src, onDone) {
    var token = img._token = (img._token || 0) + 1;
    var pre = new Image();
    pre.onload = function () {
      if (img._token !== token) return; // a newer switch won the race
      img.src = src;
      if (onDone) onDone(false);
    };
    pre.onerror = function () {
      if (img._token !== token) return;
      if (onDone) onDone(true);
    };
    pre.src = src;
  }
  /* Static <img src="assets/..."> in hand-written pages get the same cache-buster. */
  document.querySelectorAll('img[src^="assets/"]').forEach(function (img) {
    if (!D.assetVersion) return;
    var base = img.getAttribute("src").split("?")[0];
    img.src = assetUrl(base);
  });
  function crosses(tile) {
    ["c-tl", "c-tr", "c-bl", "c-br"].forEach(function (c) {
      tile.appendChild(make("span", "cross " + c));
    });
  }

  /* ===== 1. Simple placeholders ===== */
  document.querySelectorAll("[data-text]").forEach(function (el) {
    var v = get(el.getAttribute("data-text"));
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll("[data-attr]").forEach(function (el) {
    el.getAttribute("data-attr").split(",").forEach(function (pair) {
      var i = pair.indexOf(":");
      if (i < 0) return;
      var v = get(pair.slice(i + 1).trim());
      if (v != null) el.setAttribute(pair.slice(0, i).trim(), v);
    });
  });

  // Static image placeholder: data-tile-image="a.b.c" -> insert <img src>
  document.querySelectorAll("[data-tile-image]").forEach(function (tile) {
    var src = get(tile.getAttribute("data-tile-image"));
    if (src) addImage(tile, src, tile.getAttribute("data-tile-alt") || "");
  });

  /* ===== 2. Nav / Footer (shared; active page detected from filename) ===== */
  var current = location.pathname.split("/").pop() || "index.html";
  if (current === "product-a.html" || current === "product-b.html") current = "products.html";
  /* ROI lives on the home page as a section; #roi keeps its tab highlighted. */
  function navTarget() {
    return location.hash === "#roi" && current === "index.html" ? "index.html#roi" : current;
  }

  var nav = document.querySelector("[data-nav]");
  var footNav = document.querySelector("[data-footer-nav]");
  if (nav && footNav) {
    nav.innerHTML = "";
    footNav.innerHTML = "";
    D.nav.forEach(function (item) {
      var a = make("a", item.href === navTarget() ? "active" : "", item.label);
      a.href = item.href;
      nav.appendChild(a);
      var f = make("a", "", item.label);
      f.href = item.href;
      footNav.appendChild(f);
    });
    window.addEventListener("hashchange", function () {
      var target = navTarget();
      nav.querySelectorAll("a").forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === target);
      });
    });

    /* ===== Mobile nav drawer: hamburger toggle (<=860px, CSS handles visibility) ===== */
    var headerNav = nav.closest ? nav.closest("header") : document.querySelector("header.nav");
    if (headerNav) {
      nav.id = nav.id || "site-nav";
      var navToggle = make("button", "nav-toggle");
      navToggle.type = "button";
      navToggle.setAttribute("aria-label", "Open menu");
      navToggle.setAttribute("aria-controls", nav.id);
      navToggle.setAttribute("aria-expanded", "false");
      for (var t = 0; t < 3; t++) navToggle.appendChild(make("span"));
      /* Keep the hamburger last so header order is: logo | nav | WhatsApp | Email | menu */
      headerNav.appendChild(navToggle);

      /* Drawer bottom action bar: WhatsApp (primary) + Email (secondary), hidden on desktop by CSS */
      var ctaGroup = make("div", "nav-cta-group");
      var ctaWa = make("a", "nav-cta nav-cta-wa");
      ctaWa.href = D.whatsapp.href;
      ctaWa.target = "_blank";
      ctaWa.rel = "noopener";
      ctaWa.appendChild(monoIcon("ico-whatsapp"));
      ctaWa.appendChild(make("span", "", D.whatsapp.ctaLabel || "Contact us on WhatsApp"));
      var ctaMail = make("a", "nav-cta nav-cta-email");
      ctaMail.href = (D.email && D.email.href) || "mailto:aeonrealm2020@gmail.com";
      ctaMail.appendChild(monoIcon("ico-envelope"));
      ctaMail.appendChild(make("span", "", (D.email && D.email.ctaLabel) || "Email us"));
      ctaGroup.appendChild(ctaWa);
      ctaGroup.appendChild(ctaMail);
      nav.appendChild(ctaGroup);

      /* Dimmed overlay behind the drawer */
      var navOverlay = make("div", "nav-overlay");
      navOverlay.setAttribute("aria-hidden", "true");
      document.body.appendChild(navOverlay);

      var lockScroll = function (lock) {
        if (lock) {
          var y = window.pageYOffset || document.documentElement.scrollTop || 0;
          navOverlay.setAttribute("data-lock-y", String(y));
          document.body.style.top = -y + "px";
          document.body.classList.add("nav-locked");
        } else {
          var y2 = parseFloat(navOverlay.getAttribute("data-lock-y") || "0");
          document.body.classList.remove("nav-locked");
          document.body.style.top = "";
          var root = document.documentElement;
          var prev = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          window.scrollTo(0, y2);
          root.style.scrollBehavior = prev;
        }
      };

      var setNavOpen = function (open) {
        if (open === nav.classList.contains("open")) return;
        nav.classList.toggle("open", open);
        navOverlay.classList.toggle("show", open);
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
        navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        headerNav.classList.toggle("menu-open", open);
        lockScroll(open);
      };
      navToggle.addEventListener("click", function () {
        setNavOpen(!nav.classList.contains("open"));
      });
      nav.addEventListener("click", function (e) {
        var link = e.target && e.target.closest ? e.target.closest("a") : null;
        if (link) setNavOpen(false);
      });
      navOverlay.addEventListener("click", function () {
        setNavOpen(false);
      });
      document.addEventListener("click", function (e) {
        if (!nav.classList.contains("open")) return;
        if (headerNav.contains(e.target) || navOverlay === e.target) return;
        setNavOpen(false);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.classList.contains("open")) setNavOpen(false);
      });
      window.addEventListener("resize", function () {
        if (window.innerWidth > 860) setNavOpen(false);
      });

      /* Sticky header shadow once the page is scrolled */
      var onScroll = function () {
        var y = window.pageYOffset || document.documentElement.scrollTop || 0;
        headerNav.classList.toggle("nav-scrolled", y > 8);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  var iconBox = document.querySelector("[data-social-icons]");
  var footSocial = document.querySelector("[data-footer-social]");
  if (iconBox) iconBox.innerHTML = "";
  if (footSocial) footSocial.innerHTML = "";
  D.socials.forEach(function (s) {
    if (iconBox) {
      var a = make("a");
      a.href = s.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("aria-label", s.label);
      a.title = s.label;
      a.appendChild(icon("ico-" + s.key));
      iconBox.appendChild(a);
    }
    if (footSocial) {
      var f = make("a", "", s.footerLabel || s.label);
      f.href = s.href;
      f.target = "_blank";
      f.rel = "noopener";
      footSocial.appendChild(f);
    }
  });

  /* ===== 3. Repeated list rendering ===== */
  var lists = {
    stats: function (host) {
      D.pages.about.stats.forEach(function (x) {
        var d = make("div", "stat");
        d.appendChild(make("b", "", x.value));
        d.appendChild(make("span", "", x.label));
        host.appendChild(d);
      });
    },
    tech: function (host) {
      D.tech.items.forEach(function (x) {
        var a = make("article", "tech");
        a.appendChild(make("div", "num", x.num));
        a.appendChild(make("span", "mini-tag", x.tag));
        a.appendChild(make("h3", "", x.title));
        a.appendChild(make("p", "", x.desc));
        host.appendChild(a);
      });
    },
    cards: function (host) {
      D.pages.products.cards.forEach(function (x) {
        var art = make("article", "card");
        var tile = make("div", "tile");
        tile.style.cursor = "pointer";
        tile.setAttribute("role", "link");
        tile.setAttribute("tabindex", "0");
        tile.title = x.title;
        var openProduct = function () { location.href = x.href; };
        tile.addEventListener("click", openProduct);
        tile.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProduct(); }
        });
        tile.appendChild(make("span", "glyph"));
        var corner = make("div", "corner");
        var tag = make("span", "tag");
        tag.appendChild(make("span", "num", x.num));
        tag.appendChild(make("span", "lab", D.shared.seriesLab));
        corner.appendChild(tag);
        tile.appendChild(corner);
        tile.appendChild(make("span", "badge", x.badge));
        crosses(tile);
        addImage(tile, D.products[x.key].colors[0].image, x.title);
        art.appendChild(tile);

        var body = make("div", "card-body");
        body.appendChild(make("div", "k", x.k));
        body.appendChild(make("h2", "", x.title));
        body.appendChild(make("div", "desc", D.shared.cardDesc));
        var actions = make("div", "card-actions");
        var more = make("a", "mini", "Explore " + x.title);
        more.href = x.href;
        actions.appendChild(more);
        var wa = make("a", "mini wa", D.whatsapp.label);
        wa.href = x.waHref;
        wa.target = "_blank";
        wa.rel = "noopener";
        wa.insertBefore(icon("ico-whatsapp"), wa.firstChild);
        actions.appendChild(wa);
        body.appendChild(actions);
        art.appendChild(body);
        host.appendChild(art);
      });
    },
    scenes: function (host) {
      D.pages.scenes.items.forEach(function (x) {
        var box = make("div", "scene");
        var tile = make("div", "tile");
        tile.appendChild(make("span", "glyph"));
        var corner = make("div", "corner");
        var tag = make("span", "tag");
        tag.appendChild(make("span", "num", x.num));
        corner.appendChild(tag);
        tile.appendChild(corner);
        tile.appendChild(make("span", "badge", x.badge));
        ["c-tl", "c-br"].forEach(function (c) { tile.appendChild(make("span", "cross " + c)); });
        addImage(tile, x.image, x.cap);
        box.appendChild(tile);
        var cap = make("div", "cap", x.cap + " ");
        cap.appendChild(make("span", "", x.en));
        box.appendChild(cap);
        host.appendChild(box);
      });
    },
    services: function (host) {
      var serviceIcons = [
        { src: "assets/icons/warranty.svg", alt: "Warranty" },            /* 01 -> index 0 */
        { src: "assets/icons/shipping.svg", alt: "Worldwide Shipping" },  /* 02 -> index 1 */
        { src: "assets/icons/support.svg",  alt: "24/7 Online Support" }  /* 03 -> index 2 */
      ];
      D.pages.service.items.forEach(function (x, i) {
        var box = make("div", "svc");
        var ic = make("div", "ic-box");
        var si = serviceIcons[i];
        var img = make("img", "svc-icon");
        img.src = si.src;
        img.alt = si.alt;
        ic.appendChild(img);
        box.appendChild(ic);
        box.appendChild(make("h2", "", x.title));
        box.appendChild(make("p", "", x.desc));
        host.appendChild(box);
      });
    }
  };
  document.querySelectorAll("[data-list]").forEach(function (host) {
    var fn = lists[host.getAttribute("data-list")];
    if (fn) { host.innerHTML = ""; fn(host); }
  });

  /* ===== 4. Home: dual-series color switching ===== */
  var state = { A: 0, B: 0 };
  function renderStage(k) {
    var p = D.products[k];
    var i = state[k];
    var c = p.colors[i];
    var root = document.querySelector('[data-prod="' + k + '"]');
    var photo = root.querySelector("[data-photo]");
    /* V3 & V1 colors & texture are driven by CSS variables, not inline styles. */
    if (k === "A") root.setAttribute("data-color", String(i));

    var img = photo.querySelector("[data-photo-img]");
    var fullTitle = p.title1 + " " + p.title2;
    img.alt = fmt(D.labels.imageAltTemplate, { title: fullTitle, color: c.name });
    // Preload then swap in one frame: the old picture stays until the new one
    // is ready, and the CSS placeholder never flashes back in between.
    swapImage(img, assetUrl(c.image), function (failed) {
      if (failed) {
        photo.classList.add("img-error");
        img.alt = fmt(D.labels.imageAltFallback, { title: fullTitle });
        return;
      }
      photo.classList.remove("img-error");
    });

    root.querySelector("[data-num]").textContent = fmt(D.labels.numTemplate, { series: p.display, index: pad(i) });
    root.querySelector("[data-badge]").textContent = fmt(D.labels.badgeTemplate, { series: p.display, index: pad(i), color: c.name });

    var wrap = root.querySelector("[data-sw]");
    wrap.innerHTML = "";
    p.colors.forEach(function (x, j) {
      var b = make("button", "swatch" + (j === i ? " on" : ""));
      b.type = "button";
      b.title = x.name;
      if (k === "A") b.setAttribute("data-i", String(j));
      b.addEventListener("click", function () { state[k] = j; renderStage(k); });
      wrap.appendChild(b);
    });
  }
  function stepStage(k, d) {
    var n = D.products[k].colors.length;
    state[k] = (state[k] + d + n) % n;
    renderStage(k);
  }
  document.querySelectorAll("[data-prod]").forEach(function (root) {
    var k = root.getAttribute("data-prod");
    var photo = root.querySelector("[data-photo]");
    root.querySelector("[data-prev]").addEventListener("click", function () { stepStage(k, -1); });
    root.querySelector("[data-next]").addEventListener("click", function () { stepStage(k, 1); });
    var lastSwipe = 0;
    var go = function () {
      if (Date.now() - lastSwipe < 400) return; /* ignore the click synthesized after a swipe */
      location.href = D.products[k].href;
    };
    photo.addEventListener("click", go);
    root.querySelector("[data-goto]").addEventListener("click", function (e) { e.stopPropagation(); go(); });

    /* Touch swipe to switch color finishes — native JS, no dependencies.
       Horizontal drag over 50px switches to the next / previous finish. */
    var SWIPE_THRESHOLD = 50;
    var sx = 0, sy = 0, dx = 0, tracking = false, horizontal = false, decided = false;
    root.addEventListener("touchstart", function (e) {
      if (D.products[k].colors.length < 2 || e.touches.length !== 1) return;
      var t = e.touches[0];
      sx = t.clientX; sy = t.clientY; dx = 0;
      tracking = true; horizontal = false; decided = false;
    }, { passive: true });
    root.addEventListener("touchmove", function (e) {
      if (!tracking || e.touches.length !== 1) return;
      var t = e.touches[0];
      dx = t.clientX - sx;
      var dy = t.clientY - sy;
      if (!decided) {
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
          horizontal = true; decided = true;
          photo.classList.add("dragging"); /* disable transition so the photo follows the finger */
        } else if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
          decided = true; /* vertical intent: let the page scroll normally */
        }
      }
      if (horizontal) {
        e.preventDefault(); /* only block scrolling for horizontal swipes */
        photo.style.transform = "translateX(" + (dx * 0.35) + "px)";
      }
    }, { passive: false });
    function endSwipe() {
      if (!tracking) return;
      tracking = false;
      photo.classList.remove("dragging"); /* restore transition for the settle animation */
      void photo.offsetWidth; /* commit transition-enabled state before resetting transform */
      if (horizontal) {
        lastSwipe = Date.now();
        if (Math.abs(dx) >= SWIPE_THRESHOLD) stepStage(k, dx < 0 ? 1 : -1);
      }
      /* Settle back to rest via CSS transform transition — never a hard jump. */
      photo.style.transform = "";
      horizontal = false; decided = false; dx = 0;
    }
    root.addEventListener("touchend", endSwipe, { passive: true });
    root.addEventListener("touchcancel", endSwipe, { passive: true });

    /* Trackpad / mouse-wheel horizontal swipe (Mac trackpad two-finger swipe
       emits `wheel` with deltaX, NOT touch events). Native JS, no libraries.
       Cumulative horizontal delta over 50px switches the finish; an idle timer
       absorbs momentum so one gesture only switches once. */
    var WHEEL_THRESHOLD = 50;
    var WHEEL_IDLE = 180; /* ms of wheel silence = end of one gesture */
    var wheelAcc = 0, wheelLocked = false, wheelTimer = null;
    function slideIn(dir) {
      photo.classList.add("dragging"); /* disable transition, place off-center */
      photo.style.transform = "translateX(" + (dir * 40) + "px)";
      void photo.offsetWidth; /* commit start position */
      photo.classList.remove("dragging"); /* restore transition */
      photo.style.transform = ""; /* smooth slide into place */
    }
    root.addEventListener("wheel", function (e) {
      if (D.products[k].colors.length < 2) return;
      var unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1;
      var dx = e.deltaX * unit, dy = e.deltaY * unit;
      var ax = Math.abs(dx), ay = Math.abs(dy);
      if (ax < 1 || ax <= ay) return; /* vertical scroll: let the page scroll */
      e.preventDefault(); /* block horizontal page scroll / back-forward gesture */
      if (wheelLocked) {
        clearTimeout(wheelTimer);
        wheelTimer = setTimeout(function () { wheelLocked = false; wheelAcc = 0; }, WHEEL_IDLE);
        return;
      }
      wheelAcc += dx;
      if (Math.abs(wheelAcc) >= WHEEL_THRESHOLD) {
        var dir = wheelAcc < 0 ? 1 : -1; /* swipe left -> next, right -> previous */
        wheelAcc = 0;
        wheelLocked = true;
        stepStage(k, dir);
        slideIn(dir);
      }
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(function () { wheelLocked = false; wheelAcc = 0; }, WHEEL_IDLE);
    }, { passive: false });

    renderStage(k);
  });

  /* ===== 5. Product detail: single-series color switching ===== */
  var hero = document.querySelector("[data-hero-tile]");
  if (hero) {
    var hk = document.body.getAttribute("data-product") || "A";
    var hp = D.products[hk];
    var hi = 0;

    function renderHero() {
      var c = hp.colors[hi];
      hero.style.background = "linear-gradient(135deg," + c.c1 + " 0%," + c.c2 + " 100%)";
      var img = hero.querySelector("[data-hero-img]");
      img.alt = fmt(D.shared.colorNameTemplate, { index: pad(hi), color: c.name });
      // Preload then swap; placeholder is hidden unless the image truly fails.
      swapImage(img, assetUrl(c.image), function (failed) {
        hero.classList.toggle("img-error", !!failed);
      });
      hero.querySelector("[data-hero-num]").textContent = fmt(D.labels.numTemplate, { series: hp.display, index: pad(hi) });
      hero.querySelector("[data-hero-badge]").textContent = fmt(D.labels.badgeTemplate, { series: hp.display, index: pad(hi), color: c.name });
      document.querySelector("[data-hero-color-name]").textContent =
        fmt(D.shared.colorNameTemplate, { index: pad(hi), color: c.name });

      var sw = document.querySelector("[data-hero-sw]");
      sw.innerHTML = "";
      hp.colors.forEach(function (x, j) {
        var b = make("button", "swatch" + (j === hi ? " on" : ""));
        b.type = "button";
        b.title = x.name;
        b.style.background = x.c1;
        b.addEventListener("click", function () { hi = j; renderHero(); });
        sw.appendChild(b);
      });
    }
    renderHero();
  }

  /* ===== 6. Homepage ROI calculator ===== */
  var roiRoot = document.querySelector("[data-roi]");
  if (roiRoot && D.roi) {
    var R = D.roi;
    var P = R.presets;
    var st = {
      cost: P.V3,
      price: R.defaults.price,
      customers: R.defaults.customers,
      days: R.defaults.days
    };
    var inputsHost = roiRoot.querySelector("[data-roi-inputs]");
    var outHost = roiRoot.querySelector("[data-roi-output]");
    var presetHost = roiRoot.querySelector("[data-roi-presets]");
    inputsHost.innerHTML = "";
    presetHost.innerHTML = "";

    function nfmt(n) {
      var v = Math.round(n * 100) / 100;
      return v.toLocaleString("en-US", { maximumFractionDigits: 2 });
    }
    function readNum(el) {
      var v = parseFloat(el.value);
      return isFinite(v) && v >= 0 ? v : 0;
    }
    function field(key, label, value, prefix, suffix) {
      var wrap = make("label", "roi-field");
      wrap.appendChild(make("span", "roi-field-label", label));
      var box = make("span", "roi-field-box");
      if (prefix) box.appendChild(make("span", "roi-affix", prefix));
      var input = make("input", "roi-input");
      input.type = "number";
      input.min = "0";
      input.step = "any";
      input.value = value;
      input.setAttribute("data-roi-field", key);
      input.setAttribute("aria-label", label);
      box.appendChild(input);
      if (suffix) box.appendChild(make("span", "roi-affix", suffix));
      wrap.appendChild(box);
      inputsHost.appendChild(wrap);
      input.addEventListener("input", function () {
        st[key] = readNum(input);
        if (key === "cost") markPreset();
        calc();
      });
      return input;
    }
    var costInput = field("cost", R.fields.cost, st.cost, R.currency, "");
    field("price", R.fields.price, st.price, R.currency, "");
    field("customers", R.fields.customers, st.customers, "", R.fields.customersUnit || "/day");
    field("days", R.fields.days, st.days, "", R.fields.daysUnit || "/year");

    var presetBtns = [];
    [["V3", P.V3], ["V1", P.V1], ["custom", R.defaults.custom]].forEach(function (pair) {
      var name = pair[0] === "custom" ? R.customLabel : pair[0] === "V3" ? R.v3Label : R.v1Label;
      // Custom is an open-ended input: never print a fixed price on its tab.
      var label = pair[0] === "custom" ? name : name + "  " + R.currency + nfmt(pair[1]);
      var b = make("button", "roi-preset", label);
      b.type = "button";
      b.setAttribute("data-roi-preset", pair[0]);
      b.addEventListener("click", function () {
        st.cost = pair[1];
        costInput.value = pair[1];
        markPreset();
        calc();
      });
      presetHost.appendChild(b);
      presetBtns.push(b);
    });
    function markPreset() {
      var matched = false;
      presetBtns.forEach(function (b) {
        var on = parseFloat(costInput.value) === parseFloat(b.getAttribute("data-value"));
        b.classList.toggle("on", on);
        if (on) matched = true;
      });
      if (!matched) presetBtns[2].classList.add("on");
    }
    presetBtns.forEach(function (b) {
      var v = b.getAttribute("data-roi-preset");
      b.setAttribute("data-value", v === "V3" ? P.V3 : v === "V1" ? P.V1 : R.defaults.custom);
    });
    markPreset();

    function result(label, value, unit, cls) {
      var box = make("div", "roi-result " + (cls || ""));
      box.appendChild(make("span", "roi-result-label", label));
      var line = make("span", "roi-result-value");
      line.appendChild(make("b", "", value));
      if (unit) line.appendChild(make("i", "", unit));
      box.appendChild(line);
      return box;
    }
    function calc() {
      var daily = st.price * st.customers;
      var annual = daily * st.days;
      var payback = daily > 0 ? st.cost / daily : null;
      outHost.innerHTML = "";
      outHost.appendChild(result(R.results.daily, R.currency + nfmt(daily), R.results.dailyUnit));
      outHost.appendChild(result(R.results.annual, R.currency + nfmt(annual), R.results.annualUnit));
      outHost.appendChild(result(R.results.payback, payback == null ? "—" : nfmt(payback), R.results.paybackUnit, "accent"));
    }
    calc();
  }

})();
