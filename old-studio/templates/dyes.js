// The colours a column wears, for its filter and its order (PORTAL.dyes; step FL2, the point D40): their names in words and their samples. Which cell wears which is asked of the one table engine alone
// (PORTAL.cells `dyes`, `dyesIn`, `dyed`): a key is "g:" and a fill, "l:" and the colour a rule gives by value, "w:" and the colour of the words, "i:" and a mark's; the colour itself as it is kept, a theme's by its name.
//   called(hex) -> "light red";  say(key, hex(name) -> "#RRGGBB", first) -> the words of a sample (`first`: a tile's own, with a capital);  icon(key, hex) -> its drawing
PORTAL.dyes = (function () {
  "use strict";
  var P = PORTAL, NS = "http://www.w3.org/2000/svg", BASE = [[12, "red"], [42, "orange"], [68, "yellow"], [165, "green"], [258, "blue"], [300, "purple"], [342, "pink"], [361, "red"]];
  var FR = { red: "rouge", orange: "orange", yellow: "jaune", green: "vert", blue: "bleu", purple: "violet", pink: "rose", brown: "brun", grey: "gris", black: "noir", white: "blanc" }, ES = { red: "rojo", orange: "naranja", yellow: "amarillo", green: "verde", blue: "azul", purple: "morado", pink: "rosa", brown: "marrón", grey: "gris", black: "negro", white: "blanco" };
  // a colour by the name a person gives it: its hue, light or dark; none is ever a code
  function called(hex) {
    var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex || "")); if (!m) return "this colour"; var r = parseInt(m[1], 16) / 255, g = parseInt(m[2], 16) / 255, b = parseInt(m[3], 16) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0, h = 0, n;
    if (l > 0.97) return "white"; if (l < 0.07 || (l < 0.15 && s < 0.5)) return "black"; if (s < 0.12) return l > 0.75 ? "light grey" : l < 0.35 ? "dark grey" : "grey";
    h = (mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60; n = BASE.filter(function (x) { return h < x[0]; })[0][1]; if (n === "orange" && l < 0.4) return "brown"; return (l > 0.78 ? "light " : l < 0.28 ? "dark " : "") + n;
  }
  function T(s) { var L = P.shell && P.shell.lang; return L && L.t ? L.t(s) : s; }
  function split(key) { var i = String(key).indexOf(":"); return [String(key).slice(0, i), String(key).slice(i + 1)]; }
  function say(key, hex, first) { var k = split(key), n = T(called(hex(k[1]))), t = k[0] === "w" ? T("words in") + " " + n : k[0] === "i" ? T("mark in") + " " + n : n; return first ? t.charAt(0).toUpperCase() + t.slice(1) : t; }
  function icon(key, hex) {
    var k = split(key), s = document.createElementNS(NS, "svg"), c = hex(k[1]), put = function (tag, at) { var e = document.createElementNS(NS, tag); Object.keys(at).forEach(function (x) { e.setAttribute(x, at[x]); }); s.appendChild(e); return e; }; s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    if (k[0] === "w") put("path", { d: "M6 19L12 5l6 14 M8.4 14h7.2", stroke: c, "stroke-width": "2.4", fill: "none" }); else if (k[0] === "i") put("circle", { cx: 12, cy: 12, r: 5, fill: c, stroke: "none" }); else { put("rect", { x: 4, y: 5, width: 16, height: 14, rx: 3, fill: c, "fill-opacity": k[0] === "l" ? "0.3" : "1", stroke: "currentColor", "stroke-width": "1", "stroke-opacity": "0.4" }); }
    return s;
  }
  if (P.shell && P.shell.lang && P.shell.lang.more) { var W = [["this colour", "cette couleur", "este color"], ["words in", "mots en", "palabras en"], ["mark in", "marque en", "marca en"], ["Colours", "Couleurs", "Colores"], ["One colour on top", "Une couleur en haut", "Un color arriba"], ["Rows sorted, one colour on top", "Lignes triées, une couleur en haut", "Filas ordenadas, un color arriba"], ["Rows sorted, one colour at the end", "Lignes triées, une couleur à la fin", "Filas ordenadas, un color al final"], ["Only this value", "Cette valeur seule", "Solo este valor"], ["Press a cell with a value first.", "Appuyez d’abord sur une cellule avec une valeur.", "Pulse primero una celda con un valor."], ["This cell holds no figure.", "Cette cellule ne contient aucun chiffre.", "Esta celda no contiene ninguna cifra."], ["This cell holds no value to look for.", "Cette cellule ne contient aucune valeur à chercher.", "Esta celda no contiene ningún valor que buscar."]];
    Object.keys(FR).forEach(function (n) { W.push([n, FR[n], ES[n]]); if (n !== "black" && n !== "white" && n !== "brown") { W.push(["light " + n, FR[n] + " clair", ES[n] + " claro"]); W.push(["dark " + n, FR[n] + " foncé", ES[n] + " oscuro"]); } }); P.shell.lang.more(W); }
  return { called: called, say: say, icon: icon };
})();
