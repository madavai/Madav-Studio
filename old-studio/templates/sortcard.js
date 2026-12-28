// The small card Sort of a data source's sheet (PORTAL.sortcard; step FL2, the points D35 and D36): first by, then by, then by, each level a part that is dragged, pressed or moved by the keys; and, for a
// column of words, an order of one's own: its values in a list, put in their places. Rows of the panel (PORTAL.panel.rows, PORTAL.fieldBoxes) in the app's one small card (PORTAL.menu.card): no control, no
// picture and no rule of an order of its own. It reads no sheet: the place hands what there is, and does what is asked.
//   PORTAL.sortcard.open(host) -> the card standing (PORTAL.menu's), or null
//     host: by (the button it stands at) | at (a point); heads() -> [{ id, t: its name, kind: "text" | "num" | "month", icon }]; levels() -> [[id, 1 | -1, "az" | ""]]; order(levels) -> was it done
//           why() -> why it was not; dyes(id) -> [[key, words, drawing]] the colours it wears;  own(id) -> the order of one's own of that column, its values' names, or null; values(id) -> the names there are now; keep(id, names | null): that order kept, or let go
//           plain: the rows can stand again as they came; hand: the column in hand as it opens; shut()
//   pure, for the check:  begin(names) -> the order one's own begins with: as they follow one another where they are days of the week or months, else by name
//                         laid(own, now) -> { list: the names there are, in that order, fresh: those it does not know yet, at the end };  kept(list, own) -> that order with the names a file does not bring just now where they stood
PORTAL.sortcard = (function () {
  "use strict";
  var P = PORTAL, MOST = 200, RUNS = [["mon", "tue", "wed", "thu", "fri", "sat", "sun"], ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"],
    ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"], ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"],
    ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]];
  function begin(names) {
    var l = Array.from(new Set((names || []).map(String))).filter(function (t) { return P.filters.bare(t) !== ""; }), low = function (t) { return t.trim().toLowerCase().replace(/\.$/, ""); }, run = RUNS.filter(function (r) { return l.length > 1 && l.every(function (t) { return r.indexOf(low(t)) >= 0; }); })[0];
    if (run) return l.sort(function (a, b) { return run.indexOf(low(a)) - run.indexOf(low(b)); }); var M = P.names.places([], l); return l.sort(function (a, b) { return M.get(a) - M.get(b); });
  }
  function laid(own, now) { var l = begin(now), has = new Set(l), had = new Set(own || []); return { list: (own || []).filter(function (t) { return has.has(t); }).concat(l.filter(function (t) { return !had.has(t); })), fresh: l.filter(function (t) { return !had.has(t); }) }; }
  function kept(list, own) { var out = list.slice(), has = new Set(list), last = ""; (own || []).forEach(function (t) { if (!has.has(t)) { out.splice(last === "" ? 0 : out.indexOf(last) + 1, 0, t); has.add(t); } last = t; }); return out; }
  /*app<*/
  var IC = { drop: ["M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"], grip: ["M9 6h.01", "M15 6h.01", "M9 12h.01", "M15 12h.01", "M9 18h.01", "M15 18h.01"], up: ["M12 19V5", "M6 11l6-6 6 6"], down: ["M12 5v14", "M6 13l6 6 6-6"], hand: ["M4 6h2", "M4 12h2", "M4 18h2", "M10 6h10", "M10 12h10", "M10 18h10"], turn: ["M8 4v16", "M4 16l4 4 4-4", "M16 20V4", "M12 8l4-4 4 4"], out: ["M6 6l12 12", "M18 6L6 18"], first: ["M5 4h14", "M12 20V9", "M7 14l5-5 5 5"], last: ["M5 20h14", "M12 4v11", "M7 10l5 5 5-5"], list: ["M4 5h16v14H4z", "M4 10h16", "M9 10v9"], back: ["M9 14L4 9l5-5", "M4 9h10a6 6 0 0 1 0 12h-3"] };
  var WAY = { text: [["up", "A to Z", IC.up], ["down", "Z to A", IC.down], ["own", "My own order", IC.hand], ["turn", "Turned round", IC.turn, "My own order from its end to its beginning"]], num: [["up", "Smallest first", IC.up], ["down", "Largest first", IC.down]], month: [["up", "Oldest first", IC.up], ["down", "Newest first", IC.down]] };
  var OPEN = null;
  function T(s) { var L = P.shell && P.shell.lang; return L && L.t ? L.t(s) : s; }
  function open(H) {
    var cols = H.heads(), by = {}, dyes = {}, at = "", val = "", R = null; cols.forEach(function (c) { by[c.id] = c; dyes[c.id] = H.dyes ? H.dyes(c.id) : []; });
    function lev() { return H.levels().filter(function (l) { return by[l[0]]; }); }
    function spot() { var l = lev(), i = l.map(function (x) { return String(x[0]); }).indexOf(at); return i >= 0 ? i : l.length ? 0 : -1; }
    function now() { var l = lev(), i = spot(); return i < 0 ? null : l[i]; }
    function kind() { var n = now(); return n ? by[n[0]].kind : ""; }
    function owned() { var n = now(); return n && kind() === "text" && !n[2] && H.own(n[0]) ? n[0] : null; }
    function put(l) { var ok = H.order(l); if (!ok && H.why && H.why() && P.said) P.said.say(H.why(), { undo: false }); paint(); return ok; }
    function paint() { if (R) R.paint(); if (OPEN) OPEN.sit(); }
    function moved(l, i, to) { l = l.slice(); var x = l.splice(i, 1)[0]; l.splice(Math.max(0, Math.min(l.length, to)), 0, x); return l; }
    function add(id, to) { var l = lev(); l.splice(to == null ? l.length : to, 0, [id, by[id].kind === "num" ? -1 : 1, ""]); at = String(id); put(l); }
    function way() { var n = now(), o = n && kind() === "text" && !n[2] && H.own(n[0]); return !n || /^c:/.test(n[2]) ? "" : o ? (n[1] < 0 ? "turn" : "own") : n[1] < 0 ? "down" : "up"; }
    function many(id) { var n = begin(H.values(id)).length; return n > MOST && !H.own(id) ? n : 0; }
    function choose(k) {
      var l = lev(), i = spot(), id = l[i][0], own = H.own(id); l[i] = [id, k === "down" || k === "turn" ? -1 : 1, (k === "up" || k === "down") && own ? "az" : ""];
      if ((k === "own" || k === "turn") && !own) H.keep(id, begin(H.values(id))); put(l);
    }
    function values() { var id = owned(); return id == null ? { list: [], fresh: [] } : laid(H.own(id), H.values(id)); }
    function lay(list) { var id = owned(); H.keep(id, kept(list, H.own(id))); put(lev()); }
    var head = function (key, say, when) { return { ctl: "custom", key: key, wide: true, say: false, when: when, make: function (ctx, p) { var e = document.createElement("p"), b = document.createElement("b"), s = document.createElement("span"); e.className = "srt-h"; e.append(b, s); p(function () { var x = say(); b.textContent = x[0]; if (x[2]) b.setAttribute("translate", "no"); s.textContent = x[1]; }); return e; } }; };
    var rows = [
      { ctl: "boxes", id: "srt-l", key: "l", name: "First by, then by", say: false, empty: cols.length ? "Press a column below, or drag it here" : "No column", boxes: [["l", "First by, then by", "", IC.list]],
        items: function () { return lev().map(function (l, i) { var own = by[l[0]].kind === "text" && !l[2] && H.own(l[0]), top = /^c:/.test(l[2]) ? (dyes[l[0]] || []).filter(function (d) { return d[0] === l[2].slice(2); })[0] : null; if (top) return { id: String(l[0]), t: (i + 1) + "  " + by[l[0]].t + ": " + top[1], own: true, icon: IC.drop, hint: T("One colour on top") }; return { id: String(l[0]), t: (i + 1) + "  " + by[l[0]].t, own: true, icon: own ? (l[1] < 0 ? IC.turn : IC.hand) : l[1] < 0 ? IC.down : IC.up, hint: T(own ? (l[1] < 0 ? "Turned round" : "My own order") : WAY[by[l[0]].kind][l[1] < 0 ? 1 : 0][1]) }; }); },
        hand: function () { var n = now(); return n ? String(n[0]) : ""; }, press: function (c, b, id) { at = id; val = ""; paint(); }, can: function (c, w) { return w.box === "v" ? T("Its values stand in their own list.") : ""; },
        put: function (c, w, b, to) { var l = lev(), id = w.field != null ? w.field : w.id, i = l.map(function (x) { return String(x[0]); }).indexOf(String(id)); if (i < 0) { add(by[id].id, to); return id; } at = String(id); put(moved(l, i, to)); return id; },
        out: function (c, b, id) { put(lev().filter(function (x) { return String(x[0]) !== String(id); })); } },
      head("h", function () { var n = now(); return [n ? by[n[0]].t : "", "", 1]; }, function () { return !!now(); })
    ].concat(["text", "num", "month"].map(function (k) {
      return { ctl: "tiles", id: "srt-" + k, key: "w" + k, name: "Its order", kind: "acts", cols: 4, opts: WAY[k], when: function () { return kind() === k; }, on: function (c, x) { return way() === x; },
        off: function (c, x) { if (x !== "own" && x !== "turn") return ""; var n = many(now()[0]); return n ? T("An order by hand is for up to 200 different values. This column has more:") + " " + n.toLocaleString("en-US") : ""; }, act: function (c, x) { choose(x); } };
    }), cols.filter(function (c) { return dyes[c.id].length; }).map(function (c) {      // a colour the column wears, on top (step FL2, D40)
      return { ctl: "tiles", id: "srt-dye-" + c.id, key: "dye" + c.id, name: "One colour on top", kind: "acts", cols: 4, opts: dyes[c.id], when: function () { var n = now(); return !!n && n[0] === c.id; }, on: function (x, k) { var n = now(); return !!n && n[2] === "c:" + k; }, act: function (x, k) { var l = lev(), i = spot(); l[i] = l[i][2] === "c:" + k ? [c.id, 1, H.own(c.id) ? "az" : ""] : [c.id, 1, "c:" + k]; put(l); } };
    }), [
      { ctl: "tiles", id: "srt-do", key: "do", name: "Its place", kind: "acts", cols: 4, opts: [["up", "Earlier", IC.up], ["down", "Later", IC.down], ["out", "Take it off", IC.out]], when: function () { return !!now(); }, on: function () { return null; },
        off: function (c, k) { var i = spot(), n = lev().length; return k === "up" && !i ? T("It stands first.") : k === "down" && i === n - 1 ? T("It stands last.") : ""; },
        act: function (c, k) { var l = lev(), i = spot(); at = String(l[i][0]); if (k === "out") { l.splice(i, 1); at = ""; put(l); } else put(moved(l, i, k === "up" ? i - 1 : i + 1)); } },
      { ctl: "boxes", id: "srt-v", key: "v", name: "My own order", say: false, when: function () { return owned() != null; }, boxes: [["v", "My own order", "", IC.hand]], empty: "This column holds nothing yet",
        under: function () { var f = values().fresh; return !f.length ? "" : f.length === 1 ? T("New, so it stands at the end:") + " " + f[0] : T("New, so they stand at the end:") + " " + f.join(", "); },
        items: function () { return values().list.map(function (t, i) { return { id: t, t: (i + 1) + "  " + t, own: true, icon: IC.grip }; }); }, hand: function () { return val; }, press: function (c, b, id) { val = val === id ? "" : id; paint(); }, can: function (c, w) { return w.box === "v" ? "" : T("A column stands in the list above."); },
        put: function (c, w, b, to) { var l = values().list, i = l.indexOf(w.id); if (i < 0) return w.id; val = w.id; lay(moved(l, i, to)); return w.id; }, out: function () { paint(); } },
      { ctl: "tiles", id: "srt-vdo", key: "vdo", name: "Its place", kind: "acts", cols: 4, opts: [["first", "First", IC.first], ["up", "Earlier", IC.up], ["down", "Later", IC.down], ["last", "Last", IC.last]], when: function () { return owned() != null; }, on: function () { return null; },
        off: function (c, k) { var l = values().list, i = l.indexOf(val); return i < 0 ? T("Press a value first.") : !i && (k === "first" || k === "up") ? T("It stands first.") : i === l.length - 1 && (k === "last" || k === "down") ? T("It stands last.") : ""; },
        act: function (c, k) { var l = values().list, i = l.indexOf(val); lay(moved(l, i, k === "first" ? 0 : k === "last" ? l.length : k === "up" ? i - 1 : i + 1)); } },
      { ctl: "button", id: "srt-let", key: "let", label: "", wide: true, words: "Let my own order go", when: function () { return owned() != null; }, act: function () { var id = owned(); H.keep(id, null); put(lev()); } },
      head("a", function () { return [T("Add a column"), "", 0]; }, function () { return true; }),
      { ctl: "tiles", id: "srt-c", key: "c", name: "Add a column", kind: "acts", cols: 4, drag: true, tall: 3, mine: function () { return true; }, opts: cols.map(function (c) { return [String(c.id), c.t, c.icon, function () { var L = P.shell && P.shell.lang, s = c.t + ": press it, or drag it into the list"; return L && L.say ? L.say(s, c.t) : s; }]; }),
        finds: cols.length > 8 ? { label: "Find a column", place: T("Find a column"), words: function (k) { return [by[k].t]; }, said: function (n) { return n ? [[String(n), true], [n === 1 ? "column found" : "columns found"]] : [["No column by that name."]]; } } : null,
        on: function (c, k) { return lev().some(function (l) { return String(l[0]) === k; }); }, act: function (c, k) { if (lev().some(function (l) { return String(l[0]) === k; })) { at = k; val = ""; paint(); } else { val = ""; add(by[k].id); } } },
      { ctl: "button", id: "srt-none", key: "none", label: "", wide: true, words: "The rows as they came", when: function () { return !!H.plain && lev().length > 0; }, act: function () { at = ""; put([]); } }
    ]);
    if (H.hand != null && by[H.hand]) at = String(H.hand);
    R = P.panel.rows(rows); R.el.classList.add("srt"); R.paint();
    OPEN = P.menu.card({ by: H.by, at: H.at, id: "srt-card", cls: "srt-card", title: "Sort the rows", kids: [R.el], focus: "none", shut: function () { OPEN = null; if (H.shut) H.shut(); } }); if (OPEN && R.measure) { R.measure(); OPEN.sit(); }
    return OPEN;
  }
  if (P.shell && P.shell.lang && P.shell.lang.more) P.shell.lang.more([
    ["Sort the rows", "Trier les lignes", "Ordenar las filas"], ["First by, then by", "D’abord par, puis par", "Primero por, luego por"], ["Press a column below, or drag it here", "Appuyez sur une colonne ci-dessous, ou glissez-la ici", "Pulse una columna de abajo o arrástrela aquí"], ["No column", "Aucune colonne", "Ninguna columna"],
    ["My own order", "Mon propre ordre", "Mi propio orden"], ["My own order from its end to its beginning", "Mon propre ordre, de la fin au début", "Mi propio orden, del final al principio"], ["Smallest first", "Le plus petit d’abord", "El menor primero"], ["Oldest first", "Le plus ancien d’abord", "El más antiguo primero"], 
    ["Take it off", "Retirer", "Quitar"], ["This column holds nothing yet", "Cette colonne ne contient encore rien", "Esta columna aún no contiene nada"], ["New, so it stands at the end:", "Nouveau, donc placé à la fin :", "Nuevo, así que está al final:"], ["New, so they stand at the end:", "Nouveaux, donc placés à la fin :", "Nuevos, así que están al final:"],
    ["A column stands in the list above.", "Une colonne se place dans la liste du dessus.", "Una columna va en la lista de arriba."], ["Its values stand in their own list.", "Ses valeurs ont leur propre liste.", "Sus valores tienen su propia lista."], ["Press a value first.", "Appuyez d’abord sur une valeur.", "Pulse primero un valor."], ["Let my own order go", "Abandonner mon propre ordre", "Dejar mi propio orden"],
    ["column found", "colonne trouvée", "columna encontrada"], ["columns found", "colonnes trouvées", "columnas encontradas"], ["No column by that name.", "Aucune colonne de ce nom.", "Ninguna columna con ese nombre."], ["The rows as they came", "Les lignes telles quelles", "Las filas como vinieron"], ["Its order", "Son ordre", "Su orden"], ,
    ["An order by hand is for up to 200 different values. This column has more:", "Un ordre à la main va jusqu’à 200 valeurs différentes. Cette colonne en a plus :", "Un orden a mano admite hasta 200 valores distintos. Esta columna tiene más:"], ["Sort by several columns…", "Trier par plusieurs colonnes…", "Ordenar por varias columnas…"], ["By several", "Par plusieurs", "Por varias"],
    ["Rows sorted in your own order", "Lignes triées dans votre propre ordre", "Filas en su propio orden"], ["Rows sorted in your own order, turned round", "Lignes triées dans votre propre ordre, inversé", "Filas en su propio orden, al revés"], ["is new in", "est nouveau dans", "es nuevo en"], ["are new in", "sont nouveaux dans", "son nuevos en"], [": it stands at the end of your own order.", " : il est à la fin de votre propre ordre.", ": está al final de su propio orden."], [": they stand at the end of your own order.", " : ils sont à la fin de votre propre ordre.", ": están al final de su propio orden."],
    ["Saved views of these rows", "Vues enregistrées de ces lignes", "Vistas guardadas de estas filas"], ["This filter and this order, kept under a name", "Ce filtre et ce tri, gardés sous un nom", "Este filtro y esta forma de ordenar, guardados con un nombre"], ["Sort by one or several columns", "Trier par une ou plusieurs colonnes", "Ordenar por una o varias columnas"], ["Filter:", "Filtre :", "Filtro:"], ["Order:", "Ordre :", "Orden:"], ["Every row, in the order of the data", "Toutes les lignes, dans l’ordre des données", "Todas las filas, en el orden de los datos"],
    ["A view keeps the filter and the order of these rows, for you, on this device. No row, no figure and no dashboard is changed by it.", "Une vue garde le filtre et l’ordre de ces lignes, pour vous, sur cet appareil. Aucune ligne, aucun chiffre et aucun tableau de bord n’en est changé.", "Una vista guarda el filtro y el orden de estas filas, para usted, en este dispositivo. Ninguna fila, cifra ni panel cambia por ella."],
    ["A part of this view is left out: its column or its values are not in the data any more.", "Une partie de cette vue est laissée de côté : sa colonne ou ses valeurs ne sont plus dans les données.", "Una parte de esta vista queda fuera: su columna o sus valores ya no están en los datos."], ["Give the view a name first.", "Donnez d’abord un nom à la vue.", "Dé primero un nombre a la vista."], ["A data source keeps up to 24 views. Remove one first.", "Une source de données garde jusqu’à 24 vues. Retirez-en une d’abord.", "Una fuente de datos guarda hasta 24 vistas. Quite una primero."], ,
    ["Leave it there", "Le laisser là", "Dejarlo ahí"], ["Leave them there", "Les laisser là", "Dejarlos ahí"], ["Put it in its place", "Le mettre à sa place", "Ponerlo en su lugar"], ["Put them in their place", "Les mettre à leur place", "Ponerlos en su lugar"]
  ], [[/^Rows sorted by (\d+) columns$/, ["Lignes triées par $1 colonnes", "Filas ordenadas por $1 columnas"]], [/^Level (\d+) of (\d+)$/, ["Niveau $1 sur $2", "Nivel $1 de $2"]]]);
  return { open: open, begin: begin, laid: laid, kept: kept };
  /*>app*/
})();
