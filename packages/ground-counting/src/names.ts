// The name of a value in a column. A workbook's per cent, money or hour used as a name is named as its sheet shows it ("25%", "$1,234.50", "7:45"), where its bare figure would be
// "0.25", "1234.5", "0.322916666666667". Values in, values out. What was read of a name is remembered, so the rules are made once a page (`namesRules`).
//
// A column that already holds a workbook's figures named the older way keeps that way, for itself and for every later file; every other column names them as the sheet shows them. No kept
// name is ever read as another or written anew. Which way a column goes is written once in its source, and never changes by itself.

type Loose = Record<string, any>;
interface Read { v: number; x?: number; s: string }                   // a name read: its figure, an hour's every digit, what it is written with
export interface Look { s?: string; d?: number | null; th?: number }  // a column's look: its sign, its decimals, 0 without thousands
export interface Kept extends Look { x?: string[] }                   // what a column keeps of its names: its look, and the names that went where the look would write them otherwise
export type Comparing = (a: string, b: string) => number;
export type NameOrder = readonly string[] | unknown;                  // how the names of a column stand: a column's own order as a list, else whether it is named as its sheet shows
interface Found { n: number; a: unknown; by: Map<string, number[]> }
export interface SheetForm { k: string; cur?: string; d?: number | null; th?: number }      // a cell's own number format
export interface NamesAsk {
  signs(): Loose | null | undefined;                                  // the app's one table of money's signs
  figWords(v: number, form: SheetForm): string | null;                // a figure in the words of a number format; null where nobody can say it yet
  empty(name: string): boolean;                                       // is it the name of an empty cell?
}
export interface Names {
  fig(name: unknown): number | null;                                  // the figure a name says (0.25 for "25%", 10.5 for "$10.50"), null for words
  sign(name: unknown): string | null;                                 // what it is written with: "%", ":", a money sign, "" plain digits, null for words
  // The name of a workbook's cell by its words ("10.5"; a per cent comes as "25%") and its own number format; null where its words are its name. It always holds the whole figure,
  // with at least the decimals of its format, so two figures never share a name and no later file renames one ("$10.504" beside "$10.50").
  show(words: unknown, form?: SheetForm | null): string | null;
  bare(name: unknown): string;                                        // the bare figure of a name, as a formula reads it
  look(names: readonly unknown[] | null | undefined, d?: number | null, th?: number): Look | null;      // the one look of names with a sign; null where they have two, or none
  // What a column keeps of its names beside its way: `stood` those before, `now` those that stand (null: another table of its sheet is counted, so each is remembered), `M` what it kept.
  // So nothing somebody holds by a name is lost while a file does not bring it.
  kept(stood: readonly string[] | null | undefined, now: readonly string[] | null, M?: Kept | null, L?: Look | null, bare?: unknown): Kept | null;
  // Names that come into a column where `stood` stand: a list as long, each name's own. An amount has one name in a column: a name that stands is itself; else the name its amount stands
  // under; else the one it had before it went; else it is written in the column's look; else as it is. `how`: "list" or "book", another file's rows; "again", the same sheet once more;
  // "typed", typed in a column of plain figures; left out, the first names of a new source.
  one(names: readonly string[], stood?: readonly string[] | null, how?: string, M?: Kept | null): string[];
  by(dim?: { mine?: readonly string[]; sheet?: unknown } | null): NameOrder;                        // what `sorter` asks of a column
  places(hand: readonly unknown[] | null | undefined, names: readonly string[]): Map<string, number>;      // a name's place by an own order
  // How the names of a column stand in order: amounts by their figure ("5%" before "10%") and words after them, or by the column's own list, an empty one last; null: as ever.
  sorter(names: readonly unknown[] | null | undefined, on: NameOrder): Comparing | null;
  several(names: readonly string[], sep: string, ons: readonly NameOrder[]): Comparing | null;      // the same for the names of several groupings joined by `sep`
  ordered(keys: readonly string[], nm: (key: string) => string, on: NameOrder | ((names: string[]) => Comparing | null)): string[];
  // Two sources that meet by a name: the places in a column's names of a name of another; `a`, `b` whether the two are named as their sheet shows. By the figure where one is, else by the name.
  meet(names: readonly unknown[], name: unknown, a: unknown, b: unknown): number[];
}

