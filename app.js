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

  var RAM_SVG = '<svg class="mark-ram" viewBox="0 0 200 200" fill="currentColor" aria-hidden="true"><path d="M106 66 C 90 64, 76 72, 66 86 C 58 98, 46 106, 38 110 C 31 114, 28 122, 32 128 C 34 132, 38 134, 44 135 C 50 138, 56 142, 66 142 C 74 142, 78 146, 80 154 L 74 182 L 84 172 L 90 184 L 98 172 L 106 186 L 113 173 L 122 184 L 126 168 L 136 176 C 134 160, 130 146, 124 134 C 116 118, 110 90, 108 74 C 108 70, 108 67, 106 66 Z"/><path d="M70 95 C 74 91, 80 90, 85 93 C 80 97, 74 98, 70 95 Z" fill="var(--ram-gap, #F4F2EC)"/><path d="M36 129 C 40 130, 44 130, 48 128" fill="none" stroke="var(--ram-gap, #F4F2EC)" stroke-width="2.2" stroke-linecap="round"/><path d="M109.3 47.9 L110.7 47.3 L112.1 46.7 L113.5 46.1 L115.0 45.6 L116.4 45.1 L117.9 44.7 L119.4 44.3 L120.8 44.0 L122.4 43.7 L123.9 43.4 L125.4 43.2 L127.0 43.0 L128.5 42.9 L130.1 42.8 L131.6 42.8 L133.2 42.8 L134.8 42.8 L136.3 42.9 L137.9 43.1 L139.5 43.3 L140.9 43.9 L142.4 44.6 L143.8 45.3 L145.2 46.0 L146.5 46.8 L147.9 47.6 L149.2 48.4 L150.5 49.3 L151.7 50.1 L152.9 51.1 L154.1 52.0 L155.2 53.0 L156.4 54.0 L157.4 55.0 L158.5 56.1 L159.5 57.2 L160.5 58.3 L161.4 59.4 L162.3 60.6 L163.2 61.7 L164.0 62.9 L164.8 64.1 L165.5 65.4 L166.2 66.6 L166.9 67.9 L167.5 69.1 L168.1 70.4 L168.7 71.7 L169.2 73.0 L169.6 74.3 L170.0 75.6 L170.4 77.0 L170.8 78.3 L171.1 79.6 L171.3 81.0 L171.5 82.3 L171.7 83.6 L171.9 85.0 L172.0 86.3 L172.0 87.6 L172.0 88.9 L172.0 90.3 L171.9 91.6 L171.8 92.9 L171.7 94.2 L171.5 95.4 L171.3 96.7 L171.1 98.0 L170.8 99.2 L170.5 100.4 L170.1 101.6 L169.7 102.8 L169.3 104.0 L168.9 105.2 L168.4 106.3 L167.9 107.4 L167.3 108.5 L166.7 109.6 L166.1 110.7 L165.5 111.7 L164.8 112.7 L164.1 113.7 L163.4 114.6 L162.7 115.5 L161.9 116.4 L161.1 117.3 L160.3 118.2 L159.5 119.0 L158.7 119.8 L157.8 120.5 L156.9 121.2 L156.0 121.9 L155.1 122.6 L154.2 123.2 L153.2 123.8 L152.3 124.4 L151.3 125.0 L150.3 125.5 L149.3 125.9 L148.3 126.4 L147.3 126.8 L146.3 127.2 L145.3 127.5 L144.3 127.8 L143.3 128.1 L142.3 128.4 L141.2 128.6 L140.2 128.8 L139.2 128.9 L138.1 129.0 L137.1 129.1 L136.1 129.2 L135.1 129.2 L134.1 129.2 L133.1 129.2 L132.1 129.1 L131.1 129.0 L130.1 128.9 L129.1 128.7 L128.2 128.6 L127.2 128.3 L126.3 128.1 L125.4 127.9 L124.5 127.6 L123.6 127.3 L122.7 126.9 L121.8 126.6 L121.0 126.2 L120.2 125.8 L119.4 125.3 L118.6 124.9 L117.8 124.4 L117.1 123.9 L116.3 123.4 L115.6 122.9 L114.9 122.3 L114.2 121.7 L113.6 121.2 L113.0 120.6 L112.4 119.9 L111.8 119.3 L111.2 118.7 L110.7 118.0 L110.2 117.3 L109.7 116.7 L109.2 116.0 L108.8 115.3 L108.4 114.6 L108.0 113.9 L107.6 113.2 L107.3 112.4 L107.0 111.7 L106.7 111.0 L106.4 110.2 L106.2 109.5 L106.0 108.8 L105.8 108.0 L105.6 107.3 L105.5 106.5 L105.4 105.8 L105.3 105.0 L105.2 104.3 L105.1 103.6 L105.1 102.9 L105.1 102.1 L105.1 101.4 L105.2 100.7 L105.2 100.0 L105.3 99.3 L105.4 98.6 L105.6 97.9 L105.7 97.3 L105.9 96.6 L106.1 96.0 L106.3 95.3 L106.5 94.7 L106.7 94.1 L107.0 93.5 L107.3 92.9 L107.5 92.4 L107.9 91.8 L108.2 91.3 L108.5 90.7 L108.9 90.2" fill="none" stroke="var(--ram-gap, #F4F2EC)" stroke-width="5"/><path d="M102.5 73.0 L103.4 72.6 L104.4 72.1 L105.4 71.7 L106.4 71.4 L107.4 71.1 L108.3 70.8 L109.3 70.6 L110.3 70.4 L111.3 70.2 L112.2 70.1 L113.2 70.0 L114.2 69.9 L115.1 69.9 L116.0 69.8 L117.0 69.9 L117.9 69.9 L118.8 70.0 L119.7 70.2 L120.5 70.3 L121.4 70.5 L122.2 70.7 L123.0 70.9 L123.8 71.2 L124.6 71.5 L125.4 71.8 L126.1 72.1 L126.8 72.5 L127.5 72.8 L128.2 73.2 L128.9 73.7 L129.5 74.1 L130.1 74.5 L130.7 75.0 L131.2 75.5 L131.7 76.0 L132.2 76.5 L132.8 76.6 L133.4 76.7 L133.9 76.9 L134.5 77.1 L135.0 77.3 L135.6 77.6 L136.1 77.9 L136.6 78.1 L137.1 78.4 L137.6 78.7 L138.0 79.1 L138.5 79.4 L139.0 79.8 L139.4 80.1 L139.8 80.5 L140.2 80.9 L140.6 81.3 L141.0 81.7 L141.4 82.2 L141.8 82.6 L142.1 83.0 L142.4 83.5 L142.7 84.0 L143.0 84.4 L143.3 84.9 L143.6 85.4 L143.8 85.9 L144.1 86.4 L144.3 86.9 L144.5 87.4 L144.7 87.9 L144.8 88.4 L145.0 89.0 L145.1 89.5 L145.2 90.0 L145.4 90.5 L145.4 91.1 L145.5 91.6 L145.6 92.1 L145.6 92.6 L145.6 93.2 L145.6 93.7 L145.6 94.2 L145.6 94.7 L145.6 95.3 L145.5 95.8 L145.4 96.3 L145.3 96.8 L145.2 97.3 L145.1 97.8 L145.0 98.3 L144.8 98.8 L144.7 99.2 L144.5 99.7 L144.3 100.2 L144.1 100.6 L143.9 101.1 L143.7 101.5 L143.5 101.9 L143.2 102.4 L142.9 102.8 L142.7 103.2 L142.4 103.6 L142.1 103.9 L141.8 104.3 L141.5 104.7 L141.2 105.0 L140.8 105.4 L140.5 105.7 L140.1 106.0 L139.8 106.3 L139.4 106.6 L139.1 106.9 L138.7 107.1 L138.3 107.4 L137.9 107.6 L137.5 107.8 L137.1 108.0 L136.7 108.2 L136.3 108.4 L135.9 108.6 L135.5 108.8 L135.1 108.9 L134.7 109.0 L134.3 109.1 L133.8 109.3 L133.4 109.3 L133.0 109.4 L132.6 109.5 L132.2 109.5 L131.7 109.6 L131.3 109.6 L130.9 109.6 L130.5 109.6 L130.1 109.6 L129.7 109.6 L129.3 109.5 L128.9 109.5 L128.5 109.4 L128.1 109.4 L127.7 109.3 L127.3 109.2 L126.9 109.1 L126.6 109.0 L126.2 108.8 L125.8 108.7 L125.5 108.5 L125.1 108.4 L124.8 108.2 L124.5 108.0 L124.1 107.9 L123.8 107.7 L123.5 107.5 L123.2 107.2 L122.9 107.0 L122.6 106.8 L122.4 106.6 L122.1 106.3 L121.8 106.1 L121.6 105.8 L121.4 105.6 L121.1 105.3 L120.9 105.0 L120.7 104.7 L120.5 104.5 L120.3 104.2 L120.1 103.9 L120.0 103.6 L119.8 103.3 L119.7 103.0 L119.5 102.7 L119.4 102.4 L119.3 102.1 L119.2 101.8 L119.1 101.5 L119.0 101.2 L118.9 100.9 L118.9 100.6 L118.8 100.3 L118.8 100.0 L118.7 99.7 L118.7 99.4 L118.7 99.1 L118.7 98.8 L118.7 98.5 L118.7 98.2 L118.7 97.9 L118.8 97.6 L118.8 97.3 L118.9 97.1 L118.9 96.8 L119.0 96.5 L119.1 96.3 L119.1 96.0 L119.2 95.7 L119.3 95.5 L119.4 95.2 L119.5 95.0 L119.7 94.8 L119.8 94.5 L119.9 94.3 L120.1 94.1 L120.2 93.9 L120.3 93.7" fill="none" stroke="var(--ram-gap, #F4F2EC)" stroke-width="5"/><path d="M91.1 62.8 L92.0 61.6 L92.9 60.5 L93.9 59.4 L94.9 58.3 L96.0 57.3 L97.0 56.3 L98.1 55.3 L99.3 54.3 L100.4 53.4 L101.6 52.5 L102.8 51.7 L104.1 50.9 L105.4 50.1 L106.7 49.3 L108.0 48.6 L109.3 47.9 L110.7 47.3 L112.1 46.7 L113.5 46.1 L115.0 45.6 L116.4 45.1 L117.9 44.7 L119.4 44.3 L120.8 44.0 L122.4 43.7 L123.9 43.4 L125.4 43.2 L127.0 43.0 L128.5 42.9 L130.1 42.8 L131.6 42.8 L133.2 42.8 L134.8 42.8 L136.3 42.9 L137.9 43.1 L139.5 43.3 L140.9 43.9 L142.4 44.6 L143.8 45.3 L145.2 46.0 L146.5 46.8 L147.9 47.6 L149.2 48.4 L150.5 49.3 L151.7 50.1 L152.9 51.1 L154.1 52.0 L155.2 53.0 L156.4 54.0 L157.4 55.0 L158.5 56.1 L159.5 57.2 L160.5 58.3 L161.4 59.4 L162.3 60.6 L163.2 61.7 L164.0 62.9 L164.8 64.1 L165.5 65.4 L166.2 66.6 L166.9 67.9 L167.5 69.1 L168.1 70.4 L168.7 71.7 L169.2 73.0 L169.6 74.3 L170.0 75.6 L170.4 77.0 L170.8 78.3 L171.1 79.6 L171.3 81.0 L171.5 82.3 L171.7 83.6 L171.9 85.0 L172.0 86.3 L172.0 87.6 L172.0 88.9 L172.0 90.3 L171.9 91.6 L171.8 92.9 L171.7 94.2 L171.5 95.4 L171.3 96.7 L171.1 98.0 L170.8 99.2 L170.5 100.4 L170.1 101.6 L169.7 102.8 L169.3 104.0 L168.9 105.2 L168.4 106.3 L167.9 107.4 L167.3 108.5 L166.7 109.6 L166.1 110.7 L165.5 111.7 L164.8 112.7 L164.1 113.7 L163.4 114.6 L162.7 115.5 L161.9 116.4 L161.1 117.3 L160.3 118.2 L159.5 119.0 L158.7 119.8 L157.8 120.5 L156.9 121.2 L156.0 121.9 L155.1 122.6 L154.2 123.2 L153.2 123.8 L152.3 124.4 L151.3 125.0 L150.3 125.5 L149.3 125.9 L148.3 126.4 L147.3 126.8 L146.3 127.2 L145.3 127.5 L144.3 127.8 L143.3 128.1 L142.3 128.4 L141.2 128.6 L140.2 128.8 L139.2 128.9 L138.1 129.0 L137.1 129.1 L136.1 129.2 L135.1 129.2 L134.1 129.2 L133.1 129.2 L132.1 129.1 L131.1 129.0 L130.1 128.9 L129.1 128.7 L128.2 128.6 L127.2 128.3 L126.3 128.1 L125.4 127.9 L124.5 127.6 L123.6 127.3 L122.7 126.9 L121.8 126.6 L121.0 126.2 L120.2 125.8 L119.4 125.3 L118.6 124.9 L117.8 124.4 L117.1 123.9 L116.3 123.4 L115.6 122.9 L114.9 122.3 L114.2 121.7 L113.6 121.2 L113.0 120.6 L112.4 119.9 L111.8 119.3 L111.2 118.7 L110.7 118.0 L110.2 117.3 L109.7 116.7 L109.2 116.0 L108.8 115.3 L108.4 114.6 L108.0 113.9 L107.6 113.2 L107.3 112.4 L107.0 111.7 L106.7 111.0 L106.4 110.2 L106.2 109.5 L106.0 108.8 L105.8 108.0 L105.6 107.3 L105.5 106.5 L105.4 105.8 L105.3 105.0 L105.2 104.3 L105.1 103.6 L105.1 102.9 L105.1 102.1 L105.1 101.4 L105.2 100.7 L105.2 100.0 L105.3 99.3 L105.4 98.6 L105.6 97.9 L105.7 97.3 L105.9 96.6 L106.1 96.0 L106.3 95.3 L106.5 94.7 L106.7 94.1 L107.0 93.5 L107.3 92.9 L107.5 92.4 L107.9 91.8 L108.2 91.3 L108.5 90.7 L108.9 90.2 L120.3 93.7 L120.2 93.9 L120.1 94.1 L119.9 94.3 L119.8 94.5 L119.7 94.8 L119.5 95.0 L119.4 95.2 L119.3 95.5 L119.2 95.7 L119.1 96.0 L119.1 96.3 L119.0 96.5 L118.9 96.8 L118.9 97.1 L118.8 97.3 L118.8 97.6 L118.7 97.9 L118.7 98.2 L118.7 98.5 L118.7 98.8 L118.7 99.1 L118.7 99.4 L118.7 99.7 L118.8 100.0 L118.8 100.3 L118.9 100.6 L118.9 100.9 L119.0 101.2 L119.1 101.5 L119.2 101.8 L119.3 102.1 L119.4 102.4 L119.5 102.7 L119.7 103.0 L119.8 103.3 L120.0 103.6 L120.1 103.9 L120.3 104.2 L120.5 104.5 L120.7 104.7 L120.9 105.0 L121.1 105.3 L121.4 105.6 L121.6 105.8 L121.8 106.1 L122.1 106.3 L122.4 106.6 L122.6 106.8 L122.9 107.0 L123.2 107.2 L123.5 107.5 L123.8 107.7 L124.1 107.9 L124.5 108.0 L124.8 108.2 L125.1 108.4 L125.5 108.5 L125.8 108.7 L126.2 108.8 L126.6 109.0 L126.9 109.1 L127.3 109.2 L127.7 109.3 L128.1 109.4 L128.5 109.4 L128.9 109.5 L129.3 109.5 L129.7 109.6 L130.1 109.6 L130.5 109.6 L130.9 109.6 L131.3 109.6 L131.7 109.6 L132.2 109.5 L132.6 109.5 L133.0 109.4 L133.4 109.3 L133.8 109.3 L134.3 109.1 L134.7 109.0 L135.1 108.9 L135.5 108.8 L135.9 108.6 L136.3 108.4 L136.7 108.2 L137.1 108.0 L137.5 107.8 L137.9 107.6 L138.3 107.4 L138.7 107.1 L139.1 106.9 L139.4 106.6 L139.8 106.3 L140.1 106.0 L140.5 105.7 L140.8 105.4 L141.2 105.0 L141.5 104.7 L141.8 104.3 L142.1 103.9 L142.4 103.6 L142.7 103.2 L142.9 102.8 L143.2 102.4 L143.5 101.9 L143.7 101.5 L143.9 101.1 L144.1 100.6 L144.3 100.2 L144.5 99.7 L144.7 99.2 L144.8 98.8 L145.0 98.3 L145.1 97.8 L145.2 97.3 L145.3 96.8 L145.4 96.3 L145.5 95.8 L145.6 95.3 L145.6 94.7 L145.6 94.2 L145.6 93.7 L145.6 93.2 L145.6 92.6 L145.6 92.1 L145.5 91.6 L145.4 91.1 L145.4 90.5 L145.2 90.0 L145.1 89.5 L145.0 89.0 L144.8 88.4 L144.7 87.9 L144.5 87.4 L144.3 86.9 L144.1 86.4 L143.8 85.9 L143.6 85.4 L143.3 84.9 L143.0 84.4 L142.7 84.0 L142.4 83.5 L142.1 83.0 L141.8 82.6 L141.4 82.2 L141.0 81.7 L140.6 81.3 L140.2 80.9 L139.8 80.5 L139.4 80.1 L139.0 79.8 L138.5 79.4 L138.0 79.1 L137.6 78.7 L137.1 78.4 L136.6 78.1 L136.1 77.9 L135.6 77.6 L135.0 77.3 L134.5 77.1 L133.9 76.9 L133.4 76.7 L132.8 76.6 L132.2 76.5 L131.7 76.0 L131.2 75.5 L130.7 75.0 L130.1 74.5 L129.5 74.1 L128.9 73.7 L128.2 73.2 L127.5 72.8 L126.8 72.5 L126.1 72.1 L125.4 71.8 L124.6 71.5 L123.8 71.2 L123.0 70.9 L122.2 70.7 L121.4 70.5 L120.5 70.3 L119.7 70.2 L118.8 70.0 L117.9 69.9 L117.0 69.9 L116.0 69.8 L115.1 69.9 L114.2 69.9 L113.2 70.0 L112.2 70.1 L111.3 70.2 L110.3 70.4 L109.3 70.6 L108.3 70.8 L107.4 71.1 L106.4 71.4 L105.4 71.7 L104.4 72.1 L103.4 72.6 L102.5 73.0Z"/><circle cx="114.6" cy="92.0" r="6.0"/></svg>';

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
