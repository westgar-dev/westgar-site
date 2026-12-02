/* El Manin Records page behaviour. Text and data live in content.js. */
(function () {
  "use strict";
  var E = window.EMR;
  if (!E) return;
  var STORE_KEY = "westgar-lang";
  var t;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var played = false;
  var SEGMENTS = 20;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function pickLang() {
    var langs = E.languages;
    var q = new URLSearchParams(location.search).get("lang");
    if (q && langs.indexOf(q) > -1) return q;
    try { var s = localStorage.getItem(STORE_KEY); if (s && langs.indexOf(s) > -1) return s; } catch (e) {}
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    return langs.indexOf(nav) > -1 ? nav : E.defaultLang;
  }

  // ---------- Transfers (the download list) ----------
  function buildDownloads() {
    var tb = document.getElementById("downloads");
    if (!tb) return [];
    tb.innerHTML = "";
    return t.dlFiles.map(function (f) {
      var tr = el("tr", f.stalled ? "is-stalled" : "");
      tr.appendChild(el("td", "dl-name", f.name));
      tr.appendChild(el("td", "dl-size", f.size));
      var tdp = el("td", "dl-prog");
      var bar = el("span", "dl-bar");
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-label", f.name);
      bar.setAttribute("aria-valuemin", "0"); bar.setAttribute("aria-valuemax", "100");
      for (var i = 0; i < SEGMENTS; i++) bar.appendChild(el("i"));
      tdp.appendChild(bar); tr.appendChild(tdp);
      var tds = el("td", "dl-status");
      var status = el("span", "dl-status-text", "");
      var pct = el("span", "dl-pct", "0%");
      tds.appendChild(status); tds.appendChild(pct);
      if (f.stalled) { var a = el("a", "bevel dl-send", t.dlSend); a.href = "#share"; tds.appendChild(a); }
      tr.appendChild(tds);
      tb.appendChild(tr);
      return { li: tr, bar: bar, status: status, pct: pct, file: f, end: f.stalled ? 98 : 100 };
    });
  }

  function setProgress(row, p) {
    var on = Math.floor((p / 100) * SEGMENTS + 0.0001);
    Array.prototype.forEach.call(row.bar.children, function (s, i) { s.classList.toggle("on", i < on); });
    row.pct.textContent = Math.round(p) + "%";
    row.bar.setAttribute("aria-valuenow", String(Math.round(p)));
    if (p >= row.end) {
      row.status.textContent = row.file.stalled ? t.dlStalled : t.dlDone;
      if (row.file.stalled) row.li.classList.add("is-waiting");
    } else row.status.textContent = "";
  }

  // Each file downloads at its own uneven pace, the way peer-to-peer downloads did
  function playDownloads(rows) {
    if (reduceMotion || played) { rows.forEach(function (r) { setProgress(r, r.end); }); return; }
    played = true;
    rows.forEach(function (r, i) {
      var p = 0;
      setProgress(r, 0);
      setTimeout(function step() {
        var burst = Math.random() < 0.25 ? 0 : 3 + Math.random() * (r.file.stalled ? 9 : 14);
        p = Math.min(r.end, p + burst);
        setProgress(r, p);
        if (p < r.end) setTimeout(step, 70 + Math.random() * 140);
      }, 300 + i * 450);
    });
  }

  // Hovering the window makes the stalled demo look for sources again, then give up
  var searchTimer = null;
  function wireSearch(rows) {
    var win = document.querySelector(".transfers");
    var stalled = rows.filter(function (r) { return r.file.stalled; })[0];
    if (!win || !stalled) return;
    win.onpointerenter = function () {
      if (reduceMotion || searchTimer || !stalled.li.classList.contains("is-waiting")) return;
      var n = 0;
      stalled.li.classList.remove("is-waiting");
      searchTimer = setInterval(function () {
        n++;
        stalled.status.textContent = t.dlRetry + ".".repeat(n % 4);
        if (n > 10) {
          clearInterval(searchTimer); searchTimer = null;
          stalled.status.textContent = t.dlStalled; stalled.li.classList.add("is-waiting");
        }
      }, 220);
    };
  }

  // ---------- Library: one burned CD-R per artist, plus a blank ----------
  // The printed face of a blank CD-R: lines to write on, the CD-R mark, capacity and
  // speed, and small text around the rim. Generic, no brand names.
  var printN = 0;
  function cdPrint() {
    var id = "rim" + (++printN);
    var wrap = document.createElement("span");
    wrap.className = "cd-print";
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML =
      '<svg viewBox="0 0 200 200">' +
        '<defs><path id="' + id + '" d="M 17 112 A 84 84 0 0 0 183 112"/></defs>' +
        '<g class="p-lines"><line x1="44" y1="30" x2="156" y2="30"/><line x1="36" y1="43" x2="164" y2="43"/><line x1="32" y1="56" x2="168" y2="56"/></g>' +
        '<text class="p-tiny" x="44" y="27">TITLE</text>' +
        '<text class="p-tiny" x="32" y="53">DATE</text>' +
        '<text class="p-mark" x="16" y="104">CD-R</text>' +
        '<text class="p-spec p-spec-b" x="184" y="97" text-anchor="end">700 MB</text>' +
        '<text class="p-spec p-spec-b" x="184" y="106" text-anchor="end">80 MIN</text>' +
        '<text class="p-spec" x="184" y="115" text-anchor="end">1-52X</text>' +
        '<text class="p-rim"><textPath href="#' + id + '" startOffset="50%" text-anchor="middle">RECORDABLE \u00b7 WRITE ONCE \u00b7 700 MB \u00b7 80 MIN</textPath></text>' +
        '<circle class="p-ring" cx="100" cy="100" r="31"/>' +
      '</svg>';
    return wrap;
  }

  function disc(tint, name, scrawl) {
    var cd = el("div", "cd cd-" + (tint || "silver"));
    cd.appendChild(cdPrint());
    cd.appendChild(el("span", "disc-name", name));
    if (scrawl) cd.appendChild(el("span", "disc-scrawl", scrawl));
    return cd;
  }
  function renderLibrary() {
    var ul = document.getElementById("discs");
    if (!ul) return;
    ul.innerHTML = "";
    (E.roster || []).forEach(function (a) {
      var li = el("li", "disc-item");
      var wrap = el(a.link ? "a" : "div");
      if (a.link) { wrap.href = a.link; wrap.target = "_blank"; wrap.rel = "noopener"; wrap.setAttribute("aria-label", a.name + ", " + t.listen); }
      wrap.appendChild(disc(a.disc, a.name, a.scrawl));
      wrap.appendChild(el("p", "disc-meta", a.link ? t.listen : t.comingSoon));
      li.appendChild(wrap); ul.appendChild(li);
    });
    var li = el("li", "disc-item");
    var a = el("a"); a.href = "#share";
    a.appendChild(disc("blank", t.blankName, ""));
    a.appendChild(el("p", "disc-meta", t.blankNote));
    li.appendChild(a); ul.appendChild(li);
  }

  // ---------- The label: cassette J-card, Side A and Side B ----------
  function renderJcard() {
    var box = document.getElementById("jcard");
    if (!box) return;
    box.innerHTML = "";
    var half = Math.ceil(t.offers.length / 2);
    [[t.sideA, t.offers.slice(0, half), "A"], [t.sideB, t.offers.slice(half), "B"]].forEach(function (side) {
      var col = el("div", "side-col");
      col.appendChild(el("p", "side", side[0]));
      side[1].forEach(function (o, i) {
        var h = el("h3", "track-name");
        h.appendChild(el("b", null, side[2] + (i + 1)));
        h.appendChild(document.createTextNode(o.name));
        col.appendChild(h);
        col.appendChild(el("p", "track-text", o.text));
      });
      box.appendChild(col);
    });
  }

  // ---------- Chat: messages arrive one by one when the chat scrolls into view ----------
  var chatPlayed = false;
  function renderChat() {
    var ol = document.getElementById("chat-log");
    if (!ol) return;
    ol.innerHTML = "";
    var items = t.chat.map(function (m) {
      var li = el("li");
      li.appendChild(el("span", "nick nick-" + m.who, "<" + m.who + ">"));
      li.appendChild(document.createTextNode(m.text));
      return li;
    });
    if (reduceMotion || chatPlayed || !("IntersectionObserver" in window)) { items.forEach(function (li) { ol.appendChild(li); }); return; }
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      io.disconnect(); chatPlayed = true;
      var i = 0;
      (function next() {
        if (i >= items.length) return;
        var typing = el("li", "typing", "el_manin is typing...");
        if (t.chat[i].who === "el_manin" && i > 0) { ol.appendChild(typing); }
        setTimeout(function () {
          if (typing.parentNode) typing.remove();
          ol.appendChild(items[i]); i++;
          setTimeout(next, 250);
        }, t.chat[i].who === "el_manin" && i > 0 ? 900 : 300);
      })();
    }, { threshold: 0.5 });
    io.observe(ol);
  }

  // ---------- Search box types its query once ----------
  var typed = false;
  function typeQuery() {
    var q = document.getElementById("q");
    if (!q) return;
    if (reduceMotion || typed) { q.value = t.searchQuery; return; }
    typed = true;
    var i = 0;
    (function step() { q.value = t.searchQuery.slice(0, ++i); if (i < t.searchQuery.length) setTimeout(step, 38 + Math.random() * 50); })();
  }

  function render(lang) {
    t = E.text[lang] || E.text[E.defaultLang];
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t.metaDescription);

    document.querySelectorAll("[data-t]").forEach(function (n) {
      var v = t[n.getAttribute("data-t")];
      if (typeof v !== "string") return;
      n.textContent = v;
      if (n.hasAttribute("data-optional")) n.appendChild(el("span", "opt", " (" + t.optional + ")"));
    });
    document.querySelectorAll("[data-ph]").forEach(function (n) {
      var v = t[n.getAttribute("data-ph")];
      if (typeof v === "string") n.placeholder = v;
    });

    var rows = buildDownloads();
    playDownloads(rows);
    wireSearch(rows);

    renderLibrary();
    renderJcard();
    renderChat();
    typeQuery();
    renderLangSwitch(lang);
  }

  function renderLangSwitch(lang) {
    var box = document.getElementById("lang");
    if (!box) return;
    if (E.languages.length < 2) { box.hidden = true; return; }
    box.hidden = false; box.innerHTML = "";
    E.languages.forEach(function (code) {
      var b = el("button", "lang-btn", code.toUpperCase());
      b.type = "button";
      b.setAttribute("aria-pressed", code === lang ? "true" : "false");
      b.setAttribute("aria-label", (E.text[code] && E.text[code].langName) || code);
      b.addEventListener("click", function () { try { localStorage.setItem(STORE_KEY, code); } catch (e) {} render(code); });
      box.appendChild(b);
    });
  }

  // ---------- Demo form: validate, then open an email with everything filled in ----------
  var form = document.getElementById("form-demo");
  function clearError(field) {
    var wrap = field && field.closest(".field, .check");
    if (!wrap) return;
    wrap.classList.remove("has-error");
    var e = wrap.querySelector(".err"); if (e) e.remove();
    field.removeAttribute("aria-invalid");
  }
  function setError(field, msg) {
    var wrap = field.closest(".field, .check");
    wrap.classList.add("has-error");
    field.setAttribute("aria-invalid", "true");
    var e = el("span", "err", msg); e.id = "err-" + field.name;
    wrap.appendChild(e);
    field.setAttribute("aria-describedby", e.id);
  }
  if (form) {
    form.addEventListener("input", function (e) { if (e.target.name) clearError(e.target); });
    form.addEventListener("change", function (e) { if (e.target.name) clearError(e.target); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var first = null;
      Array.prototype.forEach.call(form.elements, function (f) {
        if (!f.name) return;
        clearError(f);
        var v = f.type === "checkbox" ? f.checked : f.value.trim(), msg = null;
        if (f.required && !v) msg = f.type === "checkbox" ? t.errRights : t.errRequired;
        else if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = t.errEmail;
        else if (f.type === "url" && v && !/^https?:\/\/\S+\.\S+/.test(v)) msg = t.errLink;
        if (msg) { setError(f, msg); if (!first) first = f; }
      });
      var summary = form.querySelector(".form-error");
      if (first) { summary.textContent = t.errSummary; summary.hidden = false; first.focus(); return; }
      summary.hidden = true;
      var f = form.elements;
      var rows = [["fArtist", f.artist.value], ["fName", f.name.value], ["fEmail", f.email.value], ["fCity", f.city.value],
        ["fGenre", f.genre.value], ["fLink", f.link.value], ["fSocials", f.socials.value], ["fPitch", f.pitch.value]]
        .filter(function (r) { return r[1] && r[1].trim(); })
        .map(function (r) { return t[r[0]] + ": " + r[1].trim(); }).join("\n");
      var body = rows + "\n" + t.fRights + " Yes\n";
      var subject = t.mailSubject + ": " + f.artist.value.trim() + " (" + f.genre.value.trim() + ")";
      var href = "mailto:" + E.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      var sent = form.querySelector(".sent");
      sent.textContent = "";
      sent.appendChild(document.createTextNode(t.sentNote + " "));
      var a = el("a", null, E.email); a.href = "mailto:" + E.email; sent.appendChild(a);
      sent.appendChild(document.createTextNode("."));
      sent.hidden = false;
      form.setAttribute("data-mailto", href);
      window.location.href = href;
    });
  }

  var bigCd = document.querySelector(".cd-big");
  if (bigCd) bigCd.insertBefore(cdPrint(), bigCd.firstChild);

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
  render(pickLang());
})();
