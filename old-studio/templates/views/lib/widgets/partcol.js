/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: partCol
*/
// The colour of one part of a chart (PORTAL.partCol; step CP1b, point C41): a column, a bar, a dot, a step of its own colour, and a colour for a rise, a fall, the whole and
// what is below zero. The app and a downloaded page lay it on a chart once it is drawn, so no form knows of it. What a chart keeps:
//   pc      { <a member, by the name its card says>: "#rrggbb" }, "=<a measure's name>" for a measure of a combined chart: it stays that member's in any order and after a newer file
//   tones   { up, dn, at, neg: "#rrggbb" }      a step up, a step down, the whole (the marks of a drawing that say `data-t`), a column or a bar below zero
//   clean(d)            -> those keys of a description made safe
//   paint(root, d)      lays them on a drawing: a mark is known by what it says (`_says`), its own colour before a tone
//   who(el, root)       -> the name of the member whose mark this is, "" where it is none's
//   of(d, name)         -> the colour kept for a measure of a combined chart, or ""
PORTAL.partCol = (function () {
  "use strict";
  var HEX = /^#[0-9a-f]{6}$/i, TONES = ["up", "dn", "at", "neg"], MARKS = ".col,.rk,.wg-fn,.wg-dot,.wg-rdot,.wg-hub";
  function clean(d) {
    var o = {}, p = {}, t = {}; if (d.pc && typeof d.pc === "object") Object.keys(d.pc).slice(0, 60).forEach(function (n) { if (n && n.length <= 200 && HEX.test(String(d.pc[n]))) p[n] = String(d.pc[n]); });
    if (d.tones && typeof d.tones === "object") TONES.forEach(function (k) { if (HEX.test(String(d.tones[k]))) t[k] = String(d.tones[k]); });
    if (Object.keys(p).length) o.pc = p; if (Object.keys(t).length) o.tones = t; return o;
  }
  function flat(x) { return Array.isArray(x) ? x.join("") : String(x); }
  function who(el, root) { for (var n = el; n && n.nodeType === 1; n = n.parentNode) { if (n._says) return flat(n._says[0]); if (n === root) break; } return ""; }
  function dye(n, c) { if (n.ownerSVGElement || n.namespaceURI === "http://www.w3.org/2000/svg") { n.style.fill = c; if (n.style.stroke) n.style.stroke = c; } else { n.style.setProperty("--c", c); if (!n.matches(".wg-pt")) n.style.backgroundColor = c; } }
  function marks(n) { var s; return n.matches(".col") ? ((s = n.querySelectorAll(".sg:not(.ghost)")).length ? s : n.querySelectorAll(".wg-pt")) : n.matches(".rk") ? n.querySelectorAll(".track i") : n.matches(".wg-fn") ? n.querySelectorAll(".wg-fnt i") : n.matches(".wg-hub") ? n.querySelectorAll("circle") : [n]; }
  function paint(root, d) {
    if (!root || !d || (!d.pc && !d.tones)) return root; var t = d.tones || {}, each = function (s, f) { [].forEach.call(root.querySelectorAll(s), f); };
    ["up", "dn", "at"].forEach(function (k) { if (t[k]) each('[data-t="' + k + '"]', function (n) { dye(n, t[k]); }); }); if (t.neg && !d.split) each(".sg.neg:not([data-t]),.rk .neg", function (n) { dye(n, t.neg); });
    if (d.pc && !d.split) each(MARKS, function (n) { var k = n._says && flat(n._says[0]), c = k && Object.prototype.hasOwnProperty.call(d.pc, k) && d.pc[k]; if (c) [].forEach.call(marks(n), function (m) { dye(m, c); }); }); return root;
  }
  function of(d, name) { return d && d.pc && d.pc["=" + name] || ""; }
  return { clean: clean, paint: paint, who: who, of: of };
})();
