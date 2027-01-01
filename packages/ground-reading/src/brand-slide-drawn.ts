// A slide of a presentation file as a drawing and as values: each of its shapes, pictures, tables and groups, with what its layout, its master, its theme and the file's own
// defaults give it, in the order they are painted. What a thing is stands beside its drawing in plain values (`as`), so the canvas can make it a thing of its own.
// Rules on what a shape is, never on its name or its file. A reader that reads more of a file stands on this one (`Reader.prototype`) and answers where this one has no twin for a thing.
import type { fileOpened, Loose, Mark, Opened, Raw } from './brand-file-opened.ts';
import type { slideParts } from './brand-slide-parts.ts';

// What the canvas answers, each by itself, and the colours, which are never written in a part of the ground.
export interface DrawnAsk {
  n(x: number): string;                              // a number as a drawing writes it
  DASHES: Record<string, number[]>;                  // the patterns of a broken line, by their published names
  preset(kind: string, w: number, h: number, av: Loose): Raw;      // a form of the format drawn in its box: its paths, or nothing where it is not known
  groupIn(box: Loose, frame: Loose): Loose;          // a box led through the frame of a group it stands in
  standIn(): ((font: string) => string) | undefined; // the faces a font is shown in where a device has not got it
  forms(): string[]; presets(): string[]; lines(): string[];      // the canvas's own forms, all it can draw, and which of them are lines
  shaded(): Record<string, [string, number]> | undefined;         // a face lighter or darker: what is laid over it, and how strongly
  BLACK: string; WHITE: string; GLOW: string;        // what a file means where it says no colour: of words, lines and shadows; of a pattern's ground; of a glow
  PLAIN: string;                                     // white as the format writes it
  NAMED: Record<string, string>;                     // the colours the format names by a word
}

