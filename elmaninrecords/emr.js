/* El Manin Records page behaviour. Text and data live in content.js. */
(function () {
  "use strict";
  var E = window.EMR;
  if (!E) return;
  var STORE_KEY = "westgar-lang";
  var t;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var played = false;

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

  // ---------- The download window ----------
  var SEGMENTS = 20;
  function buildDownloads() {
    var ul = document.getElementById("downloads");
    if (!ul) return [];
    ul.innerHTML = "";
    return t.dlFiles.map(function (f) {
      var li = el("li", "dl-row" + (f.stalled ? " is-stalled" : ""));
      li.appendChild(el("span", "dl-name", f.name));
      li.appendChild(el("span", "dl-size", f.size));
      var bar = el("span", "dl-bar");
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-label", f.name);
      bar.setAttribute("aria-valuemin", "0"); bar.setAttribute("aria-valuemax", "100");
      for (var i = 0; i < SEGMENTS; i++) bar.appendChild(el("i"));
      li.appendChild(bar);
      var status = el("span", "dl-status", "");
      var pct = el("span", "dl-pct", "0%");
      li.appendChild(status); li.appendChild(pct);
      if (f.stalled) {
        var a = el("a", "dl-send", t.dlSend); a.href = "#demos";
        li.appendChild(a);
      }
      ul.appendChild(li);
      return { li: li, bar: bar, status: status, pct: pct, file: f, end: f.stalled ? 98 : 100 };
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
    } else {
      row.status.textContent = "";
    }
  }

  function playDownloads(rows) {
    if (reduceMotion || played) { rows.forEach(function (r) { setProgress(r, r.end); }); return; }
    played = true;
    // Each file downloads at its own uneven pace, the way peer-to-peer downloads did
    rows.forEach(function (r, i) {
      var p = 0, delay = 300 + i * 450;
      setProgress(r, 0);
      setTimeout(function step() {
        var burst = Math.random() < 0.25 ? 0 : 3 + Math.random() * (i === 2 ? 9 : 14);
        p = Math.min(r.end, p + burst);
        setProgress(r, p);
        if (p < r.end) setTimeout(step, 70 + Math.random() * 140);
      }, delay);
    });
  }

  // Hovering the window makes the stalled demo look for sources again, then give up
  var searchTimer = null;
  function wireSearch(rows) {
    var win = document.querySelector(".win");
    var stalled = rows.filter(function (r) { return r.file.stalled; })[0];
    if (!win || !stalled) return;
    win.addEventListener("pointerenter", function () {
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
    });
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

    var lanes = document.getElementById("lanes");
    if (lanes) {
      lanes.innerHTML = "";
      t.lanes.forEach(function (l) {
        var li = el("li", "lane");
        li.appendChild(el("h3", "lane-name", l.name));
        li.appendChild(el("p", null, l.text));
        lanes.appendChild(li);
      });
    }

    var offers = document.getElementById("offers");
    if (offers) {
      offers.innerHTML = "";
      t.offers.forEach(function (o) {
        var li = el("li", "offer");
        li.appendChild(el("h3", null, o.name));
        li.appendChild(el("p", null, o.text));
        offers.appendChild(li);
      });
    }

    renderRoster();

    var sel = document.getElementById("genre-select");
    if (sel) {
      var cur = sel.value; sel.innerHTML = "";
      var ph = el("option", null, t.fGenrePick); ph.value = ""; sel.appendChild(ph);
      t.fGenreOptions.forEach(function (o) { var op = el("option", null, o); op.value = o; sel.appendChild(op); });
      sel.value = cur;
    }
    renderLangSwitch(lang);
  }

  function renderRoster() {
    var ul = document.getElementById("roster-list"), intro = document.getElementById("roster-intro");
    if (!ul) return;
    ul.innerHTML = "";
    var list = E.roster || [];
    if (intro) intro.textContent = list.length ? "" : t.rosterEmpty;
    list.forEach(function (a) {
      var li = el("li");
      var card = el(a.link ? "a" : "div", "artist-card");
      if (a.link) { card.href = a.link; card.target = "_blank"; card.rel = "noopener"; }
      if (a.image) { var img = el("img"); img.src = a.image; img.alt = ""; img.loading = "lazy"; card.appendChild(img); }
      var meta = el("div", "artist-meta");
      meta.appendChild(el("h3", null, a.name));
      meta.appendChild(el("p", null, [a.genre, a.city].filter(Boolean).join(", ")));
      card.appendChild(meta);
      li.appendChild(card);
      ul.appendChild(li);
    });
    // Open slots fill the row up to three
    for (var i = list.length; i < Math.max(3, list.length); i++) {
      var li = el("li", "slot-li");
      var a = el("a", "slot-link"); a.href = "#demos";
      var slot = el("div", "slot");
      slot.appendChild(el("p", "slot-name", t.rosterSlot));
      slot.appendChild(el("p", "slot-note", t.rosterSlotNote));
      a.appendChild(slot); li.appendChild(a); ul.appendChild(li);
    }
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
      var subject = t.mailSubject + ": " + f.artist.value.trim() + " (" + f.genre.value + ")";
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

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
  render(pickLang());
})();
