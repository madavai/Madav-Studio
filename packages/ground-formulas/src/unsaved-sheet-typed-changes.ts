// A sheet's typed changes: written as plain values since it was opened, in parts, and done again on the sheet as it was opened; and the words typed in them. Values in, values out.
// The rules of a sheet are handed in and asked each time, and so is the clock that says when a while is over.
// A set remembers, beside each step of a sheet, how many written acts stand up to it: writing and doing again ask the same memory, so a page makes one set and keeps it.

type Loose = Record<string, any>;                                    // a sheet, an act of it, a step: as the sheet's own rules hold them
export interface ActPart { end: object | null; n: number }           // a part that is kept: the step it ends at, and how many acts stand up to there
export interface NewPart extends ActPart { keep: number; acts: Loose[]; whole: boolean }      // how many parts stay, and the acts of the one part more; `whole` false: an act could not be written
export interface Trail { s: Loose; at: number[] | null }             // the sheet before an act, and its cell
export interface Replay { ends: ActPart[]; parts: ActPart[]; trail: Trail[]; sheet(): Loose; more(ms: number): boolean }
export interface TypedAsk {
  rows(sheet: Loose): number; cols(sheet: Loose): number; raw(sheet: Loose, row: number, column: number): unknown; steps(sheet: Loose): Loose[];
  act(sheet: Loose, a: Loose): Loose; sheet(table: Loose): Loose; table(sheet: Loose): Loose;
  now(): number;                                                     // the time, in milliseconds
}

export function typed(l: Loose[][], n: number): { words: string[]; more: number } {
  var by = new Map<string, string>(), all: string[]; l.forEach(function (p) { p.forEach(function (a) {
    var t = a.k === "put" || a.k === "edit" || a.k === "paste" ? String(a.t != null ? a.t : a.text || "").split(/[\t\n]/)[0]!.trim() : ""; if (!t) return; var k = a.k + String(a.at || JSON.stringify(a.box)); by["delete"](k); by.set(k, t);
  }); }); all = Array.from(by.values()).reverse(); return { words: all.slice(0, n), more: Math.max(0, all.length - n) };
}
// two keys of one typing in one cell (`was`: the sheet as that typing began): the later words alone are written
function sameTyping(a: Loose, b: Loose): boolean { return a.k === "put" && b.k === "put" && !!a.was && a.was === b.was && a.at[0] === b.at[0] && a.at[1] === b.at[1]; }

export function typedChanges(X: TypedAsk) {
  var MANY = 20000, AT = new WeakMap<object, number>();      // AT: how many written acts stand up to a node
  function mark(s: Loose): string {
    var n = X.rows(s), t = 7, eat = function (r: any[]) { r.forEach(function (w) { w = String(w == null ? "" : w); for (var i = 0; i < w.length; i++) t = (t * 31 + w.charCodeAt(i)) >>> 0; t = (t * 31 + 9) >>> 0; }); };
    var m = X.cols(s), row = function (r: number) { var l = []; for (var c = 0; c < m; c++) l.push(X.raw(s, r, c)); return l; }, r;      // a formula by its words: its result may be another tomorrow
    for (r = 0; r < Math.min(200, n); r++) eat(row(r)); for (r = Math.max(200, n - 200); r < n; r++) eat(row(r)); return [n, m, t].join(".");
  }
  function part(parts: ActPart[], nodes: Loose[]): NewPart | null {
    var at = new Map<unknown, number>(), keep = 0, from = 0, n: number, out: Loose[] = [], i: number, a: Loose, x: any, whole = true; nodes.forEach(function (q, i) { at.set(q, i); });
    while (keep < parts.length && at.has(parts[keep]!.end) && at.get(parts[keep]!.end)! >= from) { from = at.get(parts[keep]!.end)! + 1; keep++; } n = keep ? parts[keep - 1]!.n : 0;
    if (from >= nodes.length && keep === parts.length) return null;
    for (i = from; i < nodes.length; i++) {
      a = Object.assign({}, nodes[i]!.a); delete a.was; if (nodes[i]!.j) a.j = 1;
      if (a.of) { x = nodes[i]!.of; delete a.of; if (x && x.n === 0) a.from0 = { at: 0 }; else if (x && AT.has(x) && at.has(x)) a.from0 = { at: AT.get(x) }; else { x = nodes[i]!.a.of; if (X.rows(x) * X.cols(x) > MANY) { whole = false; break; } a.from0 = { table: X.table(x) }; } }
      a = JSON.parse(JSON.stringify(a)); if (out.length && sameTyping(nodes[i - 1]!.a, nodes[i]!.a)) out[out.length - 1] = a; else out.push(a); AT.set(nodes[i]!, n + out.length);
    }
    return { keep: keep, acts: out, end: nodes[i - 1] || null, n: n + out.length, whole: whole };
  }
  function replay(parts: Loose[][], sheet: Loose): Replay {
    var s = sheet, all: [Loose, number][] = [], need: Record<number, number> = {}, held: Record<number, Loose> = {}, i = 0, ends: ActPart[] = [], trail: Trail[] = []; parts.forEach(function (l, k) { l.forEach(function (a) { if (a.from0 && a.from0.at != null) need[a.from0.at] = 1; all.push([a, k]); }); }); if (need[0]) held[0] = s;
    var note = function (k: number) { var l = X.steps(s); ends[k] = { end: l[l.length - 1] || null, n: i }; };
    return { ends: ends, parts: ends, trail: trail, sheet: function () { return s; }, more: function (ms) {
      for (var t = X.now(); i < all.length && X.now() - t < ms;) {
        var a = all[i]![0], k = all[i]![1], f = a.from0, one = !a.j, bx: Loose; if (a.j) { a = Object.assign({}, a); delete a.j; } if (f) { a = Object.assign({}, a); delete a.from0; a.of = f.at != null ? held[f.at] || s : X.sheet(f.table); } var was = s; s = X.act(s, a); i++; bx = Array.isArray(a.box) ? a.box[0] : a.box; if (s !== was && (one || !trail.length)) { trail.push({ s: was, at: Array.isArray(a.at) && a.at.length === 2 ? a.at.slice() : bx && bx.r0 >= 0 && bx.c0 >= 0 ? [bx.r0, bx.c0] : null }); if (trail.length > 50) trail.shift(); } if (need[i]) held[i] = s;
        var l = X.steps(s), z = l[l.length - 1]; if (z) AT.set(z, i); if (i === all.length || all[i]![1] !== k) note(k);
      } return i >= all.length;
    } };
  }
  return { mark: mark, part: part, replay: replay };
}
