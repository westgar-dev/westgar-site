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

  // Light or dark text on top of a color
  function onColor(hex) {
    var h = (hex || "#000").replace("#", "");
    if (h.length === 3) h = h.replace(/./g, "$&$&");
    var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) > 160 ? "#171B26" : "#FFFFFF";
  }

  // Which divisions layout to use: ?layout=... (for previewing) or content.js
  var LAYOUTS = ["list", "columns", "canvas", "slider"];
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
          plate.classList.add("has-mark", "mark-" + d.mark.style);
          plate.setAttribute("aria-hidden", "true");
          var letters = el("span", "mark-letters", d.mark.letters);
          plate.appendChild(letters);
          if (d.mark.style === "download") {
            var bar = el("span", "mark-bar");
            for (var i = 0; i < 10; i++) bar.appendChild(el("i"));
            plate.appendChild(bar);
          } else if (d.mark.style === "volcano") {
            var v = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            v.setAttribute("viewBox", "0 0 100 72");
            v.setAttribute("class", "mark-mountain");
            v.setAttribute("preserveAspectRatio", "none");
            var vp = volcanoPaths();
            v.innerHTML = '<path class="mtn-fill" d="' + vp.fill + '"/><path class="mtn-line" d="' + vp.line + '"/>';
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
