/* Westgar site behaviour. Text lives in content.js; this file only renders it. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) return;

  var STORE_KEY = "westgar-lang";

  function pickLang() {
    var langs = S.languages;
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl && langs.indexOf(fromUrl) > -1) return fromUrl;
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (saved && langs.indexOf(saved) > -1) return saved;
    } catch (e) {}
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (langs.indexOf(nav) > -1) return nav;
    return S.defaultLang;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // Westgar Sound Company placeholder: a volcano whose base turns into a sine wave
  function volcanoPaths() {
    var pts = [];
    for (var i = 0; i <= 200; i++) {
      var x = i / 2, d = Math.abs(x - 50);
      var y = 66 - 62 * Math.exp(-d / 12);
      var t = Math.min(1, Math.max(0, (d - 17) / 10)), w = t * t * (3 - 2 * t);
      y -= 3.6 * Math.sin(2 * Math.PI * (d - 17) / 9) * w;
      if (d < 4) y = 66 - 62 * Math.exp(-4 / 12) + 3.6 * Math.exp(-Math.pow(d / 2.2, 2));
      pts.push(x.toFixed(1) + " " + y.toFixed(1));
    }
    var top = pts.join(" ");
    return { fill: "M0 72 L" + top + " L100 72Z", line: "M" + top };
  }

  var RAM_SVG = '<svg class="mark-ram" viewBox="680 250 1220 1220" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="M1120 470 C 1040 440, 940 420, 850 450 C 875 490, 880 540, 905 590 C 880 620, 870 660, 868 700 C 860 760, 830 800, 800 830 C 770 850, 745 870, 740 900 C 735 930, 750 960, 760 990 C 770 1040, 790 1080, 830 1105 C 870 1110, 910 1095, 950 1085 C 915 1120, 905 1180, 905 1240 L 900 1390 L 945 1300 L 960 1420 L 1010 1300 L 1040 1430 L 1090 1310 L 1140 1450 L 1200 1330 L 1270 1430 L 1340 1330 L 1420 1440 L 1470 1330 L 1530 1420 L 1600 1430 L 1660 1330 L 1700 1420 C 1680 1280, 1650 1150, 1600 1040 C 1550 940, 1480 880, 1430 820 C 1440 760, 1470 680, 1470 600 C 1470 530, 1420 490, 1340 495 C 1240 495, 1170 480, 1120 470 Z"/><path d="M1110 600 C 1090 460, 1170 350, 1310 295 C 1450 245, 1620 265, 1720 360 C 1810 450, 1850 570, 1830 680 C 1810 800, 1730 880, 1630 885 C 1550 890, 1480 860, 1430 800 C 1400 760, 1390 720, 1395 680 C 1420 720, 1450 750, 1500 760 C 1450 720, 1430 660, 1450 600 C 1470 540, 1420 500, 1350 510 C 1270 520, 1200 560, 1170 640 Z M1560 540 C 1610 535, 1650 570, 1650 615 C 1650 660, 1610 690, 1570 690 C 1530 690, 1500 660, 1500 620 C 1500 575, 1520 545, 1560 540 Z" stroke="var(--ram-gap, #F4F2EC)" stroke-width="18" paint-order="stroke"/><g fill="var(--ram-gap, #F4F2EC)"><path d="M1193 476 Q1296 400 1420 372 Q1293 394 1187 464Z"/><path d="M1595 327 Q1702 406 1770 520 Q1707 402 1605 317Z"/><path d="M1795 685 Q1743 775 1660 835 Q1748 780 1805 695Z"/><path d="M1389 261 Q1387 296 1385 330 Q1393 296 1401 263Z"/><path d="M1838 594 Q1807 595 1775 595 Q1806 600 1838 606Z"/><path d="M874 458 Q943 462 1010 478 Q944 456 876 446Z"/><path d="M923 607 Q1020 615 1110 650 Q1022 608 927 593Z"/><path d="M1313 787 Q1245 901 1210 1030 Q1252 904 1327 793Z"/><path d="M882 1105 Q989 1067 1100 1045 Q987 1060 878 1091Z"/><path d="M768 940 Q792 923 815 905 Q788 917 762 930Z"/><path d="M997 1239 Q989 1317 992 1395 Q997 1317 1013 1241Z"/><path d="M1097 1191 Q1117 1305 1125 1420 Q1125 1304 1113 1189Z"/><path d="M1242 1151 Q1249 1276 1272 1400 Q1257 1275 1258 1149Z"/><path d="M1387 1092 Q1427 1219 1452 1350 Q1435 1217 1403 1088Z"/><path d="M1522 1142 Q1548 1265 1590 1385 Q1556 1263 1538 1138Z"/><path d="M1120 715 C 1150 680, 1210 670, 1255 690 C 1250 730, 1200 745, 1160 735 C 1140 730, 1128 724, 1120 715 Z"/></g><path d="M760 1005 C 800 1000, 840 1000, 880 990" fill="none" stroke="var(--ram-gap, #F4F2EC)" stroke-width="12" stroke-linecap="round"/></svg>';

  // Light or dark text on top of a color
  function onColor(hex) {
    var h = (hex || "#000").replace("#", "");
    if (h.length === 3) h = h.replace(/./g, "$&$&");
    var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) > 160 ? "#171B26" : "#FFFFFF";
  }

  // Which divisions layout to use: ?layout=... (for previewing) or content.js
  var LAYOUTS = ["list", "columns", "carousel", "canvas", "slider"];
  function pickLayout() {
    var q = new URLSearchParams(location.search).get("layout");
    if (q && LAYOUTS.indexOf(q) > -1) return q;
    return LAYOUTS.indexOf(S.layout) > -1 ? S.layout : "list";
  }
  var layout = pickLayout();
  var active = 0;

  function paint(node, d) {
    node.style.setProperty("--c", d.color);
    node.style.setProperty("--edge", d.edge || "transparent");
    node.style.setProperty("--detail", d.detail || d.color);
    node.style.setProperty("--tint", d.edge || d.color);
  }

  function render(lang) {
    var t = S.text[lang] || S.text[S.defaultLang];

    document.documentElement.lang = lang;
    var isNotFound = !!document.getElementById("notFoundTitle");
    document.title = isNotFound ? t.notFoundTitle + " | Westgar" : t.pageTitle;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t.metaDescription);

    document.querySelectorAll("[data-t]").forEach(function (n) {
      var key = n.getAttribute("data-t");
      if (typeof t[key] === "string") n.textContent = t[key];
    });

    // Signature stripe, band and division rows
    var stripe = document.getElementById("stripe");
    if (stripe) {
      stripe.innerHTML = "";
      S.divisions.forEach(function (d) {
        var seg = el("span"); paint(seg, d); stripe.appendChild(seg);
      });
    }

    var band = document.getElementById("band");
    if (band) {
      band.innerHTML = "";
      S.divisions.forEach(function (d) {
        var a = el("a", "band-seg");
        a.href = "#div-" + d.id;
        paint(a, d);
        a.appendChild(el("span", "band-bar"));
        a.appendChild(el("span", "band-name", d.name));
        band.appendChild(a);
      });
    }

    var rows = document.getElementById("rows");
    if (rows) {
      rows.innerHTML = "";
      S.divisions.forEach(function (d) {
        var li = el("li", "row");
        li.id = "div-" + d.id;
        paint(li, d);
        li.style.setProperty("--on", onColor(d.plate || d.color));
        var inner = d.url ? el("a", "row-inner") : el("div", "row-inner");
        if (d.url) inner.href = d.url;
        var plate = el("span", "row-plate" + (d.logo ? " has-logo" : ""));
        plate.style.setProperty("--plate", d.plate || d.color);
        plate.style.setProperty("--plate-edge", d.logo ? d.color : (d.edge || "transparent"));
        if (d.logo) {
          var img = el("img"); img.src = d.logo; img.alt = ""; img.loading = "lazy";
          plate.appendChild(img);
        } else if (d.mark) {
          var style = d.mark.style;
          // Preview other El Manin marks with ?em=cd|window|cdbar
          var emq = new URLSearchParams(location.search).get("em");
          if (d.id === "el-manin" && /^(cd|window|cdbar|download)$/.test(emq || "")) style = emq;
          plate.classList.add("has-mark", "mark-" + style);
          plate.setAttribute("aria-hidden", "true");
          if (style === "cd" || style === "cdbar") {
            // A burned CD-R on the green desk, the label written in marker
            var cd = el("span", "em-cd");
            cd.appendChild(el("span", "em-cd-lines"));
            cd.appendChild(el("span", "em-hand", d.mark.letters));
            plate.appendChild(cd);
            if (style === "cdbar") {
              var b2 = el("span", "mark-bar em-bar");
              for (var j = 0; j < 10; j++) b2.appendChild(el("i"));
              plate.appendChild(b2);
            }
          } else if (style === "window") {
            // A tiny app window: green title bar, marker EM, the stalled download
            var win = el("span", "em-win");
            var tb = el("span", "em-tb"); tb.appendChild(el("span", "em-tb-dot")); tb.appendChild(el("span", "em-tb-x"));
            win.appendChild(tb);
            var body = el("span", "em-body");
            body.appendChild(el("span", "em-hand", d.mark.letters));
            var b3 = el("span", "mark-bar em-bar");
            for (var k = 0; k < 10; k++) b3.appendChild(el("i"));
            body.appendChild(b3);
            win.appendChild(body);
            plate.appendChild(win);
          }
          if (style === "ram") {
            // Sixth State Studios placeholder: a ram, until the real logo exists
            plate.insertAdjacentHTML("beforeend", RAM_SVG);
          }
          if (style === "download" || style === "volcano") {
            var letters = el("span", "mark-letters", d.mark.letters);
            plate.appendChild(letters);
          }
          if (style === "download") {
            var bar = el("span", "mark-bar");
            for (var i = 0; i < 10; i++) bar.appendChild(el("i"));
            plate.appendChild(bar);
          } else if (d.mark.style === "volcano") {
            var v = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            v.setAttribute("viewBox", "0 0 100 72");
            v.setAttribute("class", "mark-mountain");
            v.setAttribute("preserveAspectRatio", "none");
            var vp = volcanoPaths();
            v.innerHTML = '<path class="mtn-fill" d="' + vp.fill + '"/><path class="mtn-line" pathLength="100" d="' + vp.line + '"/>';
            plate.appendChild(v);
          }
        }
        inner.appendChild(plate);
        inner.appendChild(el("span", "row-name", d.name));
        inner.appendChild(el("span", "row-desc", (t.divisionText && t.divisionText[d.id]) || ""));
        inner.appendChild(el("span", "row-status" + (d.url ? " is-live" : ""), d.url ? t.visit : t.comingSoon));
        li.appendChild(inner);
        rows.appendChild(li);
      });
      var section = document.getElementById("divisions");
      section.setAttribute("data-layout", layout);
      buildSlider(t);
      buildCarousel(t);
      watchTouch();
    }

    // About paragraphs
    var about = document.getElementById("about-body");
    if (about) {
      about.innerHTML = "";
      (t.aboutBody || []).forEach(function (p) { about.appendChild(el("p", null, p)); });
    }

    // Contact
    var email = document.getElementById("email");
    if (email && S.email) { email.href = "mailto:" + S.email; email.textContent = S.email; }
    var city = document.getElementById("city");
    if (city) city.textContent = S.city || "";

    // Language switch (shown only when there is more than one language)
    var box = document.getElementById("lang");
    if (box) {
      if (S.languages.length > 1) {
        box.hidden = false;
        box.innerHTML = "";
        S.languages.forEach(function (code) {
          var b = el("button", "lang-btn", code.toUpperCase());
          b.type = "button";
          b.setAttribute("aria-pressed", code === lang ? "true" : "false");
          b.setAttribute("aria-label", (S.text[code] && S.text[code].langName) || code);
          b.addEventListener("click", function () {
            try { localStorage.setItem(STORE_KEY, code); } catch (e) {}
            render(code);
          });
          box.appendChild(b);
        });
      } else {
        box.hidden = true;
      }
    }

    // Not-found page text, if present
    ["notFoundTitle", "notFoundBody", "notFoundLink"].forEach(function (k) {
      var n = document.getElementById(k);
      if (n && t[k]) n.textContent = t[k];
    });
  }

  // Slider layout: tabs + previous/next, one division at a time
  function buildSlider(t) {
    var section = document.getElementById("divisions");
    var old = document.getElementById("slider-nav");
    if (old) old.remove();
    var items = Array.prototype.slice.call(document.querySelectorAll("#rows .row"));
    if (layout !== "slider") { items.forEach(function (li) { li.classList.remove("is-active"); li.hidden = false; }); return; }

    var nav = el("div", "slider-nav"); nav.id = "slider-nav";
    var tabs = el("div", "slider-tabs"); tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", t.directoryTitle);
    var prev = el("button", "slider-arrow", "\u2190"); prev.type = "button"; prev.setAttribute("aria-label", t.previous || "Previous");
    var next = el("button", "slider-arrow", "\u2192"); next.type = "button"; next.setAttribute("aria-label", t.next || "Next");
    var count = el("span", "slider-count");

    S.divisions.forEach(function (d, i) {
      var b = el("button", "slider-tab"); b.type = "button";
      b.setAttribute("role", "tab"); b.id = "tab-" + d.id;
      b.setAttribute("aria-controls", "div-" + d.id);
      paint(b, d);
      b.appendChild(el("span", "slider-tab-bar"));
      b.appendChild(el("span", "slider-tab-name", d.name));
      b.addEventListener("click", function () { go(i, false); });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1, true); }
      });
      tabs.appendChild(b);
      items[i].setAttribute("role", "tabpanel");
      items[i].setAttribute("aria-labelledby", b.id);
    });

    var arrows = el("div", "slider-arrows");
    arrows.appendChild(prev); arrows.appendChild(count); arrows.appendChild(next);
    nav.appendChild(tabs); nav.appendChild(arrows);
    section.insertBefore(nav, document.getElementById("rows"));

    prev.addEventListener("click", function () { go(active - 1, false); });
    next.addEventListener("click", function () { go(active + 1, false); });

    // Swipe on touch screens
    var startX = null;
    var list = document.getElementById("rows");
    list.addEventListener("pointerdown", function (e) { startX = e.clientX; });
    list.addEventListener("pointerup", function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX; startX = null;
      if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1), false);
    });

    function go(i, focusTab) {
      var n = items.length;
      active = (i + n) % n;
      items.forEach(function (li, k) {
        var on = k === active;
        li.classList.toggle("is-active", on);
        li.hidden = !on;
      });
      Array.prototype.forEach.call(tabs.children, function (b, k) {
        var on = k === active;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.tabIndex = on ? 0 : -1;
        if (on && focusTab) b.focus();
      });
      count.textContent = (active + 1) + " / " + n;
    }
    go(active, false);
  }

  // Carousel layout: equal cards in a horizontal track, arrows + drag + progress
  function buildCarousel(t) {
    var old = document.getElementById("carousel-nav");
    if (old) old.remove();
    if (layout !== "carousel") return;
    var track = document.getElementById("rows");
    var nav = el("div", "carousel-nav"); nav.id = "carousel-nav";
    var progress = el("div", "carousel-progress"); progress.setAttribute("aria-hidden", "true");
    var thumb = el("span", "carousel-thumb"); progress.appendChild(thumb);
    var prev = el("button", "slider-arrow", "\u2190"); prev.type = "button"; prev.setAttribute("aria-label", t.previous || "Previous");
    var next = el("button", "slider-arrow", "\u2192"); next.type = "button"; next.setAttribute("aria-label", t.next || "Next");
    var arrows = el("div", "slider-arrows"); arrows.appendChild(prev); arrows.appendChild(next);
    nav.appendChild(progress); nav.appendChild(arrows);
    track.parentNode.insertBefore(nav, track.nextSibling);

    function step() {
      var card = track.querySelector(".row");
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return card ? card.getBoundingClientRect().width + gap : 300;
    }
    function update() {
      var max = track.scrollWidth - track.clientWidth;
      var ratio = track.clientWidth / track.scrollWidth;
      var pos = max > 0 ? track.scrollLeft / max : 0;
      thumb.style.width = (ratio * 100) + "%";
      thumb.style.left = (pos * (100 - ratio * 100)) + "%";
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
      nav.hidden = max <= 2;
    }
    prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    // Drag to scroll with a mouse (touch screens already swipe)
    var down = false, startX = 0, startLeft = 0, moved = false;
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
      track.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      track.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", function () {
      if (!down) return;
      down = false; track.classList.remove("is-dragging");
    });
    track.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    track.addEventListener("dragstart", function (e) { e.preventDefault(); });
    update();
  }

  // Canvas tiles lean slightly toward the pointer and catch a soft light
  document.addEventListener("pointermove", function (e) {
    if (layout !== "canvas" || e.pointerType !== "mouse") return;
    var inner = e.target.closest && e.target.closest("#rows .row-inner");
    if (!inner) return;
    var r = inner.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    inner.style.setProperty("--mx", (x * 100) + "%");
    inner.style.setProperty("--my", (y * 100) + "%");
    inner.style.setProperty("--rx", ((x - 0.5) * 5).toFixed(2) + "deg");
    inner.style.setProperty("--ry", ((0.5 - y) * 5).toFixed(2) + "deg");
  });

  // On touch screens there is no hover, so each mark plays its moment once it scrolls into view
  function watchTouch() {
    if (!window.matchMedia || !window.matchMedia("(hover: none)").matches || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-seen"); io.unobserve(en.target); } });
    }, { threshold: 0.6 });
    document.querySelectorAll("#rows .row").forEach(function (li) { io.observe(li); });
  }

  // In slider mode, the hero band picks the slide instead of jumping to a row
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".band-seg");
    if (!a || layout !== "slider") return;
    var id = a.getAttribute("href").replace("#div-", "");
    var idx = S.divisions.map(function (d) { return d.id; }).indexOf(id);
    var tab = document.querySelectorAll(".slider-tab")[idx];
    if (tab) { e.preventDefault(); tab.click(); document.getElementById("divisions").scrollIntoView({ behavior: "smooth" }); }
  });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  render(pickLang());
})();
