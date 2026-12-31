// The language a workbook writes its months and days in: TEXT answers in it, for every sheet of that workbook. It is a value found once, as the file comes in. Names decide, never how many
// answers differ: a stale figure is only worked out anew. In this order, a sheet at a time:
//   1. the names TEXT itself wrote, in the answers the file kept ("janvier", "5 gennaio 2026");
//   2. where none is shown, the names a formula compares TEXT with (a word in it, a cell) or looks it up in (a list), unless the file's own answers speak against them;
//   3. no name anywhere: the language of the workbook's first sheet that has one, else English, never kept still.
// A name of no language the engine knows (`TONGUES`) counts only where the file proves it: TEXT wrote it, or a formula found something by it. The app's own language never counts, nor does the reader's
//   tongues(sheets) -> for each sheet { id, still }: `id` "en", a language of `TONGUES`, or "?" (names the app does not know: the file's words and figures stay); `still` the columns whose names
//     that language writes another way. sheets: [{ list: the reader's formulas, rows: the sheet's words, at: the sheet's row of each, n, m, id?, round? }] in the workbook's order; `round`: the
//     workbook round the sheet as a file's formula asks it ({ name, table, sheet, run }), so a formula that reads a day of another sheet, a named cell or a table's column is read too; `id`:
//     what `round.sheet` calls that sheet by
// The formulas are read as they are taken in (formula-file-taken.ts) and worked out by the one engine; both are handed in (`LanguageAsk`).
import type { Book, Came } from './formula-file-taken.ts';

type Loose = any;
type Tree = Record<string, any>;                                      // a formula, or a part of one, as the engine reads it
type Marks = Record<string, number>;                                  // a language, or a word -> 1, or how many
export interface Tongue { M: string[]; m: string[]; D: string[]; d: string[] }       // the months and the days, whole and short
// A sheet of the workbook, its formulas as the reader gives them: [row, column, the text or none, the number of a shared one, its kind].
export interface Sheet { list?: Loose[][]; rows: unknown[][]; at: number[]; n: number; m: number; id?: string; round?: Loose }
export interface Language { id: string; still: number[] }
export interface LanguageAsk {
  at: { host: Loose; read: Loose };                                   // the object the engine looks at: who answers for other sheets, given for the time of the finding, and what the canvas hands in
  come(text: string, o: Book): Came; some(tree: Loose, fn: (part: Tree) => unknown): boolean;
  // the engine's own readers
  engine: {
    MAYBE: RegExp; TONGUES: Record<string, Loose>; tongue(id: string): Tongue | null; words(w: string, nf: null): Loose; fmTree(f: string): Tree; fmShift(f: string, down: number, across: number): string;
    fmLive(sheet: Loose): Loose; isE(v: Loose): boolean; fStr(v: Loose): string;
  };
}
// A formula that writes a name, and a sheet as it is asked.
interface Asked { r: number; c: number; fm: string; T: Tree; w: string; by: Record<string, Loose>; fig: boolean; brief: boolean; clock: boolean; cased: boolean; asks?: string[] }
interface Read { g: Sheet; L: Asked[]; K: Record<string, Loose>; R: Record<string, string[]>; line: Map<number, unknown[]>; r: number; c: number; fm: string; id: string; may?: Marks }

