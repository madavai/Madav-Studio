// Controllers that follow each other by a formula: price times volume is revenue, and whichever is moved, the others follow. A small model a reader can play with.
// Values in, values out. A formula is data: it is worked out by the one formula engine, which is handed in at each question (`calc`, its `tcalc`); nothing here reads a
// formula's letters but to write and name them.
//
// A numeric controller (a slider, a dial, a stepper: a range, no list) may keep `wf`, which makes it the result of a small model:
//   { fm: "=A1*B1", in: [ids], gw: 0 }   `fm` a formula as a table's cell keeps it, A1, B1, C1… the controllers of `in` in order (two to five, never the result itself);
//                                        `gw` the place in `in` that gives way when the result is moved
//
//   KINDS, OPS, NIN                   the controllers that may be wired; the formula's ready-made operations (×, +, −, ÷); the most inputs (5)
//   clean(v, ids, self) -> { fm, in, gw } | undefined   (`ids`: the place's controllers; `self`: the result's own id, never an input)
//   make(op, n) -> "=A1*B1…"          a ready-made formula of `n` inputs;  opOf(fm, n) -> the operation it is, or ""
//   words(fm, names) -> "Price × Volume"   the formula read out with the inputs' names
//   value(wf, vals, calc) -> a number, or NaN    the result with the inputs at `vals` (in the order of `in`)
//   follow(ctls, moved, at, calc) -> { id: a value }   what the others take when `moved` is set to `at`: an input moved sets the results it feeds; a result moved sets the
//                                        input that gives way (found by halving its range, so any formula is answered with no inverse written by hand); each clamped to its
//                                        own range, a stepper's to whole numbers
import type { Loose } from './engine.ts';

export interface Wiring { fm: string; in: string[]; gw: number }      // what a result keeps of its model
export interface Wired { id: string; lo: Loose; hi: Loose; at: Loose; ck?: Loose; wf?: Loose }      // a controller of the place: its range, where it stands, its kind, its model
export type Calc = (table: { rows: { t: string; fm?: string }[][] }) => Loose;      // a table's formulas worked out, a result for each cell

