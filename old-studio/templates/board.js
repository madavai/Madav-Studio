// A board to decide at (plan step TD6 of docs/plan-editor.md, section 17; the owner's observation 176, T6: "The meeting moves the
// cards: keep, grow or cut. Next year's budget follows each move, and the board is kept as the decision." "Drag a card, or press it to
// move it on"). A chart of one grouping drawn as a board: its members are cards, moved between named columns, each column a rule on
// the figure (a per cent: Keep 0, Grow 10, Cut -100), the total following. Values in, values out: no page, no screen, no store, no
// clock (the day a board is decided is handed in). The KPI engine draws it on a dashboard's tile and on a slide's chart alike
// (observation 274). Where it is kept: this browser, a table of its own ("portal.boards"), as a plan of SC-D
// (observation 332); shared needs the shared store, and waits on the owner. tools/check-board.mjs runs it, tests/test_board.py that.
//
//   COLS                         the columns when none are given: [["Keep", 0], ["Grow", 10], ["Cut", -100]]
//   clean(bd)                    a board's columns as kept on the description: { c: [[name, per cent]] } (2 to 5, names up to 24
//                                letters, per cents whole from -100 to 200), or null; `true` or {} gives the columns of COLS
//   parse(names, rules, bd)      the two rows of the panel ("Keep, Grow, Cut" and "0, 10, -100") made one board's columns, or { why }
//   names(bd), rules(bd)         the two rows' words back
//   row(r), table(t)             one board's row ({ p: { member: column }, at: "YYYY-MM-DD" | "" }) and the boards' table cleaned
//                                ({ "<page>|<chart>": row }, at most 200 boards, 200 places a board)
//   move(r, card, col, n)        the row with the card in column `col` (0 the first: no place kept); a move clears the day decided
//   next(r, card, n, by)         the row with the card moved on by `by` (1 or -1; past the last back to the first)
//   col(r, card, n)              the column a card stands in
//   figs(cards, r, bd)           -> { cols: [{ n, p, cards: [keys], now, after }], now, after }: cards [{ k, v }], each column's figure
//                                the sum of its cards and after its rule that times (1 + p / 100)
//   decide(r, day), undecide(r)  the row stamped with the day it was decided, and taken back
//   decision(cards, r, bd)       the decision's table: [[card, column, figure, after]] in the cards' order
//   says(f, o)                   the foot's words: o { fmt(v), at, lang } -> text
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var COLS = [["Keep", 0], ["Grow", 10], ["Cut", -100]], DAY = /^\d{4}-\d{2}-\d{2}$/;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function text(t, n) { return typeof t === "string" || typeof t === "number" ? String(t).replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function pct(v) { v = Math.round(+v); return isFinite(v) ? Math.max(-100, Math.min(200, v)) : null; }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function clean(bd) {
    if (bd === true || bd === 1 || (isObj(bd) && !Array.isArray(bd.c))) return { c: copy(COLS) };
    if (!isObj(bd)) return null;
    var c = [], seen = {};
    bd.c.slice(0, 20).forEach(function (x) { if (!Array.isArray(x) || c.length >= 5) return; var n = text(x[0], 24), p = pct(x[1]); if (!n || p === null || seen[n.toLowerCase()]) return; seen[n.toLowerCase()] = 1; c.push([n, p]); });
    return c.length >= 2 ? { c: c } : { c: copy(COLS) };
  }
  function cols(bd) { var b = clean(bd); return b ? b.c : copy(COLS); }
  function names(bd) { return cols(bd).map(function (x) { return x[0]; }).join(", "); }
  function rules(bd) { return cols(bd).map(function (x) { return String(x[1]); }).join(", "); }
  function parse(nm, rl, bd) {
    var was = cols(bd), N = nm == null ? was.map(function (x) { return x[0]; }) : String(nm).split(",").map(function (s) { return text(s, 24); }).filter(Boolean);
    var P = rl == null ? was.map(function (x) { return x[1]; }) : String(rl).split(",").map(function (s) { return s.trim(); }).filter(function (s) { return s !== ""; });
    if (N.length < 2 || N.length > 5) return { why: "A board has 2 to 5 columns, their names parted by commas." };
    if (P.some(function (s) { return !/^[+-]?\d+(\.\d+)?%?$/.test(s); })) return { why: "Each column's rule is a per cent, such as 0, 10 or -100." };
    P = P.map(function (s) { return pct(parseFloat(s)); });
    var c = N.map(function (n, i) { return [n, P[i] != null ? P[i] : 0]; });
    var low = c.map(function (x) { return x[0].toLowerCase(); }); if (low.some(function (x, i) { return low.indexOf(x) !== i; })) return { why: "Each column needs a name of its own." };
    return { bd: { c: c } };
  }
  function row(r) {
    var o = { p: {}, at: "" }; if (!isObj(r)) return o; var n = 0;
    if (isObj(r.p)) Object.keys(r.p).forEach(function (k) { var nm = text(k, 120), v = Math.round(+r.p[k]); if (!nm || !(v >= 1 && v <= 4) || n >= 200) return; o.p[nm] = v; n++; });
    if (typeof r.at === "string" && DAY.test(r.at)) o.at = r.at;
    return o;
  }
  function table(t) {
    var out = {}, n = 0; if (!isObj(t)) return out;
    Object.keys(t).forEach(function (k) { if (n >= 200 || typeof k !== "string" || k.length > 120 || !/^[^|]{1,60}\|[\w-]{1,40}$/.test(k)) return; var r = row(t[k]); if (!Object.keys(r.p).length && !r.at) return; out[k] = r; n++; });
    return out;
  }
  function col(r, card, n) { var v = row(r).p[text(card, 120)] || 0; return v < (n || COLS.length) ? v : 0; }
  function move(r, card, c, n) {
    var o = row(r), k = text(card, 120); if (!k) return o; n = n || COLS.length; c = Math.round(+c);
    if (!(c >= 0 && c < n)) return o;
    if (c) o.p[k] = c; else delete o.p[k]; o.at = ""; return o;
  }
  function next(r, card, n, by) { n = n || COLS.length; var c = col(r, card, n); return move(r, card, ((c + (by === -1 ? -1 : 1)) % n + n) % n, n); }
  function num(v) { return typeof v === "number" && isFinite(v) ? v : 0; }
  function after(v, p) { return num(v) * (100 + p) / 100; }
  function figs(cards, r, bd) {
    var C = cols(bd), R = row(r), out = { cols: C.map(function (x) { return { n: x[0], p: x[1], cards: [], now: 0, after: 0 }; }), now: 0, after: 0 };
    (Array.isArray(cards) ? cards : []).forEach(function (c) {
      if (!c) return; var i = col(R, c.k, C.length), x = out.cols[i], v = num(c.v);
      x.cards.push(c.k); x.now += v; x.after += after(v, x.p); out.now += v; out.after += after(v, x.p);
    });
    return out;
  }
  function decide(r, day) { var o = row(r); if (typeof day === "string" && DAY.test(day)) o.at = day; return o; }
  function undecide(r) { var o = row(r); o.at = ""; return o; }
  function decision(cards, r, bd) {
    var C = cols(bd), R = row(r);
    return (Array.isArray(cards) ? cards : []).filter(Boolean).map(function (c) { var i = col(R, c.k, C.length); return [String(c.n != null ? c.n : c.k), C[i][0], num(c.v), after(c.v, C[i][1])]; });
  }
  var W = {
    en: { now: "Now", aft: "after the board", on: "Decided on", not: "Not decided" },
    fr: { now: "Maintenant", aft: "après le tableau", on: "Décidé le", not: "Pas décidé" },
    es: { now: "Ahora", aft: "tras el tablero", on: "Decidido el", not: "Sin decidir" }
  };
  function says(f, o) {
    o = o || {}; var w = W[o.lang] || W.en, fmt = typeof o.fmt === "function" ? o.fmt : function (v) { return String(Math.round(v)); }, ch = num(f && f.after) - num(f && f.now);
    return w.now + " " + fmt(num(f && f.now)) + " \u00b7 " + w.aft + " " + fmt(num(f && f.after)) + ", " + (ch > 0 ? "+" : ch < 0 ? "\u2212" : "") + fmt(Math.abs(ch)) + " \u00b7 " + (o.at ? w.on + " " + o.at : w.not);
  }
  G.PORTAL.board = { COLS: copy(COLS), clean: clean, parse: parse, names: names, rules: rules, row: row, table: table, move: move, next: next, col: col, figs: figs, decide: decide, undecide: undecide, decision: decision, says: says };
})();
