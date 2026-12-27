// Tidy: six tools that put a table's columns in order, one card for every place that holds a sheet of PORTAL.cells (PORTAL.tidy; step TL1 of the
// data build; the owner, 23 December 2026, D-29: "Don't forget to add a capability to remove duplicates, things like that ... Make that
// easy"). Remove duplicates, Trim spaces, Capitals, Split a column, Fill the empty cells, Make look-alikes one: each says before it acts
// how many cells (rows) it would change, with a few of them before and after, is one act of PORTAL.cells and one step of the place's one
// Undo, and says after what it did. No rule stands here: what an act does, what it would do (`ahead`, in runs, so the page keeps its turn at
// any size) and why it cannot are PORTAL.cells' (templates/cells.js, "tidying a sheet").
//
//   PORTAL.tidy(host) -> { sec(), open(tool, cols), get(k), set(k, v), shut() }
//     sec()      the card, a section for PORTAL.panel.build: the tools as icons with a word, then the one in hand: its choices, what it would do, its button
//     open(tool, cols)   a tool taken in hand (once, trim, caps, parts, gaps, alike); `cols`: the columns two rows are compared by (Remove
//                duplicates starts with every column otherwise)
//     tools      [[tool, its name in full, its icon], ...], for a menu's lines
//
// The host is the place that holds the sheet. It is asked for this, and nothing else of the place is known here:
//   sheet()      the sheet as it stands (PORTAL.cells);  cols()  the columns chosen, by their places (else the one in hand)
//   act(a)       one act of PORTAL.cells, one step of the place's Undo -> true when it was made
//   paint()      the place paints its panel again
// and what the place names: `id` (its elements' ids begin with it), `key` (its rows' keys begin with it: the place's `get` and `set` hand
// a key's rest to this card's), `sec` (the card's id), `head` (true: the first row is the headings, whatever the sheet's switches say).
// Read after the shell (templates/shell.html): a place asks PORTAL.late.ask("shell-tidy", ...) before it builds its panel.
PORTAL.tidy = (function () {
  "use strict";
  var TOOLS = [
    ["once", "Remove duplicates", ["M8 4h12v12H8z", "M16 20H4V8", "M11.5 7.5l5 5", "M16.5 7.5l-5 5"], "Duplicates"],
    ["trim", "Trim spaces", ["M4 5v14", "M20 5v14", "M7 12h10", "M9.5 9.5L7 12l2.5 2.5", "M14.5 9.5L17 12l-2.5 2.5"], "Spaces"],
    ["caps", "Capitals", ["M3 18l4.5-12L12 18", "M4.5 14h6", "M20.5 11v7", "M20.5 14.5a3 3 0 1 1-6 0a3 3 0 0 1 6 0"], "Capitals\u2060"],
    ["parts", "Split a column", ["M4 5h5v14H4z", "M15 5h5v14h-5z", "M12 4v3", "M12 10.5v3", "M12 17v3"], "Split"],
    ["gaps", "Fill the empty cells", ["M5 4h14v5H5z", "M5 15h14v5H5z", "M12 9v4", "M10 11.5l2 2 2-2"], "Fill"],
    ["alike", "Make look-alikes one", ["M4 6h7", "M4 12h7", "M4 18h7", "M11 6c4 0 3 6 6 6", "M11 18c4 0 3-6 6-6", "M11 12h9"], "Look-alikes"]];
  // what each says: before it acts (one, many), nothing to do, its button (one, many), after
  var SAID = {
    once: [["rows is there more than once", "rows are there more than once"], "No row is there more than once.", ["Remove 1 row", "Remove ", " rows"], ["1 row removed", " rows removed"]],
    trim: [["1 cell holds spare spaces", " cells hold spare spaces"], "No spare spaces here.", ["Trim 1 cell", "Trim ", " cells"], ["1 cell trimmed", " cells trimmed"]],
    caps: [["1 cell would change", " cells would change"], "They are written this way already.", ["Change 1 cell", "Change ", " cells"], ["1 cell changed", " cells changed"]],
    parts: [["1 cell would be split into ", " cells would be split into "], "No cell here holds this sign.", ["Split 1 cell", "Split ", " cells"], ["1 cell split", " cells split"]],
    gaps: [["1 empty cell would be filled", " empty cells would be filled"], "No empty cell to fill here.", ["Fill 1 cell", "Fill ", " cells"], ["1 cell filled", " cells filled"]],
    alike: [["1 cell would change", " cells would change"], "No look-alikes here.", ["Change 1 cell", "Change ", " cells"], ["1 cell changed", " cells changed"]] };
  var SIGNS = [[",", "Comma"], [" ", "Space"], [";", "Semicolon"], ["-", "Dash"], ["own", "Another sign"]], RUN = 20000, FEW = 300;
  function h(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (attrs[k] == null) continue; if (k === "text") e.textContent = attrs[k]; else if (k === "cls") e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function big(n) { return n.toLocaleString("en-US"); }
  function count(l, n) { return n === 1 ? l[0] : big(n) + l[1]; }
  // words with their spare spaces to be seen: a dot for each in front, behind and doubled inside
  function seen(t) {
    var e = h("span", { translate: "no" }), at = 0, dot = function (s) { e.appendChild(h("i", { cls: "td-sp", text: s.replace(/[\s\S]/g, "\u00b7") })); };
    String(t).replace(/^\s+|\s+$|\s{2,}/g, function (m, i) { if (i > at) e.appendChild(document.createTextNode(t.slice(at, i))); dot(m); at = i + m.length; return m; }); if (at < t.length) e.appendChild(document.createTextNode(t.slice(at))); return e;
  }

  function make(H) {
    var P = H.id, K = H.key + ".", X = PORTAL.cells, T = { tool: "", once: null, keep: "first", as: "name", by: ",", own: "", from: "above", also: false, flat: false, off: [] }, job = null, turn = 0;
    function said1(k) { return k === "trim" && T.flat ? "caps" : k; }      // put on one line, a cell is written another way: said as Capitals says it
    function heading(c) { var s = H.sheet(), t = c < X.cols(s) && X.rows(s) ? String(X.shows(s, 0, c)).trim() : ""; return t || "Column " + PORTAL.formula.colAZ(c); }
    function every() { return Array.from({ length: X.cols(H.sheet()) }, function (x, c) { return c; }).filter(function (c) { var s = H.sheet(); return /\S/.test(String(X.shows(s, 0, c))) || X.letters(s, c, 0, Math.min(X.rows(s), 1000) - 1) > 0; }); }      // the columns that hold something
    function onceCols() { var m = X.cols(H.sheet()); return T.once ? T.once.filter(function (c) { return c < m; }) : every(); }
    function actOf() {
      var a = { k: T.tool, cols: T.tool === "once" ? onceCols() : H.cols() }; if (H.head) a.head = 1;
      if (a.k === "once") { a.keep = T.keep; a.apart = 1; } else if (a.k === "trim") { if (T.flat) a.flat = 1; } else if (a.k === "caps") a.as = T.as; else if (a.k === "parts") a.by = T.by === "own" ? T.own : T.by; else if (a.k === "gaps") { a.from = T.from; if (T.also) a.also = 1; } else if (a.k === "alike") a.off = T.off;
      return a;
    }
    // what the tool in hand would do to the sheet as it stands, worked out in runs with the page's turn between; asked at each paint, begun again only
    // when the sheet, the columns or a choice is another. `sum` null: not done yet; `said`: it was just done, and says so until then
    function look() {
      if (!T.tool) { job = null; return null; }
      var s = H.sheet(), a = actOf(), key = JSON.stringify(a); if (job && job.s === s && job.key === key) return job;
      job = { s: s, a: a, key: key, sum: null, why: "", said: "" }; var mine = ++turn, w, J = job;
      if (!a.cols.length || (a.k === "parts" && !a.by)) { J.why = X.why(s, a); return J; }
      w = X.ahead(s, a); var done = function () { J.sum = w.sum(); J.why = J.sum.n ? X.why(s, a) : ""; J.apart = J.sum.n && a.apart && X.aparts(s, a); };      // (step FF2: a data source's merged cells come apart with it, and it is said)
      if (w.more(RUN)) { done(); return J; }
      (function run() { setTimeout(function () {
        if (mine !== turn || job !== J) return; var t0 = Date.now(), ok = false; while (!(ok = w.more(RUN)) && Date.now() - t0 < 12); if (!ok) { run(); return; }
        done(); H.paint();
      }, 0); })();
      return J;
    }
    function go() {
      var J = look(); if (!J || !J.sum || !J.sum.n || J.why || J.said) return; var n = J.sum.n, k = T.tool, new1 = J.sum.cols;
      if (!H.act(J.a)) { H.paint(); return; }
      var words = count(SAID[said1(k)][3], n); if (k === "parts") words += " into " + big(new1) + " new columns";
      job = { s: H.sheet(), a: actOf(), sum: { n: 0 }, why: "", said: words }; job.key = JSON.stringify(job.a); turn++;      // it says what it did until something is another; a second press does nothing twice
      if (PORTAL.said) PORTAL.said.say(words); H.paint();
    }
    function take(k, cols) { T.tool = k; T.off = []; T.also = T.flat = false; if (k === "once") T.once = cols && cols.length ? cols.slice() : null; job = null; }
    function sec() {
      var on = function () { var l = [].slice.call(arguments); return needs(function () { return l.indexOf(T.tool) >= 0; }, [[P, l]]); }, needs = function (fn, l) { fn.need = l; return fn; }, rows = [];      // `need`: which tool a row waits for (step PV2: templates/tguide.js)
      rows.push({ ctl: "tiles", kind: "acts", id: P, label: "What to tidy", find: "clean duplicates spaces", opts: TOOLS.map(function (t) { return [t[0], t[3], t[2], t[1]]; }), off: function (ctx, k) { return X.looks(H.sheet()) && X.why(H.sheet(), { k: k, cols: [0] }); }, on: function (ctx, k) { return T.tool === k; }, act: function (ctx, k) { if (T.tool === k) T.tool = ""; else take(k); H.paint(); } });
      // the columns it works on: those chosen in the sheet; for Remove duplicates those two rows are compared by, each a tick
      rows.push({ ctl: "custom", key: K + "cols", id: P + "-cols", label: "Columns", when: on("trim", "caps", "parts", "gaps", "alike"), make: function (ctx, paint) {
        var e = h("span", { cls: "ds-cv td-cols", id: P + "-on" }); paint(function () { if (!T.tool || T.tool === "once") return; var l = H.cols(); e.textContent = ""; e.appendChild(h("span", { translate: "no", text: l.slice(0, 3).map(heading).join(", ") })); if (l.length > 3) e.appendChild(h("span", { text: " and " + big(l.length - 3) + " more" })); }); return e;
      } });
      rows.push({ ctl: "button", key: K + "same", id: P + "-same", label: "The same in", half: true, when: on("once"), words: function () {
        if (T.tool !== "once") return ""; var l = onceCols(), m = every().length; return !l.length ? "Choose\u2026" : l.length >= m && m > 1 ? "All " + big(m) + " columns" : l.length === 1 ? heading(l[0]) : big(l.length) + " of " + big(m) + " columns"; },
        act: function (ctx, b) {
          var set = function (l) { T.once = l; H.paint(); }, has = function (k) { return onceCols().indexOf(+k) >= 0; };
          PORTAL.ticks.open({ by: b, id: P + "-same-list", label: "The same in", many: "columns", own: true, list: every().map(function (c) { return [c, null, heading(c)]; }), on: has,
            toggle: function (k) { var l = onceCols(); set(has(k) ? l.filter(function (c) { return c !== +k; }) : l.concat([+k]).sort(function (x, y) { return x - y; })); }, clear: function () { set([]); } });
        } });
      rows.push({ ctl: "tiles", kind: "one", key: K + "keep", id: P + "-keep", label: "Keep", half: true, opts: [["first", "First", ["M5 4h14v6H5z", "M5 14h14", "M5 19h14"]], ["last", "Last", ["M5 5h14", "M5 10h14", "M5 14h14v6H5z"]]], when: on("once") });
      var drawn = function (t) { return function () { return h("span", { cls: "td-g", translate: "no", text: t }); }; };
      rows.push({ ctl: "tiles", kind: "one", key: K + "as", id: P + "-as", label: "Written", say: false, when: on("caps"), opts: [["name", "As a name", drawn("Aa Aa"), "New York"], ["up", "Capitals\u2060", drawn("AA"), "NEW YORK"], ["low", "Lower case", drawn("aa"), "new york"], ["line", "Sentence", drawn("Aa aa."), "New york"]] });
      rows.push({ ctl: "tiles", kind: "one", key: K + "by", id: P + "-by", label: "Split at", say: false, when: on("parts"), opts: SIGNS.map(function (x, i) { return [x[0], x[1], drawn([",", "\u2423", ";", "\u2013", "\u2026"][i])]; }) });
      rows.push({ ctl: "text", key: K + "own", id: P + "-own", label: "The sign", say: false, max: 10, place: "/", when: needs(function () { return T.tool === "parts" && T.by === "own"; }, [[P, ["parts"]], [K + "by", ["own"]]]) });
      rows.push({ ctl: "tiles", kind: "one", key: K + "from", id: P + "-from", label: "With the value", half: true, opts: [["above", "Above", ["M12 4v12", "M8 12l4 4 4-4", "M5 20h14"]], ["below", "Below", ["M12 20V8", "M8 12l4-4 4 4", "M5 4h14"]]], when: on("gaps") });
      // words a person wrote for nothing may be true: they are filled only when this is on, and it stands only where there are some
      rows.push({ ctl: "tiles", kind: "many", id: P + "-also", label: "Fill these too", half: true, opts: [[K + "also", "n/a, unknown", drawn("n/a")]], when: needs(function () { if (T.tool !== "gaps") return false; var J = look(); return T.also || !!(J && J.sum && J.sum.written); }, [[P, ["gaps"]]]),
        under: function () { var J = T.tool === "gaps" ? look() : null, n = J && J.sum && J.sum.written; return n ? (n === 1 ? "1 cell" : big(n) + " cells") : ""; } });
      // each cell on one line, its new lines spaces (step XH2): only where the reader asks for it
      rows.push({ ctl: "tiles", kind: "many", id: P + "-flat", label: "Lines", half: true, opts: [[K + "flat", "On one line", ["M4 8h16", "M4 16h10", "M17 13l3 3-3 3"]]], when: on("trim") });
      // look-alikes: each group a tick, with the spelling proposed and what is written as it (the app's one list to tick)
      rows.push({ ctl: "custom", wide: true, key: K + "groups", when: function () { if (T.tool !== "alike") return false; var J = look(); return !!(J && J.sum && J.sum.groups && J.sum.groups.length); }, make: function (ctx, paint) {
        var e = h("div", { cls: "td-al", id: P + "-groups" }), of = null, keep = {};
        paint(function () {
          var J = look(); if (T.tool !== "alike" || !J || !J.sum || !J.sum.groups) return; var L = J.sum.groups, mark = J.s; if (of === mark && e._n === L.length && e._c === J.a.cols.join()) return; of = mark; e._n = L.length; e._c = J.a.cols.join(); e.textContent = "";
          e.appendChild(PORTAL.ticks.box({ cls: "tks", label: "Probably one value", keep: keep, many: "values", own: true, search: L.length > PORTAL.ticks.MANY, cap: FEW, list: L.map(function (g) { return [g.key, g.n, g.of.filter(function (x) { return x[0] !== g.to; }).map(function (x) { return x[0]; }).join(", ") + " \u2192 " + g.to]; }),
            on: function (k) { return T.off.indexOf(k) < 0; }, toggle: function (k) { T.off = T.off.indexOf(k) < 0 ? T.off.concat([k]) : T.off.filter(function (x) { return x !== k; }); H.paint(); }, clear: function () { T.off = L.map(function (g) { return g.key; }); H.paint(); }, done: function () { T.tool = ""; H.paint(); } }));
        }); return e;
      } });
      // what it would do: how many, three of them before and after, what stays as it is
      rows.push({ ctl: "custom", wide: true, key: K + "will", when: function () { return !!T.tool; }, make: function (ctx, paint) {
        var e = h("div", { cls: "td-will", id: P + "-will" }), n = h("p", { cls: "td-n", id: P + "-n", role: "status" }), eg = h("div", { cls: "td-eg", id: P + "-eg" }), fm = h("small", { cls: "ds-cnote", id: P + "-fm" }), was = ""; [n, eg, fm].forEach(function (x) { e.appendChild(x); });
        paint(function () {
          var J = look(), S = J && J.sum, k = T.tool; if (!J) return; var now = k + J.key + (S ? S.n + "," + S.fm : "-") + J.why + J.said; if (now === was && e._s === J.s) return; was = now; e._s = J.s;
          n.textContent = eg.textContent = fm.textContent = ""; n.classList.toggle("td-no", !!J.why);
          if (J.said) { n.appendChild(h("span", { text: J.said })); return; }
          if (!S) { n.appendChild(h("span", { text: J.why || "Counting\u2026" })); return; }
          if (!S.n) { n.appendChild(h("span", { text: k === "alike" && S.groups.length ? "No group is chosen." : SAID[said1(k)][1] })); }
          else if (k === "once") n.appendChild(h("span", { text: big(S.n) + " of " + big(S.rows) + " " + SAID.once[0][S.n === 1 ? 0 : 1] }));
          else n.appendChild(h("span", { text: count(SAID[said1(k)][0], S.n) + (k === "parts" ? big(S.cols) + " new columns" : "") }));
          if (J.why) n.appendChild(h("small", { text: J.why }));
          (S.eg || []).forEach(function (x) {
            if (k === "once") { eg.appendChild(h("div", { cls: "td-x", "data-rows": x.rows.map(function (r) { return r + 1; }).join() }, [h("small", {}, [h("span", { text: "Rows " + x.rows.map(function (r) { return big(r + 1); }).join(", ") + (x.more ? " and " + big(x.more) + " more" : "") })]), h("span", { translate: "no", text: x.words.filter(function (t) { return t; }).slice(0, 4).join(" \u00b7 ") })])); return; }
            eg.appendChild(h("div", { cls: "td-x" }, [h("small", { translate: "no", text: PORTAL.formula.addr(x.r, x.c) }), h("span", { cls: "td-pair" }, [h("span", { cls: "td-was" }, [x.was === "" ? h("em", { text: "an empty cell" }) : seen(x.was)]), h("span", { cls: "td-to", "aria-hidden": "true", text: "\u2192" }), Array.isArray(x.to) ? h("span", { cls: "td-new" }, x.to.map(function (t) { return h("b", { cls: "td-part", translate: "no", text: t }); })) : h("b", { cls: "td-new", translate: "no", text: x.to })])]));
          });
          if (J.apart) fm.appendChild(h("span", { text: "The merged cells are taken apart too, each row with its word." }));
          if (S.fm) fm.appendChild(h("span", { text: S.fm === 1 ? "1 cell holds a formula and stays as it is." : big(S.fm) + " cells hold a formula and stay as they are." }));
        }); return e;
      } });
      rows.push({ ctl: "custom", wide: true, key: K + "go", when: function () { return !!T.tool; }, make: function (ctx, paint) {
        var b = h("button", { type: "button", cls: "tb pz-go td-go", id: P + "-go" }, [h("span", {})]); b.addEventListener("click", go);
        paint(function () { var J = look(), S = J && J.sum, n = S && !J.said ? S.n : 0, w = T.tool ? SAID[said1(T.tool)][2] : null, t = !w ? "" : n === 1 ? w[0] : n ? w[1] + big(n) + w[2] : TOOLS.filter(function (x) { return x[0] === T.tool; })[0][1]; b.disabled = !n || !!J.why; if (b.firstChild.textContent !== t) b.firstChild.textContent = t; }); return b;
      } });
      return { id: H.sec, title: "Tidy", form: "top", icon: ["M4 20l7-7", "M11 13l4-4 3 3-4 4z", "M17 4v4", "M15 6h4", "M6 5v3", "M4.5 6.5h3"], summary: function () { var t = TOOLS.filter(function (x) { return x[0] === T.tool; })[0]; return t ? t[1] : ""; }, rows: rows };
    }
    return { sec: sec, busy: function () { return !!T.tool; }, open: take, get: function (k) { return T[k]; }, set: function (k, v, o) { T[k] = k === "own" ? String(v || "") : v; H.paint(); }, shut: function () { T.tool = ""; T.once = null; job = null; turn++; } };
  }
  make.tools = TOOLS.map(function (t) { return [t[0], t[1], t[2]]; });
  return make;
})();
