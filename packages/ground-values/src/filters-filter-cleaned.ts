// A filter as it is kept, cleaned. Values in, values out. What it lets through stands in packages/ground-counting, which says too how a filter is kept; the two ask each other.
//   clean(v)          -> a plain list, a rule with only what is known, or null where nothing is filtered
//   rule(v)           -> is it a rule (not a plain list)?      figure(v) -> is it one on a figure?
import type { Loose, Raw } from '@madav-studio/ground-figures';

export type FilterKept = string[] | Loose | null;
// What is handed in, asked when a filter is cleaned and never before: who hands it over may put it there later.
export interface FilterAsk { ends(t: unknown): readonly [number, number] | null }      // the first and the last day of a day or a month, by their numbers

export function filterCleaner(ask: FilterAsk) {
  var OF: Record<string, number> = { month: 1, quarter: 3, year: 12 }, DAYS: Record<string, number> = { day: 1, week: 7 }, MON = /^\d{4}-(0[1-9]|1[0-2])$/, KEY = /^[\w~-]{1,40}$/;
  function obj(v: unknown): v is Loose { return !!v && typeof v === "object" && !Array.isArray(v); }
  function list(v: unknown): string[] { var seen: Loose = {}; return (Array.isArray(v) ? v : []).filter(function (x) { return x != null && typeof x !== "object"; }).map(String).filter(function (x) { if (seen["$" + x]) return false; return (seen["$" + x] = 1); }); }
  function whole(v: Raw, lo: number, hi: number): number { v = typeof v === "number" ? Math.round(v) : NaN; return v >= lo ? Math.min(v, hi) : 0; }
  function word(v: unknown): string { return typeof v === "string" ? v.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) : ""; }
  function fig(v: unknown): v is number { return typeof v === "number" && isFinite(v); }
  function clean(v: Raw): FilterKept {
    if (Array.isArray(v)) { v = list(v); return v.length ? v : null; }
    if (!obj(v)) return null;
    var out: Loose = {}, l = list(v.in);
    if (OF[v.of] && whole(v.last, 1, 60)) {
      out = { last: whole(v.last, 1, 60), of: v.of }; if (whole(v.back, 1, 60)) out.back = whole(v.back, 1, 60);
      l = l.filter(function (m) { return MON.test(m); }); if (l.length) out.in = l; return out;
    }
    if (DAYS[v.of] && whole(v.last, 1, 400)) { out = { last: whole(v.last, 1, 400), of: v.of }; if (whole(v.back, 1, 400)) out.back = whole(v.back, 1, 400); return monthsIn(out, l); }
    if (ask.ends(v.from) || ask.ends(v.to)) { var a = ask.ends(v.from), z = ask.ends(v.to); if (a && z && a[0] > z[0]) { out.from = v.to; out.to = v.from; } else { if (a) out.from = v.from; if (z) out.to = v.to; } return monthsIn(out, l); }
    if (v.over) return { over: 1 };
    if (whole(v.most, 1, 1000)) return { most: whole(v.most, 1, 1000) };
    if (fig(v.min) || fig(v.max)) { if (fig(v.min)) out.min = v.min; if (fig(v.max)) out.max = v.max; if (out.min > out.max) out = { min: v.max, max: v.min }; return out; }
    if (l.length) out.in = l; if (l.length && v.not) out.not = 1;
    ["begin", "end", "hold", "lack"].forEach(function (k) { var w = word(v[k]); if (w) out[k] = w; });
    if (whole(v.top, 1, 100)) { out.top = whole(v.top, 1, 100); if (typeof v.by === "string" && KEY.test(v.by)) out.by = v.by; }
    var ks = Object.keys(out); return !ks.length ? null : ks.length === 1 && out.in ? out.in : out;
  }
  function monthsIn(o: Loose, l: string[]): Loose { l = l.filter(function (m) { return MON.test(m); }); if (l.length) o.in = l; return o; }
  function rule(v: unknown): boolean { return obj(v); }
  function figure(v: unknown): boolean { return obj(v) && (v.min !== undefined || v.max !== undefined || !!v.most || !!v.over); }
  return { clean: clean, rule: rule, figure: figure };
}
