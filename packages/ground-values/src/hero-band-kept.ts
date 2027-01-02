// The home's band: its ground as it is kept ({ colour } or { g: { k, a, s } }, the angle as a stylesheet says it; or `pic`, a picture in the gradient's place) made the fill of the thing that
// stands in for it on the editing screen (a gradient's angle as the canvas says it: 0 from left to right, 90 downwards). Values in, values out. `copy`: the screen's own copy of a value.
import type { Loose, Raw } from '@madav-studio/ground-figures';

export interface Ground { id: "ground"; k: "text"; x: 0; y: 0; w: 1; h: 1; paras: never[]; f?: Loose; pic?: Raw }

export function bandGround(rec: Loose, copy: (v: Raw) => Raw): Ground {
  var f: Loose = {}, g = rec.g, s: Raw[] | null = g && Array.isArray(g.s) && g.s.length > 1 ? g.s : null;
  if (s) {
    f.fill = String(s[0].c).toUpperCase(); f.fill2 = String(s[s.length - 1].c).toUpperCase(); if (g.k === "rad") f.grad = "rad";
    f.gs = s.map(function (x) { var o1: Loose = { p: +x.p || 0, c: String(x.c).toUpperCase() }; if (+x.a) o1.a = +x.a; return o1; });
    var ga = ((+g.a || 0) - 90 + 360) % 360; if (ga !== 90) f.ga = ga;
  } else if (rec.colour) f.fill = String(rec.colour).toUpperCase();
  var gd: Ground = { id: "ground", k: "text", x: 0, y: 0, w: 1, h: 1, paras: [] }; if (Object.keys(f).length) gd.f = f;
  if (rec.pic && typeof rec.pic.src === "string") { gd.pic = copy(rec.pic); delete f.fill2; delete f.gs; delete f.ga; delete f.grad; if (rec.colour) f.fill = String(rec.colour).toUpperCase(); if (Object.keys(f).length) gd.f = f; else delete gd.f; }      // its picture, in the gradient's place (observation 471)
  return gd;
}
