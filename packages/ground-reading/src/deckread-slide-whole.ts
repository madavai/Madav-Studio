// The reader of a slide of a whole presentation, with all a slide of one's own can hold. It stands on the reader of a theme's cover and closing (`brand-slide-drawn.ts`), which is handed in
// as the page made it, once (`Core`): a slide is read by that one, and where it has no twin for a thing it asks this one (`formMore`, `fillMore`, ...). What does not come along is counted
// by what it is (`lose`). Values only: nothing of a file is ever run, and nothing is fetched. No rule names a file, a slide, a shape or a program.
import type { Loose, Mark, Opened, Raw } from './brand-file-opened.ts';
import type { slideReader } from './brand-slide-read.ts';
import { damagedPart } from './deckread-damaged-part.ts';
import { tableStyles } from './deckread-table-styles.ts';

// What the reader of a theme's slide gives the reader of a whole presentation to stand on.
export type Core = ReturnType<typeof slideReader>['core'];
export interface WholeAsk {
  core: Core;
  web(): ((address: string) => string) | undefined;      // a web address or a mail as the app keeps one; nothing where it is none
  wordsBox(shape: Loose): number[] | null;           // where a form of the canvas has its words
  patterns(): Loose | undefined;                     // the canvas's patterns by their published names
  // which chart of the app a file's chart is
  plan(chart: Loose): { near: string[] } | null;
  why(chart: Loose): string;                         // why a chart's figures are not kept: "long", or that there are none
  BLACK: string; WHITE: string; PLAIN: string; ACCENT: string;      // what a file means where it says no colour; white, and a chart's colour where a theme has none, as the format writes them
}

