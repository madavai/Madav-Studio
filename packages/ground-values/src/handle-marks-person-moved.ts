// The marks a person moved on a chart, a what-if, as they are kept: a per cent by the mark's name. Values in, values out.
//   LIM                          the what-if's limits, the dashboard's own: -50 to 50 per cent, whole;  NM: how many marks
//   one(t), fin(v)               a name as it is kept (60 letters); a figure, or 0
//   pct(v)                       a per cent within them
//   by(v0, v1)                   the per cent a mark of the figure v0 dragged to v1 stands for (v0 0: 0)
//   marks(m)                     { name: per cent } cleaned: at most 24 names, none empty, no zero
import type { Loose, Raw } from '@madav-studio/ground-figures';

export function movedMarks() {
  var LIM = [-50, 50], NM = 24;
  function isObj(v: unknown): v is Loose { return !!v && typeof v === "object" && !Array.isArray(v); }
  function one(t: unknown): string { return String(t == null ? "" : t).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60); }
  function fin(v: Raw): number { v = +v; return isFinite(v) ? v : 0; }
  function pct(v: Raw): number { v = Math.round(+v); return isFinite(v) ? Math.max(LIM[0], Math.min(LIM[1], v)) : 0; }
  function by(v0: Raw, v1: Raw): number { v0 = fin(v0); v1 = fin(v1); return v0 ? pct((v1 / v0 - 1) * 100) : 0; }
  function marks(m: unknown): Record<string, number> {
    var out: Record<string, number> = {}, n = 0; if (!isObj(m)) return out;
    Object.keys(m).forEach(function (k) { var nm = one(k), p = pct(m[k]); if (!nm || !p || n >= NM || out[nm] !== undefined) return; out[nm] = p; n++; });
    return out;
  }
  return { LIM: LIM, NM: NM, one: one, fin: fin, pct: pct, by: by, marks: marks };
}