var KINDS = ["slider", "dial", "stepper"], NIN = 5, ID = /^[A-Za-z0-9_-]{1,40}$/, FM = /^=[A-Za-z0-9_.,+\-*\/^()<>=&%" ]{1,200}$/, COLS = ["A1", "B1", "C1", "D1", "E1"];
var OPS: [name: string, sign: string, said: string][] = [["mul", "*", "×"], ["add", "+", "+"], ["sub", "-", "−"], ["div", "/", "÷"]];
function isObj(v: Loose): boolean { return !!v && typeof v === "object" && !Array.isArray(v); }
function clean(v: Loose, ids?: Loose, self?: Loose): Wiring | undefined {
  if (!isObj(v) || typeof v.fm !== "string") return undefined;
  var fm = v.fm.replace(/\s+/g, " ").trim(); if (!FM.test(fm)) return undefined;
  var ins: string[] = (Array.isArray(v["in"]) ? v["in"] : []).filter(function (id: Loose, i: number, a: Loose[]) { return typeof id === "string" && ID.test(id) && id !== self && a.indexOf(id) === i && (!Array.isArray(ids) || ids.indexOf(id) >= 0); }).slice(0, NIN);
  if (ins.length < 2) return undefined;
  var gw = Math.round(+v.gw); if (!(gw >= 0 && gw < ins.length)) gw = 0;
  return { fm: fm, "in": ins, gw: gw };
}
function make(op: Loose, n: Loose): string { var o = OPS.filter(function (x) { return x[0] === op; })[0] || OPS[0]!; n = Math.max(2, Math.min(NIN, Math.round(+n) || 2)); return "=" + COLS.slice(0, n).join(o[1]); }
function opOf(fm: Loose, n: Loose): string { var r = ""; OPS.forEach(function (o) { if (!r && make(o[0], n) === String(fm).replace(/\s+/g, "")) r = o[0]; }); return r; }
function words(fm: Loose, names: Loose): string {
  var s = String(fm || "").replace(/^=/, ""), N = Array.isArray(names) ? names : [];
  OPS.forEach(function (o) { if (o[1] !== "+") s = s.split(o[1]).join(" " + o[2] + " "); else s = s.split("+").join(" + "); });
  return s.replace(/\b([A-E])1\b/g, function (m, c) { var i = c.charCodeAt(0) - 65; return N[i] ? String(N[i]) : m; }).replace(/\s+/g, " ").trim();
}
function cellOf(v: Loose): { t: string; fm?: string } { var n = Math.round(+v * 1e9) / 1e9; return { t: isFinite(n) ? n.toFixed(9).replace(/\.?0+$/, "") : "" }; }
function value(wf: Loose, vals: Loose, calc: Loose): number {
  if (!isObj(wf) || typeof calc !== "function") return NaN;
  var row: { t: string; fm?: string }[] = (Array.isArray(vals) ? vals : []).slice(0, wf["in"].length).map(cellOf); while (row.length < COLS.length) row.push({ t: "" });
  row.push({ fm: wf.fm, t: "" });
  var g: Loose = null; try { g = (calc as Calc)({ rows: [row] }); } catch (e) { g = null; }
  var r = g && g[0] && g[0][row.length - 1]; return r && typeof r.v === "number" && isFinite(r.v) ? r.v : NaN;
}
function clamp(c: Loose, v: number): number | undefined { var lo = +c.lo, hi = +c.hi; if (!isFinite(v)) return undefined; if (isFinite(lo) && v < lo) v = lo; if (isFinite(hi) && v > hi) v = hi; return c.ck === "stepper" ? Math.round(v) : Math.round(v * 1e6) / 1e6; }
function follow(ctls: Loose, moved: Loose, at: Loose, calc: Loose): Record<string, number> {
  var L: Wired[] = (Array.isArray(ctls) ? ctls : []).filter(function (c: Loose) { return isObj(c) && typeof c.id === "string"; }), by: Record<string, Wired> = {}, out: Record<string, number> = {};
  L.forEach(function (c) { by[c.id] = c; });
  var now = function (id: Loose) { return id === moved ? +at : +((by[id] || {}) as Loose).at; };
  L.forEach(function (r) {
    var wf = r.wf; if (!isObj(wf) || !Array.isArray(wf["in"])) return;
    if (wf["in"].indexOf(moved) >= 0) {                             // an input moved: the result follows
      var v = clamp(r, value(wf, wf["in"].map(now), calc)); if (v !== undefined && v !== +r.at) out[r.id] = v; return;
    }
    if (r.id !== moved) return;                                       // the result moved: the input that gives way
    var gid = wf["in"][wf.gw || 0], g = by[gid]; if (!g) return;
    var lo = +g.lo, hi = +g.hi, aim = +at; if (!(isFinite(lo) && isFinite(hi) && hi > lo && isFinite(aim))) return;
    var f = function (x: number) { var vs = wf["in"].map(function (id: Loose) { return id === gid ? x : now(id); }); return value(wf, vs, calc) - aim; };
    var a = lo, b = hi, fa = f(a), fb = f(b), best = Math.abs(fa) <= Math.abs(fb) ? a : b;
    if (isFinite(fa) && isFinite(fb) && fa * fb <= 0) {
      for (var i = 0; i < 60; i++) { var m = (a + b) / 2, fm = f(m); if (!isFinite(fm)) break; if (fa * fm <= 0) { b = m; fb = fm; } else { a = m; fa = fm; } }
      best = Math.abs(fa) <= Math.abs(fb) ? a : b;
    }
    var gv = clamp(g, best); if (gv !== undefined && gv !== +g.at) out[gid] = gv;
  });
  return out;
}

export const wired = { KINDS: KINDS, OPS: OPS, NIN: NIN, clean: clean, make: make, opOf: opOf, words: words, value: value, follow: follow };
