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

  var RAM_SVG = '<svg class="mark-ram" viewBox="0 0 1764 2048" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="m1127 24-22 1-86 11-10 2-9 2-6 1-8 2-8 2-8 3-49 14q-9 4-2 6l11 6 16 8 22 12 9 6 3 2 12 6 17 10 7 4 5 3c11 8 15 13 18 30l3 8 1 5 1 7 4 15 6 38 2 17 2 17v12l-6-15c-1-6-4-15-6-16l-2-5-2-5-1-2-2-4-4-12-7-16-1-3-12-20-5-8c-7-14-9-16-34-27l-22-9-4-2-5-2-4-1-13-5-14-5-16-6-6-2-2-1-6-2-15-6-12-4c-2-2-11-1-15 1l-25 13-38 23-45 32c-7 4-23 17-34 28l-20 18-33 34-12 13a172 172 0 0 0-22 30v7l9 2 27 7 7 2a176 176 0 0 0 37 11l28 8 5 1 6 3 6 2 5 1 4 2 5 2q5 2 17 18l9 12 8 9 32 45 7 9 7 11q-1 2-9-4a692 692 0 0 0-59-48l-26-18-7-3-4-1-10-2-11-2-9-2-11-1-13-2-45-6-13-2-19-2-22-2c-10-1-12-1-15 6l-12 21-3 5-21 39-3 5-5 11-4 10-6 13-2 5-1 3-2 4-3 5-1 3-2 6-18 50-3 6-1 5-2 4-3 13-4 15-3 10-3 8-2 8-2 6-1 7-1 5 10 12a312 312 0 0 0 66 58l44 22a182 182 0 0 0 41 9c9 3 52 5 66 4l26-2 17-1c3-2 36-6 36-4q0 2-5 3l-5 3a283 283 0 0 1-61 18l-9 2-12 2-14 2a390 390 0 0 1-112-6l-5-2-6-2-5-1-29-13-5-3a269 269 0 0 1-81-69l-8-11-4-7 2-6 2-10 2-13 3-16 10-34q3-10-4-7l-5 2-5 2-4 2-4 1-23 11-33 20-34 28q-25 22-48 57l-18 27a495 495 0 0 0-32 69l-12 14a512 512 0 0 0-64 82c-4 8-6 11-8 18a165 165 0 0 0 1 74l2 6 2 6 2 5 1 4 2 7c2 7 4 6 14-1l14-10 12-8 16-10 11-5q4 0-8 12c-9 9-15 17-27 33l-13 15-6 9-11 17a186 186 0 0 0-24 42l-2 5-1 3-2 4-3 5-1 4-2 5-3 11-19 76-2 9-3 18a270 270 0 0 1-13 51l-11 23-17 37c-8 17-10 39-5 54q2 10 15 16l24 14c3 3 17 7 24 7 6 0 23-5 25-7l3-3 10-5 10-7 24-16c4-4 16-9 25-12 7-2 11-2 31-3h23l2 8q2 12-3 23l-5 9c-2 6-17 23-19 24l-5-5q-3-6-6-7a38 38 0 0 0-25 4c-2 0-13 9-17 13l-8 11-7 11-2 4-1 4-3 8-12 22q-4 4-8 1l-4-3-3-1-3-2c-6-3-26-17-34-24l-19-17q-3 0 1 8l2 7 2 3 1 4 2 8 3 13 6 20c5 12 7 15 17 25a132 132 0 0 0 37 26l10 7c8 5 11 6 32 7l22-1 12-2 7-2 8-2 7-2 5-1 7-2 50-17 8-2 10-2a256 256 0 0 1 64 2l10 3 6 1 6 2 6 2 3 2-23 2-26 1-10 3-10 2-11 3-34 13-5 2-3 2-2 1-5 2-6 2-5 2-21 6-11 4-7 1-6 2-11 2-9 1q-2 5 1 12l2 6 3 7 1 5c0 2 5 11 9 16 3 4 18 13 21 13l4 2 6 2 44 11 14 2 17 2a168 168 0 0 0 67-6l15-4q9-4 16-24c1-5 2-5 17-5 13 0 16 0 20-2l6-2 5-1 5-2 3-2 9-5 11-7 4-4v-12a218 218 0 0 1 20-91c4-8 5-10 21-26a294 294 0 0 1 125-78l4-2 6-2 6-2 15-5 24-8 14-3 12-2 8-2 7-2 7-2 11-2c19-3 18-2 26-11a334 334 0 0 0 58-86l2-2 2-4 2-5 5-11 6-17 1-5 6-17 3-8 1-6 1-9q9-34 7-90 0-8 2-5l2 4 2 4 4 14 3 13 3 14 2 8 2 15 2 23v26l-2 23-2 12-2 6c0 5-8 33-12 42-13 30-32 62-48 83l-28 31-5 5-14 1a474 474 0 0 0-217 83c-7 7-7 8 3 19q7 7 12 18l9 21 1 4 3 5 2 7a149 149 0 0 1 3 46 109 109 0 0 1-5 33l-2 7-2 4-2 7-16 33-2 4-3 5-6 13-15 29-1 4a278 278 0 0 0-18 53l-1 8-3 9-1 8-2 9c-1 5-2 10-4 45a616 616 0 0 0 11 123 1803 1803 0 0 0 265-14l9-2 13-3 10-1 10-1 16-3 31-6 9-2 8-2 7-2 8-2 19-5 10-2 45-13 7-3 17-5 26-8 21-9 6-2 4-1 22-10q6-1 22-9l55-26 16-8 38-21 11-7 7-4 38-25q9-5 11-8l11-8 33-25c25-19 60-51 89-82l14-15a914 914 0 0 0 65-83l6-10 5-7a500 500 0 0 0 35-59l20-38 15-35 3-8 14-36 1-4 1-4 3-6 5-16 2-7 1-6 12-44 2-6c3-6 2-8-7-29l-10-21-6-12-11-21-7-12-12-18a852 852 0 0 0-51-74c-6-9-8-10-14-6l-6 3-3 2a339 339 0 0 1-68 31 236 236 0 0 1-52 15l-6 2-9 2-9 2-10 1-15 3a783 783 0 0 1-129-4l-9-2-8-2-6-2-8-2-14-4a157 157 0 0 1-40-14l-4-2-4-2-5-2-12-6-10-6-10-6-3-2q0-2-3-2l-8-6-22-17-23-22a251 251 0 0 1-64-111l-2-6-2-7-3-16a570 570 0 0 1 1-93 639 639 0 0 0 153 67 290 290 0 0 0 124-6l5-2 14-6 8-4a189 189 0 0 0 43-27q7-4-2-9l-15-12-8-6-19-15-55-42-7-5-6-4-8-5-4-3-6 3-8 5-3 1-2 1a148 148 0 0 1-46 21l-6 2-4 2-6 2-6 2-5 1-8 2c-8 3-23 4-24 2q-1-3 8-8l12-7 9-6 14-10a207 207 0 0 0 52-50l16-24c6-11 18-32 20-38l4-12 6-16 11-33 3-11 3-11 5-21q1-4-5-6l-8-3-9-2-23-2-35-2h-34l-49 6-11 1-12 3-13 3-8 2-6 2-6 2-5 1-5 3-5 2-3 1-5 2-13 5-15 6-3 1-11 7-18 9-18 11q-3 0 1-8l6-9a289 289 0 0 1 46-75 304 304 0 0 1 44-43 362 362 0 0 1 55-37 205 205 0 0 1 59-24l5-1 7-3 12-2c21-5 62-7 81-4l14 3 10 2 8 1 6 2 5 2 7 2 16 5q15 5 28 13l9 5 7 4a268 268 0 0 1 73 77l3 5a165 165 0 0 1 19 40l2 5 2 5 2 5 1 4 5 19a310 310 0 0 1-14 178 182 182 0 0 1-23 50l-6 9-19 24a234 234 0 0 1-89 72l-4 2-3 1-7 4-9 4-32 9-8 2-7 2-14 2-23 2a206 206 0 0 1-71-6l-7-2-8-2-10-2-11-3-9-3a251 251 0 0 1-43-17l-4-2q-2-1-2 5l2 7 2 6 2 8 4 13a83 83 0 0 0 11 24l4 7a187 187 0 0 0 32 43l15 15 20 16 26 16 7 3 2 1 6 3 43 16 11 4 7 2 8 2 17 3q47 7 101 3l23-2 1-2q3 0 2-14c0-20 0-20 13-10l24 18 6-2 16-5 6-2 4-2c10-2 30-10 37-14l16-8a216 216 0 0 0 42-24l10-6 4-3 2-2 6-4 13-11c25-18 69-65 78-83q6-8 0-12-4-6 2-6c5 0 14-4 17-7a314 314 0 0 0 41-72l4-9 7-19 10-31 1-5 2-8 2-6 2-9 8-43 2-18 1-14 2-22c1-15 1-16-4-14l-7 1-6 1q-4 3-33 3c-22 0-26 0-26-3 1-2 9-5 13-5l6-2 4-2 5-1 39-19 6-5 5-4v-36a440 440 0 0 0-8-101 377 377 0 0 0-22-88l-11-34-2-5-2-6-1-2-2-3-6-15-9-17-5-8q-2-5-4-5c-1 0-5 5-5 7l-6 14-2 5a109 109 0 0 1-23 36q-5 7-17 16-26 22-11 1a136 136 0 0 0 17-29l4-7 4-10c5-12 11-54 10-74q-1-16-15-32l-9-13a426 426 0 0 0-82-77l-14-9a344 344 0 0 0-47-31l-14-8-38-20-33-13-12-5-6-2-5-2c-4-2-15-4-15-2l8 20 3 7 17 40c2 4 3 18 0 25l-3 12a202 202 0 0 1-10 39l-2 8-2 5-1 2-2 6-7 21c-4 14-5 16-7 17q-5 2-1-16l2-13 2-11 1-46c0-44 0-40-6-51l-12-22-8-11-22-30-11-13c-6-8-7-8-13-10l-14-3-20-2a724 724 0 0 0-115-6m-662 79-14 1-9 1-9 3-10 2-8 2-5 1-4 2-7 2-6 2-11 3a133 133 0 0 0-34 15l-28 15-7 5-8 5-8 5-3 3c0 2-1 2 20 1 28-1 61 2 66 6q1 2-8 3l-9 1-14 3-31 5-15 3-12 3-7 1-6 2-7 2-5 1-6 3-6 2-8 3-11 8a392 392 0 0 0-68 103l-10 28-8 24-2 6q3 3 6 1c0-2 19-11 28-15l6-3 4-1 6-2 5-2 3-1 5-3 6-2 3-1 7-2 6-2 7-1c14-4 54-9 59-7l3 1-3 1-14 4-5 3-3 1-6 2-30 12-6 5-7 4-2 1-12 7-13 6-9 6-32 22-12 10c-11 8-11 8-13 22l-2 12a411 411 0 0 0 3 127l1 9 8 45 2 9 2 8 1 5 6 18 2 7 5 13q8 29 12 11c2-6 6-16 10-21l7-13 17-29 10-14a345 345 0 0 1 123-109 231 231 0 0 1 64-27l7-3 6-2 5-1c7 0 17-6 17-11l2-5 2-5 2-4 3-8a345 345 0 0 1 25-56l18-35a340 340 0 0 1 29-48q6-13 18-18c9-5 9-5 17-21 6-11 26-38 45-59a973 973 0 0 1 84-81l-3-2-6-2a182 182 0 0 0-42-14l-11-3-8-2-4-1-9-3-40-7-16-1c-16-2-69-2-81 0m1096 478 1 11a498 498 0 0 1-11 151l-5 18-8 26-31 62-7 10-23 29a341 341 0 0 1-109 88l-11 7-3 1-5 2-4 2-4 1-17 7-47 14-8 2-9 2q-14 3-53 5-24 0-24 2c-1 1-2 1 10 4l14 2 11 2 40 1a230 230 0 0 0 108-18l16-7 5-2 5-3 9-4 10-6a339 339 0 0 0 115-115 532 532 0 0 0 37-85l1-6 2-7 2-8 2-7 2-13 2-13a491 491 0 0 0-11-156l-1-3zm-452 40-32 5-11 2-8 3-4 1-5 2-7 2-5 3-3 1-6 2-7 3a87 87 0 0 0-24 11l-7 4-9 7c-12 6-36 28-46 40l-8 9-15 22-4 7c-8 12-21 43-19 45q0 3 17-18a444 444 0 0 1 64-59l13-9a286 286 0 0 1 50-33q3 0 3-2l2-1 4-2 10-5 65-29 4-1 4-1 5-3 5-1 4-2 4-3zM635 878a238 238 0 0 0-55 13l-3 1-6 2-9 5c-8 3-20 10-22 12l-20 14-12 10-28 25a324 324 0 0 1-80 54c-5 2-17 2-25-1l-17-7-2-1-4-2-22-21q-9-15-10-13h-2a103 103 0 0 0 17 49q2 6 6 10c3 4 20 18 25 21q3 4 1 8l-2 3-2 5-5 11-6 14a509 509 0 0 0-33 79l-6 20-6 17-2 6-7 17-2 6-2 6-1 4c2 6 3 4 11-11l14-26a397 397 0 0 1 29-50 606 606 0 0 1 47-67l8-11 22-25c5-7 18-20 20-21h7c17 4 53 4 69 0 13-3 13-4 18-6 11-6 16-9 26-19 11-11 15-18 19-31l4-10 1-5 1-6 3-8 2-10 2-10q1-12 13-22l15-10 39-19z"/></svg>';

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
