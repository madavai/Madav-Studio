// Cut out of stamp.js (step 31, tools/move.mjs): the line itself, by hand, so that the moved part need not ask for it. It belongs to what every chart shares
// (packages/object-chart) and moves with it. What it does is not changed: it stands right after stamp.js and hangs the drawing on PORTAL.stamp.
//   draw(rows, id)    the line, or null where there is nothing to say: one source by its time alone, several each with its name
(function () {
  function draw(l, id) {
    if (!Array.isArray(l) || !l.length) return null; var p = document.createElement("p"); p.className = "fig-at"; if (id) p.id = id;
    function put(t, own) { var s = document.createElement("span"); s.textContent = t; if (own) s.setAttribute("translate", "no"); p.appendChild(s); }
    put("Figures of"); l.forEach(function (x, i) { p.appendChild(document.createTextNode(i ? " \u00b7 " : " ")); put(String(x.t)); if (l.length > 1 && x.name) { p.appendChild(document.createTextNode(" ")); put("(" + x.name + ")", true); } }); return p;
  }
  PORTAL.stamp.draw = draw;
})();
