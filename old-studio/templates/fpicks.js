// A formula as picks and in words (step DA4b on; a file of its own since step FS2): what the card Formula, the bar over a sheet and a sheet being
// edited ask of PORTAL.formula, and nothing that works a formula out: that is templates/formula.js, the one engine, which hands in what
// is asked of it (`inner`). It stood at that file's end, word for word; the first screen never asks it, so it is read after the shell, with the card
// (templates/fcard.js) and the sheet's drawing, in the script `shell-tcards`, before the panel: a place that needs it asks PORTAL.late. Never in a downloaded file.
// Pure: values in, values out; it names no page and no store.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, I = G.PORTAL.formula.inner, host = I.host, limits = I.limits, on = I.on, FNS = I.FNS, colAZ = I.colAZ, farHome = I.farHome, farLow = I.farLow, farName = I.farName, farPast = I.farPast, farSay = I.farSay,
    farSpoken = I.farSpoken, fmKnown = I.fmKnown, fmLex = I.fmLex, fmShift = I.fmShift, fmTree = I.fmTree, numSay = I.numSay, refSay = I.refSay, tnum = I.tnum;
  // ---- a formula as picks and back (step DA4b; the owner, A7: "avoid the user typing ... select, click, and use the functionality").
  // The Formula card is a description made of values: what a formula does is one of `cards` (its name, its group, its parts in the
  // order they are asked), a part is answered by a click in the sheet or from a short list. Nothing here draws.
  //   cards                [{ k, g, name, say, parts: [{ k: "cells" | "cell" | "val" | "pick" | "num", name, join?, list? }] }]
  //                        (a line of a list: its value, its words in the sentence, its short name on a button)
  //                        since step FS1 a part may also be "col" (a whole column under its heading: $C$2:$C$120), "mine" (this row's cell under
  //                        a heading: C2), "run" (a column from its first row down to this one: C$2:C5) or "else" (what stands where nothing is
  //                        found); `row`: a heading of this row answers it too; `of`: the part whose table (for a value: whose column) it goes with;
  //                        `from`: the part whose heading it is given first; `on: [i, x]`: asked only while part i holds x (no x: anything), else null;
  //                        a card's `end` closes its sentence, `more` is the part a further condition begins at, `find` further words a search
  //                        finds it by, `nf` how its answer is written; `room`: offered where the card has the whole panel for formulas (step FV1)
  //   heading(term, tables, row) -> { tab, c, mine?, run?, part? } the heading a part's cells stand under (null: they stand under none): this row's
  //                        cell (`mine`), a column from its first row to this one (`run`), only some of its rows (`part`: [from, to]); `tables`
  //                        as PORTAL.cells.tables gives them
  //   column(table, c, k, row) -> a heading as a part of the kind k writes it;  fixed(term) -> its cells held by a $
  //   parts(text)       -> { k, vals } where the formula is one a card writes (a part of cells, a cell or a value is its words in the
  //                        formula: "B2:B9", "B2", "5", "\"Yes\""; a pick its value; a count its figure), else null
  //   write(p)          -> its text, from "=" on ("" while a part is missing)
  //   told(p)           -> the plain words as pieces, in order: { t: words of the app } | { v: a cell, a figure, the reader's words; i: its part }
  //   term(typed)       -> what a reader typed for a part as the formula writes it (a cell, a run of cells, a figure, else words in quotes)
  //   shown(term)       -> a part's words as they are shown (words without their quotes)
  //   refs(text)        -> the cells a formula names, in order: { a, b: where in the text, box: { r0, r1, c0, c1 }, n: 0..3 its colour }
  //   why(error)        -> what went wrong in words ("" for what is no error)
  //   namesAt(text, caret) -> while the name of another data source, or of a column of one, is being typed at the caret ('Pri, 'Price list'[Pr): { a, b: the letters
  //                        it stands in, list: [{ t: a name, put: the words that take their place, more: a column is asked next }] }, else null (step FS2)
  //   about(name)       -> what a function does, in a few words ("" for a name the engine does not know); example(name) one formula with it (step FN1)
  //   insert(text, caret, name, last) -> { text, caret, span: { a, b } } a cell's name (B2, B2:B4) written into a formula being
  //                        typed at the caret, as a click in the sheet writes it (step DA4b2): `last` the span of a name just
  //                        written by a click, replaced while the caret stands at its end; else added after "=", an operator,
  //                        a bracket, a comma or a colon; null where no name can go (words in quotes, after a figure or a name
  //                        typed, before letters, no "=" first, past the formula's length)
  var CMP = [[">", "is more than", ">"], ["<", "is less than", "<"], ["=", "is equal to", "="], [">=", "is at least", "\u2265"], ["<=", "is at most", "\u2264"], ["<>", "is not", "\u2260"]];
  var SEPS = [[" ", "with a space", "Space"], ["", "with nothing between", "Nothing"], [", ", "with a comma", "Comma"], [" - ", "with a dash", "Hyphen"]];
  var SIGNS = [["*", "times", "\u00d7"], ["+", "plus", "+"], ["-", "minus", "\u2212"], ["/", "divided by", "\u00f7"]];      // two figures of a row (step FV1)
  var ONE = { sum: "SUM", avg: "AVERAGE", count: "COUNT", min: "MIN", max: "MAX" }, CELLS = [{ k: "cells", name: "The cells" }];
  // how a condition compares (step FS1): SUMIFS' own ways and "between", which is two of them on one column
  var OPS = [["=", "is", "="], ["<>", "is not", "\u2260"], [">", "is more than", ">"], [">=", "is at least", "\u2265"], ["<", "is less than", "<"], ["<=", "is at most", "\u2264"], ["~", "is between", "\u2026"]];
  // the parts of one condition, the first of them part i of its card; `two`: a second condition, asked only when it is wanted
  function when(i, two, of) {
    var on = two ? [i] : undefined;
    return [{ k: "col", name: "The heading", join: two ? "and where" : "where", of: of, on: on }, { k: "pick", name: "Compared", list: OPS, on: on }, { k: "val", name: "With", row: 1, of: i, on: on }, { k: "val", name: "And", join: "and", row: 1, of: i, on: [i + 1, "~"] }];
  }
  function where(k, name, say, one, find) { return { k: k, g: "By headings", name: name, say: say, more: one ? 5 : 4, find: find, parts: (one ? [{ k: "col", name: one }] : []).concat(when(one ? 1 : 0, false, one ? 0 : undefined), when(one ? 5 : 4, true, 0)) }; }
  var PCT = { k: "pct", d: 1 };
  var CARDS = [
    { k: "find", g: "By headings", name: "Look up", say: "Brings", find: "xlookup vlookup index match search price list chercher rechercher trouver buscar traer lista", parts: [{ k: "col", name: "What to bring" }, { k: "col", name: "Where to look", join: "from the rows where", of: 0 }, { k: "mine", name: "What to look for", join: "is the same as", row: 1 }, { k: "else", name: "Where nothing is found", join: "or shows", list: ["Not found", ""] }] },
    where("sumif", "Add up where\u2026", "Adds up", "What to add up", "sumif sumifs total condition somme si suma si"),
    where("countif", "Count where\u2026", "Counts the rows", "", "countif countifs how many condition nombre combien cuantos contar si"),
    where("avgif", "Average where\u2026", "Averages", "What to average", "averageif averageifs mean condition moyenne promedio"),
    where("maxif", "Largest where\u2026", "Shows the largest", "What to look through", "maxifs maximum highest biggest condition plus grand mayor maximo si"),
    where("minif", "Smallest where\u2026", "Shows the smallest", "What to look through", "minifs minimum lowest condition plus petit menor minimo si"),
    { k: "share", g: "By headings", name: "Share of the total", say: "Shows", nf: PCT, find: "percent percentage % part pourcentage porcentaje", parts: [{ k: "mine", name: "The figure", row: 1 }, { k: "col", name: "The total of", join: "as a share of the total of", from: 0 }] },
    { k: "grow", g: "By headings", name: "Growth against the row above", say: "Shows the growth of", end: "against the row above", nf: PCT, find: "percent change increase month before previous croissance evolution crecimiento variacion", parts: [{ k: "mine", name: "The figure", row: 1 }] },
    { k: "run", g: "By headings", name: "Running total", say: "Adds up", end: "from the first row down to this one", find: "cumulative sum so far cumul acumulado", parts: [{ k: "run", name: "What to add up" }] },
    { k: "rank", g: "By headings", name: "Rank", say: "Ranks", find: "rank order position place largest best rang classement puesto posicion", parts: [{ k: "mine", name: "The figure", row: 1 }, { k: "col", name: "Among", join: "among", from: 0 }, { k: "pick", name: "In which order", list: [[0, "with the largest first", "Largest"], [1, "with the smallest first", "Smallest"]] }] },
    { k: "work", g: "By headings", name: "Working days between", say: "Counts the working days from", end: "(both counted)", find: "networkdays business weekdays dates jours ouvres laborables habiles", parts: [{ k: "mine", name: "The first date", row: 1 }, { k: "mine", name: "The last date", join: "until", row: 1 }] },
    { k: "math", g: "By headings", room: 1, name: "Multiply, add, subtract or divide", say: "Works out", parts: [{ k: "mine", name: "The first figure", row: 1 }, { k: "pick", name: "What to do", list: SIGNS }, { k: "val", name: "The second figure", row: 1 }] },
    { k: "sum", g: "Figures", name: "Add up", say: "Adds up", parts: CELLS },
    { k: "avg", g: "Figures", name: "Average", say: "Averages", parts: CELLS },
    { k: "count", g: "Figures", name: "Count", say: "Counts the figures in", parts: CELLS },
    { k: "min", g: "Figures", name: "Smallest", say: "Shows the smallest of", parts: CELLS },
    { k: "max", g: "Figures", name: "Largest", say: "Shows the largest of", parts: CELLS },
    { k: "round", g: "Figures", name: "Round a figure", say: "Rounds", parts: [{ k: "cell", name: "The figure" }, { k: "pick", name: "Decimals", list: [[0, "to a whole number", "0"], [1, "to 1 decimal", "1"], [2, "to 2 decimals", "2"]] }] },
    { k: "if", g: "Choices", name: "If \u2026 then", say: "If", parts: [{ k: "cell", name: "This cell", row: 1 }, { k: "pick", name: "Compared", list: CMP }, { k: "val", name: "With", row: 1, of: 0 }, { k: "val", name: "Then show", join: "then show", row: 1 }, { k: "val", name: "Else show", join: "else show", row: 1 }] },
    { k: "join", g: "Words", name: "Join words", say: "Joins", parts: [{ k: "cell", name: "The first words" }, { k: "pick", name: "Between them", list: SEPS }, { k: "cell", name: "The second words", join: "and" }] },
    { k: "part", g: "Words", name: "A part of words", say: "Shows", parts: [{ k: "pick", name: "Which part", list: [["LEFT", "the first", "Start"], ["RIGHT", "the last", "End"]] }, { k: "num", name: "How many letters" }, { k: "cell", name: "The words", join: "letters of" }] },
    { k: "today", g: "Dates", name: "Today", say: "Shows today\u2019s date", parts: [] },
    { k: "days", g: "Dates", name: "Days between", say: "Counts the days from", parts: [{ k: "cell", name: "The first date" }, { k: "cell", name: "The second date", join: "until" }] },
    { k: "month", g: "Dates", name: "Month of", say: "Shows the month of", parts: [{ k: "cell", name: "The date" }] },
    { k: "look", g: "Cells", name: "Look at another cell", say: "Shows what is in", parts: [{ k: "cell", name: "The cell" }] }
  ];
  function cardOf(k) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].k === k) return CARDS[i]; return null; }
  function quote(t) { return '"' + String(t).replace(/"/g, '""') + '"'; }
  function termOf(x) {
    if (!x) return null;
    if (x.k === "ref") return refSay(x); if (x.k === "far") return farSay(x); if (x.k === "rng") return refSay(x.a) + ":" + refSay(x.b);
    if (x.k === "n") return numSay(x.v); if (x.k === "neg" && x.a.k === "n") return "-" + numSay(x.a.v); if (x.k === "s") return quote(x.v);
    return null;
  }
  function pkTerm(typed) {
    var t = String(typed == null ? "" : typed).trim(), x; if (!t) return "";
    if (/^\$?[A-Za-z]{1,3}\$?[1-9][0-9]{0,6}(:\$?[A-Za-z]{1,3}\$?[1-9][0-9]{0,6})?$/.test(t) || isAll(t)) return t.toUpperCase();
    if (/^'.+\]$/.test(t)) { x = farHome("=" + t).slice(1); if (isFar(x)) return x; }
    x = tnum(t); return x && !x.pct ? numSay(x.v) : quote(t.slice(0, limits().cell));
  }
  function isAll(term) { return typeof term === "string" && /^(\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3}|\$?[1-9][0-9]{0,6}:\$?[1-9][0-9]{0,6})$/.test(term); }      // whole columns or whole rows (step WC1)
  function isFar(term) { return typeof term === "string" && /^'#[a-z0-9]{4,12}'\[[a-z0-9_]{1,40}\]$/.test(term); }
  function isCol(x) { return !!x && (x.k === "rng" || x.k === "far"); }      // a whole column: of this sheet, or of another data source
  function pkShown(term) { term = String(term == null ? "" : term); return /^".*"$/.test(term) ? term.slice(1, -1).replace(/""/g, '"') : isFar(term) ? farSpoken("=" + term).slice(1) : term; }
  function inList(list, v) { return list.some(function (o) { return o[0] === v; }); }
  // ---- a condition as SUMIFS looks for it, and back (step FS1): "North", ">5", ">"&F2; words that hold * or ? are looked for as they
  // are written, and a formula typed by hand whose * stands for any letters is no sentence of a card: it stays the reader's own
  function lit(t) { var x = tnum(t); return x && !x.pct ? numSay(x.v) : quote(t); }
  function critOf(x) {
    if (x.k === "op" && x.o === "&" && x.a.k === "s" && x.b.k === "ref" && inList(OPS, x.a.v)) return [x.a.v, refSay(x.b)];
    if (x.k !== "s") return isCol(x) || termOf(x) === null ? null : ["=", termOf(x)];
    var m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(x.v), op = m[1] || "=", t = m[2]; if (op === "=" || op === "<>") { if (/[*?]/.test(t.replace(/~[*?]/g, ""))) return null; t = t.replace(/~([*?])/g, "$1"); }
    return [op, lit(t)];
  }
  function critSay(op, v) {
    var words = /^"/.test(v), ref = !words && /^\$?[A-Z]/.test(v), t = pkShown(v), safe = words && (op === "=" || op === "<>") ? t.replace(/[*?]/g, "~$&") : t;
    if (ref) return op === "=" ? v : quote(op) + "&" + v; if (op !== "=") return quote(op + safe);
    return !words ? v : quote((/^[<>=]/.test(t) ? "=" : "") + safe);
  }
  // the conditions of a formula's arguments from `i` on as the values of a card's parts, else null
  function condsOf(a, i) {
    var out = [], c, d, vals = [];
    if ((a.length - i) % 2 || a.length <= i) return null;
    for (; i < a.length; i += 2) { c = isCol(a[i]) ? critOf(a[i + 1]) : null; if (!c) return null; d = out[out.length - 1]; if (d && d[0] === termOf(a[i]) && d[1] === ">=" && c[0] === "<=") { d[1] = "~"; d[3] = c[1]; } else out.push([termOf(a[i]), c[0], c[1], null]); }
    if (out.length > 2) return null; out.forEach(function (x) { vals = vals.concat(x); }); while (vals.length < 8) vals.push(null); return vals;
  }
  function condsSay(v, i) { var l = []; [i, i + 4].forEach(function (k) { if (v[k] == null) return; if (v[k + 1] === "~") l.push(v[k], critSay(">=", v[k + 2]), v[k], critSay("<=", v[k + 3])); else l.push(v[k], critSay(v[k + 1], v[k + 2])); }); return l; }
  var IFS = { SUMIF: "sumif", AVERAGEIF: "avgif", COUNTIF: "countif", SUMIFS: "sumif", AVERAGEIFS: "avgif", COUNTIFS: "countif", MAXIFS: "maxif", MINIFS: "minif" };
  // the sentences by headings read from a formula's tree (step FS1), else null
  function byHeads(x, a, T) {
    var is = function (i, k) { return !!a[i] && (a[i].k === k || (k === "rng" && a[i].k === "far")); }, k = x.k === "fn" ? IFS[x.n] : null, v, y, i, part = function (r, c) { return refSay({ all: r.a.all, r: r.a.r, c: c, ar: r.a.ar, ac: r.a.ac }) + ":" + refSay({ all: r.b.all, r: r.b.r, c: c, ar: r.b.ar, ac: r.b.ac }); };
    if (x.k === "op" && x.o === "/" && x.a.k === "ref" && x.b.k === "fn" && x.b.n === "SUM" && x.b.args.length === 1 && isCol(x.b.args[0])) return { k: "share", vals: [termOf(x.a), termOf(x.b.args[0])] };
    if (x.k !== "fn") return null;
    if (x.n === "XLOOKUP" && (a.length === 3 || (a.length === 4 && T[3] && !is(3, "rng"))) && T[0] && !is(0, "rng") && is(1, "rng") && is(2, "rng")) return { k: "find", vals: [T[2], T[1], T[0], a.length > 3 ? T[3] : null] };
    // the older ways to write the same look-up open as its sentence too: the exact VLOOKUP, INDEX with an exact MATCH, either in an IFERROR
    y = x.n === "IFERROR" && a.length === 2 && T[1] && !is(1, "rng") ? x.args[0] : x;
    if (y.k === "fn" && y.n === "VLOOKUP" && y.args.length === 4 && termOf(y.args[0]) && y.args[0].k !== "rng" && y.args[1].k === "rng" && y.args[2].k === "n" && ((y.args[3].k === "b" || y.args[3].k === "n") && !y.args[3].v)) {
      v = y.args[1]; if (v.a.all === "row") return null; i = Math.min(v.a.c, v.b.c) + y.args[2].v - 1; if (y.args[2].v >= 1 && i <= Math.max(v.a.c, v.b.c)) return { k: "find", vals: [part(v, i), part(v, Math.min(v.a.c, v.b.c)), termOf(y.args[0]), y === x ? null : T[1]] };
    }
    if (y.k === "fn" && y.n === "INDEX" && y.args.length === 2 && isCol(y.args[0]) && y.args[1].k === "fn" && y.args[1].n === "MATCH" && (v = y.args[1].args).length === 3 && isCol(v[1]) && v[2].k === "n" && !v[2].v && termOf(v[0]) && !isCol(v[0])) return { k: "find", vals: [termOf(y.args[0]), termOf(v[1]), termOf(v[0]), y === x ? null : T[1]] };
    if (k && /S$/.test(x.n)) { v = condsOf(a, k === "countif" ? 0 : 1); return !v || (k !== "countif" && !is(0, "rng")) ? null : { k: k, vals: k === "countif" ? v : [T[0]].concat(v) }; }
    if (k) { v = is(0, "rng") && a.length === (k === "countif" ? 2 : 3) && (k === "countif" || is(2, "rng")) ? condsOf(a.slice(0, 2), 0) : null; return v ? { k: k, vals: k === "countif" ? v : [T[2]].concat(v) } : null; }
    if (x.n === "IFERROR" && a.length === 2 && is(1, "s") && !a[1].v && is(0, "op") && a[0].o === "-" && a[0].b.k === "n" && a[0].b.v === 1) { y = a[0].a; if (y.k === "op" && y.o === "/" && y.a.k === "ref" && y.b.k === "ref" && above(termOf(y.a)) === termOf(y.b)) return { k: "grow", vals: [termOf(y.a)] }; }
    if (x.n === "SUM" && a.length === 1 && a[0].k === "rng" && !a[0].a.all && a[0].a.ar && !a[0].b.ar && a[0].a.c === a[0].b.c) return { k: "run", vals: [T[0]] };
    if (x.n === "NETWORKDAYS" && a.length === 2 && is(0, "ref") && T[1] && !is(1, "rng")) return { k: "work", vals: [T[0], T[1]] };
    if (x.n === "RANK" && (a.length === 2 || (a.length === 3 && is(2, "n") && inList(cardOf("rank").parts[2].list, a[2].v))) && is(0, "ref") && is(1, "rng")) return { k: "rank", vals: [T[0], T[1], a.length > 2 ? a[2].v : 0] };
    return null;
  }
  function above(cell) { return fmShift("=" + cell, -1, 0).slice(1); }
  function pkAsked(q, v) { return !q.on || (q.on.length > 1 ? v[q.on[0]] === q.on[1] : v[q.on[0]] != null); }
  // one heading's cells: which of a sheet's tables a part of a formula stands in, and under which heading
  function pkRef(term) { var T = fmLex("=" + term), n = T ? T.length : 0; return n === 1 && T[0].k === "ref" ? [T[0], T[0], false] : n === 3 && T[0].k === "ref" && T[2].k === "ref" ? [T[0], T[2], true] : null; }
  function pkHeading(term, tabs, r) {
    var p = pkRef(term), out = null; if (isFar(term)) { (tabs || []).forEach(function (q, i) { var k = q.far && term.indexOf("'#" + q.far + "'[") === 0 ? q.keys.indexOf(q.key(term.slice(q.far.length + 4, -1))) : -1; if (k >= 0) out = { tab: i, c: q.c0 + k }; }); return out; }
    if (!p || p[0].c !== p[1].c) return null; var a = p[0], b = p[1], c = a.c;      // (whole rows end in another column than they begin in: no heading's)
    (tabs || []).forEach(function (q, i) {
      if (out || q.far || c < q.c0 || c > q.c1) return;
      if (!p[2]) { if (a.r === r && !a.ar && r >= q.a && r <= q.b) out = { tab: i, c: c, mine: true }; return; }
      if (a.all) { out = { tab: i, c: c, all: true }; return; } if (a.r < q.a || b.r > q.b) return; out = { tab: i, c: c }; if (a.ar && !b.ar && a.r === q.a && b.r === r) out.run = true; else if (a.r !== q.a || b.r !== q.b) out.part = [a.r + 1, b.r + 1];
    });
    return out;
  }
  // a letter or a number pressed in the sheet, as a part of kind `k` takes it (point F388, decision 10024): a part that asks for this row's cell, or for a column from its first row down to this
  // one, means that column as a cell of it pressed says it (C2; C$2:C2, `a` the first row under its headings); a row's number cannot stand there (null: the part stays open). undefined: a
  // part that takes a whole column or row, named as it was pressed (step WC1)
  function pkLetter(k, all, c, r, a) { if (k === "col" || k === "cells") return undefined; return all !== "col" ? null : k === "run" ? pkColumn({ a: a, b: 0 }, c, "run", r) : colAZ(c) + (r + 1); }
  function pkColumn(q, c, k, r) { var C = colAZ(c); if (q.far) return farSay({ s: q.far, c: q.keys[c - q.c0] }); return k === "col" ? "$" + C + "$" + (q.a + 1) + ":$" + C + "$" + (q.b + 1) : k === "run" ? C + "$" + (q.a + 1) + ":" + C + (r + 1) : C + (r + 1); }
  function pkFixed(term) { var p = pkRef(term); if (!p) return term; var say = function (t) { return refSay({ all: t.all, r: t.r, c: t.c, ar: true, ac: true }); }; return p[2] ? say(p[0]) + ":" + say(p[1]) : say(p[0]); }
  function pkRead(text) {
    if (typeof text !== "string" || !/^=./.test(text)) return null;
    var x = fmTree(farHome(text)), a = x.args || [], T = a.map(termOf), is = function (i, k) { return !!a[i] && (a[i].k === k || (k === "rng" && a[i].k === "far")); }, P = function (k, vals) { return { k: k, vals: vals }; }, i;
    if (x.k === "ref") return P("look", [termOf(x)]);
    if ((i = byHeads(x, a, T))) return i;
    if (x.k === "op" && inList(SIGNS, x.o) && x.a.k === "ref" && termOf(x.b) && x.b.k !== "s" && !isCol(x.b)) return P("math", [termOf(x.a), x.o, termOf(x.b)]);
    if (x.k !== "fn") return null;
    for (i in ONE) if (ONE[i] === x.n && a.length === 1 && (is(0, "rng") || is(0, "ref"))) return P(i, [T[0]]);
    if (x.n === "ROUND" && a.length === 2 && is(0, "ref") && is(1, "n") && inList(cardOf("round").parts[1].list, a[1].v)) return P("round", [T[0], a[1].v]);
    if (x.n === "IF" && a.length === 3 && is(0, "op") && inList(CMP, a[0].o) && a[0].a.k === "ref" && termOf(a[0].b) && !isCol(a[0].b) && T[1] && T[2] && !is(1, "rng") && !is(2, "rng")) return P("if", [termOf(a[0].a), a[0].o, termOf(a[0].b), T[1], T[2]]);
    if (x.n === "CONCAT" && a.length === 3 && is(0, "ref") && is(1, "s") && inList(SEPS, a[1].v) && is(2, "ref")) return P("join", [T[0], a[1].v, T[2]]);
    if (x.n === "CONCAT" && a.length === 2 && is(0, "ref") && is(1, "ref")) return P("join", [T[0], "", T[1]]);
    if ((x.n === "LEFT" || x.n === "RIGHT") && a.length === 2 && is(0, "ref") && is(1, "n") && a[1].v >= 1 && a[1].v === Math.floor(a[1].v)) return P("part", [x.n, a[1].v, T[0]]);
    if (x.n === "TODAY" && !a.length) return P("today", []);
    if (x.n === "DAYS" && a.length === 2 && is(0, "ref") && is(1, "ref")) return P("days", [T[1], T[0]]);
    if (x.n === "MONTH" && a.length === 1 && is(0, "ref")) return P("month", [T[0]]);
    return null;
  }
  function pkFull(p) {
    var c = p && cardOf(p.k), v = p && Array.isArray(p.vals) ? p.vals : [];
    return !!c && c.parts.every(function (q, i) { return !pkAsked(q, v) || (q.k === "else" && v[i] === null) || (/^(col|run|mine)$/.test(q.k) && !(q.k === "mine" && q.join) ? (q.k === "col" && isFar(v[i])) || typeof v[i] === "string" && !!pkRef(v[i]) && pkRef(v[i])[2] === (q.k !== "mine") : q.k === "pick" ? inList(q.list, v[i]) : q.k === "num" ? typeof v[i] === "number" && v[i] >= 1 && v[i] <= 999 && v[i] === Math.floor(v[i]) : typeof v[i] === "string" && v[i] !== "" && (q.k !== "cell" || !/[:"]/.test(v[i])) && (q.k !== "mine" || !/^[^"]*:/.test(v[i]))); });
  }
  function pkWrite(p) {
    if (!pkFull(p)) return ""; var v = p.vals, k = p.k;
    var cs = /^(sum|avg|count|max|min)if$/.test(k) ? condsSay(v, k === "countif" ? 0 : 1) : null, fn = { sumif: "SUMIF", avgif: "AVERAGEIF", maxif: "MAXIF", minif: "MINIF" }[k] || "COUNTIF";
    var t = k === "find" ? "XLOOKUP(" + [v[2], v[1], v[0]].concat(v[3] == null ? [] : v[3]).join(",") + ")" : cs ? (cs.length === 2 && !/^m/.test(k) ? fn + "(" + cs.concat(k === "countif" ? [] : v[0]) : fn + "S(" + (k === "countif" ? [] : [v[0]]).concat(cs)) + ")"
      : k === "share" ? v[0] + "/SUM(" + v[1] + ")" : k === "grow" ? "IFERROR(" + v[0] + "/" + above(v[0]) + "-1,\"\")" : k === "run" ? "SUM(" + v[0] + ")" : k === "work" ? "NETWORKDAYS(" + v[0] + "," + v[1] + ")" : k === "rank" ? "RANK(" + v.slice(0, 3) + ")"
      : ONE[k] ? ONE[k] + "(" + v[0] + ")" : k === "round" ? "ROUND(" + v[0] + "," + v[1] + ")" : k === "if" ? "IF(" + v[0] + v[1] + v[2] + "," + v[3] + "," + v[4] + ")"
      : k === "join" ? (v[1] ? "CONCAT(" + v[0] + "," + quote(v[1]) + "," + v[2] + ")" : "CONCAT(" + v[0] + "," + v[2] + ")") : k === "part" ? v[0] + "(" + v[2] + "," + v[1] + ")"
      : k === "math" ? v[0] + v[1] + v[2] : k === "today" ? "TODAY()" : k === "days" ? "DAYS(" + v[1] + "," + v[0] + ")" : k === "month" ? "MONTH(" + v[0] + ")" : v[0];
    return ("=" + t).slice(0, limits().fm);
  }
  // how the answer of a formula is written, by the cells it reads (step FV2: money stays money): `nfAt(r, c)` the number format of a cell of the sheet; the money of a sum, a mean, a largest, a figure
  // brought, money times, plus or minus anything and money shared by what is none; null: no form of its own (a count, a rank, money by money)
  var FIRST = { SUM: 0, AVERAGE: 0, MIN: 0, MAX: 0, MEDIAN: 0, LARGE: 0, SMALL: 0, SUBTOTAL: 1, ROUND: 0, ROUNDUP: 0, ROUNDDOWN: 0, INT: 0, ABS: 0, IFERROR: 0, IFNA: 0, SUMIFS: 0, AVERAGEIFS: 0, MAXIFS: 0, MINIFS: 0, SUMIF: 2, AVERAGEIF: 2, XLOOKUP: 2, INDEX: 0, IF: 1, AGGREGATE: 2, MINA: 0, MAXA: 0, AVERAGEA: 0, TRIMMEAN: 0, OFFSET: 0, "CEILING.MATH": 0, "FLOOR.MATH": 0 };
  function pkForm(text, nfAt) {
    var of = function (x) {
      if (!x) return null; var a, b, i; if (x.k === "ref" || x.k === "rng") { a = x.k === "ref" ? x : x.a; b = nfAt(a.all === "col" ? 1 : a.r, a.c); return b && /^(cur|acc)$/.test(b.k) ? b : null; } if (x.k === "neg") return of(x.a);
      if (x.k === "op") { a = of(x.a); b = of(x.b); return x.o === "/" ? (b ? null : a) : /^[*+-]$/.test(x.o) ? a || b : null; }
      if (x.k !== "fn" || !Object.prototype.hasOwnProperty.call(FIRST, x.n)) return null; i = FIRST[x.n]; return of(x.args[i] || (/^(SUMIF|AVERAGEIF)$/.test(x.n) ? x.args[0] : null)); };
    return typeof text === "string" && /^=./.test(text) ? of(fmTree(farHome(text))) : null;
  }
  // the words of one part of a sentence, for the card's chips and for a sentence said whole: [[words, true: the reader's own], ...]; null: nothing to say. `x`: its line of `told`, `y`: its heading, `name`: that heading's words
  function pkWords(q, v, x, y, name) {
    if (v === '""') return [["an empty cell"]]; if (!y && isFar(v)) { var p0 = F.farPast(v); return p0 ? [[p0.head + " \u00b7 " + p0.name, true]] : [["a column that is gone"]]; }      // by its last names (step FS2)
    if (y && (y.mine || q.k !== "cell")) return (y.mine ? [["this row\u2019s"]] : y.all ? [["all of"]] : []).concat([[name, true]]);
    return !x.v ? null : [[q.k === "cells" ? v.replace(/\$/g, "") : /^[$A-Z]+\d*[$:]/.test(v) ? x.v.replace(/\$/g, "") : x.v, true]];
  }
  // a part that is cells is one chip where a card is its sentence alone: what `told` says of its two ends goes with it
  function pkShort(p) { var c = cardOf(p.k), q = function (y) { return y && y.i != null && c.parts[y.i].k === "cells"; }; return pkTold(p).filter(function (x, j, l) { return !((q(l[j - 1]) && x.t) || (q(x) && q(l[j - 2]))); }); }
  // a formula said whole (step FV2): the sentence of its card, as the card says it, of row `r` and the tables `tabs` (`name(t, c)`: a heading's words); null: no card says it
  function pkSentence(text, tabs, r, name) {
    var p = pkRead(text), c = p && cardOf(p.k), out = []; if (!p || !pkFull(p)) return null;
    pkShort(p).forEach(function (x) { if (x.i == null || x.t) { out.push([x.t]); return; } var v = p.vals[x.i], y = typeof v === "string" ? pkHeading(v, tabs, r) : null; out = out.concat(pkWords(c.parts[x.i], v, x, y, y && name(tabs[y.tab], y.c)) || []); }); return out;
  }
  function pkTold(p) {
    var c = p && cardOf(p.k), v = p && Array.isArray(p.vals) ? p.vals : [], out = []; if (!c) return out;
    out.push({ t: c.say });
    c.parts.forEach(function (q, i) {
      var x = v[i]; if (!pkAsked(q, v) || (q.k === "else" && x === null)) return; if (q.join) out.push({ t: q.join });
      if (x == null || x === "") { out.push({ v: "\u2026", i: i }); return; }
      if (q.k === "pick") { var o = q.list.filter(function (y) { return y[0] === x; })[0]; out.push({ t: o ? o[1] : "\u2026", i: i }); return; }
      var m = q.k === "cells" && !isAll(x) ? /^([^:]+):([^:]+)$/.exec(x) : null;
      if (m) { out.push({ v: m[1], i: i }); out.push({ t: "to" }); out.push({ v: m[2], i: i }); } else out.push({ v: q.k === "num" ? String(x) : pkShown(x), i: i });
    });
    if (c.end) out.push({ t: c.end });
    return out;
  }
  // (step R-Form-2, F451) whether the formula of row `r` can be written into the rows `r0` to `last` of a table, each with its own cells: null, or the first row that would be wrong { r, at: the cell over the data it would
  // read, far: that cell of another sheet by its name; neither where it would name none }. `a`: the first row of the data. Refused only where something wrong would be written: a cell that leaves the sheet, or one over the
  // data that goes with its row and makes the answer an error (it is none with a figure there, with nothing, or with what another row of the data holds), or whose figure or tick is reckoned with (another answer comes where its
  // digits are letters). An empty cell reads as empty, words that do no harm stay allowed, and so does a formula that guards its first row by itself; the row in hand is asked as every other.
  // `o`: { words(r, c): what the cell says once the column is filled, figure(words), ask(text, r, cells): the answer { v } in row r with the words of `cells` [[r, c, words]] standing there, next(r): the first row from r
  // on that is written, own: whose sheet it is }
  var LETTER = 0xe000;      // a figure's digits, and the letters of a tick, as letters of nobody's: as long, in the same places, read back in the answer
  function pkRise(text, r, r0, last, a, o) {
    var gone = function (t) { return t.split("#REF!").length; }, x, i, y, c, t, R, N, b, up, had, got, T, q, w, lit = function (v) { return String(v).replace(/^\s*(TRUE|FALSE)\s*$/i.test(v) ? /[a-z]/gi : /\d/g, function (d) { return String.fromCharCode(LETTER + d.charCodeAt(0)); }); };
    var plain = function (v) { return typeof v === "string" ? v.replace(/[\ue000-\ue07f]/g, function (d) { return String.fromCharCode(d.charCodeAt(0) - LETTER); }) : v; }, wrong = function (v) { return !!(v && v.e); };
    // what could stand there and make no error: nothing, a figure, or another row's word of that column, never what row x holds itself, for `=IF(A2=A1,"",B2*2)` would be tried on another path
    var other = function (c) { var own = o.words(x, c), y, w; for (y = a; y <= last && y < a + 200; y++) { w = o.words(y, c); if (w !== own && String(w).trim()) return w; } return null; };
    var ways = function (l) { return [function () { return ""; }, function (z) { return o.words(x, z[1]) === "1" ? "3" : "1"; }, function (z) { return other(z[1]); }].some(function (to) { var n = 0, k = l.map(function (z) { var w = to(z); if (w === null || w === o.words(x, z[1])) return z; n++; return [z[0], z[1], w]; }); return n > 0 && !wrong(o.ask(t, x, k).v); }); };
    var said = function (l) { var g = o.ask(t, x, l.map(function (z) { return [z[0], z[1], lit(z[2])]; })).v; return wrong(g) ? wrong(got) && g.e === got.e : plain(g) === got; };
    for (x = r0; x >= 0 && x <= last; x = o.next ? o.next(x + 1) : x + 1) {
      t = F.shift(text, x - r, 0); if (gone(t) > gone(text)) return { r: x, at: null }; R = pkRefs(t); N = pkRefs(F.shift(text, x - r + 1, 0)); up = []; had = {};
      for (i = 0; i < R.length; i++) {
        b = R[i].box; if (!N[i] || b.r0 >= a || b.r0 === N[i].box.r0) continue;
        for (y = b.r0; y <= Math.min(b.r1, a - 1); y++) for (c = b.c0; c <= Math.min(b.c1, b.c0 + 99); c++) if (!had[y + "," + c]) { had[y + "," + c] = 1; up.push([y, c, String(o.words(y, c))]); }
      }
      if (up.length) {
        got = o.ask(t, x, up).v; q = null; if (wrong(got)) { if (ways(up)) q = up.filter(function (z) { return ways([z]); })[0] || up[0]; }
        else { w = up.filter(function (z) { return z[2].trim() && o.figure(z[2]); }); if (w.length && !said(w)) q = w.filter(function (z) { return !said([z]); })[0] || w[0]; }
        if (q) return { r: x, at: [q[0], q[1]] };
      }
      if (x === r0 && x < r) {      // the heading row of another sheet
        T = fmLex(t) || []; for (i = 0; i < T.length; i++) if (T[i].k === "far" && T[i].p && !T[i].p.a.all && !T[i].p.a.ar && T[i].p.a.r === 0 && wrong(o.ask(t, x).v)) {
          y = t.slice(T[i].a, T[i].b); if (["1", '""', F.shift("=" + y, 1, 0).slice(1)].some(function (z) { return !wrong(o.ask(t.slice(0, T[i].a) + z + t.slice(T[i].b), x).v); })) return { r: x, at: null, far: F.spoken("=" + y, o.own).slice(1) };
        }
      }
      if (!up.length) return null;
    }
    return null;
  }
  // `n`, `m`: the table's size, so whole columns and rows end where it does (left out: far past its end)
  function pkRefs(text, n1, m1) {
    var T = typeof text === "string" && /^=/.test(text) ? fmLex(text) : null, out = [], seen = {}, n = 0, i = 0; if (!T) return out;
    while (i < T.length) {
      var t = T[i]; if (t.k !== "ref" || (i > 0 && T[i - 1].k === "op" && T[i - 1].v === "!")) { i++; continue; }
      var rng = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref", e = rng ? T[i + 2] : t;
      var box = { r0: Math.min(t.r, e.r), r1: Math.max(t.r, e.r), c0: Math.min(t.c, e.c), c1: Math.max(t.c, e.c) }; if (t.all && n1 > 0) { box.r1 = Math.min(box.r1, n1 - 1); box.c1 = Math.min(box.c1, m1 - 1); } var key = [box.r0, box.r1, box.c0, box.c1].join();
      if (seen[key] == null) seen[key] = n++ % 4;
      out.push({ a: t.a, b: e.b, box: box, n: seen[key] }); i += rng ? 3 : 1;
    }
    return out;
  }
  var WHY = { "#REF!": "It points to a cell that is not there.", "#DIV/0!": "It divides by nought.", "#NAME?": "It uses a name the sheet does not know.", "#VALUE!": "It needs a figure and found words.",
    "#N/A": "Nothing was found.", "#NUM!": "Its figure is too large, or cannot be worked out.", "#CYCLE!": "It points back at itself.", "#ERROR!": "It cannot be read: check its brackets and commas.",
    "#SPILL!": "Something is in the way of its answer.", "#CALC!": "Its answer holds nothing." };
  var ABOUT = {
    SUM: "Adds figures up", AVERAGE: "The average of figures", MIN: "The smallest figure", MAX: "The largest figure", COUNT: "How many figures", COUNTA: "How many cells are not empty",
    IF: "One answer if a test holds, another if not", AND: "Yes when every test holds", OR: "Yes when one test holds", ROUND: "A figure rounded", ABS: "A figure without its sign",
    SUMIF: "Adds up the figures that pass a test", COUNTIF: "Counts the cells that pass a test", AVERAGEIF: "The average of the figures that pass a test", IFERROR: "Another answer where a formula fails",
    VLOOKUP: "Finds a value in a table\u2019s first column and gives its row\u2019s", XLOOKUP: "Finds a value in one line and gives the one beside it", INDEX: "The cell at a row and a column of a range", MATCH: "Where a value stands in a line",
    TEXT: "A figure or a date written a given way", CONCAT: "Words joined", LEFT: "The first letters", RIGHT: "The last letters", MID: "Letters from the middle", LEN: "How many letters", TODAY: "Today\u2019s date", DATE: "A date from a year, a month and a day",
    ROUNDUP: "A figure rounded up", ROUNDDOWN: "A figure rounded down", INT: "The whole number below a figure", MOD: "What is left after dividing", POWER: "A figure raised to a power", SQRT: "The square root",
    MEDIAN: "The middle figure", PRODUCT: "Figures multiplied", COUNTBLANK: "How many cells are empty", NOT: "Yes where a test does not hold", IFS: "The answer of the first test that holds",
    ISBLANK: "Whether a cell is empty", ISNUMBER: "Whether a cell holds a figure", ISTEXT: "Whether a cell holds words", TRIM: "Words without spare spaces", UPPER: "Words in capitals", LOWER: "Words in small letters",
    PROPER: "Words with a capital first letter each", SUBSTITUTE: "Words with some replaced", FIND: "Where words stand inside others", VALUE: "Words read as a figure", TEXTJOIN: "Words joined with something between",
    YEAR: "The year of a date", MONTH: "The month of a date", DAY: "The day of a date", WEEKDAY: "The day of the week as a number", DAYS: "The days between two dates",
    DATEDIF: "The days, months or years between two dates", EDATE: "A date so many months on", EOMONTH: "The last day of a month",
    SUMIFS: "Adds up the figures of the rows that pass every test", COUNTIFS: "Counts the rows that pass every test", AVERAGEIFS: "The average of the figures of the rows that pass every test", RANK: "The place of a figure among others",
    MAXIFS: "The largest figure of the rows that pass every test", MINIFS: "The smallest figure of the rows that pass every test", SUMPRODUCT: "Multiplies columns row by row and adds it all up",
    SUBTOTAL: "A sum (9), an average (1) or a count (2) of the rows that show", LARGE: "The second, third or further largest figure", SMALL: "The second, third or further smallest figure",
    PERCENTILE: "The figure under which a share of them lies, worked out between two where it falls between", QUARTILE: "The figure under which one, two or three quarters lie", MODE: "The figure met most often",
    STDEV: "How far figures spread round their average, of a sample", STDEVP: "How far figures spread round their average, of all there are", "STDEV.S": "The same as STDEV: of a sample",
    "STDEV.P": "The same as STDEVP: of all there are", VAR: "The spread of figures squared, of a sample", VARP: "The spread of figures squared, of all there are",
    "VAR.S": "The same as VAR: of a sample", "VAR.P": "The same as VARP: of all there are", GEOMEAN: "The average of growth rates: figures multiplied, then their root",
    IFNA: "Another answer where nothing was found", SWITCH: "The answer that goes with a value, from a list of pairs", CHOOSE: "The first, second or further answer, by a number",
    XOR: "Yes when an odd number of tests hold", ISERROR: "Whether a cell holds an error", ISNA: "Whether a formula found nothing",
    ISEVEN: "Whether a whole number is even", ISODD: "Whether a whole number is odd", NA: "Says that there is no value",
    HLOOKUP: "Finds a value in a table\u2019s first row and gives one under it", LOOKUP: "Finds the nearest value no larger, in a line in order", ROW: "The number of a row",
    COLUMN: "The number of a column", ROWS: "How many rows a range has", COLUMNS: "How many columns a range has",
    CEILING: "Up to the next multiple; below zero it goes toward zero, unless the multiple is below zero too", FLOOR: "Down to the multiple below; below zero it goes away from zero, unless the multiple is below zero too", MROUND: "To the nearest multiple, a half going up",
    TRUNC: "A figure cut off after its point, never rounded", SIGN: "1 above zero, -1 below, 0 for zero", EVEN: "The next even number, away from zero",
    ODD: "The next odd number, away from zero", EXP: "The number e raised to a power", LN: "The natural logarithm",
    LOG: "The logarithm to a base, 10 when none is given", LOG10: "The logarithm to base 10", PI: "The number pi",
    SEARCH: "Where words stand inside others, capitals or not; * and ? stand for any letters", REPLACE: "Letters at a place exchanged for others", EXACT: "Whether words are the very same, capitals too",
    REPT: "Words repeated so many times", CHAR: "The letter of a code from 1 to 255", CODE: "The code of the first letter",
    CLEAN: "Words without signs that cannot be seen", TEXTBEFORE: "The words before a sign", TEXTAFTER: "The words after a sign",
    NUMBERVALUE: "Words read as a figure, with the decimal sign you say", NOW: "Today\u2019s date and the time now", TIME: "A time from hours, minutes and seconds: a part of a day, 0.5 at noon, until the cell is written as a time",
    HOUR: "The hour of a time", MINUTE: "The minutes of a time", SECOND: "The seconds of a time",
    WEEKNUM: "The week of the year; weeks begin on Sunday, with 2 on Monday", ISOWEEKNUM: "The week of the year as Europe counts it: from Monday, week 1 holds the first Thursday", WORKDAY: "The date so many working days on, holidays left out",
    NETWORKDAYS: "How many working days from one date to another, both counted", PMT: "What a loan costs each period; money you pay is below zero", PV: "What payments to come are worth today",
    FV: "What savings grow to", NPER: "How many payments until a loan is paid", RATE: "The interest rate of a loan, for one period",
    NPV: "What a row of amounts is worth today, the first one a period from now", IRR: "The return for each period of an investment, from what is paid and what comes back",
    XMATCH: "Where a value stands in a line, from its first cell or from its last", OFFSET: "The cells so many rows down and columns across from a cell; below zero goes up or to the left", INDIRECT: "The cell whose address is written in words, here or on another tab of this data source",
    ADDRESS: "The address of a cell in words, from its row and column numbers", AREAS: "How many separate blocks of cells are named", FORMULATEXT: "The formula of a cell, in words",
    HYPERLINK: "Words that open a web page or an email when pressed",
    AVERAGEA: "The average where words count as 0 and yes as 1; a whole column's heading counts as 0 too", MAXA: "The largest figure where words count as 0 and yes as 1; a whole column's heading counts as 0 too", MINA: "The smallest figure where words count as 0 and yes as 1; a whole column's heading counts as 0 too",
    STDEVA: "How far figures spread round their average, words as 0 and yes as 1, of a sample; a whole column's heading counts as 0 too", VARA: "The spread of figures squared, words as 0 and yes as 1, of a sample; a whole column's heading counts as 0 too", "MODE.SNGL": "The same as MODE, under its later name",
    "RANK.EQ": "The same as RANK, under its later name", "RANK.AVG": "The place of a figure among others; equal ones share the middle of their places", "PERCENTILE.INC": "The same as PERCENTILE, under its later name",
    "PERCENTILE.EXC": "The figure under which a share of them lies, the smallest and the largest never reached", "QUARTILE.INC": "The same as QUARTILE, under its later name", "QUARTILE.EXC": "The figure under which one, two or three quarters lie, the ends never reached",
    PERCENTRANK: "Which share of the figures lies under one, from 0 to 1", "PERCENTRANK.INC": "The same as PERCENTRANK, under its later name", "PERCENTRANK.EXC": "Which share of the figures lies under one, never quite 0 nor 1",
    CORREL: "How closely two columns move together: 1 fully, 0 not at all, -1 the other way", PEARSON: "The same as CORREL, under its older name", RSQ: "How much of one column the other explains, from 0 to 1",
    SLOPE: "How much one column rises when the other rises by 1", INTERCEPT: "What one column would be where the other is 0, on the line nearest to both", STEYX: "How far the figures lie from the line nearest to them",
    FORECAST: "What to expect at a new figure, by the straight line through what is known", "FORECAST.LINEAR": "The same as FORECAST, under its later name", "COVARIANCE.P": "How two columns vary together, of all there are",
    "COVARIANCE.S": "How two columns vary together, of a sample", COVAR: "The same as COVARIANCE.P, under its older name", TRIMMEAN: "The average without the largest and the smallest figures",
    HARMEAN: "The average of speeds and prices per unit: the count over the sum of 1 over each", AVEDEV: "How far figures lie from their average, on average", DEVSQ: "The distances from the average squared and added up",
    SKEW: "Whether figures reach further above their average (over 0) or below it (under 0)", KURT: "Whether figures have more far ones than the bell curve (over 0) or fewer (under 0)", STANDARDIZE: "How many spreads a figure lies from the average",
    "NORM.DIST": "The chance of a figure or less, on the bell curve", NORMDIST: "The same as NORM.DIST, under its older name", "NORM.INV": "The figure that so large a share stays under, on the bell curve",
    NORMINV: "The same as NORM.INV, under its older name", "NORM.S.DIST": "The bell curve round 0 with a spread of 1: the chance of a figure or less", NORMSDIST: "The same as NORM.S.DIST with TRUE, under its older name",
    "NORM.S.INV": "The bell curve round 0 with a spread of 1: the figure that so large a share stays under", NORMSINV: "The same as NORM.S.INV, under its older name", "CONFIDENCE.NORM": "How far the true average may lie from a sample\u2019s, on either side",
    CONFIDENCE: "The same as CONFIDENCE.NORM, under its older name", "BINOM.DIST": "The chance of so many hits in a number of tries", BINOMDIST: "The same as BINOM.DIST, under its older name",
    "POISSON.DIST": "The chance of so many events in a time that usually sees a given number", POISSON: "The same as POISSON.DIST, under its older name",
    DATEVALUE: "Words read as a date", TIMEVALUE: "Words read as a time: a part of a day, 0.5 at noon", DAYS360: "The days between two dates in a year of twelve months of thirty days",
    YEARFRAC: "The years between two dates, with the part of one left over", "NETWORKDAYS.INTL": "How many working days from one date to another, with the free days of the week you say", "WORKDAY.INTL": "The date so many working days on, with the free days of the week you say",
    IPMT: "The interest in one payment of a loan", PPMT: "The part of one payment that pays a loan back", CUMIPMT: "The interest of several payments together",
    CUMPRINC: "What several payments pay back of a loan together", SLN: "What a thing loses in worth each year, the same every year", SYD: "What a thing loses in worth in a year, more in the first years",
    DB: "What a thing loses in worth in a year, a fixed share of what is left", DDB: "What a thing loses in worth in a year, at twice the even pace", VDB: "What a thing loses in worth between two moments, at twice the even pace until that is less",
    EFFECT: "What a yearly rate really comes to when interest is added several times a year", NOMINAL: "The yearly rate named, from what it really comes to", XNPV: "What amounts on given dates are worth on the first of them",
    XIRR: "The yearly return of amounts paid and received on given dates", MIRR: "The return for each period, with one rate for what is borrowed and one for what is put back to work", RRI: "The growth for each period that leads from one amount to another",
    PDURATION: "How many periods until an amount has grown to another", FVSCHEDULE: "What an amount grows to at a rate that changes", DOLLARDE: "A price in parts, such as 1.02 for 1 and 2/16, as a plain figure",
    DOLLARFR: "A plain figure as a price in parts, such as 1.02 for 1 and 2/16",
    RAND: "A figure by chance from 0 to 1; a new one each time a cell of the sheet changes", RANDBETWEEN: "A whole number by chance between two; a new one each time a cell of the sheet changes", SUMSQ: "Figures squared and added up",
    SUMXMY2: "The differences of two columns, squared and added up", SUMX2MY2: "The squares of one column less those of another, added up", SUMX2PY2: "The squares of two columns, added up",
    SERIESSUM: "A row of powers of one figure, each with its own factor, added up", QUOTIENT: "How many whole times one figure goes into another", GCD: "The largest whole number that divides them all",
    LCM: "The smallest whole number they all divide", FACT: "1 times 2 times 3 and so on up to a number", COMBIN: "In how many ways a few can be chosen from many",
    COMBINA: "In how many ways a few can be chosen when one may come again", PERMUT: "In how many orders a few can be chosen from many", AGGREGATE: "A sum, an average or a rank that passes errors and hidden rows by",
    "CEILING.MATH": "Up to the next multiple; below zero toward zero", "FLOOR.MATH": "Down to the multiple below; below zero away from zero", ROMAN: "A number in Roman numerals",
    ARABIC: "Roman numerals as a number", BASE: "A number written with other digits, such as 2 or 16 of them", DECIMAL: "A number written with other digits read as a plain one",
    CONVERT: "A figure in another unit: miles to kilometres, pounds to kilograms", SIN: "The sine of an angle", COS: "The cosine of an angle",
    TAN: "The tangent of an angle", ASIN: "The angle whose sine this is", ACOS: "The angle whose cosine this is",
    ATAN: "The angle whose tangent this is", ATAN2: "The angle from the start to a point so far across and so far up", SINH: "The hyperbolic sine",
    COSH: "The hyperbolic cosine", TANH: "The hyperbolic tangent", RADIANS: "Degrees as radians, which SIN, COS and TAN take",
    DEGREES: "Radians as degrees", SQRTPI: "The square root of a figure times pi",
    CONCATENATE: "Words joined, one after the other", FIXED: "A figure rounded and written as words", DOLLAR: "A figure written as dollars, in words",
    T: "The words of a cell; nothing where it holds a figure", N: "The figure of a cell; 0 where it holds words, 1 for yes", UNICHAR: "The letter or sign of any number, such as 9733 for a star",
    UNICODE: "The number of the first letter or sign, of any script", VALUETOTEXT: "What a cell shows, as words, an error too", ARRAYTOTEXT: "What several cells show, in one line of words",
    REGEXTEST: "Whether words hold a pattern, such as three digits", REGEXEXTRACT: "The part of words that fits a pattern", REGEXREPLACE: "Words with what fits a pattern exchanged for others",
    ENCODEURL: "Words made fit for a web address",
    TRUE: "Says yes", FALSE: "Says no", ISERR: "Whether a cell holds an error other than not found",
    ISLOGICAL: "Whether a cell holds yes or no", ISNONTEXT: "Whether a cell holds anything but words", ISFORMULA: "Whether a cell holds a formula",
    ISREF: "Whether this names a cell", TYPE: "What a cell holds, as a number: 1 a figure, 2 words, 4 yes or no, 16 an error", "ERROR.TYPE": "Which error it is, as a number: 2 divided by zero, 7 not found",
    SHEET: "The number of a tab among the tabs of this data source", SHEETS: "How many tabs this data source has", CELL: "Something about a cell: its address, its row, its column, what it holds",
    DSUM: "Adds up a column for the rows that fit a small table of conditions", DCOUNT: "Counts the figures of the rows that fit a small table of conditions", DCOUNTA: "Counts the filled cells of the rows that fit a small table of conditions",
    DAVERAGE: "The average of a column for the rows that fit a small table of conditions", DMAX: "The largest figure of the rows that fit a small table of conditions", DMIN: "The smallest figure of the rows that fit a small table of conditions",
    DGET: "The one value of the row that fits a small table of conditions",
    FILTER: "The rows of a list that pass a test",
    SORT: "A list put in order",
    SORTBY: "A list put in order by other columns",
    UNIQUE: "Each value of a list once",
    SEQUENCE: "Numbers in a row: 1, 2, 3 and on",
    TRANSPOSE: "A list turned: its rows as columns",
    TAKE: "The first or the last rows of a list",
    DROP: "A list without its first or last rows",
    CHOOSECOLS: "Some columns of a list, in the order you say",
    CHOOSEROWS: "Some rows of a list, in the order you say",
    VSTACK: "Lists put one under the other",
    HSTACK: "Lists put side by side",
    TOCOL: "All cells of a range in one column",
    TOROW: "All cells of a range in one row",
    WRAPROWS: "A long line folded into rows of so many",
    WRAPCOLS: "A long line folded into columns of so many",
    EXPAND: "A list made larger, its new cells filled",
    TEXTSPLIT: "Words cut at a sign, each piece in its own cell",
    RANDARRAY: "Figures by chance, as many cells as you say",
    FREQUENCY: "How many figures fall in each range",
    "MODE.MULT": "Every figure that is met most often",
    MMULT: "Two tables of figures multiplied as matrices",
    TREND: "What to expect, by the straight line through what is known",
    GROWTH: "What to expect, by the curve of steady growth",
    LINEST: "The slope and the start of the straight line through figures",
    LET: "A formula with names of its own for its parts",
    LAMBDA: "A function of your own, made in the formula",
    MAP: "One answer for each cell, by a function of your own",
    REDUCE: "All cells brought down to one answer, step by step",
    SCAN: "A running answer: one after each cell",
    BYROW: "One answer for each row of a list",
    BYCOL: "One answer for each column of a list",
    MAKEARRAY: "A table worked out from the numbers of its rows and columns",
    ISOMITTED: "Whether a part of your own function was left out",
    GROUPBY: "A list grouped and added up, with its totals",
    PIVOTBY: "A list grouped down and across, with its totals",
    PERCENTOF: "Which share some figures are of all"
  };
  // one example of each (step FN1), as a table with its headings in row 1 would read it: A words, B and C figures, D and E dates, F on a list to look into, H holidays
  var EG = {
    SUM: "=SUM(B2:B9)", AVERAGE: "=AVERAGE(B2:B9)", MIN: "=MIN(B2:B9)", MAX: "=MAX(B2:B9)", COUNT: "=COUNT(B2:B9)", COUNTA: "=COUNTA(A2:A9)",
    IF: "=IF(B2>10,\"High\",\"Low\")", AND: "=AND(B2>1,C2>1)", OR: "=OR(B2>1,C2>1)", ROUND: "=ROUND(B2,1)", ABS: "=ABS(B2)", SUMIF: "=SUMIF(A2:A9,\"North\",B2:B9)",
    COUNTIF: "=COUNTIF(A2:A9,\"North\")", AVERAGEIF: "=AVERAGEIF(A2:A9,\"North\",B2:B9)", IFERROR: "=IFERROR(B2/C2,\"\")", VLOOKUP: "=VLOOKUP(A2,F2:H9,3,FALSE)", XLOOKUP: "=XLOOKUP(A2,F2:F9,G2:G9)", INDEX: "=INDEX(A2:C9,2,3)",
    MATCH: "=MATCH(A2,F2:F9,0)", TEXT: "=TEXT(B2,\"#,##0.0\")", CONCAT: "=CONCAT(A2,\" \",B2)", LEFT: "=LEFT(A2,3)", RIGHT: "=RIGHT(A2,3)", MID: "=MID(A2,2,3)",
    LEN: "=LEN(A2)", TODAY: "=TODAY()", DATE: "=DATE(2026,12,31)", ROUNDUP: "=ROUNDUP(B2,0)", ROUNDDOWN: "=ROUNDDOWN(B2,0)", INT: "=INT(B2)",
    MOD: "=MOD(B2,2)", POWER: "=POWER(B2,2)", SQRT: "=SQRT(B2)", MEDIAN: "=MEDIAN(B2:B9)", PRODUCT: "=PRODUCT(B2:D2)", COUNTBLANK: "=COUNTBLANK(B2:B9)",
    NOT: "=NOT(B2>10)", IFS: "=IFS(B2>20,\"High\",B2>10,\"Medium\",TRUE,\"Low\")", ISBLANK: "=ISBLANK(B2)", ISNUMBER: "=ISNUMBER(B2)", ISTEXT: "=ISTEXT(B2)", TRIM: "=TRIM(A2)",
    UPPER: "=UPPER(A2)", LOWER: "=LOWER(A2)", PROPER: "=PROPER(A2)", SUBSTITUTE: "=SUBSTITUTE(A2,\"-\",\" \")", FIND: "=FIND(\"-\",A2)", VALUE: "=VALUE(A2)",
    TEXTJOIN: "=TEXTJOIN(\", \",TRUE,A2:A9)", YEAR: "=YEAR(D2)", MONTH: "=MONTH(D2)", DAY: "=DAY(D2)", WEEKDAY: "=WEEKDAY(D2,2)", DAYS: "=DAYS(E2,D2)",
    DATEDIF: "=DATEDIF(D2,E2,\"M\")", EDATE: "=EDATE(D2,3)", EOMONTH: "=EOMONTH(D2,0)", SUMIFS: "=SUMIFS(C2:C9,A2:A9,\"North\",B2:B9,\">10\")", COUNTIFS: "=COUNTIFS(A2:A9,\"North\",B2:B9,\">10\")", AVERAGEIFS: "=AVERAGEIFS(C2:C9,A2:A9,\"North\",B2:B9,\">10\")",
    RANK: "=RANK(B2,$B$2:$B$9)", MAXIFS: "=MAXIFS(B2:B9,A2:A9,\"North\")", MINIFS: "=MINIFS(B2:B9,A2:A9,\"North\")", SUMPRODUCT: "=SUMPRODUCT(B2:B9,C2:C9)", SUBTOTAL: "=SUBTOTAL(9,B2:B9)", LARGE: "=LARGE(B2:B9,2)",
    SMALL: "=SMALL(B2:B9,2)", PERCENTILE: "=PERCENTILE(B2:B9,90%)", QUARTILE: "=QUARTILE(B2:B9,1)", MODE: "=MODE(B2:B9)", STDEV: "=STDEV(B2:B9)", STDEVP: "=STDEVP(B2:B9)",
    "STDEV.S": "=STDEV.S(B2:B9)", "STDEV.P": "=STDEV.P(B2:B9)", VAR: "=VAR(B2:B9)", VARP: "=VARP(B2:B9)", "VAR.S": "=VAR.S(B2:B9)", "VAR.P": "=VAR.P(B2:B9)",
    GEOMEAN: "=GEOMEAN(B2:B9)-1", IFNA: "=IFNA(XLOOKUP(A2,F2:F9,G2:G9),\"Not found\")", SWITCH: "=SWITCH(A2,\"N\",\"North\",\"S\",\"South\",\"Other\")", CHOOSE: "=CHOOSE(B2,\"Low\",\"Medium\",\"High\")", XOR: "=XOR(B2>1,C2>1)", ISERROR: "=ISERROR(B2)",
    ISNA: "=ISNA(B2)", ISEVEN: "=ISEVEN(B2)", ISODD: "=ISODD(B2)", NA: "=NA()", HLOOKUP: "=HLOOKUP(\"March\",A1:M9,3,FALSE)", LOOKUP: "=LOOKUP(B2,F2:F9,G2:G9)",
    ROW: "=ROW()", COLUMN: "=COLUMN()", ROWS: "=ROWS(A2:A9)", COLUMNS: "=COLUMNS(A1:D1)", CEILING: "=CEILING(B2,5)", FLOOR: "=FLOOR(B2,5)",
    MROUND: "=MROUND(B2,5)", TRUNC: "=TRUNC(B2,1)", SIGN: "=SIGN(B2)", EVEN: "=EVEN(B2)", ODD: "=ODD(B2)", EXP: "=EXP(B2)",
    LN: "=LN(B2)", LOG: "=LOG(B2,2)", LOG10: "=LOG10(B2)", PI: "=PI()*B2^2", SEARCH: "=SEARCH(\"north\",A2)", REPLACE: "=REPLACE(A2,1,2,\"AB\")",
    EXACT: "=EXACT(A2,B2)", REPT: "=REPT(\"*\",B2)", CHAR: "=CHAR(65)", CODE: "=CODE(A2)", CLEAN: "=CLEAN(A2)", TEXTBEFORE: "=TEXTBEFORE(A2,\"-\")",
    TEXTAFTER: "=TEXTAFTER(A2,\"-\")", NUMBERVALUE: "=NUMBERVALUE(A2,\",\",\".\")", NOW: "=NOW()", TIME: "=TIME(14,30,0)", HOUR: "=HOUR(D2)", MINUTE: "=MINUTE(D2)",
    SECOND: "=SECOND(D2)", WEEKNUM: "=WEEKNUM(D2,2)", ISOWEEKNUM: "=ISOWEEKNUM(D2)", WORKDAY: "=WORKDAY(D2,10,H2:H9)", NETWORKDAYS: "=NETWORKDAYS(D2,E2,H2:H9)", PMT: "=PMT(5%/12,36,10000)",
    PV: "=PV(5%,10,-1000)", FV: "=FV(5%/12,120,-200)", NPER: "=NPER(5%/12,-300,10000)", RATE: "=RATE(36,-300,10000)*12", NPV: "=NPV(8%,B3:B9)+B2", IRR: "=IRR(B2:B9)",
    XMATCH: "=XMATCH(A2,F2:F9)", OFFSET: "=SUM(OFFSET(B1,1,0,3,1))", INDIRECT: "=INDIRECT(\"B\"&A2)", ADDRESS: "=ADDRESS(2,3)", AREAS: "=AREAS((A2:A9,C2:C9))",
    FORMULATEXT: "=FORMULATEXT(B2)", HYPERLINK: "=HYPERLINK(\"https://example.org\",\"Read more\")",
    AVERAGEA: "=AVERAGEA(B2:B9)", MAXA: "=MAXA(B2:B9)", MINA: "=MINA(B2:B9)", STDEVA: "=STDEVA(B2:B9)", VARA: "=VARA(B2:B9)",
    "MODE.SNGL": "=MODE.SNGL(B2:B9)", "RANK.EQ": "=RANK.EQ(B2,$B$2:$B$9)", "RANK.AVG": "=RANK.AVG(B2,$B$2:$B$9)", "PERCENTILE.INC": "=PERCENTILE.INC(B2:B9,90%)", "PERCENTILE.EXC": "=PERCENTILE.EXC(B2:B9,75%)",
    "QUARTILE.INC": "=QUARTILE.INC(B2:B9,1)", "QUARTILE.EXC": "=QUARTILE.EXC(B2:B9,1)", PERCENTRANK: "=PERCENTRANK(B2:B9,B2)", "PERCENTRANK.INC": "=PERCENTRANK.INC(B2:B9,B2)", "PERCENTRANK.EXC": "=PERCENTRANK.EXC(B2:B9,B2)",
    CORREL: "=CORREL(B2:B9,C2:C9)", PEARSON: "=PEARSON(B2:B9,C2:C9)", RSQ: "=RSQ(B2:B9,C2:C9)", SLOPE: "=SLOPE(B2:B9,C2:C9)", INTERCEPT: "=INTERCEPT(B2:B9,C2:C9)",
    STEYX: "=STEYX(B2:B9,C2:C9)", FORECAST: "=FORECAST(B9,C2:C8,B2:B8)", "FORECAST.LINEAR": "=FORECAST.LINEAR(B9,C2:C8,B2:B8)", "COVARIANCE.P": "=COVARIANCE.P(B2:B9,C2:C9)", "COVARIANCE.S": "=COVARIANCE.S(B2:B9,C2:C9)",
    COVAR: "=COVAR(B2:B9,C2:C9)", TRIMMEAN: "=TRIMMEAN(B2:B9,20%)", HARMEAN: "=HARMEAN(B2:B9)", AVEDEV: "=AVEDEV(B2:B9)", DEVSQ: "=DEVSQ(B2:B9)",
    SKEW: "=SKEW(B2:B9)", KURT: "=KURT(B2:B9)", STANDARDIZE: "=STANDARDIZE(B2,AVERAGE($B$2:$B$9),STDEV($B$2:$B$9))", "NORM.DIST": "=NORM.DIST(B2,40,1.5,TRUE)", NORMDIST: "=NORMDIST(B2,40,1.5,TRUE)",
    "NORM.INV": "=NORM.INV(90%,40,1.5)", NORMINV: "=NORMINV(90%,40,1.5)", "NORM.S.DIST": "=NORM.S.DIST(1.96,TRUE)", NORMSDIST: "=NORMSDIST(1.96)", "NORM.S.INV": "=NORM.S.INV(97.5%)",
    NORMSINV: "=NORMSINV(97.5%)", "CONFIDENCE.NORM": "=CONFIDENCE.NORM(5%,2.5,50)", CONFIDENCE: "=CONFIDENCE(5%,2.5,50)", "BINOM.DIST": "=BINOM.DIST(6,10,50%,FALSE)", BINOMDIST: "=BINOMDIST(6,10,50%,FALSE)",
    "POISSON.DIST": "=POISSON.DIST(2,5,FALSE)", POISSON: "=POISSON(2,5,FALSE)",
    DATEVALUE: "=DATEVALUE(\"22 May 2026\")", TIMEVALUE: "=TIMEVALUE(\"14:30\")", DAYS360: "=DAYS360(D2,E2)", YEARFRAC: "=YEARFRAC(D2,E2,1)", "NETWORKDAYS.INTL": "=NETWORKDAYS.INTL(D2,E2,7,H2:H9)",
    "WORKDAY.INTL": "=WORKDAY.INTL(D2,10,7,H2:H9)",
    IPMT: "=IPMT(5%/12,1,36,10000)", PPMT: "=PPMT(5%/12,1,36,10000)", CUMIPMT: "=CUMIPMT(5%/12,36,10000,1,12,0)", CUMPRINC: "=CUMPRINC(5%/12,36,10000,1,12,0)", SLN: "=SLN(30000,7500,10)",
    SYD: "=SYD(30000,7500,10,1)", DB: "=DB(30000,7500,10,1)", DDB: "=DDB(30000,7500,10,1)", VDB: "=VDB(30000,7500,10,0,2)", EFFECT: "=EFFECT(5.25%,4)",
    NOMINAL: "=NOMINAL(5.35%,4)", XNPV: "=XNPV(9%,B2:B9,D2:D9)", XIRR: "=XIRR(B2:B9,D2:D9)", MIRR: "=MIRR(B2:B9,10%,12%)", RRI: "=RRI(8,10000,11000)",
    PDURATION: "=PDURATION(2.5%,2000,2200)", FVSCHEDULE: "=FVSCHEDULE(1000,C2:C9)", DOLLARDE: "=DOLLARDE(1.02,16)", DOLLARFR: "=DOLLARFR(1.125,16)",
    RAND: "=RAND()", RANDBETWEEN: "=RANDBETWEEN(1,100)", SUMSQ: "=SUMSQ(B2:B9)", SUMXMY2: "=SUMXMY2(B2:B9,C2:C9)", SUMX2MY2: "=SUMX2MY2(B2:B9,C2:C9)",
    SUMX2PY2: "=SUMX2PY2(B2:B9,C2:C9)", SERIESSUM: "=SERIESSUM(B2,0,2,C2:C9)", QUOTIENT: "=QUOTIENT(B2,C2)", GCD: "=GCD(B2,C2)", LCM: "=LCM(B2,C2)",
    FACT: "=FACT(5)", COMBIN: "=COMBIN(8,2)", COMBINA: "=COMBINA(8,2)", PERMUT: "=PERMUT(8,2)", AGGREGATE: "=AGGREGATE(9,6,B2:B9)",
    "CEILING.MATH": "=CEILING.MATH(B2,5)", "FLOOR.MATH": "=FLOOR.MATH(B2,5)", ROMAN: "=ROMAN(2026)", ARABIC: "=ARABIC(\"MMXXVI\")", BASE: "=BASE(B2,2)",
    DECIMAL: "=DECIMAL(\"FF\",16)", CONVERT: "=CONVERT(B2,\"mi\",\"km\")", SIN: "=SIN(RADIANS(30))", COS: "=COS(RADIANS(60))", TAN: "=TAN(RADIANS(45))",
    ASIN: "=DEGREES(ASIN(0.5))", ACOS: "=DEGREES(ACOS(0.5))", ATAN: "=DEGREES(ATAN(1))", ATAN2: "=DEGREES(ATAN2(1,1))", SINH: "=SINH(1)",
    COSH: "=COSH(1)", TANH: "=TANH(1)", RADIANS: "=RADIANS(180)", DEGREES: "=DEGREES(PI())", SQRTPI: "=SQRTPI(B2)",
    CONCATENATE: "=CONCATENATE(A2,\" \",B2)", FIXED: "=FIXED(B2,1)", DOLLAR: "=DOLLAR(B2)", T: "=T(A2)", N: "=N(B2)",
    UNICHAR: "=UNICHAR(9733)", UNICODE: "=UNICODE(A2)", VALUETOTEXT: "=VALUETOTEXT(B2)", ARRAYTOTEXT: "=ARRAYTOTEXT(A2:A9)", REGEXTEST: "=REGEXTEST(A2,\"[0-9]{3}\")",
    REGEXEXTRACT: "=REGEXEXTRACT(A2,\"[0-9]+\")", REGEXREPLACE: "=REGEXREPLACE(A2,\"[0-9]+\",\"#\")", ENCODEURL: "=ENCODEURL(A2)",
    TRUE: "=TRUE()", FALSE: "=FALSE()", ISERR: "=ISERR(B2)", ISLOGICAL: "=ISLOGICAL(B2)", ISNONTEXT: "=ISNONTEXT(B2)",
    ISFORMULA: "=ISFORMULA(B2)", ISREF: "=ISREF(INDIRECT(A2))", TYPE: "=TYPE(B2)", "ERROR.TYPE": "=ERROR.TYPE(B2)", SHEET: "=SHEET()",
    SHEETS: "=SHEETS()", CELL: "=CELL(\"address\",B2)", DSUM: "=DSUM(A1:C9,\"Amount\",F1:F2)", DCOUNT: "=DCOUNT(A1:C9,\"Amount\",F1:F2)", DCOUNTA: "=DCOUNTA(A1:C9,\"Name\",F1:F2)",
    DAVERAGE: "=DAVERAGE(A1:C9,\"Amount\",F1:F2)", DMAX: "=DMAX(A1:C9,\"Amount\",F1:F2)", DMIN: "=DMIN(A1:C9,\"Amount\",F1:F2)", DGET: "=DGET(A1:C9,\"Amount\",F1:F2)",
    FILTER: "=FILTER(A2:B9,A2:A9=\"North\")",
    SORT: "=SORT(A2:B9,2,-1)",
    SORTBY: "=SORTBY(A2:A9,B2:B9,-1)",
    UNIQUE: "=UNIQUE(A2:A9)",
    SEQUENCE: "=SEQUENCE(5)",
    TRANSPOSE: "=TRANSPOSE(A2:B9)",
    TAKE: "=TAKE(A2:B9,3)",
    DROP: "=DROP(A2:B9,1)",
    CHOOSECOLS: "=CHOOSECOLS(A2:C9,3,1)",
    CHOOSEROWS: "=CHOOSEROWS(A2:C9,1,3)",
    VSTACK: "=VSTACK(A2:B4,A6:B9)",
    HSTACK: "=HSTACK(A2:A9,C2:C9)",
    TOCOL: "=TOCOL(A2:B9,1)",
    TOROW: "=TOROW(A2:B4)",
    WRAPROWS: "=WRAPROWS(A2:A9,3,\"\")",
    WRAPCOLS: "=WRAPCOLS(A2:A9,3,\"\")",
    EXPAND: "=EXPAND(A2:B3,4,2,\"\")",
    TEXTSPLIT: "=TEXTSPLIT(\"a-b-c\",\"-\")",
    RANDARRAY: "=RANDARRAY(3,2)",
    FREQUENCY: "=FREQUENCY(B2:B9,D2:D4)",
    "MODE.MULT": "=MODE.MULT(B2:B9,B2:B9)",
    MMULT: "=MMULT(B2:C3,B2:C3)",
    TREND: "=TREND(B2:B9)",
    GROWTH: "=GROWTH(B2:B4)",
    LINEST: "=LINEST(B2:B9)",
    LET: "=LET(total,SUM(B2:B9),total*1.2)",
    LAMBDA: "=LAMBDA(x,x*2)(5)",
    MAP: "=MAP(B2:B9,LAMBDA(x,x*2))",
    REDUCE: "=REDUCE(0,B2:B9,LAMBDA(sum,x,sum+x))",
    SCAN: "=SCAN(0,B2:B9,LAMBDA(sum,x,sum+x))",
    BYROW: "=BYROW(B2:C9,SUM)",
    BYCOL: "=BYCOL(B2:C9,SUM)",
    MAKEARRAY: "=MAKEARRAY(3,3,LAMBDA(row,col,row*col))",
    ISOMITTED: "=LAMBDA(x,[y],IF(ISOMITTED(y),x,x+y))(5)",
    GROUPBY: "=GROUPBY(A2:A9,B2:B9,SUM)",
    PIVOTBY: "=PIVOTBY(A2:A9,D2:D9,B2:B9,SUM)",
    PERCENTOF: "=PERCENTOF(B2:B4,B2:B9)"
  };
  var BEFORE = { "=": 1, "+": 1, "-": 1, "*": 1, "/": 1, "^": 1, "&": 1, "(": 1, ",": 1, ";": 1, ":": 1, "<": 1, ">": 1, "<=": 1, ">=": 1, "<>": 1 };
  var NAMED = /^(\$?[A-Za-z]{1,3}\$?[0-9]{1,7}(:\$?[A-Za-z]{1,3}\$?[0-9]{1,7})?|\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3}|\$?[0-9]{1,7}:\$?[0-9]{1,7})$/;
  // the name of a box pressed in a sheet: a cell, a range, or with `all` ("col", "row") the whole columns or rows it stands for
  function pkName(b) { var a, z; if (b.all) { a = b.all === "col" ? colAZ(b.c0) : String(b.r0 + 1); z = b.all === "col" ? colAZ(b.c1) : String(b.r1 + 1); return a + ":" + z; } a = refSay({ r: b.r0, c: b.c0 }); z = refSay({ r: b.r1, c: b.c1 }); return a === z ? a : a + ":" + z; }
  function pkInsert(text, caret, name, last) {
    text = typeof text === "string" ? text : ""; caret = Math.floor(+caret); name = String(name || "");
    if (!/^=/.test(text) || !(caret >= 1 && caret <= text.length) || !NAMED.test(name) || name !== name.toUpperCase()) return null;
    var a = caret, b = caret, T;
    if (last && last.b === caret && last.a >= 1 && last.a < last.b && NAMED.test(text.slice(last.a, last.b))) a = last.a;
    else {
      if (/^[A-Za-z0-9_.$"]/.test(text.slice(caret))) return null;
      T = fmLex(text.slice(0, caret)); if (!T) return null;
      var t = T[T.length - 1]; if (t && !(t.k === "op" && BEFORE[t.v])) return null;
    }
    var out = text.slice(0, a) + name + text.slice(b); if (out.length > limits().fm) return null;
    return { text: out, caret: a + name.length, span: { a: a, b: a + name.length } };
  }
  // the name at the caret held by its `$`, one press after another (step XH1, the key F4): A1, $A$1, A$1, $A1 and A1 again; a range both its ends -> { text, caret }, or null
  // where no cell is named there
  function pkHold(text, caret) {
    var T = /^=/.test(text) ? fmLex(text) : null, i, t, e, say; if (!T) return null;
    for (i = 0; i < T.length; i++) {
      t = T[i]; if (t.k !== "ref") continue; e = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref" ? T[i + 2] : t; if (caret < t.a || caret > e.b) { if (e !== t) i += 2; continue; }
      var to = !t.ar && !t.ac ? [true, true] : t.ar && t.ac ? [true, false] : t.ar ? [false, true] : [false, false], one = function (x) { return F.ref({ all: x.all, r: x.r, c: x.c, ar: to[0], ac: to[1] }); }; if (t.all) to = [t.all === "row" ? !t.ar : true, t.all === "col" ? !t.ac : true];      // F:F and $F:$F
      say = one(t) + (e === t ? "" : ":" + one(e)); return { text: text.slice(0, t.a) + say + text.slice(e.b), caret: t.a + say.length };
    }
    return null;
  }
  // ---- a formula as a spreadsheet file carries it (step DA4g2; docs/plan-data.md A7: "Out again: a data source downloaded as a
  // spreadsheet file with its formulas"). out(text) -> the file's formula text (after its "=", as the file keeps it), or null where the
  // file cannot carry it, and the cell is then written as its result. Read by the one reader of a formula's letters (`fmLex`) and asked
  // of the one table (`FNS`: a line's fifth value its name in the file, `false` none): a formula the app does not work out (`fmKnown`:
  // a name it does not know, another sheet, a text it cannot read) is none; references and ranges are the same letters and figures, a
  // cell past the file's last column or row none; words in quotes are written in the file's quotes, `;` between values as `,`, a figure
  // as typed (its point is the file's), the spaces between parts left out (a space is the file's own operator); #CYCLE! and #ERROR!,
  // which the file does not know, none. Values in, values out.
  var FILE_COLS = 16384, FILE_ROWS = 1048576, FILE_LEN = 8192, FILE_ERR = { "#CYCLE!": 1, "#ERROR!": 1 };
  // `at` { n: the sheet's rows, a, z: its first row under the heading and one past its last before the total row, total, fig(c): whether column c's heading is a figure }: a whole
  // column goes as its rows (C$2:C$6) where the file's own C:C would say something else: a total row or a figure for a heading would be in it, or the rows with nothing under the sheet (step WC1)
  // `cells` (step FN2): the formula works out its cells one by one, so a heading and the empty rows under the sheet would be among them: always its rows
  function fileRows(text, at) {
    var by = {}, L = [], all = !!at.total || !!at.cells, walk = function (x, fn) {
      if (!x || typeof x !== "object") return; if (x.k === "fn") { x.args.forEach(function (y) { walk(y, x); }); return; } if (x.k !== "rng") { walk(x.a, fn); walk(x.b, fn); return; } if (x.a.all !== "col") return;
      var fig = false, c, open = fn && (/^(COUNTBLANK|SUMPRODUCT)$/.test(fn.n) || (/^COUNTIFS?$/.test(fn.n) && fn.args.some(function (y) { return y.k === "s" && (/^(=|<>)|[*?]/.test(y.v) || !y.v); }))); for (c = Math.min(x.a.c, x.b.c); c <= Math.max(x.a.c, x.b.c); c++) fig = fig || at.fig(c);
      if (open || (fig && !x.top)) all = true; L.push(x);
    }; walk(fmTree(text), null);
    // one of them with its rows: all of the formula's are, so no two parts of it ever stand a row apart (point F122)
    L.forEach(function (x) { var r = x.top === 2 ? [0, at.n] : all && [x.top ? 0 : at.a, at.z]; if (r && r[1] > r[0]) { by[x.a.a] = r[0]; by[x.b.a] = r[1] - 1; } }); return by;
  }
  // whether a formula that reads typed days says the same in a file, where they are days and no words (`isDay(c)`: column c's go so): what takes a day does; what takes words (&, LEN ...), what
  // adds up and a day compared with words in quotes does not, so its result is written (point D110)
  var DAYFN = /^(MIN|MAX|AVERAGE|MEDIAN|MODE|LARGE|SMALL|RANK|COUNT|COUNTA|COUNTBLANK|COUNTIFS?|MAXIFS|MINIFS|AVERAGEIFS?|SUMIFS?|XLOOKUP|VLOOKUP|LOOKUP|INDEX|MATCH|ROWS?|COLUMNS?|IF|IFS|IFERROR|IFNA|AND|OR|NOT|DAY|MONTH|YEAR|WEEKDAY|WEEKNUM|ISOWEEKNUM|EDATE|EOMONTH|DATEDIF|DAYS|NETWORKDAYS|WORKDAY|XMATCH|OFFSET|AREAS|ISREF|ISFORMULA|RANK\.EQ|RANK\.AVG|MODE\.SNGL|DAYS360|YEARFRAC|NETWORKDAYS\.INTL|WORKDAY\.INTL|XNPV|XIRR|SORT|SORTBY|FILTER|UNIQUE|TAKE|DROP|CHOOSECOLS|CHOOSEROWS|VSTACK|HSTACK|TOCOL|TOROW|WRAPROWS|WRAPCOLS|EXPAND|TRANSPOSE|ISNUMBER|ISTEXT|ISNONTEXT|TYPE|T)$/;
  // what hands on the days it is given, as their words here and as days in the file (step FN2): the first part of some, every part of others
  var HANDS1 = /^(INDEX|OFFSET|SORT|SORTBY|FILTER|UNIQUE|TAKE|DROP|CHOOSECOLS|CHOOSEROWS|TOCOL|TOROW|WRAPROWS|WRAPCOLS|EXPAND|TRANSPOSE)$/, HANDS = /^(IF|IFS|IFERROR|IFNA|SWITCH|CHOOSE|XLOOKUP|VLOOKUP|HLOOKUP|LOOKUP|VSTACK|HSTACK)$/;
  // `isMix(c)` (steps FN2, DY1): whether column c holds days beside figures, which are words in the file and days here wherever cells are compared or looked for one by one (`all`: anywhere, a formula of several cells).
  // `isWord(c)`: a column of quarters, words in the file, and a day here to whatever takes one of them for a figure; `isTwo(columns)`: one day stands in them written two ways that are not alike here (1-2-26, 01-02-26).
  // What says another thing there goes as its result
  var CMPS = { "=": 1, "<>": 1, "<": 1, ">": 1, "<=": 1, ">=": 1 }, SEEKS = { MATCH: 1, XMATCH: 1, XLOOKUP: 1, VLOOKUP: 1, HLOOKUP: 1, LOOKUP: 1 }, ASKS = /^(COUNT|SUM|AVERAGE|MAX|MIN)IFS?$/,
    PLAINLY = /^(COUNTA|COUNTBLANK|ROWS?|COLUMNS?|INDEX|OFFSET|IF|IFS|IFERROR|IFNA|CHOOSE|LEN|LEFT|RIGHT|MID|UPPER|LOWER|PROPER|TRIM|CLEAN|CONCAT|CONCATENATE|TEXTJOIN|SUBSTITUTE|REPLACE|FIND|SEARCH|EXACT|ISNUMBER|ISTEXT|ISNONTEXT|TYPE|T|ISBLANK|ISERROR|ISERR|ISNA|SUM|SORTBY|FILTER|TAKE|DROP|CHOOSECOLS|CHOOSEROWS|TOCOL|TOROW|TRANSPOSE|VSTACK|HSTACK)$/;
  function reads(x, is) {      // the first answer `is` gives of the columns a part names or hands on
    var a, b, c, y = 0; if (!x) return 0; if (x.k === "one") return reads(x.a, is); if (x.k === "fn") { (HANDS1.test(x.n) ? x.args.slice(0, 1) : HANDS.test(x.n) ? x.args : []).forEach(function (z) { y = y || reads(z, is); }); return y; }
    a = x.k === "ref" ? x : x.k === "rng" ? x.a : null; b = x.k === "rng" ? x.b : x; if (a) for (c = Math.min(a.c, b.c); !y && c <= Math.max(a.c, b.c) && (a.all !== "row" || c < 200); c++) y = is(c) || 0; return y;
  }
  var KINDS1 = /^(ISNUMBER|ISTEXT|ISNONTEXT|TYPE|T)$/;
  var BYLAND = /^\s*(?:[<>=]{1,2})?\s*\d{1,2}([-\/.])\d{1,2}\1\d{2,4}\s*$/;      // a condition's day in figures, day or month first by the country of whoever opens the file
  function dayLit(x) { return !!x && x.k === "s" && !!G.PORTAL.formula.dayOf(x.v); }      // a day written in the formula in quotes
  function first(x) { return x && x.k === "rng" && !x.a.all ? { k: "rng", a: x.a, b: { c: x.a.c } } : x; }      // of the cells VLOOKUP looks in, the first column
  var HOURLY = /^(COUNTA|COUNTBLANK|ROWS?|COLUMNS?|INDEX|OFFSET|IF|IFS|IFERROR|IFNA|CHOOSE|LEN|LEFT|RIGHT|MID|UPPER|LOWER|PROPER|TRIM|CLEAN|CONCAT|CONCATENATE|TEXTJOIN|SUBSTITUTE|REPLACE|FIND|SEARCH|EXACT|ISBLANK|ISERROR|ISERR|ISNA|HOUR|MINUTE|SECOND|TEXT|VALUE|TIMEVALUE)$/;      // what says the same of hours in words there (step FM2)
  function fmDayed(text, isDay, isMix, all, isWord, isTwo, isHour, isCode) {
    var hr = function (y) { return !!isHour && !!reads(y, isHour); }, coded = function (y) { return !isCode || !!reads(y, isCode); };
    var mix = function (y) { return !!isMix && !!reads(y, isMix); }, word = function (y) { return !!isWord && !!reads(y, isWord); }, says = function (y) { return y.k === "s" ? !dayLit(y) || !!G.PORTAL.formula.dayOf(y.v).q : !!word(y); };
    var hit = function (x) { if (!x) return false; if (x.k === "one") return hit(x.a); if (x.k === "fn") return HANDS1.test(x.n) ? hit(x.args[0]) || (x.n === "FILTER" && hit(x.args[2])) : HANDS.test(x.n) && x.args.some(hit); return !!reads(x, isDay); };
    var two = function (L) { var C = []; if (isTwo) L.forEach(function (y) { reads(y, function (c) { C.push(c); return 0; }); }); return C.length > 0 && isTwo(C); };
    var same = function (x) {      // whether the days it reads that are words there say the same there
      var A = x.args, w; if (x.k === "op") {
        if (CMPS[x.o] === 1 && (hr(x.a) || hr(x.b))) return false; if (CMPS[x.o] !== 1) return x.o === "&" || !(word(x.a) || word(x.b)); if (mix(x.a) || mix(x.b) || ((x.o === "=" || x.o === "<>") && two([x.a, x.b]))) return false;
        if (word(x.a) || word(x.b)) return (x.o === "=" || x.o === "<>") && says(x.a) && says(x.b); return !(dayLit(x.a) && /^(fn|op|n|neg|pct|call)$/.test(x.b.k)) && !(dayLit(x.b) && /^(fn|op|n|neg|pct|call)$/.test(x.a.k));
      }
      if (x.k === "neg" || x.k === "pct") return !word(x.a); if (x.k !== "fn") return true;
      if (all && A.some(mix)) return false; if (x.n === "SWITCH") return !A.some(function (y, i) { return (!i || i % 2 === 1) && (mix(y) || word(y)); }) && !two(A.filter(function (y, i) { return !i || i % 2 === 1; }));
      if (SEEKS[x.n]) { w = /^[VH]/.test(x.n) ? first(A[1]) : A[1]; if (hr(A[0]) || hr(w)) return false; if (mix(A[0]) || mix(w) || (dayLit(A[0]) && hit(w)) || two([A[0], w])) return false; if (!word(A[0]) && !word(w)) return true; w = x.n === "XLOOKUP" ? A[4] : x.n === "LOOKUP" ? { v: 1 } : A[x.n === "MATCH" || x.n === "XMATCH" ? 2 : 3]; return says(A[0]) && (x.n === "XLOOKUP" || x.n === "XMATCH" ? !w || w.k === "nil" || w.v === 0 : !!w && (w.v === 0 || w.v === false)); }
      // (step FM2) what a cell holds: a day is a figure there where it goes as one; a day among figures goes as words and is a figure here alone; a quarter is words on both sides. Two part numbers written differently go as one day and are counted apart here
      if (!HOURLY.test(x.n) && A.some(hr)) return false; if (KINDS1.test(x.n) && A.some(function (y) { return mix(y); })) return false; if (ASKS.test(x.n)) for (w = /IFS$/.test(x.n) && x.n !== "COUNTIFS" ? 1 : 0; w + 1 < A.length; w += 2) { var c = A[w + 1], by = c.k === "op" && c.o === "&" && c.a.k === "s"; if ((c.k === "ref" || (by && !/^\s*[<>](?!>)/.test(c.a.v))) && coded(A[w]) && two([A[w], by ? c.b : c])) return false; }
      if (ASKS.test(x.n) && A.some(function (y) { return y.k === "s" && BYLAND.test(y.v); }) && A.some(hit)) return false;
      if (!A.some(word)) return true;
      if (ASKS.test(x.n)) { w = /IFS$/.test(x.n) ? (x.n === "COUNTIFS" ? 0 : 1) : 0; return A.every(function (y, i) { var k = word(y), c = A[i + 1]; if (!k) return true; if (i < w || (w === 0 && !/IFS$/.test(x.n) && i === 2)) return !/^(AVERAGE|MAX|MIN)/.test(x.n); if ((i - w) % 2) return true; return !!c && (c.k === "s" ? !/^\s*[<>](?!>)/.test(c.v) : !!word(c)); }); }
      return PLAINLY.test(x.n);
    };
    var ok = function (x) {
      if (!x || typeof x !== "object") return true; if (!same(x)) return false;
      if (x.k === "fn") return x.args.every(function (y, i) { return ok(y) && (!hit(y) || (DAYFN.test(x.n) && !(x.n === "SUMIF" && (i === 2 || x.args.length < 3)) && !(x.n === "SUMIFS" && !i))); }) && !(/^COUNTIFS?$/.test(x.n) && x.args.some(hit) && x.args.some(function (y) { return y.k === "s" && /[*?]/.test(y.v); }));
      if (x.k === "op") return ok(x.a) && ok(x.b) && !((hit(x.a) || hit(x.b)) && (x.o === "&" || x.a.k === "s" || x.b.k === "s"));
      return x.k === "rng" || x.k === "ref" || ok(x.a);
    }; return ok(fmTree(text));
  }
  // what asks for cells themselves in a spreadsheet file, never for columns laid side by side (step DY1: a range whose columns stand apart in the view): it goes as its result
  var CELLS1 = /^(SUBTOTAL|AGGREGATE|COUNTBLANK|RANK(\.EQ|\.AVG)?|(COUNT|SUM|AVERAGE|MAX|MIN)IFS?|D(SUM|COUNTA?|AVERAGE|MAX|MIN|GET|PRODUCT|STDEVP?|VARP?))$/;
  function fmOut(text, at) {
    if (typeof text !== "string" || text.length > FILE_LEN + 1 || !fmKnown(text)) return null;
    if (/HSTACK/i.test(text) && I.fmSome(fmTree(text), function (y) { return y.k === "fn" && CELLS1.test(y.n) && y.args.some(function (z) { return z.k === "fn" && z.n === "HSTACK"; }); })) return null;
    var T = fmLex(text), out = "", i, t, F, nm, R, own = {}, shut = {}, deep = 0, j; if (!T || !T.length) return null; R = at && /:/.test(text) ? fileRows(text, at) : {}; if (at && at.cells && T.some(function (x) { return x.k === "ref" && x.all === "row"; })) return null;      // (a whole row has no end there that is its end here)
    // (step FN2) the names a formula gives itself, a function handed on by its name, a part that may be left out, and "@" and "#" have marks of their own in a file
    I.fmSome(fmTree(text), function (y) { if (y.k === "fn" && (y.n === "LET" || y.n === "LAMBDA")) y.args.forEach(function (z) { if (z.k === "nm" && z.n) own[z.n] = z.opt ? 2 : own[z.n] || 1; }); return false; });
    var after = function (k) {      // the last part of what "@" stands before: a cell, a run of cells, a function with its brackets
      var x = T[k], d = 0; if (x && x.k === "id") k++; else if (x && x.k === "ref") return T[k + 1] && T[k + 1].k === "op" && T[k + 1].v === ":" ? k + 2 : k; for (; k < T.length; k++) { if (T[k].k !== "op") continue; if (T[k].v === "(") d++; else if (T[k].v === ")" && --d <= 0) return k; } return T.length - 1;
    };
    for (i = 0; i < T.length; i++) {
      t = T[i];
      if (t.k === "s") out += quote(t.v);
      else if (t.k === "n") out += text.slice(t.a, t.b);
      else if (t.k === "err") { if (FILE_ERR[t.v]) return null; out += t.v; }
      else if (t.k === "ref") { if (t.all ? (t.all === "col" ? t.c >= FILE_COLS : t.r >= FILE_ROWS) : t.c >= FILE_COLS || t.r >= FILE_ROWS) return null; nm = text.slice(t.a, t.b).toUpperCase() + (R[t.a] === undefined ? "" : "$" + (R[t.a] + 1)); if (T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === "#") { out += "_xlfn.ANCHORARRAY(" + nm + ")"; i++; } else out += nm; }
      else if (t.k === "id") {
        if (own[t.v]) out += (own[t.v] === 2 ? "_xlop." : "_xlpm.") + text.slice(t.a, t.b); else if (T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === "(") { F = FNS[t.v]; nm = F[4]; if (nm === false) return null; out += typeof nm === "string" ? nm : t.v; }
        else out += t.v === "TRUE" || t.v === "FALSE" ? t.v : "_xleta." + t.v;
      }
      else if (t.k === "op") {
        if (t.v === "@") { j = after(i + 1); shut[j] = (shut[j] || 0) + 1; out += "_xlfn.SINGLE("; continue; } if (t.v === "{") deep++; else if (t.v === "}") deep--; if (t.v === "[" || t.v === "]") continue;      // (a part in brackets: its mark says so)
        out += t.v === ";" && !deep ? "," : t.v;
      }
      else return null;
      while (shut[i]) { out += ")"; shut[i]--; }
    }
    return out;
  }
  // the part of a workbook that says a formula fills as many cells as its answer has (`cm` of its cell names it), put among its files
  function fileMeta(files) {
    var X0 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    files["xl/metadata.xml"] = X0 + '<metadata xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:xda="http://schemas.microsoft.com/office/spreadsheetml/2017/dynamicarray"><metadataTypes count="1"><metadataType name="XLDAPR" minSupportedVersion="120000" copy="1" pasteAll="1" pasteValues="1" merge="1" splitFirst="1" rowColShift="1" clearFormats="1" clearComments="1" assign="1" coerce="1" cellMeta="1"/></metadataTypes><futureMetadata name="XLDAPR" count="1"><bk><extLst><ext uri="{bdbb8cdc-fa1e-496e-a857-3c3f30c029c3}"><xda:dynamicArrayProperties fDynamic="1" fCollapsed="0"/></ext></extLst></bk></futureMetadata><cellMetadata count="1"><bk><rc t="1" v="0"/></bk></cellMetadata></metadata>';
    files["[Content_Types].xml"] = files["[Content_Types].xml"].replace("</Types>", '<Override PartName="/xl/metadata.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml"/></Types>');
    files["xl/_rels/workbook.xml.rels"] = files["xl/_rels/workbook.xml.rels"].replace("</Relationships>", '<Relationship Id="rIdM" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sheetMetadata" Target="metadata.xml"/></Relationships>'); return files;
  }
  function farNames(text, caret) {
    if (!host() || !/^=/.test(text)) return null; var t = text.slice(0, caret), m = /'((?:[^']|'')+)'\[((?:[^\]]|\]\])*)$/.exec(t), n = m ? null : /(^|[^'\]])'(?!\[)((?:[^'"]|'')*)$/.exec(t), L = host().list(), a, q; if ((!m && !n) || (t.replace(/'[^']*'/g, "").split('"').length % 2 === 0)) return null;
    if (m) { a = m.index; q = L.filter(function (x) { return farLow(x.name) === farLow(m[1].replace(/''/g, "'")); })[0]; return q ? { a: a, b: caret, list: q.cols.filter(function (c) { return farLow(c.label).indexOf(farLow(m[2].replace(/\]\]/g, "]"))) >= 0; }).map(function (c) { return { t: c.label, put: farName(q.name, c.label) }; }) } : null; }
    return { a: n.index + n[1].length, b: caret, list: L.filter(function (x) { return x.cols.length && farLow(x.name).indexOf(farLow(n[2])) >= 0; }).map(function (x) { return { t: x.name, put: farName(x.name, "").slice(0, -1), more: 1 }; }) };
  }
  // the other data sources as tables a sentence's list offers (step FS2), of the source `own` (none: a table on a slide or a dashboard): `near` a
  // heading in common with `heads` by the one rule (PORTAL.sources.linkable), `loop` it reads `own` already, so it cannot be read back
  var OTHERS = null;
  function others(own1, heads) {
    var S = G.PORTAL.sources, L0 = host() ? host().list() : null, k = JSON.stringify([own1 || "", heads || 0]); if (OTHERS && OTHERS.l === L0 && OTHERS.k === k) return OTHERS.v;
    var L = host() ? host().list().filter(function (q) { return q.id !== own1 && q.cols.length; }) : [], near = {};
    if (S && heads) S.linkable({ id: own1 || "", cols: heads.map(function (t, i) { return { key: String(i), label: t, kind: "dim" }; }) }, L.map(function (q) { return { id: q.id, title: q.name, cols: q.cols }; })).offers.forEach(function (o) { near[o.id] = 1; });
    OTHERS = { l: L0, k: k }; return OTHERS.v = L.map(function (q) { return { far: q.id, name: q.name, r: -1, a: 0, b: 0, c0: 0, c1: q.cols.length - 1, heads: q.cols.map(function (c) { return c.label; }), keys: q.cols.map(function (c) { return c.key; }), figs: q.cols.map(function (c) { return c.kind === "sum"; }), key: function (k) { return host().key ? host().key(q.id, k) : k; }, near: !!near[q.id], loop: !!own1 && !!host().loops && host().loops(own1, q.id) }; });
  }
  // a part's column as the engine reads it (the same object while nothing of it changed), or why it cannot be read; null: a part of this sheet
  function farAtTerm(term) { var m = isFar(term) ? /^'#([a-z0-9]+)'\[(.+)\]$/.exec(term) : null, q = m && host() ? host().column(m[1], m[2]) : null; return m ? (q ? q.why || q : "gone") : null; }
  // what such a column holds, each once, the most met first: [[words, how many]] ([] while its rows are being read)
  function farListed(id, key) { var q = host() && host().column(id, key), n = new Map(), out = []; if (!q || q.why) return out; q.vals.forEach(function (v) { var t = v === null ? "" : typeof v === "number" ? numSay(v) : v; n.set(t, (n.get(t) || 0) + 1); }); n.forEach(function (k, t) { out.push([t, k]); }); return out.sort(function (a, b) { return b[1] - a[1]; }); }
  var WHY_AWAY = { gone: "The data source it reads is gone. It keeps its last figures until you change it.", nocol: "The column it reads is gone. It keeps its last figures until you change it.", lost: "The rows it reads could not be read in this browser. It keeps its last figures.", reading: "Reading the figures\u2026", rules: "It is being worked out\u2026", norules: "Some formulas could not be read, so nothing is worked out with them. Open the app again.",
    tabgone: "The sheet it reads was taken out. Put the sheet back, or change the formula.", moved: "The sheet it reads has other rows and columns than when this formula was written. Write the formula again, or bring the version that fits back under Earlier versions.",
    order: "On the page of the sheet it reads these columns do not stand side by side in this order, or one is a column of your own. Write the letters its page shows now, column by column, or name the column by its heading." };      // (step WB1b: the three that say #REF!)
  var own = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : ""; }, F = G.PORTAL.formula;
  F.cards = CARDS; F.parts = on(pkRead); F.write = on(pkWrite); F.told = on(pkTold); F.short = on(pkShort); F.words = pkWords; F.sentence = on(pkSentence); F.form = on(pkForm); F.farFig = function (id, key) { var q = host() && host().list().filter(function (x) { return x.id === id; })[0], k = q && host().key ? host().key(id, key) : key; return !!q && q.cols.some(function (c) { return c.key === k && (c.kind === "sum" || c.kind === "avg"); }); }; F.term = on(pkTerm); F.shown = pkShown; F.refs = on(pkRefs); F.rise = on(pkRise); F.insert = on(pkInsert); F.nameOf = pkName; F.isAll = isAll; F.hold = on(pkHold); F.out = on(fmOut); F.fileMeta = fileMeta; F.dayed = on(fmDayed); F.asked = pkAsked; F.heading = on(pkHeading); F.column = on(pkColumn); F.letter = on(pkLetter); F.fixed = on(pkFixed); F.full = on(pkFull); F.isFar = isFar; F.others = others; F.namesAt = on(farNames); F.farAt = farAtTerm; F.farPast = function (term) { var m = isFar(term) ? /^'#([a-z0-9]+)'\[(.+)\]$/.exec(term) : null; return m && farPast({ s: m[1], c: m[2] }); }; F.farListed = on(farListed); F.whyAway = function (w) { w = String(w); if (w === "rules" && F.lost()) w = "norules"; return own(WHY_AWAY, w) || (/\. /.test(w) ? w : ""); }; F.lit = on(lit); F.box = on(function (term, n1, m1) { var p = pkRef(term); if (p && p[0].all) return pkRefs("=" + term, n1, m1)[0].box; return p && { r0: Math.min(p[0].r, p[1].r), r1: Math.max(p[0].r, p[1].r), c0: Math.min(p[0].c, p[1].c), c1: Math.max(p[0].c, p[1].c) }; });
  // why a cell shows the figure a file saved (step MS1b), in the app's words: on its hover and wherever it is said. `why`: what the formula's own
  // words do not say (PORTAL.sources.formulas' reason for its column: "cell", "column", "array", "day", "circle", "tongue", "other"); `still`: a cell it was worked out from
  // was changed here, so nobody trusts a figure that stands still; `here`: the sheet stands as it does in its file, so the formula's letters are this sheet's own (step MN1b); `reads`: the columns it reads, by their headings (point F106)
  function tabHere(name) { try { return !!(host() && I.farFind && I.farFind(name)); } catch (e) { return false; } }      // whether a sheet a kept formula names is a tab here (then that is not why its figure is kept)
  F.whyKept = function (text, why, still, here, reads) {
    var l = reads || [], k = F.kept ? F.kept(text) : {}, part = /^part:/.test(why || "") ? why.slice(5) : k.part;      // (step MN1: "part:NAME" a part of a function as it is written there)
    return "From the file: " + (k.fn ? "the app does not know " + k.fn + " yet." : k.name ? "the app does not know the name " + k.name + " yet." : why === "circle" ? "the sheets read each other in a circle." : why === "array1" ? "it is an array formula." : why === "array" ? "it is one formula over several cells." : typeof k.sheet === "string" && !tabHere(k.sheet) ? "it reads the sheet " + k.sheet + ", which is no tab here." : typeof k.sheet === "string" ? "the app does not work this formula out." : k.sheet ? "it reads another sheet." : k.file ? "it reads another file." : part ? "the app does not take " + part + " as it is written there." : why === "cell" ? "it reads a cell outside this table."
      : why === "order" ? "the columns it reads stand in another order here." : why === "column" || k.column ? "it reads a whole column." : why === "array" ? "it is one formula over several cells." : why === "day" ? "it reads a day, and days show as months here." : why === "big" ? "its answer is over 1,000,000,000,000,000, more than a cell here can hold to its last digit." : why === "tongue" ? "it names a month or a day in a language the app does not know." : why === "other" ? "its months and days are in another language than this sheet's." : "the app does not work this formula out.") +
      (!here && (k.sheet || /^(cell|order|column|array)$/.test(why || "")) ? " Its letters are the file's." : "") + (l.length ? " It reads the " + (l.length === 1 ? "column " : "columns ") + l.slice(0, 5).map(function (n) { return "\u201c" + n + "\u201d"; }).join(", ") + (l.length > 5 ? " and " + (l.length - 5) + " more" : "") + "." : "") + " This is the file's last figure." + (still ? " It does not follow what you change here." : "");
  };
  // (`e`: the error's word, or the error itself: one of TEXT says which part of its form it does not know, step MN1)
  var QS = { few: function (q) { return q[1] + (q[2] === 1 ? " needs at least 1 part." : " needs at least " + q[2] + " parts."); }, many: function (q) { return q[1] + (q[2] === 0 ? " takes no parts." : q[2] === 1 ? " takes 1 part, not more." : " takes " + q[2] + " parts at the most."); },
    row: function (q) { return q[1] < 1 ? "" : "It asks for row " + q[1] + " of cells that have " + (q[2] === 1 ? "1 row." : q[2] + " rows."); }, col: function (q) { return q[1] < 1 ? "" : "It asks for column " + q[1] + " of cells that have " + (q[2] === 1 ? "1 column." : q[2] + " columns."); },
    cells: function () { return "It names several cells where one belongs."; }, wild: function () { return "Nothing was found: here * and ? stand for themselves. With 2 as its fifth part they stand for any letters."; }, wild3: function () { return "Nothing was found: here * and ? stand for themselves. With 2 as its third part they stand for any letters."; },
    pat: function () { return "The pattern looks ahead, behind or back at what it found. That could run without an end, so it is not worked out."; }, patread: function () { return "The pattern cannot be read."; }, patlong: function () { return "The pattern is too long."; },
    // an answer of several cells (step FN2): what is in its way, or why there is none; the names a formula gives itself, and functions of one's own
    cell: function (q) { var a = at(q[1], q[2]), t = String(q[3] == null ? "" : q[3]); return t && !/\S/.test(t) ? "There is something in the way: " + a + " holds only a space." : "There is something in the way: " + a + " holds \u201c" + t.replace(/\s+/g, " ").slice(0, 40).replace(/\. /g, ".\u00a0") + (t.length > 40 ? "\u2026" : "") + "\u201d."; },      // (what to do about it is `mend`'s; a stop inside the words is no end of the sentence)
    merge: function (q) { return "There is something in the way: " + at(q[1], q[2]) + " is a merged cell."; }, lies: function (q) { return "There is something in the way: " + at(q[1], q[2]) + " belongs to the answer of " + at(q[3], q[4]) + "."; },
    foot: function (q) { return "The Total row is in the way: the answer needs " + rowsSaid(q[1]) + " more."; }, room: function (q) { return "It needs " + (q[1] && q[2] ? rowsSaid(q[1]) + " and " + colsSaid(q[2]) : q[1] ? rowsSaid(q[1]) : colsSaid(q[2])) + " more than the table has."; },
    none: function () { return "Its answer holds nothing."; }, norow: function () { return "No row passes the test. Give a third part for what to show then, such as \"None\"."; }, hash: function (q) { return at(q[1], q[2]) + " holds no formula that fills cells."; }, mine: function () { return "The cells after @ have none in this formula\u2019s own row or column."; },
    sides: function (q) { return "The test has " + rowsSaid(q[2]) + ", the list " + rowsSaid(q[1]) + ": both have to be as long."; }, before: function () { return "This formula stands as it was written. Open its cell and press Enter, and it works out all its cells."; },
    name: function (q) { return "\u201c" + q[1] + "\u201d is no name here: a name is a word, never the address of a cell."; }, last: function () { return "What is to be worked out is missing: it is the last part, after the names."; }, lambda: function () { return "This is a function, not a value. Give it its parts in brackets: LAMBDA(x,x*2)(5)."; },
    called: function (q) { return "This function takes " + (q[1] === 1 ? "1 part" : q[1] + " parts") + ", and " + q[2] + (q[2] === 1 ? " was given." : " were given."); }, nofn: function () { return "Its last part has to be a function: LAMBDA(x,x*2), or a name such as SUM."; }, nested: function () { return "Its function answers several cells where one belongs."; },
    turns: function () { return "The function calls itself more than 250 times: give it an end."; }, depth: function (q) { return "Totals in between need more than one column to group by: here there is " + (q[1] === 1 ? "1." : q[1] + "."); }, order: function (q) { return "It can be put in order by columns 1 to " + q[1] + ", below zero the other way round."; },
    longs: function () { return "The lists have to be as long as each other."; }, beside: function () { return "Put the functions side by side: HSTACK(SUM,COUNT)."; } };
  function at(r, c) { return F.addr(r, c); }
  function rowsSaid(n) { return n === 1 ? "1 row" : n + " rows"; }
  function colsSaid(n) { return n === 1 ? "1 column" : n + " columns"; }      // (a pattern of REGEXTEST and its like, step FN3)
  F.why = function (e) { var q = e && e.q && QS[e.q[0]] && QS[e.q[0]](e.q); if (q) return q; return e && e.form ? "TEXT does not know \u201c" + String(e.form).slice(0, 20) + "\u201d in its pattern." : own(WHY, String(e && e.e || e)); }; F.about = function (n) { return own(ABOUT, String(n).toUpperCase()); }; F.example = function (n) { return own(EG, String(n).toUpperCase()); };
})();
