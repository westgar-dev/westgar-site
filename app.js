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
            v.innerHTML = '<path class="mtn-fill" d="M0 72 L0.0 68.2 0.5 67.3 1.0 66.2 1.5 64.9 2.0 63.6 2.5 62.5 3.0 61.6 3.5 61.2 4.0 61.1 4.5 61.5 5.0 62.2 5.5 63.2 6.0 64.4 6.5 65.6 7.0 66.6 7.5 67.3 8.0 67.7 8.5 67.6 9.0 67.1 9.5 66.2 10.0 65.0 10.5 63.7 11.0 62.4 11.5 61.2 12.0 60.3 12.5 59.7 13.0 59.6 13.5 59.9 14.0 60.6 14.5 61.6 15.0 62.6 15.5 63.7 16.0 64.7 16.5 65.3 17.0 65.6 17.5 65.4 18.0 64.8 18.5 63.8 19.0 62.5 19.5 61.1 20.0 59.7 20.5 58.4 21.0 57.4 21.5 56.7 22.0 56.4 22.5 56.6 23.0 57.2 23.5 58.0 24.0 58.9 24.5 59.8 25.0 60.4 25.5 60.6 26.0 60.4 26.5 59.8 27.0 58.9 27.5 57.8 28.0 56.7 28.5 55.7 29.0 54.8 29.5 54.1 30.0 53.6 30.5 53.2 31.0 52.9 31.5 52.5 32.0 52.1 32.5 51.6 33.0 51.0 33.5 50.3 34.0 49.7 34.5 49.0 35.0 48.2 35.5 47.5 36.0 46.7 36.5 45.9 37.0 45.0 37.5 44.1 38.0 43.2 38.5 42.2 39.0 41.2 39.5 40.2 40.0 39.1 40.5 37.9 41.0 36.7 41.5 35.5 42.0 34.2 42.5 32.8 43.0 31.4 43.5 29.9 44.0 28.4 44.5 26.8 45.0 25.1 45.5 23.4 46.0 21.6 46.5 21.9 47.0 22.1 47.5 22.6 48.0 23.2 48.5 23.8 49.0 24.5 49.5 25.0 50.0 25.2 50.5 25.0 51.0 24.5 51.5 23.8 52.0 23.2 52.5 22.6 53.0 22.1 53.5 21.9 54.0 21.6 54.5 23.4 55.0 25.1 55.5 26.8 56.0 28.4 56.5 29.9 57.0 31.4 57.5 32.8 58.0 34.2 58.5 35.5 59.0 36.7 59.5 37.9 60.0 39.1 60.5 40.2 61.0 41.2 61.5 42.2 62.0 43.2 62.5 44.1 63.0 45.0 63.5 45.9 64.0 46.7 64.5 47.5 65.0 48.2 65.5 49.0 66.0 49.7 66.5 50.3 67.0 51.0 67.5 51.6 68.0 52.1 68.5 52.5 69.0 52.9 69.5 53.2 70.0 53.6 70.5 54.1 71.0 54.8 71.5 55.7 72.0 56.7 72.5 57.8 73.0 58.9 73.5 59.8 74.0 60.4 74.5 60.6 75.0 60.4 75.5 59.8 76.0 58.9 76.5 58.0 77.0 57.2 77.5 56.6 78.0 56.4 78.5 56.7 79.0 57.4 79.5 58.4 80.0 59.7 80.5 61.1 81.0 62.5 81.5 63.8 82.0 64.8 82.5 65.4 83.0 65.6 83.5 65.3 84.0 64.7 84.5 63.7 85.0 62.6 85.5 61.6 86.0 60.6 86.5 59.9 87.0 59.6 87.5 59.7 88.0 60.3 88.5 61.2 89.0 62.4 89.5 63.7 90.0 65.0 90.5 66.2 91.0 67.1 91.5 67.6 92.0 67.7 92.5 67.3 93.0 66.6 93.5 65.6 94.0 64.4 94.5 63.2 95.0 62.2 95.5 61.5 96.0 61.1 96.5 61.2 97.0 61.6 97.5 62.5 98.0 63.6 98.5 64.9 99.0 66.2 99.5 67.3 100.0 68.2 L100 72Z"/><path class="mtn-line" d="M0.0 68.2 0.5 67.3 1.0 66.2 1.5 64.9 2.0 63.6 2.5 62.5 3.0 61.6 3.5 61.2 4.0 61.1 4.5 61.5 5.0 62.2 5.5 63.2 6.0 64.4 6.5 65.6 7.0 66.6 7.5 67.3 8.0 67.7 8.5 67.6 9.0 67.1 9.5 66.2 10.0 65.0 10.5 63.7 11.0 62.4 11.5 61.2 12.0 60.3 12.5 59.7 13.0 59.6 13.5 59.9 14.0 60.6 14.5 61.6 15.0 62.6 15.5 63.7 16.0 64.7 16.5 65.3 17.0 65.6 17.5 65.4 18.0 64.8 18.5 63.8 19.0 62.5 19.5 61.1 20.0 59.7 20.5 58.4 21.0 57.4 21.5 56.7 22.0 56.4 22.5 56.6 23.0 57.2 23.5 58.0 24.0 58.9 24.5 59.8 25.0 60.4 25.5 60.6 26.0 60.4 26.5 59.8 27.0 58.9 27.5 57.8 28.0 56.7 28.5 55.7 29.0 54.8 29.5 54.1 30.0 53.6 30.5 53.2 31.0 52.9 31.5 52.5 32.0 52.1 32.5 51.6 33.0 51.0 33.5 50.3 34.0 49.7 34.5 49.0 35.0 48.2 35.5 47.5 36.0 46.7 36.5 45.9 37.0 45.0 37.5 44.1 38.0 43.2 38.5 42.2 39.0 41.2 39.5 40.2 40.0 39.1 40.5 37.9 41.0 36.7 41.5 35.5 42.0 34.2 42.5 32.8 43.0 31.4 43.5 29.9 44.0 28.4 44.5 26.8 45.0 25.1 45.5 23.4 46.0 21.6 46.5 21.9 47.0 22.1 47.5 22.6 48.0 23.2 48.5 23.8 49.0 24.5 49.5 25.0 50.0 25.2 50.5 25.0 51.0 24.5 51.5 23.8 52.0 23.2 52.5 22.6 53.0 22.1 53.5 21.9 54.0 21.6 54.5 23.4 55.0 25.1 55.5 26.8 56.0 28.4 56.5 29.9 57.0 31.4 57.5 32.8 58.0 34.2 58.5 35.5 59.0 36.7 59.5 37.9 60.0 39.1 60.5 40.2 61.0 41.2 61.5 42.2 62.0 43.2 62.5 44.1 63.0 45.0 63.5 45.9 64.0 46.7 64.5 47.5 65.0 48.2 65.5 49.0 66.0 49.7 66.5 50.3 67.0 51.0 67.5 51.6 68.0 52.1 68.5 52.5 69.0 52.9 69.5 53.2 70.0 53.6 70.5 54.1 71.0 54.8 71.5 55.7 72.0 56.7 72.5 57.8 73.0 58.9 73.5 59.8 74.0 60.4 74.5 60.6 75.0 60.4 75.5 59.8 76.0 58.9 76.5 58.0 77.0 57.2 77.5 56.6 78.0 56.4 78.5 56.7 79.0 57.4 79.5 58.4 80.0 59.7 80.5 61.1 81.0 62.5 81.5 63.8 82.0 64.8 82.5 65.4 83.0 65.6 83.5 65.3 84.0 64.7 84.5 63.7 85.0 62.6 85.5 61.6 86.0 60.6 86.5 59.9 87.0 59.6 87.5 59.7 88.0 60.3 88.5 61.2 89.0 62.4 89.5 63.7 90.0 65.0 90.5 66.2 91.0 67.1 91.5 67.6 92.0 67.7 92.5 67.3 93.0 66.6 93.5 65.6 94.0 64.4 94.5 63.2 95.0 62.2 95.5 61.5 96.0 61.1 96.5 61.2 97.0 61.6 97.5 62.5 98.0 63.6 98.5 64.9 99.0 66.2 99.5 67.3 100.0 68.2"/>';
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

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  render(pickLang());
})();
