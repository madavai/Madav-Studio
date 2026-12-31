// A drawing of one's own, an SVG file, read by one rule into plain values, never markup. Only its outlines are kept: nothing of a script, a style, a link, a text or a picture in the
// file is read or kept. It names no slide, theme or kind of thing.
//   ({ text, as: "shape" | "icon" })
//     "shape" -> { fp, fq?, r } a free form (its outline across its box) and its width over its height
//     "icon"  -> { s: [[0 | 1, "M… C… Z"]] } each outline drawn by its line (0) or filled (1), absolute, in whole numbers on a grid of 2400 across the icon's 24
//     either  -> { why } when nothing can be drawn from it (said in words)
// Read: path, rect, circle, ellipse, line, polyline, polygon, inside any g or svg, each element's and its groups' transforms, fill and stroke (an attribute or the style attribute); what is
// hidden, unfilled and unstroked is passed over; defs, clip paths, masks, symbols, gradients, patterns, markers, text and pictures are passed over whole.
// The rules of a form's points stand with the canvas's forms and are handed in (`DrawingAsk`).

type Pair = number[];                                                 // across, down
type Matrix = number[];                                               // how a group or an element is moved, sized, turned and leant: six numbers, as the file writes them
type Attrs = Record<string, string>;
// A point of an outline with the handle before it and the one after it; `k`: which kind of point.
export interface Point { x: number; y: number; ix: number; iy: number; ox: number; oy: number; k: number }
// One outline: open or shut; `line`: drawn by its line alone.
export interface Run { open: boolean; pts: Point[]; line?: number }
interface Element { fill: boolean; runs: Run[] }
// What was read of a file: its outlines and its own frame, or why there are none (`why`, and nothing else).
interface Outlines { why?: string; els?: any; view?: any }
type Axes = ["x" | "ix" | "ox", "y" | "iy" | "oy"];
interface Inside { skip?: number; m?: any; fill?: any; stroke?: any; off?: any }
export interface Refused { why: string }
export interface Form { fp: unknown; fq?: unknown; r: number }
export interface Icon { s: [filled: number, path: string][] }
export interface DrawingAsk {
  pt0(x: number, y: number): Point;                                   // a point with no handles
  bez(a: number, b: number, c: number, d: number, t: number): number; // where a curve stands at a moment
  segOf(run: Run, i: number): number[]; segs(run: Run): number;       // one stretch of an outline, and how many it has
  kindOf(p: Point): number;                                           // which kind of point, by its handles
  arcs(x0: number, y0: number, rx: number, ry: number, turn: number, big: boolean, sweep: boolean, x: number, y: number, add: (c1: Pair | null, c2: Pair | null, x: number, y: number) => void): void;
  points(d: { op: "write"; runs: Run[]; box: { x: number; y: number; w: number; h: number }; least: number }): { fp: unknown; fq?: unknown; w: number; h: number } | null;
}

