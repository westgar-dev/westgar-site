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

  var RAM_SVG = '<svg class="mark-ram" viewBox="0 0 200 200" fill="currentColor" aria-hidden="true"><path d="M108 64 C 124 62, 140 72, 150 92 C 156 106, 162 118, 162 128 C 162 136, 156 140, 148 140 C 140 140, 134 142, 128 146 C 118 152, 112 160, 110 172 L 74 172 C 76 150, 78 120, 82 96 C 86 74, 96 64, 108 64 Z"/><circle cx="134" cy="94" r="3.6" fill="var(--ram-gap, #F4F2EC)"/><path d="M65.6 62.5 L64.4 63.4 L63.2 64.2 L62.0 65.1 L60.8 66.1 L59.7 67.0 L58.6 68.1 L57.6 69.1 L56.6 70.2 L55.6 71.2 L54.7 72.4 L53.8 73.5 L53.0 74.7 L52.2 75.9 L51.4 77.1 L50.7 78.3 L50.0 79.6 L49.4 80.8 L48.8 82.1 L48.3 83.4 L47.8 84.7 L47.3 86.0 L46.9 87.4 L46.6 88.7 L46.3 90.0 L46.0 91.4 L45.8 92.7 L45.6 94.1 L45.5 95.4 L45.4 96.8 L45.3 98.1 L45.3 99.5 L45.4 100.8 L45.5 102.1 L45.6 103.4 L45.8 104.7 L46.0 106.0 L46.2 107.3 L46.5 108.6 L46.9 109.8 L47.2 111.1 L47.7 112.3 L48.1 113.5 L48.6 114.6 L49.1 115.8 L49.7 116.9 L50.3 118.0 L50.9 119.1 L51.6 120.2 L52.3 121.2 L53.0 122.2 L53.7 123.2 L54.5 124.1 L55.3 125.0 L56.2 125.9 L57.0 126.8 L57.9 127.6 L58.8 128.4 L59.7 129.1 L60.7 129.8 L61.6 130.5 L62.6 131.1 L63.6 131.8 L64.6 132.3 L65.6 132.9 L66.7 133.4 L67.7 133.8 L68.8 134.3 L69.9 134.7 L70.9 135.0 L72.0 135.3 L73.1 135.6 L74.2 135.8 L75.3 136.0 L76.4 136.2 L77.5 136.3 L78.5 136.4 L79.6 136.5 L80.7 136.5 L81.8 136.5 L82.9 136.4 L83.9 136.4 L85.0 136.2 L86.0 136.1 L87.1 135.9 L88.1 135.7 L89.1 135.4 L90.1 135.1 L91.1 134.8 L92.0 134.5 L93.0 134.1 L93.9 133.7 L94.8 133.3 L95.7 132.8 L96.6 132.3 L97.4 131.8 L98.2 131.3 L99.0 130.7 L99.8 130.1 L100.6 129.5 L101.3 128.9 L102.0 128.2 L102.7 127.6 L103.3 126.9 L103.9 126.2 L104.5 125.5 L105.1 124.7 L105.6 124.0 L106.2 123.2 L106.6 122.4 L107.1 121.6 L107.5 120.8 L107.9 120.0 L108.3 119.2 L108.6 118.4 L108.9 117.6 L109.2 116.7 L109.5 115.9 L109.7 115.1 L109.9 114.2 L110.0 113.4 L110.2 112.6 L110.3 111.7 L110.3 110.9 L110.4 110.1 L110.4 109.2 L110.4 108.4 L110.3 107.6 L110.3 106.8 L110.2 106.0 L110.1 105.2 L109.9 104.4 L109.8 103.6 L109.6 102.9 L109.3 102.1 L109.1 101.4 L108.8 100.7 L108.6 100.0 L108.2 99.3 L107.9 98.6 L107.6 97.9 L107.2 97.3 L106.8 96.7 L106.4 96.1 L106.0 95.5 L105.5 94.9 L105.1 94.3 L104.6 93.8 L104.1 93.3 L103.6 92.8 L103.1 92.3 L102.6 91.9 L102.1 91.5 L101.5 91.1 L101.0 90.7 L100.4 90.3 L99.8 90.0 L99.2 89.7 L98.7 89.4 L98.1 89.1 L97.5 88.9" fill="none" stroke="var(--ram-gap, #F4F2EC)" stroke-width="5"/><path d="M103.1 88.6 L102.5 88.1 L101.9 87.7 L101.4 87.2 L100.8 86.8 L100.1 86.4 L99.5 86.0 L98.9 85.6 L98.2 85.3 L97.6 85.0 L96.9 84.7 L96.3 84.4 L95.6 84.1 L94.9 83.9 L94.2 83.7 L93.5 83.5 L92.8 83.4 L92.1 83.2 L91.4 83.1 L90.7 83.1 L90.1 83.0 L89.4 82.9 L88.7 82.9 L88.0 82.9 L87.3 83.0 L86.6 83.0 L85.9 83.1 L85.3 83.2 L84.6 83.3 L83.9 83.4 L83.3 83.6 L82.6 83.8 L82.0 84.0 L81.4 84.2 L80.7 84.4 L80.1 84.7 L79.5 84.9 L78.9 85.2 L78.4 85.6 L77.8 85.9 L77.3 86.2 L76.7 86.6 L76.2 87.0 L75.7 87.4 L75.2 87.8 L74.8 88.2 L74.3 88.6 L73.9 89.1 L73.4 89.5 L73.0 90.0 L72.6 90.5 L72.3 91.0 L71.9 91.5 L71.6 92.0 L71.3 92.5 L71.0 93.1 L70.7 93.6 L70.4 94.1 L70.2 94.7 L70.0 95.2 L69.7 95.8 L69.6 96.4 L69.4 96.9 L69.3 97.5 L69.1 98.1 L69.0 98.7 L68.9 99.2 L68.9 99.8 L68.8 100.4 L68.8 100.9 L68.8 101.5 L68.8 102.1 L68.8 102.6 L68.9 103.2 L68.9 103.8 L69.0 104.3 L69.1 104.9 L69.2 105.4 L69.4 105.9 L69.5 106.5 L69.7 107.0 L69.9 107.5 L70.1 108.0 L70.3 108.5 L70.5 109.0 L70.7 109.4 L71.0 109.9 L71.3 110.3 L71.6 110.8 L71.9 111.2 L72.2 111.6 L72.5 112.0 L72.8 112.4 L73.2 112.8 L73.5 113.2 L73.9 113.5 L74.3 113.8 L74.6 114.2 L75.0 114.5 L75.4 114.8 L75.8 115.0 L76.3 115.3 L76.7 115.6 L77.1 115.8 L77.5 116.0 L78.0 116.2 L78.4 116.4 L78.9 116.6 L79.3 116.7 L79.8 116.8 L80.2 117.0 L80.7 117.1 L81.1 117.2 L81.6 117.2 L82.0 117.3 L82.5 117.3 L82.9 117.4 L83.4 117.4 L83.8 117.4 L84.3 117.4 L84.7 117.3 L85.1 117.3 L85.6 117.2 L86.0 117.2 L86.4 117.1 L86.9 117.0 L87.3 116.9 L87.7 116.7 L88.1 116.6 L88.5 116.4 L88.8 116.3 L89.2 116.1 L89.6 115.9 L89.9 115.7 L90.3 115.5 L90.6 115.3 L91.0 115.1 L91.3 114.8 L91.6 114.6 L91.9 114.3 L92.2 114.1 L92.5 113.8 L92.7 113.5 L93.0 113.2 L93.2 112.9 L93.5 112.6 L93.7 112.3 L93.9 112.0 L94.1 111.7 L94.3 111.4 L94.4 111.1 L94.6 110.7 L94.7 110.4 L94.9 110.1 L95.0 109.7 L95.1 109.4 L95.2 109.1 L95.3 108.7 L95.4 108.4 L95.4 108.1 L95.5 107.7 L95.5 107.4 L95.6 107.0 L95.6 106.7 L95.6 106.4 L95.6 106.1 L95.6 105.7 L95.5 105.4 L95.5 105.1 L95.4 104.8 L95.4 104.5 L95.3 104.2 L95.2 103.9 L95.1 103.6 L95.1 103.3 L94.9 103.0 L94.8 102.7 L94.7 102.4 L94.6 102.2 L94.4 101.9 L94.3 101.7 L94.1 101.4 L94.0 101.2 L93.8 101.0 L93.6 100.7 L93.4 100.5 L93.2 100.3 L93.1 100.1 L92.9 100.0 L92.7 99.8 L92.4 99.6 L92.2 99.4 L92.0 99.3 L91.8 99.2 L91.6 99.0 L91.4 98.9 L91.1 98.8 L90.9 98.7 L90.7 98.6 L90.5 98.5 L90.2 98.4" fill="none" stroke="var(--ram-gap, #F4F2EC)" stroke-width="5"/><path d="M125.4 68.5 L124.1 67.4 L122.8 66.3 L121.4 65.3 L120.0 64.3 L118.6 63.3 L117.2 62.4 L115.7 61.6 L114.3 60.8 L112.8 60.0 L111.2 59.3 L109.7 58.7 L108.1 58.1 L106.6 57.6 L105.0 57.1 L103.4 56.6 L101.8 56.3 L100.2 55.9 L98.6 55.7 L97.0 55.5 L95.4 55.3 L93.8 55.2 L92.2 55.1 L90.6 55.1 L89.0 55.2 L87.4 55.3 L85.8 55.4 L84.3 55.6 L82.7 55.9 L81.2 56.2 L79.6 56.5 L78.1 56.9 L76.7 57.4 L75.2 57.9 L73.7 58.4 L72.3 59.0 L70.9 59.6 L69.6 60.3 L68.2 61.0 L66.9 61.7 L65.6 62.5 L64.4 63.4 L63.2 64.2 L62.0 65.1 L60.8 66.1 L59.7 67.0 L58.6 68.1 L57.6 69.1 L56.6 70.2 L55.6 71.2 L54.7 72.4 L53.8 73.5 L53.0 74.7 L52.2 75.9 L51.4 77.1 L50.7 78.3 L50.0 79.6 L49.4 80.8 L48.8 82.1 L48.3 83.4 L47.8 84.7 L47.3 86.0 L46.9 87.4 L46.6 88.7 L46.3 90.0 L46.0 91.4 L45.8 92.7 L45.6 94.1 L45.5 95.4 L45.4 96.8 L45.3 98.1 L45.3 99.5 L45.4 100.8 L45.5 102.1 L45.6 103.4 L45.8 104.7 L46.0 106.0 L46.2 107.3 L46.5 108.6 L46.9 109.8 L47.2 111.1 L47.7 112.3 L48.1 113.5 L48.6 114.6 L49.1 115.8 L49.7 116.9 L50.3 118.0 L50.9 119.1 L51.6 120.2 L52.3 121.2 L53.0 122.2 L53.7 123.2 L54.5 124.1 L55.3 125.0 L56.2 125.9 L57.0 126.8 L57.9 127.6 L58.8 128.4 L59.7 129.1 L60.7 129.8 L61.6 130.5 L62.6 131.1 L63.6 131.8 L64.6 132.3 L65.6 132.9 L66.7 133.4 L67.7 133.8 L68.8 134.3 L69.9 134.7 L70.9 135.0 L72.0 135.3 L73.1 135.6 L74.2 135.8 L75.3 136.0 L76.4 136.2 L77.5 136.3 L78.5 136.4 L79.6 136.5 L80.7 136.5 L81.8 136.5 L82.9 136.4 L83.9 136.4 L85.0 136.2 L86.0 136.1 L87.1 135.9 L88.1 135.7 L89.1 135.4 L90.1 135.1 L91.1 134.8 L92.0 134.5 L93.0 134.1 L93.9 133.7 L94.8 133.3 L95.7 132.8 L96.6 132.3 L97.4 131.8 L98.2 131.3 L99.0 130.7 L99.8 130.1 L100.6 129.5 L101.3 128.9 L102.0 128.2 L102.7 127.6 L103.3 126.9 L103.9 126.2 L104.5 125.5 L105.1 124.7 L105.6 124.0 L106.2 123.2 L106.6 122.4 L107.1 121.6 L107.5 120.8 L107.9 120.0 L108.3 119.2 L108.6 118.4 L108.9 117.6 L109.2 116.7 L109.5 115.9 L109.7 115.1 L109.9 114.2 L110.0 113.4 L110.2 112.6 L110.3 111.7 L110.3 110.9 L110.4 110.1 L110.4 109.2 L110.4 108.4 L110.3 107.6 L110.3 106.8 L110.2 106.0 L110.1 105.2 L109.9 104.4 L109.8 103.6 L109.6 102.9 L109.3 102.1 L109.1 101.4 L108.8 100.7 L108.6 100.0 L108.2 99.3 L107.9 98.6 L107.6 97.9 L107.2 97.3 L106.8 96.7 L106.4 96.1 L106.0 95.5 L105.5 94.9 L105.1 94.3 L104.6 93.8 L104.1 93.3 L103.6 92.8 L103.1 92.3 L102.6 91.9 L102.1 91.5 L101.5 91.1 L101.0 90.7 L100.4 90.3 L99.8 90.0 L99.2 89.7 L98.7 89.4 L98.1 89.1 L97.5 88.9 L90.2 98.4 L90.5 98.5 L90.7 98.6 L90.9 98.7 L91.1 98.8 L91.4 98.9 L91.6 99.0 L91.8 99.2 L92.0 99.3 L92.2 99.4 L92.4 99.6 L92.7 99.8 L92.9 100.0 L93.1 100.1 L93.2 100.3 L93.4 100.5 L93.6 100.7 L93.8 101.0 L94.0 101.2 L94.1 101.4 L94.3 101.7 L94.4 101.9 L94.6 102.2 L94.7 102.4 L94.8 102.7 L94.9 103.0 L95.1 103.3 L95.1 103.6 L95.2 103.9 L95.3 104.2 L95.4 104.5 L95.4 104.8 L95.5 105.1 L95.5 105.4 L95.6 105.7 L95.6 106.1 L95.6 106.4 L95.6 106.7 L95.6 107.0 L95.5 107.4 L95.5 107.7 L95.4 108.1 L95.4 108.4 L95.3 108.7 L95.2 109.1 L95.1 109.4 L95.0 109.7 L94.9 110.1 L94.7 110.4 L94.6 110.7 L94.4 111.1 L94.3 111.4 L94.1 111.7 L93.9 112.0 L93.7 112.3 L93.5 112.6 L93.2 112.9 L93.0 113.2 L92.7 113.5 L92.5 113.8 L92.2 114.1 L91.9 114.3 L91.6 114.6 L91.3 114.8 L91.0 115.1 L90.6 115.3 L90.3 115.5 L89.9 115.7 L89.6 115.9 L89.2 116.1 L88.8 116.3 L88.5 116.4 L88.1 116.6 L87.7 116.7 L87.3 116.9 L86.9 117.0 L86.4 117.1 L86.0 117.2 L85.6 117.2 L85.1 117.3 L84.7 117.3 L84.3 117.4 L83.8 117.4 L83.4 117.4 L82.9 117.4 L82.5 117.3 L82.0 117.3 L81.6 117.2 L81.1 117.2 L80.7 117.1 L80.2 117.0 L79.8 116.8 L79.3 116.7 L78.9 116.6 L78.4 116.4 L78.0 116.2 L77.5 116.0 L77.1 115.8 L76.7 115.6 L76.3 115.3 L75.8 115.0 L75.4 114.8 L75.0 114.5 L74.6 114.2 L74.3 113.8 L73.9 113.5 L73.5 113.2 L73.2 112.8 L72.8 112.4 L72.5 112.0 L72.2 111.6 L71.9 111.2 L71.6 110.8 L71.3 110.3 L71.0 109.9 L70.7 109.4 L70.5 109.0 L70.3 108.5 L70.1 108.0 L69.9 107.5 L69.7 107.0 L69.5 106.5 L69.4 105.9 L69.2 105.4 L69.1 104.9 L69.0 104.3 L68.9 103.8 L68.9 103.2 L68.8 102.6 L68.8 102.1 L68.8 101.5 L68.8 100.9 L68.8 100.4 L68.9 99.8 L68.9 99.2 L69.0 98.7 L69.1 98.1 L69.3 97.5 L69.4 96.9 L69.6 96.4 L69.7 95.8 L70.0 95.2 L70.2 94.7 L70.4 94.1 L70.7 93.6 L71.0 93.1 L71.3 92.5 L71.6 92.0 L71.9 91.5 L72.3 91.0 L72.6 90.5 L73.0 90.0 L73.4 89.5 L73.9 89.1 L74.3 88.6 L74.8 88.2 L75.2 87.8 L75.7 87.4 L76.2 87.0 L76.7 86.6 L77.3 86.2 L77.8 85.9 L78.4 85.6 L78.9 85.2 L79.5 84.9 L80.1 84.7 L80.7 84.4 L81.4 84.2 L82.0 84.0 L82.6 83.8 L83.3 83.6 L83.9 83.4 L84.6 83.3 L85.3 83.2 L85.9 83.1 L86.6 83.0 L87.3 83.0 L88.0 82.9 L88.7 82.9 L89.4 82.9 L90.1 83.0 L90.7 83.1 L91.4 83.1 L92.1 83.2 L92.8 83.4 L93.5 83.5 L94.2 83.7 L94.9 83.9 L95.6 84.1 L96.3 84.4 L96.9 84.7 L97.6 85.0 L98.2 85.3 L98.9 85.6 L99.5 86.0 L100.1 86.4 L100.8 86.8 L101.4 87.2 L101.9 87.7 L102.5 88.1 L103.1 88.6Z"/><circle cx="93.9" cy="93.6" r="6.0"/></svg>';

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
