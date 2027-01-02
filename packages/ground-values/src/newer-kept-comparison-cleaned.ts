// What is kept of a comparison of a data source before and after a newer file, cleaned: the counts and the examples, never a list of rows. Values in, values out. The comparing itself stands in
// packages/ground-counting.
//   keep(difference)    -> what a record may keep of it;   clean(value) -> the same cleaned (the one rule of what is kept), or null for what is no such value: a value kept before, or by a later
//     form, reads calmly as nothing
import type { Loose, Raw } from '@madav-studio/ground-figures';

export interface Comparison { v: 1; rows: { was: number; now: number; in: number; out: number; changed: number }; by: string; finds: Loose[]; first?: true }
export interface ComparisonAsk { KINDS: readonly string[] }           // what can be found, in the order it is said

export function keptComparison(ask: ComparisonAsk) {
  var EX = 3, MOST = 80, SAYS = 4;
  function list(v: Raw): Raw[] { return Array.isArray(v) ? v : []; }
  function tidy(t: Raw): string { return t == null ? "" : String(t).replace(/\s+/g, " ").trim(); }

  // ---- what is kept
  function text(v: unknown, n: number): string { return typeof v === "string" || typeof v === "number" ? tidy(v).slice(0, n).trim() : ""; }
  function int(v: unknown): number { return typeof v === "number" && isFinite(v) && v > 0 ? Math.floor(v) : 0; }
  function num(v: unknown): number | null { return typeof v === "number" && isFinite(v) ? v : null; }
  function example(kind: string, f: Loose, e: Raw): Loose | null {
    if (!e || typeof e !== "object") return null; var o: Loose = {}, s;
    if (kind === "cols-in" || kind === "cols-out") { o.key = text(e.key, 40); o.label = text(e.label, 60); return o.key ? o : null; }
    if (kind === "cols-renamed") { o.key = text(e.key, 40); o.was = text(e.was, 60); o.now = text(e.now, 60); return o.key ? o : null; }
    if (kind === "values" || kind === "alike" || (kind === "twice" && f.key)) { o.name = text(e.name, 120); if (kind === "alike") o.like = text(e.like, 120); o.n = int(e.n); return o.name && o.n ? o : null; }
    o.row = int(e.row); if (kind === "far") { o.v = num(e.v); if (o.v === null) return null; }
    s = list(e.says).map(function (t) { return text(t, 60); }).filter(Boolean).slice(0, SAYS); o.says = s; return o;
  }
  function clean(v: Raw): Comparison | null {
    if (!v || typeof v !== "object" || Array.isArray(v) || v.v !== 1 || !Array.isArray(v.finds)) return null;
    var r = v.rows && typeof v.rows === "object" ? v.rows : {}, out: Comparison = { v: 1, rows: { was: int(r.was), now: int(r.now), in: int(r.in), out: int(r.out), changed: int(r.changed) }, by: text(v.by, 40), finds: [] };
    if (v.first === true) out.first = true;
    v.finds.forEach(function (f: Raw) {
      if (!f || typeof f !== "object" || ask.KINDS.indexOf(f.kind) < 0 || !int(f.n) || out.finds.length >= MOST) return;
      var o: Loose = { kind: f.kind, n: int(f.n) }, col = f.kind === "values" || f.kind === "far" || f.kind === "alike" || f.kind === "total" || (f.kind === "twice" && text(f.key, 40));
      if (col) { o.key = text(f.key, 40); o.label = text(f.label, 60); if (!o.key) return; }
      if (f.kind === "values" || f.kind === "alike" || (f.kind === "twice" && col)) o.of = int(f.of);
      if (f.kind === "values" && f.month === 1) o.month = 1;
      if (f.kind === "twice" && !col) o.was = int(f.was);
      if (f.kind === "far") { o.low = num(f.low); o.high = num(f.high); if (o.low === null || o.high === null) return; }
      if (f.kind === "total") { o.was = num(f.was); o.now = num(f.now); o.had = int(f.had); o.has = int(f.has); if (o.was === null || o.now === null) return; }
      if (typeof f.check === "string" && /^(list|between|unique):/.test(f.check) && f.check.slice(f.check.indexOf(":") + 1) === o.key) o.check = f.check;
      o.examples = list(f.examples).slice(0, EX).map(function (e) { return example(f.kind, o, e); }).filter(Boolean);
      out.finds.push(o);
    });
    out.finds.sort(function (a, b) { return ask.KINDS.indexOf(a.kind) - ask.KINDS.indexOf(b.kind); });
    return out;
  }
  function keep(d: Raw): Comparison | null { return clean(d); }
  return { clean: clean, keep: keep };
}
