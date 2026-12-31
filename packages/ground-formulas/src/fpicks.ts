// A formula taken apart into choices and written back from them, said as a sentence; what each function does; why a formula fails. It works no formula out: that is the
// engine, which hands in what is asked of it (`Inner`). Nothing here draws. `formulaPicks` is called once and keeps one thing between two calls: the other sources as last
// listed. How a formula is written into a spreadsheet file is not here: it still stands in the old file.
import type { Loose, Tree } from './engine.ts';

// What the engine hands to the picks: its own reader of a formula's letters, its table of functions, the sources there are.
export interface Inner {
  host(): Loose; limits(): Loose; on<F extends (...a: any[]) => any>(f: F): F; FNS: Record<string, Loose>; colAZ(c: number): string; farHome(text: string, own?: Loose): string; farFind?(name: string, own?: string): string; farLow(t: Loose): string;
  farName(n: string, h: string): string; farPast(t: Loose): Loose; farSay(t: Loose): string; farSpoken(text: string, own?: Loose): string; fmKnown(text: string): boolean; fmLex(text: string): Loose[] | null; fmShift(text: string, dr: number, dc: number): string;
  fmTree(text: string): Tree; numSay(v: number): string; refSay(r: Loose): string; tnum(t: string): Loose;
}
// The sentences of the picks, which stand with the app's words: what each function does, one formula with it, why a formula fails, why another source cannot answer.
export interface PicksSaid { FN_ABOUT: Record<string, string>; FN_EXAMPLE: Record<string, string>; FN_WHY: Record<string, string>; FAR_WHY: Record<string, string>; fnReasons(addr: (r: number, c: number) => string): Record<string, (q: Loose[]) => string> }
// What the picks are handed: those two, a few names the engine offers to all, and the sources' one rule of which others fit (asked each time; none where the app has no sources).
export interface PicksAsk {
  inner: Inner; said: PicksSaid; sources(): { linkable(at: Loose, others: Loose[]): Loose } | null | undefined;
  engine: { addr(r: number, c: number): string; kept?(text: string): Loose; lost(): boolean; ref(r: Loose): string; shift(text: string, dr: number, dc: number): string; spoken(text: string, own?: Loose): string };
}

