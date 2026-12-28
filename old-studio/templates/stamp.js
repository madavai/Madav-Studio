// When the figures were last brought in (step GF1, point B68): "Figures of 23 December, 22:40", at a dashboard's foot, in About this data and in the page
// downloaded, by one rule. The time is the kept record's own; a source that says none is not named, and nothing is made up. No page and no clock of its own.
//   rows(list, now)   list: [{ at: the record's time, name: the source's }], now: a Date -> [{ t: "23 December, 22:40", name }], each source once, the newest
//                     first; the year is said where it is not this one
//   draw(rows, id)    the line, or null where there is nothing to say: one source by its time alone, several each with its name
PORTAL.stamp = (function () {
  var MON = "January February March April May June July August September October November December".split(" ");
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function rows(list, now) {
    var had = {}; return (Array.isArray(list) ? list : []).map(function (x) { return { d: new Date(x && x.at ? x.at : NaN), name: String(x && x.name || "") }; })
      .filter(function (x) { var k = x.name + "|" + +x.d; if (isNaN(x.d) || +x.d <= 0 || had[k]) return false; had[k] = 1; return true; }).sort(function (a, b) { return b.d - a.d; })
      .map(function (x) { var d = x.d; return { t: d.getDate() + " " + MON[d.getMonth()] + (d.getFullYear() === now.getFullYear() ? "" : " " + d.getFullYear()) + ", " + two(d.getHours()) + ":" + two(d.getMinutes()), name: x.name }; });
  }
  function draw(l, id) {
    if (!Array.isArray(l) || !l.length) return null; var p = document.createElement("p"); p.className = "fig-at"; if (id) p.id = id;
    function put(t, own) { var s = document.createElement("span"); s.textContent = t; if (own) s.setAttribute("translate", "no"); p.appendChild(s); }
    put("Figures of"); l.forEach(function (x, i) { p.appendChild(document.createTextNode(i ? " \u00b7 " : " ")); put(String(x.t)); if (l.length > 1 && x.name) { p.appendChild(document.createTextNode(" ")); put("(" + x.name + ")", true); } }); return p;
  }
  return { rows: rows, draw: draw };
})();
