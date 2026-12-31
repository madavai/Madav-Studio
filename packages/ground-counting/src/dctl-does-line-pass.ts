// Does a line of a page pass its filters, and what a what-if's levers make of a figure: the one rule of the page's filters, a chart's own view and a controller's
// pins. Values in, values out.

type Loose = Record<string, any>;
type Filters = Record<string, Record<string, unknown>>;              // a grouping -> its members that pass
type Columns = Record<string, number>;                               // a grouping -> its place in a line
export type Once = <T>(rows: readonly unknown[], key: string, work: () => T) => T;      // what was worked out once for the same list

function plainObj(v: unknown): v is Loose { return !!v && typeof v === "object" && !Array.isArray(v); }
function percent(v: any): number { v = Math.round(+v); return isFinite(v) ? Math.max(-50, Math.min(50, v)) : 0; }      // the limits of a what-if, as the controller has them
function withSign(v: number): string { return (v > 0 ? "+" : "") + v + "%"; }

// The one rule of a line that passes the filters: `F` { grouping: { member: 1 } }, `of(line, grouping)`
// the line's member, `skip` a grouping left out (a filter's own list counts without itself), `has(grouping)` whether the lines know it
// (a grouping they do not hold is no filter of theirs); the page's filters, a chart's own view and a controller's pins
export function dctlPass<R>(F: Filters, of: (line: R, grouping: string) => any, r: R, skip?: unknown, has?: (grouping: string) => boolean): boolean { for (var k in F) { if (k === skip || (has && !has(k))) continue; if (!F[k]![of(r, k)]) return false; } return true; }
// The lines whose amount of a measure lies inside a window: `R` { measure: [lo, hi] }, `val(line, measure)` its amount
export function dctlWithin<R>(rows: R[], R: Record<string, readonly number[]> | null | undefined, val: (line: R, measure: string) => unknown): R[] { if (!plainObj(R) || !Array.isArray(rows) || !Object.keys(R).length) return rows; return rows.filter(function (r) { for (var m in R) { var x = +(val(r, m) as number); if (!(x >= R[m]![0]! && x <= R[m]![1]!)) return false; } return true; }); }
// The lines that pass, worked out once per list of lines and filters: the same filters on the same lines are the same
// list, by identity, so a figure asked of them is asked once (`once`, the page's memory of what was worked out); the filters' text is read as they stand at the call
export function dctlKeep<R extends readonly any[]>(rows: R[], C: Columns, F: any, skip: any, once: Once | null | undefined | false): R[] {
  if (Array.isArray(skip)) { var F9: Filters = {}; Object.keys(F || {}).forEach(function (k) { if (skip.indexOf(k) < 0) F9[k] = F[k]; }); F = F9; skip = ""; }      // several left out (a tile's own filters)
  if (!plainObj(F) || !plainObj(C) || !Array.isArray(rows) || !Object.keys(F).some(function (d) { return d !== skip && C[d] !== undefined; })) return rows;
  var of = function (r: R, d: string) { return r[C[d]!]; }, has = function (d: string) { return C[d] !== undefined; }, work = function () { return rows.filter(function (r) { return dctlPass(F as Filters, of, r, skip, has); }); };
  if (!once) return work();
  var key = "keep|" + (skip || "") + "|" + Object.keys(F).sort().filter(function (d) { return d !== skip && C[d] !== undefined && plainObj(F[d]); }).map(function (d) { return d + "@" + C[d] + ":" + Object.keys(F[d] as object).filter(function (k) { return !!(F as Filters)[d]![k]; }).sort().join(","); }).join(";");
  return once(rows, key, work);
}
// `word`: a measure's name as it stands inside a sentence.
export function dctlLevers(what: unknown, own: any, m: string, measures: unknown, word: (label: string) => string): { f: number; said: string[] } {
  var out: { f: number; said: string[] } = { f: 1, said: [] }; if (!plainObj(what)) return out; own = Array.isArray(own) ? own : [];
  Object.keys(what).sort().forEach(function (k) {
    var p = percent((what as Loose)[k]); if (!p) return;
    var hit = own.filter(function (L: any) { return L && (L[0] === "w:" + k || L[0] === k); })[0] || (k === m ? ["all", ""] : null); if (!hit) return;
    var ms = Array.isArray(measures) ? measures.filter(function (x: any) { return x && x.key === k; })[0] : null, label = hit[1] || (ms && ms.label) || k;
    out.f *= 1 + p / 100; out.said.push(word(label) + " " + withSign(p));
  });
  return out;
}
