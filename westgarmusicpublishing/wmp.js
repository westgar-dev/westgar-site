/* Westgar Music Publishing page behaviour. Text lives in content.js. */
(function () {
  "use strict";
  var W = window.WMP;
  if (!W) return;
  var STORE_KEY = "westgar-lang"; // shared with the main Westgar site
  var t;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function pickLang() {
    var langs = W.languages;
    var q = new URLSearchParams(location.search).get("lang");
    if (q && langs.indexOf(q) > -1) return q;
    try { var s = localStorage.getItem(STORE_KEY); if (s && langs.indexOf(s) > -1) return s; } catch (e) {}
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    return langs.indexOf(nav) > -1 ? nav : W.defaultLang;
  }

  function render(lang) {
    t = W.text[lang] || W.text[W.defaultLang];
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

    // Type-of-use options
    var sel = document.getElementById("use-select");
    if (sel) {
      var cur = sel.value;
      sel.innerHTML = "";
      var ph = el("option", null, t.fUsePick); ph.value = ""; sel.appendChild(ph);
      t.fUseOptions.forEach(function (o) { var op = el("option", null, o); op.value = o; sel.appendChild(op); });
      sel.value = cur;
    }

    renderCatalog();
    renderWriters();

    var g = document.getElementById("guidelines");
    if (g) { g.innerHTML = ""; (t.submissionsGuidelines || []).forEach(function (x) { g.appendChild(el("li", null, x)); }); }

    var fe = document.getElementById("foot-email");
    if (fe) { fe.href = "mailto:" + W.email; fe.textContent = W.email; }

    renderLangSwitch(lang);
  }

  function placeholderCover(r) {
    var c = el("span", "cover cover-ph");
    var staff = el("span", "cover-staff");
    for (var i = 0; i < 5; i++) staff.appendChild(el("i"));
    c.appendChild(staff);
    c.appendChild(el("span", "cover-title", r.title));
    c.appendChild(el("span", "cover-year", r.upcoming ? t.comingSoon : String(r.year)));
    if (r.upcoming) c.classList.add("is-upcoming");
    return c;
  }

  function artistsOf(r) { return [].concat(r.artist); }

  // Everyone credited on a release except the artist whose group it's shown in
  function partners(r, k) {
    var names = artistsOf(r).filter(function (x) { return x !== k; }).map(function (x) { return (W.artists[x] && W.artists[x].name) || x; });
    if (r.with) names.push(r.with);
    return names.join(", ");
  }

  function releaseCard(r, artist, k) {
    var other = artistsOf(r).map(function (x) { return W.artists[x] && W.artists[x].spotify; }).filter(Boolean)[0];
    var href = r.link || (r.upcoming ? null : (artist.spotify || other));
    var li = el("li", "release");
    var a = el(href ? "a" : "div", "release-inner");
    if (href) { a.href = href; a.target = "_blank"; a.rel = "noopener"; }
    if (r.cover) {
      var img = el("img", "cover"); img.src = r.cover; img.alt = ""; img.loading = "lazy"; img.width = 400; img.height = 400;
      a.appendChild(img);
    } else a.appendChild(placeholderCover(r));
    if (r.clearance && t.clearanceLabels && t.clearanceLabels[r.clearance]) {
      a.appendChild(el("span", "clearance clearance-" + r.clearance, t.clearanceLabels[r.clearance]));
    }
    a.appendChild(el("span", "release-title", r.title));
    if (r.subtitle) a.appendChild(el("span", "release-sub", r.subtitle));
    var withWho = partners(r, k);
    if (withWho) a.appendChild(el("span", "release-artist", t.releasesWith + " " + withWho));
    var count = r.tracks ? " \u00b7 " + r.tracks + " " + (r.tracks === 1 ? t.releasesSong : t.releasesSongs) : "";
    a.appendChild(el("span", "release-meta", r.type + " \u00b7 " + (r.upcoming ? t.comingSoon : r.year) + count));
    var who = artist.name + (withWho ? " " + t.releasesWith + " " + withWho : "");
    if (href) a.setAttribute("aria-label", r.title + ", " + who + ". " + t.releasesListen);
    li.appendChild(a);
    return li;
  }

  // Which artist groups are unfolded (kept when the page re-renders, e.g. on a language switch)
  var openGroups = {};
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function artistPicture(artist) {
    var fig = el("div", "artist-pic");
    if (artist.image) {
      var img = el("img"); img.src = artist.image; img.alt = ""; img.width = 240; img.height = 240; img.loading = "lazy";
      fig.appendChild(img);
    } else {
      fig.classList.add("artist-pic-ph");
      var staff = el("span", "cover-staff");
      for (var i = 0; i < 5; i++) staff.appendChild(el("i"));
      fig.appendChild(staff);
      var initials = artist.name.replace(/'[^']*'/g, " ").split(/\s+/).filter(function (w) { return w && !/^(the|los|las|el|la)$/i.test(w); }).map(function (w) { return w.charAt(0); }).join("").slice(0, 2);
      fig.appendChild(el("span", "artist-initials", initials));
    }
    return fig;
  }

  function setFold(fold, ul, btn, open, n, animate) {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.querySelector(".fold-label").textContent = open ? t.showFewer : t.showAll.replace("{n}", n);
    if (open) ul.removeAttribute("inert"); else ul.setAttribute("inert", "");
    if (!animate || reduceMotion) {
      fold.classList.toggle("is-folded", !open);
      fold.style.maxHeight = "";
      return;
    }
    var from = fold.getBoundingClientRect().height;
    fold.classList.toggle("is-folded", !open);
    fold.style.maxHeight = "none";
    var to = open ? fold.scrollHeight : parseFloat(getComputedStyle(fold).getPropertyValue("--peek")) || 160;
    fold.style.maxHeight = from + "px";
    fold.offsetHeight; // start the transition from the current height
    fold.style.maxHeight = to + "px";
    var done = function (e) {
      if (e && e.propertyName !== "max-height") return;
      fold.removeEventListener("transitionend", done);
      fold.style.maxHeight = "";
    };
    fold.addEventListener("transitionend", done);
  }

  // Releases grouped by recording artist, in the order of `artists` in content.js.
  // Each group shows the artist's picture and a peek of their releases; clicking unfolds the full grid.
  function renderReleases(box) {
    var list = W.releases || [];
    if (!list.length) return false;
    var keys = Object.keys(W.artists || {}).filter(function (k) { return list.some(function (r) { return artistsOf(r).indexOf(k) > -1; }); });

    keys.forEach(function (k) {
      var artist = W.artists[k];
      var mine = list.filter(function (r) { return artistsOf(r).indexOf(k) > -1; });
      var group = el("section", "artist-group");
      group.id = "artist-" + k;
      group.setAttribute("aria-labelledby", "artist-name-" + k);

      var head = el("header", "artist-head");
      head.appendChild(artistPicture(artist));
      var info = el("div", "artist-info");
      var h = el("h3", "artist-name", artist.name); h.id = "artist-name-" + k;
      info.appendChild(h);
      var bio = t.artistBios && t.artistBios[k];
      if (bio) info.appendChild(el("p", "artist-bio", bio));
      var meta = el("p", "artist-meta");
      var out = mine.filter(function (r) { return !r.upcoming && r.year; });
      var soon = mine.length - out.length;
      var parts = [];
      if (out.length) {
        var years = out.map(function (r) { return r.year; });
        var lo = Math.min.apply(null, years), hi = Math.max.apply(null, years);
        parts.push(out.length + " " + (out.length === 1 ? t.releasesOne : t.releasesMany));
        parts.push(lo === hi ? String(lo) : lo + "\u2013" + hi);
      }
      if (soon) parts.push(soon + " " + (soon === 1 ? t.upcomingOne : t.upcomingMany));
      meta.appendChild(document.createTextNode(parts.join(" \u00b7 ")));
      if (artist.spotify) {
        var sp = el("a", "artist-link", t.artistSpotify); sp.href = artist.spotify; sp.target = "_blank"; sp.rel = "noopener";
        meta.appendChild(sp);
      }
      info.appendChild(meta);
      head.appendChild(info);

      // Short groups (one row or less) are shown in full, with no fold
      var foldable = mine.length > (W.foldAfter || 3);
      var btn = el("button", "fold-toggle"); btn.type = "button";
      btn.setAttribute("aria-controls", "fold-" + k);
      btn.appendChild(el("span", "fold-label"));
      btn.appendChild(el("span", "fold-chev"));
      if (foldable) head.appendChild(btn);
      group.appendChild(head);

      var fold = el("div", "fold"); fold.id = "fold-" + k;
      var ul = el("ul", "releases");
      mine.forEach(function (r) { ul.appendChild(releaseCard(r, artist, k)); });
      fold.appendChild(ul);
      // While folded, clicking the peek opens the group (mouse/touch only; the button is the keyboard control)
      var peek = el("button", "fold-peek"); peek.type = "button"; peek.tabIndex = -1; peek.setAttribute("aria-hidden", "true");
      if (foldable) fold.appendChild(peek);
      group.appendChild(fold);
      if (!foldable) { box.appendChild(group); return; }

      var toggle = function () {
        openGroups[k] = !openGroups[k];
        setFold(fold, ul, btn, openGroups[k], mine.length, true);
      };
      btn.addEventListener("click", toggle);
      peek.addEventListener("click", toggle);
      setFold(fold, ul, btn, !!openGroups[k], mine.length, false);

      box.appendChild(group);
    });
    return true;
  }

  function renderCatalog() {
    var box = document.getElementById("catalog-body");
    if (!box) return;
    box.innerHTML = "";
    var hasReleases = renderReleases(box);
    if (!W.catalog || !W.catalog.length) {
      var e = el("div", "empty" + (hasReleases ? " empty-after" : ""));
      var txt = el("div");
      txt.appendChild(el("h3", null, hasReleases ? t.requestTitle : t.catalogEmptyTitle));
      txt.appendChild(el("p", null, hasReleases ? t.requestBody : t.catalogEmptyBody));
      var a = el("a", "btn btn-solid", t.catalogEmptyAction);
      a.href = "#licensing";
      a.addEventListener("click", function () {
        var sel = document.getElementById("use-select");
        if (sel) sel.value = t.fUseOptions[6] || "";
        setTimeout(function () { var f = document.querySelector('#form-licensing [name="name"]'); if (f) f.focus({ preventScroll: true }); }, 400);
      });
      e.appendChild(txt); e.appendChild(a);
      box.appendChild(e);
      return;
    }
    var ul = el("ul", "tracks");
    W.catalog.forEach(function (s) {
      var li = el("li", "track");
      li.appendChild(el("span", "track-title", s.title));
      li.appendChild(el("span", "track-meta", [s.genre, s.mood, s.writers].filter(Boolean).join(", ")));
      li.appendChild(el("span", "track-len", s.length || ""));
      if (s.listen) {
        var l = el("a", "track-listen", t.catalogListen); l.href = s.listen; l.target = "_blank"; l.rel = "noopener";
        l.setAttribute("aria-label", t.catalogListen + ": " + s.title);
        li.appendChild(l);
      } else li.appendChild(el("span"));
      ul.appendChild(li);
    });
    box.appendChild(ul);
  }

  function renderWriters() {
    var ul = document.getElementById("writers-list");
    if (!ul) return;
    ul.innerHTML = "";
    (W.writers || []).forEach(function (w) {
      var li = el("li", "writer");
      li.appendChild(el("h3", null, w.name));
      if (w.role) li.appendChild(el("p", "writer-role", w.role));
      var bio = t.writerBios && (t.writerBios[w.id] || t.writerBios[w.name]);
      if (bio) li.appendChild(el("p", "writer-bio", bio));
      if (w.registered || w.pro) {
        var reg = [w.registered, w.pro ? "(" + w.pro + ")" : ""].filter(Boolean).join(" ");
        li.appendChild(el("p", "writer-reg", (w.registered ? t.writerRegistered + " " : "") + reg));
      }
      if (w.link) { var a = el("a", null, t.writerLink); a.href = w.link; a.target = "_blank"; a.rel = "noopener"; li.appendChild(a); }
      ul.appendChild(li);
    });
  }

  function renderLangSwitch(lang) {
    var box = document.getElementById("lang");
    if (!box) return;
    if (W.languages.length < 2) { box.hidden = true; return; }
    box.hidden = false; box.innerHTML = "";
    W.languages.forEach(function (code) {
      var b = el("button", "lang-btn", code.toUpperCase());
      b.type = "button";
      b.setAttribute("aria-pressed", code === lang ? "true" : "false");
      b.setAttribute("aria-label", (W.text[code] && W.text[code].langName) || code);
      b.addEventListener("click", function () { try { localStorage.setItem(STORE_KEY, code); } catch (e) {} render(code); });
      box.appendChild(b);
    });
  }

  // ---------- Forms: validate, then open an email with everything filled in ----------
  function clearError(field) {
    var wrap = field.closest(".field, .check");
    if (!wrap) return;
    wrap.classList.remove("has-error");
    var e = wrap.querySelector(".err"); if (e) e.remove();
    field.removeAttribute("aria-invalid");
  }
  function setError(field, msg) {
    var wrap = field.closest(".field, .check");
    wrap.classList.add("has-error");
    field.setAttribute("aria-invalid", "true");
    var e = wrap.querySelector(".err");
    if (!e) { e = el("span", "err"); e.id = "err-" + field.form.id + "-" + field.name; wrap.appendChild(e); }
    e.textContent = msg;
    field.setAttribute("aria-describedby", e.id);
  }
  function check(field) {
    var v = (field.type === "checkbox") ? field.checked : field.value.trim();
    if (field.required && !v) return field.type === "checkbox" ? t.errRights : t.errRequired;
    if (field.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return t.errEmail;
    if (field.type === "url" && v && !/^https?:\/\/\S+\.\S+/.test(v)) return t.errLink;
    return null;
  }

  function wire(form, build) {
    if (!form) return;
    form.addEventListener("input", function (e) { if (e.target.name) clearError(e.target); });
    form.addEventListener("change", function (e) { if (e.target.name) clearError(e.target); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var first = null;
      Array.prototype.forEach.call(form.elements, function (f) {
        if (!f.name) return;
        clearError(f);
        var msg = check(f);
        if (msg) { setError(f, msg); if (!first) first = f; }
      });
      var summary = form.querySelector(".form-error");
      if (first) { summary.textContent = t.errSummary; summary.hidden = false; first.focus(); return; }
      summary.hidden = true;
      var mail = build(form);
      var href = "mailto:" + W.email + "?subject=" + encodeURIComponent(mail.subject) + "&body=" + encodeURIComponent(mail.body);
      var sent = form.querySelector(".sent");
      sent.textContent = "";
      sent.appendChild(document.createTextNode(t.sentNote + " "));
      var a = el("a", null, W.email); a.href = "mailto:" + W.email; sent.appendChild(a);
      sent.appendChild(document.createTextNode("."));
      sent.hidden = false;
      form.setAttribute("data-mailto", href);
      window.location.href = href;
    });
  }

  function lines(form, pairs) {
    return pairs.map(function (p) {
      var f = form.elements[p[1]];
      var v = f.type === "checkbox" ? (f.checked ? "Yes" : "No") : f.value.trim();
      return v ? t[p[0]] + ": " + v : null;
    }).filter(Boolean).join("\n");
  }

  wire(document.getElementById("form-licensing"), function (form) {
    var f = form.elements;
    return {
      subject: t.mailLicensingSubject + ": " + f.project.value.trim() + " (" + f.use.value + ")",
      body: lines(form, [["fName", "name"], ["fEmail", "email"], ["fCompany", "company"], ["fProject", "project"],
        ["fUse", "use"], ["fMedia", "media"], ["fTerm", "term"], ["fDeadline", "deadline"], ["fBudget", "budget"],
        ["fSongs", "songs"]]) + "\n\n" + t.fBrief + ":\n" + f.brief.value.trim() + "\n"
    };
  });

  wire(document.getElementById("form-submission"), function (form) {
    var f = form.elements;
    var who = f.artist.value.trim() || f.name.value.trim();
    return {
      subject: t.mailSubmissionSubject + ": " + who,
      body: lines(form, [["fName", "name"], ["fEmail", "email"], ["fArtist", "artist"], ["fGenre", "genre"],
        ["fLink", "link"], ["fRights", "rights"]]) + (f.notes.value.trim() ? "\n\n" + t.fNotes + ":\n" + f.notes.value.trim() : "") + "\n"
    };
  });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
  render(pickLang());
})();
