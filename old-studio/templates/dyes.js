// The colours a column wears, for its filter and its order (PORTAL.dyes; step FL2, the point D40): their names in words and their samples. Which cell wears which is asked of the one table engine alone
// (PORTAL.cells `dyes`, `dyesIn`, `dyed`): a key is "g:" and a fill, "l:" and the colour a rule gives by value, "w:" and the colour of the words, "i:" and a mark's; the colour itself as it is kept, a theme's by its name.
//   called(hex) -> "light red";  say(key, hex(name) -> "#RRGGBB", first) -> the words of a sample (`first`: a tile's own, with a capital);  icon(key, hex) -> its drawing
PORTAL.dyes = (function () {
  "use strict";
  var P = PORTAL, NS = "http://www.w3.org/2000/svg";
  // a colour by the name a person gives it stands in dyes-colour-name-shade.js (step 32); what is asked of it here goes through the bridge
  function called(hex) { return P.cutDyesColourNameShade.colourCalled.apply(this, arguments); }
  function T(s) { var L = P.shell && P.shell.lang; return L && L.t ? L.t(s) : s; }
  function split(key) { var i = String(key).indexOf(":"); return [String(key).slice(0, i), String(key).slice(i + 1)]; }
  function say(key, hex, first) { var k = split(key), n = T(called(hex(k[1]))), t = k[0] === "w" ? T("words in") + " " + n : k[0] === "i" ? T("mark in") + " " + n : n; return first ? t.charAt(0).toUpperCase() + t.slice(1) : t; }
  function icon(key, hex) {
    var k = split(key), s = document.createElementNS(NS, "svg"), c = hex(k[1]), put = function (tag, at) { var e = document.createElementNS(NS, tag); Object.keys(at).forEach(function (x) { e.setAttribute(x, at[x]); }); s.appendChild(e); return e; }; s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    if (k[0] === "w") put("path", { d: "M6 19L12 5l6 14 M8.4 14h7.2", stroke: c, "stroke-width": "2.4", fill: "none" }); else if (k[0] === "i") put("circle", { cx: 12, cy: 12, r: 5, fill: c, stroke: "none" }); else { put("rect", { x: 4, y: 5, width: 16, height: 14, rx: 3, fill: c, "fill-opacity": k[0] === "l" ? "0.3" : "1", stroke: "currentColor", "stroke-width": "1", "stroke-opacity": "0.4" }); }
    return s;
  }
  // the words in French and Spanish stand in dyes-sentences-three-languages.js (step 32); what is asked of it here goes through the bridge
  if (P.shell && P.shell.lang && P.shell.lang.more) P.shell.lang.more(P.cutDyesSentencesThreeLanguages.dyeWords());
  return { called: called, say: say, icon: icon };
})();
