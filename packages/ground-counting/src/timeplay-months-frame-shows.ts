// Playing through time: which months a frame shows, how long a month stands, and what each act of the remote does. Values in, values out: the clock is not here.

type Values = Record<string, unknown>;
export interface Playing { i: number | null; on: boolean }           // which month stands (null: every month), and whether it plays

export var PLAY_SPEEDS = [0.5, 1, 2, 3], PLAY_USUAL = 1;             // the seconds a month offered, and the one used where none is said
var MK = /^\d{4}-\d{2}$/, MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export var PLAY_KEYS: Record<string, string> = { k: "play", r: "replay", ",": "back", ".": "fwd", j: "jump", t: "bar" };
function isObj(v: unknown): v is Values { return !!v && typeof v === "object" && !Array.isArray(v); }
export function playClean(tp: unknown): { s?: number } | null {
  if (tp === 1 || tp === true) return {}; if (!isObj(tp)) return null;
  var s = +(tp.s as number); return PLAY_SPEEDS.indexOf(s) >= 0 && s !== PLAY_USUAL ? { s: s } : {};
}
export function playSecs(tp: unknown): number { var c = playClean(tp); return c && c.s ? c.s : PLAY_USUAL; }
export function playMonths(list: unknown): string[] { return ((Array.isArray(list) ? list : []) as unknown[]).map(String).filter(function (m) { return MK.test(m); }).sort().filter(function (m, i, a) { return a.indexOf(m) === i; }); }
export function playName(given: unknown): string { var m = String(given || ""); return MK.test(m) ? (MON[+m.slice(5) - 1] || m.slice(5)) + " " + m.slice(0, 4) : m; }
// The months a frame shows: up to the i-th, or ("one") the i-th alone; null: every month.
export function playFrame<T>(M: T[] | null | undefined, i: unknown, w?: unknown): T[] | null {
  if (!Array.isArray(M) || !M.length || i == null || !isFinite(+(i as number))) return null;
  var j = Math.max(0, Math.min(M.length - 1, Math.round(+(i as number))));
  return w === "one" ? [M[j]!] : M.slice(0, j + 1);
}
export function playPlace(M: unknown, m: unknown): number | null {
  if (!Array.isArray(M) || !M.length || typeof m !== "string" || !MK.test(m)) return null;
  var at = 0; for (var i = 0; i < M.length; i++) if (M[i] <= m) at = i; return at;
}
// The remote's rule: what an act makes of where it stands, among `n` months; `v` where a jump goes.
export function playNext(given: unknown, act: unknown, months: unknown, v?: unknown): Playing {
  var st: Values = isObj(given) ? given : {}, n = Math.max(0, Math.round(+(months as number) || 0));
  if (n < 1) return { i: null, on: false };
  var last = n - 1, i = st.i == null || !isFinite(+(st.i as number)) ? null : Math.max(0, Math.min(last, Math.round(+(st.i as number)))), on = !!st.on;
  if (act === "play") { if (on) return { i: i, on: false }; return { i: i == null || i >= last ? 0 : i, on: n > 1 }; }
  if (act === "pause") return { i: i, on: false };
  if (act === "replay") return { i: 0, on: n > 1 };
  if (act === "back") return { i: Math.max(0, (i == null ? last : i) - 1), on: false };
  if (act === "fwd") return { i: i == null ? last : Math.min(last, i + 1), on: false };
  if (act === "jump") return { i: isFinite(+(v as number)) && v !== null && v !== "" ? Math.max(0, Math.min(last, Math.round(+(v as number)))) : i, on: false };
  if (act === "all") return { i: null, on: false };
  if (act === "tick") { if (!on) return { i: i, on: false }; if (i == null) return { i: 0, on: n > 1 }; if (i >= last) return { i: last, on: false }; return { i: i + 1, on: i + 1 < last }; }
  return { i: i, on: on };
}
export function playKeyOf(key: unknown): string { var k = typeof key === "string" && key.length === 1 ? key.toLowerCase() : ""; return PLAY_KEYS[k] || ""; }
