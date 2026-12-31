// The figures of a living sentence: found in its words, read, and worked out by the formulas kept beside them; the words chosen or worked out with them. Values in, values out.
// How a figure is read and written as it stands, and how a table's formulas are worked out, is handed in: the first two are asked each time, for a page may not have them.

type Loose = Record<string, any>;                                    // what a text keeps beside its words (`lv`), as it lies in the store
export interface Token { a: number; b: number; t: string }           // a figure of a text: where it starts and ends, and its words
export interface Written { pre: string; end: number | string; dec?: number; [more: string]: unknown }      // how a figure is written: its signs, its decimals, its commas
export interface LivingAsk {
  LIM: { n: number; word: number };                                  // how many figures a sentence may have, and how long a word may be
  count(t: string): Written | null; write(c: any, v: any): string;   // the one rule of writing a figure as it is written
}

export function livingFigures(ask: LivingAsk) {
  var LIM = ask.LIM, FIG = /(?:[€$£¥]\s?)?-?\d[\d,]*(?:\.\d+)?(?:\s?(?:%|[KMBkmb]n?\b))?/g;
  function isObj(v: unknown): boolean { return !!v && typeof v === "object" && !Array.isArray(v); }
  function tokens(text: unknown): Token[] {
    var out: Token[] = [], m: RegExpExecArray | null; text = String(text || ""); FIG.lastIndex = 0;
    while ((m = FIG.exec(text as string)) && out.length < LIM.n) { var t = m[0].replace(/\s+$/, ""); if (!/\d/.test(t)) continue; out.push({ a: m.index, b: m.index + t.length, t: t }); }
    return out;
  }
  function read(t: unknown): { v: number; c: Written } | null { var c = ask.count(String(t || "")); if (!c) return null; var v = +c.end; if (/-$/.test(c.pre)) { c = Object.assign({}, c, { pre: c.pre.slice(0, -1) }); v = -v; } return isFinite(v) ? { v: v, c: c } : null; }
  function letters(c: number): string { var s = ""; c++; while (c > 0) { s = String.fromCharCode(65 + (c - 1) % 26) + s; c = Math.floor((c - 1) / 26); } return s; }
  function name(i: number, row?: number): string { return letters(i) + (row || 1); }
  function decOf(v: unknown): number { var s = String(v); return s.indexOf(".") >= 0 ? Math.min(4, s.length - s.indexOf(".") - 1) : 0; }
  function range(lv: Loose | null | undefined, i: number | string, v: number): [number, number, number] {
    var x = lv && lv.n ? lv.n[String(i)] : null, lo = x && x.lo !== undefined ? x.lo : Math.min(0, v * 2), hi = x && x.hi !== undefined ? x.hi : v ? Math.max(0, v * 2) : 100;
    var span = Math.abs(hi - lo) || 1, step = Math.pow(10, Math.floor(Math.log(span) / Math.LN10) - 2);
    return [lo, hi, step];
  }
  function work(lv: Loose | null | undefined, nums: Loose[] | null | undefined, words: Loose[] | null | undefined, calc: unknown): { n: { v: any; t: any }[]; w: { v: any; t: any }[] } {
    lv = lv || {}; nums = nums || []; words = words || [];
    var N = lv.n || {}, W: Loose[] = lv.w || [], m = Math.max(nums.length, W.length, 1);
    function pad(row: Loose[]) { while (row.length < m) row.push({ t: "" }); return row; }
    var r1 = pad(nums.map(function (x, i) { var s = N[String(i)]; return s && s.fm ? { t: "", fm: s.fm } : { t: x && x.v !== undefined ? String(x.v) : "" }; }));
    var r2 = pad(W.map(function (x, j) { var w = words![j] || {}; return x.fm ? { t: "", fm: x.fm } : { t: String((w.i || 0) + 1) }; }));
    var R: any = null; try { R = typeof calc === "function" ? calc({ rows: [r1, r2] }) : null; } catch (e) { R = null; }
    var outN = nums.map(function (x, i) {
      var s = N[String(i)], got = R && R[0] && R[0][i], rd = read(x && x.t);
      if (!(s && s.fm)) return { v: x.v, t: rd && x.v !== undefined && x.v !== rd.v ? ask.write(Object.assign({}, rd.c, { dec: Math.max(rd.c.dec || 0, decOf(x.v)) }), x.v) : x.t };
      if (!got) return { v: undefined, t: x.t };
      if (typeof got.v === "number" && rd) return { v: got.v, t: ask.write(rd.c, got.v) };
      return { v: got.v, t: isObj(got.v) ? String(got.t) : String(got.v == null ? "" : got.t) };
    });
    var outW = W.map(function (x, j) {
      if (!x.fm) { var i = Math.max(0, Math.min(x.ch.length - 1, (words![j] || {}).i || 0)); return { v: i + 1, t: x.ch[i] }; }
      var got = R && R[1] && R[1][j]; return got ? { v: got.v, t: String(got.t).slice(0, LIM.word) } : { v: undefined, t: x.t };
    });
    return { n: outN, w: outW };
  }
  return { tokens: tokens, read: read, name: name, range: range, work: work };
}