export function namesRules(ask: NamesAsk): Names {
  var DIGITS = /^-?\d*\.?\d+(?:e[-+]?\d+)?$/i, MONEY = /^(-?)([^\d\s.,:%-]{1,4}) ?(\d[\d,]*(?:\.\d+)?|\.\d+)$/, HOURS = /^(-?)(\d+):([0-5]\d)(?::([0-5]\d))?$/, SIGNS: Loose = null!, READ: Map<string, Read | null> = new Map();
  function has(o: object, k: string): boolean { return Object.prototype.hasOwnProperty.call(o, k); }
  function known(t: string): boolean { if (!SIGNS) { SIGNS = {}; var S = ask.signs() || {}; Object.keys(S).forEach(function (k: string) { SIGNS[k] = 1; SIGNS[String(S[k]).trim().toUpperCase()] = 1; }); } return has(SIGNS, t.toUpperCase()); }      // money's signs by the app's one table: "A12" is no 12
  function read0(s: any): Read | null {
    var m: any; if (DIGITS.test(s)) return { v: +s, s: "" };
    if (/%$/.test(s)) return DIGITS.test(s.slice(0, -1)) ? { v: full(+s.slice(0, -1) / 100), s: "%" } : null;
    if ((m = MONEY.exec(s)) && known(m[2]) && (m[3].indexOf(",") < 0 || /^\d{1,3}(,\d{3})+(\.\d+)?$/.test(m[3]))) return { v: +(m[1] + m[3].replace(/,/g, "")), s: m[2].toUpperCase() };
    m = HOURS.exec(s); if (!m) return null; s = (m[1] ? -1 : 1) * (+m[2] * 3600 + m[3] * 60 + (+m[4] || 0)) / 86400; return { v: full(s), x: s, s: ":" };
  }
  function read(t: any): Read | null { t = String(t == null ? "" : t); if (t.length > 40 || !/\d/.test(t)) return null; var r = READ.get(t); if (r === undefined) { if (READ.size > 20000) READ.clear(); READ.set(t, r = read0(t)); } return r; }
  function fig(t: unknown): number | null { var r = read(t); return r ? r.v : null; }
  function sign(t: unknown): string | null { var r = read(t); return r ? r.s : null; }
  function full(v: number): number { return +v.toPrecision(15); }      // a figure as the app keeps one: its fifteen digits, so 0.1 + 0.2 is 0.3
  function id(v: number): string { var s = v * 86400, n = Math.round(s); return n && Math.abs(n) < 1e9 && Math.abs(s - n) <= 1e-14 * Math.abs(n) ? "s" + n : String(full(v)); }      // one figure, whichever way it was written: hours are parts of a day, the same where they are the same second
  function show(t: any, f?: SheetForm | null): string | null {
    var x, w; t = String(t == null ? "" : t); if (/%$/.test(t)) return DIGITS.test(t.slice(0, -1)) ? t : null;
    if (!f || !/^(cur|dur|pct)$/.test(f.k) || !DIGITS.test(t)) return null; x = full(+t); if (f.k === "pct") return String(full(x * 100)) + "%";
    w = ask.figWords(x, f); if (w && f.k === "cur" && f.th !== 0) w = w.replace(/\d+/, function (n: string) { return n.replace(/\B(?=(\d{3})+$)/g, ","); });
    return w && fig(w) !== null && id(fig(w)!) === id(x) && sign(w) ? w : null;      // (hours finer than a second, a sign the app does not know: the figure itself says it whole)
  }
  function bare(t: unknown): string { var r = read(t); return r ? r.s === ":" ? String(r.x) : String(full(r.v)) : String(t); }      // the bare figure of a name, as the reader writes one (an hour's as its file has it, every digit): what a formula reads
  function look(names: readonly unknown[] | null | undefined, d?: number | null, th?: number): Look | null {
    var s: any = null, two = false, least = 9; (names || []).forEach(function (t: unknown) { var r = read(t), at; if (!r || !r.s) return; if (s === null) s = r.s; else if (s !== r.s) two = true; at = String(t).indexOf("."); least = Math.min(least, at < 0 ? 0 : String(t).length - at - 1); });
    if (s === null || two) return null; var L: Look = { s: s }; if (s !== "%" && s !== ":") { L.d = d == null ? least : d; if (th === 0) L.th = 0; } return L;
  }
  function worn(v: number, L?: Look | null): string | null {      // a figure in a column's look, null where it cannot be
    if (!L || !L.s) return null; if (L.s === "%") return String(full(v * 100)) + "%"; var S = ask.signs() || {}, cur: string = Object.keys(S).filter(function (k: string) { return String(S[k]).trim().toUpperCase() === L.s; })[0] || L.s;
    return show(String(v), L.s === ":" ? { k: "dur" } : L.th === 0 ? { k: "cur", cur: cur, d: L.d, th: 0 } : { k: "cur", cur: cur, d: L.d });
  }
  var CODE = /^0\d+$/;      // "0012" is a code, never the amount 12: it takes no other name and no column's look (288:00, 1200%). Digits alone, as the reader has it (`padded`): 07:30, 05%, $05.00 and 05.5 are amounts, written with a nought in front
  var MOST = 5000;      // the names a column remembers: the newest that went
  function kept(stood: readonly string[] | null | undefined, now: readonly string[] | null, M?: Kept | null, L?: Look | null, bare?: unknown): Kept | null {
    var on: Loose = {}, x: string[] = [], seen: Loose = {}, had: Loose = {}, anew: Loose = {}; M = M || {}; (stood || []).concat(M.x || []).forEach(function (t: string) { had["$" + t] = 1; }); L = M.s ? M : L || {};
    (now || []).forEach(function (t: string) { var r; on["$" + t] = 1; if (!has(had, "$" + t) && (r = read(t))) anew[id(r.v)] = 1; });      // an amount called otherwise than ever before: by hand, on its sheet; the name before it is not remembered
    (M.x || []).concat(stood || []).forEach(function (t: string) { var r; if (has(on, "$" + t) || has(seen, "$" + t)) return; seen["$" + t] = 1; r = read(t); if (r && now === null) x.push(t); else if (r && !has(anew, id(r.v)) && worn(r.x === undefined ? r.v : r.x, L) !== t && !(bare && !r.s && String(+t) === t)) x.push(t); });
    var o: Kept = {}; if (L.s) { o.s = L.s; if (L.d != null) o.d = L.d; if (L.th === 0) o.th = 0; } if (x.length) o.x = x.slice(-MOST); return o.s || o.x ? o : null;
  }
  function one(names: readonly string[], stood?: readonly string[] | null, how?: string, M?: Kept | null): string[] {
    var is: Loose = {}, was: Loose = {}, by: Loose = {}, wasBy: Loose = {}, figs: Loose = {}, wasFig: Loose = {}, plain: Loose = {}, wasPlain: Loose = {}, own: Loose = {};
    var put = function (l: readonly string[] | undefined | null, is: Loose, by: Loose, figs: Loose, plain: Loose) { (l || []).forEach(function (t: string) { var r = read(t), k; is["$" + t] = 1; if (!r) return; k = id(r.v); if (r.s) { if (!has(by, r.s + "|" + k)) by[r.s + "|" + k] = t; } else if (!has(plain, k)) plain[k] = t; if (!has(figs, k)) figs[k] = t; else if (figs[k] !== t) figs[k] = null; }); };
    put(stood, is, by, figs, plain); if (how && M) put(M.x, was, wasBy, wasFig, wasPlain);
    var now: Loose = {}; names.forEach(function (t: string) { now["$" + t] = 1; }); if (how && how !== "list") names.forEach(function (t: string) { var r = read(t), k; if (!r) return; k = id(r.v); own[k] = (own[k] || 0) | (r.s ? 1 : 2); });
    return names.map(function (t: string) {
      var r = has(is, "$" + t) || CODE.test(t) ? null : read(t), f, k, two; if (!r) return t; f = id(r.v); k = r.s + "|" + f; if (how === "again" && r.s && figs[f]) return figs[f]; if (has(was, "$" + t)) return t; if (how === "again" && figs[f]) return figs[f]; if (how === "typed" && figs[f] && !has(now, "$" + figs[f])) return t;
      two = !how || own[f] === 3;
      if (r.s) return has(by, k) ? by[k] : (by[k] = has(wasBy, k) ? wasBy[k] : !two && has(plain, f) ? plain[f] : !two && has(wasPlain, f) ? wasPlain[f] : (how && M && M.s === r.s && worn(r.x === undefined ? r.v : r.x, M)) || t);
      return two || figs[f] === null ? t : figs[f] || wasFig[f] || (wasFig[f] === null ? t : worn(r.v, M) || t); });
  }
  function by(d?: { mine?: readonly string[]; sheet?: unknown } | null): NameOrder { return d && (Array.isArray(d.mine) && d.mine.length ? d.mine : d.sheet) || undefined; }
  function places(hand: readonly unknown[] | null | undefined, names: readonly string[]): Map<string, number> {
    var M: Map<string, number> = new Map(), C = typeof Intl === "object" && Intl.Collator ? new Intl.Collator().compare : function (a: string, b: string) { return a.localeCompare(b); }, n = 0;
    (hand || []).forEach(function (t: any) { t = String(t); if (!M.has(t)) M.set(t, n++); }); Array.from(new Set(names)).filter(function (t: any) { return !M.has(t); }).sort(C).forEach(function (t: any) { M.set(t, n++); }); return M;
  }
  function sorter(names: readonly unknown[] | null | undefined, on: NameOrder): Comparing | null {
    if (Array.isArray(on)) {
      var M = places(on, (names || []).map(String)), last = function (t: string) { return t === "\uffff" ? Infinity : ask.empty(t) ? 1e12 : M.has(t) ? M.get(t)! : 1e11; };
      return function (a: string, b: string) { var x = last(String(a)), y = last(String(b)); return x === y ? 0 : x < y ? -1 : 1; };
    }
    if (!on || !(names || []).some(function (t: unknown) { return !!sign(t); })) return null;
    return function (a: string, b: string) { var x = fig(a), y = fig(b); if (x === null || y === null) return x === null ? (y === null ? String(a).localeCompare(String(b)) : 1) : -1; return x - y || String(a).localeCompare(String(b)); };
  }
  function several(names: readonly string[], sep: string, ons: readonly NameOrder[]): Comparing | null {
    if (!ons.some(Array.isArray)) return null; var P: Map<string, string[]> = new Map(), part = function (t: string) { var x: any = P.get(t); if (!x) P.set(t, x = String(t).split(sep)); return x; }, S = ons.map(function (on: NameOrder, j: number) { return sorter(names.map(function (t: string) { return part(t)[j]; }), on); });
    return function (a: string, b: string) { var x: any = part(a), y = part(b), j, c = 0; for (j = 0; j < ons.length && !c; j++) c = S[j] ? S[j]!(x[j]!, y[j]!) : String(x[j]).localeCompare(String(y[j])); return c; };
  }
  // members in the order of their names: `keys`, `nm(key)` the name of each, `on` as for `sorter`, or what makes the comparing of such names (`several`); what is held together ("~") last. One rule for a chart and its downloaded page
  function ordered(keys: readonly string[], nm: (key: string) => string, on: NameOrder | ((names: string[]) => Comparing | null)): string[] {
    var N: Record<string, string> = {}, l = keys.filter(function (k: string) { return k !== "~"; }), byN: Comparing | null; l.forEach(function (k: string) { N[k] = nm(k); }); byN = typeof on === "function" ? on(l.map(function (k: string) { return N[k]; })) : sorter(l.map(function (k: string) { return N[k]; }), on);
    l.sort(function (a: string, b: string) { return byN ? byN(N[a]!, N[b]!) : N[a]!.localeCompare(N[b]!); }); return l.length < keys.length ? l.concat("~") : l;
  }
  var FOUND: WeakMap<object, Found> | null = typeof WeakMap === "function" ? new WeakMap() : null;
  function key(t: any, on: unknown): string { var r = read(t); return r && (r.s ? on : String(+t) === t) ? "#" + id(r.v) : "=" + t; }      // what a name says to another source: in a column named as its sheet shows, the figure; a plain figure as the reader writes one, itself
  function meet(names: readonly unknown[], nm: unknown, a: unknown, b: unknown): number[] {
    if (!Array.isArray(names)) return []; nm = String(nm); a = a === 1; b = b === 1; if (!a && !b) { var i = names.indexOf(nm); return i < 0 ? [] : [i]; }
    var F: any = FOUND && FOUND.get(names); if (!F || F.n !== names.length || F.a !== a) { F = { n: names.length, a: a, by: new Map() }; names.forEach(function (t: any, j: number) { t = String(t); [key(t, a), "=" + t].forEach(function (k: string, x: number, l: string[]) { if (x && k === l[0]) return; if (F.by.has(k)) F.by.get(k).push(j); else F.by.set(k, [j]); }); }); if (FOUND) FOUND.set(names, F); }
    var l = F.by.get(key(nm, b)) || [], m = F.by.get("=" + nm) || []; return m.length && l.indexOf(m[0]) < 0 ? l.concat(m).sort(function (x: number, y: number) { return x - y; }) : l;
  }
  return { fig: fig, sign: sign, show: show, bare: bare, look: look, kept: kept, one: one, by: by, places: places, sorter: sorter, several: several, ordered: ordered, meet: meet };
}