export function formulaPicks(ask: PicksAsk) {
  var I = ask.inner, host = I.host, limits = I.limits, on = I.on, FNS = I.FNS, colAZ = I.colAZ, farHome = I.farHome, farLow = I.farLow, farName = I.farName, farPast = I.farPast, farSay = I.farSay,
    farSpoken = I.farSpoken, fmKnown = I.fmKnown, fmLex = I.fmLex, fmShift = I.fmShift, fmTree = I.fmTree, numSay = I.numSay, refSay = I.refSay, tnum = I.tnum;
  // ---- a formula as picks and back.
  // The Formula card is a description made of values: what a formula does is one of `cards` (its name, its group, its parts in the
  // order they are asked), a part is answered by a click in the sheet or from a short list. Nothing here draws.
  //   cards                [{ k, g, name, say, parts: [{ k: "cells" | "cell" | "val" | "pick" | "num", name, join?, list? }] }]
  //                        (a line of a list: its value, its words in the sentence, its short name on a button)
  //                        a part may also be "col" (a whole column under its heading: $C$2:$C$120), "mine" (this row's cell under
  //                        a heading: C2), "run" (a column from its first row down to this one: C$2:C5) or "else" (what stands where nothing is
  //                        found); `row`: a heading of this row answers it too; `of`: the part whose table (for a value: whose column) it goes with;
  //                        `from`: the part whose heading it is given first; `on: [i, x]`: asked only while part i holds x (no x: anything), else null;
  //                        a card's `end` closes its sentence, `more` is the part a further condition begins at, `find` further words a search
  //                        finds it by, `nf` how its answer is written; `room`: offered where the card has the whole panel for formulas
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
  //                        it stands in, list: [{ t: a name, put: the words that take their place, more: a column is asked next }] }, else null
  //   about(name)       -> what a function does, in a few words ("" for a name the engine does not know); example(name) one formula with it
  //   insert(text, caret, name, last) -> { text, caret, span: { a, b } } a cell's name (B2, B2:B4) written into a formula being
  //                        typed at the caret, as a click in the sheet writes it: `last` the span of a name just
  //                        written by a click, replaced while the caret stands at its end; else added after "=", an operator,
  //                        a bracket, a comma or a colon; null where no name can go (words in quotes, after a figure or a name
  //                        typed, before letters, no "=" first, past the formula's length)
  var CMP = [[">", "is more than", ">"], ["<", "is less than", "<"], ["=", "is equal to", "="], [">=", "is at least", "\u2265"], ["<=", "is at most", "\u2264"], ["<>", "is not", "\u2260"]];
  var SEPS = [[" ", "with a space", "Space"], ["", "with nothing between", "Nothing"], [", ", "with a comma", "Comma"], [" - ", "with a dash", "Hyphen"]];
  var SIGNS = [["*", "times", "\u00d7"], ["+", "plus", "+"], ["-", "minus", "\u2212"], ["/", "divided by", "\u00f7"]];      // two figures of a row
  var ONE: Loose = { sum: "SUM", avg: "AVERAGE", count: "COUNT", min: "MIN", max: "MAX" }, CELLS = [{ k: "cells", name: "The cells" }];
  // how a condition compares: SUMIFS' own ways and "between", which is two of them on one column
  var OPS = [["=", "is", "="], ["<>", "is not", "\u2260"], [">", "is more than", ">"], [">=", "is at least", "\u2265"], ["<", "is less than", "<"], ["<=", "is at most", "\u2264"], ["~", "is between", "\u2026"]];
  // the parts of one condition, the first of them part i of its card; `two`: a second condition, asked only when it is wanted
  function when(i: Loose, two: Loose, of: Loose) {
    var on = two ? [i] : undefined;
    return [{ k: "col", name: "The heading", join: two ? "and where" : "where", of: of, on: on }, { k: "pick", name: "Compared", list: OPS, on: on }, { k: "val", name: "With", row: 1, of: i, on: on }, { k: "val", name: "And", join: "and", row: 1, of: i, on: [i + 1, "~"] }];
  }
  function where(k: Loose, name: Loose, say: Loose, one: Loose, find: Loose) { return { k: k, g: "By headings", name: name, say: say, more: one ? 5 : 4, find: find, parts: (one ? [{ k: "col", name: one }] : []).concat(when(one ? 1 : 0, false, one ? 0 : undefined), when(one ? 5 : 4, true, 0)) }; }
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
  function cardOf(k: Loose): Loose { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].k === k) return CARDS[i]; return null; }
  function quote(t: Loose) { return '"' + String(t).replace(/"/g, '""') + '"'; }
  function termOf(x: Loose) {
    if (!x) return null;
    if (x.k === "ref") return refSay(x); if (x.k === "far") return farSay(x); if (x.k === "rng") return refSay(x.a) + ":" + refSay(x.b);
    if (x.k === "n") return numSay(x.v); if (x.k === "neg" && x.a.k === "n") return "-" + numSay(x.a.v); if (x.k === "s") return quote(x.v);
    return null;
  }
  function pkTerm(typed: Loose) {
    var t = String(typed == null ? "" : typed).trim(), x; if (!t) return "";
    if (/^\$?[A-Za-z]{1,3}\$?[1-9][0-9]{0,6}(:\$?[A-Za-z]{1,3}\$?[1-9][0-9]{0,6})?$/.test(t) || isAll(t)) return t.toUpperCase();
    if (/^'.+\]$/.test(t)) { x = farHome("=" + t).slice(1); if (isFar(x)) return x; }
    x = tnum(t); return x && !x.pct ? numSay(x.v) : quote(t.slice(0, limits().cell));
  }
  function isAll(term: Loose) { return typeof term === "string" && /^(\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3}|\$?[1-9][0-9]{0,6}:\$?[1-9][0-9]{0,6})$/.test(term); }      // whole columns or whole rows
  function isFar(term: Loose) { return typeof term === "string" && /^'#[a-z0-9]{4,12}'\[[a-z0-9_]{1,40}\]$/.test(term); }
  function isCol(x: Loose) { return !!x && (x.k === "rng" || x.k === "far"); }      // a whole column: of this sheet, or of another data source
  function pkShown(term: Loose) { term = String(term == null ? "" : term); return /^".*"$/.test(term) ? term.slice(1, -1).replace(/""/g, '"') : isFar(term) ? farSpoken("=" + term).slice(1) : term; }
  function inList(list: Loose, v: Loose) { return list.some(function (o: Loose) { return o[0] === v; }); }
  // ---- a condition as SUMIFS looks for it, and back: "North", ">5", ">"&F2; words that hold * or ? are looked for as they
  // are written, and a formula typed by hand whose * stands for any letters is no sentence of a card: it stays the reader's own
  function lit(t: Loose) { var x = tnum(t); return x && !x.pct ? numSay(x.v) : quote(t); }
  function critOf(x: Loose) {
    if (x.k === "op" && x.o === "&" && x.a.k === "s" && x.b.k === "ref" && inList(OPS, x.a.v)) return [x.a.v, refSay(x.b)];
    if (x.k !== "s") return isCol(x) || termOf(x) === null ? null : ["=", termOf(x)];
    var m: Loose = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(x.v), op = m[1] || "=", t = m[2]; if (op === "=" || op === "<>") { if (/[*?]/.test(t.replace(/~[*?]/g, ""))) return null; t = t.replace(/~([*?])/g, "$1"); }
    return [op, lit(t)];
  }
  function critSay(op: Loose, v: Loose) {
    var words = /^"/.test(v), ref = !words && /^\$?[A-Z]/.test(v), t = pkShown(v), safe = words && (op === "=" || op === "<>") ? t.replace(/[*?]/g, "~$&") : t;
    if (ref) return op === "=" ? v : quote(op) + "&" + v; if (op !== "=") return quote(op + safe);
    return !words ? v : quote((/^[<>=]/.test(t) ? "=" : "") + safe);
  }
  // the conditions of a formula's arguments from `i` on as the values of a card's parts, else null
  function condsOf(a: Loose, i: Loose) {
    var out = [], c, d, vals: Loose[] = [];
    if ((a.length - i) % 2 || a.length <= i) return null;
    for (; i < a.length; i += 2) { c = isCol(a[i]) ? critOf(a[i + 1]) : null; if (!c) return null; d = out[out.length - 1]; if (d && d[0] === termOf(a[i]) && d[1] === ">=" && c[0] === "<=") { d[1] = "~"; d[3] = c[1]; } else out.push([termOf(a[i]), c[0], c[1], null]); }
    if (out.length > 2) return null; out.forEach(function (x: Loose) { vals = vals.concat(x); }); while (vals.length < 8) vals.push(null); return vals;
  }
  function condsSay(v: Loose, i: Loose) { var l: Loose[] = []; [i, i + 4].forEach(function (k: Loose) { if (v[k] == null) return; if (v[k + 1] === "~") l.push(v[k], critSay(">=", v[k + 2]), v[k], critSay("<=", v[k + 3])); else l.push(v[k], critSay(v[k + 1], v[k + 2])); }); return l; }
  var IFS: Record<string, Loose> = { SUMIF: "sumif", AVERAGEIF: "avgif", COUNTIF: "countif", SUMIFS: "sumif", AVERAGEIFS: "avgif", COUNTIFS: "countif", MAXIFS: "maxif", MINIFS: "minif" };
  // the sentences by headings read from a formula's tree, else null
  function byHeads(x: Loose, a: Loose, T: Loose) {
    var is = function (i: Loose, k: Loose) { return !!a[i] && (a[i].k === k || (k === "rng" && a[i].k === "far")); }, k = x.k === "fn" ? IFS[x.n] : null, v, y, i, part = function (r: Loose, c: Loose) { return refSay({ all: r.a.all, r: r.a.r, c: c, ar: r.a.ar, ac: r.a.ac }) + ":" + refSay({ all: r.b.all, r: r.b.r, c: c, ar: r.b.ar, ac: r.b.ac }); };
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
  function above(cell: Loose) { return fmShift("=" + cell, -1, 0).slice(1); }
  function pkAsked(q: Loose, v: Loose) { return !q.on || (q.on.length > 1 ? v[q.on[0]] === q.on[1] : v[q.on[0]] != null); }
  // one heading's cells: which of a sheet's tables a part of a formula stands in, and under which heading
  function pkRef(term: Loose): Loose { var T: Loose = fmLex("=" + term), n = T ? T.length : 0; return n === 1 && T[0].k === "ref" ? [T[0], T[0], false] : n === 3 && T[0].k === "ref" && T[2].k === "ref" ? [T[0], T[2], true] : null; }
  function pkHeading(term: Loose, tabs: Loose, r: Loose) {
    var p: Loose = pkRef(term), out: Loose = null; if (isFar(term)) { (tabs || []).forEach(function (q: Loose, i: Loose) { var k = q.far && term.indexOf("'#" + q.far + "'[") === 0 ? q.keys.indexOf(q.key(term.slice(q.far.length + 4, -1))) : -1; if (k >= 0) out = { tab: i, c: q.c0 + k }; }); return out; }
    if (!p || p[0].c !== p[1].c) return null; var a = p[0], b = p[1], c = a.c;      // (whole rows end in another column than they begin in: no heading's)
    (tabs || []).forEach(function (q: Loose, i: Loose) {
      if (out || q.far || c < q.c0 || c > q.c1) return;
      if (!p[2]) { if (a.r === r && !a.ar && r >= q.a && r <= q.b) out = { tab: i, c: c, mine: true }; return; }
      if (a.all) { out = { tab: i, c: c, all: true }; return; } if (a.r < q.a || b.r > q.b) return; out = { tab: i, c: c }; if (a.ar && !b.ar && a.r === q.a && b.r === r) out.run = true; else if (a.r !== q.a || b.r !== q.b) out.part = [a.r + 1, b.r + 1];
    });
    return out;
  }
  // a letter or a number pressed in the sheet, as a part of kind `k` takes it: a part that asks for this row's cell, or for a column from its first row down to this
  // one, means that column as a cell of it pressed says it (C2; C$2:C2, `a` the first row under its headings); a row's number cannot stand there (null: the part stays open). undefined: a
  // part that takes a whole column or row, named as it was pressed
  function pkLetter(k: Loose, all: Loose, c: Loose, r: Loose, a: Loose) { if (k === "col" || k === "cells") return undefined; return all !== "col" ? null : k === "run" ? pkColumn({ a: a, b: 0 }, c, "run", r) : colAZ(c) + (r + 1); }
  function pkColumn(q: Loose, c: Loose, k: Loose, r: Loose) { var C = colAZ(c); if (q.far) return farSay({ s: q.far, c: q.keys[c - q.c0] }); return k === "col" ? "$" + C + "$" + (q.a + 1) + ":$" + C + "$" + (q.b + 1) : k === "run" ? C + "$" + (q.a + 1) + ":" + C + (r + 1) : C + (r + 1); }
  function pkFixed(term: Loose) { var p = pkRef(term); if (!p) return term; var say = function (t: Loose) { return refSay({ all: t.all, r: t.r, c: t.c, ar: true, ac: true }); }; return p[2] ? say(p[0]) + ":" + say(p[1]) : say(p[0]); }
  function pkRead(text: Loose) {
    if (typeof text !== "string" || !/^=./.test(text)) return null;
    var x = fmTree(farHome(text)), a = x.args || [], T = a.map(termOf), is = function (i: Loose, k: Loose) { return !!a[i] && (a[i].k === k || (k === "rng" && a[i].k === "far")); }, P = function (k: Loose, vals: Loose) { return { k: k, vals: vals }; }, i;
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
  function pkFull(p: Loose) {
    var c = p && cardOf(p.k), v = p && Array.isArray(p.vals) ? p.vals : [];
    return !!c && c.parts.every(function (q: Loose, i: Loose) { return !pkAsked(q, v) || (q.k === "else" && v[i] === null) || (/^(col|run|mine)$/.test(q.k) && !(q.k === "mine" && q.join) ? (q.k === "col" && isFar(v[i])) || typeof v[i] === "string" && !!pkRef(v[i]) && pkRef(v[i])[2] === (q.k !== "mine") : q.k === "pick" ? inList(q.list, v[i]) : q.k === "num" ? typeof v[i] === "number" && v[i] >= 1 && v[i] <= 999 && v[i] === Math.floor(v[i]) : typeof v[i] === "string" && v[i] !== "" && (q.k !== "cell" || !/[:"]/.test(v[i])) && (q.k !== "mine" || !/^[^"]*:/.test(v[i]))); });
  }
  function pkWrite(p: Loose) {
    if (!pkFull(p)) return ""; var v = p.vals, k = p.k;
    var cs = /^(sum|avg|count|max|min)if$/.test(k) ? condsSay(v, k === "countif" ? 0 : 1) : null, fn: string = ({ sumif: "SUMIF", avgif: "AVERAGEIF", maxif: "MAXIF", minif: "MINIF" } as Record<string, string>)[k] || "COUNTIF";
    var t = k === "find" ? "XLOOKUP(" + [v[2], v[1], v[0]].concat(v[3] == null ? [] : v[3]).join(",") + ")" : cs ? (cs.length === 2 && !/^m/.test(k) ? fn + "(" + cs.concat(k === "countif" ? [] : v[0]) : fn + "S(" + (k === "countif" ? [] : [v[0]]).concat(cs)) + ")"
      : k === "share" ? v[0] + "/SUM(" + v[1] + ")" : k === "grow" ? "IFERROR(" + v[0] + "/" + above(v[0]) + "-1,\"\")" : k === "run" ? "SUM(" + v[0] + ")" : k === "work" ? "NETWORKDAYS(" + v[0] + "," + v[1] + ")" : k === "rank" ? "RANK(" + v.slice(0, 3) + ")"
      : ONE[k] ? ONE[k] + "(" + v[0] + ")" : k === "round" ? "ROUND(" + v[0] + "," + v[1] + ")" : k === "if" ? "IF(" + v[0] + v[1] + v[2] + "," + v[3] + "," + v[4] + ")"
      : k === "join" ? (v[1] ? "CONCAT(" + v[0] + "," + quote(v[1]) + "," + v[2] + ")" : "CONCAT(" + v[0] + "," + v[2] + ")") : k === "part" ? v[0] + "(" + v[2] + "," + v[1] + ")"
      : k === "math" ? v[0] + v[1] + v[2] : k === "today" ? "TODAY()" : k === "days" ? "DAYS(" + v[1] + "," + v[0] + ")" : k === "month" ? "MONTH(" + v[0] + ")" : v[0];
    return ("=" + t).slice(0, limits().fm);
  }
  // how the answer of a formula is written, by the cells it reads (money stays money): `nfAt(r, c)` the number format of a cell of the sheet; the money of a sum, a mean, a largest, a figure
  // brought, money times, plus or minus anything and money shared by what is none; null: no form of its own (a count, a rank, money by money)
  var FIRST: Record<string, Loose> = { SUM: 0, AVERAGE: 0, MIN: 0, MAX: 0, MEDIAN: 0, LARGE: 0, SMALL: 0, SUBTOTAL: 1, ROUND: 0, ROUNDUP: 0, ROUNDDOWN: 0, INT: 0, ABS: 0, IFERROR: 0, IFNA: 0, SUMIFS: 0, AVERAGEIFS: 0, MAXIFS: 0, MINIFS: 0, SUMIF: 2, AVERAGEIF: 2, XLOOKUP: 2, INDEX: 0, IF: 1, AGGREGATE: 2, MINA: 0, MAXA: 0, AVERAGEA: 0, TRIMMEAN: 0, OFFSET: 0, "CEILING.MATH": 0, "FLOOR.MATH": 0 };
  function pkForm(text: Loose, nfAt: Loose): Loose {
    var of = function (x: Loose): Loose {
      if (!x) return null; var a, b, i; if (x.k === "ref" || x.k === "rng") { a = x.k === "ref" ? x : x.a; b = nfAt(a.all === "col" ? 1 : a.r, a.c); return b && /^(cur|acc)$/.test(b.k) ? b : null; } if (x.k === "neg") return of(x.a);
      if (x.k === "op") { a = of(x.a); b = of(x.b); return x.o === "/" ? (b ? null : a) : /^[*+-]$/.test(x.o) ? a || b : null; }
      if (x.k !== "fn" || !Object.prototype.hasOwnProperty.call(FIRST, x.n)) return null; i = FIRST[x.n]; return of(x.args[i] || (/^(SUMIF|AVERAGEIF)$/.test(x.n) ? x.args[0] : null)); };
    return typeof text === "string" && /^=./.test(text) ? of(fmTree(farHome(text))) : null;
  }
  // the words of one part of a sentence, for the card's chips and for a sentence said whole: [[words, true: the reader's own], ...]; null: nothing to say. `x`: its line of `told`, `y`: its heading, `name`: that heading's words
  function pkWords(q: Loose, v: Loose, x: Loose, y: Loose, name: Loose) {
    if (v === '""') return [["an empty cell"]]; if (!y && isFar(v)) { var p0 = pastOf(v); return p0 ? [[p0.head + " \u00b7 " + p0.name, true]] : [["a column that is gone"]]; }      // by its last names
    if (y && (y.mine || q.k !== "cell")) return (y.mine ? [["this row\u2019s"]] : y.all ? [["all of"]] : []).concat([[name, true]]);
    return !x.v ? null : [[q.k === "cells" ? v.replace(/\$/g, "") : /^[$A-Z]+\d*[$:]/.test(v) ? x.v.replace(/\$/g, "") : x.v, true]];
  }
  // a part that is cells is one chip where a card is its sentence alone: what `told` says of its two ends goes with it
  function pkShort(p: Loose) { var c: Loose = cardOf(p.k), q = function (y: Loose) { return y && y.i != null && c.parts[y.i].k === "cells"; }; return pkTold(p).filter(function (x: Loose, j: Loose, l: Loose) { return !((q(l[j - 1]) && x.t) || (q(x) && q(l[j - 2]))); }); }
  // a formula said whole: the sentence of its card, as the card says it, of row `r` and the tables `tabs` (`name(t, c)`: a heading's words); null: no card says it
  function pkSentence(text: Loose, tabs: Loose, r: Loose, name: Loose) {
    var p: Loose = pkRead(text), c: Loose = p && cardOf(p.k), out: Loose[] = []; if (!p || !pkFull(p)) return null;
    pkShort(p).forEach(function (x: Loose) { if (x.i == null || x.t) { out.push([x.t]); return; } var v = p.vals[x.i], y: Loose = typeof v === "string" ? pkHeading(v, tabs, r) : null; out = out.concat(pkWords(c.parts[x.i], v, x, y, y && name(tabs[y.tab], y.c)) || []); }); return out;
  }
  function pkTold(p: Loose) {
    var c = p && cardOf(p.k), v = p && Array.isArray(p.vals) ? p.vals : [], out: Loose[] = []; if (!c) return out;
    out.push({ t: c.say });
    c.parts.forEach(function (q: Loose, i: Loose) {
      var x = v[i]; if (!pkAsked(q, v) || (q.k === "else" && x === null)) return; if (q.join) out.push({ t: q.join });
      if (x == null || x === "") { out.push({ v: "\u2026", i: i }); return; }
      if (q.k === "pick") { var o = q.list.filter(function (y: Loose) { return y[0] === x; })[0]; out.push({ t: o ? o[1] : "\u2026", i: i }); return; }
      var m = q.k === "cells" && !isAll(x) ? /^([^:]+):([^:]+)$/.exec(x) : null;
      if (m) { out.push({ v: m[1], i: i }); out.push({ t: "to" }); out.push({ v: m[2], i: i }); } else out.push({ v: q.k === "num" ? String(x) : pkShown(x), i: i });
    });
    if (c.end) out.push({ t: c.end });
    return out;
  }
  // whether the formula of row `r` can be written into the rows `r0` to `last` of a table, each with its own cells: null, or the first row that would be wrong { r, at: the cell over the data it would
  // read, far: that cell of another sheet by its name; neither where it would name none }. `a`: the first row of the data. Refused only where something wrong would be written: a cell that leaves the sheet, or one over the
  // data that goes with its row and makes the answer an error (it is none with a figure there, with nothing, or with what another row of the data holds), or whose figure or tick is reckoned with (another answer comes where its
  // digits are letters). An empty cell reads as empty, words that do no harm stay allowed, and so does a formula that guards its first row by itself; the row in hand is asked as every other.
  // `o`: { words(r, c): what the cell says once the column is filled, figure(words), ask(text, r, cells): the answer { v } in row r with the words of `cells` [[r, c, words]] standing there, next(r): the first row from r
  // on that is written, own: whose sheet it is }
  var LETTER = 0xe000;      // a figure's digits, and the letters of a tick, as letters of nobody's: as long, in the same places, read back in the answer
  function pkRise(text: Loose, r: Loose, r0: Loose, last: Loose, a: Loose, o: Loose) {
    var gone = function (t: Loose) { return t.split("#REF!").length; }, x: Loose, i: Loose, y, c, t: Loose, R, N, b, up, had: Loose, got: Loose, T: Loose, q, w, lit = function (v: Loose) { return String(v).replace(/^\s*(TRUE|FALSE)\s*$/i.test(v) ? /[a-z]/gi : /\d/g, function (d: Loose) { return String.fromCharCode(LETTER + d.charCodeAt(0)); }); };
    var plain = function (v: Loose) { return typeof v === "string" ? v.replace(/[\ue000-\ue07f]/g, function (d: Loose) { return String.fromCharCode(d.charCodeAt(0) - LETTER); }) : v; }, wrong = function (v: Loose) { return !!(v && v.e); };
    // what could stand there and make no error: nothing, a figure, or another row's word of that column, never what row x holds itself, for `=IF(A2=A1,"",B2*2)` would be tried on another path
    var other = function (c: Loose) { var own = o.words(x, c), y, w; for (y = a; y <= last && y < a + 200; y++) { w = o.words(y, c); if (w !== own && String(w).trim()) return w; } return null; };
    var ways = function (l: Loose) { return [function () { return ""; }, function (z: Loose) { return o.words(x, z[1]) === "1" ? "3" : "1"; }, function (z: Loose) { return other(z[1]); }].some(function (to: Loose) { var n = 0, k = l.map(function (z: Loose) { var w = to(z); if (w === null || w === o.words(x, z[1])) return z; n++; return [z[0], z[1], w]; }); return n > 0 && !wrong(o.ask(t, x, k).v); }); };
    var said = function (l: Loose) { var g = o.ask(t, x, l.map(function (z: Loose) { return [z[0], z[1], lit(z[2])]; })).v; return wrong(g) ? wrong(got) && g.e === got.e : plain(g) === got; };
    for (x = r0; x >= 0 && x <= last; x = o.next ? o.next(x + 1) : x + 1) {
      t = F.shift(text, x - r, 0); if (gone(t) > gone(text)) return { r: x, at: null }; R = pkRefs(t); N = pkRefs(F.shift(text, x - r + 1, 0)); up = []; had = {};
      for (i = 0; i < R.length; i++) {
        b = R[i].box; if (!N[i] || b.r0 >= a || b.r0 === N[i].box.r0) continue;
        for (y = b.r0; y <= Math.min(b.r1, a - 1); y++) for (c = b.c0; c <= Math.min(b.c1, b.c0 + 99); c++) if (!had[y + "," + c]) { had[y + "," + c] = 1; up.push([y, c, String(o.words(y, c))]); }
      }
      if (up.length) {
        got = o.ask(t, x, up).v; q = null; if (wrong(got)) { if (ways(up)) q = up.filter(function (z: Loose) { return ways([z]); })[0] || up[0]; }
        else { w = up.filter(function (z: Loose) { return z[2].trim() && o.figure(z[2]); }); if (w.length && !said(w)) q = w.filter(function (z: Loose) { return !said([z]); })[0] || w[0]; }
        if (q) return { r: x, at: [q[0], q[1]] };
      }
      if (x === r0 && x < r) {      // the heading row of another sheet
        T = fmLex(t) || []; for (i = 0; i < T.length; i++) if (T[i].k === "far" && T[i].p && !T[i].p.a.all && !T[i].p.a.ar && T[i].p.a.r === 0 && wrong(o.ask(t, x).v)) {
          y = t.slice(T[i].a, T[i].b); if (["1", '""', F.shift("=" + y, 1, 0).slice(1)].some(function (z: Loose) { return !wrong(o.ask(t.slice(0, T[i].a) + z + t.slice(T[i].b), x).v); })) return { r: x, at: null, far: F.spoken("=" + y, o.own).slice(1) };
        }
      }
      if (!up.length) return null;
    }
    return null;
  }
  // `n`, `m`: the table's size, so whole columns and rows end where it does (left out: far past its end)
  function pkRefs(text: Loose, n1?: Loose, m1?: Loose) {
    var T = typeof text === "string" && /^=/.test(text) ? fmLex(text) : null, out: Loose[] = [], seen: Loose = {}, n = 0, i = 0; if (!T) return out;
    while (i < T.length) {
      var t = T[i]; if (t.k !== "ref" || (i > 0 && T[i - 1].k === "op" && T[i - 1].v === "!")) { i++; continue; }
      var rng = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref", e = rng ? T[i + 2] : t;
      var box = { r0: Math.min(t.r, e.r), r1: Math.max(t.r, e.r), c0: Math.min(t.c, e.c), c1: Math.max(t.c, e.c) }; if (t.all && n1 > 0) { box.r1 = Math.min(box.r1, n1 - 1); box.c1 = Math.min(box.c1, m1 - 1); } var key = [box.r0, box.r1, box.c0, box.c1].join();
      if (seen[key] == null) seen[key] = n++ % 4;
      out.push({ a: t.a, b: e.b, box: box, n: seen[key] }); i += rng ? 3 : 1;
    }
    return out;
  }
  // what each function does, its example and why a formula fails stand in fpicks-functions-do-examples.js; what is asked of it here goes through the bridge
  var SPOKEN = ask.said, WHY = SPOKEN.FN_WHY, ABOUT = SPOKEN.FN_ABOUT, EG = SPOKEN.FN_EXAMPLE, WHY_AWAY = SPOKEN.FAR_WHY;
  var BEFORE: Record<string, Loose> = { "=": 1, "+": 1, "-": 1, "*": 1, "/": 1, "^": 1, "&": 1, "(": 1, ",": 1, ";": 1, ":": 1, "<": 1, ">": 1, "<=": 1, ">=": 1, "<>": 1 };
  var NAMED = /^(\$?[A-Za-z]{1,3}\$?[0-9]{1,7}(:\$?[A-Za-z]{1,3}\$?[0-9]{1,7})?|\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3}|\$?[0-9]{1,7}:\$?[0-9]{1,7})$/;
  // the name of a box pressed in a sheet: a cell, a range, or with `all` ("col", "row") the whole columns or rows it stands for
  function pkName(b: Loose) { var a, z; if (b.all) { a = b.all === "col" ? colAZ(b.c0) : String(b.r0 + 1); z = b.all === "col" ? colAZ(b.c1) : String(b.r1 + 1); return a + ":" + z; } a = refSay({ r: b.r0, c: b.c0 }); z = refSay({ r: b.r1, c: b.c1 }); return a === z ? a : a + ":" + z; }
  function pkInsert(text: Loose, caret: Loose, name: Loose, last: Loose) {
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
  // the name at the caret held by its `$`, one press after another (the key F4): A1, $A$1, A$1, $A1 and A1 again; a range both its ends -> { text, caret }, or null
  // where no cell is named there
  function pkHold(text: Loose, caret: Loose) {
    var T = /^=/.test(text) ? fmLex(text) : null, i, t, e, say; if (!T) return null;
    for (i = 0; i < T.length; i++) {
      t = T[i]; if (t.k !== "ref") continue; e = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref" ? T[i + 2] : t; if (caret < t.a || caret > e.b) { if (e !== t) i += 2; continue; }
      var to = !t.ar && !t.ac ? [true, true] : t.ar && t.ac ? [true, false] : t.ar ? [false, true] : [false, false], one = function (x: Loose) { return F.ref({ all: x.all, r: x.r, c: x.c, ar: to[0], ac: to[1] }); }; if (t.all) to = [t.all === "row" ? !t.ar : true, t.all === "col" ? !t.ac : true];      // F:F and $F:$F
      say = one(t) + (e === t ? "" : ":" + one(e)); return { text: text.slice(0, t.a) + say + text.slice(e.b), caret: t.a + say.length };
    }
    return null;
  }
  function farNames(text: Loose, caret: Loose) {
    if (!host() || !/^=/.test(text)) return null; var t = text.slice(0, caret), m: Loose = /'((?:[^']|'')+)'\[((?:[^\]]|\]\])*)$/.exec(t), n: Loose = m ? null : /(^|[^'\]])'(?!\[)((?:[^'"]|'')*)$/.exec(t), L = host().list(), a, q: Loose; if ((!m && !n) || (t.replace(/'[^']*'/g, "").split('"').length % 2 === 0)) return null;
    if (m) { a = m.index; q = L.filter(function (x: Loose) { return farLow(x.name) === farLow(m[1].replace(/''/g, "'")); })[0]; return q ? { a: a, b: caret, list: q.cols.filter(function (c: Loose) { return farLow(c.label).indexOf(farLow(m[2].replace(/\]\]/g, "]"))) >= 0; }).map(function (c: Loose) { return { t: c.label, put: farName(q.name, c.label) }; }) } : null; }
    return { a: n.index + n[1].length, b: caret, list: L.filter(function (x: Loose) { return x.cols.length && farLow(x.name).indexOf(farLow(n[2])) >= 0; }).map(function (x: Loose) { return { t: x.name, put: farName(x.name, "").slice(0, -1), more: 1 }; }) };
  }
  // the other data sources as tables a sentence's list offers, of the source `own` (none: a table on a slide or a dashboard): `near` a
  // heading in common with `heads` by the one rule (PORTAL.sources.linkable), `loop` it reads `own` already, so it cannot be read back
  var OTHERS: Loose = null;
  function others(own1: Loose, heads: Loose) {
    var S = ask.sources(), L0 = host() ? host().list() : null, k = JSON.stringify([own1 || "", heads || 0]); if (OTHERS && OTHERS.l === L0 && OTHERS.k === k) return OTHERS.v;
    var L = host() ? host().list().filter(function (q: Loose) { return q.id !== own1 && q.cols.length; }) : [], near: Loose = {};
    if (S && heads) S.linkable({ id: own1 || "", cols: heads.map(function (t: Loose, i: Loose) { return { key: String(i), label: t, kind: "dim" }; }) }, L.map(function (q: Loose) { return { id: q.id, title: q.name, cols: q.cols }; })).offers.forEach(function (o: Loose) { near[o.id] = 1; });
    OTHERS = { l: L0, k: k }; return OTHERS.v = L.map(function (q: Loose) { return { far: q.id, name: q.name, r: -1, a: 0, b: 0, c0: 0, c1: q.cols.length - 1, heads: q.cols.map(function (c: Loose) { return c.label; }), keys: q.cols.map(function (c: Loose) { return c.key; }), figs: q.cols.map(function (c: Loose) { return c.kind === "sum"; }), key: function (k: Loose) { return host().key ? host().key(q.id, k) : k; }, near: !!near[q.id], loop: !!own1 && !!host().loops && host().loops(own1, q.id) }; });
  }
  // a part's column as the engine reads it (the same object while nothing of it changed), or why it cannot be read; null: a part of this sheet
  function farAtTerm(term: Loose) { var m = isFar(term) ? /^'#([a-z0-9]+)'\[(.+)\]$/.exec(term) : null, q = m && host() ? host().column(m[1], m[2]) : null; return m ? (q ? q.why || q : "gone") : null; }
  // what such a column holds, each once, the most met first: [[words, how many]] ([] while its rows are being read)
  function farListed(id: Loose, key: Loose) { var q = host() && host().column(id, key), n = new Map(), out: Loose[] = []; if (!q || q.why) return out; q.vals.forEach(function (v: Loose) { var t = v === null ? "" : typeof v === "number" ? numSay(v) : v; n.set(t, (n.get(t) || 0) + 1); }); n.forEach(function (k: Loose, t: Loose) { out.push([t, k]); }); return out.sort(function (a: Loose, b: Loose) { return b[1] - a[1]; }); }
  var own = function (o: Loose, k: Loose) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : ""; }, F: PicksAsk['engine'] = ask.engine;
  function pastOf(term: Loose) { var m = isFar(term) ? /^'#([a-z0-9]+)'\[(.+)\]$/.exec(term) : null; return m && farPast({ s: m[1], c: m[2] }); }
  function tabHere(name: Loose) { try { return !!(host() && I.farFind && I.farFind(name)); } catch (e) { return false; } }
  var QS = SPOKEN.fnReasons(function (r: Loose, c: Loose) { return F.addr(r, c); });
  // why a cell shows the figure a file saved, in the app's words: on its hover and wherever it is said. `why`: what the formula's own
  // words do not say (PORTAL.sources.formulas' reason for its column: "cell", "column", "array", "day", "circle", "tongue", "other"); `still`: a cell it was worked out from
  // was changed here, so nobody trusts a figure that stands still; `here`: the sheet stands as it does in its file, so the formula's letters are this sheet's own; `reads`: the columns it reads, by their headings
  // (`e`: the error's word, or the error itself: one of TEXT says which part of its form it does not know)
  return {
    quote: quote,
    cards: CARDS,
    parts: on(pkRead),
    write: on(pkWrite),
    told: on(pkTold),
    short: on(pkShort),
    words: pkWords,
    sentence: on(pkSentence),
    form: on(pkForm),
    farFig: function (id: Loose, key: Loose) { var q = host() && host().list().filter(function (x: Loose) { return x.id === id; })[0], k = q && host().key ? host().key(id, key) : key; return !!q && q.cols.some(function (c: Loose) { return c.key === k && (c.kind === "sum" || c.kind === "avg"); }); },
    term: on(pkTerm),
    shown: pkShown,
    refs: on(pkRefs),
    rise: on(pkRise),
    insert: on(pkInsert),
    nameOf: pkName,
    isAll: isAll,
    hold: on(pkHold),
    asked: pkAsked,
    heading: on(pkHeading),
    column: on(pkColumn),
    letter: on(pkLetter),
    fixed: on(pkFixed),
    full: on(pkFull),
    isFar: isFar,
    others: others,
    namesAt: on(farNames),
    farAt: farAtTerm,
    farPast: pastOf,
    farListed: on(farListed),
    whyAway: function (w: Loose) { w = String(w); if (w === "rules" && F.lost()) w = "norules"; return own(WHY_AWAY, w) || (/\. /.test(w) ? w : ""); },
    lit: on(lit),
    box: on(function (term: Loose, n1: Loose, m1: Loose) { var p = pkRef(term); if (p && p[0].all) return pkRefs("=" + term, n1, m1)[0].box; return p && { r0: Math.min(p[0].r, p[1].r), r1: Math.max(p[0].r, p[1].r), c0: Math.min(p[0].c, p[1].c), c1: Math.max(p[0].c, p[1].c) }; }),
    whyKept: function (text: Loose, why: Loose, still: Loose, here: Loose, reads: Loose) {
    var l = reads || [], k = F.kept ? F.kept(text) : {}, part = /^part:/.test(why || "") ? why.slice(5) : k.part;      // ("part:NAME" a part of a function as it is written there)
    return "From the file: " + (k.fn ? "the app does not know " + k.fn + " yet." : k.name ? "the app does not know the name " + k.name + " yet." : why === "circle" ? "the sheets read each other in a circle." : why === "array1" ? "it is an array formula." : why === "array" ? "it is one formula over several cells." : typeof k.sheet === "string" && !tabHere(k.sheet) ? "it reads the sheet " + k.sheet + ", which is no tab here." : typeof k.sheet === "string" ? "the app does not work this formula out." : k.sheet ? "it reads another sheet." : k.file ? "it reads another file." : part ? "the app does not take " + part + " as it is written there." : why === "cell" ? "it reads a cell outside this table."
      : why === "order" ? "the columns it reads stand in another order here." : why === "column" || k.column ? "it reads a whole column." : why === "array" ? "it is one formula over several cells." : why === "day" ? "it reads a day, and days show as months here." : why === "big" ? "its answer is over 1,000,000,000,000,000, more than a cell here can hold to its last digit." : why === "tongue" ? "it names a month or a day in a language the app does not know." : why === "other" ? "its months and days are in another language than this sheet's." : "the app does not work this formula out.") +
      (!here && (k.sheet || /^(cell|order|column|array)$/.test(why || "")) ? " Its letters are the file's." : "") + (l.length ? " It reads the " + (l.length === 1 ? "column " : "columns ") + l.slice(0, 5).map(function (n: Loose) { return "\u201c" + n + "\u201d"; }).join(", ") + (l.length > 5 ? " and " + (l.length - 5) + " more" : "") + "." : "") + " This is the file's last figure." + (still ? " It does not follow what you change here." : "");
  },
    why: function (e: Loose) { var q = e && e.q && QS[e.q[0]] && QS[e.q[0]](e.q); if (q) return q; return e && e.form ? "TEXT does not know \u201c" + String(e.form).slice(0, 20) + "\u201d in its pattern." : own(WHY, String(e && e.e || e)); },
    about: function (n: Loose) { return own(ABOUT, String(n).toUpperCase()); },
    example: function (n: Loose) { return own(EG, String(n).toUpperCase()); },
  };
}
