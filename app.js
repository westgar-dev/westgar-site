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

  var RAM_SVG = '<svg class="mark-ram" viewBox="40 14 224 134" fill="currentColor" aria-hidden="true"><path d="M96 52 C 102 46, 108 42, 116 40 Q 124 33, 134 38 Q 144 31, 156 37 Q 167 31, 178 37 Q 190 32, 200 39 Q 212 36, 216 46 L 222 46 L 219 53 C 226 60, 228 70, 228 82 L 238 104 L 252 134 L 256 140 L 244 140 L 232 112 L 220 96 L 212 100 L 210 120 L 207 140 L 198 140 L 200 118 L 198 104 C 180 108, 158 110, 140 108 L 134 110 L 120 121 L 128 132 L 122 136 L 108 124 L 112 108 L 106 108 L 92 124 L 80 138 L 72 138 L 76 130 L 86 116 L 96 102 C 92 104, 88 108, 84 112 L 76 120 C 72 124, 66 126, 62 124 C 58 122, 56 118, 56 112 L 56 96 C 56 84, 62 72, 74 64 C 82 58, 90 54, 96 52 Z"/><path d="M84.7 46.4 L85.7 46.7 L86.8 47.0 L87.8 47.3 L88.7 47.6 L89.7 48.0 L90.6 48.4 L91.6 48.9 L92.5 49.3 L93.4 49.9 L94.2 50.4 L95.1 51.0 L95.9 51.5 L96.7 52.2 L97.4 52.8 L98.1 53.5 L98.9 54.2 L99.5 54.9 L100.2 55.6 L100.8 56.3 L101.4 57.1 L101.9 57.9 L102.5 58.7 L103.0 59.5 L103.4 60.3 L103.9 61.2 L104.3 62.0 L104.6 62.9 L105.0 63.8 L105.3 64.6 L105.5 65.5 L105.8 66.4 L106.0 67.3 L106.1 68.2 L106.3 69.1 L106.4 70.0 L106.4 70.9 L106.5 71.8 L106.5 72.6 L106.4 73.5 L106.4 74.4 L106.3 75.3 L106.2 76.1 L106.0 77.0 L105.8 77.8 L105.6 78.6 L105.4 79.5 L105.1 80.3 L104.8 81.0 L104.5 81.8 L104.2 82.6 L103.8 83.3 L103.4 84.0 L103.0 84.7 L102.5 85.4 L102.1 86.1 L101.6 86.7 L101.1 87.3 L100.6 87.9 L100.0 88.5 L99.5 89.1 L98.9 89.6 L98.3 90.1 L97.7 90.6 L97.1 91.0 L96.5 91.4 L95.8 91.8 L95.2 92.2 L94.5 92.6 L93.8 92.9 L93.2 93.2 L92.5 93.5 L91.8 93.7 L91.1 93.9 L90.4 94.1 L89.7 94.3 L89.0 94.4 L88.3 94.5 L87.6 94.6 L86.9 94.7 L86.2 94.7 L85.5 94.7 L84.9 94.7 L84.2 94.7 L83.5 94.6 L82.8 94.5 L82.2 94.4 L81.5 94.3 L80.9 94.1 L80.3 93.9 L79.7 93.7 L79.1 93.5 L78.5 93.3 L77.9 93.0 L77.3 92.7 L76.8 92.4 L76.3 92.1 L75.7 91.8 L75.2 91.4 L74.8 91.0 L74.3 90.7 L73.8 90.3 L73.4 89.9 L73.0 89.4 L72.6 89.0 L72.2 88.6 L71.9 88.1 L71.5 87.6 L71.2 87.2 L70.9 86.7 L70.7 86.2 L70.4 85.7 L70.2 85.2 L70.0 84.7 L69.8 84.2 L69.6 83.7 L69.5 83.2 L69.3 82.7 L69.2 82.2 L69.1 81.7 L69.1 81.2 L69.0 80.7 L69.0 80.2 L69.0 79.7 L69.0 79.2 L69.0 78.7 L69.0 78.2 L69.1 77.7 L69.2 77.2 L69.3 76.8 L69.4 76.3 L69.5 75.9 L69.6 75.4 L69.8 75.0 L70.0 74.6 L70.2 74.2 L70.4 73.8 L70.6 73.4 L70.8 73.1 L71.0 72.7 L71.3 72.4 L71.5 72.0 L71.8 71.7 L72.1 71.4 L72.4 71.1 L72.7 70.9 L73.0 70.6 L73.3 70.4 L73.6 70.1 L73.9 69.9 L74.2 69.7" fill="none" stroke="var(--ram-gap, #F4F2EC)" stroke-width="3"/><path d="M79.7 67.3 L80.0 67.3 L80.3 67.2 L80.6 67.2 L80.9 67.2 L81.3 67.3 L81.6 67.3 L81.9 67.3 L82.2 67.4 L82.5 67.4 L82.8 67.5 L83.1 67.5 L83.4 67.6 L83.7 67.7 L83.9 67.8 L84.2 68.0 L84.5 68.1 L84.7 68.2 L85.0 68.4 L85.3 68.5 L85.5 68.7 L85.7 68.8 L86.0 69.0 L86.2 69.2 L86.4 69.4 L86.6 69.6 L86.8 69.8 L87.0 70.0 L87.2 70.2 L87.3 70.4 L87.5 70.6 L87.7 70.9 L87.8 71.1 L87.9 71.3 L88.1 71.6 L88.2 71.8 L88.3 72.1 L88.4 72.3 L88.5 72.5 L88.6 72.8 L88.6 73.1 L88.7 73.3 L88.7 73.6 L88.8 73.8 L88.8 74.1 L88.8 74.3 L88.8 74.6 L88.8 74.8 L88.8 75.1 L88.8 75.3 L88.8 75.6 L88.8 75.8 L88.7 76.0 L88.7 76.3 L88.6 76.5 L88.6 76.7 L88.5 77.0 L88.4 77.2 L88.3 77.4 L88.2 77.6 L88.1 77.8 L88.0 78.0 L87.9 78.2 L87.8 78.4 L87.6 78.6 L87.5 78.8 L87.4 78.9 L87.2 79.1 L87.1 79.3 L86.9 79.4 L86.8 79.6 L86.6 79.7 L86.4 79.8 L86.3 79.9 L86.1 80.1 L85.9 80.2 L85.7 80.3 L85.5 80.4 L85.4 80.5 L85.2 80.5 L85.0 80.6 L84.8 80.7 L84.6 80.7 L84.4 80.8 L84.2 80.8 L84.1 80.9 L83.9 80.9 L83.7 80.9 L83.5 80.9 L83.3 80.9 L83.1 80.9 L82.9 80.9 L82.8 80.9 L82.6 80.9 L82.4 80.9 L82.2 80.8 L82.1 80.8 L81.9 80.8 L81.7 80.7 L81.6 80.6 L81.4 80.6 L81.2 80.5 L81.1 80.4 L80.9 80.4 L80.8 80.3 L80.7 80.2 L80.5 80.1 L80.4 80.0 L80.3 79.9 L80.2 79.8 L80.1 79.7 L79.9 79.6 L79.8 79.5 L79.7 79.4 L79.7 79.3 L79.6 79.1 L79.5 79.0 L79.4 78.9 L79.3 78.8 L79.3 78.6 L79.2 78.5 L79.2 78.4 L79.1 78.3 L79.1 78.1 L79.0 78.0 L79.0 77.9 L79.0 77.7 L79.0 77.6 L78.9 77.5 L78.9 77.4 L78.9 77.2 L78.9 77.1 L78.9 77.0 L78.9 76.9 L79.0 76.7 L79.0 76.6 L79.0 76.5 L79.0 76.4 L79.1 76.3 L79.1 76.2 L79.1 76.1 L79.2 76.0 L79.2 75.9 L79.3 75.8 L79.3 75.7 L79.4 75.6 L79.4 75.5 L79.5 75.4 L79.6 75.4 L79.6 75.3 L79.7 75.2 L79.8 75.2 L79.8 75.1 L79.9 75.0 L80.0 75.0 L80.1 74.9 L80.1 74.9 L80.2 74.8 L80.3 74.8 L80.4 74.8 L80.4 74.7" fill="none" stroke="var(--ram-gap, #F4F2EC)" stroke-width="3"/><path d="M74.0 46.1 L75.1 45.9 L76.2 45.8 L77.3 45.8 L78.3 45.7 L79.4 45.8 L80.5 45.8 L81.6 45.9 L82.6 46.1 L83.7 46.2 L84.7 46.4 L85.7 46.7 L86.8 47.0 L87.8 47.3 L88.7 47.6 L89.7 48.0 L90.6 48.4 L91.6 48.9 L92.5 49.3 L93.4 49.9 L94.2 50.4 L95.1 51.0 L95.9 51.5 L96.7 52.2 L97.4 52.8 L98.1 53.5 L98.9 54.2 L99.5 54.9 L100.2 55.6 L100.8 56.3 L101.4 57.1 L101.9 57.9 L102.5 58.7 L103.0 59.5 L103.4 60.3 L103.9 61.2 L104.3 62.0 L104.6 62.9 L105.0 63.8 L105.3 64.6 L105.5 65.5 L105.8 66.4 L106.0 67.3 L106.1 68.2 L106.3 69.1 L106.4 70.0 L106.4 70.9 L106.5 71.8 L106.5 72.6 L106.4 73.5 L106.4 74.4 L106.3 75.3 L106.2 76.1 L106.0 77.0 L105.8 77.8 L105.6 78.6 L105.4 79.5 L105.1 80.3 L104.8 81.0 L104.5 81.8 L104.2 82.6 L103.8 83.3 L103.4 84.0 L103.0 84.7 L102.5 85.4 L102.1 86.1 L101.6 86.7 L101.1 87.3 L100.6 87.9 L100.0 88.5 L99.5 89.1 L98.9 89.6 L98.3 90.1 L97.7 90.6 L97.1 91.0 L96.5 91.4 L95.8 91.8 L95.2 92.2 L94.5 92.6 L93.8 92.9 L93.2 93.2 L92.5 93.5 L91.8 93.7 L91.1 93.9 L90.4 94.1 L89.7 94.3 L89.0 94.4 L88.3 94.5 L87.6 94.6 L86.9 94.7 L86.2 94.7 L85.5 94.7 L84.9 94.7 L84.2 94.7 L83.5 94.6 L82.8 94.5 L82.2 94.4 L81.5 94.3 L80.9 94.1 L80.3 93.9 L79.7 93.7 L79.1 93.5 L78.5 93.3 L77.9 93.0 L77.3 92.7 L76.8 92.4 L76.3 92.1 L75.7 91.8 L75.2 91.4 L74.8 91.0 L74.3 90.7 L73.8 90.3 L73.4 89.9 L73.0 89.4 L72.6 89.0 L72.2 88.6 L71.9 88.1 L71.5 87.6 L71.2 87.2 L70.9 86.7 L70.7 86.2 L70.4 85.7 L70.2 85.2 L70.0 84.7 L69.8 84.2 L69.6 83.7 L69.5 83.2 L69.3 82.7 L69.2 82.2 L69.1 81.7 L69.1 81.2 L69.0 80.7 L69.0 80.2 L69.0 79.7 L69.0 79.2 L69.0 78.7 L69.0 78.2 L69.1 77.7 L69.2 77.2 L69.3 76.8 L69.4 76.3 L69.5 75.9 L69.6 75.4 L69.8 75.0 L70.0 74.6 L70.2 74.2 L70.4 73.8 L70.6 73.4 L70.8 73.1 L71.0 72.7 L71.3 72.4 L71.5 72.0 L71.8 71.7 L72.1 71.4 L72.4 71.1 L72.7 70.9 L73.0 70.6 L73.3 70.4 L73.6 70.1 L73.9 69.9 L74.2 69.7 L80.4 74.7 L80.4 74.8 L80.3 74.8 L80.2 74.8 L80.1 74.9 L80.1 74.9 L80.0 75.0 L79.9 75.0 L79.8 75.1 L79.8 75.2 L79.7 75.2 L79.6 75.3 L79.6 75.4 L79.5 75.4 L79.4 75.5 L79.4 75.6 L79.3 75.7 L79.3 75.8 L79.2 75.9 L79.2 76.0 L79.1 76.1 L79.1 76.2 L79.1 76.3 L79.0 76.4 L79.0 76.5 L79.0 76.6 L79.0 76.7 L78.9 76.9 L78.9 77.0 L78.9 77.1 L78.9 77.2 L78.9 77.4 L78.9 77.5 L79.0 77.6 L79.0 77.7 L79.0 77.9 L79.0 78.0 L79.1 78.1 L79.1 78.3 L79.2 78.4 L79.2 78.5 L79.3 78.6 L79.3 78.8 L79.4 78.9 L79.5 79.0 L79.6 79.1 L79.7 79.3 L79.7 79.4 L79.8 79.5 L79.9 79.6 L80.1 79.7 L80.2 79.8 L80.3 79.9 L80.4 80.0 L80.5 80.1 L80.7 80.2 L80.8 80.3 L80.9 80.4 L81.1 80.4 L81.2 80.5 L81.4 80.6 L81.6 80.6 L81.7 80.7 L81.9 80.8 L82.1 80.8 L82.2 80.8 L82.4 80.9 L82.6 80.9 L82.8 80.9 L82.9 80.9 L83.1 80.9 L83.3 80.9 L83.5 80.9 L83.7 80.9 L83.9 80.9 L84.1 80.9 L84.2 80.8 L84.4 80.8 L84.6 80.7 L84.8 80.7 L85.0 80.6 L85.2 80.5 L85.4 80.5 L85.5 80.4 L85.7 80.3 L85.9 80.2 L86.1 80.1 L86.3 79.9 L86.4 79.8 L86.6 79.7 L86.8 79.6 L86.9 79.4 L87.1 79.3 L87.2 79.1 L87.4 78.9 L87.5 78.8 L87.6 78.6 L87.8 78.4 L87.9 78.2 L88.0 78.0 L88.1 77.8 L88.2 77.6 L88.3 77.4 L88.4 77.2 L88.5 77.0 L88.6 76.7 L88.6 76.5 L88.7 76.3 L88.7 76.0 L88.8 75.8 L88.8 75.6 L88.8 75.3 L88.8 75.1 L88.8 74.8 L88.8 74.6 L88.8 74.3 L88.8 74.1 L88.8 73.8 L88.7 73.6 L88.7 73.3 L88.6 73.1 L88.6 72.8 L88.5 72.5 L88.4 72.3 L88.3 72.1 L88.2 71.8 L88.1 71.6 L87.9 71.3 L87.8 71.1 L87.7 70.9 L87.5 70.6 L87.3 70.4 L87.2 70.2 L87.0 70.0 L86.8 69.8 L86.6 69.6 L86.4 69.4 L86.2 69.2 L86.0 69.0 L85.7 68.8 L85.5 68.7 L85.3 68.5 L85.0 68.4 L84.7 68.2 L84.5 68.1 L84.2 68.0 L83.9 67.8 L83.7 67.7 L83.4 67.6 L83.1 67.5 L82.8 67.5 L82.5 67.4 L82.2 67.4 L81.9 67.3 L81.6 67.3 L81.3 67.3 L80.9 67.2 L80.6 67.2 L80.3 67.2 L80.0 67.3 L79.7 67.3Z"/><circle cx="77.3" cy="72.2" r="3.5"/><circle cx="64" cy="102" r="1.8" fill="var(--ram-gap, #F4F2EC)"/></svg>';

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
