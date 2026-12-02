(function () {
  var C = window.LSS;
  var t = C.text[C.defaultLang];

  document.title = t.pageTitle;
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", t.metaDescription);

  document.querySelectorAll("[data-t]").forEach(function (node) {
    var key = node.getAttribute("data-t");
    if (typeof t[key] === "string") node.textContent = t[key];
  });

  var facts = document.getElementById("facts");
  t.facts.forEach(function (f) {
    var li = document.createElement("li");
    li.textContent = f;
    facts.appendChild(li);
  });

  var made = document.getElementById("made-here");
  t.madeHereLinks.forEach(function (l, i) {
    if (i) made.appendChild(document.createTextNode(", "));
    var a = document.createElement("a");
    a.href = l.url;
    a.textContent = l.name;
    made.appendChild(a);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