export function slideWhole(ask: WholeAsk) {
  var K = ask.core, A = K.A, P = K.P, R = K.R, EMU = K.EMU, PT = K.PT, RP: Raw = K.Reader.prototype, int = K.int, round = K.round, firstColour = K.firstColour, BLACK = ask.BLACK, WHITE = ask.WHITE;
  var torn = damagedPart(), rest = torn.rest, damaged = torn.damaged, looks = tableStyles(K.parse), TS_ID = looks.TS_ID, styleOf = looks.styleOf;
  var MC = "{http://schemas.openxmlformats.org/markup-compatibility/2006}", M = "{http://schemas.openxmlformats.org/officeDocument/2006/math}", S14 = "{http://schemas.microsoft.com/office/powerpoint/2010/main}", CH = "{http://schemas.openxmlformats.org/drawingml/2006/chart}";
  function has(o: Raw, k: string): boolean { return Object.prototype.hasOwnProperty.call(o, k); }
  function local(t: Raw): string { return String(t || "").replace(/^\{[^}]*\}/, ""); }
  function part(v: Raw, d: Raw): Raw { v = String(v == null ? "" : v).trim(); if (!v) return d; return /%$/.test(v) ? parseFloat(v) / 100 : (parseFloat(v) || 0) / 100000; }      // a share: thousandths of a per cent, or a per cent
  function whole(v: Raw, d?: Raw): Raw { v = parseInt(v, 10); return isFinite(v) ? v : d; }
  function on(v: Raw): boolean { return v === "1" || v === "true" || v === "on"; }
  function unesc(t: Raw): string { return String(t || "").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, function (m, d) { return String.fromCharCode(+d); }).replace(/&amp;/g, "&"); }
  function clip(t: Raw, n: number): string { t = String(t || "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/[ \t\u00a0]+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1).trim() + "…" : t; }

  // ---- a file's marks written in a symbol font, as the signs every font has -----------------------------------------------------------------
  var WING: Raw = { "\u00a7": "▪", "\u00d8": "➢", "\u00fc": "✓", "\u00fb": "✗", q: "❑", v: "❖", l: "●", n: "■", m: "❍", o: "□", u: "◆", "\u00e0": "→", "\u00e8": "➔", "\u00f0": "⇨", F: "☞", J: "☺", "\u00a8": "◻", "\u00fe": "☑", "\u00a1": "○", "\u009f": "•", "\u009e": "·", "\u00b7": "•", "\u00ab": "★", "\u00d6": "✦" };
  function sign(ch: Raw, face: Raw): string {                                          // a mark's sign -> one every font has
    var c = String(ch || "").charAt(0), k = c.charCodeAt(0); if (k >= 0xf000 && k <= 0xf0ff) c = String.fromCharCode(k - 0xf000);
    if (/wingdings|webdings|symbol|marlett|monotype sorts/i.test(face || "")) return WING[c] || "•";
    if (k >= 0xe000 && k <= 0xf8ff) return WING[c] || "•";
    return c === "o" && /courier/i.test(face || "") ? "○" : c || "•";
  }
  function symbols(t: string, face: Raw): string { return /^(wingdings( [23])?|webdings|symbol)$/i.test(face || "") ? t.replace(/[^\s]/g, function (c) { return sign(c, face); }) : t; }

  var MAP = { attrib: { bg1: "lt1", tx1: "dk1", bg2: "lt2", tx2: "dk2" } };      // which of the theme's colours stand for what, where a damaged master no longer says it

  // ---- the reader of a slide, with all a slide of one's own can hold ------------------------------------------------------------------------
  function Whole(this: Raw, z: Opened, slide: string, key: string) {
    (K.Reader as Raw).call(this, z, slide, key); this.ids = true; this.miss = {}; var self = this, over: Raw = null;
    // the theme's colours and fonts, read from what it holds however its text is laid out
    var th = K.rels(z.read(K.relsOf(this.master))).filter(function (r) { return /\/theme$/.test(K.attr(r, "Type")); })[0], tt = th && z.has(K.target(this.master, th)) ? z.tree(K.target(this.master, th)).find(A + "themeElements") : null, map = this.roots[this.master].find(P + "clrMap") || (z.torn[this.master] ? MAP : null), cs = tt && tt.find(A + "clrScheme"), fs = tt && tt.find(A + "fontScheme");
    if (cs) { var col: Raw = {}; cs.kids.forEach(function (k: Raw) { var c = k.kids[0], v = c && (c.get("lastClr") || c.get("val")); if (v && /^[0-9A-Fa-f]{6}$/.test(v)) col[local(k.tag)] = v.toUpperCase(); }); if (map) Object.keys(map.attrib).forEach(function (n) { if (col[map.attrib[n]]) col[n] = col[map.attrib[n]]; }); this.colour = col; }
    if (fs) [["major", "+mj-lt"], ["minor", "+mn-lt"]].forEach(function (f) { var l = fs.find(A + f[0] + "Font/" + A + "latin"); self.fonts[f[1]] = l ? l.get("typeface") || "" : self.fonts[f[1]]; });
    [slide, this.lay].forEach(function (p) { if (!over) over = self.roots[p].find(P + "clrMapOvr/" + A + "overrideClrMapping"); });      // a slide, or its layout, that turns the colours round
    if (over) { var c = Object.assign({}, this.colour); Object.keys(over.attrib).forEach(function (n) { if (self.colour[over.attrib[n]]) c[n] = self.colour[over.attrib[n]]; }); this.colour = c; this.over = JSON.stringify(over.attrib); }
    this.links = {}; var rn = K.relsOf(slide);
    if (z.has(rn)) K.rels(z.read(rn)).forEach(function (r) { var ext = K.attr(r, "TargetMode") === "External", kind = K.attr(r, "Type").split("/").pop(); self.links[K.attr(r, "Id")] = { ext: ext, kind: kind, to: ext ? unesc(K.attr(r, "Target")) : K.target(slide, r) }; });
  }
  var WP: Raw = Whole.prototype = Object.create(RP);
  WP.lose = function (this: Raw, k: Raw, n: Raw) { this.miss[k] = (this.miss[k] || 0) + (n || 1); };
  // a colour, with the changes the format's own list has beyond the ones a cover needed
  WP.tone = function (this: Raw, node: Raw) {
    if (!node) return null; var tag = local(node.tag), hex: Raw = null, c: Raw;
    if (tag === "scrgbClr") c = ["r", "g", "b"].map(function (k) { var v = part(node.get(k), 0); return v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; });
    else if (tag === "hslClr") c = K.fromHls((whole(node.get("hue"), 0) / 21600000) % 1, part(node.get("lum"), 0), part(node.get("sat"), 0));
    else { hex = tag === "srgbClr" ? node.get("val") : tag === "schemeClr" ? this.colour[node.get("val")] : tag === "prstClr" ? K.PRESET[node.get("val")] : tag === "sysClr" ? node.get("lastClr") : null; if (!hex || !/^[0-9A-Fa-f]{6}$/.test(hex)) return null; c = [0, 2, 4].map(function (i) { return parseInt(hex.slice(i, i + 2), 16) / 255; }); }
    var a = 1;
    node.kids.forEach(function (k: Raw) {
      var n = local(k.tag), v = part(k.get("val"), 0), h;
      if (n === "alpha") a = v; else if (n === "alphaMod") a *= v; else if (n === "alphaOff") a += v;
      else if (n === "shade" || n === "tint") c = K.mixed(c, v, n === "tint");
      else if (n === "inv") c = c.map(function (x: Raw) { return 1 - x; }); else if (n === "gray") { h = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; c = [h, h, h]; }
      else if (/^(lum|sat|hue)(Mod|Off)?$/.test(n)) {
        h = K.toHls(c[0], c[1], c[2]); var i = ({ h: 0, l: 1, s: 2 } as Loose)[n.charAt(0)], x = n.charAt(0) === "h" && /Off$/.test(n) ? whole(k.get("val"), 0) / 21600000 : v;
        h[i] = /Mod$/.test(n) ? h[i] * v : /Off$/.test(n) ? h[i] + x : v; if (i) h[i] = Math.max(0, Math.min(1, h[i])); c = K.fromHls(h[0], h[1], h[2]);
      }
    });
    return ["#" + c.map(function (x: Raw) { var k = Math.round(Math.min(1, Math.max(0, x)) * 255); return (k < 16 ? "0" : "") + k.toString(16).toUpperCase(); }).join(""), Math.max(0, Math.min(1, a))];
  };
  function copyEl(e: Mark): Mark { var o = Object.assign(Object.create(Object.getPrototypeOf(e)), e); o.kids = e.kids.slice(); return o; }
  // a picture in a form that is laid beyond the form's box, or short of it: as a cut (below nothing: room round it)
  WP.blip = function (this: Raw, node: Raw, from: Raw) {
    var b = RP.blip.call(this, node, from), f = b && node.find(A + "stretch/" + A + "fillRect"); if (!b || !f) return b; var c = b[1], v = ["l", "t", "r", "b"].map(function (k) { return part(f.get(k), 0); }); if (!v.some(Boolean)) return b;
    var W = 1 - v[0] - v[2], H = 1 - v[1] - v[3]; if (!(W > 0.01 && H > 0.01)) return b; var w0 = 1 - c[0] - c[2], h0 = 1 - c[1] - c[3];
    return [b[0], [c[0] - v[0] / W * w0, c[1] - v[1] / H * h0, c[2] - v[2] / W * w0, c[3] - v[3] / H * h0]];
  };
  WP.fillOf = function (this: Raw, node: Raw, flip: Raw) {
    if (node && node.tag === A + "gradFill") { var l = node.find(A + "gsLst"); if (l && l.kids.length > 8) { var ks = l.kids.slice().sort(function (a: Raw, b: Raw) { return whole(a.get("pos"), 0) - whole(b.get("pos"), 0); }), n2 = copyEl(node), l2 = copyEl(l); l2.kids = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return ks[Math.round(i * (ks.length - 1) / 7)]; }); n2.kids = node.kids.map(function (k: Raw) { return k === l ? l2 : k; }); node = n2; } }      // more colours than a gradient here holds: eight of them, evenly
    return RP.fillOf.call(this, node, flip);
  };

  // ---- a form of the file's own: its points and curves in the canvas's free form ------------------------------------------------------------
  function freeOf(cust: Mark, w: number, h: number): Loose | null {
    var runs: Raw = [], tags: Raw = [], filled: Raw = [], bad = false, box = [];
    cust.findall(A + "pathLst/" + A + "path").forEach(function (path) {
      var pw = parseFloat(path.get("w") || 0), ph = parseFloat(path.get("h") || 0), kx = 100000 / (pw || w * PT || 1), ky = 100000 / (ph || h * PT || 1), cur: Raw = null, run: Raw = null, fill = path.get("fill") !== "none", bb = [1e9, 1e9, -1e9, -1e9];
      function at(p: Raw) { var x = parseFloat(p.get("x")) * kx, y = parseFloat(p.get("y")) * ky; if (!isFinite(x) || !isFinite(y)) bad = true; return [x, y]; }
      function put(p: Raw) { bb = [Math.min(bb[0], p[0]), Math.min(bb[1], p[1]), Math.max(bb[2], p[0]), Math.max(bb[3], p[1])]; }
      function curve(a: Raw, b: Raw, c: Raw) { run.pts[run.pts.length - 1].o = a; run.pts.push({ p: c, i: b, o: c }); put(c); cur = c; run.bent = true; }
      function line(p: Raw) { run.pts.push({ p: p, i: p, o: p }); put(p); cur = p; }
      path.kids.forEach(function (cmd) {
        var n = local(cmd.tag), pts = n === "arcTo" || n === "close" ? [] : cmd.findall(A + "pt").map(at); if (bad) return;
        if (n === "moveTo") { run = { pts: [], open: true, fill: fill }; runs.push(run); tags.push(({ lighten: "lt", lightenLess: "ltl", darken: "dk", darkenLess: "dkl" } as Loose)[path.get("fill")] || ""); line(pts[0]); return; }
        if (!run) { bad = true; return; }
        if (n === "lnTo") line(pts[0]);
        else if (n === "cubicBezTo" && pts.length === 3) curve(pts[0], pts[1], pts[2]);
        else if (n === "quadBezTo" && pts.length === 2) { var q = pts[0], s = cur, e = pts[1]; curve([s[0] + (q[0] - s[0]) * 2 / 3, s[1] + (q[1] - s[1]) * 2 / 3], [e[0] + (q[0] - e[0]) * 2 / 3, e[1] + (q[1] - e[1]) * 2 / 3], e); }
        else if (n === "arcTo") {
          var rx = parseFloat(cmd.get("wR")) * kx, ry = parseFloat(cmd.get("hR")) * ky, st = whole(cmd.get("stAng"), NaN) / 60000 * Math.PI / 180, sw = whole(cmd.get("swAng"), NaN) / 60000 * Math.PI / 180;
          if (![rx, ry, st, sw].every(isFinite)) { bad = true; return; }
          // the format's angle is the angle seen from the middle: on an oval that is no circle, the place on its curve
          var th = function (a: Raw) { return rx === ry ? a : Math.atan2(Math.sin(a) * rx, Math.cos(a) * ry) + 2 * Math.PI * Math.round((a - Math.atan2(Math.sin(a), Math.cos(a))) / (2 * Math.PI)); }, t0 = th(st), t1 = th(st + sw), m = Math.max(1, Math.ceil(Math.abs(t1 - t0) / (Math.PI / 2) - 1e-9)), dt = (t1 - t0) / m, kk = 4 / 3 * Math.tan(dt / 4), ox = cur[0] - rx * Math.cos(t0), oy = cur[1] - ry * Math.sin(t0);
          for (var j = 0; j < m; j++) { var a0 = t0 + j * dt, a1 = a0 + dt, p0 = [ox + rx * Math.cos(a0), oy + ry * Math.sin(a0)], p1 = [ox + rx * Math.cos(a1), oy + ry * Math.sin(a1)]; curve([p0[0] - kk * rx * Math.sin(a0), p0[1] + kk * ry * Math.cos(a0)], [p1[0] + kk * rx * Math.sin(a1), p1[1] - kk * ry * Math.cos(a1)], p1); }
        }
        else if (n === "close") { run.open = false; var f = run.pts[0], z = run.pts[run.pts.length - 1]; if (run.pts.length > 2 && Math.abs(f.p[0] - z.p[0]) < 1 && Math.abs(f.p[1] - z.p[1]) < 1) { f.i = z.i; run.pts.pop(); } cur = f.p; }
      });
      if (fill) { if (filled.some(function (b: Raw) { return b[0] < bb[2] && bb[0] < b[2] && b[1] < bb[3] && bb[1] < b[3]; }) && !tags[tags.length - 1]) bad = true; filled.push(bb); }      // two painted faces one over the other are no one outline
    });
    if (bad || !runs.length) return null;
    var fp: Raw = [], fq: Raw = [], fs: Raw = [], count = 0, any = false, r0 = Math.round, far = false;
    runs.forEach(function (run: Raw, i: Raw) {
      var ps = run.pts; if (ps.length < 2) return;
      if (ps.length === 2) { var m = [(ps[0].p[0] + ps[1].p[0]) / 2, (ps[0].p[1] + ps[1].p[1]) / 2]; if (run.bent) { var a = ps[0], z = ps[1], h1 = [(a.p[0] + a.o[0]) / 2, (a.p[1] + a.o[1]) / 2], h2 = [(a.o[0] + z.i[0]) / 2, (a.o[1] + z.i[1]) / 2], h3 = [(z.i[0] + z.p[0]) / 2, (z.i[1] + z.p[1]) / 2], g1 = [(h1[0] + h2[0]) / 2, (h1[1] + h2[1]) / 2], g2 = [(h2[0] + h3[0]) / 2, (h2[1] + h3[1]) / 2]; m = [(g1[0] + g2[0]) / 2, (g1[1] + g2[1]) / 2]; ps = [{ p: a.p, i: a.i, o: h1 }, { p: m, i: g1, o: g2 }, { p: z.p, i: h3, o: z.o }]; } else ps = [ps[0], { p: m, i: m, o: m }, ps[1]]; }      // a run of the canvas has three points at least
      count += ps.length; var c: Raw = [], q = [run.open ? 1 : 0];
      ps.forEach(function (x: Raw) { if (x.p[0] < -500 || x.p[1] < -500 || x.p[0] > 100500 || x.p[1] > 100500) far = true; var X = r0(Math.max(0, Math.min(100000, x.p[0]))), Y = r0(Math.max(0, Math.min(100000, x.p[1]))), hd = function (h: Raw) { return Math.abs(h[0] - x.p[0]) < 0.5 && Math.abs(h[1] - x.p[1]) < 0.5 ? [X, Y] : [r0(h[0]), r0(h[1])]; }, i1 = hd(x.i), o1 = hd(x.o); c.push(X, Y); q.push(0, i1[0], i1[1], o1[0], o1[1]); });
      fp.push(c); fs.push(tags[i]); if (run.bent) { fq.push(q); any = true; } else { fq.push(run.open ? [1] : 0); if (run.open) any = true; }
    });
    if (!fp.length || fp.length > 256 || count > 4000 || far) return null;
    return { fp: fp, fq: any ? fq : null, fs: fs.some(Boolean) ? fs : null };
  }
  WP.formMore = function (this: Raw, cg: Raw, pg: Raw, w: Raw, h: Raw, as: Raw) {
    if (cg) { var f = freeOf(cg, w, h); if (!f) return null; as.fp = f.fp; if (f.fq) as.fq = f.fq; if (f.fs) as.fs = f.fs; return ["free", {}, ""]; }
    var m = /^(bent|curved)Connector([345])$/.exec(pg ? pg.get("prst") || "" : ""); if (!m) return null;      // a connector whose bends were moved: where each stands
    var av = K.adjusts(pg), n = +m[2]; as.bend = [["adj1", w], ["adj2", h], ["adj3", w]].slice(0, n - 2).map(function (a) { return round((av[a[0]] == null ? 50000 : av[a[0]]) / 100000 * a[1] / 72, 3); });
    return [m[1] === "bent" ? "elbow" : "curve", {}, n === 3 ? "" : "h" + n];
  };
  var PAT: [RegExp, string][] = [[/^pct(5|10)$/, "pct10"], [/^pct(20|25|30)$/, "pct25"], [/^pct(40|50|60)$/, "pct50"], [/^pct/, "pct75"], [/^(nar|lt)?Horz$|^dashHorz$|^horz$/, "ltHorz"], [/^(dk|wd)Horz$/, "dkHorz"], [/^(nar|lt)?Vert$|^dashVert$|^vert$/, "ltVert"], [/^(dk|wd)Vert$/, "dkVert"],
    [/^(dk|wd)DnDiag$/, "dkDnDiag"], [/DnDiag$|^dnDiag$/, "ltDnDiag"], [/^(dk|wd)UpDiag$/, "dkUpDiag"], [/UpDiag$|^upDiag$/, "ltUpDiag"], [/^cross$|Grid$/, "smGrid"], [/Confetti$/, "pct25"], [/Dmnd$/, "trellis"]];
  WP.fillMore = function (this: Raw, node: Raw, as: Raw) {
    if (!node || node.tag !== A + "pattFill") return null; var fg = this.tone(firstColour(node.find(A + "fgClr"))) || [BLACK, 1], bg = this.tone(firstColour(node.find(A + "bgClr"))) || [WHITE, 1], k = node.get("prst") || "pct25";
    if (!has(ask.patterns() || {}, k)) k = (PAT.filter(function (p) { return p[0].test(k); })[0] || [0, "pct25"])[1];
    delete as.grad; as.fk = "pat"; as.pat = k; as.fill = fg[0]; as.fill2 = bg[0]; return 1;
  };
  WP.photoMore = function (this: Raw, photo: Raw, of: Raw, as: Raw, o: Raw) {
    if (!of || o.up || /^(line|elbow|curve)$/.test(of[0]) || (of[0] === "rect" && !o.words && !o.line)) return null;
    as.k = "shape"; as.fk = "pic"; as.part = photo[0]; as.crop = photo[1].map(function (v: Raw) { return round(Math.max(-4, Math.min(0.95, v)), 4); }); if (o.node && o.node.find(A + "tile")) as.tile = 1; return 1;
  };
  WP.lineMore = function (this: Raw, node: Raw, as: Raw, width: Raw) { var g = this.fillOf(node); if (!g || !g.gs) return null; as.ln = g.gs[0].c; as.lw = round(width, 2); as.lgs = g.gs; as.lga = g.ang; return 1; };
  WP.seeMore = function (this: Raw, as: Raw, a: Raw) { if (as.k === "line") return null; as.lt = Math.round((1 - a) * 100); return 1; };
  // the effects beside a cover's: a shadow of its own size or slant, a reflection, a bevel, a depth and a turn in space
  WP.fxOf = function (this: Raw, pr: Raw, as: Raw) {
    RP.fxOf.call(this, pr, as); if (!pr) return; var L = pr.find(A + "effectLst"), sh = L && L.find(A + "outerShdw"), rf = L && L.find(A + "reflection"), more = [];
    if (sh && as.fx) { var s: Raw = {}; if (sh.get("sx") && whole(sh.get("sx"), 1e5) !== 100000) s.s = Math.round(whole(sh.get("sx"), 1e5) / 1000); if (sh.get("sy") && sh.get("sy") !== sh.get("sx")) s.sy = Math.round(whole(sh.get("sy"), 1e5) / 1000); if (whole(sh.get("kx"), 0)) s.kx = round(whole(sh.get("kx"), 0) / 60000, 1); if (Object.keys(s).length) as.fxs = s; }
    if (rf) more.push({ t: "refl", a: Math.round(part(rf.get("stA"), 1) * 100), s: Math.round(part(rf.get("endPos"), 1) * 100), d: round(whole(rf.get("dist"), 0) / PT, 2), b: round(whole(rf.get("blurRad"), 0) / PT, 2) });
    var sp = pr.find(A + "sp3d"), sc = pr.find(A + "scene3d"), e: Raw = { t: "3d" }, self = this, d2 = function (v: Raw) { return round(v / PT, 2); };
    if (sp) {
      var bv = sp.find(A + "bevelT"); if (bv) { e.bv = bv.get("prst") || "circle"; e.bw = d2(whole(bv.get("w"), 76200)); e.bh = d2(whole(bv.get("h"), 76200)); }
      if (whole(sp.get("extrusionH"), 0)) e.dz = d2(whole(sp.get("extrusionH"), 0)); if (whole(sp.get("contourW"), 0)) e.cw = d2(whole(sp.get("contourW"), 0)); if (sp.get("prstMaterial")) e.mat = sp.get("prstMaterial");
      [["extrusionClr", "dc"], ["contourClr", "cc"]].forEach(function (c) { var t = self.tone(firstColour(sp.find(A + c[0]))); if (t) e[c[1]] = t[0]; });
    }
    if (sc) { var cm = sc.find(A + "camera"), rt = cm && cm.find(A + "rot"), lr = sc.find(A + "lightRig"); if (rt) { [["lon", "rx"], ["lat", "ry"], ["rev", "rz"]].forEach(function (x) { var v = round(whole(rt.get(x[0]), 0) / 60000, 1); if (v) e[x[1]] = v; }); } if (cm && whole(cm.get("fov"), 0)) e.pv = Math.round(whole(cm.get("fov"), 0) / 60000); if (lr && lr.get("rig")) e.lit = lr.get("rig"); }
    if (e.bv || e.dz || e.cw || e.rx || e.ry || e.rz) more.push(e); if (more.length) as.more = more;
  };

  // ---- a link: a web address or a mail, a slide of the file, or along the presentation -------------------------------------------------------
  WP.link = function (this: Raw, n: Raw, words: Raw) {
    if (!n) return null; var act = n.get("action") || "", r = this.links[n.get(R + "id") || ""], m = /hlinkshowjump\?jump=(\w+)/.exec(act);
    if (m) { var go = { nextslide: "next", previousslide: "prev", firstslide: "first", lastslide: "last", lastslideviewed: "back" }[m[1]]; if (!go) return null; if (words) { this.lose("inside"); return null; } return { rel: go }; }
    if (/hlinksldjump/.test(act) || (r && r.kind === "slide")) { if (words) { this.lose("inside"); return null; } return r ? { slide: r.to } : null; }
    if (/^ppaction:/.test(act) && !/noaction/.test(act)) { if (/media/.test(act)) return null; this.lose(/macro|program|ole/.test(act) ? "control" : "file"); return null; }
    if (!r || !r.ext) return null; var u = ask.web() ? ask.web()!(r.to) : ""; if (!u) { this.lose("file"); return null; } return { web: u };
  };

  // ---- words: runs with all a run can wear, paragraphs with their level, mark, indents and room ---------------------------------------------
  WP.run = function (this: Raw, rpr: Raw, levels: Raw, style: Raw, title: Raw) {
    var o = RP.run.call(this, rpr, levels, style, title), ch = (rpr ? [rpr] : []).concat(levels.map(function (lv: Raw) { return lv.find(A + "defRPr"); }).filter(Boolean));
    function at(n: Raw) { for (var i = 0; i < ch.length; i++) if (ch[i].get(n) !== null) return ch[i].get(n); return null; }
    function node(n: Raw) { for (var i = 0; i < ch.length; i++) { var x = ch[i].find(A + n); if (x) return x; } return null; }
    if (o.c === BLACK && !(style && style.find(A + "fontRef")) && !ch.some(function (x) { return x.find(A + "solidFill") || x.find(A + "gradFill"); }) && this.colour.tx1) o.c = "#" + this.colour.tx1;      // no colour said anywhere: the theme's first for words
    if (o.pt > 400) o.pt = 400; if (!o.b && on(at("b"))) o.b = 1; if (!o.i && on(at("i"))) o.i = 1;
    if ((at("u") || "none") !== "none") o.u = 1; if (/^(sng|dbl)Strike$/.test(at("strike") || "")) o.s = 1;
    var bl = part(at("baseline"), 0); if (bl > 0) o.sup = 1; else if (bl < 0) o.sub = 1;
    var hl = rpr ? this.tone(firstColour(rpr.find(A + "highlight"))) : null; if (hl) o.hl = hl[0];
    var g = rpr && rpr.find(A + "gradFill") ? this.fillOf(rpr.find(A + "gradFill")) : null; if (g && g.gs) { o.c = g.gs[0].c; o.tg = [g.gs[g.gs.length - 1].c, Math.round(g.ang || 0)]; } else if (rpr && rpr.find(A + "noFill")) o.tn = 1;
    var ln = node("ln"), lc = ln ? this.tone(firstColour(ln.find(A + "solidFill"))) : null; if (lc) o.tl = [lc[0], round(whole(ln.get("w"), 9525) / PT, 2)];
    var gl = rpr ? rpr.find(A + "effectLst/" + A + "glow") : null, gc = gl ? this.tone(firstColour(gl)) : null; if (gc) o.tw = [round(whole(gl.get("rad"), 0) / PT, 2), gc[0], Math.round(gc[1] * 100)];
    var lk = rpr ? this.link(rpr.find(A + "hlinkClick"), true) : null;
    if (lk && lk.web) { o.web = lk.web; if (!rpr.find(A + "solidFill") || !/hlinkClr/.test(JSON.stringify(rpr.find(A + "hlinkClick")))) { if (this.colour.hlink) o.c = "#" + this.colour.hlink; delete o.o; } o.u = 1; }
    return o;
  };
  WP.text = function (this: Raw, sp: Raw, twins: Raw, kind: Raw) {
    var body = sp.find(P + "txBody"), self = this; this.wd = null; if (!body) return null;
    if (kind === "dt" || kind === "ftr" || kind === "sldNum") kind = null;
    var bodies = [body.find(A + "bodyPr")].concat((twins || []).map(function (t: Raw) { return t ? t.find(P + "txBody/" + A + "bodyPr") : null; })).filter(Boolean), style = sp.find(P + "style"), title = K.isTitle(kind);
    function of(n: string, d?: Raw) { for (var i = 0; i < bodies.length; i++) if (bodies[i].get(n) !== null) return bodies[i].get(n); return d; }
    var fit = bodies.length ? bodies[0].find(A + "normAutofit") : null, scale = fit ? part(fit.get("fontScale"), 1) : 1, less = fit ? part(fit.get("lnSpcReduction"), 0) : 0, paras: Raw = [], math = 0;
    body.findall(A + "p").forEach(function (p: Raw) {
      var ppr = p.find(A + "pPr"), lvl = ppr ? whole(ppr.get("lvl"), 0) : 0, levels = self.levels(sp, twins || [], kind, lvl), ch = (ppr ? [ppr] : []).concat(levels);
      function mark(n: Raw) { for (var i = 0; i < ch.length; i++) if (ch[i].get(n) !== null) return ch[i].get(n); return null; }
      function first(names: Raw) { for (var i = 0; i < ch.length; i++) for (var j = 0; j < ch[i].kids.length; j++) if (names.indexOf(local(ch[i].kids[j].tag)) >= 0) return ch[i].kids[j]; return null; }
      var runs: Raw = [], line: Raw = { al: ({ ctr: "center", r: "right", just: "justify", dist: "justify" } as Loose)[mark("algn")] || "left" };
      p.kids.forEach(function (k: Raw) {
        var n = local(k.tag);
        if (n === "r" || n === "fld") {
          var look = self.run(k.find(A + "rPr"), levels, style, title), t = k.findall(A + "t").map(function (x: Raw) { return x.text || ""; }).join("").replace(/[\u000b\u2028]/g, "\n").replace(/\t/g, "    "); if (!t) return;
          look.t = symbols(t, look.f); if (look.t !== t) delete look.f; look.pt = round(look.pt * scale, 2); runs.push(look);
          if (n === "fld" && /^(slidenum|datetime|footer)/i.test(k.get("type") || "")) line.fld = 1;
        } else if (n === "br") { if (runs.length) runs[runs.length - 1].t += "\n"; else { var lb = self.run(k.find(A + "rPr"), levels, style, title); lb.t = "\n"; lb.pt = round(lb.pt * scale, 2); runs.push(lb); } }
        else if (n === "m" || k.tag === MC + "AlternateContent") math++;
      });
      line.runs = runs; var endp = p.find(A + "endParaRPr"); line.look = runs.length ? runs[0] : self.run(endp || null, levels, style, title); if (!runs.length) line.look.pt = round(line.look.pt * scale, 2);
      var big = runs.reduce(function (a: Raw, r: Raw) { return Math.max(a, r.pt); }, 0) || line.look.pt, ls = first(["lnSpc"]), sb = first(["spcBef"]), sa = first(["spcAft"]), pf: Raw = {};
      function room(n: Raw) { var pc = n && n.find(A + "spcPct"), ps = n && n.find(A + "spcPts"); return ps ? whole(ps.get("val"), 0) / 100 * scale : pc ? part(pc.get("val"), 0) * big * 1.2 : 0; }
      if (ls) { var pc = ls.find(A + "spcPct"), ps = ls.find(A + "spcPts"); if (pc) pf.lh = round(1.2 * Math.max(0.4, part(pc.get("val"), 1) - less), 2); else if (ps) pf.lh = round(whole(ps.get("val"), 0) / 100 / (big / scale), 2); } else if (less) pf.lh = round(1.2 * (1 - less), 2);
      if (pf.lh === 1.2) delete pf.lh; if (paras.length && round(room(sb), 1)) pf.sb = round(room(sb), 1); if (round(room(sa), 1)) pf.sa = round(room(sa), 1);
      var said = runs.some(function (r: Raw) { return /\S/.test(r.t); }), l = whole(mark("marL"), 0) / PT, ind = whole(mark("indent"), 0) / PT, bu = first(["buNone", "buChar", "buAutoNum", "buBlip"]);
      pf.l = Math.max(0, l); pf.i = Math.max(-pf.l, ind);
      if (bu && said && local(bu.tag) !== "buNone") {
        var bt = local(bu.tag), bc = first(["buClr", "buClrTx"]), bz = first(["buSzPct", "buSzPts", "buSzTx"]), bf = first(["buFont", "buFontTx"]), face = bf ? bf.get("typeface") || "" : "", mk: Raw;
        if (bt === "buAutoNum") { var ty = bu.get("type") || "arabicPeriod", a = /^alphaLc/.test(ty) ? "a" : /^alphaUc/.test(ty) ? "A" : /^romanLc/.test(ty) ? "i" : /^romanUc/.test(ty) ? "I" : "1"; mk = { n: /ParenBoth$/.test(ty) ? "(" + a + ")" : a + (/ParenR$/.test(ty) ? ")" : /Plain$/.test(ty) ? "" : ".") }; if (whole(bu.get("startAt"), 1) > 1) mk.at = whole(bu.get("startAt"), 1); line.r = "n"; }
        else { mk = { s: bt === "buBlip" ? "•" : sign(bu.get("char"), face) }; line.r = "b"; if (bt === "buBlip") self.lose("marks"); }
        var c = bc && local(bc.tag) === "buClr" ? self.tone(firstColour(bc)) : null, lead = runs[0]; mk.c = c ? c[0] : lead.c;
        if (bz && local(bz.tag) === "buSzPct") mk.z = Math.round(part(bz.get("val"), 1) * 100); else if (bz && local(bz.tag) === "buSzPts") mk.z = Math.round(whole(bz.get("val"), 0) / 100 / lead.pt * 100 * scale);
        mk.k = lead.pt; line.mk = mk;
      }
      line.lv = Math.min(4, lvl); line.pf = pf; paras.push(line);
    });
    if (math) this.lose("equation");
    var any = paras.some(function (l: Raw) { return l.runs.some(function (r: Raw) { return /\S/.test(r.t); }); }), w0 = bodies.length && bodies[0].find(A + "prstTxWarp") ? bodies[0].find(A + "prstTxWarp").get("prst") : "", warp = has(K.WARP, w0) ? w0 : "", auto = "none", vert = of("vert", "horz"), cols = whole(of("numCol"), 1);
    if (any && w0 && !warp && !/^text(No|Plain)/.test(w0)) this.lose("curve");
    for (var bi = 0; bi < bodies.length; bi++) { if (bodies[bi].find(A + "normAutofit")) { auto = "shrink"; break; } if (bodies[bi].find(A + "spAutoFit")) { auto = "grow"; break; } if (bodies[bi].find(A + "noAutofit")) break; }
    var wd: Raw = { paras: paras, words: any, ins: [["lIns", 91440], ["tIns", 45720], ["rIns", 91440], ["bIns", 45720]].map(function (q: Raw) { return whole(of(q[0]), q[1]) / PT; }), anchor: of("anchor", "t"), wrap: of("wrap", "square") !== "none", warp: warp, fit: auto };
    if (vert === "vert" || vert === "eaVert") wd.dir = "v90"; else if (vert === "vert270") wd.dir = "v270"; else if (/^wordArtVert/.test(vert)) wd.dir = "stk"; if (cols > 1) { wd.cols = Math.min(6, cols); wd.cgap = round(whole(of("spcCol"), 0) / EMU, 2); }
    return (this.wd = wd);
  };
  // whether a shape's own words can hold them: one look, no list, one indent, nothing on a run but its look
  function even(wd: Loose): boolean { var p0 = wd.paras[0] || { pf: {} }; return wd.paras.every(function (l: Raw) { return !l.mk && !l.pf.l && !l.pf.i && (l.pf.lh || 0) === (p0.pf.lh || 0) && l.runs.every(function (r: Raw) { return !r.u && !r.s && !r.sup && !r.sub && !r.hl && !r.web && r.t.indexOf("\n") < 0; }); }); }

  // the layout's or the master's place a slide's one takes after: the one of its number, else of its kind, else of its family
  WP.twin = function (this: Raw, root: Raw, ph: Raw) {
    var kind = ph.get("type") || "body", idx = ph.get("idx"), list: Raw = [], by: Raw = {};
    root.iter(P + "sp").concat(root.iter(P + "pic")).forEach(function (k: Raw) { var o = k.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph") || k.find(P + "nvPicPr/" + P + "nvPr/" + P + "ph"); if (o) list.push([k, o.get("type") || "body", o.get("idx")]); });
    function first(f: Raw) { var x = list.filter(f)[0]; return x ? x[0] : null; }
    by.n = idx !== null ? first(function (x: Raw) { return x[2] === idx; }) : null;
    return by.n || first(function (x: Raw) { return x[1] === kind; }) || (K.isTitle(kind) ? first(function (x: Raw) { return K.isTitle(x[1]); }) : /^(dt|ftr|sldNum)$/.test(kind) ? null : first(function (x: Raw) { return x[1] === "body" || x[1] === "subTitle"; }));
  };
  // ---- a thing with what the file says of it beside its drawing: its name, its words for those who cannot see it, whether it shows, its click
  WP.also = function (this: Raw, k: Raw, as: Raw) {
    var nv = k.kids[0], c = nv && nv.find(P + "cNvPr"); if (!c || !as) return; var nm = clip(c.get("name"), 60), alt = clip(c.get("descr"), 200), lk = this.link(c.find(A + "hlinkClick"));
    if (nm) as.nm = nm; if (alt) as.alt = alt; if (on(c.get("hidden"))) as.hide = 1; if (lk) as.link = lk;
  };
  WP.shape = function (this: Raw, sp: Raw, twins: Raw, kind: Raw, isTop: Raw, role: Raw, inherit: Raw, from: Raw, via: Raw) {
    var got = RP.shape.call(this, sp, twins, kind, isTop, role, inherit, from, via), as = got[2] && got[2].as, wd = this.wd; if (!as || from !== this.slide) return got;
    var bx = got[2].box; if (!got[1] && as.k !== "line" && bx && bx[2] - bx[0] < 0.5 && bx[3] - bx[1] < 0.5) return ["", null, null];      // a form of no size, that no one sees: nothing to bring, nothing to say
    if (got[1] && wd && (wd.paras.length > 60 || wd.paras.reduce(function (n: Raw, l: Raw) { return n + l.runs.reduce(function (m: Raw, r: Raw) { return m + String(r.t || "").length; }, 0); }, 0) > 2000)) this.lose("cut");      // what a text of a slide holds: the canvas's own limits
    if (as.one && wd && !even(wd)) delete as.one;
    if (got[1] && wd) ["dir", "cols", "cgap"].forEach(function (x) { if (wd[x]) got[1][x] = wd[x]; });
    var ln: Raw = null, prs = [sp].concat(twins || []); prs.forEach(function (n) { if (!ln && n) ln = n.find(P + "spPr/" + A + "ln"); });
    if (ln && as.k === "line") [["headEnd", "z1"], ["tailEnd", "z2"]].forEach(function (e) { var n = ln.find(A + e[0]), z = function (v: Raw) { return ({ sm: "s", lg: "l" } as Loose)[v] || "m"; }; if (n && (n.get("w") || n.get("len"))) as[e[1]] = z(n.get("w")) + z(n.get("len")); });
    if (ln && as.ln) { if (ln.find(A + "miter")) as.jn = "mit"; else if (ln.find(A + "bevel")) as.jn = "bev"; }
    if (as.p === "free" && as.fq && (as.fill || as.gs || as.fk) && as.fq.every(function (q: Raw) { return q && q[0]; })) as.fq = as.fq.map(function (q: Raw) { return q.length > 1 ? [0].concat(q.slice(1)) : 0; });      // an outline left open that is painted is painted whole
    this.also(sp, as); return got;
  };
  WP.picture = function (this: Raw, pic: Raw, from: Raw, via: Raw) {
    var nv = pic.find(P + "nvPicPr/" + P + "nvPr"), film = nv && (nv.find(A + "videoFile") || nv.find(A + "quickTimeFile")), sound = nv && (nv.find(A + "audioFile") || nv.find(A + "wavAudioFile") || nv.find(A + "audioCd")), blip = pic.find(P + "blipFill/" + A + "blip"), self = this;
    if (from === this.slide) { if (sound) { this.lose("sound"); return ["", null]; } if (film) this.lose("film"); }
    // a picture in its layout's place, where the slide says none of its own: the layout's place, and its form
    var ph = nv && nv.find(P + "ph"), p0 = pic.find(P + "spPr"), tw = ph && from === this.slide ? this.twin(this.roots[this.lay], ph) || this.twin(this.roots[this.master], ph) : null, tp = tw && tw.find(P + "spPr");
    if (tp && p0) { var add = []; if (!p0.find(A + "xfrm") && tp.find(A + "xfrm")) add.push(tp.find(A + "xfrm")); if (!p0.find(A + "prstGeom") && !p0.find(A + "custGeom") && (tp.find(A + "prstGeom") || tp.find(A + "custGeom"))) add.push(tp.find(A + "prstGeom") || tp.find(A + "custGeom")); if (add.length) { var p1 = copyEl(p0); p1.kids = add.concat(p0.kids); pic = copyEl(pic); pic.kids = pic.kids.map(function (k: Raw) { return k === p0 ? p1 : k; }); } }
    var got = RP.picture.call(this, pic, from, via), as = got[1] && got[1].as;
    if (!as || !KIND[ext(as.part)]) { var em = blip && blip.get(R + "embed"); if (from === this.slide) this.lose(em && !this.links[em] ? "tPic" : blip && blip.get(R + "link") && !(as && as.part) ? "away" : "picture"); return ["", null]; }
    if (from !== this.slide) return got;
    var pr = pic.find(P + "spPr"), pg = pr.find(A + "prstGeom"), cg = pr.find(A + "custGeom"), kind = pg ? pg.get("prst") || "rect" : "rect", x = pr.find(A + "xfrm/" + A + "ext"), w = whole(x && x.get("cx"), 1) / PT, h = whole(x && x.get("cy"), 1) / PT;
    if (cg) { var f = freeOf(cg, w, h); if (f) { as.wn = { p: "free", fp: f.fp }; if (f.fq) as.wn.fq = f.fq; } } else if (kind !== "rect") { as.wn = { p: kind }; var av = K.adjusts(pg); if (Object.keys(av).length) as.wn.av = av; }
    var ln = pr.find(A + "ln"), lc = ln ? this.tone(firstColour(ln.find(A + "solidFill"))) : null; if (lc) { as.ln = lc[0]; as.lw = round(whole(ln.get("w"), 9525) / PT, 2); if (lc[1] < 0.95) as.lt = Math.round((1 - lc[1]) * 100); var d = ln.find(A + "prstDash"), dv = d ? d.get("val") || "" : ""; if (dv && dv !== "solid") { as.ld = /dot/i.test(dv) && !/dash/i.test(dv) ? "dot" : "dash"; as.dp = dv; } }
    if (blip) { var am = blip.find(A + "alphaModFix"); if (am) as.op = Math.round(part(am.get("amt"), 1) * 100); if (blip.kids.some(function (k: Raw) { return /^(lum|duotone|grayscl|biLevel|clrChange|clrRepl|hsl|tint)$/.test(local(k.tag)); }) || blip.iter().some(function (k: Raw) { return /^(imgEffect|brightnessContrast|saturation|colorTemperature)$/.test(local(k.tag)); })) self.lose("tint"); }
    this.fxOf(pr, as); this.also(pic, as); return got;
  };
  // one thing that cannot be read is passed over by itself and named, never with the slide or the group it stands in
  ["shape", "picture", "table"].forEach(function (k) { var was = WP[k]; WP[k] = function (this: Raw) { try { return was.apply(this, arguments); } catch (e) { this.lose("thing"); return ["", null, null]; } }; });
  var KIND: Raw = { png: "png", jpg: "jpeg", jpeg: "jpeg", jpe: "jpeg", jfif: "jpeg", gif: "gif", webp: "webp", svg: "svg+xml", bmp: "bmp" };
  function ext(p: Raw): string { return String(p || "").replace(/^.*\./, "").toLowerCase(); }

  WP.tstyle = function (this: Raw, sid: Raw) { var own = null; try { own = RP.tstyle.call(this, sid); } catch (e) { own = null; } return own || styleOf(String(sid || "").replace(/[{}]/g, "").toUpperCase()); };
  WP.cellFill = function (this: Raw, f: Raw, fill: Raw, tcpr: Raw, nodes: Raw) {                       // a cell's fill that is no one plain colour: a see-through one laid on the ground, a gradient's or a pattern's first colour
    var c: Raw = fill[0].charAt(0) === "#" ? [fill[0], fill[1]] : null, node: Raw = null;
    if (!c) { (tcpr ? tcpr.kids : []).forEach(function (k: Raw) { if (!node && /^(gradFill|pattFill)$/.test(local(k.tag))) node = k; }); if (!node) nodes.forEach(function (p: Raw) { var x = p[0].find(A + "tcStyle/" + A + "fill"); if (x) x.kids.forEach(function (k: Raw) { if (/^(gradFill|pattFill)$/.test(local(k.tag))) node = k; }); }); c = node && (local(node.tag) === "pattFill" ? this.tone(firstColour(node.find(A + "bgClr"))) : this.tone(firstColour(node.find(A + "gsLst/" + A + "gs")))); }
    if (!c) return null; var g = /^#[0-9A-F]{6}$/i.test((this.gr || {}).color || "") ? this.gr.color : WHITE, mix = function (i: Raw) { var a = parseInt(c[0].slice(i, i + 2), 16), b = parseInt(g.slice(i, i + 2), 16), v = Math.round(a * c[1] + b * (1 - c[1])); return (v < 16 ? "0" : "") + v.toString(16).toUpperCase(); };
    f.fill = "#" + mix(1) + mix(3) + mix(5); return 1;
  };
  WP.runMore = function (this: Raw, x: Raw, r: Raw) { ["u", "s", "sup", "sub"].forEach(function (k) { if (r[k]) x[k] = 1; }); if (r.hl) x.hl = r.hl; if (r.web) this.lose("cell"); };
  WP.cellMore = function (this: Raw, cv: Raw, tc: Raw, tcpr: Raw, paras: Raw) {
    var self = this, kinds = tc.findall(A + "txBody/" + A + "p").map(function (p: Raw) { var b = p.find(A + "pPr"); return !b ? "" : b.find(A + "buChar") ? "bullet" : b.find(A + "buAutoNum") ? "number" : ""; }), v = tcpr ? tcpr.get("vert") : null;
    if (cv.t && kinds.length && kinds[0] && kinds.every(function (k: Raw) { return k === kinds[0]; })) cv.f.list = kinds[0]; if (v === "vert" || v === "eaVert") cv.f.dir = "v90"; else if (v === "vert270") cv.f.dir = "v270";
    var br = tc.findall(A + "txBody/" + A + "p").some(function (p: Raw) { return p.find(A + "br") || p.find(A + "fld"); }); if (br) cv.t = tc.findall(A + "txBody/" + A + "p").map(function (p: Raw) { return p.kids.map(function (k: Raw) { return local(k.tag) === "br" ? "\n" : /^(r|fld)$/.test(local(k.tag)) ? K.words(k) : ""; }).join(""); }).join("\n"), delete cv.runs;
    if (paras.length) { var r0: Raw = null; paras.forEach(function (l: Raw) { l.runs.forEach(function (r: Raw) { if (!r0 && r.t) r0 = r; }); }); if (r0) { if (r0.u) cv.f.u = 1; if (r0.s) cv.f.s = 1; cv.f.b = r0.b ? 1 : 0; } }
    var no = !cv.t && paras[0] && paras[0].none; if (no) { if (typeof no.pt === "number") cv.f.pt = round(no.pt, 2); if (/^#[0-9A-F]{6}$/i.test(no.c || "")) cv.f.c = no.c.toUpperCase(); if (no.f) cv.f.font = no.f; if (no.i) cv.f.i = 1; cv.f.b = no.b ? 1 : 0; }      // an empty cell wears what the file gives it, so words typed there look as its neighbours'
    cv.f.lh = round(((paras[0] && paras[0].pf && paras[0].pf.lh) || 1.2) / 1.2 * 1.15, 2);      // its lines as close as the file's: a table here stands wider apart, and with its lines and its room inside the rows of the file would grow
    if (!cv.f.fill) cv.f.fill = "none"; void self;
  };
  WP.laid = function (this: Raw, k: Raw, m: Raw, b: Raw, m0: Raw) { if (!m.tv || b.rot || b.fh || b.fv || Math.abs(b.w / (m0.w || 1) - 1) > 0.02 || Math.abs(b.h / (m0.h || 1) - 1) > 0.02) return null; var as = { k: "table", tv: m.tv }; this.also(k, as); return as; };

  // ---- which of the two ways a file writes a thing newer than the format is read: the new one where this reader knows it, else the picture beside it
  WP.members = function (this: Raw, g: Raw) {
    var self = this, out: Raw = [];
    g.kids.forEach(function (k: Raw) {
      if (k.tag === P + "contentPart") { self.lose("ink"); return; }
      if (k.tag === P + "graphicFrame" && isDiagram(k)) { self.hurt = 0; var dg = self.drawn(k); self.lose(!dg ? "nodiagram" : self.hurt ? "tDia" : "diagram"); if (dg) out.push(dg); return; }
      if (k.tag !== MC + "AlternateContent") { out.push(k); return; }
      var ch = k.find(MC + "Choice"), fb = k.find(MC + "Fallback"), what = "";
      (ch ? ch.iter() : []).forEach(function (n: Raw) { var l = local(n.tag); if (what) return; if (n.tag.indexOf(M) === 0) what = "equation"; else if (l === "contentPart") what = "ink"; else if (l === "model3d") what = "object"; else if (l === "graphicData" && !/\/(chart|chartex|table|diagram|ole)$/.test(n.get("uri") || "")) what = "object"; });
      if (!what && ch) { self.members(ch).forEach(function (x: Raw) { out.push(x); }); return; }
      if (what) self.lose(what); if (fb) self.members(fb).forEach(function (x: Raw) { out.push(x); });
    });
    return out;
  };

  // ---- a diagram: a file keeps what it means, and most keep beside it a drawing of it (the format's published part "drawing", whose shapes say themselves as a
  // slide's do). That drawing is read as one group of ordinary shapes at the diagram's place; with none, or one that cannot be told as this diagram's, it stays named
  var DS = "{http://schemas.microsoft.com/office/drawing/2008/diagram}";
  function isDiagram(k: Mark): boolean { var gd = k.find(A + "graphic/" + A + "graphicData"); return !!gd && /\/diagram$/.test(gd.get("uri") || ""); }
  function made(tag: string, at?: Record<string, string>, kids?: Raw[]): Mark { var e = new (K.El as Raw)(tag, at || {}); e.kids = kids || []; return e; }
  function framed(tag: string, x: number, y: number, w: number, h: number, rot: number, kids?: Mark[]): Mark { var at: Raw = {}; if (rot) at.rot = String(rot); return made(tag, at, [made(A + "off", { x: String(x), y: String(y) }), made(A + "ext", { cx: String(w), cy: String(h) })].concat(kids || [])); }
  WP.drawn = function (this: Raw, k: Raw) {
    var self = this, z = this.z, xf = k.find(P + "xfrm"), ref = k.iter().filter(function (n: Raw) { return local(n.tag) === "relIds"; })[0], data = ref && this.links[ref.get(R + "dm") || ""], ex = xf && xf.find(A + "ext"), of = "", tree = null;
    if (!ex || !xf.find(A + "off") || !(whole(ex.get("cx"), 0) > 0) || !(whole(ex.get("cy"), 0) > 0)) return null;
    try {
      var says = data && z.has(data.to) ? z.tree(data.to).iter().filter(function (n: Raw) { return local(n.tag) === "dataModelExt"; })[0] : null, l = says && this.links[says.get("relId") || ""], all = Object.keys(this.links).filter(function (id) { return self.links[id].kind === "diagramDrawing"; });
      if (!says && all.length === 1 && this.roots[this.slide].iter(P + "graphicFrame").filter(isDiagram).length === 1) l = this.links[all[0]];      // it names none, and the slide has the one diagram and the one drawing
      if (l && l.kind === "diagramDrawing" && z.has(l.to)) { of = l.to; tree = z.tree(of).iter(DS + "spTree")[0]; }
    } catch (e) { tree = null; }      // a part that cannot be read: as if it were not there
    if (of && damaged(z, of)) this.hurt = 1; if (!tree) return null;
    // the pictures and links its shapes name are of its own part: they stand beside the slide's own under names no slide uses
    var pre = "dg" + (this.dgN = (this.dgN || 0) + 1) + ":", rn = K.relsOf(of); if (z.has(rn)) K.rels(z.read(rn)).forEach(function (r) { var id = pre + K.attr(r, "Id"), ext = K.attr(r, "TargetMode") === "External", to = ext ? unesc(K.attr(r, "Target")) : K.target(of, r); if (!ext) self.rels[self.slide][id] = to; self.links[id] = { ext: ext, kind: K.attr(r, "Type").split("/").pop(), to: to }; });
    if (damaged(z, rn) || tree.iter().some(function (e: Raw) { var id = e.get(R + "embed"); return id && !self.links[pre + id]; })) this.hurt = 1;
    function plainly(e: Mark): Mark {                                             // the drawing's own names of things, as a slide names them
      var o = made(e.tag.indexOf(DS) === 0 ? P + local(e.tag) : e.tag, {}, e.kids.map(plainly)); o.text = e.text; Object.keys(e.attrib).forEach(function (a) { var v = e.attrib[a]; o.attrib[a] = a.indexOf(R) === 0 && v ? pre + v : v; }); return o;
    }
    function idOf(e: Raw) { var c = e.kids[0] && e.kids[0].find(P + "cNvPr"); if (c) c.attrib.id = String(700000000 + (self.dgI = (self.dgI || 0) + 1)); }
    function shapes(t: Mark): Mark[] {
      var out: Raw = []; t.kids.forEach(function (x) {
        if (x.tag === P + "grpSp") { idOf(x); x.kids = x.kids.slice(0, 2).concat(shapes(made(x.tag, {}, x.kids.slice(2)))); out.push(x); return; } if (x.tag !== P + "sp") { if (x.tag === P + "pic") { idOf(x); out.push(x); } return; }
        idOf(x); var pr = x.find(P + "spPr"), body = x.find(P + "txBody"), tx = x.find(P + "txXfrm"), said = !!body && !!K.words(body).trim(), nt = [P + "txBody", P + "txXfrm"]; x.kids = x.kids.filter(function (q) { return q.tag !== nt[1] && (said || q.tag !== nt[0]); });
        var seen = pr && !(pr.find(A + "noFill") && pr.find(A + "ln/" + A + "noFill")); if (!said && !seen) return;      // a form that only holds others: nothing to see
        out.push(x); if (said && tx && pr && pr.find(A + "xfrm/" + A + "off")) { var more = roomOf(x, pr, body, tx, function (e) { idOf(e); return e; }); if (more) out.push(more); }
      }); return out;
    }
    var kids = shapes(plainly(tree)); if (!kids.length) return null; var c0 = k.kids[0] && k.kids[0].find(P + "cNvPr"), w = whole(ex.get("cx"), 0), h = whole(ex.get("cy"), 0), off = xf.find(A + "off");
    return made(P + "grpSp", {}, [made(P + "nvGrpSpPr", {}, [c0 || made(P + "cNvPr", { id: "", name: "" }), made(P + "cNvGrpSpPr"), made(P + "nvPr")]),
      made(P + "grpSpPr", {}, [framed(A + "xfrm", whole(off.get("x"), 0), whole(off.get("y"), 0), w, h, 0, [made(A + "chOff", { x: "0", y: "0" }), made(A + "chExt", { cx: String(w), cy: String(h) })])])].concat(kids));
  };
  // where a diagram's shape has its words: a place of their own beside the shape's (`txXfrm`). The same as the form's own, they are the shape's words; another place, or another turn,
  // and they are a text of their own over it -> that text, or null
  function roomOf(x: Mark, pr: Mark, body: Mark, tx: Mark, named: (m: Mark) => Mark): Mark | null {
    var xf = pr.find(A + "xfrm"), n = function (e: Raw, t: Raw, a: Raw) { var q = e.find(A + t); return whole(q && q.get(a), 0); }, S = [n(xf, "off", "x"), n(xf, "off", "y"), n(xf, "ext", "cx"), n(xf, "ext", "cy")], T = [n(tx, "off", "x"), n(tx, "off", "y"), n(tx, "ext", "cx"), n(tx, "ext", "cy")];
    var turn = whole(tx.get("rot"), 0), pg = pr.find(A + "prstGeom"), form = pg ? pg.get("prst") || "rect" : "", own = null; if (!(T[2] > 0 && T[3] > 0 && S[2] > 0 && S[3] > 0)) return null;
    if (form === "rect") own = [0, 0, 1, 1]; else if (form) { try { own = ask.wordsBox({ k: "shape", wb: 1, p: form, av: K.adjusts(pg), w: S[2] / EMU, h: S[3] / EMU }) || [0, 0, 1, 1]; } catch (e) { own = null; } }
    var at = [(T[0] - S[0]) / S[2], (T[1] - S[1]) / S[3], (T[0] + T[2] - S[0]) / S[2], (T[1] + T[3] - S[1]) / S[3]];
    if (!turn && own && own.every(function (v, i) { return Math.abs(v - at[i]) < 0.03; })) return null;
    x.kids = x.kids.filter(function (q) { return q !== body; }); var geo = made(A + "prstGeom", { prst: "rect" }, [made(A + "avLst")]), st = x.find(P + "style");
    return named(made(P + "sp", {}, [made(P + "nvSpPr", {}, [made(P + "cNvPr", { name: "" }), made(P + "cNvSpPr", { txBox: "1" }), made(P + "nvPr")]), made(P + "spPr", {}, [framed(A + "xfrm", T[0], T[1], T[2], T[3], whole(xf.get("rot"), 0) + turn), geo, made(A + "noFill"), made(A + "ln", {}, [made(A + "noFill")])]), st && st.find(A + "fontRef") ? made(P + "style", {}, [st.find(A + "fontRef")]) : null, body].filter(Boolean)));
  }

  // ---- a frame that holds something of another kind: a table, a chart with its figures, an object by its picture ---------------------------------
  WP.frame = function (this: Raw, k: Raw, from: Raw) {
    var gd = k.find(A + "graphic/" + A + "graphicData"), uri = gd ? gd.get("uri") || "" : "", xf = k.find(P + "xfrm"), got, self = this; if (!xf || !xf.find(A + "off")) return null;
    if (gd && gd.find(A + "tbl")) { got = RP.table.call(this, k, from); if (!got[1]) return null; var as: Raw = { k: "table" }; if (got[1].tv) as.tv = got[1].tv; delete got[1].tv; this.also(k, as); if (as.tv) { var pr = gd.find(A + "tbl/" + A + "tblPr"); if (pr && on(pr.get("firstRow"))) as.head = 1; } return [got[0], null, got[1].box, got[1].rot, as]; }
    var pl = K.place(xf), box = [pl[0], pl[1], pl[0] + pl[2], pl[1] + pl[3]];
    if (/\/chart(ex)?$/.test(uri)) { var c = gd.iter().filter(function (n: Raw) { return local(n.tag) === "chart" && n.get(R + "id"); })[0], l = c && this.links[c.get(R + "id")], hurt = !!l && !l.ext && (!this.z.has(l.to) || damaged(this.z, l.to)), fig = hurt ? null : l && this.z.has(l.to) ? this.chart(l.to) : null, ac: Raw = { k: "chart" }, plan; plan = fig ? ask.plan(fig) : null; if (fig) ac.fig = fig; if (plan) plan.near.forEach(function (x) { self.lose("c" + x.charAt(0).toUpperCase() + x.slice(1)); }); else this.lose(hurt ? "tChart" : ask.why(fig) === "long" ? "cLong" : "cNone");      /* drawn live from its figures; one whose file keeps none, or one too long to keep, is named */ this.also(k, ac); return ["", null, box, pl[5], ac]; }
    var pic = gd ? gd.iter(P + "pic")[0] : null; if (!pic) { this.lose(/control/i.test(uri) ? "control" : "gone"); return null; }
    this.lose("object"); var op = self.picture(pic, from); if (!op[1]) return null; op[1].as.crop = op[1].as.crop || [0, 0, 0, 0]; this.also(k, op[1].as);
    return [op[0].replace(/^<g transform="translate\([^)]*\)/, '<g transform="translate(' + box[0] + " " + box[1] + ")"), null, box, 0, op[1].as];
  };
  // a chart as plain values, from the figures the file keeps beside it: { kind, mode?, rows (the headings, then a row a member: its name, a figure a series), title, sers
  // [{ name, as, axis?, c, pct? (its figures are per cents) }], tints? { a member: its own colour }, leg ("", "b", "r", "t", "l"), lab?, grid?, near?, solid? (in three dimensions),
  // joined? (points with a line through them), two? { as, by, at } (a pie's second one), ax? { x, y } (what its axes are called), turn? (its names are drawn the last one first), sums? [the rows of a waterfall that are sums so far] } -> null where the file keeps none.
  // `kind`: columns, bars, line, area, pie, ring, scatter, bubble, radar, mix (kinds in one), and of the newer ones waterfall, treemap, sun, funnel, whisker, hist, map.
  // `near`: the file's own kind in words where the app draws another. The kinds and values are the format's own published names; how each is drawn is the app's
  var CKIND: Raw = { barChart: "columns", bar3DChart: "columns", lineChart: "line", line3DChart: "line", areaChart: "area", area3DChart: "area", pieChart: "pie", pie3DChart: "pie", ofPieChart: "pie", doughnutChart: "ring", scatterChart: "scatter", bubbleChart: "bubble", radarChart: "radar", stockChart: "line", surfaceChart: "line", surface3DChart: "line" };
  var CNEAR: Raw = { ofPieChart: "pies", stockChart: "stock", surfaceChart: "surface", surface3DChart: "surface" }, CX: Raw = { waterfall: "waterfall", treemap: "treemap", sunburst: "sun", funnel: "funnel", boxWhisker: "whisker", clusteredColumn: "hist", regionMap: "map" };
  function percentIn(form: Raw): boolean { return /%/.test(String(form || "").replace(/"[^"]*"|\\./g, "")); }
  // which slices of a pie stand in its second one, as the app says it: under a share of the whole, or the smallest few
  function secondOf(g: Mark): Loose { var val = function (t: Raw) { var x = g.find(CH + t); return x ? x.get("val") : null; }, by = val("splitType"), at = val("splitPos"), o: Loose = { as: val("ofPieType") === "bar" ? "bar" : "pie", by: by === "percent" ? "share" : "n" }; if (at !== null && +at > 0 && by !== "val") o.at = +at; return o; }
  function figure(v: Raw, form?: Raw): string { if (v == null || v === "" || !isFinite(+v)) return ""; var n = +v; if (percentIn(form)) n *= 100; return String(+n.toFixed(6)); }      // a share is written in per cent, as its axis says it
  function dayOf(n: Raw): string { var d = new Date(Date.UTC(1970, 0, 1) + Math.round((+n - 25569) * 86400000)); return isFinite(+d) ? d.toISOString().slice(0, 10) : String(n); }      // a day is kept as a number of days since the format's first one
  function dated(form: Raw): boolean { var f = String(form || "").replace(/"[^"]*"|\\.|\[[^\]]*\]/g, ""); return /[yd]/i.test(f) && !/general/i.test(f); }
  function points(n: Raw, days?: Raw): { l: string[]; form: string } {                                          // the points a reference keeps, by their place; several levels of names are one name, the outer first
    var o: Raw = [], fc = n && n.iter(CH + "formatCode")[0], form = fc ? fc.text || "" : "", put = function (l: Raw, at: Raw) { l.findall(CH + "pt").forEach(function (x: Raw) { var v = x.find(CH + "v"), t = v ? v.text || "" : "", f = x.get("formatCode") || form; at[whole(x.get("idx"), 0)] = days && t !== "" && isFinite(+t) && dated(f) ? dayOf(t) : t; }); }; if (!n) return { l: o, form: form };
    var lv = n.iter(CH + "lvl"); if (!lv.length) { n.iter().forEach(function (k: Raw) { if (/^(strCache|numCache|strLit|numLit)$/.test(local(k.tag))) put(k, o); }); return { l: o, form: form }; }
    var L = lv.map(function (l: Raw) { var a: Raw = []; put(l, a); return a; }), most = L[0].length; for (var i = 0; i < most; i++) { o[i] = L.slice().reverse().map(function (a: Raw) { for (var k = i; k >= 0; k--) if (a[k]) return a[k]; return ""; }).filter(Boolean).join(" \u00b7 "); } return { l: o, form: form };
  }
  function texts(n: Raw): string { return n ? clip(n.iter(A + "t").concat(n.iter(CH + "v")).map(function (x: Raw) { return x.text || ""; }).join(""), 80) : ""; }
  WP.inkOf = function (this: Raw, sp: Raw, line: Raw) {                                     // the one colour a part of a chart wears: its fill, or its line's
    if (!sp) return ""; var f = line ? null : sp.find(A + "solidFill") || sp.find(A + "gradFill"), l = sp.find(A + "ln"); if (!f && l) f = l.find(A + "solidFill"); if (!f && line) f = sp.find(A + "solidFill"); var c = f && this.tone(firstColour(f)); return c ? c[0].toUpperCase() : "";
  };
  WP.chart = function (this: Raw, p: Raw) {
    var self = this, z = this.z, d, spare = function (i: Raw) { return "#" + (self.colour["accent" + (i % 6 + 1)] || ask.ACCENT); }; try { d = z.tree(p); } catch (e) { return null; }
    var pa = d.iter(CH + "plotArea")[0]; if (!pa) return this.newer(d);
    var sers: Raw = [], kinds: Raw = {}, near = "", mode = "", lab = 0, tints: Raw = {}, tinted = 0, cats: Raw = null, axes: Raw = {}, xy = false, first = "", solid = 0, two = null, styled = 0, joined = 0;
    pa.findall(CH + "valAx").forEach(function (a: Raw) { var id = a.find(CH + "axId"), pos = a.find(CH + "crosses"); axes[id ? id.get("val") : ""] = pos && pos.get("val") === "max" ? "r" : "l"; });
    pa.kids.forEach(function (g: Raw) {
      var k = local(g.tag), kind = CKIND[k]; if (!kind) return; if (CNEAR[k]) near = near || CNEAR[k];
      var dir = g.find(CH + "barDir"), gr = g.find(CH + "grouping"), gv = gr ? gr.get("val") || "" : "", dl = g.find(CH + "dLbls"), ax = g.findall(CH + "axId").map(function (a: Raw) { return axes[a.get("val")]; }).filter(Boolean)[0] || "l";
      if (kind === "columns" && dir && dir.get("val") === "bar") kind = "bars"; var m = gv === "percentStacked" ? "full" : gv === "stacked" ? "" : kind === "columns" || kind === "bars" ? "side" : "";
      if (kind === "line" && (gv === "stacked" || gv === "percentStacked")) kind = "area", near = near || "lines"; else if (kind === "area" && gv === "standard" && g.findall(CH + "ser").length > 1) near = near || "areas";
      if (!first) { first = kind; mode = m; } if (/3DChart$/.test(k)) solid = 1; if (k === "ofPieChart") two = secondOf(g); if (kind === "scatter" && /^(line|lineMarker|smooth|smoothMarker)$/.test((g.find(CH + "scatterStyle") || { get: function () { return ""; } }).get("val") || "")) styled = 1; var shown = function (n: Raw) { return !!n && ["showVal", "showPercent"].some(function (q) { var x = n.find(CH + q); return x && on(x.get("val") === null ? "1" : x.get("val")); }); }; if (shown(dl)) lab = 1;
      g.findall(CH + "ser").forEach(function (s: Raw) {
        var at = s.find(CH + "idx"), i = sers.length, sp = s.find(CH + "spPr"), c = points(s.find(CH + "cat"), 1), v = points(s.find(CH + "val")), x = points(s.find(CH + "xVal"), 0), y = points(s.find(CH + "yVal")), b = points(s.find(CH + "bubbleSize")); if (shown(s.find(CH + "dLbls"))) lab = 1;
        if (kind === "scatter" || kind === "bubble") { xy = true; v = y; if (styled && !(sp && sp.find(A + "ln/" + A + "noFill"))) joined = 1; }
        if (!cats && c.l.length) cats = c.l; kinds[kind] = 1;
        var name = clip(points(s.find(CH + "tx")).l.join(" ") || texts(s.find(CH + "tx")), 60), ink = self.inkOf(sp, kind === "line" || kind === "radar" || kind === "scatter") || spare(at ? whole(at.get("val"), i) : i);
        sers.push({ name: name, as: kind, axis: ax, c: ink, v: v.l.map(function (q) { return figure(q, v.form); }), x: x.l, z: b.l, more: c.l.length, pct: percentIn(v.form) });
        if (i === 0) s.findall(CH + "dPt").forEach(function (q: Raw) { var n = q.find(CH + "idx"), h = self.inkOf(q.find(CH + "spPr")); if (n && h) { tints[whole(n.get("val"), 0)] = h; tinted++; } });
      });
    });
    sers = sers.filter(function (s: Raw) { return s.v.some(function (v: Raw) { return v !== "" && v !== undefined; }); }); if (!sers.length) return null;
    var hd = d.iter(CH + "chart")[0], tt = hd && hd.find(CH + "title"), off = hd && hd.find(CH + "autoTitleDeleted"), lg = hd && hd.find(CH + "legend"), lp = lg && lg.find(CH + "legendPos"), out: Raw = { kind: Object.keys(kinds).length > 1 ? "mix" : first, title: "", sers: [], rows: [], leg: lg ? ({ b: "b", t: "t", l: "l" } as Loose)[lp ? lp.get("val") : "r"] || "r" : "" };
    out.title = tt ? texts(tt) || (sers.length === 1 ? sers[0].name : "") : sers.length === 1 && !(off && on(off.get("val"))) ? sers[0].name : "";
    var ax: Raw = {}; pa.kids.forEach(function (a: Raw) { var t = /^(catAx|dateAx|valAx)$/.test(local(a.tag)) ? a.find(CH + "title") : null, w = t ? texts(t) : "", p0 = a.find(CH + "axPos"), k = local(a.tag) !== "valAx" || (xy && p0 && /^[bt]$/.test(p0.get("val"))) ? "x" : "y"; if (w && !ax[k]) ax[k] = w; }); if (ax.x || ax.y) out.ax = ax;
    var up = !pa.kids.some(function (a: Raw) { var s = /^(catAx|dateAx)$/.test(local(a.tag)) ? a.find(CH + "scaling/" + CH + "orientation") : null; return !!s && s.get("val") === "maxMin"; }); if ((first === "bars") === up && /^(columns|bars|line|area|mix)$/.test(out.kind)) out.turn = 1;      // bars stand from the foot up in a file, or its names run the other way
    if (pa.findall(CH + "valAx").some(function (a: Raw) { return a.find(CH + "majorGridlines"); })) out.grid = 1; if (lab) out.lab = 1; if (near) out.near = near; if (solid) out.solid = 1; if (joined) out.joined = 1; if (two) out.two = two;
    sers.forEach(function (s: Raw, i: Raw) { s.name = s.name || "Series " + (i + 1); }); var had: Raw = {}; sers.forEach(function (s: Raw) { var b = s.name, n = 1; while (had[s.name.toLowerCase()]) s.name = b + " " + (++n); had[s.name.toLowerCase()] = 1; });
    if (xy) {                                                          // a point a row: its name, across, up, its size
      var bub = first === "bubble", many = sers.length > 1; out.rows = [["Point", "Across", "Up"].concat(bub ? ["Size"] : [])]; out.kind = first;
      sers.forEach(function (s: Raw) { s.v.forEach(function (v: Raw, i: Raw) { var x = s.x[i]; if (v === "" || v === undefined) return; out.rows.push([(many ? s.name + " " : "Point ") + (i + 1), x === undefined || !isFinite(+x) ? String(i + 1) : String(+x), v].concat(bub ? [figure(s.z[i])] : [])); }); out.sers.push({ name: s.name, as: s.as, c: s.c }); }); return out;
    }
    var n = Math.max.apply(null, sers.map(function (s: Raw) { return Math.max(s.v.length, (cats || []).length); })), seen: Raw = {}; out.rows = [["Category"].concat(sers.map(function (s: Raw) { return s.name; }))];
    for (var i = 0; i < n; i++) { var c0 = clip((cats || [])[i] || (cats ? "" : String(i + 1)), 110) || "(" + (i + 1) + ")", c1 = c0, k = 1; while (seen[c1]) c1 = c0 + " (" + (++k) + ")"; seen[c1] = 1; out.rows.push([c1].concat(sers.map(function (s: Raw) { return s.v[i] === undefined ? "" : s.v[i]; }))); if (tints[i]) (out.tints = out.tints || {})[c1] = tints[i]; }
    if (/^(pie|ring)$/.test(out.kind)) { out.tints = out.tints || {}; out.rows.slice(1).forEach(function (r: Raw, k: Raw) { if (!out.tints[r[0]]) out.tints[r[0]] = spare(k); }); if (sers.length > 1) out.near = out.near || "rings"; }
    if (mode) out.mode = mode; sers.forEach(function (s: Raw) { var x: Raw = { name: s.name, as: s.as, axis: s.axis, c: s.c }; if (s.pct) x.pct = 1; out.sers.push(x); }); return out;
  };
  // the kinds that came to the format later, written another way: names by their levels, one column of figures
  WP.newer = function (this: Raw, d: Raw) {
    var self = this, ser = d.iter().filter(function (n: Raw) { return local(n.tag) === "series" && n.get("layoutId"); })[0], kid = function (n: Raw, t: Raw) { return n ? n.iter().filter(function (k: Raw) { return k !== n && local(k.tag) === t; }) : []; }; if (!ser || !CX[ser.get("layoutId")]) return null;
    var kind = CX[ser.get("layoutId")], all = d.iter().filter(function (n: Raw) { return local(n.tag) === "series" && n.get("layoutId") === ser.get("layoutId"); }), ref = kid(ser, "dataId")[0], data = kid(d, "data").filter(function (x: Raw) { return x.get("id") !== null; }), D = data.filter(function (x: Raw) { return ref && x.get("id") === ref.get("val"); })[0] || data[0]; if (!D) return null;
    var lv = function (n: Raw) { return kid(n, "lvl").map(function (l: Raw) { var a: Raw = []; l.kids.forEach(function (q: Raw) { if (local(q.tag) === "pt") a[whole(q.get("idx"), 0)] = q.text || ""; }); return a; }); }, S = kid(D, "strDim").map(lv)[0] || [], N = kid(D, "numDim").map(lv)[0] || [], V = N[0] || []; if (!V.length) return null;
    var names = kid(ser, "txData").map(function (t: Raw) { return kid(t, "v").map(function (x: Raw) { return x.text || ""; }).join(" "); })[0] || "Value", two = kind === "sun" && S.length > 1, rows = [(two ? ["Group", "Category"] : S.length ? ["Category"] : ["Point"]).concat([clip(names, 60)])], down = function (a: Raw, i: Raw) { for (var k = i; k >= 0; k--) if (a[k]) return a[k]; return ""; };
    var sub: Raw = {}, sums: Raw = []; kid(ser, "subtotals").forEach(function (t: Raw) { kid(t, "idx").forEach(function (x: Raw) { sub[whole(x.get("val"), -1)] = 1; }); });      // a waterfall's sums so far
    V.forEach(function (v: Raw, i: Raw) { if (v === "" || v === undefined) return; var nm = two ? [clip(down(S[S.length - 1], i), 110) || "(" + (i + 1) + ")", clip(S[0][i] || down(S[1] || [], i), 110) || "(" + (i + 1) + ")"] : S.length ? [clip(S.slice().reverse().map(function (a: Raw) { return down(a, i); }).filter(Boolean).join(" \u00b7 "), 110) || "(" + (i + 1) + ")"] : ["Point " + (i + 1)]; rows.push(nm.concat([figure(v)])); if (sub[i]) sums.push(rows.length - 2); });
    if (kind === "hist" && S.length && kid(ser, "aggregation").length) kind = d.iter().some(function (n: Raw) { return local(n.tag) === "series" && n.get("layoutId") === "paretoLine"; }) ? "pareto" : "columns";      // counted by its names, not by ranges
    // boxes of several rows of figures: a box a name and row, as they stand side by side in the file
    if (kind === "whisker" && all.length > 1) { rows = [rows[0]]; if (!S.length) rows[0][0] = "Category"; all.forEach(function (s: Raw, k: Raw) {
      var r = kid(s, "dataId")[0], q = data.filter(function (x: Raw) { return r && x.get("id") === r.get("val"); })[0], n0 = kid(s, "txData").map(function (t: Raw) { return kid(t, "v").map(function (x: Raw) { return x.text || ""; }).join(" "); })[0] || "Series " + (k + 1); if (!q) return; var C0 = (kid(q, "strDim").map(lv)[0] || [])[0] || [];
      ((kid(q, "numDim").map(lv)[0] || [])[0] || []).forEach(function (v: Raw, i: Raw) { if (v !== "" && v !== undefined) rows.push([clip([down(C0, i), n0].filter(Boolean).join(" \u00b7 "), 110), figure(v)]); }); }); rows[0][1] = "Value"; names = "Value"; if (rows.length < 2) return null; }
    var tt = kid(d, "title")[0], fig: Raw = { kind: kind, rows: rows, title: tt ? clip(tt.iter(A + "t").map(function (x: Raw) { return x.text || ""; }).join(""), 80) : "", sers: [{ name: clip(names, 60), as: kind, c: "#" + (self.colour.accent1 || ask.ACCENT) }], leg: "" }; if (kind === "waterfall" && sums.length) fig.sums = sums; if (kid(ser, "dataLabels").length) fig.lab = 1; if (kid(d, "legend").length) fig.leg = "b"; return fig;
  };

  // ---- a slide's ground: its own, its layout's, its master's or the theme's, a gradient whole ----------------------------------------------------
  WP.ground = function (this: Raw) {
    var self = this, list = [this.slide, this.lay, this.master], bg = null, from = "", i;
    for (i = 0; i < list.length && !bg; i++) { bg = this.roots[list[i]].find(P + "cSld/" + P + "bg"); from = list[i]; }
    var none = { color: "#" + (this.colour.bg1 || ask.PLAIN) }; if (!bg) return none;
    function of(n: Raw, rels: Raw) {
      var t = n ? local(n.tag) : "", c, g; if (!t) return null;
      if (t === "blipFill") { var b = n.find(A + "blip"), p = b && rels[b.get(R + "embed") || ""]; return p && KIND[ext(p)] ? { part: p, color: none.color } : null; }
      function drawn(o: Raw) { var was = self.defs; self.defs = []; o.paint = self.paint(n); o.defs = self.defs.join(""); self.defs = was; return o; }      // as a drawing too: where the layout draws over it, the two are one picture
      if (t === "gradFill") { g = self.fillOf(n); if (g && g.gs) return drawn({ color: g.gs[0].c, grad: { k: g.kind === "rad" ? "rad" : "", a: Math.round(g.ang || 0), s: g.gs } }); }
      if (t === "pattFill") { c = self.tone(firstColour(n.find(A + "bgClr"))); return drawn({ color: c ? c[0] : none.color }); }
      c = self.tone(firstColour(n)); return c ? { color: c[0] } : null;
    }
    var pr = bg.find(P + "bgPr"), ref = bg.find(P + "bgRef"), got: Raw = null, FL = ["solidFill", "gradFill", "blipFill", "pattFill", "noFill"];
    if (pr) pr.kids.forEach(function (k: Raw) { if (!got && FL.indexOf(local(k.tag)) >= 0) got = of(k, self.rels[from]); });
    else if (ref) {
      var ph = this.tone(firstColour(ref)), ix = whole(ref.get("idx"), 0), th = K.rels(this.z.read(K.relsOf(this.master))).filter(function (r) { return /\/theme$/.test(K.attr(r, "Type")); })[0], tp = th ? K.target(this.master, th) : "", L = tp && ix > 1000 ? this.z.tree(tp).find(A + "themeElements/" + A + "fmtScheme/" + A + "bgFillStyleLst") : null, n = L ? L.kids[ix - 1001] : null;
      if (n && local(n.tag) !== "solidFill") { var rl: Raw = {}, was = this.colour; if (this.z.has(K.relsOf(tp))) K.rels(this.z.read(K.relsOf(tp))).forEach(function (r) { rl[K.attr(r, "Id")] = K.target(tp, r); }); this.colour = Object.assign({}, was, ph ? { phClr: ph[0].slice(1) } : {}); try { got = of(n, rl); } finally { this.colour = was; } }
      if (!got && ph) got = { color: ph[0] };
    }
    return got || none;
  };
  // what its layout and its master draw under it: one drawing, made once for every slide that has it; their words are texts of the slide
  WP.under = function (this: Raw) {
    var z = this.z, s = this.roots[this.slide], l = this.roots[this.lay]; if (s.get("showMasterSp") === "0" || s.get("showMasterSp") === "false") return null;
    var both = !(l.get("showMasterSp") === "0" || l.get("showMasterSp") === "false"), key = this.lay + "|" + (this.over || "") + (z.mend ? "|m" : ""), U = z.unders || (z.unders = {}); if (has(U, key)) return U[key];
    var r = new (Whole as Raw)(z, this.slide, "u" + Object.keys(U).length), svg = "", texts: Raw = []; r.colour = this.colour; r.links = {};
    (both ? [this.master, this.lay] : [this.lay]).forEach(function (p) {
      var t = r.roots[p].find(P + "cSld/" + P + "spTree"); if (!t) return;
      r.members(t).forEach(function (k: Raw) {
        var got = null; try { draw(); } catch (e) { return; } if (!got) return; svg += got[0] || ""; if (got[1]) texts.push(got[1]);
        function draw() { if (k.tag === P + "sp" || k.tag === P + "cxnSp") { if (!k.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph")) got = r.shape(k, [], null, true, "", null, p); }
        else if (k.tag === P + "pic") { var pc = r.picture(k, p); got = [pc[0], null]; } else if (k.tag === P + "grpSp") { var gr = r.group(k, p); got = [gr[0], null]; } else if (k.tag === P + "graphicFrame") { var tb = RP.table.call(r, k, p); got = [tb[0], null]; } }
      });
    });
    return (U[key] = svg || texts.length ? { key: key, svg: svg, defs: r.defs.join(""), texts: texts } : null);
  };
  // the code to the live version a file of the app's own carries: a mark of that file, no thing of the slide. It is told by
  // what the app wrote it with, all of it: its name (in a file of one map, that of a place), and a link to the very address its description says; any other picture is a picture
  WP.codeOf = function (this: Raw, pic: Raw) {
    var c = pic.find(P + "nvPicPr/" + P + "cNvPr"), h = c && c.find(A + "hlinkClick"), l = h && this.links[h.get(R + "id") || ""], to = c ? String(c.get("descr") || "") : "";
    return !!l && l.ext && /^(The live version|!!m\w*-\w+)$/.test(c.get("name") || "") && /^https:\/\/\S+$/.test(to) && l.to === to;
  };
  WP.read = function (this: Raw) {
    var self = this, sroot = this.roots[this.slide], lroot = this.roots[this.lay], mroot = this.roots[this.master], items: Raw = [], used: Raw = {}, extra = 0, tree = sroot.find(P + "cSld/" + P + "spTree");
    try { this.gr = this.ground(); } catch (e) { this.gr = { color: "#" + (this.colour.bg1 || ask.PLAIN) }; } var under = this.under();
    function sid(k: Raw) { var id = typeof k === "string" ? k : K.spid(k); if (!id || used[id]) id = String(800000000 + extra++); used[id] = 1; return id; }
    function put(id: string, svg: Raw, note: Raw, box: Raw, rot: Raw, as: Raw, grp?: Raw, ph?: Raw) { var it: Raw = { sp: id, box: box.map(function (v: Raw) { return round(v, 2); }) }; if (rot) it.rot = round(rot, 2); if (svg) it.svg = svg; if (note) it.text = note; if (as) it.as = as; if (grp && grp.length) it.grp = grp; if (ph) it.ph = ph; items.push(it); }
    var twice: Raw = {}, hurt = this.z.torn[this.slide];
    this.members(tree || { kids: [] }).forEach(function (k: Raw) { if (hurt) { var id0 = JSON.stringify(k); if (twice[id0]) return; twice[id0] = 1; }      /* in a damaged slide the very same thing read a second time is no thing of it */ try { thing(k); } catch (e) { self.lose("thing"); } });      // one that cannot be read never takes the others along
    function thing(k: Raw) {
      var got, ph, kind, twins;
      if (k.tag === P + "sp" || k.tag === P + "cxnSp") {
        ph = k.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph"); kind = null; twins = [];
        if (ph) { kind = ph.get("type") || "body"; if (!K.words(k).trim() && !k.iter(A + "blip").length) return; twins = [self.twin(lroot, ph), K.isTitle(kind) || /^(body|dt|ftr|sldNum)$/.test(kind) ? self.twin(mroot, ph) : null]; }      // an empty place is not drawn
        got = self.shape(k, twins, kind, true, "", null, self.slide); if (!got[2]) return;
        if (got[1] && (kind === "sldNum" || kind === "dt")) self.miss.field = 1;
        put(sid(k), got[0], got[1], got[2].box, got[2].rot, got[2].as, null, kind);
      } else if (k.tag === P + "pic") { if (self.codeOf(k)) return; got = self.picture(k, self.slide); if (got[1]) put(sid(k), got[0], null, got[1].box, got[1].rot, got[1].as); }
      else if (k.tag === P + "grpSp") self.open(k, self.slide, null, [], [], function (f: Raw) { put(sid(f[4]), f[0], f[1], f[2], f[5], (f[6] || {}).as, (f[6] || {}).grp); });
      else if (k.tag === P + "graphicFrame") { got = self.frame(k, self.slide); if (got) put(sid(k), got[0], got[1], got[2], got[3], got[4]); }
    }
    var res: Raw = { v: 6, whole: 1, w: round(this.w, 2), h: round(this.h, 2), ground: this.gr, items: items }; if (this.defs.length) res.defs = this.defs.join(""); if (under) res.under = under; if (this.gboxes) res.gboxes = this.gboxes; return res;
  };
  return { Whole: Whole, TS_ID: TS_ID, freeOf: freeOf, has: has, local: local, whole: whole, on: on, unesc: unesc, clip: clip, ext: ext, KIND: KIND, made: made, S14: S14, rest: rest, damaged: damaged };
}
