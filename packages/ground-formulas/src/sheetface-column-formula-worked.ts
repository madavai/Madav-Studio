// A column of a data source that a formula makes, worked out for every row: its columns are laid as a sheet and the one engine is asked, a part at a time. Values in, values out.
// The rules of a data source and of a sheet are handed in by name and asked each time; how a long run waits between two parts is the caller's (`wait`).

type Loose = Record<string, any>;                                    // a kept record, a column of one's own, a sheet: as it lies in the store
export type Made = string | number | boolean | null;                 // what a row of such a column holds
export interface SourceRules {
  ownKey(column: Loose): string; fmStands(d: Loose, column: Loose): boolean; fmKeys(formula: unknown): string[]; readAs(d: Loose, column: Loose): string | null | undefined;
  columnOf(d: Loose, key: string): { vals: unknown[] }; keyNow(d: Loose, key: string): string | null | undefined;
}
export interface SheetRules {
  rekeyed(formula: string, as: (key: string) => string): unknown; unkeyed(formula: unknown, rows: number, place: (key: string) => number): string; guarded(formula: string): string;
  lazy(o: Loose): Loose; act(sheet: Loose, a: Loose): Loose; looks(sheet: Loose, on?: unknown): Loose; owned(sheet: Loose, columns: Loose): Loose; result(sheet: Loose, row: number, column: number): Loose | null | undefined;
}

// a figure as it would be typed: one smaller than 0.000001 with all its digits ("0.0000005"), never "5e-7", which a cell reads as words
export function digits(v: unknown): string {
  if (typeof v !== "number" || !v || Math.abs(v) >= 1e-6) return String(v);
  var m = /^(-?)(\d)(?:\.(\d+))?e-(\d+)$/.exec(String(v)); return m ? m[1] + "0." + "0".repeat(+m[4]! - 1) + m[2] + (m[3] || "") : String(v);
}
export function columnWorks(S: SourceRules, X: SheetRules, d: Loose, wait: (go: () => void) => unknown, all?: unknown): Promise<Record<string, Made[]>> {
  var out: Record<string, Made[]> = {}, n: number = d.rows.length, left: Loose[] = (d.calc || []).filter(function (c: Loose) { var h = d.made && d.made[c && c.id]; return c && c.kind === "fm" && c.id && c.name && (all || !Array.isArray(h) || h.length !== n); });
  var dd: Loose = Object.assign({}, d, { made: Object.assign({}, d.made) }), own = function (k: string) { return left.some(function (c) { return S.ownKey(c) === k; }); }; left.forEach(function (c) { delete dd.made[c.id]; });
  function one(c: Loose): Promise<Made[]> {
    if (!S.fmStands(dd, c)) return Promise.resolve([]);
    // the columns of one's own it reads are laid with their formulas beside their values, and what those read with them, so a row of them without a value is handed on by the one rule Edit has (`whyless`)
    var keys = S.fmKeys(c.fm), form: Record<string, any> = {}, fas: Record<string, any> = {}, mo: Loose | null = null; for (var j = 0; j < keys.length; j++) { var o1 = (dd.calc || []).filter(function (x: Loose) { return x && x.id && x.name && S.ownKey(x) === keys[j]; })[0]; if (!o1 || !(form[j] = S.readAs(dd, o1))) continue; fas[j] = o1.fa; S.fmKeys(form[j]).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); }
    Object.keys(form).forEach(function (j) { (mo = mo || {})[j] = { fm: form[j], fa: fas[j], of: [], by: X.rekeyed(form[j], function (k) { return "s" + keys.indexOf(k); }) }; });
    var vals = keys.map(function (k) { return S.columnOf(dd, S.keyNow(dd, k) || k).vals; }), m = Math.max(1, keys.length), way: Record<string, number> = {}; vals.forEach(function (v, i) { if (v.some(function (x) { return typeof x === "number"; })) way[i] = 1; });
    var t = X.unkeyed(c.fm, n, function (k) { return keys.indexOf(k); }), s = X.lazy({ n: n + 1, m: m + 1, way: way, tg: d.sheet && d.sheet.tg, at: function (slot: number, r: number) { var v = r && vals[slot] ? vals[slot]![r - 1] : null; return v == null ? "" : digits(v); } }), got: any[] = new Array(n), r = 1, text = false, z: number;
    s = X.act(s, { k: "edit", box: { r0: 1, r1: n, c0: m, c1: m }, t: X.guarded(t), asis: !c.fa }); if (mo) s = X.owned(X.looks(s, "-"), mo);
    return new Promise(function (go) { (function on() {
      for (z = Math.min(n, r + 20000 - 1); r <= z; r++) { var x = X.result(s, r, m), v = x ? x.v : null; if (v && typeof v === "object") v = null; else if (typeof v === "boolean") v = x!.t; else if (typeof v === "number" && x!.t !== "" && isNaN(+x!.t)) v = x!.t; if (v === "") v = null; if (typeof v === "string") text = true; got[r - 1] = v === undefined ? null : v; }      // a day is kept as it reads
      if (r <= n) { wait(on); return; }
      if (!c.is) c.is = text ? "dim" : c.avg ? "avg" : "sum"; delete c.avg; if (c.is === "dim") got.forEach(function (v, i) { if (typeof v === "number") got[i] = String(v); }); else if (text) got.forEach(function (v, i) { if (typeof v === "string") got[i] = null; }); go(got);
    })(); });
  }
  // a column that reads another of them waits for it; two that read each other give nothing
  return (function next(): Promise<Record<string, Made[]>> { if (!left.length) return Promise.resolve(out); var i = 0; while (i < left.length - 1 && S.fmKeys(left[i]!.fm).some(own)) i++; if (S.fmKeys(left[i]!.fm).some(own)) i = 0; var c = left.splice(i, 1)[0]!; return one(c).then(function (l) { out[c.id] = dd.made[c.id] = l; return next(); }); })();
}
