// A figure and its goal: how near it is, the colour and the word for it, its change, and the same months a year before. One rule for the app and a downloaded
// file, so that neither judges otherwise. Values in, values out; the drawing asks these.

type Loose = Record<string, any>;                                     // a figure's description, as it is kept
type Tone = "g" | "a" | "r";
export interface Rated { tone: Tone; word: string; pct: number | null; shown: number | null; off: number; over: boolean }
export interface GoalChange { pct: number; dir: 1 | 0 | -1; tone: string }

// `less`: does a measure's name say that lower is better, as every chart asks it.
export function goalRules(ask: { less(name?: string): unknown }) {
  var B = [100, 90], WORD: Record<string, string> = { g: "On goal", a: "Nearly", r: "Behind" };
  function num(v: unknown): v is number { return typeof v === "number" && isFinite(v); }
  function borders(b: any): number[] { var g = Array.isArray(b) ? +b[0] : NaN, a = Array.isArray(b) ? +b[1] : NaN; return g > 0 && g <= 1000 && a > 0 && a <= g ? [g, a] : B.slice(); }
  function clean(d: Loose): Loose {
    var o: Loose = {}, b = borders(d.gb); if (d.form !== "figure" && d.form !== "spark") return o;
    if (d.gk === "year") o.gk = "year"; else if (d.gk === "col" && d.gm) { o.gk = "col"; o.gm = String(d.gm); } else if (d.gk === "type" && !num(d.target)) o.gk = "type";
    if (b[0] !== B[0] || b[1] !== B[1]) o.gb = b;
    if (d.gs === "ring" || d.gs === "line" || d.gs === "words") o.gs = d.gs;
    if (d.cw === "year" || d.cw === "month" || d.cw === "none") o.cw = d.cw;
    if (d.sm) o.sm = 1; return o;
  }
  function has(d: Loose): boolean { return d.gk === "col" || d.gk === "year" || num(d.target); }
  function kind(d: Loose): string { return d.gk || (num(d.target) ? "type" : "none"); }
  function low(d: Loose, name?: string): boolean { return has(d) ? !!d.limit : !!ask.less(name); }
  function on(d: Loose): boolean { return (d.form === "figure" || d.form === "spark") && (has(d) || !!(d.gk || d.gs || d.cw || d.sm)); }
  function met(v: number, g: number, low?: unknown): boolean { return low ? v <= g : v >= g; }
  function reach(v: number, g: number, low?: unknown): number | null { return g > 0 && v > 0 ? (low ? g / v : v / g) * 100 : null; }
  function rate(v: unknown, g: unknown, low?: unknown, b?: unknown): Rated | null {
    if (!num(v) || !num(g)) return null;
    var p = reach(v, g, low), c = borders(b), t: Tone = p == null ? (met(v, g, low) ? "g" : "r") : p >= c[0]! - 1e-9 ? "g" : p >= c[1]! - 1e-9 ? "a" : "r";
    return { tone: t, word: WORD[t], pct: p, shown: p == null ? null : p < 100 ? Math.min(99, Math.round(p)) : Math.round(p), off: Math.abs(v - g), over: v > g };
  }
  function share(v: number, g: number, pct: (size: number) => string): string { var p = v / g * 100; return (p < 0 ? "\u2212" : "") + pct(Math.abs(p)); }
  // a goal, or how far off it is, as it is said: with its decimals where the measure's own way would round them away (0.75, never 1; 2,400.5, never 2,401); a short form
  // (1.5K, 2M) stays short
  function write(v: number, fmt: (v: number) => string): string {
    var a = Math.abs(v), own = fmt(a), z = fmt(0); if (Math.abs(a - Math.round(a)) < 1e-9 || !/\d/.test(z) || /\d\s?[kKMB](?![a-z])/.test(own)) return fmt(v);
    var t = (+a.toFixed(2) || +a.toPrecision(1)).toLocaleString("en-US", { maximumFractionDigits: 9 }); return own.indexOf(t) >= 0 ? fmt(v) : (v < 0 ? "-" : "") + z.replace(/\d+(\.\d+)?/, t);
  }
  // a border as it may be said: with two decimals at most, else rounded to the better side, so that the figure said has the colour the words give it
  function edge(v: number, low: unknown, fmt: (v: number) => string): string {
    var e = Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? 100 : Math.abs(v) >= 1000 ? 100 : 10; return write((low ? Math.floor(v * e + 1e-6) : Math.ceil(v * e - 1e-6)) / e, fmt);
  }
  function from(g: number, low?: unknown, b?: unknown): number[] { return borders(b).map(function (x) { return low ? g / (x / 100) : g * x / 100; }); }
  function back(m: string): string { return (+m.slice(0, 4) - 1) + m.slice(4); }
  function prior(shown: readonly string[], first?: string | null): { why: string } | { list: string[] } {
    var l = shown.slice().sort(); if (!l.length) return { why: "none" };
    var a = l[0]!, z = l[l.length - 1]!; if ((+z.slice(0, 4) - +a.slice(0, 4)) * 12 + (+z.slice(5) - +a.slice(5)) > 11) return { why: "long" };
    return !first || back(a) < first ? { why: "none" } : { list: l.map(back) };
  }
  function some(asked: string[] | null | undefined, all: readonly string[]): string[] | null | undefined { return asked && !all.every(function (m) { return asked.indexOf(m) >= 0; }) ? asked : null; }
  function months(asked: readonly string[] | null | undefined, shown: string[], had: readonly string[]): string[] { return !asked ? shown : shown.concat(asked.filter(function (m) { return /^\d{4}-\d\d$/.test(m) && shown.indexOf(m) < 0 && had.indexOf(back(m)) >= 0; })).sort(); }
  function lacks(asked: unknown, list: readonly string[], v: Loose, say: (month: string) => string): string {
    var l = asked ? list.map(back).filter(function (m) { return !num(v[m]); }) : [], n = l.length;
    return !n || n === list.length ? "" : "No figure in " + (n > 3 ? n + " of the months a year before" : l.map(say).join(", "));
  }
  function out(list: readonly string[] | null | undefined, lacks: readonly string[] | null | undefined): boolean { return !!(list && lacks && list.some(function (m) { return lacks.indexOf(m) >= 0; })); }
  function change(a: unknown, b: unknown, low?: unknown): GoalChange | null {
    if (!num(a) || !num(b) || !a) return null;
    var r = (b - a) / Math.abs(a), d = r > 0.0005 ? 1 : r < -0.0005 ? -1 : 0; return { pct: Math.abs(r * 100), dir: d as 1 | 0 | -1, tone: !d ? "" : (d > 0) === !low ? "g" : "r" };
  }
  function blank(an: string, bn: string, a: unknown): string { return "No figure in " + (a == null ? an : bn); }
  function against(a: number | null | undefined, b: number | null | undefined, low: unknown, x: { a: string; b: string; on?: string; tip?: string }) {
    if (a == null || b == null) return { out: 1, on: blank(x.a, x.b, a) };
    var c = change(a, b, low); return c && { c: c, on: x.on, tip: x.tip };
  }
  return { clean: clean, on: on, has: has, kind: kind, low: low, met: met, reach: reach, rate: rate, share: share, edge: edge, from: from, write: write, borders: borders, some: some, months: months, lacks: lacks, prior: prior, out: out, change: change, blank: blank, against: against };
}
