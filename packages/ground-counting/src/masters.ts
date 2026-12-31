// Matches names written differently to one list of right names: for every other name the name of that list it most likely is, why, and how sure. Nothing is ever taken by itself: a person
// accepts. Values in, values out. How what was accepted is cleaned and changed stands elsewhere and is handed in.
//
// One rule of look-alikes, grown, never a second: whether two names are one is asked of the profile's rule alone (the same letters and digits; a name with no letter is never one; a sign that
// says something keeps two apart). Here only what is handed to that rule changes, a step at a time, and it stops at the first step that finds a name:
//   same, case, spaces, marks     as it is written; only capitals, spaces or punctuation differ
//   accents   both names without their accents (é as e, ß as ss, ø as o)
//   form      both without the company form they end with (GmbH, Ltd, S.A., SARL, S.L., ...); at a name's start or inside it, it is not set aside
//   short     the same, where the form is two letters without their points and what is left is one word or ends in a figure ("Rice 5 KG", "Type AB"): it may be a unit or a word
//   forms     the same, where both end with a company form and the two differ
//   order     both with their words in one order
//   swap      two neighbouring letters swapped: never where a digit is one of the two, never a name of 3 letters and digits or fewer, never one that carries a sign that says something
//   letter    one letter apart: never a digit, never a name of fewer than 5 letters and digits, never one that carries a sign that says something
// `sure` where exactly one name of the list is found by case, spaces, marks, accents or form; `likely` by the others, or where two names are found; `none` where no step finds one.
import type * as Words from '@madav-studio/ground-words';

type MasterWays = Words.MasterWays;

interface Entry { name: string; i: number; t: string[]; h: string[]; f: string; s: boolean; k: string; plain: boolean | null; [more: string]: any }      // a name with what each step makes of it: `t` the text, `h` its letters and digits
interface Table { put(h: number, i: number): void; each(h: number, fn: (place: number) => void): void }
interface Near { whole: Table; less: Table }
export interface Ready { list: Entry[]; at: Map<string, Entry>; took: Map<string, string>; left: Set<string>; kept: any; by: Map<string, Entry[]>[]; near: Near | null; seen: Map<string, any> }      // the list made ready once, for one pass over a column's values
export interface Row { name: string; n: number; ix: number; state: string; to: string; how: string; others: string[]; was?: string }      // `state`: same, took, left, sure, likely, none; `was`: the right name of a kept pair that left the list
export interface Proposal { rows: Row[]; n: number; empty: number; same: number; took: number; left: number; sure: number; likely: number; none: number }
export interface Again { proposal: Proposal; holds: string[][]; waits: string[][]; gone: string[][]; anew: Row[]; fresh: Row[] }      // what was accepted, on a newer file
export interface MastersAsk {
  words: Pick<typeof Words, 'MASTER_LANGS' | 'MASTER_WORDS' | 'masterFill' | 'masterLang' | 'masterSay'>;      // its sentences in three languages
  header(text: string): string;                                       // a name's letters and digits, the rule headings are compared by
  nothing(name: string): boolean; of(table: any): any; id(column: any): boolean; one(table: any, key: string): any; alike(items: any[]): any[][];      // the one profile: a name that says nothing, a table's facts, one column's, the look-alikes
  clean(kept: any): any; entries(names: any): { name: string; n: number; ix: number }[]; listed(list: any, kept: any): string[];      // what is kept, cleaned; names once and in their order; the list's names with those added
}