export function slideDrawn(file: ReturnType<typeof fileOpened>, parts: ReturnType<typeof slideParts>, ask: DrawnAsk) {
  var A = file.A, P = file.P, R = file.R, PT = file.PT, PRES = file.PRES, parse = file.parse;
  var round = parts.round, int = parts.int, esc = parts.esc, rels = parts.rels, relsOf = parts.relsOf, attr = parts.attr, target = parts.target, first = parts.first, chain = parts.chain, words = parts.words;
  var n = ask.n, preset = ask.preset, groupIn = ask.groupIn, BLACK = ask.BLACK, WHITE = ask.WHITE, GLOW = ask.GLOW;
  // ---- a slide as a drawing
  var PRESET = ask.NAMED;
  var DASH = ask.DASHES;
  var TITLES = ["title", "ctrTitle"], PI = Math.PI;
  function isTitle(k: Raw): boolean { return TITLES.indexOf(k) >= 0; }
  function radians(d: number): number { return d * PI / 180; }
  function mod1(x: number): number { var r = x % 1.0; return r < 0 ? r + 1.0 : r; }
  // a colour made lighter (`tint`: so much of it, the rest white) or darker (`shade`: the rest black) as the format means it: mixed as light is, never as the written figures are
  function mixed(c: number[], v: number, white?: boolean): number[] { return c.map(function (x) { var l = (x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)) * v + (white ? 1 - v : 0); return l <= 0.0031308 ? l * 12.92 : 1.055 * Math.pow(l, 1 / 2.4) - 0.055; }); }
  function toHls(r: number, g: number, b: number): number[] {
    var maxc = Math.max(r, g, b), minc = Math.min(r, g, b), sumc = maxc + minc, rangec = maxc - minc, l = sumc / 2.0, s, h;
    if (minc === maxc) return [0.0, l, 0.0];
    s = l <= 0.5 ? rangec / sumc : rangec / (2.0 - maxc - minc);
    var rc = (maxc - r) / rangec, gc = (maxc - g) / rangec, bc = (maxc - b) / rangec;
    h = r === maxc ? bc - gc : g === maxc ? 2.0 + rc - bc : 4.0 + gc - rc;
    return [mod1(h / 6.0), l, s];
  }
  function fromHls(h: number, l: number, s: number): number[] {
    if (s === 0.0) return [l, l, l];
    var m2 = l <= 0.5 ? l * (1.0 + s) : l + s - (l * s), m1 = 2.0 * l - m2;
    var v = function (hue: Raw) { hue = mod1(hue); if (hue < 1 / 6) return m1 + (m2 - m1) * hue * 6.0; if (hue < 0.5) return m2; if (hue < 2 / 3) return m1 + (m2 - m1) * (2 / 3 - hue) * 6.0; return m1; };
    return [v(h + 1 / 3), v(h), v(h - 1 / 3)];
  }
  // ---- the presentation format's own forms: the adjustments a form carries in the file
  function adjusts(prst: Mark | null): Record<string, number> {
    var out: Raw = {};
    (prst ? prst.findall(A + "avLst/" + A + "gd") : []).forEach(function (gd) {
      var f = (gd.get("fmla") || "").trim().split(/\s+/);
      if (f.length === 2 && f[0] === "val" && /^-?\d+$/.test(f[1])) out[gd.get("name") || ""] = int(f[1]);
    });
    return out;
  }
  function patternMarks(prst: Raw, fg: Raw): string {      // a pattern by its published name, as the few marks it repeats
    var k = String(prst || "").toLowerCase(), pre = function (l: Raw) { return l.some(function (p: Raw) { return k.indexOf(p) === 0; }); }, has = function (p: Raw) { return k.indexOf(p) >= 0; };
    var wd = pre(["lt", "nar"]) ? 0.4 : pre(["dk", "wd"]) ? 1.4 : 0.8;
    var line = function (d: Raw) { return '<path d="' + d + '" fill="none" stroke="' + fg[0] + '" stroke-width="' + n(wd) + '"' + (fg[1] < 1 ? ' stroke-opacity="' + n(fg[1]) + '"' : "") + (pre(["dash"]) ? ' stroke-dasharray="2 2"' : "") + "/>"; };
    var sq = function (x: Raw, y: Raw, z: Raw) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(z) + '" height="' + n(z) + '" fill="' + fg[0] + '"' + (fg[1] < 1 ? ' fill-opacity="' + n(fg[1]) + '"' : "") + "/>"; };
    var dot = function (share: Raw) { return sq((6 - 6 * Math.sqrt(share)) / 2, (6 - 6 * Math.sqrt(share)) / 2, 6 * Math.sqrt(share)); };
    if (k.indexOf("pct") === 0 && /^\d+$/.test(k.slice(3))) return dot(Math.min(90, int(k.slice(3))) / 100);
    if (has("check")) return sq(0, 0, 3) + sq(3, 3, 3);
    if (has("diagcross") || has("dmnd") || has("trellis")) return line("M0 0 L6 6 M6 0 L0 6");
    if (has("cross") || has("grid") || has("plaid") || has("brick")) return line("M0 3 H6 M3 0 V6");
    if (has("dndiag")) return line("M0 0 L6 6 M-1 5 L1 7 M5 -1 L7 1");
    if (has("updiag")) return line("M0 6 L6 0 M-1 1 L1 -1 M5 7 L7 5");
    if (has("horz")) return line("M0 3 H6");
    if (has("vert")) return line("M3 0 V6");
    if (has("wave") || has("zigzag") || has("shingle") || has("weave")) return line("M0 4 L1.5 2 L3 4 L4.5 2 L6 4");
    return dot(0.25);
  }
  function Reader(this: Raw, z: Opened, slide: string, key: string) {
    var c = chain(z, slide), self = this;
    this.z = z; this.key = key; this.lay = c[0]; this.master = c[1]; this.colour = c[2]; this.slide = slide;
    var theme = z.read(target(this.master, first(rels(z.read(relsOf(this.master))).filter(function (r) { return /\/theme$/.test(attr(r, "Type")); }), "theme")));
    var major = /<a:majorFont><a:latin typeface="([^"]+)"/.exec(theme), minor = /<a:minorFont><a:latin typeface="([^"]+)"/.exec(theme);
    this.fonts = { "+mj-lt": major ? major[1] : "", "+mn-lt": minor ? minor[1] : "" };
    var lines = /<a:lnStyleLst>([\s\S]*?)<\/a:lnStyleLst>/.exec(theme);
    this.widths = lines ? (lines[1].match(/<a:ln w="(\d+)"/g) || []).map(function (t) { return int(/(\d+)/.exec(t)![1]); }) : [];
    this.roots = {}; this.rels = {};
    [slide, this.lay, this.master].forEach(function (part) {
      self.roots[part] = z.tree(part);
      var name = relsOf(part), map: Raw = {};
      if (z.has(name)) rels(z.read(name)).forEach(function (r) { map[attr(r, "Id")] = target(part, r); });
      self.rels[part] = map;
    });
    var pres = z.tree(PRES), size = pres.find(P + "sldSz");
    this.w = int(size.get("cx")) / PT; this.h = int(size.get("cy")) / PT;
    this.dflt = pres.find(P + "defaultTextStyle");
    this.defs = []; this.plainForms = []; this.count = 0;
  }
  var RP: Raw = Reader.prototype;
  // what the reading of a whole presentation says beyond a cover's and a closing's (`deckread-slide-whole.ts`): each a question asked where this
  // reader has no twin for a thing; none here
  ["formMore", "photoMore", "fillMore", "lineMore", "seeMore", "cellFill", "cellMore", "runMore", "laid"].forEach(function (k) { RP[k] = function () { return null; }; });
  RP.members = function (this: Raw, g: Raw) { return g.kids; };
  RP.tone = function (this: Raw, node: Raw) {
    if (!node) return null;
    var tag = node.tag.replace(A, ""), hexv = tag === "srgbClr" ? node.get("val") : tag === "schemeClr" ? this.colour[node.get("val")] : tag === "prstClr" ? PRESET[node.get("val")] : tag === "sysClr" ? node.get("lastClr") : null;
    if (!hexv) return null;
    var c = [0, 2, 4].map(function (i) { return parseInt(hexv.slice(i, i + 2), 16) / 255.0; }), alpha = 1.0;
    node.kids.forEach(function (k: Raw) {
      var name = k.tag.replace(A, ""), v = int(k.get("val") || 0) / 100000.0;
      if (name === "alpha") alpha = v;
      else if (name === "lumMod" || name === "lumOff") { var hls = toHls(c[0], c[1], c[2]), ll = Math.min(1.0, Math.max(0.0, name === "lumMod" ? hls[1] * v : hls[1] + v)); c = fromHls(hls[0], ll, hls[2]); }
      else if (name === "shade" || name === "tint") c = mixed(c, v, name === "tint");
    });
    return ["#" + c.map(function (x) { var k = round(Math.min(1.0, Math.max(0.0, x)) * 255); return (k < 16 ? "0" : "") + k.toString(16).toUpperCase(); }).join(""), alpha];
  };
  function firstColour(node: Mark | null): Mark | null {
    if (!node) return null;
    for (var i = 0; i < node.kids.length; i++) if ([A + "srgbClr", A + "schemeClr", A + "prstClr", A + "sysClr"].indexOf(node.kids[i].tag) >= 0) return node.kids[i];
    return null;
  }
  RP.uid = function (this: Raw, kind: Raw) { this.count += 1; return this.key + "-" + kind + this.count; };
  RP.paint = function (this: Raw, node: Raw, flip: Raw) {
    flip = flip || [false, false];
    if (!node) return null;
    var tag = node.tag.replace(A, ""), self = this;
    if (tag === "noFill") return ["none", 1.0];
    if (tag === "solidFill") return this.tone(firstColour(node)) || null;
    if (tag === "gradFill") {
      var stops: Raw = [];
      node.findall(A + "gsLst/" + A + "gs").forEach(function (gs: Raw) { var c = self.tone(firstColour(gs)); if (c) stops.push([int(gs.get("pos") || 0) / 1000.0, c]); });
      if (!stops.length) return null;
      stops = stops.map(function (s: Raw, i: Raw) { return [s, i]; }).sort(function (a: Raw, b: Raw) { return a[0][0] - b[0][0] || a[1] - b[1]; }).map(function (x: Raw) { return x[0]; });
      var body = stops.map(function (s: Raw) { return '<stop offset="' + n(s[0]) + '%" stop-color="' + s[1][0] + '"' + (s[1][1] < 1 ? ' stop-opacity="' + n(s[1][1]) + '"' : "") + "/>"; }).join("");
      var gid = this.uid("g"), lin = node.find(A + "lin");
      if (lin || !node.find(A + "path")) {
        var ang = lin ? radians(int(lin.get("ang") || 0) / 60000.0) : 0.0, dx = Math.cos(ang) / 2, dy = Math.sin(ang) / 2;
        if (flip[0]) dx = -dx;
        if (flip[1]) dy = -dy;
        this.defs.push('<linearGradient id="' + gid + '" x1="' + n(0.5 - dx) + '" y1="' + n(0.5 - dy) + '" x2="' + n(0.5 + dx) + '" y2="' + n(0.5 + dy) + '">' + body + "</linearGradient>");
      } else this.defs.push('<radialGradient id="' + gid + '" cx=".5" cy=".5" r=".71">' + body + "</radialGradient>");
      return ["url(#" + gid + ")", 1.0];
    }
    if (tag === "pattFill") {
      var fg = this.tone(firstColour(node.find(A + "fgClr"))) || [BLACK, 1.0], bg = this.tone(firstColour(node.find(A + "bgClr"))) || [WHITE, 1.0], pid = this.uid("p");
      this.defs.push('<pattern id="' + pid + '" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="' + bg[0] + '"' + (bg[1] < 1 ? ' fill-opacity="' + n(bg[1]) + '"' : "") + "/>" + patternMarks(node.get("prst"), fg) + "</pattern>");
      return ["url(#" + pid + ")", 1.0];
    }
    return null;
  };
  // ---- a shape as one of the page's own kinds: what the reading says of a shape beside its drawing, in plain values, so the canvas can make it a
  // shape, a line, a picture or a text of its own: its form by its own name with its adjustments, its fill (one colour, or a gradient's stops with their
  // places and its angle), its outline (colour, width, dash, the heads of a line), its drop shadow, a picture's part and its cuts. `own`: 1 where the
  // canvas draws all of it; else `why`, what it has no twin for ("form", "fill", "outline", "words", "picture"). Rules on what a shape is, never on its name or its file
  RP.fillOf = function (this: Raw, node: Raw, flip: Raw) {
    if (!node) return null;
    var tag = node.tag.replace(A, ""), self = this;
    if (tag === "noFill") return { none: 1 };
    if (tag === "solidFill") { var c = this.tone(firstColour(node)); return c ? { c: c[0], a: c[1] } : null; }
    if (tag !== "gradFill") return null;
    var stops: Raw = [];
    node.findall(A + "gsLst/" + A + "gs").forEach(function (gs: Raw) { var c = self.tone(firstColour(gs)); if (c) stops.push([int(gs.get("pos") || 0) / 1000.0, c]); });
    if (stops.length < 2 || stops.length > 8) return null;
    stops = stops.map(function (x: Raw, i: Raw) { return [x, i]; }).sort(function (a: Raw, b: Raw) { return a[0][0] - b[0][0] || a[1] - b[1]; }).map(function (x: Raw) { return x[0]; });
    var lin = node.find(A + "lin"), rad = !lin && !!node.find(A + "path"), ang = lin ? int(lin.get("ang") || 0) / 60000.0 : 0;
    if (flip && flip[0]) ang = 180 - ang;
    if (flip && flip[1]) ang = -ang;
    return { gs: stops.map(function (x: Raw) { var o: Raw = { p: round(Math.max(0, Math.min(100, x[0])), 2), c: x[1][0] }; if (x[1][1] < 1) o.a = Math.round((1 - x[1][1]) * 100); return o; }), kind: rad ? "rad" : "lin", ang: round(((ang % 360) + 360) % 360, 2) };
  };
  var OWN_HEADS: Raw = { triangle: "tri", arrow: "arrow", stealth: "stealth", oval: "oval", diamond: "diamond" };
  // a flowchart's process, alternate process, terminator and decision are kinds of the gallery: read as themselves, so a flowchart written back keeps what its boxes mean
  var OWN_FORMS: Raw = { rect: ["rect"], ellipse: ["ellipse"], roundRect: ["roundRect"],
    line: ["line"], straightConnector1: ["line"], bentConnector3: ["elbow"], bentConnector2: ["elbow", null, "hv"], curvedConnector3: ["curve"], curvedConnector2: ["curve", null, "hv"] };
  function ownForm(kind: string, av: Loose): Raw[] | null {                                         // the page's form for a form of the file: [name, adjustments, a line's way], or null
    if (Object.prototype.hasOwnProperty.call(OWN_FORMS, kind)) {
      var f = OWN_FORMS[kind]; if (/Connector3$/.test(kind) && Object.keys(av).some(function (k) { return av[k] !== 50000; })) return null;      // a bend moved off the middle has no twin
      return [f[0], f[1] || (f[0] === "roundRect" ? av : {}), f[2] || ""];
    }
    return (ask.forms() || []).indexOf(kind) >= 0 || ((ask.presets() || []).indexOf(kind) >= 0 && (ask.lines() || []).indexOf(kind) < 0) ? [kind, av, ""] : null;
  }
  RP.shadow = function (this: Raw, pr: Raw) {
    var sh = pr ? pr.find(A + "effectLst/" + A + "outerShdw") : null;
    if (!sh) return "";
    var c = this.tone(firstColour(sh)) || [BLACK, 0.4], dist = int(sh.get("dist") || 0) / PT, ang = radians(int(sh.get("dir") || 0) / 60000.0), fid = this.uid("s");
    this.defs.push('<filter id="' + fid + '" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="' + n(dist * Math.cos(ang)) + '" dy="' + n(dist * Math.sin(ang)) + '" stdDeviation="' + n(int(sh.get("blurRad") || 0) / PT / 2) + '" flood-color="' + c[0] + '" flood-opacity="' + n(c[1]) + '"/></filter>');
    return ' filter="url(#' + fid + ')"';
  };
  RP.outline = function (this: Raw, pr: Raw, w: Raw, h: Raw) {
    var cust = pr ? pr.find(A + "custGeom") : null;
    if (cust) {
      var out: Raw = [];
      cust.findall(A + "pathLst/" + A + "path").forEach(function (path: Raw) {
        var pw = parseFloat(path.get("w") || 0), ph = parseFloat(path.get("h") || 0), sx = pw ? w / pw : 1 / PT, sy = ph ? h / ph : 1 / PT, d: Raw = [], cur = [0.0, 0.0];
        var at = function (pt: Raw) { return [parseFloat(pt.get("x")) * sx, parseFloat(pt.get("y")) * sy]; };
        path.kids.forEach(function (cmd: Raw) {
          var name = cmd.tag.replace(A, ""), pts = cmd.findall(A + "pt").map(at);
          if (name === "moveTo" && pts.length) d.push("M" + n(pts[0][0]) + " " + n(pts[0][1]));
          else if (name === "lnTo" && pts.length) d.push("L" + n(pts[0][0]) + " " + n(pts[0][1]));
          else if (name === "cubicBezTo" && pts.length === 3) d.push("C" + pts.map(function (p: Raw) { return n(p[0]) + " " + n(p[1]); }).join(" "));
          else if (name === "quadBezTo" && pts.length === 2) d.push("Q" + pts.map(function (p: Raw) { return n(p[0]) + " " + n(p[1]); }).join(" "));
          else if (name === "arcTo") {
            var rx = parseFloat(cmd.get("wR")) * sx, ry = parseFloat(cmd.get("hR")) * sy, st = radians(int(cmd.get("stAng")) / 60000.0), sw = radians(int(cmd.get("swAng")) / 60000.0);
            var cx = cur[0] - rx * Math.cos(st), cy = cur[1] - ry * Math.sin(st);
            pts = [[cx + rx * Math.cos(st + sw), cy + ry * Math.sin(st + sw)]];
            d.push("A" + n(rx) + " " + n(ry) + " 0 " + (Math.abs(sw) > PI ? 1 : 0) + " " + (sw > 0 ? 1 : 0) + " " + n(pts[0][0]) + " " + n(pts[0][1]));
          } else if (name === "close") d.push("Z");
          if (pts.length) cur = pts[pts.length - 1];
        });
        var shade = ({ lighten: "lt", lightenLess: "ltl", darken: "dk", darkenLess: "dkl" } as Loose)[path.get("fill")];      // a face of a shape with depth: the format's own lighter or darker path
        out.push(shade ? [d.join(" "), true, path.get("stroke") !== "0", shade] : [d.join(" "), path.get("fill") !== "none", path.get("stroke") !== "0"]);
      });
      return [out, "path"];
    }
    var prst = pr ? pr.find(A + "prstGeom") : null, kind = prst ? prst.get("prst") : "rect";
    if (kind === "ellipse") return [[["M0 " + n(h / 2) + " A" + n(w / 2) + " " + n(h / 2) + " 0 1 1 " + n(w) + " " + n(h / 2) + " A" + n(w / 2) + " " + n(h / 2) + " 0 1 1 0 " + n(h / 2) + " Z", true, true]], "ellipse"];
    if (kind === "roundRect" || kind === "round2SameRect" || kind === "flowChartTerminator" || kind === "flowChartAlternateProcess") {
      var adj = prst ? prst.find(A + "avLst/" + A + "gd") : null;
      var share = kind === "flowChartTerminator" ? 50000 : adj && adj.get("fmla") ? int(adj.get("fmla").trim().split(/\s+/).pop()) : 16667;
      var r = Math.min(w, h) * Math.min(50000, Math.max(0, share)) / 100000.0;
      return [[["M" + n(r) + " 0 H" + n(w - r) + " A" + n(r) + " " + n(r) + " 0 0 1 " + n(w) + " " + n(r) + " V" + n(h - r) + " A" + n(r) + " " + n(r) + " 0 0 1 " + n(w - r) + " " + n(h) +
        " H" + n(r) + " A" + n(r) + " " + n(r) + " 0 0 1 0 " + n(h - r) + " V" + n(r) + " A" + n(r) + " " + n(r) + " 0 0 1 " + n(r) + " 0 Z", true, true]], "round"];
    }
    if (kind === "line" || kind === "straightConnector1") return [[["M0 0 L" + n(w) + " " + n(h), false, true]], "line"];
    var got = kind !== "rect" && kind !== "flowChartProcess" ? preset(kind, w, h, adjusts(prst)) : null;
    if (got) return [got, "path"];
    if (kind !== "rect" && kind !== "flowChartProcess") this.plainForms.push(kind);      // a form this reader does not know: its box
    return [[["M0 0 H" + n(w) + " V" + n(h) + " H0 Z", true, true]], "rect"];
  };
  function place(xfrm: Mark): Raw[] {
    var off = xfrm.find(A + "off"), ext = xfrm.find(A + "ext");
    var x = int(off.get("x")) / PT, y = int(off.get("y")) / PT, w = int(ext.get("cx")) / PT, h = int(ext.get("cy")) / PT, t = "translate(" + n(x) + " " + n(y) + ")";
    var rot = int(xfrm.get("rot") || 0) / 60000.0;
    if (rot) t += " rotate(" + n(rot) + " " + n(w / 2) + " " + n(h / 2) + ")";
    var fh = xfrm.get("flipH") === "1", fv = xfrm.get("flipV") === "1";
    if (fh || fv) t += " translate(" + n(fh ? w : 0) + " " + n(fv ? h : 0) + ") scale(" + (fh ? "-1" : "1") + " " + (fv ? "-1" : "1") + ")";
    return [x, y, w, h, t, rot, [fh, fv]];
  }
  // ---- a member of a group as it stands on the slide: its own place led through each group it stands in, innermost first, by the canvas's one rule;
  // its drawing is made at its own size and drawn as much wider and higher as the groups make it. `via`: the groups' frames, outermost first
  function frameOf(xfrm: Mark): Loose {
    var pl = place(xfrm), ch = xfrm.find(A + "chOff"), ce = xfrm.find(A + "chExt"), has = ch && ce && int(ce.get("cx")) && int(ce.get("cy"));
    return { x: pl[0], y: pl[1], w: pl[2], h: pl[3], rot: pl[5], fh: pl[6][0], fv: pl[6][1], cx: has ? int(ch.get("x")) / PT : pl[0], cy: has ? int(ch.get("y")) / PT : pl[1], cw: has ? int(ce.get("cx")) / PT : pl[2], ch: has ? int(ce.get("cy")) / PT : pl[3] };
  }
  function through(pl: Raw[], via: Loose[]): Raw[] {
    var b: Loose = { x: pl[0], y: pl[1], w: pl[2], h: pl[3], rot: pl[5], fh: pl[6][0], fv: pl[6][1] };
    for (var i = via.length - 1; i >= 0; i--) b = groupIn(b, via[i]);
    var kx = pl[2] > 0 ? b.w / pl[2] : 1, ky = pl[3] > 0 ? b.h / pl[3] : 1, t = "translate(" + n(b.x) + " " + n(b.y) + ")";
    if (b.rot) t += " rotate(" + n(b.rot) + " " + n(b.w / 2) + " " + n(b.h / 2) + ")";
    if (b.fh || b.fv) t += " translate(" + n(b.fh ? b.w : 0) + " " + n(b.fv ? b.h : 0) + ") scale(" + (b.fh ? "-1" : "1") + " " + (b.fv ? "-1" : "1") + ")";
    if (Math.abs(kx - 1) > 1e-6 || Math.abs(ky - 1) > 1e-6) t += " scale(" + n(kx) + " " + n(ky) + ")";
    return [b.x, b.y, b.w, b.h, t, b.rot, [!!b.fh, !!b.fv]];
  }
  RP.levels = function (this: Raw, sp: Raw, twins: Raw, kind: Raw, lvl: Raw) {
    var tag = A + "lvl" + (lvl + 1) + "pPr", out = [];
    [sp].concat(twins).forEach(function (node) { var ls = node ? node.find(P + "txBody/" + A + "lstStyle") : null; if (ls && ls.find(tag)) out.push(ls.find(tag)); });
    if (kind !== null && kind !== undefined) {
      var style = this.roots[this.master].find(P + "txStyles/" + P + (isTitle(kind) ? "titleStyle" : "bodyStyle"));
      if (style && style.find(tag)) out.push(style.find(tag));
    }
    if (this.dflt && this.dflt.find(tag)) out.push(this.dflt.find(tag));
    return out;
  };
  RP.run = function (this: Raw, rpr: Raw, levels: Raw, style: Raw, title: Raw) {
    var ch = (rpr ? [rpr] : []).concat(levels.filter(function (lv: Raw) { return lv.find(A + "defRPr"); }).map(function (lv: Raw) { return lv.find(A + "defRPr"); }));
    var at = function (name: Raw) { for (var i = 0; i < ch.length; i++) if (ch[i].get(name) !== null) return ch[i].get(name); return null; };
    var ref = style ? style.find(A + "fontRef") : null, self = this;
    var colour = rpr && rpr.find(A + "solidFill") ? this.tone(firstColour(rpr.find(A + "solidFill"))) : null;
    if (!colour && ref) colour = this.tone(firstColour(ref));
    for (var i = 0; i < ch.length && !colour; i++) if (ch[i].find(A + "solidFill")) colour = self.tone(firstColour(ch[i].find(A + "solidFill")));
    var font = null;
    for (i = 0; i < ch.length; i++) { var latin = ch[i].find(A + "latin"); if (latin && latin.get("typeface")) { font = latin.get("typeface"); break; } }
    font = font ? (font in this.fonts ? this.fonts[font] : font) : this.fonts[title ? "+mj-lt" : "+mn-lt"];
    var out: Raw = { pt: int(at("sz") || 1800) / 100.0, c: (colour || [BLACK, 1.0])[0], f: font || "" };
    if (colour && colour[1] < 1) out.o = round(colour[1], 3);
    if (at("b") === "1") out.b = 1;
    if (at("i") === "1") out.i = 1;
    if (at("spc") && int(at("spc"))) out.sp = int(at("spc")) / 100.0;
    if (at("cap") === "all") out.cap = 1;
    var sh = rpr ? rpr.find(A + "effectLst/" + A + "outerShdw") : null;
    if (sh) {
      var c = this.tone(firstColour(sh)) || [BLACK, 0.4], dist = int(sh.get("dist") || 0) / PT, ang = radians(int(sh.get("dir") || 0) / 60000.0);
      out.sh = [round(dist * Math.cos(ang), 2), round(dist * Math.sin(ang), 2), round(int(sh.get("blurRad") || 0) / PT, 2), c[0], round(c[1], 2)];
    }
    return out;
  };
  RP.text = function (this: Raw, sp: Raw, twins: Raw, kind: Raw) {
    var body = sp.find(P + "txBody"), self = this;
    if (!body) return null;
    var bodies = [body.find(A + "bodyPr")].concat(twins.map(function (t: Raw) { return t ? t.find(P + "txBody/" + A + "bodyPr") : null; })).filter(Boolean);
    var of = function (name: Raw, otherwise: Raw) { for (var i = 0; i < bodies.length; i++) if (bodies[i].get(name) !== null) return bodies[i].get(name); return otherwise; };
    var style = sp.find(P + "style"), paras: Raw = [], fit = bodies.length ? bodies[0].find(A + "normAutofit") : null;
    var scale = fit ? int(fit.get("fontScale") || 100000) / 100000.0 : 1.0;
    body.findall(A + "p").forEach(function (p: Raw) {
      var ppr = p.find(A + "pPr"), lvl = ppr ? int(ppr.get("lvl") || 0) : 0, levels = self.levels(sp, twins, kind, lvl), mk = (ppr ? [ppr] : []).concat(levels);
      var mark = function (name: string, otherwise?: Raw) { for (var i = 0; i < mk.length; i++) if (mk[i].get(name) !== null) return mk[i].get(name); return otherwise === undefined ? null : otherwise; };
      var runs: Raw = [], line: Raw = { al: ({ ctr: "center", r: "right", just: "justify" } as Loose)[mark("algn")] || "left" };
      var pad = (int(mark("marL", 0)) + int(mark("indent", 0))) / PT;
      if (pad > 0) line.ml = round(pad, 2);
      for (var i = 0; i < mk.length; i++) { var pct = mk[i].find(A + "lnSpc/" + A + "spcPct"); if (pct) { if (int(pct.get("val")) !== 100000) line.ls = int(pct.get("val")) / 100000.0; break; } }
      p.kids.forEach(function (k: Raw) {
        if (k.tag === A + "r") {
          var look = self.run(k.find(A + "rPr"), levels, style, isTitle(kind));
          look.t = k.findall(A + "t").map(function (t: Raw) { return t.text || ""; }).join("");
          look.pt = round(look.pt * scale, 2);
          runs.push(look);
        } else if (k.tag === A + "br" && runs.length) runs[runs.length - 1].t += "\n";
      });
      line.runs = runs;
      var endp = runs.length ? null : p.find(A + "endParaRPr");        // an empty line's own end properties are what words typed there take
      line.look = self.run(endp || null, levels, style, isTitle(kind));        // what a text put here by the page would look like
      line.look.pt = round(line.look.pt * scale, 2);
      var fr = p.find(A + "r/" + A + "rPr"); if (!fr) fr = p.find(A + "endParaRPr");
      if (fr && fr.get("sz")) line.look.pt = round(int(fr.get("sz")) / 100.0 * scale, 2);
      paras.push(line);
    });
    var any = paras.some(function (l: Raw) { return l.runs.some(function (r: Raw) { return r.t.trim(); }); });
    var warp = bodies.length && bodies[0].find(A + "prstTxWarp") ? bodies[0].find(A + "prstTxWarp").get("prst") : "";
    // how its words fit their box: the first of the chain that says it; none when none says
    var auto = "none"; for (var bi = 0; bi < bodies.length; bi++) { if (bodies[bi].find(A + "normAutofit")) { auto = "shrink"; break; } if (bodies[bi].find(A + "spAutoFit")) { auto = "grow"; break; } if (bodies[bi].find(A + "noAutofit")) break; }
    return { paras: paras, words: any, ins: [["lIns", 91440], ["tIns", 45720], ["rIns", 91440], ["bIns", 45720]].map(function (q) { return int(of(q[0], q[1])) / PT; }),
      anchor: of("anchor", "t"), wrap: of("wrap", "square") !== "none", warp: warp, fit: auto };
  };
  // the curves a file's words may follow that the page draws as its own
  var WARP: Raw = { textArchUp: "arch", textArchDown: "archdn", textCircle: "circle" };
  function oneLook(wd: Loose): boolean {                                             // every run of its words in one look, its paragraphs alike
    var rs: Raw = []; wd.paras.forEach(function (l: Raw) { l.runs.forEach(function (r: Raw) { if (r.t.trim()) rs.push(r); }); });
    var lk = function (r: Raw) { return [r.f, r.pt, r.c, r.b || 0, r.i || 0, r.sp || 0, r.cap || 0, r.o || 1].join("|"); };
    return !!rs.length && rs.every(function (r: Raw) { return lk(r) === lk(rs[0]); }) && wd.paras.every(function (l: Raw) { return !l.ml && (l.al || "left") === (wd.paras[0].al || "left"); });
  }
  var FILLS = ["noFill", "solidFill", "gradFill", "blipFill", "pattFill", "grpFill"].map(function (t) { return A + t; });
  RP.shape = function (this: Raw, sp: Raw, twins: Raw, kind: Raw, isTop: Raw, role: Raw, inherit: Raw, part: Raw, via: Raw) {
    twins = (twins || []).slice(); kind = kind === undefined ? null : kind; isTop = isTop === undefined ? true : isTop; role = role || "";
    var self = this, prs = [sp].concat(twins).filter(function (node) { return node && node.find(P + "spPr"); }).map(function (node) { return node.find(P + "spPr"); });
    var xfrm = null; for (var i = 0; i < prs.length; i++) if (prs[i].find(A + "xfrm")) { xfrm = prs[i].find(A + "xfrm"); break; }
    if (!xfrm || !xfrm.find(A + "off")) return ["", null, null];
    var pl = place(xfrm), x = pl[0], y = pl[1], w = pl[2], h = pl[3], t = pl[4], rot = pl[5], flip = pl[6];
    var on = via ? through(pl, via) : null, X = on ? on[0] : x, Y = on ? on[1] : y, W = on ? on[2] : w, H = on ? on[3] : h, ROT = on ? on[5] : rot;      // where it stands on the slide
    if (on) t = on[4];
    var pr = prs.length ? prs[0] : null, style = sp.find(P + "style");
    var geom = pr; for (i = 0; i < prs.length; i++) if (prs[i].find(A + "custGeom") || prs[i].find(A + "prstGeom")) { geom = prs[i]; break; }
    var ol = this.outline(geom, w, h), paths = ol[0], form = ol[1], fill: Raw = null, photo = null, fillNode = null, strokeNode = null;
    for (i = 0; i < prs.length && !fill; i++) {
      for (var j = 0; j < prs[i].kids.length; j++) {
        var k = prs[i].kids[j];
        if (FILLS.indexOf(k.tag) >= 0) {
          if (k.tag === A + "blipFill") { photo = this.blip(k, part); if (photo) photo.push(k.get("rotWithShape") === "0" || k.get("rotWithShape") === "false"); }      // a picture that fills the form: cut to it (and whether it stays upright as the form turns)
          fillNode = k; fill = (k.tag === A + "grpFill" ? inherit : this.paint(k, flip)) || ["none", 1.0]; break;
        }
      }
    }
    if (!fill && style && style.find(A + "fillRef") && int(style.find(A + "fillRef").get("idx") || 0) > 0) fill = this.tone(firstColour(style.find(A + "fillRef")));
    fill = fill || ["none", 1.0];
    var ln = null; for (i = 0; i < prs.length; i++) if (prs[i].find(A + "ln")) { ln = prs[i].find(A + "ln"); break; }
    var stroke = null, width = 0.0;
    if (ln) {
      for (j = 0; j < ln.kids.length; j++) if ([A + "noFill", A + "solidFill", A + "gradFill"].indexOf(ln.kids[j].tag) >= 0) { strokeNode = ln.kids[j]; stroke = this.paint(ln.kids[j]) || ["none", 1.0]; break; }
      width = int(ln.get("w") || 9525) / PT;
    }
    if (!stroke && style && style.find(A + "lnRef") && int(style.find(A + "lnRef").get("idx") || 0) > 0) {
      stroke = this.tone(firstColour(style.find(A + "lnRef")));
      var idx = int(style.find(A + "lnRef").get("idx"));
      if (!ln || ln.get("w") === null) width = (idx - 1 < this.widths.length ? this.widths[idx - 1] : 9525 * idx) / PT;
    }
    stroke = stroke || ["none", 1.0];
    var line = "";
    if (stroke[0] !== "none" && width > 0) {
      line = ' stroke="' + stroke[0] + '" stroke-width="' + n(width) + '"' + (stroke[1] < 1 ? ' stroke-opacity="' + n(stroke[1]) + '"' : "");
      var dash = ln && ln.find(A + "prstDash") ? DASH[ln.find(A + "prstDash").get("val")] : null;
      if (dash) line += ' stroke-dasharray="' + dash.map(function (v) { return n(v * width); }).join(" ") + '"';
      else if (ln && (ln.get("cap") === "rnd" || ln.get("cap") === "sq")) line += ' stroke-linecap="' + (ln.get("cap") === "rnd" ? "round" : "square") + '"';
    }
    var wd = this.text(sp, twins, kind), out = "";
    if (photo) {
      var cid = this.uid("c");
      this.defs.push('<clipPath id="' + cid + '">' + paths.filter(function (pth: Raw) { return pth[0] && pth[1]; }).map(function (pth: Raw) { return '<path d="' + pth[0] + '"' + ((pth[0].match(/M/g) || []).length > 1 ? ' clip-rule="evenodd"' : "") + "/>"; }).join("") + "</clipPath>");
      var fw = w / Math.max(0.01, 1 - photo[1][0] - photo[1][2]), fh = h / Math.max(0.01, 1 - photo[1][1] - photo[1][3]);
      // a picture that does not turn with its form stands upright in the
      // form's box, turned back round its middle inside the cut, which turns with the form (one flip of the form turns it the other way)
      // the picture then fills the upright box round the turned form (as wide and high as the form stands on the slide), centred on it
      // inside a turned group it is the whole turn on the slide that it stays upright against, and the flips it stands with there
      var upR = on ? ROT : rot, upF = on ? on[6] : flip, up = photo[2] && upR ? ' transform="rotate(' + n(upF[0] !== upF[1] ? upR : -upR) + " " + n(w / 2) + " " + n(h / 2) + ')"' : "", bx = 0, by = 0;
      if (up) {
        var ca = Math.abs(Math.cos(upR * PI / 180)), sa = Math.abs(Math.sin(upR * PI / 180)), bw = w * ca + h * sa, bh = w * sa + h * ca;
        bx = (w - bw) / 2; by = (h - bh) / 2; fw = bw / Math.max(0.01, 1 - photo[1][0] - photo[1][2]); fh = bh / Math.max(0.01, 1 - photo[1][1] - photo[1][3]);
      }
      var img = '<image data-part="' + esc(photo[0]) + '"' + (this.ids ? ' data-fr="' + (up ? n(bx) + " " + n(by) + " " + n(bw!) + " " + n(bh!) : "0 0 " + n(w) + " " + n(h)) + '"' : "") + ' x="' + n(bx - photo[1][0] * fw) + '" y="' + n(by - photo[1][1] * fh) + '" width="' + n(fw) + '" height="' + n(fh) + '" preserveAspectRatio="none"';      // `data-fr`: the frame the picture fills, for a picture put in its place
      out += up ? '<g clip-path="url(#' + cid + ')">' + img + up + "/></g>" : img + ' clip-path="url(#' + cid + ')"/>';
    }
    if (fill[0] !== "none" || line || (role && fill[0] !== "none")) {
      var dbl = ln && ln.get("cmpd") === "dbl" && form === "ellipse" && line && fill[0] === "none";
      paths.forEach(function (pth: Raw) {
        var d = pth[0]; if (!d) return;
        var f = pth[1] ? fill : ["none", 1.0];
        if (f[0] === "none" && !(line && pth[2])) return;
        if (dbl) {                                             // a double outline: two thin rings a third of the width each
          var third = width / 3;
          [third, -third].forEach(function (grow) {
            out += '<ellipse cx="' + n(w / 2) + '" cy="' + n(h / 2) + '" rx="' + n(w / 2 + grow) + '" ry="' + n(h / 2 + grow) + '" fill="none"' + line.split('stroke-width="' + n(width) + '"').join('stroke-width="' + n(third) + '"') + "/>";
          });
          return;
        }
        out += '<path d="' + d + '" fill="' + f[0] + '"' + (f[1] < 1 && f[0] !== "none" ? ' fill-opacity="' + n(f[1]) + '"' : "") + ((d.match(/M/g) || []).length > 1 ? ' fill-rule="evenodd"' : "") + (pth[2] ? line : "") + "/>";
        var SHD = pth[3] && ask.shaded() ? ask.shaded()![pth[3]] : null;
        if (SHD && f[0] !== "none") out += '<path d="' + d + '" fill="' + SHD[0] + '" fill-opacity="' + n(SHD[1] * f[1]) + '"/>';      // laid over it at the format's two strengths, as the faces of a shape with depth are
      });
    }
    var note: Raw = null;
    if (wd && (wd.words || role)) {
      var ownWarp = !!(this.ids && wd.warp && WARP[wd.warp] && oneLook(wd));      // words on a curve the page draws: a text of the page, not a drawing
      if ((wd.warp && !ownWarp) || !isTop) out += wd.warp ? this.curved(wd, w, h) : this.lines(wd, w, h);
      else {
        note = { x: round(X, 2), y: round(Y, 2), w: round(W, 2), h: round(H, 2), ins: wd.ins.map(function (v: Raw) { return round(v, 2); }), anchor: wd.anchor, wrap: wd.wrap, paras: wd.paras };
        if (ROT) note.rot = round(ROT, 2);
        if (this.ids && part === this.slide) note.fit = wd.fit;      // a slide of its own: how its words fit their box, kept when it is made editable
      }
    }
    if (out) out = '<g transform="' + t + '"' + this.shadow(pr) + ">" + out + "</g>";
    var mask = form === "rect" && !(wd && wd.words) && fill[1] >= 1 && !line && fill[0].charAt(0) === "#" ? fill[0] : "";
    // what it is and how it is painted, for the page that makes it a thing of its own: a line, a picture in a form or
    // a shape; its one fill colour and its outline where it has them
    var as: Raw = { k: photo ? "pic" : sp.tag === P + "cxnSp" || form === "line" || /Connector\d$/.test(form || "") ? "line" : "shape" };
    if (!photo && fill[0].charAt(0) === "#") { as.fill = fill[0]; if (fill[1] < 1) as.fa = Math.round((1 - fill[1]) * 100); } else if (!photo && fill[0] !== "none") as.grad = 1;
    if (line && stroke[0].charAt(0) === "#") { as.ln = stroke[0]; as.lw = round(width, 2); }
    if (this.ids) {                                                    // as one of the page's own kinds
      var why = "", pg = geom ? geom.find(A + "prstGeom") : null, cg = geom ? geom.find(A + "custGeom") : null, of = cg ? null : ownForm(pg ? pg.get("prst") : "rect", adjusts(pg)), FL = on ? on[6] : flip;
      if (!of) of = this.formMore(cg, pg, w, h, as);
      if (!of) why = "form";
      else { as.p = of[0]; if (Object.keys(of[1]).length) as.av = of[1]; if (of[2]) as.way = of[2]; if (/^(line|elbow|curve)$/.test(of[0])) as.k = "line"; }
      if (FL[0]) as.fh = 1; if (FL[1]) as.fv = 1;
      if (photo && this.photoMore(photo, of, as, { words: !!(wd && wd.words), line: !!line, up: !!(photo[2] && (on ? ROT : rot)), node: fillNode })) {}
      else if (photo) {
        if (!of || of[0] !== "rect" || (wd && wd.words) || line || (photo[2] && (on ? ROT : rot)) || photo[1].some(function (v: Raw) { return v < -4; })) why = why || "picture";
        else { as.part = photo[0]; as.crop = photo[1].map(function (v: Raw) { return round(Math.max(-4, Math.min(0.95, v)), 4); }); }      // a cut below nothing: the picture fitted inside its frame
      } else if (as.k !== "line") {
        var fo = fillNode && fillNode.tag !== A + "grpFill" ? this.fillOf(fillNode, flip) : null;
        if (fo && fo.gs) { as.gs = fo.gs; as.gk = fo.kind; if (fo.kind === "lin") as.ga = fo.ang; }
        else if (fill[0] !== "none" && fill[0].charAt(0) !== "#" && !this.fillMore(fillNode, as)) why = why || "fill";      // a pattern, or a fill this reader does not say in values
      }
      if (line) {
        if (stroke[0].charAt(0) !== "#") { if (!this.lineMore(strokeNode, as, width)) why = why || "outline"; }
        else if (stroke[1] < 0.95 && !this.seeMore(as, stroke[1])) { if (as.k === "line" || (!photo && fill[0] === "none" && !(wd && wd.words))) as.la = Math.round(stroke[1] * 100); else why = why || "outline"; }      // a see-through outline: the whole thing's strength where the outline is all it draws
        var cm = ln ? ln.get("cmpd") || "" : ""; if (/^(dbl|thickThin|thinThick|tri)$/.test(cm)) as.cmpd = cm;      // a double or triple outline, as a value
        var dv = ln && ln.find(A + "prstDash") ? ln.find(A + "prstDash").get("val") || "" : ln && ln.find(A + "custDash") ? "dash" : "";
        if (dv && dv !== "solid") { as.ld = /dot/i.test(dv) && !/dash/i.test(dv) ? "dot" : "dash"; if (Object.prototype.hasOwnProperty.call(DASH, dv)) as.dp = dv; }      // its exact preset
        if (ln && (ln.get("cap") === "rnd" || ln.get("cap") === "sq")) as.cap = ln.get("cap");
        if (as.k === "line" && sp.tag === P + "cxnSp") {                // the things its ends are joined to in the file
          var cx = sp.find(P + "nvCxnSpPr/" + P + "cNvCxnSpPr"), c1 = cx ? cx.find(A + "stCxn") : null, c2 = cx ? cx.find(A + "endCxn") : null;
          if (c1 && /^\d{1,9}$/.test(c1.get("id") || "")) as.j1 = c1.get("id"); if (c2 && /^\d{1,9}$/.test(c2.get("id") || "")) as.j2 = c2.get("id");
        }
        if (as.k === "line" && ln) { var he = ln.find(A + "headEnd"), te = ln.find(A + "tailEnd"); if (he && OWN_HEADS[he.get("type")]) as.a1 = OWN_HEADS[he.get("type")]; if (te && OWN_HEADS[te.get("type")]) as.a2 = OWN_HEADS[te.get("type")]; }
      } else if (as.k === "line") why = why || "outline";              // a line with nothing to draw it
      // words on a curve the page draws, and whether every run of its words wears one look (the page's shape holds
      // its words in one look): a curve the page has no twin for, or one in more than one look, stays drawn from its file
      if (wd && wd.words) {
        if (oneLook(wd)) as.one = 1;
        if (wd.warp && WARP[wd.warp] && as.one) as.warp = WARP[wd.warp];
        else if (wd.warp) why = why || "words";
      }
      this.fxOf(pr, as);
      if (why) as.why = why; else as.own = 1;
    }
    return [out, note, { box: [X, Y, X + W, Y + H], mask: on ? "" : mask, rot: ROT, as: as }];
  };
  RP.fxOf = function (this: Raw, pr: Raw, as: Raw) {                                        // a thing's effects, as values
    var osh = pr ? pr.find(A + "effectLst/" + A + "outerShdw") : null;
    var ish = pr ? pr.find(A + "effectLst/" + A + "innerShdw") : null, sft = pr ? pr.find(A + "effectLst/" + A + "softEdge") : null;      // an inner shadow and soft edges, as values
    if (ish) { var ic = this.tone(firstColour(ish)) || [BLACK, 0.4], idd = int(ish.get("dist") || 0) / PT, ia = radians(int(ish.get("dir") || 0) / 60000.0); as.ix = [round(idd * Math.cos(ia), 2), round(idd * Math.sin(ia), 2), round(int(ish.get("blurRad") || 0) / PT / 2, 2), ic[0], Math.round(ic[1] * 100)]; }
    if (sft && int(sft.get("rad") || 0) > 0) as.soft = round(int(sft.get("rad")) / PT, 2);
    var glw = pr ? pr.find(A + "effectLst/" + A + "glow") : null;      // a glow, as values
    if (glw && int(glw.get("rad") || 0) > 0) { var gc = this.tone(firstColour(glw)) || [GLOW, 0.6]; as.gl = [round(int(glw.get("rad")) / PT, 2), gc[0], Math.round(gc[1] * 100)]; }
    if (osh) { var oc = this.tone(firstColour(osh)) || [BLACK, 0.4], od = int(osh.get("dist") || 0) / PT, oa = radians(int(osh.get("dir") || 0) / 60000.0); as.fx = [round(od * Math.cos(oa), 2), round(od * Math.sin(oa), 2), round(int(osh.get("blurRad") || 0) / PT / 2, 2), oc[0], Math.round(oc[1] * 100)]; }      // its blur as the page draws a drop shadow's (half the file's radius: as this reader's own drawing has it)
  };
  function upper(c: string): boolean { return c.toUpperCase() === c && c.toLowerCase() !== c; }
  function advance(text: string, look: Loose): number {
    var em = 0; for (var i = 0; i < text.length; i++) { var c = text.charAt(i); em += c === " " ? 0.26 : upper(c) ? 0.64 : 0.5; }
    em *= look.b ? 1.06 : 1.0;
    return em + text.length * (look.sp || 0) / look.pt;
  }
  function styleOf(look: Loose, size?: number): string {
    return 'font-family="' + esc((look.f ? "'" + look.f + "', " : "") + (ask.standIn() ? ask.standIn()!(look.f) : "Arial, Helvetica, sans-serif")) + '" font-size="' + n(size || look.pt) + '" fill="' + look.c + '"' +
      ("o" in look ? ' fill-opacity="' + n(look.o) + '"' : "") + (look.b ? ' font-weight="700"' : "") + (look.i ? ' font-style="italic"' : "");
  }
  RP.curved = function (this: Raw, wd: Raw, w: Raw, h: Raw) {
    var runs: Raw = []; wd.paras.forEach(function (l: Raw) { l.runs.forEach(function (r: Raw) { if (r.t) runs.push(r); }); });
    if (!runs.length) return "";
    var text = runs.map(function (r: Raw) { return r.t; }).join(""), look = runs[0], lk: Raw = {}; Object.keys(look).forEach(function (k) { lk[k] = look[k]; }); lk.sp = 0;
    var ems = advance(text, lk), r0 = Math.min(w, h) / 2, size = 0.94 * 2 * PI * r0 / (ems + 2 * PI * 0.74), rb = r0 - size * 0.74, pid = this.uid("t"), k = w ? h / w : 1;
    this.defs.push('<path id="' + pid + '" d="M' + n(w / 2 - rb) + " " + n(h / 2) + " A" + n(rb) + " " + n(rb * k) + " 0 1 1 " + n(w / 2 + rb) + " " + n(h / 2) + " A" + n(rb) + " " + n(rb * k) + " 0 1 1 " + n(w / 2 - rb) + " " + n(h / 2) + '"/>');
    return "<text " + styleOf(look, size) + ' xml:space="preserve"><textPath href="#' + pid + '" textLength="' + n(2 * PI * rb * 0.995) + '" lengthAdjust="spacing">' + esc(text) + "</textPath></text>";
  };
  RP.lines = function (this: Raw, wd: Raw, w: Raw, h: Raw) {
    var rows: Raw = [];
    wd.paras.forEach(function (l: Raw) { var rs = l.runs.filter(function (r: Raw) { return r.t; }); if (rs.length) rows.push([l, rs]); });
    if (!rows.length) return "";
    var heights = rows.map(function (q: Raw) { return Math.max.apply(null, q[1].map(function (r: Raw) { return r.pt; })) * 1.2 * (q[0].ls || 1); });
    var total = heights.reduce(function (a: Raw, b: Raw) { return a + b; }, 0), ins = wd.ins, y = wd.anchor === "t" ? ins[1] : wd.anchor === "b" ? h - ins[3] - total : (h - total) / 2, out = "";
    rows.forEach(function (q: Raw, i: Raw) {
      var l = q[0], al = l.al === "center" ? ["middle", w / 2] : l.al === "right" ? ["end", w - ins[2]] : ["start", ins[0] + (l.ml || 0)];
      var spans = q[1].map(function (r: Raw) { return "<tspan " + styleOf(r) + ">" + esc(r.t.split("\n").join(" ")) + "</tspan>"; }).join("");
      out += '<text x="' + n(al[1]) + '" y="' + n(y + heights[i] * 0.8) + '" text-anchor="' + al[0] + '" xml:space="preserve">' + spans + "</text>";
      y += heights[i];
    });
    return out;
  };
  RP.blip = function (this: Raw, node: Raw, part: Raw) {                                 // the picture a blipFill shows and its cuts, or null
    if (part === undefined || part === null || !Object.prototype.hasOwnProperty.call(this.rels, part)) return null;
    var self = this, ids = node.iter().map(function (b: Raw) { return b.get(R + "embed"); }).filter(Boolean);
    var files = ids.filter(function (i: Raw) { return self.rels[part][i]; }).map(function (i: Raw) { return self.rels[part][i]; });
    var svg = files.filter(function (f: Raw) { return /\.svg$/i.test(f); }); if (svg.length) files = svg;
    if (!files.length) return null;
    var src = node.find(A + "srcRect");
    return [files[0], src ? ["l", "t", "r", "b"].map(function (k) { return int(src.get(k) || 0) / 100000.0; }) : [0, 0, 0, 0]];
  };
  // a table: its cells, their fills and borders, and their words, by the table's own style
  RP.tstyle = function (this: Raw, sid: Raw) {
    if (!sid || !this.z.has("ppt/tableStyles.xml")) return null;
    var all = parse(this.z.read("ppt/tableStyles.xml")).iter(A + "tblStyle");
    for (var i = 0; i < all.length; i++) if (all[i].get("styleId") === sid) return all[i];
    return null;
  };
  RP.edge = function (this: Raw, ln: Raw) {
    if (!ln) return null;
    if (ln.tag === A + "lnRef") {
      var c = this.tone(firstColour(ln)), idx = int(ln.get("idx") || 0);
      return c && idx > 0 ? [c[0], (0 < idx && idx <= this.widths.length ? this.widths[idx - 1] : 9525 * Math.max(1, idx)) / PT] : null;
    }
    if (ln.find(A + "noFill")) return null;
    var cl = this.tone(firstColour(ln.find(A + "solidFill")));
    return cl ? [cl[0], int(ln.get("w") || 12700) / PT] : null;
  };
  RP.table = function (this: Raw, frame: Raw, part: Raw) {
    var self = this, gd = frame.find(A + "graphic/" + A + "graphicData"), uri = gd ? gd.get("uri") || "" : "", tbl = gd ? gd.find(A + "tbl") : null, xfrm = frame.find(P + "xfrm");
    if (!tbl || !xfrm || !xfrm.find(A + "off")) { this.plainForms.push(uri.indexOf("/chart") >= 0 ? "a chart" : uri.indexOf("/diagram") >= 0 ? "a diagram" : "an object"); return ["", null]; }
    var pl = place(xfrm), x = pl[0], y = pl[1], w = pl[2], h = pl[3], t = pl[4];
    var cols = tbl.findall(A + "tblGrid/" + A + "gridCol").map(function (c: Raw) { return int(c.get("w") || 0) / PT; }), rows = tbl.findall(A + "tr");
    var hs = rows.map(function (r: Raw) { return int(r.get("h") || 0) / PT; }), pr = tbl.find(A + "tblPr");
    var on = function (k: Raw) { return !!pr && (pr.get(k) === "1" || pr.get(k) === "true"); };
    var sid = pr ? pr.find(A + "tableStyleId") : null, style = this.tstyle(sid ? (sid.text || "").trim() : "");
    var nr = rows.length, nc = cols.length, out = "", words = "";
    // the table said as values, for a slide made from the file: each cell's words, its one look, its fill, its four edges,
    // its span; the columns' widths and the rows' heights in inches, the cells' margins. Each cell says all it shows, so no switch is on
    var tv: Raw = this.ids ? { cw: cols.map(function (v: Raw) { return round(v / 72, 2); }), rh: hs.map(function (v: Raw) { return round(v / 72, 2); }), rows: rows.map(function () { var r = []; for (var c0 = 0; c0 < nc; c0++) r.push({ t: "" }); return r; }) } : null;
    var sum = function (l: Raw, a: Raw, b: Raw) { var s = 0; for (var i = a; i < Math.min(b, l.length); i++) s += l[i]; return s; };
    rows.forEach(function (row: Raw, ri: Raw) {
      var ci = 0, tcs = row.findall(A + "tc");
      for (var q = 0; q < tcs.length; q++) {
        var tc = tcs[q];
        if (ci >= nc) break;
        var span = int(tc.get("gridSpan") || 1), down = int(tc.get("rowSpan") || 1);
        if (["1", "true"].indexOf(tc.get("hMerge")) >= 0 || ["1", "true"].indexOf(tc.get("vMerge")) >= 0) { ci += 1; continue; }
        var lastC = Math.min(nc, ci + span) - 1, lastR = Math.min(nr, ri + down) - 1;
        var cx = sum(cols, 0, ci), cy = sum(hs, 0, ri), cw = sum(cols, ci, lastC + 1), ch = sum(hs, ri, lastR + 1);
        var body = ri - (on("firstRow") ? 1 : 0), bc = ci - (on("firstCol") ? 1 : 0), parts = [["wholeTbl", "t"]];
        if (on("bandRow") && body >= 0 && body % 2 === 0 && !(on("lastRow") && lastR === nr - 1)) parts.push(["band1H", "r"]);
        if (on("bandCol") && bc % 2 === 0 && bc >= 0) parts.push(["band1V", "c"]);
        if (on("firstCol") && ci === 0) parts.push(["firstCol", "c"]);
        if (on("lastCol") && lastC === nc - 1) parts.push(["lastCol", "c"]);
        if (on("firstRow") && ri === 0) parts.push(["firstRow", "r"]);
        if (on("lastRow") && lastR === nr - 1) parts.push(["lastRow", "r"]);
        var nodes = style ? parts.map(function (p) { return [style.find(A + p[0]), p[1]]; }).filter(function (p) { return p[0]; }) : [];
        var tcpr = tc.find(A + "tcPr"), fill = null, i;
        var kids = tcpr ? tcpr.kids : [];
        for (i = 0; i < kids.length; i++) if ([A + "noFill", A + "solidFill", A + "gradFill", A + "pattFill"].indexOf(kids[i].tag) >= 0) { fill = self.paint(kids[i]) || ["none", 1.0]; break; }
        if (!fill) nodes.forEach(function (p) {
          var f = p[0].find(A + "tcStyle/" + A + "fill"), got = null, fk = f ? f.kids : [];
          for (var j = 0; j < fk.length; j++) if ([A + "solidFill", A + "gradFill", A + "noFill", A + "pattFill"].indexOf(fk[j].tag) >= 0) { got = self.paint(fk[j]); break; }
          var ref = p[0].find(A + "tcStyle/" + A + "fillRef");
          got = got || (ref ? self.tone(firstColour(ref)) : null);
          if (got) fill = got;
        });
        var cv0 = tv ? tv.rows[ri][ci] : null; if (cv0) { if (span > 1) cv0.cs = span; if (down > 1) cv0.rs = down; cv0.f = {}; cv0.bd = { t: 0, r: 0, b: 0, l: 0 }; if (fill && fill[0].charAt(0) === "#" && fill[1] >= 0.99) cv0.f.fill = fill[0]; else if (fill && fill[0] !== "none" && !self.cellFill(cv0.f, fill, tcpr, nodes)) tv.odd = 1; }
        if (fill && fill[0] !== "none") out += '<rect x="' + n(cx) + '" y="' + n(cy) + '" width="' + n(cw) + '" height="' + n(ch) + '" fill="' + fill[0] + '"' + (fill[1] < 1 ? ' fill-opacity="' + n(fill[1]) + '"' : "") + "/>";
        ([["T", "lnT", cx, cy, cx + cw, cy], ["B", "lnB", cx, cy + ch, cx + cw, cy + ch], ["L", "lnL", cx, cy, cx, cy + ch], ["R", "lnR", cx + cw, cy, cx + cw, cy + ch]] as Raw[][]).forEach(function (e) {
          var side = e[0], mine = tcpr ? tcpr.find(A + e[1]) : null, got = mine ? self.edge(mine) : null;
          if (!mine) nodes.forEach(function (p) {
            var outer = ({ T: ri === 0, B: lastR === nr - 1, L: ci === 0, R: lastC === nc - 1 } as Loose)[side], name;
            if (side === "T" || side === "B") name = outer || p[1] === "r" ? ({ T: "top", B: "bottom" } as Loose)[side] : "insideH";
            else name = outer || p[1] === "c" ? ({ L: "left", R: "right" } as Loose)[side] : "insideV";
            var ed = p[0].find(A + "tcStyle/" + A + "tcBdr/" + A + name);
            if (ed) got = self.edge(ed.find(A + "ln") ? ed.find(A + "ln") : ed.find(A + "lnRef"));
          });
          if (got && cv0) cv0.bd[({ T: "t", B: "b", L: "l", R: "r" } as Loose)[side]] = { c: got[0], w: round(Math.max(0.25, Math.min(6, got[1])), 2) };
          if (got) out += '<path d="M' + n(e[2]) + " " + n(e[3]) + " L" + n(e[4]) + " " + n(e[5]) + '" stroke="' + got[0] + '" stroke-width="' + n(got[1]) + '"/>';
        });
        var tx: Raw = null;
        nodes.forEach(function (p) {
          var ts = p[0].find(A + "tcTxStyle");
          if (ts) {
            var c = self.tone(firstColour(ts) !== null ? firstColour(ts) : firstColour(ts.find(A + "fontRef")));
            tx = { c: c ? c[0] : (tx || {}).c, b: ts.get("b") === "on" || (ts.get("b") !== "off" && !!(tx || {}).b) };
          }
        });
        var paras = tc.findall(A + "txBody/" + A + "p").map(function (p: Raw) {
          var ppr = p.find(A + "pPr"), lv = self.levels(null, [], null, ppr && /^\d$/.test(ppr.get("lvl") || "") ? int(ppr.get("lvl")) : 0);
          var line: Raw = { al: ({ ctr: "center", r: "right", just: "justify" } as Loose)[ppr ? ppr.get("algn") : null] || "left" };
          function lookOf(rpr: Raw) {
            var look = self.run(rpr, lv, null, false);
            if (tx && tx.c && (!rpr || !rpr.find(A + "solidFill"))) { look.c = tx.c; delete look.o; }
            if (tx && tx.b && (!rpr || rpr.get("b") === null)) look.b = 1;
            return look;
          }
          line.runs = p.findall(A + "r").map(function (r: Raw) {
            var look = lookOf(r.find(A + "rPr"));
            look.t = r.findall(A + "t").map(function (e: Raw) { return e.text || ""; }).join("");
            return look;
          });
          if (!line.runs.length) line.none = lookOf(p.find(A + "endParaRPr") || null);      // what words typed into it would look like (a whole presentation's cell keeps it: `cellMore`)
          return line;
        });
        var mar = function (k: Raw, d: Raw) { return tcpr && tcpr.get(k) && /^\d+$/.test(tcpr.get(k)) ? int(tcpr.get(k)) / PT : d / PT; };
        if (cv0) {                                                   // its words and their one look (the first run's), its alignment and anchor
          var rs0: Raw = [], fr0: Raw = null; paras.forEach(function (pl: Raw) { (pl.runs || []).forEach(function (r: Raw) { if (!fr0 && r.t) fr0 = r; }); });
          cv0.t = paras.map(function (pl: Raw) { return (pl.runs || []).map(function (r: Raw) { return r.t; }).join(""); }).join("\n");
          if (fr0) { if (typeof fr0.pt === "number") cv0.f.pt = round(fr0.pt, 2); if (fr0.c && /^#[0-9A-F]{6}$/i.test(fr0.c)) cv0.f.c = fr0.c.toUpperCase(); if (fr0.b) cv0.f.b = 1; if (fr0.i) cv0.f.i = 1; if (fr0.f) cv0.f.font = fr0.f; }
          paras.forEach(function (pl: Raw, pi: Raw) {                            // a word of another look than the first: the cell's runs
            if (pi) rs0.push({ t: "\n" });
            (pl.runs || []).forEach(function (r: Raw) { if (!r.t) return; var x: Raw = { t: r.t }; if (fr0 && !!r.b !== !!fr0.b) x.b = r.b ? 1 : 0; if (fr0 && !!r.i !== !!fr0.i) x.i = r.i ? 1 : 0; if (r.c && /^#[0-9A-F]{6}$/i.test(r.c) && fr0 && r.c !== fr0.c) x.c = r.c.toUpperCase(); if (typeof r.pt === "number" && fr0 && r.pt !== fr0.pt) x.sz = round(r.pt, 2); if (r.f && fr0 && r.f !== fr0.f) x.f = r.f; self.runMore(x, r); rs0.push(x); });
          });
          if (rs0.some(function (r: Raw) { return Object.keys(r).length > 1; })) cv0.runs = rs0; if (paras[0] && paras[0].al !== "left") cv0.f.al = paras[0].al;
          var an0 = (tcpr ? tcpr.get("anchor") : null) || "t"; if (an0 === "ctr") cv0.f.an = "m"; else if (an0 === "b") cv0.f.an = "b";
          self.cellMore(cv0, tc, tcpr, paras);
          if (!tv.cpad) tv.cpad = [mar("marT", 45720), mar("marR", 91440), mar("marB", 45720), mar("marL", 91440)].map(function (v) { return round(v / 72, 2); });
        }
        var said = self.lines({ paras: paras, ins: [mar("marL", 91440), mar("marT", 45720), mar("marR", 91440), mar("marB", 45720)], anchor: (tcpr ? tcpr.get("anchor") : null) || "t" }, cw, ch);
        if (said) words += '<g transform="translate(' + n(cx) + " " + n(cy) + ')">' + said + "</g>";
        ci += 1;
      }
    });
    if (!out && !words) return ["", null];
    return ['<g transform="' + t + '">' + out + words + "</g>", { box: [x, y, x + w, y + h], mask: "", rot: pl[5], tv: tv }];
  };
  RP.picture = function (this: Raw, pic: Raw, part: Raw, via: Raw) {
    var pr = pic.find(P + "spPr"), xfrm = pr ? pr.find(A + "xfrm") : null, self = this;
    if (!xfrm) return ["", null];
    var pl = place(xfrm), x = pl[0], y = pl[1], w = pl[2], h = pl[3], t = pl[4], on = via ? through(pl, via) : null;
    if (on) t = on[4];
    var ids = pic.iter().map(function (b: Raw) { return b.get(R + "embed"); }).filter(Boolean);
    var files = ids.filter(function (i: Raw) { return self.rels[part][i]; }).map(function (i: Raw) { return self.rels[part][i]; });
    var svg = files.filter(function (f: Raw) { return /\.svg$/i.test(f); }); if (svg.length) files = svg;      // the drawing itself where the file has one
    if (!files.length) return ["", null];
    var src = pic.find(P + "blipFill/" + A + "srcRect"), cut = src ? ["l", "t", "r", "b"].map(function (k) { return int(src.get(k) || 0) / 100000.0; }) : [0, 0, 0, 0];
    var fw = w / Math.max(0.01, 1 - cut[0] - cut[2]), fh = h / Math.max(0.01, 1 - cut[1] - cut[3]), clip = "";
    // as a picture of the page's own: its part of the file and its cuts
    var asPic = function (fl: Raw) { var o: Raw = { k: "pic" }; if (self.ids && cut.some(function (v) { return v < -4; })) o.why = "picture"; else if (self.ids) { o.own = 1; o.part = files[0]; o.crop = cut.map(function (v) { return round(Math.max(-4, Math.min(0.95, v)), 4); }); if (fl[0]) o.fh = 1; if (fl[1]) o.fv = 1; } return o; };
    if (cut.some(Boolean)) { var cid = this.uid("c"); this.defs.push('<clipPath id="' + cid + '"><rect width="' + n(w) + '" height="' + n(h) + '"/></clipPath>'); clip = ' clip-path="url(#' + cid + ')"'; }
    return ['<g transform="' + t + '"' + clip + '><image data-part="' + esc(files[0]) + '"' + (this.ids ? ' data-fr="0 0 ' + n(w) + " " + n(h) + '"' : "") + ' x="' + n(-cut[0] * fw) + '" y="' + n(-cut[1] * fh) + '" width="' + n(fw) + '" height="' + n(fh) + '" preserveAspectRatio="none"/></g>',
      on ? { box: [on[0], on[1], on[0] + on[2], on[1] + on[3]], mask: "", rot: on[5], as: asPic(on[6]) } : { box: [x, y, x + w, y + h], mask: "", rot: pl[5], as: asPic(pl[6]) }];
  };
  // a group of the slide's own, opened: each member handed to `sink` as a shape of its own, with its place on the slide,
  // its id and the ids of the groups it stands in, outermost first; a member with no twin of its own (a table) is drawn as the groups lay it
  RP.open = function (this: Raw, g: Raw, part: Raw, inherit: Raw, via: Raw, grp: Raw, sink: Raw) {
    var pr = g.find(P + "grpSpPr"), xfrm = pr ? pr.find(A + "xfrm") : null, self = this, gid = spidOf(g);
    if (!xfrm || !xfrm.find(A + "off")) return;
    var F = frameOf(xfrm), via2 = via.concat([F]), grp2 = gid ? grp.concat([gid]) : grp;
    if (gid) { var gb: Loose = { x: F.x, y: F.y, w: F.w, h: F.h, rot: F.rot }; for (var gi = via.length - 1; gi >= 0; gi--) gb = groupIn(gb, via[gi]); (this.gboxes = this.gboxes || {})[gid] = [round(gb.x, 2), round(gb.y, 2), round(gb.w, 2), round(gb.h, 2), round(gb.rot || 0, 2)]; }      // where the group itself stands (its upright box, its turn)
    pr.kids.forEach(function (k: Raw) { if ([A + "solidFill", A + "gradFill", A + "noFill"].indexOf(k.tag) >= 0) inherit = self.paint(k); });
    this.members(g).forEach(function (k: Raw) {
      var got = null;
      if (k.tag === P + "sp" || k.tag === P + "cxnSp") got = self.shape(k, [], null, true, "", inherit, part, via2);
      else if (k.tag === P + "pic") { var pc = self.picture(k, part, via2); got = [pc[0], null, pc[1]]; }
      else if (k.tag === P + "grpSp") { self.open(k, part, inherit, via2, grp2, sink); return; }
      else if (k.tag === P + "graphicFrame") {
        var tb = self.table(k, part), m = tb[1]; if (!m) return;
  // a table has no place rule of its own: it is laid upright at the box it takes on the slide, through every group as each member is,
  // and turned by its place like every member, so a turned group turns it
        var m0 = { x: m.box[0], y: m.box[1], w: m.box[2] - m.box[0], h: m.box[3] - m.box[1], rot: 0 }, b: Raw = m0;
        for (var i = via2.length - 1; i >= 0; i--) b = groupIn(b, via2[i]);
        var tt = "translate(" + n(b.x) + " " + n(b.y) + ")" + (b.rot ? " rotate(" + n(b.rot) + " " + n(b.w / 2) + " " + n(b.h / 2) + ")" : "") + (b.fh || b.fv ? " translate(" + n(b.fh ? b.w : 0) + " " + n(b.fv ? b.h : 0) + ") scale(" + (b.fh ? "-1" : "1") + " " + (b.fv ? "-1" : "1") + ")" : "") + " scale(" + n(m0.w > 0 ? b.w / m0.w : 1) + " " + n(m0.h > 0 ? b.h / m0.h : 1) + ") translate(" + n(-m0.x) + " " + n(-m0.y) + ")";
        var wrap = '<g transform="' + tt + '">' + tb[0] + "</g>";
        got = [wrap, null, { box: [b.x, b.y, b.x + b.w, b.y + b.h], mask: "", rot: b.rot || 0, as: self.laid(k, m, b, m0) || { k: "table", laid: 1 } }];
      }
      if (!got || !got[2]) return;
      sink([got[0], got[1], got[2].box, "", spidOf(k), got[2].rot || 0, { grp: grp2, as: got[2].as }]);
    });
  };
  RP.group = function (this: Raw, g: Raw, part: Raw, inherit: Raw) {
    var pr = g.find(P + "grpSpPr"), xfrm = pr ? pr.find(A + "xfrm") : null, self = this;
    if (!xfrm || !xfrm.find(A + "off")) return ["", null];
    var pl = place(xfrm), x = pl[0], y = pl[1], w = pl[2], h = pl[3], t = pl[4], ch = xfrm.find(A + "chOff"), ce = xfrm.find(A + "chExt");
    if (ch && ce && int(ce.get("cx")) && int(ce.get("cy"))) t += " scale(" + n(w * PT / int(ce.get("cx"))) + " " + n(h * PT / int(ce.get("cy"))) + ") translate(" + n(-int(ch.get("x")) / PT) + " " + n(-int(ch.get("y")) / PT) + ")";
    else t += " translate(" + n(-x) + " " + n(-y) + ")";
    pr.kids.forEach(function (k: Raw) { if ([A + "solidFill", A + "gradFill", A + "noFill"].indexOf(k.tag) >= 0) inherit = self.paint(k); });     // the group's own fill, for the members that ask for it
    var inner = "";
    g.kids.forEach(function (k: Raw) {
      if (k.tag === P + "sp" || k.tag === P + "cxnSp") inner += self.shape(k, [], null, false, "", inherit, part)[0];
      else if (k.tag === P + "pic") inner += self.picture(k, part)[0];
      else if (k.tag === P + "grpSp") inner += self.group(k, part, inherit)[0];
      else if (k.tag === P + "graphicFrame") inner += self.table(k, part)[0];
    });
    return [inner ? '<g transform="' + t + '">' + inner + "</g>" : "", { box: [x, y, x + w, y + h], mask: "", rot: pl[5] }];
  };
  RP.ground = function (this: Raw) {
    var list = [this.slide, this.lay, this.master];
    for (var i = 0; i < list.length; i++) {
      var part = list[i], bg = this.roots[part].find(P + "cSld/" + P + "bg");
      if (!bg) continue;
      var blip = bg.find(P + "bgPr/" + A + "blipFill/" + A + "blip");
      if (blip && this.rels[part][blip.get(R + "embed")]) return { part: this.rels[part][blip.get(R + "embed")] };
      var pr = bg.find(P + "bgPr"), c = pr && pr.find(A + "solidFill") ? this.tone(firstColour(pr.find(A + "solidFill"))) : null;
      if (!c && bg.find(P + "bgRef")) c = this.tone(firstColour(bg.find(P + "bgRef")));
      if (!c && pr && pr.find(A + "gradFill")) { var stop = pr.find(A + "gradFill/" + A + "gsLst/" + A + "gs"); c = stop ? this.tone(firstColour(stop)) : null; }
      if (c) return { color: c[0] };
    }
    return { color: "#" + (this.colour.bg1 || ask.PLAIN) };
  };
  RP.twin = function (this: Raw, root: Raw, ph: Raw) {
    var kind = ph.get("type") || "body", idx = ph.get("idx"), found = null, list = root.iter(P + "sp");
    for (var i = 0; i < list.length; i++) {
      var other = list[i].find(P + "nvSpPr/" + P + "nvPr/" + P + "ph");
      if (!other) continue;
      if (idx !== null && other.get("idx") === idx) return list[i];
      var ok = (other.get("type") || "body") === kind || (isTitle(kind) && isTitle(other.get("type"))) || ((kind === "body" || kind === "subTitle") && ["body", "subTitle"].indexOf(other.get("type") || "body") >= 0);
      if (!found && ok && idx === null) found = list[i];
    }
    return found;
  };
  RP.byLine = function (this: Raw) {                                       // the cover's placeholder for the presenter: an empty one first, else one with sample words, a subtitle before any other
    var tree = this.roots[this.slide].find(P + "cSld/" + P + "spTree"), empty: Raw = null, sub: Raw = null, body: Raw = null;
    (tree ? tree.kids : []).forEach(function (k: Raw) {
      if (k.tag !== P + "sp") return;
      var ph = k.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph"), kind = ph ? ph.get("type") || "body" : null;
      if (kind !== "body" && kind !== "subTitle") return;
      if (!words(k).trim()) empty = empty || k; else if (kind === "subTitle") sub = sub || k; else body = body || k;
    });
    return empty || sub || body;
  };
  RP.read = function (this: Raw, asRoles: Raw) {
    var ground = this.ground(), sroot = this.roots[this.slide], lroot = this.roots[this.lay], self = this, parts = [];
    if (sroot.get("showMasterSp") !== "0") { if (lroot.get("showMasterSp") !== "0") parts.push(this.master); parts.push(this.lay); }
    parts.push(this.slide);
    var found: Raw = [], by = asRoles ? this.byLine() : null;
    parts.forEach(function (part) {
      var tree = self.roots[part].find(P + "cSld/" + P + "spTree");
      (tree ? tree.kids : []).forEach(function (k: Raw) {
        var svg = "", note = null, meta = null, role = "", got, sid = self.ids && part === self.slide ? spidOf(k) : "";      // a slide of its own: each of its shapes keeps its id, for its animations
        if (k.tag === P + "sp" || k.tag === P + "cxnSp") {
          var ph = k.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph");
          if (ph && part !== self.slide) return;                  // a layout's or a master's placeholder never shows by itself
          var twins = [], kind = null;
          if (ph) {
            kind = ph.get("type") || "body";
            if (["pic", "dt", "ftr", "sldNum", "chart", "tbl", "media", "dgm", "clipArt"].indexOf(kind) >= 0) return;
            var a = self.twin(lroot, ph), b = isTitle(kind) || kind === "body" ? self.twin(self.roots[self.master], ph) : null;
            twins = [a, b];
            var wd = words(k).trim();
            if (asRoles && isTitle(kind)) role = "title";
            else if (asRoles && k === by) role = "by";
            else if (!wd) return;                                 // an empty placeholder is not drawn
          }
          got = self.shape(k, twins, kind, true, role, null, part); svg = got[0]; note = got[1]; meta = got[2];
        } else if (k.tag === P + "pic") { got = self.picture(k, part); svg = got[0]; meta = got[1]; }
        else if (k.tag === P + "grpSp") {
          if (sid && k.find(P + "grpSpPr/" + A + "xfrm/" + A + "off")) {      // a group of a slide of its own comes in opened: every member a shape of its own
            var gp = place(k.find(P + "grpSpPr/" + A + "xfrm"));
            if (gp[0] + gp[2] <= 0 || gp[1] + gp[3] <= 0 || gp[0] >= self.w || gp[1] >= self.h) return;
            self.open(k, part, null, [], [], function (f: Raw) { found.push(f); });
            return;
          }
          got = self.group(k, part); svg = got[0]; meta = got[1];
        }
        else if (k.tag === P + "graphicFrame") { got = self.table(k, part); svg = got[0]; meta = got[1]; if (meta) { meta.as = { k: "table" }; if (meta.tv) meta.as.tv = meta.tv; delete meta.tv; } }
        if (!meta) return;
        var box = meta.box;
        if (box[2] <= 0 || box[3] <= 0 || box[0] >= self.w || box[1] >= self.h) return;      // wholly outside the slide
        if (meta.mask && !role && meta.mask === ground.color) {
          found = found.filter(function (f: Raw) { return !(box[0] <= f[2][0] + 0.01 && box[1] <= f[2][1] + 0.01 && f[2][2] <= box[2] + 0.01 && f[2][3] <= box[3] + 0.01); });
          return;
        }
        found.push([svg, note, box, role, sid, meta.rot || 0, sid && meta.as ? { as: meta.as } : null]);
      });
    });
  // a slide of its own: each of its shapes with its id, its box and its turn (the drawing is turned already: a shape made editable is
  // drawn without it and turned by its own place)
    var items: Raw = [], mine = function (it: Raw, f: Raw) { if (f[4]) { it.sp = f[4]; it.box = f[2].map(function (v: Raw) { return round(v, 2); }); if (f[5]) it.rot = round(f[5], 2); if (f[6] && f[6].grp && f[6].grp.length) it.grp = f[6].grp; if (f[6] && f[6].as && ("svg" in it || !f[0])) it.as = f[6].as; } return it; };      // words with nothing drawn under them say what they are on their text
    found.forEach(function (f: Raw) {
      if (f[0]) {
        var last = items[items.length - 1];
        if (last && "svg" in last && !f[3] && !("role" in last) && !f[4] && !("sp" in last)) last.svg += f[0];
        else { var it: Raw = { svg: f[0] }; if (f[3]) it.role = f[3]; items.push(mine(it, f)); }
      }
      if (f[1]) { var tx: Raw = { text: f[1] }; if (f[3]) tx.role = f[3]; items.push(mine(tx, f)); }
    });
    if (this.defs.length) items.unshift({ svg: "<defs>" + this.defs.join("") + "</defs>" });
    var pl: Raw = {}; this.plainForms.forEach(function (p: Raw) { pl[p] = 1; });
    var res: Raw = { w: round(this.w, 2), h: round(this.h, 2), ground: ground, items: items, plain: Object.keys(pl).sort() };
    if (this.ids && this.gboxes) res.gboxes = this.gboxes;
    if (this.ids) res.v = 5;                                          // a slide of its own, its groups opened and its shapes said as the page's own kinds (R6b; 5: curves and outlines, R6d)
    return res;
  };
  function special(z: Opened, slide: string, key: string, asRoles?: boolean, ids?: boolean): Loose { var r = new (Reader as Raw)(z, slide, key); r.ids = !!ids; return r.read(!!asRoles); }
  function spidOf(k: Mark): string { var nv = k.kids[0], c = nv && nv.find(P + "cNvPr"); return c && /^\d{1,9}$/.test(c.get("id") || "") ? c.get("id") : ""; }      // a shape's own id (cNvPr), as an animation names it
  return { Reader: Reader, special: special, spidOf: spidOf, isTitle: isTitle, place: place, firstColour: firstColour, adjusts: adjusts, oneLook: oneLook, toHls: toHls, mixed: mixed, fromHls: fromHls, WARP: WARP, PRESET: PRESET };
}
