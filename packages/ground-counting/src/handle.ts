// The sums behind a chart's own marks: a what-if on one bar, money poured from one bar into another with the total unchanged, and which period lies under the pointer. Values in, values out.
// How a person's marks, a name and a figure are cleaned is handed in (`ask`).

export type Move = [string, string, number];                          // from, to, how much: by the members' names
export interface WhatIf { v: Record<string, number>; total: number; real: number; moved: [string, number][] }      // the figures with the marks moved, their total, the real one, and each mark's per cent
export interface HandleAsk {
  one(t: unknown): string;                                            // a name, cleaned
  fin(v: unknown): number;                                            // a figure; what is none: 0
  marks(m: unknown): Record<string, number>;                          // name -> per cent, cleaned
}

export function handleRules(ask: HandleAsk) {
  var one = ask.one, fin = ask.fin, NMOVE = 40, NCHART = 200, KEY = /^[\w-]{1,60}\|[\w-]{1,60}$/;
  function isObj(v: any): v is Record<string, any> { return !!v && typeof v === "object" && !Array.isArray(v); }
  function r2(v: number): number { return Math.round(v * 100) / 100; }
  // `q`: its keys and their figures; `o`: how a key is named, the tile's own factor (1), the marks
  function what(q: any, o: any): WhatIf {
    o = o || {}; var f = isFinite(+o.f) && +o.f > 0 ? +o.f : 1, mk = ask.marks(o.marks), name = typeof o.name === "function" ? o.name : String, v: Record<string, number> = {}, total = 0, real = 0, moved: [string, number][] = [];
    ((q && q.keys) || []).forEach(function (k: string) {
      var x = q.v ? q.v[k] : null; if (x == null || !isFinite(+x)) return; x = +x; var nm = one(name(k)), p = mk[nm] || 0;
      v[k] = x * f * (1 + p / 100); total += v[k]; real += x; if (p) moved.push([nm, p]);
    });
    return { v: v, total: total, real: real, moved: moved };
  }
  // a plan's moves cleaned: at most 40, amount above zero
  function moves(m: unknown): Move[] {
    var out: Move[] = []; (Array.isArray(m) ? m : []).forEach(function (x) {
      if (out.length >= NMOVE || !Array.isArray(x) || x.length !== 3) return; var a = one(x[0]), b = one(x[1]), amt = r2(fin(x[2]));
      if (!a || !b || a === b || !(amt > 0)) return; out.push([a, b, amt]);
    });
    return out;
  }
  // each member's figure after the plan: the total is the same, by rule
  function poured(v: any, m: unknown): Record<string, number> {
    var out: Record<string, number> = {}; Object.keys(isObj(v) ? v : {}).forEach(function (k) { out[k] = fin(v[k]); });
    moves(m).forEach(function (x) { if (out[x[0]] === undefined || out[x[1]] === undefined) return; out[x[0]] = r2(out[x[0]] - x[2]); out[x[1]] = r2(out[x[1]] + x[2]); });
    return out;
  }
  // the moves with `amt` more poured from `from` into `to` (merged with the last move of the same pair), never more than `from` still holds after the plan
  function pour(m: any, from: any, to: any, amt: any, v: any): { m: Move[]; got: number } {
    m = moves(m); from = one(from); to = one(to); amt = r2(fin(amt));
    if (!from || !to || from === to || !(amt > 0) || !isObj(v) || v[from] === undefined || v[to] === undefined) return { m: m, got: 0 };
    var left = poured(v, m)[from]; if (!(left > 0)) return { m: m, got: 0 };
    var got = r2(Math.min(amt, left)); if (!(got > 0)) return { m: m, got: 0 };
    var last = m[m.length - 1];
    if (last && last[0] === from && last[1] === to) m[m.length - 1] = [from, to, r2(last[2] + got)];
    else { if (m.length >= NMOVE) return { m: m, got: 0 }; m.push([from, to, got]); }
    return { m: m, got: got };
  }
  // the plans' table cleaned: "<page>|<chart>" -> moves, at most 200 charts
  function table(t: any): Record<string, Move[]> {
    var out: Record<string, Move[]> = {}, n = 0; if (!isObj(t)) return out;
    Object.keys(t).forEach(function (k) { if (n >= NCHART || !KEY.test(k)) return; var mv = moves(t[k]); if (!mv.length) return; out[k] = mv; n++; });
    return out;
  }
  // the place of the period under the pointer: `n` periods side by side across `w`, the pointer at `x`; -1: none
  function under(n: any, x: any, w: any): number { n = Math.round(fin(n)); w = fin(w); if (n < 1 || !(w > 0)) return -1; return Math.max(0, Math.min(n - 1, Math.floor(fin(x) / w * n))); }
  return { NMOVE: NMOVE, what: what, moves: moves, pour: pour, poured: poured, table: table, under: under };
}