export function mastersRules(ask: MastersAsk) {
  var MASTER_WORDS = ask.words.MASTER_WORDS, masterFill = ask.words.masterFill, masterLang = ask.words.masterLang;
  var SURE: Record<string, number> = { "case": 1, spaces: 1, marks: 1, accents: 1, form: 1 }, SHORT = 5, TURN = 4, LONG = 200;
  // a company form a name ends with, as the heading rule writes it; DOTTED: a word of its own too, so a form only where it is
  // written with its points ("S.p.A.", "A.S.", "S.E.")
  var FORMS = ("gmbh mbh ag kg kgaa ohg gbr ug ltd limited plc llp llc inc incorporated corp corporation co company cia cie sa sas sasu sarl eurl snc " +
    "sl slu sll sau srl bv nv vof ab asa aps oy oyj sro doo kft zrt pty pvt").split(" "), DOTTED = "as se spa ev ek sc lp".split(" ");
  var JOINS: Record<string, number> = { and: 1, und: 1, et: 1, y: 1, e: 1 }, JOINED = { co: 1, cie: 1, cia: 1 };
  var IS: Record<string, number> = {}, ONE: Record<string, string> = { limited: "ltd", incorporated: "inc", corporation: "corp", company: "co" };      // ONE: two ways to write one form
  FORMS.forEach(function (f: string) { IS[f] = 1; }); DOTTED.forEach(function (f: string) { IS[f] = 2; });
  function has(o: object, k: string): boolean { return Object.prototype.hasOwnProperty.call(o, k); }
  function arr(v: any): any[] { return Array.isArray(v) ? v : []; }
  function name(v: any): string { return typeof v === "string" ? v : typeof v === "number" && isFinite(v) ? String(v) : v && typeof v === "object" && !Array.isArray(v) ? name(v.name) : ""; }
  function text(v: any, n?: number): string { return name(v).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || LONG); }      // what a person types, and a key

  // ---- the list's mark, its column and a column's names: the one profile's facts, never read here
  function is(d: any): boolean { return !!d && typeof d === "object" && d.list === 1; }
  function mark(d: any, on?: unknown) { var out = Object.assign({}, d && typeof d === "object" ? d : {}); if (on === false) delete out.list; else out.list = 1; return out; }
  function column(T: any, pr?: any): string {
    pr = pr && Array.isArray(pr.cols) ? pr : ask.of(T); var dims = pr.cols.filter(function (c: any) { return c.kind === "dim"; });
    var id = dims.filter(function (c: any) { return ask.id(c); })[0] || dims[0]; return id ? id.key : "";
  }
  function names(T: any, k: any): any[] | null { var c = T && typeof T === "object" ? ask.one(T, k) : null; return c && c.kind === "dim" ? c.all : null; }
  function can(T: any, k: any, o?: MasterWays | null): string {
    var c = T && typeof T === "object" ? ask.one(T, k) : null, W = MASTER_WORDS[masterLang(o)];
    return !c ? W.colGone : c.kind !== "dim" ? W.notNames : !c.all.length ? W.noNamesYet : "";
  }

  // ---- what is handed to the one rule, a step at a time
  var ASCII = /^[\u0000-\u007f]*$/;
  function plainer(s: string): string {
    if (ASCII.test(s)) return s;
    return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u00df\u00e6\u00c6\u0153\u0152\u00f8\u00d8\u0111\u0110\u0142\u0141\u0131]/g, function (c: any) {
      return c === "\u00df" ? "ss" : c === "\u00e6" ? "ae" : c === "\u00c6" ? "Ae" : c === "\u0153" ? "oe" : c === "\u0152" ? "Oe" : c === "\u00f8" ? "o" : c === "\u00d8" ? "O" : c === "\u0111" ? "d" : c === "\u0110" ? "D" : c === "\u0142" ? "l" : c === "\u0141" ? "L" : "i";
    }).normalize("NFC");
  }
  var POINTED = /^(?:\p{L}{1,2}\.)+\p{L}{0,2}\.?,?$/u, LETTER = /^\p{L}\.,?$/u;
  // a name without the company form it ends with: { t (what is left), f (the form, as the header rule writes it; "" for none) }
  function formless(s: string, w: string[]): { t: string; f: string; s: boolean } {
    var f: string[] = [], k: any, kk: any, j, n, last: any, cut, co = false, pointless = false; w = w.slice();
    while (w.length > 1) {
      last = w[w.length - 1]; k = ask.header(last);
      if (!k) { if (!f.length) break; w.pop(); continue; }      // a sign alone that joined the form goes with it ("& Co. KG")
      if (IS[k] === 1 || (IS[k] === 2 && POINTED.test(last))) { pointless = !POINTED.test(last); k = ONE[k] || k; f.unshift(k); w.pop(); co = has(JOINED, k); continue; }
      for (cut = false, n = 4; n > 1 && !cut; n--) {      // "S. A.", "S. A. R. L.": letters set apart, each with its point
        if (w.length <= n) continue; kk = "";
        for (j = w.length - n; j < w.length; j++) { if (!LETTER.test(w[j])) { kk = ""; break; } kk += ask.header(w[j]); }
        if (kk && IS[kk]) { f.unshift(ONE[kk] || kk); w.length -= n; cut = true; co = false; pointless = false; }
      }
      if (cut) continue;
      if (co && has(JOINS, k)) { w.pop(); co = false; continue; }      // and the word before Co, Cie or Cia ("und Co", "et Cie", "y Cia")
      break;
    }
    if (!f.length) return { t: s, f: "", s: false };
    // two letters without their points after one word or a figure may be a unit or a word ("Rice 5 KG", "Type AB"): never sure
    last = w[w.length - 1];
    return { t: w.join(" "), f: f.join(" "), s: f.length === 1 && f[0].length === 2 && pointless && (w.length === 1 || last.toLowerCase() === last.toUpperCase()) };
  }
  // one name as a step hands it over (`t`) and its letters and digits there (`h`); worked out as the step is reached, once a name
  function reach(e: Entry, s: number): Entry {
    var t = e.t, h = e.h, n = t.length, w: any, fl: any, ks: [string, string][];
    if (n > s) return e;
    if (!n) { t.push(e.name); h.push(ask.header(e.name)); n = 1; }
    if (n === 1 && s >= 1) { t.push(plainer(t[0])); h.push(t[1] === t[0] ? h[0] : ask.header(t[1])); n = 2; }
    if (n === 2 && s >= 2) {
      w = t[1].split(/\s+/).filter(Boolean); fl = w.length > 1 ? formless(t[1], w) : { t: t[1], f: "", s: false };
      t.push(fl.t); h.push(fl.t === t[1] ? h[1] : ask.header(fl.t)); e.f = fl.f; e.s = fl.s; e.k = h[2]; n = 3;
    }
    if (n === 3 && s >= 3) {      // its words in one order; a sign alone keeps its place after them
      w = t[2].split(/\s+/).filter(Boolean);
      if (w.length < 2) { t.push(t[2]); h.push(h[2]); return e; }
      ks = w.map(function (x: any) { return [ask.header(x), x]; }); var signs = ks.filter(function (x: any) { return !x[0]; });
      ks = ks.filter(function (x: any) { return x[0]; }).sort(function (a: any, b: any) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0; });
      t.push(ks.concat(signs).map(function (x: any) { return x[1]; }).join(" ")); h.push(ks.map(function (x: any) { return x[0]; }).join(""));
    }
    return e;
  }
  function near(a: string, b: string): string { return a.toLowerCase() === b.toLowerCase() ? "case" : a.replace(/\s+/g, "").toLowerCase() === b.replace(/\s+/g, "").toLowerCase() ? "spaces" : "marks"; }
  // the names of the list that can be one with a name at a step: those with its letters and digits there (the header rule, the one
  // rule's first half, so a long column asks the list by a key and never walks it)
  function by(R: Ready, s: number): Map<string, Entry[]> {
    if (R.by[s]) return R.by[s]; var m: Map<string, Entry[]> = (R.by[s] = new Map());
    R.list.forEach(function (e: Entry) { var k = reach(e, s).h[s], g; if (!k) return; g = m.get(k); if (g) g.push(e); else m.set(k, [e]); });
    return m;
  }
  // the one rule has the say: [[those of the list, those asked], ...] for every group of look-alikes that holds both
  function meet(ls: Entry[], vs: Entry[], s: number): Entry[][][] {
    var items: any[] = [], i;
    for (i = 0; i < ls.length; i++) items.push({ name: ls[i].t[s], n: 0, ix: i, l: ls[i] });
    for (i = 0; i < vs.length; i++) items.push({ name: vs[i].t[s], n: 0, ix: ls.length + i, v: vs[i] });
    return ask.alike(items).map(function (g: any) { return [g.filter(function (x: any) { return x.l; }).map(function (x: any) { return x.l; }), g.filter(function (x: any) { return x.v; }).map(function (x: any) { return x.v; })]; })
      .filter(function (g: any) { return g[0].length && g[1].length; });
  }
  // a name that carries no sign that says something: by the one rule it is a look-alike of its own letters and digits
  function signless(es: Entry[]): void {
    var items: any[] = [], i; es = es.filter(function (e: Entry) { return e.plain == null; });
    for (i = 0; i < es.length; i++) { es[i].plain = false; items.push({ name: es[i].t[2], n: 0, ix: 2 * i, e: es[i], a: 1 }); items.push({ name: es[i].k, n: 0, ix: 2 * i + 1, e: es[i] }); }
    if (items.length) ask.alike(items).forEach(function (g: any) { var own: Set<Entry> = new Set(); g.forEach(function (x: any) { if (x.a) own.add(x.e); }); g.forEach(function (x: any) { if (!x.a && own.has(x.e)) x.e.plain = true; }); });
  }

  // ---- one letter apart: every name of the list under itself and under itself with one letter left out, found by a number
  var B = 0x01000193, POW = [1], ALPHA = /\p{L}/u;
  function pow(n: number): number[] { while (POW.length <= n) POW.push(Math.imul(POW[POW.length - 1], B)); return POW; }
  function letter(c: any): boolean { var u = c ? c.charCodeAt(0) : 0; return u < 128 ? (u > 96 && u < 123) || (u > 64 && u < 91) : ALPHA.test(c); }
  // fn(number, -1) for the whole; fn(number, i) for it without its letter at i (one of a run of the same letter once), where `less`;
  // turn(number) for it with two neighbouring letters swapped, where `turn` is handed in
  function codes(k: string, fn: (number: number, at: number) => void, less: boolean, turn?: (number: number) => void): void {
    var n = k.length, pw = pow(n), pre = new Int32Array(n + 1), suf = new Int32Array(n + 1), i;
    for (i = 0; i < n; i++) pre[i + 1] = (Math.imul(pre[i], B) + k.charCodeAt(i)) | 0;
    for (i = n - 1; i >= 0; i--) suf[i] = (Math.imul(k.charCodeAt(i), pw[n - 1 - i]) + suf[i + 1]) | 0;
    fn(pre[n] >>> 0, -1);
    if (less) for (i = 0; i < n; i++) if ((!i || k[i] !== k[i - 1]) && letter(k[i])) fn((Math.imul(pre[i], pw[n - 1 - i]) + suf[i + 1]) >>> 0, i);
    if (turn) for (i = 0; i + 1 < n; i++) if (k[i] !== k[i + 1] && letter(k[i]) && letter(k[i + 1])) turn((Math.imul(pre[i], pw[n - i]) + Math.imul(k.charCodeAt(i + 1), pw[n - 1 - i]) + Math.imul(k.charCodeAt(i), pw[n - 2 - i]) + suf[i + 2]) >>> 0);
  }
  function table(n: number): Table {
    var cap = 16; while (cap < n * 2) cap *= 2;
    var hs = new Uint32Array(n), is = new Uint32Array(n), slots = new Int32Array(cap), mask = cap - 1, m = 0;
    var slot = function (h: number) { h = Math.imul(h ^ (h >>> 16), 0x45d9f3b); return (h ^ (h >>> 16)) & mask; };
    return {
      put: function (h: number, i: number) { var p = slot(h); while (slots[p]) p = (p + 1) & mask; hs[m] = h; is[m] = i; slots[p] = ++m; },
      each: function (h: number, fn: (place: number) => void) { for (var p = slot(h), e; (e = slots[p]); p = (p + 1) & mask) if (hs[e - 1] === h) fn(is[e - 1]); }
    };
  }
  function apart(a: string, b: string): boolean {      // exactly one letter another, too many or missing
    var t: any, i = 0; if (a.length < b.length) { t = a; a = b; b = t; }
    if (a === b || a.length - b.length > 1) return false;
    while (i < b.length && a[i] === b[i]) i++;
    return a.length === b.length ? letter(a[i]) && letter(b[i]) && a.slice(i + 1) === b.slice(i + 1) : letter(a[i]) && a.slice(i + 1) === b.slice(i);
  }
  function turned(a: string, b: string): boolean {      // exactly two neighbouring letters swapped
    var i = 0; if (a.length !== b.length || a === b) return false;
    while (a[i] === b[i]) i++;
    return a[i] === b[i + 1] && a[i + 1] === b[i] && letter(a[i]) && letter(a[i + 1]) && a.slice(i + 2) === b.slice(i + 2);
  }
  function letters(R: Ready): Near {
    if (R.near) return R.near; var whole = 0, less = 0;
    var ok = R.list.filter(function (e: Entry) { return reach(e, 2).k.length >= TURN; });
    ok.forEach(function (e: Entry) { codes(e.k, function (h: any, at: any) { if (at < 0) whole++; else less++; }, e.k.length >= SHORT); });
    var W = table(whole), D = table(less);
    ok.forEach(function (e: Entry) { codes(e.k, function (h: any, at: any) { (at < 0 ? W : D).put(h, e.i); }, e.k.length >= SHORT); });
    return (R.near = { whole: W, less: D });
  }
  // the names of the list two swapped letters (`swap`) or one letter (`letter`) away from a name, by their letters and digits alone
  function nearest(R: Ready, v: Entry): { swap: Entry[]; letter: Entry[] } {
    var N = letters(R), L = R.list, long = v.k.length >= SHORT, got: { swap: Entry[]; letter: Entry[] } = { swap: [], letter: [] }, seen: Set<number> = new Set();
    var see = function (i: number) { if (long && L[i].k.length >= SHORT && !seen.has(i) && apart(v.k, L[i].k)) { seen.add(i); got.letter.push(L[i]); } };
    var seeTurn = function (i: number) { if (!seen.has(i) && turned(v.k, L[i].k)) { seen.add(i); got.swap.push(L[i]); } };
    codes(v.k, function (h: any, at: any) { if (at < 0) N.less.each(h, see); else { N.whole.each(h, see); N.less.each(h, see); } }, long, function (h: any) { N.whole.each(h, seeTurn); });
    return got;
  }

  // ---- the proposal
  function ready(list: any, kept: any): Ready {
    kept = ask.clean(kept); var L: Entry[] = ask.listed(list, kept).map(function (nm: any, i: number) { return { name: nm, i: i, t: [], h: [], f: "", s: false, k: "", plain: null }; }), at: Map<string, Entry> = new Map(), took: Map<string, string> = new Map();
    L.forEach(function (e: Entry) { at.set(e.name, e); }); kept.took.forEach(function (p: any) { took.set(p[0], p[1]); });
    return { list: L, at: at, took: took, left: new Set(kept.left), kept: kept, by: [], near: null, seen: new Map() };
  }
  function row(v: any, state: string, to?: string, how?: string, others?: string[], was?: string): Row { var r: Row = { name: v.name, n: v.n, ix: v.ix, state: state, to: to || "", how: how || "", others: others || [] }; if (was) r.was = was; return r; }
  function inOrder(a: Entry, b: Entry): number { return a.i - b.i; }
  function some(R: any, values: any, from?: any, to?: any): Row[] {
    R = R && R.list && R.at && R.seen ? R : ready([], null); values = arr(values);
    from = Math.max(0, from | 0); to = to == null ? values.length : Math.min(values.length, to | 0);
    var out: any[] = [], wait: any[] = [], seen: Map<string, any> = new Map(), i, v: any, nm, t: any, s: number, was: any;
    var undone = function (x: any) { return !x.done; }, called = function (l: any) { return l.name; };
    for (i = from; i < to; i++) {
      nm = name(values[i]); if (!nm || ask.nothing(nm)) continue; t = values[i]; was = R.seen.get(nm);
      if (was) { was.n += t && typeof t.n === "number" ? t.n : 1; continue; }      // a name answered in an earlier run: once, its rows added to the row given then
      v = seen.get(nm);
      if (v) { v.n += t && typeof t.n === "number" ? t.n : 1; if (out[v.at]) out[v.at].n = v.n; continue; }      // a name twice in a run: once, its rows together
      v = { name: nm, n: t && typeof t.n === "number" ? t.n : 1, ix: t && typeof t.ix === "number" ? t.ix : i, at: out.length, was: "", t: [], h: [], f: "", k: "", s: false, plain: null, c: null, done: false }; seen.set(nm, v);
      if (R.took.has(nm)) { if (R.at.has(R.took.get(nm))) { out.push(row(v, "took", R.took.get(nm))); continue; } v.was = R.took.get(nm); }
      if (R.at.has(nm)) out.push(row(v, "same", nm, "same", [], v.was));
      else if (R.left.has(nm)) out.push(row(v, "left"));
      else { out.push(null); wait.push(v); }
    }
    for (s = 0; s < 4 && wait.length && R.list.length; s++) {
      var m = by(R, s), hits: any[] = [], cands: Set<Entry> = new Set();
      wait.forEach(function (x: any) { var g = m.get(reach(x, s).h[s]); if (g) { hits.push(x); g.forEach(function (l: any) { cands.add(l); }); } });
      if (!hits.length) continue;
      meet(Array.from(cands), hits, s).forEach(function (g: any) {
        var ls = g[0].sort(inOrder);
        g[1].forEach(function (x: any) {
          var c = ls, how = s === 0 ? near(x.name, ls[0].name) : s === 1 ? "accents" : s === 2 ? "form" : "order";
          if (s === 2) {      // those whose company form is the same, or who have none, come before those of another form
            var fit = ls.filter(function (l: any) { return !x.f || !l.f || x.f === l.f; }); c = fit.concat(ls.filter(function (l: any) { return fit.indexOf(l) < 0; }));
            how = !fit.length ? "forms" : x.s || c[0].s ? "short" : "form";
          }
          x.done = true; out[x.at] = row(x, c.length === 1 && SURE[how] ? "sure" : "likely", c[0].name, how, c.slice(1).map(called), x.was);
        });
      });
      wait = wait.filter(undone);
    }
    if (wait.length && R.list.length) {
      var close = wait.filter(function (x: any) { if (reach(x, 2).k.length < TURN) return false; x.c = nearest(R, x); return x.c.swap.length + x.c.letter.length > 0; }), all: any[] = close.slice();
      var unsigned = function (l: any) { return l.plain; };
      close.forEach(function (x: any) { x.c.swap.forEach(function (l: any) { all.push(l); }); x.c.letter.forEach(function (l: any) { all.push(l); }); }); signless(all);
      close.forEach(function (x: any) {      // two letters swapped comes before one letter apart
        if (!x.plain) return; var c = x.c.swap.filter(unsigned).sort(inOrder), h = "swap";
        if (!c.length) { c = x.c.letter.filter(unsigned).sort(inOrder); h = "letter"; } if (!c.length) return;
        x.done = true; out[x.at] = row(x, "likely", c[0].name, h, c.slice(1).map(called), x.was);
      });
      wait = wait.filter(undone);
    }
    wait.forEach(function (x: any) { out[x.at] = row(x, "none", "", "", [], x.was); });
    out.forEach(function (r: any) { R.seen.set(r.name, r); });
    return out;
  }
  function tally(rows: Row[], values: any): Proposal {
    var out: any = { rows: rows, n: rows.length, empty: 0, same: 0, took: 0, left: 0, sure: 0, likely: 0, none: 0 };
    rows.forEach(function (r: any) { out[r.state]++; }); arr(values).forEach(function (t: any) { var nm = name(t); if (!nm || ask.nothing(nm)) out.empty++; });
    return out;
  }
  function propose(values: any, list: any, kept?: any): Proposal { return tally(some(ready(list, kept), values), values); }
  function again(values: any, list: any, kept: any): Again {
    kept = ask.clean(kept); var p: Proposal = propose(values, list, kept), there = new Set(ask.entries(values).map(function (t: any) { return t.name; })), inList = new Set(ask.listed(list, kept));
    var open = p.rows.filter(function (r: any) { return r.state === "sure" || r.state === "likely" || r.state === "none"; });
    var out: Again = { proposal: p, holds: [], waits: [], gone: [], anew: open.filter(function (r: any) { return !!r.was; }), fresh: open.filter(function (r: any) { return !r.was; }) };
    kept.took.forEach(function (pr: any) { (!inList.has(pr[1]) ? out.gone : there.has(pr[0]) ? out.holds : out.waits).push([pr[0], pr[1]]); });
    return out;
  }
  function how(a: any, b: any): string { var r = some(ready([name(b)], null), [name(a)])[0]; return r ? r.how : ""; }
  function addable(nm: any, list: any, kept: any, o?: MasterWays | null): string {
    var W = MASTER_WORDS[masterLang(o)]; nm = text(nm); if (!nm || ask.nothing(nm) || !ask.header(nm)) return W.needs;
    var r = some(ready(list, kept), [nm])[0];
    return !r ? W.needs : r.state === "same" ? W.has : r.state === "sure" ? masterFill(W.hasAs, { to: r.to }) : "";
  }
  function group(kept: any, list?: any): { kind: string; of: string; map: Record<string, string>; rest: string } {
    kept = ask.clean(kept); var inList = list == null ? null : new Set(ask.listed(list, kept)), map: Record<string, string> = {};
    kept.took.forEach(function (p: any) { if (!inList || inList.has(p[1])) Object.defineProperty(map, p[0], { value: p[1], enumerable: true, writable: true, configurable: true }); });
    return { kind: "group", of: kept.of, map: map, rest: "" };
  }
  return { FORMS: FORMS.concat(DOTTED), LANGS: ask.words.MASTER_LANGS, is: is, mark: mark, column: column, names: names, can: can, how: how, ready: ready, some: some, propose: propose, again: again,
    addable: addable, group: group, say: ask.words.masterSay };
}
