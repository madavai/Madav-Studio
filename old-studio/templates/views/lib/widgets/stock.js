/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: stock
uses on PORTAL plot.js: plot
*/
// A stock chart (step CP2a, point C36; the owner, 23 December 2026: "Chart types: I need every capability"): one mark a day from the
// lowest figure to the highest, with the closing one and, where there is one, the opening one. Rules and drawing in one place, asked by
// the engine (widgets/kpi.js) and by a downloaded file's viewer (templates/viewer.js) alike, so neither draws otherwise. No engine, no page.
//
//   columns(list)       which figures are the highest, the lowest, the closing and the opening one, by their names in English, French and Spanish:
//                       list [[key, name]] -> { h, l, c, o }, "" where no name says it (a name that says two of them says none)
//   work(lines, o)      the marks: `lines` any list, o: { key(line) its group, h, l, c, o: functions of a line (null: no figure), order: "time" (the
//                       groups are periods, sorted as text: `when(k)`, else the key itself), "name" or "" (as they come), name(k), at(line): its moment within the group, where the
//                       data keeps one } -> { items: [{ k, h, l, c, o, n }], left: how many groups have figures but no highest or no lowest one, so no mark }. The highest is the largest of its lines, the lowest the smallest. Which line
//                       opened and which closed is known where a group has one line, or where every line says its own moment; else both are null and
//                       `n` says how many lines stand there: never guessed from the order of the rows
//   way(x)              1 a rise (closed above its opening), -1 a fall, 0 neither, or no opening figure
//   scale(items)        { lo, hi }: fitted to the figures, never from zero (a price's course is what is read), with room over and under
//   draw(items, o)      the chart: o { name(k), long(k), fmt, full, tip(node, head, lines), act(node, k) (its click, true where it has one), on(k), lit(k),
//                       mark(node, k, v), height, up, down (the two colours), words: { h, l, c, o } } -> its node
PORTAL.stock = (function () {
  var RULE = {
    h: /(^|\s)(high|highest|haut|plus haut|le plus haut|maximum|max|maximo|mas alto|alto|precio maximo)(\s|$)/,
    l: /(^|\s)(low|lowest|bas|plus bas|le plus bas|minimum|min|minimo|mas bajo|bajo|precio minimo)(\s|$)/,
    c: /(^|\s)(close|closing|closed|last|cloture|fermeture|dernier|cierre|ultimo)(\s|$)/,
    o: /(^|\s)(open|opening|opened|first|ouverture|premier|apertura|primero)(\s|$)/
  }, KEYS = ["h", "l", "c", "o"];
  function plain(t) { t = String(t == null ? "" : t).toLowerCase(); try { t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) {} return t.replace(/[^a-z0-9]+/g, " ").trim(); }
  function columns(list) {
    var out = { h: "", l: "", c: "", o: "" }, best = {};
    (list || []).forEach(function (x) {
      var t = plain(x[1]), hit = KEYS.filter(function (k) { return RULE[k].test(t); }); if (hit.length !== 1) return;
      var k = hit[0], far = t.length + (/(^|\s)(adj|adjusted|ajuste|ajustee|ajustado)(\s|$)/.test(t) ? 100 : 0);      // the shortest name says it best ("Close" before "Adj Close")
      if (best[k] === undefined || far < best[k]) { best[k] = far; out[k] = x[0]; }
    });
    return out;
  }
  function has(v) { return typeof v === "number" && isFinite(v); }
  function work(lines, o) {
    var by = new Map(), i, r, k, g, v, t;
    for (i = 0; i < lines.length; i++) {
      r = lines[i]; k = o.key(r); if (k == null || k === "") continue; k = String(k);
      var h = o.h(r), l = o.l(r), c = o.c(r), p = o.o ? o.o(r) : null; if (!has(h) && !has(l) && !has(c) && !has(p)) continue;
      g = by.get(k); if (!g) by.set(k, g = { k: k, h: null, l: null, c: null, o: null, n: 0, _a: null, _z: null, _t: true }); g.n++;
      if (has(h)) g.h = g.h === null ? h : Math.max(g.h, h); if (has(l)) g.l = g.l === null ? l : Math.min(g.l, l);
      t = o.at ? o.at(r) : null; if (t == null || t === "") g._t = false;
      if (g.n === 1 || (g._t && t < g._a)) { g.o = has(p) ? p : null; g._a = t; } else if (g._t && t === g._a) g._t = false;
      if (g.n === 1 || (g._t && t > g._z)) { g.c = has(c) ? c : null; g._z = t; } else if (g._t && g.n > 1 && t === g._z) g._t = false;
    }
    var out = Array.from(by.values());
    out.forEach(function (x) { if (x.n > 1 && !x._t) { x.o = null; x.c = null; } delete x._a; delete x._z; delete x._t; });
    var some = out.length; out = out.filter(function (x) { return x.h !== null && x.l !== null; });
    if (o.order === "time") { var when = o.when || function (k) { return k; }; out.sort(function (a, b) { a = when(a.k); b = when(b.k); return a < b ? -1 : a > b ? 1 : 0; }); }
    else if (o.order === "name") { var byN = PORTAL.names ? PORTAL.names.sorter(out.map(function (x) { return String(o.name(x.k)); }), o.sheet) : null; out.sort(function (a, b) { a = String(o.name(a.k)); b = String(o.name(b.k)); return byN ? byN(a, b) : a.localeCompare(b); }); }
    return { items: out, left: some - out.length };
  }
  function way(x) { return !has(x.o) || !has(x.c) || x.o === x.c ? 0 : x.c > x.o ? 1 : -1; }
  function ends(x) { return [x.h, x.l, x.c, x.o].filter(has); }
  function scale(items) {
    var all = [].concat.apply([], items.map(ends)), lo = all.length ? Math.min.apply(null, all) : 0, hi = all.length ? Math.max.apply(null, all) : 1, room = (hi - lo) * 0.05 || Math.abs(hi) * 0.05 || 1;
    return { lo: lo - room, hi: hi + room };
  }
  function el(tag, cls, text, style) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; if (style) n.setAttribute("style", style); return n; }
  function draw(items, o) {
    var S = o.scale || scale(items), W = o.words, n = items.length, H = 90, some = { up: 0, down: 0, open: 0, many: 0, odd: 0 };
    function y(v) { return Math.max(0, Math.min(H, (v - S.lo) / ((S.hi - S.lo) || 1) * H)); }
    function pc(v) { return v.toFixed(2) + "%"; }
    var cols = el("div", "cols full wg-cols2 wg-occols" + (o.litting ? " wg-litting" : ""), null, "--h:" + o.height + "px"), ax = el("div", "axis"), peak = 0, step = Math.ceil(n / 12);
    items.forEach(function (x, i) { if (!x.none && (items[peak].none || x.h > items[peak].h)) peak = i; });
    items.forEach(function (x, i) {
      if (x.none) { cols.appendChild(el("div", "col abs")); ax.appendChild(el("span", "", o.name(x.k))); return; }      // a place left empty
      var w = way(x), c = el("button", "col abs wg-oc" + (w > 0 ? " up" : w < 0 ? " down" : "") + (o.on(x.k) ? " on" : "") + (o.lit && o.lit(x.k) ? " lit" : "")), end = i === n - 1 || !items.slice(0, i).some(function (z) { return !z.none; }) || !items.slice(i + 1).some(function (z) { return !z.none; }) || i === peak, shown = has(x.c) ? x.c : null;
      c.type = "button"; c.style.setProperty("--c", w > 0 ? o.up : w < 0 ? o.down : "var(--acc)"); if (o.mark) o.mark(c, x.k, shown);
      if (w > 0) some.up++; else if (w < 0) some.down++; if (has(x.o)) some.open++; if (x.n > 1 && !has(x.c)) some.many++;
      // a highest under its lowest, or a closing or opening figure outside the two, is the data's own fault: drawn as it stands, and said
      var odd = x.h < x.l || [x.c, x.o].some(function (v) { return has(v) && (v > x.h || v < x.l); }); if (odd) some.odd++;
      var lo = Math.min(x.l, x.h), hi = Math.max(x.l, x.h);
      c.appendChild(el("i", "wg-ocs", null, "bottom:" + pc(y(lo)) + ";height:" + pc(Math.max(0.6, y(hi) - y(lo)))));
      if (has(x.o) && has(x.c)) c.appendChild(el("i", "wg-ocb", null, "bottom:" + pc(y(Math.min(x.o, x.c))) + ";height:" + pc(Math.max(0.8, Math.abs(y(x.c) - y(x.o))))));
      else if (has(x.c)) c.appendChild(el("i", "wg-occ", null, "bottom:" + pc(y(x.c))));
      if (shown !== null && (n <= 12 || end)) c.appendChild(el("span", "v" + (end ? " v-key" : ""), o.fmt(shown), "bottom:calc(" + pc(y(Math.max.apply(null, ends(x)))) + " + 3px)"));
      var lines = []; if (has(x.o)) lines.push([W.o, " ", o.full(x.o)]); lines.push([W.h, " ", o.full(x.h)], [W.l, " ", o.full(x.l)]); if (has(x.c)) lines.push([W.c, " ", o.full(x.c)]);
      if (w) lines.push((w > 0 ? "A rise of " : "A fall of ") + o.fmt(Math.abs(x.c - x.o)));
      if (x.n > 1 && !has(x.c)) lines.push(x.n + " lines stand here and none says which came last"); if (odd) lines.push("These figures do not fit each other in the data");
      if (o.act(c, x.k)) lines.push("Click to show only this"); else c.disabled = true;
      o.tip(c, o.long(x.k), lines); cols.appendChild(c);
      var s = el("span", "", !o.months && (i % step && i !== n - 1 || (i !== n - 1 && n - 1 - i < step && i % step === 0 && i)) ? "" : o.name(x.k)); s.title = o.long(x.k); ax.appendChild(s);
    });
    var body = el("div", "wg-body"), box = el("div", "wg-ocbox"); box.appendChild(PORTAL.plot.room(cols)); box.appendChild(ax); if (o.months) PORTAL.plot.months(ax, items.map(function (x) { return String(o.seen ? o.seen(x.k) : x.k); }));      // the one rule of an axis of months, and of figures that touch (F216)
    if (some.up || some.down) {
      var lg = el("div", "legend wg-oclg"); [["up", "A rise: closed above its opening", o.up], ["down", "A fall: closed under it", o.down]].forEach(function (q) { var s = el("span"), i = el("i", "wg-ockey " + q[0], null, "--c:" + q[2]); s.appendChild(i); s.appendChild(document.createTextNode(q[1])); lg.appendChild(s); });
      body.appendChild(lg);
    }
    body.appendChild(box);
    function hint(t) { body.appendChild(el("p", "wg-hint", t)); }
    if (o.left) hint(o.left === 1 ? "1 more has no mark: its highest or its lowest figure is missing." : o.left + " more have no mark: their highest or their lowest figure is missing.");
    hint("The scale runs from " + o.fmt(S.lo) + " to " + o.fmt(S.hi) + ", not from zero.");
    if (some.many) hint(some.many + (some.many === 1 ? " mark holds" : " marks hold") + " several lines, and the data does not say which came first or last: no opening and no closing figure is drawn there.");
    if (some.odd) hint(some.odd + (some.odd === 1 ? " mark has" : " marks have") + " figures that do not fit each other in the data, such as a closing one above the highest.");
    return body;
  }
  return { columns: columns, work: work, way: way, scale: scale, draw: draw };
})();