export function workbookLanguage(ask: LanguageAsk) {
  var AT = ask.at, fmCome = ask.come, fmSome = ask.some, MAYBE = ask.engine.MAYBE, TONGUES = ask.engine.TONGUES, tongue = ask.engine.tongue, words = ask.engine.words, fmTree = ask.engine.fmTree,
    fmShift = ask.engine.fmShift, fmLive = ask.engine.fmLive, isE = ask.engine.isE, fStr = ask.engine.fStr;
  var NAMED: Record<string, Marks>, EXACT: Record<string, Marks>;
  var RUNG = /[A-Za-z\u00c0-\u024f]+\.?/g, TRIES = 366, FEWER = 40;      // of a column its first 40 formulas are read, then one for each new answer in words (a year of days) and 40 more that found something
  // names that languages without names here write alike (Italian "marzo", Portuguese "abril", Danish "januar", Dutch "september"): by them alone a language is not told for sure
  var SHARED: Marks = {}; "april august september november december jan feb mar apr jun jul aug sep sept nov dec januar februar juni juli oktober mai okt marzo abril agosto abr ago dic dom sáb domingo sábado mars novembre oct".split(" ").forEach(function (n: string) { SHARED[n] = 1; });
  function tongueIds(): string[] { var out: string[] = []; Object.keys(TONGUES).forEach(function (l) { TONGUES[l][1].forEach(function (x: unknown, a: number) { TONGUES[l][3].forEach(function (y: unknown, b: number) { out.push(a || b ? l + "-" + a + b : l); }); }); }); return out; }
  // every name with the languages that write it so: `EXACT` as it is written, `NAMED` whatever its capitals and its full stop
  function allNames() {
    if (NAMED) return; NAMED = {}; EXACT = {}; ["en"].concat(tongueIds()).forEach(function (id) { var q = tongue(id) || { M: AT.read.RUNS_ON[1], m: AT.read.MON.concat(["Sept"]), D: AT.read.RUNS_ON[3], d: AT.read.RUNS_ON[2] };
      [q.M, q.m, q.D, q.d].forEach(function (l) { l.forEach(function (n: string) { (EXACT[n] = EXACT[n] || {})[id] = 1; n = low1(n); (NAMED[n] = NAMED[n] || {})[id] = 1; }); }); });
  }
  function low1(w: string) { return String(w).toLowerCase().replace(/\.$/, ""); }
  // the words the file has where English writes its months and days ("5 gennaio 2026" for "25 December 2026": ["gennaio"]); null where the answer is another one
  function wrote(en: Loose, w: string): string[] | null {
    var last = 0, re = "", any = false, m; en = String(en); en.replace(RUNG, function (x: string, i: number) { var q = NAMED[low1(x)]; if (!q || !q.en) return x; any = true; re += plainRe(en.slice(last, i)) + "([^\\s\\d]+)"; last = i + x.length; return x; });
    m = any ? new RegExp("^" + re + plainRe(en.slice(last)) + "$").exec(w) : null; return m && m.slice(1).every(function (x) { return /^[^\x00-\x26\x28-\x2c\x2f-\x40\x5b-\x60\x7b-\x7f]+$/.test(x) && /[^\x00-\x40\x5b-\x60\x7b-\x7f]/.test(x); }) ? m.slice(1) : null;
  }
  function plainRe(s: string) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\d+/g, "\\d+"); }
  // (never a reason to stop a file or a page: a fault in here is heard as an error of the page, and the workbook is read as English, as before)
  function fmTongues(sheets: Sheet[]): Language[] { var was = AT.host; try { return tonguesOf(sheets); } catch (e) { Promise.reject(e); return sheets.map(function () { return { id: "en", still: [] }; }); } finally { AT.host = was; } }
  function tonguesOf(sheets: Sheet[]): Language[] {
    allNames(); var BY: Record<string, Read> = {}, BOX: Record<string, { g: Loose[][] }> = {}; AT.host = { turn: function () { return 0; }, column: function () { return { why: "nocol" }; }, area: boxed };      // the other sheets' cells, as the file has them, while it is asked
    var ALL = ["en"].concat(tongueIds()), BASE = ALL.filter(function (id) { return id.length === 2; }), S = sheets.map(function (g) { var s: Read = { g: g, L: [], K: {}, R: {}, line: new Map(), r: -1, c: -1, fm: "", id: "" }; g.at.forEach(function (r, i) { s.line.set(r, g.rows[i]); }); if (g.id) BY[g.id] = s; return s; }), first = "";
    S.forEach(function (s) { asked(s); if (!shown(s)) named(s); });
    S.forEach(function (s) { if (s.id && !first) first = s.id; });
    return S.map(function (s) {
      if (!s.id) s.id = first && first !== "?" && (!s.may || s.may[first]) && !against(s, first) ? first : "en"; var still: Marks = {};
      if (s.id !== "en" && s.id !== "?") s.L.forEach(function (q) { var l = q.fig || fits(s, q, s.id) ? null : names1(s, q); if (l && l.some(function (w) { return !knownBy(s, q, w)[s.id]; })) still[q.c] = 1; });
      return { id: s.id, still: Object.keys(still).map(Number) };
    });
    // the formulas of a sheet that write such a name, not every one of a long column
    function asked(s: Read) {
      var had: Record<string, { by: Set<string>; n: number; hit: number }> = {}, first1: Record<string, { t: string; r: number; c: number; on: boolean }> = {}; (s.g.list || []).forEach(function (q) {
        var t = q[2], si = q[3], o, x, w, seen, k, fig; if (si != null) { if (typeof t === "string") first1[si] = { t: t, r: q[0], c: q[1], on: MAYBE.test(t) }; else { o = first1[si]; if (!o || !o.on) return; } } else if (typeof t !== "string") return; if ((q[4] && q[4] !== 2) || (t && !MAYBE.test(t))) return;
        w = word(s, q[0], q[1]); if (!w) return; k = q[1]; seen = had[k] || (had[k] = { by: new Set(), n: 0, hit: 0 }); if (seen.n >= FEWER && (seen.by.has(w) || seen.by.size >= TRIES)) return; fig = !!AT.read.tnum(w); if (seen.n >= FEWER && fig && (none(w) || ++seen.hit > FEWER)) return; seen.by.add(w); seen.n++;
        t = typeof t === "string" ? t : fmShift("=" + first1[si].t.replace(/^=/, ""), q[0] - first1[si].r, q[1] - first1[si].c); o = Object.assign({ row: same, col: same, text: function (r: number, c: number) { return word(s, r, c); }, at: [q[0], q[1], q[0], q[1]] }, s.g.round); x = fmCome(t, o); if (x.ff || !o.names || (q[4] === 2 && x.fm.indexOf("'#") >= 0)) return;
        var T = fmTree(x.fm), of = function (re: RegExp) { return fmSome(T, function (y) { return y.k === "fn" && re.test(y.n); }); }; s.L.push({ r: q[0], c: q[1], fm: x.fm, T: T, w: w, by: {}, fig: fig, brief: o.names > 1, clock: of(/^(TODAY|NOW)$/), cased: of(/^(UPPER|LOWER|PROPER)$/) });
      });
    }
    // an area of another sheet, its words as a formula reads them; the same one while it is asked
    function boxed(id: string, B: number[]): Loose {
      var s = BY[id], key = id + "|" + B.join(), g: Loose[][] = [], r, c, l: Loose[]; if (!s) return { why: "gone" }; if (BOX[key]) return BOX[key];
      for (r = B[0]; r <= Math.min(B[1], s.g.n - 1); r++) { l = []; for (c = B[2]; c <= B[3]; c++) l.push(words(word(s, r, c), null)); g.push(l); } return (BOX[key] = { g: g });
    }
    function same(i: number) { return i; }
    function word(s: Read, r: number, c: number): string { var w = (s.line.get(r) || [])[c]; return w == null ? "" : String(w); }
    // what a formula answers in a language, its neighbours as the file has them (`zz`: names that are none)
    function told(s: Read, q: Asked, id: string): Loose {
      if (q.by[id] !== undefined) return q.by[id]; var K = s.K[id] || (s.K[id] = fmLive({ n: s.g.n, m: s.g.m, days: 1, tg: id, at: function (r: number, c: number) { var w = word(s, r, c); return r === s.r && c === s.c ? { t: w, fm: s.fm } : w; } })), x; s.r = q.r; s.c = q.c; s.fm = q.fm;
      try { x = K.at(q.r, q.c); x = x ? (isE(x.v) ? x.v.e : typeof x.v === "number" ? x.v : fStr(x.v)) : ""; } catch (e) { x = ""; } s.r = s.c = -1; return (q.by[id] = x);
    }
    function fits(s: Read, q: Asked, id: string): boolean { var x = told(s, q, id), n; if (typeof x !== "number") return x === q.w; n = AT.read.tnum(q.w); return !!n && Math.abs(n.v - x) <= 1e-9 * Math.max(1, Math.abs(x)); }
    function none(x: unknown) { return x === 0 || x === "" || x === "0" || x === "#N/A" || x === "FALSE"; }
    // the names TEXT wrote in an answer; none where it is a word a list gave ("april", looked up): that one stands whatever TEXT writes
    function names1(s: Read, q: Asked) { return q.fig || !/[\ue000-\uf8ff]/.test(told(s, q, "zz")) ? null : wrote(told(s, q, "en"), q.w); }
    // whether the file found something by a name where names that are none find nothing; and whether a language finds nothing there
    function found(s: Read, q: Asked) { return !q.clock && !none(q.w) && none(told(s, q, "zz")); }
    function lost(s: Read, q: Asked, id: string) { return told(s, q, id) === told(s, q, "zz"); }
    // a language speaks against the file where it finds something and the file found nothing by any name: a list in French beside a TEXT that writes English
    function against(s: Read, id: string) { return id !== "en" && !s.L.some(function (q) { return found(s, q); }) && s.L.some(function (q) { return !q.clock && none(q.w) && none(told(s, q, "zz")) && !lost(s, q, id); }); }
    // the languages a written word speaks for: those that write it so, and those that give the very answer (a name cut in pieces)
    function knownBy(s: Read, q: Asked, w: string): Marks { var out: Marks = Object.assign({}, q.cased ? NAMED[low1(w)] : EXACT[w]); (q.brief ? ALL : BASE).forEach(function (id) { if (fits(s, q, id)) out[id] = 1; }); return out; }
    // the language with the most names, the first of `ALL` among its own ways of writing; "" where two languages have as many (`may`: which)
    function most(s: Read, by: Marks): string {
      var top = "", l; ALL.forEach(function (id) { if (by[id] > (by[top] || 0)) top = id; }); if (!top) return ""; l = ALL.filter(function (id) { return by[id] === by[top]; });
      if (l.some(function (id) { return id.slice(0, 2) !== top.slice(0, 2); })) { s.may = {}; l.forEach(function (id) { s.may![id] = 1; }); return ""; } return top;
    }
    // 1. the names TEXT wrote -> whether they tell it ("April" alone is English and German: then the names in the formulas are asked too)
    function shown(s: Read): boolean {
      var by: Marks = {}, had: Marks = {}, strange = 0, n = 0; s.L.forEach(function (q) { (names1(s, q) || []).forEach(function (w) {
        if (had[w]) return; had[w] = 1; n++; var l = Object.keys(knownBy(s, q, w)); if (!l.length) strange++; l.forEach(function (id) { by[id] = (by[id] || 0) + 1; }); }); });
      if (n) s.id = strange > Math.max.apply(null, [0].concat(Object.keys(by).map(function (id) { return by[id]; }))) ? "?" : most(s, by); return !!s.id;
    }
    // the words a formula compares TEXT with or looks it up in
    function asks(s: Read, q: Asked): string[] {
      if (q.asks) return q.asks; var out: string[] = q.asks = [], has = function (x: Tree) { return fmSome(x, function (y) { return y.k === "fn" && y.n === "TEXT"; }); }, put = function (w: string) { if (/^[^\s\d]{2,}$/.test(w)) out.push(low1(w)); };
      var take = function (x: Tree) {
        var c, k, r, l: string[] | undefined, o: Read | undefined = s, b; if (x.k === "s") put(x.v); else if (x.k === "ref") put(word(s, x.r, x.c)); else if (x.k === "far" && x.p && (o = BY[x.s])) { b = x.p.b; if (!b) { put(word(o, x.p.a.r, x.p.a.c)); return; } x = { k: "rng", a: x.p.a, b: b }; } if (x.k !== "rng") return;
        c = Math.min(x.a.c, x.b.c); r = x.a.all ? 0 : Math.min(x.a.r, x.b.r); b = x.a.all ? o.g.n - 1 : Math.max(x.a.r, x.b.r); k = (o.g.id || "") + "," + c + "," + r + "," + b;
        if (!(l = s.R[k])) { var by: Marks = {}; for (var z = Math.min(b, r + 2000); r <= z; r++) by[word(o, r, c)] = 1; l = s.R[k] = Object.keys(by).slice(0, 400); } l.forEach(put); };
      fmSome(q.T, function (x) {
        if (x.k === "op" && (x.o === "=" || x.o === "<>")) { if (has(x.a)) take(x.b); else if (has(x.b)) take(x.a); } else if (x.k === "fn" && x.n === "SWITCH" && has(x.args[0])) x.args.forEach(function (y: Tree, i: number) { if (i % 2 && i < x.args.length - 1) take(y); });
        else if (x.k === "fn" && x.args.some(function (y: Tree) { return y.k !== "rng" && has(y); })) x.args.forEach(function (y: Tree) { if (y.k === "rng" || (y.k === "far" && y.p && y.p.b)) take(y); }); return false; }); return out;
    }
    // 2. the names in the formulas and in what they ask. One language alone writes one of them: it is told, however many figures are stale; two do: the one by which the file found something. Names that others
    // write too ("mai", "sept.", "april"), or that none here writes: the file tells, by what it found. The language gives such a figure, and it lacks no name the file found one by; where none does, it is one the app does not know
    function named(s: Read) {
      var by: Marks = {}, words: Marks = {}, sure: Marks = {}, l: string[], top, ids: string[], F: Asked[], brief = s.L.some(function (q) { return q.brief; }); s.L.forEach(function (q) { asks(s, q).forEach(function (w) { words[w] = 1; }); });
      Object.keys(words).forEach(function (w) { var k = Object.keys(NAMED[w] || {}), a = k[0]; k.forEach(function (x) { by[x] = (by[x] || 0) + 1; }); if (a && !SHARED[w] && k.every(function (x) { return x.slice(0, 2) === a.slice(0, 2); })) sure[a.slice(0, 2)] = 1; });
      ids = ALL.filter(function (x) { return by[x] && (brief || x.length === 2); }).sort(function (a, b) { return by[b] - by[a] || ALL.indexOf(a) - ALL.indexOf(b); });
      var gives = function (x: string) { return F.some(function (q) { return !lost(s, q, x); }); }, lacks = function (x: string) { return F.some(function (q) { return lost(s, q, x) && asks(s, q).some(function (w) { return !(NAMED[w] || {})[x]; }); }); };
      l = Object.keys(sure); if (l.length > 1) { F = s.L.filter(function (q) { return found(s, q); }); l = l.filter(gives); if (l.length !== 1) { s.may = {}; return; } }
      if (l.length) { ids = ids.filter(function (x) { return x.slice(0, 2) === l[0]; }); if (against(s, ids[0])) { s.may = {}; return; } if (ids.length > 1) { F = s.L.filter(function (q) { return found(s, q); }); s.id = ids.filter(gives)[0]; } s.id = s.id || ids[0]; return; }
      F = s.L.filter(function (q) { return found(s, q); }); if (!ids.length) ids = ["en"];
      if (F.length) { for (var i = 0; i < ids.length; i++) if (gives(ids[i]) && !lacks(ids[i])) { s.id = ids[i]; return; } if (ids.every(lacks)) { s.id = BASE.filter(function (x) { return F.every(function (q) { return fits(s, q, x); }); })[0] || "?"; return; } }
      top = most(s, by); if (top && against(s, top)) s.may = {}; else s.id = top;
    }
  }
  return { tongues: fmTongues };
}
