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

  var RAM_SVG = '<svg class="mark-ram" viewBox="0 0 200 200" fill="currentColor" aria-hidden="true"><path d="M94.7 71.9 L93.4 70.6 L92.0 69.4 L90.5 68.3 L89.0 67.3 L87.5 66.3 L85.9 65.5 L84.3 64.7 L82.7 64.0 L81.0 63.4 L79.3 62.8 L77.6 62.4 L75.9 62.0 L74.2 61.7 L72.5 61.6 L70.7 61.4 L69.0 61.4 L67.3 61.5 L65.6 61.7 L64.0 61.9 L62.3 62.2 L60.7 62.6 L59.1 63.1 L57.5 63.6 L56.0 64.2 L54.5 64.9 L53.1 65.7 L51.7 66.5 L50.3 67.4 L49.0 68.4 L47.8 69.4 L46.6 70.4 L45.5 71.6 L44.4 72.7 L43.4 73.9 L42.5 75.2 L41.7 76.5 L40.9 77.8 L40.2 79.1 L39.5 80.5 L38.9 81.9 L38.4 83.3 L38.0 84.8 L37.7 86.2 L37.4 87.7 L37.2 89.1 L37.1 90.6 L37.0 92.0 L37.0 93.5 L37.1 94.9 L37.3 96.3 L37.5 97.7 L37.8 99.1 L38.1 100.4 L38.6 101.8 L39.0 103.1 L39.6 104.3 L40.2 105.6 L40.8 106.7 L41.6 107.9 L42.3 109.0 L43.1 110.0 L44.0 111.0 L44.9 112.0 L45.9 112.9 L46.8 113.8 L47.9 114.5 L48.9 115.3 L50.0 116.0 L51.1 116.6 L52.2 117.1 L53.3 117.6 L54.5 118.1 L55.7 118.5 L56.9 118.8 L58.0 119.0 L59.2 119.2 L60.4 119.4 L61.6 119.4 L62.8 119.5 L64.0 119.4 L65.1 119.3 L66.3 119.1 L67.4 118.9 L68.5 118.7 L69.6 118.3 L70.6 118.0 L71.6 117.5 L72.6 117.1 L73.6 116.6 L74.5 116.0 L75.4 115.4 L76.3 114.8 L77.1 114.1 L77.9 113.4 L78.6 112.6 L79.3 111.9 L79.9 111.1 L80.5 110.2 L81.1 109.4 L81.6 108.5 L82.1 107.6 L82.5 106.7 L82.8 105.8 L83.1 104.9 L83.4 104.0 L83.6 103.1 L83.7 102.1 L83.9 101.2 L83.9 100.3 L83.9 99.4 L83.9 98.5 L83.8 97.6 L83.7 96.7 L83.5 95.8 L83.3 95.0 L83.1 94.1 L82.8 93.3 L82.5 92.5 L82.1 91.8 L81.7 91.0 L81.3 90.3 L80.9 89.7 L80.4 89.0 L79.9 88.4 L79.3 87.8 L78.8 87.3 L78.2 86.8 L77.6 86.3 L76.9 85.9 L76.3 85.5 L75.7 85.1 L75.0 84.8 L74.3 84.5 L73.7 84.2 L73.0 84.0 L72.3 83.8 L71.6 83.7 L71.0 83.6 L70.3 83.5 L69.6 83.5 L69.0 83.5 L68.3 83.6 L67.7 83.6 L67.1 83.7 L66.5 83.9 L65.9 84.1 L65.3 84.2 L64.7 84.5 L64.2 84.7 L63.7 85.0 L63.2 85.3 L62.7 85.6 L62.3 85.9 L61.9 86.3 L61.5 86.7 L61.1 87.1 L60.8 87.5 L60.4 87.9 L60.2 88.3 L59.9 88.7 L61.8 91.0 L62.0 90.7 L62.2 90.5 L62.4 90.2 L62.7 90.0 L62.9 89.7 L63.2 89.5 L63.5 89.2 L63.8 89.0 L64.1 88.8 L64.5 88.7 L64.8 88.5 L65.2 88.3 L65.5 88.2 L65.9 88.1 L66.3 88.0 L66.7 87.9 L67.1 87.9 L67.5 87.8 L68.0 87.8 L68.4 87.8 L68.8 87.9 L69.2 87.9 L69.7 88.0 L70.1 88.1 L70.5 88.2 L71.0 88.4 L71.4 88.6 L71.8 88.7 L72.2 89.0 L72.6 89.2 L73.0 89.5 L73.4 89.8 L73.8 90.1 L74.2 90.4 L74.5 90.8 L74.9 91.1 L75.2 91.5 L75.5 92.0 L75.8 92.4 L76.0 92.8 L76.3 93.3 L76.5 93.8 L76.7 94.3 L76.8 94.8 L77.0 95.3 L77.1 95.9 L77.2 96.4 L77.3 97.0 L77.3 97.5 L77.3 98.1 L77.3 98.7 L77.2 99.3 L77.2 99.9 L77.0 100.4 L76.9 101.0 L76.7 101.6 L76.5 102.2 L76.3 102.7 L76.0 103.3 L75.7 103.8 L75.4 104.4 L75.1 104.9 L74.7 105.4 L74.3 105.9 L73.9 106.4 L73.4 106.8 L72.9 107.2 L72.4 107.7 L71.9 108.1 L71.3 108.4 L70.7 108.8 L70.1 109.1 L69.5 109.3 L68.9 109.6 L68.2 109.8 L67.5 110.0 L66.9 110.2 L66.2 110.3 L65.5 110.4 L64.7 110.4 L64.0 110.5 L63.3 110.4 L62.6 110.4 L61.8 110.3 L61.1 110.2 L60.4 110.0 L59.7 109.8 L58.9 109.6 L58.2 109.3 L57.5 109.0 L56.8 108.6 L56.2 108.2 L55.5 107.8 L54.9 107.4 L54.3 106.9 L53.7 106.3 L53.1 105.8 L52.5 105.2 L52.0 104.6 L51.5 103.9 L51.1 103.3 L50.6 102.6 L50.2 101.8 L49.9 101.1 L49.6 100.3 L49.3 99.5 L49.0 98.7 L48.8 97.9 L48.6 97.0 L48.5 96.2 L48.4 95.3 L48.4 94.5 L48.4 93.6 L48.4 92.7 L48.5 91.8 L48.6 90.9 L48.8 90.1 L49.0 89.2 L49.3 88.3 L49.6 87.5 L49.9 86.6 L50.3 85.8 L50.8 85.0 L51.3 84.2 L51.8 83.4 L52.3 82.6 L53.0 81.9 L53.6 81.2 L54.3 80.5 L55.0 79.9 L55.7 79.3 L56.5 78.7 L57.3 78.2 L58.2 77.7 L59.1 77.2 L60.0 76.8 L60.9 76.5 L61.8 76.1 L62.8 75.9 L63.8 75.6 L64.8 75.4 L65.8 75.3 L66.8 75.2 L67.8 75.2 L68.9 75.2 L69.9 75.3 L70.9 75.4 L72.0 75.6 L73.0 75.8 L74.0 76.0 L75.0 76.4 L76.0 76.8 L77.0 77.2 L78.0 77.7 L78.9 78.2 L79.8 78.8 L80.7 79.4 L81.6 80.1 L82.4 80.8 L83.2 81.5Z"/><path d="M105.3 71.9 L106.6 70.6 L108.0 69.4 L109.5 68.3 L111.0 67.3 L112.5 66.3 L114.1 65.5 L115.7 64.7 L117.3 64.0 L119.0 63.4 L120.7 62.8 L122.4 62.4 L124.1 62.0 L125.8 61.7 L127.5 61.6 L129.3 61.4 L131.0 61.4 L132.7 61.5 L134.4 61.7 L136.0 61.9 L137.7 62.2 L139.3 62.6 L140.9 63.1 L142.5 63.6 L144.0 64.2 L145.5 64.9 L146.9 65.7 L148.3 66.5 L149.7 67.4 L151.0 68.4 L152.2 69.4 L153.4 70.4 L154.5 71.6 L155.6 72.7 L156.6 73.9 L157.5 75.2 L158.3 76.5 L159.1 77.8 L159.8 79.1 L160.5 80.5 L161.1 81.9 L161.6 83.3 L162.0 84.8 L162.3 86.2 L162.6 87.7 L162.8 89.1 L162.9 90.6 L163.0 92.0 L163.0 93.5 L162.9 94.9 L162.7 96.3 L162.5 97.7 L162.2 99.1 L161.9 100.4 L161.4 101.8 L161.0 103.1 L160.4 104.3 L159.8 105.6 L159.2 106.7 L158.4 107.9 L157.7 109.0 L156.9 110.0 L156.0 111.0 L155.1 112.0 L154.1 112.9 L153.2 113.8 L152.1 114.5 L151.1 115.3 L150.0 116.0 L148.9 116.6 L147.8 117.1 L146.7 117.6 L145.5 118.1 L144.3 118.5 L143.1 118.8 L142.0 119.0 L140.8 119.2 L139.6 119.4 L138.4 119.4 L137.2 119.5 L136.0 119.4 L134.9 119.3 L133.7 119.1 L132.6 118.9 L131.5 118.7 L130.4 118.3 L129.4 118.0 L128.4 117.5 L127.4 117.1 L126.4 116.6 L125.5 116.0 L124.6 115.4 L123.7 114.8 L122.9 114.1 L122.1 113.4 L121.4 112.6 L120.7 111.9 L120.1 111.1 L119.5 110.2 L118.9 109.4 L118.4 108.5 L117.9 107.6 L117.5 106.7 L117.2 105.8 L116.9 104.9 L116.6 104.0 L116.4 103.1 L116.3 102.1 L116.1 101.2 L116.1 100.3 L116.1 99.4 L116.1 98.5 L116.2 97.6 L116.3 96.7 L116.5 95.8 L116.7 95.0 L116.9 94.1 L117.2 93.3 L117.5 92.5 L117.9 91.8 L118.3 91.0 L118.7 90.3 L119.1 89.7 L119.6 89.0 L120.1 88.4 L120.7 87.8 L121.2 87.3 L121.8 86.8 L122.4 86.3 L123.1 85.9 L123.7 85.5 L124.3 85.1 L125.0 84.8 L125.7 84.5 L126.3 84.2 L127.0 84.0 L127.7 83.8 L128.4 83.7 L129.0 83.6 L129.7 83.5 L130.4 83.5 L131.0 83.5 L131.7 83.6 L132.3 83.6 L132.9 83.7 L133.5 83.9 L134.1 84.1 L134.7 84.2 L135.3 84.5 L135.8 84.7 L136.3 85.0 L136.8 85.3 L137.3 85.6 L137.7 85.9 L138.1 86.3 L138.5 86.7 L138.9 87.1 L139.2 87.5 L139.6 87.9 L139.8 88.3 L140.1 88.7 L138.2 91.0 L138.0 90.7 L137.8 90.5 L137.6 90.2 L137.3 90.0 L137.1 89.7 L136.8 89.5 L136.5 89.2 L136.2 89.0 L135.9 88.8 L135.5 88.7 L135.2 88.5 L134.8 88.3 L134.5 88.2 L134.1 88.1 L133.7 88.0 L133.3 87.9 L132.9 87.9 L132.5 87.8 L132.0 87.8 L131.6 87.8 L131.2 87.9 L130.8 87.9 L130.3 88.0 L129.9 88.1 L129.5 88.2 L129.0 88.4 L128.6 88.6 L128.2 88.7 L127.8 89.0 L127.4 89.2 L127.0 89.5 L126.6 89.8 L126.2 90.1 L125.8 90.4 L125.5 90.8 L125.1 91.1 L124.8 91.5 L124.5 92.0 L124.2 92.4 L124.0 92.8 L123.7 93.3 L123.5 93.8 L123.3 94.3 L123.2 94.8 L123.0 95.3 L122.9 95.9 L122.8 96.4 L122.7 97.0 L122.7 97.5 L122.7 98.1 L122.7 98.7 L122.8 99.3 L122.8 99.9 L123.0 100.4 L123.1 101.0 L123.3 101.6 L123.5 102.2 L123.7 102.7 L124.0 103.3 L124.3 103.8 L124.6 104.4 L124.9 104.9 L125.3 105.4 L125.7 105.9 L126.1 106.4 L126.6 106.8 L127.1 107.2 L127.6 107.7 L128.1 108.1 L128.7 108.4 L129.3 108.8 L129.9 109.1 L130.5 109.3 L131.1 109.6 L131.8 109.8 L132.5 110.0 L133.1 110.2 L133.8 110.3 L134.5 110.4 L135.3 110.4 L136.0 110.5 L136.7 110.4 L137.4 110.4 L138.2 110.3 L138.9 110.2 L139.6 110.0 L140.3 109.8 L141.1 109.6 L141.8 109.3 L142.5 109.0 L143.2 108.6 L143.8 108.2 L144.5 107.8 L145.1 107.4 L145.7 106.9 L146.3 106.3 L146.9 105.8 L147.5 105.2 L148.0 104.6 L148.5 103.9 L148.9 103.3 L149.4 102.6 L149.8 101.8 L150.1 101.1 L150.4 100.3 L150.7 99.5 L151.0 98.7 L151.2 97.9 L151.4 97.0 L151.5 96.2 L151.6 95.3 L151.6 94.5 L151.6 93.6 L151.6 92.7 L151.5 91.8 L151.4 90.9 L151.2 90.1 L151.0 89.2 L150.7 88.3 L150.4 87.5 L150.1 86.6 L149.7 85.8 L149.2 85.0 L148.7 84.2 L148.2 83.4 L147.7 82.6 L147.0 81.9 L146.4 81.2 L145.7 80.5 L145.0 79.9 L144.3 79.3 L143.5 78.7 L142.7 78.2 L141.8 77.7 L140.9 77.2 L140.0 76.8 L139.1 76.5 L138.2 76.1 L137.2 75.9 L136.2 75.6 L135.2 75.4 L134.2 75.3 L133.2 75.2 L132.2 75.2 L131.1 75.2 L130.1 75.3 L129.1 75.4 L128.0 75.6 L127.0 75.8 L126.0 76.0 L125.0 76.4 L124.0 76.8 L123.0 77.2 L122.0 77.7 L121.1 78.2 L120.2 78.8 L119.3 79.4 L118.4 80.1 L117.6 80.8 L116.8 81.5Z"/><path d="M82 76 Q100 64 118 76 L117 100 Q113 124 107 150 Q100 160 93 150 Q87 124 83 100 Z" stroke="var(--ram-gap, #F4F2EC)" stroke-width="5" paint-order="stroke"/></svg>';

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