export function drawingRead(ask: DrawingAsk): (d: unknown) => Refused | Form | Icon {
  var pt0 = ask.pt0, bez = ask.bez, segOf = ask.segOf, segs = ask.segs, kindOf = ask.kindOf, arcs = ask.arcs, points = ask.points, PI = Math.PI;
  function isObj(v: unknown) { return !!v && typeof v === "object" && !Array.isArray(v); }
  var SVG_SKIP: Record<string, number> = { defs: 1, clippath: 1, mask: 1, symbol: 1, style: 1, script: 1, pattern: 1, marker: 1, lineargradient: 1, radialgradient: 1, filter: 1, text: 1, foreignobject: 1, image: 1 };
  var SVG_MAX = 400000;
  function svgMul(a: Matrix, b: Matrix): Matrix { return [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]]; }
  function svgNums(s: unknown): number[] { return (String(s || "").match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g) || []).map(Number); }
  function svgTf(s: unknown): Matrix {
    var m: Matrix = [1, 0, 0, 1, 0, 0];
    String(s || "").replace(/(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g, function (all, f: string, a: string) {
      var n = svgNums(a), t: Matrix | undefined;
      if (f === "matrix" && n.length >= 6) t = n.slice(0, 6);
      else if (f === "translate") t = [1, 0, 0, 1, n[0] || 0, n[1] || 0];
      else if (f === "scale") t = [n[0] == null ? 1 : n[0], 0, 0, n[1] == null ? (n[0] == null ? 1 : n[0]) : n[1], 0, 0];
      else if (f === "rotate") { var r = (n[0] || 0) * PI / 180, c = Math.cos(r), si = Math.sin(r), x = n[1] || 0, y = n[2] || 0; t = svgMul(svgMul([1, 0, 0, 1, x, y], [c, si, -si, c, 0, 0]), [1, 0, 0, 1, -x, -y]); }
      else if (f === "skewX") t = [1, 0, Math.tan((n[0] || 0) * PI / 180), 1, 0, 0];
      else if (f === "skewY") t = [1, Math.tan((n[0] || 0) * PI / 180), 0, 1, 0, 0];
      if (t && t.every(isFinite)) m = svgMul(m, t);
      return all;
    });
    return m;
  }
  // a path's data -> runs of points with their handles (M L H V C S Q T A Z, capital or small; an arc's two flags may stand together)
  function svgPath(ds: unknown): Run[] {
    var s = String(ds || ""), i = 0, out: Run[] = [], cur: Run | null = null, x = 0, y = 0, sx = 0, sy = 0, cmd = "", pc: Pair | null = null, pq: Pair | null = null, guard = 0;
    function ws() { while (i < s.length && /[\s,]/.test(s[i])) i++; }
    function num() { ws(); var m = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(s.slice(i, i + 40)); if (!m) return null; i += m[0].length; return +m[0]; }
    function flag() { ws(); var c = s[i]; if (c === "0" || c === "1") { i++; return c === "1"; } return null; }
    function to(c1: Pair | null, c2: Pair | null, X: number, Y: number) {
      if (!cur) cur = { open: true, pts: [pt0(x, y)] };
      var L = cur.pts[cur.pts.length - 1]; if (c1) { L.ox = c1[0]; L.oy = c1[1]; }
      var Pn = pt0(X, Y); if (c2) { Pn.ix = c2[0]; Pn.iy = c2[1]; } cur.pts.push(Pn); x = X; y = Y;
    }
    function end(closed: boolean) {
      if (!cur) return; var Q = cur.pts;
      if (closed) { var f = Q[0], l = Q[Q.length - 1]; if (Q.length > 1 && Math.abs(f.x - l.x) < 1e-9 && Math.abs(f.y - l.y) < 1e-9) { f.ix = l.ix; f.iy = l.iy; Q.pop(); } cur.open = false; }
      if (Q.length >= 2) out.push(cur); cur = null;
    }
    while (i < s.length && guard++ < 200000) {
      ws(); if (i >= s.length) break;
      var c = s[i];
      if (/[a-zA-Z]/.test(c)) { cmd = c; i++; if (cmd === "z" || cmd === "Z") { end(true); x = sx; y = sy; pc = pq = null; cmd = ""; continue; } if (!/[MLHVCSQTA]/i.test(cmd)) break; }
      else if (!cmd) break;
      var rel = cmd === cmd.toLowerCase(), C0 = cmd.toUpperCase(), ox = rel ? x : 0, oy = rel ? y : 0, a, b, c1: Pair, c2: Pair, e: Pair;
      if (C0 === "M") { a = num(); b = num(); if (a == null || b == null) break; end(false); x = sx = ox + a; y = sy = oy + b; cur = { open: true, pts: [pt0(x, y)] }; cmd = rel ? "l" : "L"; pc = pq = null; continue; }
      if (C0 === "L") { a = num(); b = num(); if (a == null || b == null) break; to(null, null, ox + a, oy + b); pc = pq = null; continue; }
      if (C0 === "H") { a = num(); if (a == null) break; to(null, null, ox + a, y); pc = pq = null; continue; }
      if (C0 === "V") { a = num(); if (a == null) break; to(null, null, x, oy + a); pc = pq = null; continue; }
      if (C0 === "C" || C0 === "S") {
        var n: number[] | null = []; for (var k = 0; k < (C0 === "C" ? 6 : 4); k++) { var v = num(); if (v == null) { n = null; break; } n.push(v); } if (!n) break;
        if (C0 === "C") { c1 = [ox + n[0], oy + n[1]]; c2 = [ox + n[2], oy + n[3]]; e = [ox + n[4], oy + n[5]]; }
        else { c1 = pc ? [2 * x - pc[0], 2 * y - pc[1]] : [x, y]; c2 = [ox + n[0], oy + n[1]]; e = [ox + n[2], oy + n[3]]; }
        to(c1, c2, e[0], e[1]); pc = c2; pq = null; continue;
      }
      if (C0 === "Q" || C0 === "T") {
        var qn: number[] | null = []; for (var kq = 0; kq < (C0 === "Q" ? 4 : 2); kq++) { var vq = num(); if (vq == null) { qn = null; break; } qn.push(vq); } if (!qn) break;
        var q1: Pair = C0 === "Q" ? [ox + qn[0], oy + qn[1]] : pq ? [2 * x - pq[0], 2 * y - pq[1]] : [x, y], qe = C0 === "Q" ? [ox + qn[2], oy + qn[3]] : [ox + qn[0], oy + qn[1]];
        to([x + 2 / 3 * (q1[0] - x), y + 2 / 3 * (q1[1] - y)], [qe[0] + 2 / 3 * (q1[0] - qe[0]), qe[1] + 2 / 3 * (q1[1] - qe[1])], qe[0], qe[1]); pq = q1; pc = null; continue;
      }
      if (C0 === "A") {
        var rx = num(), ry = num(), ph = num(), big = flag(), sw = flag(), ax = num(), ay = num();
        if (rx == null || ry == null || ph == null || big == null || sw == null || ax == null || ay == null) break;
        arcs(x, y, Math.abs(rx), Math.abs(ry), ph * PI / 180, big, sw, ox + ax, oy + ay, to); pc = pq = null; continue;
      }
      break;
    }
    end(false);
    return out;
  }
  function svgShapeD(tag: string, a: Attrs): string {
    var n = function (k: string) { var v = parseFloat(a[k]); return isFinite(v) ? v : 0; };
    if (tag === "path") return a.d || "";
    if (tag === "line") return "M" + n("x1") + " " + n("y1") + "L" + n("x2") + " " + n("y2");
    if (tag === "polyline" || tag === "polygon") { var p = svgNums(a.points), d = ""; for (var i = 0; i + 1 < p.length; i += 2) d += (i ? "L" : "M") + p[i] + " " + p[i + 1]; return d && tag === "polygon" ? d + "Z" : d; }
    if (tag === "circle" || tag === "ellipse") {
      var cx = n("cx"), cy = n("cy"), rx = tag === "circle" ? n("r") : n("rx"), ry = tag === "circle" ? n("r") : n("ry");
      if (!(rx > 0 && ry > 0)) return "";
      return "M" + (cx - rx) + " " + cy + "A" + rx + " " + ry + " 0 1 0 " + (cx + rx) + " " + cy + "A" + rx + " " + ry + " 0 1 0 " + (cx - rx) + " " + cy + "Z";
    }
    if (tag === "rect") {
      var x = n("x"), y = n("y"), w = n("width"), h = n("height"); if (!(w > 0 && h > 0)) return "";
      var r1 = a.rx != null ? n("rx") : n("ry"), r2 = a.ry != null ? n("ry") : r1; r1 = Math.min(Math.max(0, r1), w / 2); r2 = Math.min(Math.max(0, r2), h / 2);
      if (!r1 || !r2) return "M" + x + " " + y + "H" + (x + w) + "V" + (y + h) + "H" + x + "Z";
      return "M" + (x + r1) + " " + y + "H" + (x + w - r1) + "A" + r1 + " " + r2 + " 0 0 1 " + (x + w) + " " + (y + r2) + "V" + (y + h - r2) + "A" + r1 + " " + r2 + " 0 0 1 " + (x + w - r1) + " " + (y + h) +
        "H" + (x + r1) + "A" + r1 + " " + r2 + " 0 0 1 " + x + " " + (y + h - r2) + "V" + (y + r2) + "A" + r1 + " " + r2 + " 0 0 1 " + (x + r1) + " " + y + "Z";
    }
    return "";
  }
  // the file's outlines, each with whether it is filled: [{ fill: bool, runs }], and the drawing's own frame (its viewBox) when it says one
  function svgRead(text: unknown): Outlines {
    var t = String(text || "");
    if (t.length > SVG_MAX) return { why: "This drawing is larger than 400 KB: choose a simpler file." };
    t = t.replace(/<!--[\s\S]*?-->/g, "").replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, "").replace(/<\?[\s\S]*?\?>/g, "").replace(/<!DOCTYPE(?:[^>[]|\[[^\]]*\])*>/gi, "");
    var TAG = /<(\/?)([A-Za-z][\w:.-]*)((?:[^<>"']|"[^"<]*"|'[^'<]*')*?)(\/?)>/g, AT = /([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, m: RegExpExecArray | null, stack: Inside[] = [], els: Element[] = [], view: number[] | null = null, root = false, skip = 0, seen = 0;
    function attrs(s: string): Attrs {
      var a: Attrs = {}, x: RegExpExecArray | null; AT.lastIndex = 0;
      while ((x = AT.exec(s))) a[x[1].toLowerCase().replace(/^.*:/, "")] = x[2] != null ? x[2] : x[3];
      if (a.style) a.style.split(";").forEach(function (d) { var kv = d.split(":"); if (kv.length === 2) a[kv[0].trim().toLowerCase()] = kv[1].trim(); });
      return a;
    }
    function paintOf(v: string | undefined): boolean | null { v = String(v == null ? "" : v).trim().toLowerCase(); return v === "none" || v === "transparent" ? false : v ? true : null; }
    while ((m = TAG.exec(t))) {
      if (++seen > 20000) return { why: "This drawing is too detailed: choose a simpler file." };
      var close = !!m[1], name = m[2].toLowerCase().replace(/^.*:/, ""), self = !!m[4];
      if (close) { if (stack.length) { var top = stack.pop()!; if (top.skip) skip--; } continue; }
      if (skip || SVG_SKIP[name]) { if (!self) { stack.push({ skip: 1 }); skip++; } continue; }
      var a = attrs(m[3]), up = stack.length ? stack[stack.length - 1] : { m: [1, 0, 0, 1, 0, 0], fill: true, stroke: false, off: false };
      var me = { m: svgMul(up.m, svgTf(a.transform)), fill: up.fill, stroke: up.stroke, off: up.off };
      if (name === "svg" && !root) { root = true; var vb = svgNums(a.viewbox); if (vb.length === 4 && vb.every(isFinite) && vb[2] > 0 && vb[3] > 0) view = vb; else { var vw = parseFloat(a.width), vh = parseFloat(a.height); if (isFinite(vw) && isFinite(vh) && vw > 0 && vh > 0) view = [0, 0, vw, vh]; } }
      else if (name === "svg") me.m = svgMul(me.m, [1, 0, 0, 1, parseFloat(a.x) || 0, parseFloat(a.y) || 0]);
      var pf = paintOf(a.fill), ps = paintOf(a.stroke); if (pf != null) me.fill = pf; if (ps != null) me.stroke = ps;
      if (a["fill-opacity"] != null && +a["fill-opacity"] === 0) me.fill = false;
      if (a["stroke-opacity"] != null && +a["stroke-opacity"] === 0) me.stroke = false;
      if (a.display === "none" || a.visibility === "hidden" || (a.opacity != null && +a.opacity === 0)) me.off = true;
      var d = svgShapeD(name, a);
      if (d && !me.off && (me.fill || me.stroke) && els.length < 400) {
        var runs = svgPath(d), M = me.m, fill = me.fill && name !== "line" && name !== "polyline";
        runs.forEach(function (r) { r.pts.forEach(function (p) { ([["x", "y"], ["ix", "iy"], ["ox", "oy"]] as Axes[]).forEach(function (k) { var X = p[k[0]], Y = p[k[1]]; p[k[0]] = M[0] * X + M[2] * Y + M[4]; p[k[1]] = M[1] * X + M[3] * Y + M[5]; }); p.k = kindOf(p); }); });
        runs = runs.filter(function (r) { return r.pts.every(function (p) { return isFinite(p.x) && isFinite(p.y) && isFinite(p.ix) && isFinite(p.iy) && isFinite(p.ox) && isFinite(p.oy); }); });
        if (!fill) runs.forEach(function (r) { r.line = 1; });
        if (runs.length) els.push({ fill: fill, runs: runs });
      }
      if (!self) stack.push(me);
    }
    if (!root) return { why: "This file is not an SVG drawing." };
    if (!els.length) return { why: "No outline was found in this drawing: a drawing of lines or filled shapes is needed." };
    return { els: els, view: view };
  }
  function svgBox(els: Element[]) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, g = function (x: number, y: number) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
    els.forEach(function (e) { e.runs.forEach(function (r) { r.pts.forEach(function (p) { g(p.x, p.y); }); for (var i = 0; i < segs(r); i++) { var s = segOf(r, i); for (var k = 1; k < 16; k++) g(bez(s[0], s[2], s[4], s[6], k / 16), bez(s[1], s[3], s[5], s[7], k / 16)); } }); });
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  function svgOf(d: any): Refused | Form | Icon {
    d = isObj(d) ? d : {};
    var R = svgRead(d.text); if (R.why) return R as Refused;
    var B = svgBox(R.els); if (!isFinite(B.w) || !isFinite(B.h) || !(B.w > 0 || B.h > 0)) return { why: "No outline was found in this drawing: a drawing of lines or filled shapes is needed." };
    var all: Run[] = []; R.els.forEach(function (e: Element) { all = all.concat(e.runs); });
    var npts = 0; all.forEach(function (r) { npts += Math.max(3, r.pts.length); });
    if (d.as === "shape") {
      if (all.length > 256 || npts > 4000) return { why: "This drawing is too detailed for a shape: up to 4000 points." };
      var sc = 1 / Math.max(B.w, B.h); all.forEach(function (r) { r.pts.forEach(function (p) { (["x", "ix", "ox"] as const).forEach(function (k) { p[k] = (p[k] - B.x) * sc; }); (["y", "iy", "oy"] as const).forEach(function (k) { p[k] = (p[k] - B.y) * sc; }); }); });
      var res = points({ op: "write", runs: all, box: { x: 0, y: 0, w: 0, h: 0 }, least: 0.01 });
      if (!res) return { why: "No outline was found in this drawing: a drawing of lines or filled shapes is needed." };
      var out: Form = { fp: res.fp, r: Math.round(Math.max(0.05, Math.min(20, res.w / res.h)) * 1000) / 1000 }; if (res.fq) out.fq = res.fq;
      return out;
    }
    // an icon: on its own frame where the file says one that holds what it draws, else round what it draws; 24 across, centred
    var F = R.view && B.x >= R.view[0] - R.view[2] * 0.05 && B.y >= R.view[1] - R.view[3] * 0.05 && B.x + B.w <= R.view[0] + R.view[2] * 1.05 && B.y + B.h <= R.view[1] + R.view[3] * 1.05 ? { x: R.view[0], y: R.view[1], w: R.view[2], h: R.view[3], pad: 0 } : { x: B.x, y: B.y, w: B.w, h: B.h, pad: 1 };
    var k = (24 - 2 * F.pad) / Math.max(F.w, F.h, 1e-9), offx = (24 - F.w * k) / 2 - F.x * k, offy = (24 - F.h * k) / 2 - F.y * k;
    var N = function (v: number, o: number) { return Math.round((v * k + o) * 100); }, X = function (v: number) { return N(v, offx); }, Y = function (v: number) { return N(v, offy); }, s: Icon["s"] = [], len = 0;
    R.els.forEach(function (e: Element) {
      var ds = e.runs.map(function (r) {
        var P = r.pts, t = "M" + X(P[0].x) + " " + Y(P[0].y);
        for (var i = 0; i < segs(r); i++) {
          var a = P[i], b = P[(i + 1) % P.length], straight = Math.abs(a.ox - a.x) < 1e-9 && Math.abs(a.oy - a.y) < 1e-9 && Math.abs(b.ix - b.x) < 1e-9 && Math.abs(b.iy - b.y) < 1e-9;
          t += straight ? "L" + X(b.x) + " " + Y(b.y) : "C" + X(a.ox) + " " + Y(a.oy) + " " + X(b.ix) + " " + Y(b.iy) + " " + X(b.x) + " " + Y(b.y);
        }
        return r.open ? t : t + "Z";
      }).join("");
      if (ds) { len += ds.length; s.push([e.fill ? 1 : 0, ds]); }
    });
    if (s.length > 200 || len > 120000) return { why: "This drawing is too detailed for an icon: choose a simpler file." };
    return { s: s };
  }
  return svgOf;
}
