// THE ONE READING OF A PRESENTATION FILE (PORTAL.deckRead; step OP1, points P5 to P10 of the deep dive; decisions 5970 to 5989). A file is read here once,
// slide by slide, into plain values: the places, looks, words, pictures and tables of every slide with what its layout, its master and the file's own
// defaults give it, its notes, its name, its sections, and what this app has no place for (`left`). "Open it as it is", "Make it beautiful", "Turn its
// figures into a dashboard", "Keep its layouts as a template" and a slide's Upload are uses of what this read; none of them opens the file again.
//
// It stands on the reader of a theme's cover and closing (templates/brand.js, `core`): a slide is read by that reader, and where it has no twin for a
// thing it asks this one (`formMore`, `fillMore`, ...). No rule names a file, a slide, a shape or a program; nothing of a file is ever run, and nothing is
// fetched from the web. Values only: the canvas's own cleaner decides what of them is kept (PORTAL.canvas.design, then `clean`).
//
//   read(bytes, name, o)  -> a promise of { name, size: [w, h] (inches), slides, parts, of }. o.step(n, of): told before each slide.
//        a slide: { screen, title, hide?, sec?, notes?, trans?, anim?, part, left: { <what>: how many } }
//        `screen`: { v, w, h (points), ground, items, under? }: what PORTAL.canvas.design lays out as a slide of one's own; an item its box, its turn, its
//        words, its drawing and `as`, what it is in values
//        `parts`: { <path>: { bytes, type } }, the pictures the slides name
//   plain(reading)        -> the same slides as titles and blocks (texts of lines, tables, pictures by their part) for the ways that lay them out again
//   pictures(deck, rd)    -> a promise of `plain`'s slides with their pictures made
//   LEFT                  -> { <what>: words }: how a thing that does not come along is said, in the order it is listed
//   left(reading)         -> [{ k, words, slides: [places from 1], n }]: what does not come along, a row a kind
//
// It comes after the shell with templates/deckin.js and runs in Node too (tools/check-opendeck.mjs). Not part of a downloaded file.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, PORTAL = G.PORTAL = G.PORTAL || {}, B = PORTAL.brand, C = PORTAL.canvas;
  if (!B || !B.core || !C) return;
  var K = B.core, A = K.A, P = K.P, R = K.R, EMU = K.EMU, PT = K.PT, RP = K.Reader.prototype, int = K.int, round = K.round, firstColour = K.firstColour;
  var MC = "{http://schemas.openxmlformats.org/markup-compatibility/2006}", M = "{http://schemas.openxmlformats.org/officeDocument/2006/math}", S14 = "{http://schemas.microsoft.com/office/powerpoint/2010/main}", CH = "{http://schemas.openxmlformats.org/drawingml/2006/chart}";
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function local(t) { return String(t || "").replace(/^\{[^}]*\}/, ""); }
  function part(v, d) { v = String(v == null ? "" : v).trim(); if (!v) return d; return /%$/.test(v) ? parseFloat(v) / 100 : (parseFloat(v) || 0) / 100000; }      // a share: thousandths of a per cent, or a per cent
  function whole(v, d) { v = parseInt(v, 10); return isFinite(v) ? v : d; }
  function on(v) { return v === "1" || v === "true" || v === "on"; }
  function unesc(t) { return String(t || "").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, function (m, d) { return String.fromCharCode(+d); }).replace(/&amp;/g, "&"); }
  function clip(t, n) { t = String(t || "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/[ \t\u00a0]+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1).trim() + "…" : t; }

  // ---- a file that is damaged (point F719; decision 6153): what can be read of each of its parts is read, and each that is not whole is named ------------------------
  // what can be read of a part packed by the format's one way of packing (published: blocks of signs and of repeats, each block with its own table of codes) and cut off or damaged inside:
  // every sign up to the first that cannot be, or to where nothing but noughts stands (bytes a disk or a transfer never wrote). The browser's own reading gives nothing of such a part
  var REP = [[3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 1], [13, 1], [15, 1], [17, 1], [19, 2], [23, 2], [27, 2], [31, 2], [35, 3], [43, 3], [51, 3], [59, 3], [67, 4], [83, 4], [99, 4], [115, 4], [131, 5], [163, 5], [195, 5], [227, 5], [258, 0]];
  function rest(b, full) {
    var out = new Uint8Array(Math.max(256, Math.min(full || 0, 1 << 26))), n = 0, at = 0, bit = 0, last = 0, STOP = {}, nil = 0;
    for (var e0 = 0; e0 < b.length; e0++) { nil = b[e0] ? 0 : nil + 1; if (nil === 12) { b = b.subarray(0, e0 - 11); break; } }
    function put(v) { if (n === out.length) { if (n >= 1 << 26) throw STOP; var o = new Uint8Array(n * 2); o.set(out); out = o; } out[n++] = v; }
    function bits(k) { var v = 0; for (var i = 0; i < k; i++) { if (at >= b.length) throw STOP; v |= (b[at] >> bit & 1) << i; if (++bit === 8) { bit = 0; at++; } } return v; }
    function codes(lens) {                                            // the codes of a list of lengths: how many of each length, and the signs in their order
      var many = [], from = [0, 0], signs = [], i; for (i = 0; i < 16; i++) many.push(0); lens.forEach(function (l) { many[l]++; }); many[0] = 0; for (i = 1; i < 15; i++) from[i + 1] = from[i] + many[i]; lens.forEach(function (l, k) { if (l) signs[from[l]++] = k; }); return { many: many, signs: signs };
    }
    function sign(t) { var code = 0, first = 0, i0 = 0; for (var l = 1; l < 16; l++) { code |= bits(1); var m = t.many[l]; if (code - m < first) return t.signs[i0 + code - first]; i0 += m; first = first + m << 1; code <<= 1; } throw STOP; }
    function each(k, v) { var a = []; while (k--) a.push(v); return a; }
    try {
      while (!last) {
        last = bits(1); var kind = bits(2), A0, B0, i;
        if (kind === 0) { if (bit) { bit = 0; at++; } var many = b[at] | b[at + 1] << 8; if (!((many ^ (b[at + 2] | b[at + 3] << 8)) === 0xFFFF)) throw STOP; at += 4; for (i = 0; i < many; i++) { if (at >= b.length) throw STOP; put(b[at++]); } continue; }
        if (kind === 3) throw STOP;
        if (kind === 1) { A0 = codes(each(144, 8).concat(each(112, 9), each(24, 7), each(8, 8))); B0 = codes(each(30, 5)); }
        else {
          var nl = bits(5) + 257, nd = bits(5) + 1, nc = bits(4) + 4, cl = each(19, 0), L = []; for (i = 0; i < nc; i++) cl[[16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15][i]] = bits(3); cl = codes(cl);
          while (L.length < nl + nd) { var s = sign(cl); if (s < 16) L.push(s); else if (s === 16) { if (!L.length) throw STOP; L = L.concat(each(3 + bits(2), L[L.length - 1])); } else L = L.concat(each(s === 17 ? 3 + bits(3) : 11 + bits(7), 0)); }
          A0 = codes(L.slice(0, nl)); B0 = codes(L.slice(nl, nl + nd));
        }
        for (;;) {
          var c = sign(A0); if (c < 256) { put(c); continue; } if (c === 256) break; var r = REP[c - 257]; if (!r) throw STOP; var len = r[0] + bits(r[1]), d = sign(B0); if (!(d < 30)) throw STOP;
          var x = d < 4 ? 0 : (d >> 1) - 1, back = (d < 4 ? d : 2 + (d & 1) << x) + 1 + bits(x); if (back > n) throw STOP; for (i = 0; i < len; i++) put(out[n - back]);
        }
      }
    } catch (e) { if (e !== STOP) throw e; }
    return out.slice(0, n);
  }
  function damaged(z, p) { if (z.has(p) && !z.torn[p] && /\.(xml|rels)$/i.test(p)) { try { z.tree(p); } catch (e) { z.torn[p] = 1; } } return !!z.torn[p]; }      // whether a part of the file is not whole

  // ---- what does not come along, in words (one table; each a sentence of the app's word list) ----------------------------------------------
  var LEFT = {
    bad: "A slide that could not be read", torn: "A slide whose part of the file is damaged: what could be read of it stands there", thing: "A thing of a slide that could not be read", tChart: "A chart whose figures are damaged in the file, or missing: it is left out",
    tPic: "A picture that is damaged in the file, or missing", tDia: "A diagram whose drawing is damaged in the file: what could be read of it stands there", tNotes: "Notes that are damaged in the file: what could be read of them stands there",
    tLay: "A slide whose layout is damaged in the file: its places and its looks may differ", tList: "The file’s own list of its slides is damaged: their order and their size may differ",
    film: "A film: its first picture stands in its place", sound: "A sound", object: "An object of another program: its picture stands in its place", gone: "An object of another program",
    diagram: "A diagram: it came in as shapes", nodiagram: "A diagram left out: the file holds no drawing of it that can be read", equation: "An equation: its picture stands in its place", ink: "A drawing by pen: its picture stands in its place",
    chart: "A chart", cNone: "A chart whose figures are not in the file", cLong: "A chart with a figure of 16 digits or more: it is not drawn", cBeside: "Bars side by side: columns side by side stand in their place", cAreas: "Areas one behind the other: lines stand in their place", cLines: "Lines stacked on each other: areas stand in their place",
    cStock: "A chart of prices without three of them: lines stand in its place", cSurface: "A surface: lines stand in its place", cRings: "A ring of several rows: its first row is drawn, all of them stand in its figures",
    cPies: "A pie with a second one: its smallest slices stand there", cMixed: "Stacked columns beside a line: the columns stand side by side", cKinds: "Several kinds in one chart, with more than four rows or figures below zero: all stand as columns",
    cDots: "Points of several rows: all wear one colour", cJoined: "Points joined by a line: the points stand alone", cPoints: "A chart of more than 300 points: the first 300 are drawn, all stand in its figures",
    cSums: "A waterfall: the app works out its total and stands it at its end", cAxis: "An axis title: it is the name of its column in the chart’s figures", cFunnel: "A funnel in an order of its own: the largest stands first", cLands: "A map with a name the app does not know as a country: it stands in a line under the map", cMap: "A map of names the app does not know as countries: bars stand in its place",
    cRadar: "A radar of fewer than three names or more than 25: lines stand in its place", cSeries: "A chart of more than 25 rows of figures: the smallest stand together",
    control: "A control", picture: "A picture of a kind this browser cannot draw", away: "A picture kept on the web, not in the file", tint: "A picture’s colour correction",
    form: "A drawing the app has no shape for: a picture stands in its place", tiny: "A shape smaller than the app’s smallest: a picture stands in its place", table: "A table larger than a slide’s table holds: a picture stands in its place",
    marks: "A list whose marks are pictures: dots stand in their place", curve: "Words on a curve the app does not have: they stand straight", file: "A link to a file on a computer", inside: "A link to another slide inside a text",
    field: "Slide numbers and dates stand as they were written", trans: "A way of coming in the app does not have: the nearest one plays", moves: "Movements of things on a slide",
    eTurn: "A thing that turns as it comes in: Zoom plays", eBounce: "A thing that bounces in: Rise plays", eStripes: "A thing that comes in by stripes: Wipe plays", eShape: "A thing that opens out of a shape: Zoom plays", eRound: "A thing that comes in round, like a clock’s hand: Fade plays",
    eNear: "An entrance the app does not have: the nearest one plays", eOut: "A way of going out the app does not have: the nearest one plays", eSub: "A line that comes in after the point it stands under: it comes with that point", ePts: "A list or a chart that comes in part by part: it comes in whole",
    ePart: "A list of which only some lines come in: it stands whole from the start", eLater: "A thing that goes by itself, or at a press of its own: it goes at the next press", eCover: "A thing that stands until a later press: it comes a moment after its slide",
    eWays: "A list whose points each come in their own way: all come in as the first one does", eLong: "A wait over 10 seconds, or a movement over 5: it is cut to that", eAgain: "A thing that comes or goes a second time: only the first time plays", eStay: "A list whose points go again: they stay",
    eMany: "Things that come in after a slide’s last step here: they stand from the start",
    emph: "Movements that are no entrance: an emphasis, a path, one a click on a thing starts", times: "The slides’ own times", comment: "Comments",
    cell: "A link in a table", cut: "Words beyond 2,000 letters or 60 lines in one text", ground: "Things at the bottom of a very full slide are drawn into its background", slides: "Slides beyond what this browser keeps"
  };

  // ---- a file's marks written in a symbol font, as the signs every font has -----------------------------------------------------------------
  var WING = { "\u00a7": "▪", "\u00d8": "➢", "\u00fc": "✓", "\u00fb": "✗", q: "❑", v: "❖", l: "●", n: "■", m: "❍", o: "□", u: "◆", "\u00e0": "→", "\u00e8": "➔", "\u00f0": "⇨", F: "☞", J: "☺", "\u00a8": "◻", "\u00fe": "☑", "\u00a1": "○", "\u009f": "•", "\u009e": "·", "\u00b7": "•", "\u00ab": "★", "\u00d6": "✦" };
  function sign(ch, face) {                                          // a mark's sign -> one every font has
    var c = String(ch || "").charAt(0), k = c.charCodeAt(0); if (k >= 0xf000 && k <= 0xf0ff) c = String.fromCharCode(k - 0xf000);
    if (/wingdings|webdings|symbol|marlett|monotype sorts/i.test(face || "")) return WING[c] || "•";
    if (k >= 0xe000 && k <= 0xf8ff) return WING[c] || "•";
    return c === "o" && /courier/i.test(face || "") ? "○" : c || "•";
  }
  function symbols(t, face) { return /^(wingdings( [23])?|webdings|symbol)$/i.test(face || "") ? t.replace(/[^\s]/g, function (c) { return sign(c, face); }) : t; }

  var MAP = { attrib: { bg1: "lt1", tx1: "dk1", bg2: "lt2", tx2: "dk2" } };      // which of the theme's colours stand for what, where a damaged master no longer says it

  // ---- the reader of a slide, with all a slide of one's own can hold ------------------------------------------------------------------------
  function Whole(z, slide, key) {
    K.Reader.call(this, z, slide, key); this.ids = true; this.miss = {}; var self = this, over = null;
    // the theme's colours and fonts, read from what it holds however its text is laid out
    var th = K.rels(z.read(K.relsOf(this.master))).filter(function (r) { return /\/theme$/.test(K.attr(r, "Type")); })[0], tt = th && z.has(K.target(this.master, th)) ? z.tree(K.target(this.master, th)).find(A + "themeElements") : null, map = this.roots[this.master].find(P + "clrMap") || (z.torn[this.master] ? MAP : null), cs = tt && tt.find(A + "clrScheme"), fs = tt && tt.find(A + "fontScheme");
    if (cs) { var col = {}; cs.kids.forEach(function (k) { var c = k.kids[0], v = c && (c.get("lastClr") || c.get("val")); if (v && /^[0-9A-Fa-f]{6}$/.test(v)) col[local(k.tag)] = v.toUpperCase(); }); if (map) Object.keys(map.attrib).forEach(function (n) { if (col[map.attrib[n]]) col[n] = col[map.attrib[n]]; }); this.colour = col; }
    if (fs) [["major", "+mj-lt"], ["minor", "+mn-lt"]].forEach(function (f) { var l = fs.find(A + f[0] + "Font/" + A + "latin"); self.fonts[f[1]] = l ? l.get("typeface") || "" : self.fonts[f[1]]; });
    [slide, this.lay].forEach(function (p) { if (!over) over = self.roots[p].find(P + "clrMapOvr/" + A + "overrideClrMapping"); });      // a slide, or its layout, that turns the colours round
    if (over) { var c = Object.assign({}, this.colour); Object.keys(over.attrib).forEach(function (n) { if (self.colour[over.attrib[n]]) c[n] = self.colour[over.attrib[n]]; }); this.colour = c; this.over = JSON.stringify(over.attrib); }
    this.links = {}; var rn = K.relsOf(slide);
    if (z.has(rn)) K.rels(z.read(rn)).forEach(function (r) { var ext = K.attr(r, "TargetMode") === "External", kind = K.attr(r, "Type").split("/").pop(); self.links[K.attr(r, "Id")] = { ext: ext, kind: kind, to: ext ? unesc(K.attr(r, "Target")) : K.target(slide, r) }; });
  }
  var WP = Whole.prototype = Object.create(RP);
  WP.lose = function (k, n) { this.miss[k] = (this.miss[k] || 0) + (n || 1); };
  // a colour, with the changes the format's own list has beyond the ones a cover needed
  WP.tone = function (node) {
    if (!node) return null; var tag = local(node.tag), hex = null, c;
    if (tag === "scrgbClr") c = ["r", "g", "b"].map(function (k) { var v = part(node.get(k), 0); return v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; });
    else if (tag === "hslClr") c = K.fromHls((whole(node.get("hue"), 0) / 21600000) % 1, part(node.get("lum"), 0), part(node.get("sat"), 0));
    else { hex = tag === "srgbClr" ? node.get("val") : tag === "schemeClr" ? this.colour[node.get("val")] : tag === "prstClr" ? K.PRESET[node.get("val")] : tag === "sysClr" ? node.get("lastClr") : null; if (!hex || !/^[0-9A-Fa-f]{6}$/.test(hex)) return null; c = [0, 2, 4].map(function (i) { return parseInt(hex.slice(i, i + 2), 16) / 255; }); }
    var a = 1;
    node.kids.forEach(function (k) {
      var n = local(k.tag), v = part(k.get("val"), 0), h;
      if (n === "alpha") a = v; else if (n === "alphaMod") a *= v; else if (n === "alphaOff") a += v;
      else if (n === "shade" || n === "tint") c = K.mixed(c, v, n === "tint");
      else if (n === "inv") c = c.map(function (x) { return 1 - x; }); else if (n === "gray") { h = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; c = [h, h, h]; }
      else if (/^(lum|sat|hue)(Mod|Off)?$/.test(n)) {
        h = K.toHls(c[0], c[1], c[2]); var i = { h: 0, l: 1, s: 2 }[n.charAt(0)], x = n.charAt(0) === "h" && /Off$/.test(n) ? whole(k.get("val"), 0) / 21600000 : v;
        h[i] = /Mod$/.test(n) ? h[i] * v : /Off$/.test(n) ? h[i] + x : v; if (i) h[i] = Math.max(0, Math.min(1, h[i])); c = K.fromHls(h[0], h[1], h[2]);
      }
    });
    return ["#" + c.map(function (x) { var k = Math.round(Math.min(1, Math.max(0, x)) * 255); return (k < 16 ? "0" : "") + k.toString(16).toUpperCase(); }).join(""), Math.max(0, Math.min(1, a))];
  };
  function copyEl(e) { var o = Object.assign(Object.create(Object.getPrototypeOf(e)), e); o.kids = e.kids.slice(); return o; }
  // a picture in a form that is laid beyond the form's box, or short of it: as a cut (below nothing: room round it)
  WP.blip = function (node, from) {
    var b = RP.blip.call(this, node, from), f = b && node.find(A + "stretch/" + A + "fillRect"); if (!b || !f) return b; var c = b[1], v = ["l", "t", "r", "b"].map(function (k) { return part(f.get(k), 0); }); if (!v.some(Boolean)) return b;
    var W = 1 - v[0] - v[2], H = 1 - v[1] - v[3]; if (!(W > 0.01 && H > 0.01)) return b; var w0 = 1 - c[0] - c[2], h0 = 1 - c[1] - c[3];
    return [b[0], [c[0] - v[0] / W * w0, c[1] - v[1] / H * h0, c[2] - v[2] / W * w0, c[3] - v[3] / H * h0]];
  };
  WP.fillOf = function (node, flip) {
    if (node && node.tag === A + "gradFill") { var l = node.find(A + "gsLst"); if (l && l.kids.length > 8) { var ks = l.kids.slice().sort(function (a, b) { return whole(a.get("pos"), 0) - whole(b.get("pos"), 0); }), n2 = copyEl(node), l2 = copyEl(l); l2.kids = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return ks[Math.round(i * (ks.length - 1) / 7)]; }); n2.kids = node.kids.map(function (k) { return k === l ? l2 : k; }); node = n2; } }      // more colours than a gradient here holds: eight of them, evenly
    return RP.fillOf.call(this, node, flip);
  };

  // ---- a form of the file's own: its points and curves in the canvas's free form ------------------------------------------------------------
  function freeOf(cust, w, h) {
    var runs = [], tags = [], filled = [], bad = false, box = [];
    cust.findall(A + "pathLst/" + A + "path").forEach(function (path) {
      var pw = parseFloat(path.get("w") || 0), ph = parseFloat(path.get("h") || 0), kx = 100000 / (pw || w * PT || 1), ky = 100000 / (ph || h * PT || 1), cur = null, run = null, fill = path.get("fill") !== "none", bb = [1e9, 1e9, -1e9, -1e9];
      function at(p) { var x = parseFloat(p.get("x")) * kx, y = parseFloat(p.get("y")) * ky; if (!isFinite(x) || !isFinite(y)) bad = true; return [x, y]; }
      function put(p) { bb = [Math.min(bb[0], p[0]), Math.min(bb[1], p[1]), Math.max(bb[2], p[0]), Math.max(bb[3], p[1])]; }
      function curve(a, b, c) { run.pts[run.pts.length - 1].o = a; run.pts.push({ p: c, i: b, o: c }); put(c); cur = c; run.bent = true; }
      function line(p) { run.pts.push({ p: p, i: p, o: p }); put(p); cur = p; }
      path.kids.forEach(function (cmd) {
        var n = local(cmd.tag), pts = n === "arcTo" || n === "close" ? [] : cmd.findall(A + "pt").map(at); if (bad) return;
        if (n === "moveTo") { run = { pts: [], open: true, fill: fill }; runs.push(run); tags.push({ lighten: "lt", lightenLess: "ltl", darken: "dk", darkenLess: "dkl" }[path.get("fill")] || ""); line(pts[0]); return; }
        if (!run) { bad = true; return; }
        if (n === "lnTo") line(pts[0]);
        else if (n === "cubicBezTo" && pts.length === 3) curve(pts[0], pts[1], pts[2]);
        else if (n === "quadBezTo" && pts.length === 2) { var q = pts[0], s = cur, e = pts[1]; curve([s[0] + (q[0] - s[0]) * 2 / 3, s[1] + (q[1] - s[1]) * 2 / 3], [e[0] + (q[0] - e[0]) * 2 / 3, e[1] + (q[1] - e[1]) * 2 / 3], e); }
        else if (n === "arcTo") {
          var rx = parseFloat(cmd.get("wR")) * kx, ry = parseFloat(cmd.get("hR")) * ky, st = whole(cmd.get("stAng"), NaN) / 60000 * Math.PI / 180, sw = whole(cmd.get("swAng"), NaN) / 60000 * Math.PI / 180;
          if (![rx, ry, st, sw].every(isFinite)) { bad = true; return; }
          // the format's angle is the angle seen from the middle: on an oval that is no circle, the place on its curve
          var th = function (a) { return rx === ry ? a : Math.atan2(Math.sin(a) * rx, Math.cos(a) * ry) + 2 * Math.PI * Math.round((a - Math.atan2(Math.sin(a), Math.cos(a))) / (2 * Math.PI)); }, t0 = th(st), t1 = th(st + sw), m = Math.max(1, Math.ceil(Math.abs(t1 - t0) / (Math.PI / 2) - 1e-9)), dt = (t1 - t0) / m, kk = 4 / 3 * Math.tan(dt / 4), ox = cur[0] - rx * Math.cos(t0), oy = cur[1] - ry * Math.sin(t0);
          for (var j = 0; j < m; j++) { var a0 = t0 + j * dt, a1 = a0 + dt, p0 = [ox + rx * Math.cos(a0), oy + ry * Math.sin(a0)], p1 = [ox + rx * Math.cos(a1), oy + ry * Math.sin(a1)]; curve([p0[0] - kk * rx * Math.sin(a0), p0[1] + kk * ry * Math.cos(a0)], [p1[0] + kk * rx * Math.sin(a1), p1[1] - kk * ry * Math.cos(a1)], p1); }
        }
        else if (n === "close") { run.open = false; var f = run.pts[0], z = run.pts[run.pts.length - 1]; if (run.pts.length > 2 && Math.abs(f.p[0] - z.p[0]) < 1 && Math.abs(f.p[1] - z.p[1]) < 1) { f.i = z.i; run.pts.pop(); } cur = f.p; }
      });
      if (fill) { if (filled.some(function (b) { return b[0] < bb[2] && bb[0] < b[2] && b[1] < bb[3] && bb[1] < b[3]; }) && !tags[tags.length - 1]) bad = true; filled.push(bb); }      // two painted faces one over the other are no one outline
    });
    if (bad || !runs.length) return null;
    var fp = [], fq = [], fs = [], count = 0, any = false, r0 = Math.round, far = false;
    runs.forEach(function (run, i) {
      var ps = run.pts; if (ps.length < 2) return;
      if (ps.length === 2) { var m = [(ps[0].p[0] + ps[1].p[0]) / 2, (ps[0].p[1] + ps[1].p[1]) / 2]; if (run.bent) { var a = ps[0], z = ps[1], h1 = [(a.p[0] + a.o[0]) / 2, (a.p[1] + a.o[1]) / 2], h2 = [(a.o[0] + z.i[0]) / 2, (a.o[1] + z.i[1]) / 2], h3 = [(z.i[0] + z.p[0]) / 2, (z.i[1] + z.p[1]) / 2], g1 = [(h1[0] + h2[0]) / 2, (h1[1] + h2[1]) / 2], g2 = [(h2[0] + h3[0]) / 2, (h2[1] + h3[1]) / 2]; m = [(g1[0] + g2[0]) / 2, (g1[1] + g2[1]) / 2]; ps = [{ p: a.p, i: a.i, o: h1 }, { p: m, i: g1, o: g2 }, { p: z.p, i: h3, o: z.o }]; } else ps = [ps[0], { p: m, i: m, o: m }, ps[1]]; }      // a run of the canvas has three points at least
      count += ps.length; var c = [], q = [run.open ? 1 : 0];
      ps.forEach(function (x) { if (x.p[0] < -500 || x.p[1] < -500 || x.p[0] > 100500 || x.p[1] > 100500) far = true; var X = r0(Math.max(0, Math.min(100000, x.p[0]))), Y = r0(Math.max(0, Math.min(100000, x.p[1]))), hd = function (h) { return Math.abs(h[0] - x.p[0]) < 0.5 && Math.abs(h[1] - x.p[1]) < 0.5 ? [X, Y] : [r0(h[0]), r0(h[1])]; }, i1 = hd(x.i), o1 = hd(x.o); c.push(X, Y); q.push(0, i1[0], i1[1], o1[0], o1[1]); });
      fp.push(c); fs.push(tags[i]); if (run.bent) { fq.push(q); any = true; } else { fq.push(run.open ? [1] : 0); if (run.open) any = true; }
    });
    if (!fp.length || fp.length > 256 || count > 4000 || far) return null;
    return { fp: fp, fq: any ? fq : null, fs: fs.some(Boolean) ? fs : null };
  }
  WP.formMore = function (cg, pg, w, h, as) {
    if (cg) { var f = freeOf(cg, w, h); if (!f) return null; as.fp = f.fp; if (f.fq) as.fq = f.fq; if (f.fs) as.fs = f.fs; return ["free", {}, ""]; }
    var m = /^(bent|curved)Connector([345])$/.exec(pg ? pg.get("prst") || "" : ""); if (!m) return null;      // a connector whose bends were moved: where each stands
    var av = K.adjusts(pg), n = +m[2]; as.bend = [["adj1", w], ["adj2", h], ["adj3", w]].slice(0, n - 2).map(function (a) { return round((av[a[0]] == null ? 50000 : av[a[0]]) / 100000 * a[1] / 72, 3); });
    return [m[1] === "bent" ? "elbow" : "curve", {}, n === 3 ? "" : "h" + n];
  };
  var PAT = [[/^pct(5|10)$/, "pct10"], [/^pct(20|25|30)$/, "pct25"], [/^pct(40|50|60)$/, "pct50"], [/^pct/, "pct75"], [/^(nar|lt)?Horz$|^dashHorz$|^horz$/, "ltHorz"], [/^(dk|wd)Horz$/, "dkHorz"], [/^(nar|lt)?Vert$|^dashVert$|^vert$/, "ltVert"], [/^(dk|wd)Vert$/, "dkVert"],
    [/^(dk|wd)DnDiag$/, "dkDnDiag"], [/DnDiag$|^dnDiag$/, "ltDnDiag"], [/^(dk|wd)UpDiag$/, "dkUpDiag"], [/UpDiag$|^upDiag$/, "ltUpDiag"], [/^cross$|Grid$/, "smGrid"], [/Confetti$/, "pct25"], [/Dmnd$/, "trellis"]];
  WP.fillMore = function (node, as) {
    if (!node || node.tag !== A + "pattFill") return null; var fg = this.tone(firstColour(node.find(A + "fgClr"))) || ["#000000", 1], bg = this.tone(firstColour(node.find(A + "bgClr"))) || ["#FFFFFF", 1], k = node.get("prst") || "pct25";
    if (!has(C.PATTERNS || {}, k)) k = (PAT.filter(function (p) { return p[0].test(k); })[0] || [0, "pct25"])[1];
    delete as.grad; as.fk = "pat"; as.pat = k; as.fill = fg[0]; as.fill2 = bg[0]; return 1;
  };
  WP.photoMore = function (photo, of, as, o) {
    if (!of || o.up || /^(line|elbow|curve)$/.test(of[0]) || (of[0] === "rect" && !o.words && !o.line)) return null;
    as.k = "shape"; as.fk = "pic"; as.part = photo[0]; as.crop = photo[1].map(function (v) { return round(Math.max(-4, Math.min(0.95, v)), 4); }); if (o.node && o.node.find(A + "tile")) as.tile = 1; return 1;
  };
  WP.lineMore = function (node, as, width) { var g = this.fillOf(node); if (!g || !g.gs) return null; as.ln = g.gs[0].c; as.lw = round(width, 2); as.lgs = g.gs; as.lga = g.ang; return 1; };
  WP.seeMore = function (as, a) { if (as.k === "line") return null; as.lt = Math.round((1 - a) * 100); return 1; };
  // the effects beside a cover's: a shadow of its own size or slant, a reflection, a bevel, a depth and a turn in space
  WP.fxOf = function (pr, as) {
    RP.fxOf.call(this, pr, as); if (!pr) return; var L = pr.find(A + "effectLst"), sh = L && L.find(A + "outerShdw"), rf = L && L.find(A + "reflection"), more = [];
    if (sh && as.fx) { var s = {}; if (sh.get("sx") && whole(sh.get("sx"), 1e5) !== 100000) s.s = Math.round(whole(sh.get("sx"), 1e5) / 1000); if (sh.get("sy") && sh.get("sy") !== sh.get("sx")) s.sy = Math.round(whole(sh.get("sy"), 1e5) / 1000); if (whole(sh.get("kx"), 0)) s.kx = round(whole(sh.get("kx"), 0) / 60000, 1); if (Object.keys(s).length) as.fxs = s; }
    if (rf) more.push({ t: "refl", a: Math.round(part(rf.get("stA"), 1) * 100), s: Math.round(part(rf.get("endPos"), 1) * 100), d: round(whole(rf.get("dist"), 0) / PT, 2), b: round(whole(rf.get("blurRad"), 0) / PT, 2) });
    var sp = pr.find(A + "sp3d"), sc = pr.find(A + "scene3d"), e = { t: "3d" }, self = this, d2 = function (v) { return round(v / PT, 2); };
    if (sp) {
      var bv = sp.find(A + "bevelT"); if (bv) { e.bv = bv.get("prst") || "circle"; e.bw = d2(whole(bv.get("w"), 76200)); e.bh = d2(whole(bv.get("h"), 76200)); }
      if (whole(sp.get("extrusionH"), 0)) e.dz = d2(whole(sp.get("extrusionH"), 0)); if (whole(sp.get("contourW"), 0)) e.cw = d2(whole(sp.get("contourW"), 0)); if (sp.get("prstMaterial")) e.mat = sp.get("prstMaterial");
      [["extrusionClr", "dc"], ["contourClr", "cc"]].forEach(function (c) { var t = self.tone(firstColour(sp.find(A + c[0]))); if (t) e[c[1]] = t[0]; });
    }
    if (sc) { var cm = sc.find(A + "camera"), rt = cm && cm.find(A + "rot"), lr = sc.find(A + "lightRig"); if (rt) { [["lon", "rx"], ["lat", "ry"], ["rev", "rz"]].forEach(function (x) { var v = round(whole(rt.get(x[0]), 0) / 60000, 1); if (v) e[x[1]] = v; }); } if (cm && whole(cm.get("fov"), 0)) e.pv = Math.round(whole(cm.get("fov"), 0) / 60000); if (lr && lr.get("rig")) e.lit = lr.get("rig"); }
    if (e.bv || e.dz || e.cw || e.rx || e.ry || e.rz) more.push(e); if (more.length) as.more = more;
  };

  // ---- a link: a web address or a mail, a slide of the file, or along the presentation -------------------------------------------------------
  WP.link = function (n, words) {
    if (!n) return null; var act = n.get("action") || "", r = this.links[n.get(R + "id") || ""], m = /hlinkshowjump\?jump=(\w+)/.exec(act);
    if (m) { var go = { nextslide: "next", previousslide: "prev", firstslide: "first", lastslide: "last", lastslideviewed: "back" }[m[1]]; if (!go) return null; if (words) { this.lose("inside"); return null; } return { rel: go }; }
    if (/hlinksldjump/.test(act) || (r && r.kind === "slide")) { if (words) { this.lose("inside"); return null; } return r ? { slide: r.to } : null; }
    if (/^ppaction:/.test(act) && !/noaction/.test(act)) { if (/media/.test(act)) return null; this.lose(/macro|program|ole/.test(act) ? "control" : "file"); return null; }
    if (!r || !r.ext) return null; var u = C.web ? C.web(r.to) : ""; if (!u) { this.lose("file"); return null; } return { web: u };
  };

  // ---- words: runs with all a run can wear, paragraphs with their level, mark, indents and room ---------------------------------------------
  WP.run = function (rpr, levels, style, title) {
    var o = RP.run.call(this, rpr, levels, style, title), ch = (rpr ? [rpr] : []).concat(levels.map(function (lv) { return lv.find(A + "defRPr"); }).filter(Boolean));
    function at(n) { for (var i = 0; i < ch.length; i++) if (ch[i].get(n) !== null) return ch[i].get(n); return null; }
    function node(n) { for (var i = 0; i < ch.length; i++) { var x = ch[i].find(A + n); if (x) return x; } return null; }
    if (o.c === "#000000" && !(style && style.find(A + "fontRef")) && !ch.some(function (x) { return x.find(A + "solidFill") || x.find(A + "gradFill"); }) && this.colour.tx1) o.c = "#" + this.colour.tx1;      // no colour said anywhere: the theme's first for words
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
  WP.text = function (sp, twins, kind) {
    var body = sp.find(P + "txBody"), self = this; this.wd = null; if (!body) return null;
    if (kind === "dt" || kind === "ftr" || kind === "sldNum") kind = null;
    var bodies = [body.find(A + "bodyPr")].concat((twins || []).map(function (t) { return t ? t.find(P + "txBody/" + A + "bodyPr") : null; })).filter(Boolean), style = sp.find(P + "style"), title = K.isTitle(kind);
    function of(n, d) { for (var i = 0; i < bodies.length; i++) if (bodies[i].get(n) !== null) return bodies[i].get(n); return d; }
    var fit = bodies.length ? bodies[0].find(A + "normAutofit") : null, scale = fit ? part(fit.get("fontScale"), 1) : 1, less = fit ? part(fit.get("lnSpcReduction"), 0) : 0, paras = [], math = 0;
    body.findall(A + "p").forEach(function (p) {
      var ppr = p.find(A + "pPr"), lvl = ppr ? whole(ppr.get("lvl"), 0) : 0, levels = self.levels(sp, twins || [], kind, lvl), ch = (ppr ? [ppr] : []).concat(levels);
      function mark(n) { for (var i = 0; i < ch.length; i++) if (ch[i].get(n) !== null) return ch[i].get(n); return null; }
      function first(names) { for (var i = 0; i < ch.length; i++) for (var j = 0; j < ch[i].kids.length; j++) if (names.indexOf(local(ch[i].kids[j].tag)) >= 0) return ch[i].kids[j]; return null; }
      var runs = [], line = { al: { ctr: "center", r: "right", just: "justify", dist: "justify" }[mark("algn")] || "left" };
      p.kids.forEach(function (k) {
        var n = local(k.tag);
        if (n === "r" || n === "fld") {
          var look = self.run(k.find(A + "rPr"), levels, style, title), t = k.findall(A + "t").map(function (x) { return x.text || ""; }).join("").replace(/[\u000b\u2028]/g, "\n").replace(/\t/g, "    "); if (!t) return;
          look.t = symbols(t, look.f); if (look.t !== t) delete look.f; look.pt = round(look.pt * scale, 2); runs.push(look);
          if (n === "fld" && /^(slidenum|datetime|footer)/i.test(k.get("type") || "")) line.fld = 1;
        } else if (n === "br") { if (runs.length) runs[runs.length - 1].t += "\n"; else { var lb = self.run(k.find(A + "rPr"), levels, style, title); lb.t = "\n"; lb.pt = round(lb.pt * scale, 2); runs.push(lb); } }
        else if (n === "m" || k.tag === MC + "AlternateContent") math++;
      });
      line.runs = runs; var endp = p.find(A + "endParaRPr"); line.look = runs.length ? runs[0] : self.run(endp || null, levels, style, title); if (!runs.length) line.look.pt = round(line.look.pt * scale, 2);
      var big = runs.reduce(function (a, r) { return Math.max(a, r.pt); }, 0) || line.look.pt, ls = first(["lnSpc"]), sb = first(["spcBef"]), sa = first(["spcAft"]), pf = {};
      function room(n) { var pc = n && n.find(A + "spcPct"), ps = n && n.find(A + "spcPts"); return ps ? whole(ps.get("val"), 0) / 100 * scale : pc ? part(pc.get("val"), 0) * big * 1.2 : 0; }
      if (ls) { var pc = ls.find(A + "spcPct"), ps = ls.find(A + "spcPts"); if (pc) pf.lh = round(1.2 * Math.max(0.4, part(pc.get("val"), 1) - less), 2); else if (ps) pf.lh = round(whole(ps.get("val"), 0) / 100 / (big / scale), 2); } else if (less) pf.lh = round(1.2 * (1 - less), 2);
      if (pf.lh === 1.2) delete pf.lh; if (paras.length && round(room(sb), 1)) pf.sb = round(room(sb), 1); if (round(room(sa), 1)) pf.sa = round(room(sa), 1);
      var said = runs.some(function (r) { return /\S/.test(r.t); }), l = whole(mark("marL"), 0) / PT, ind = whole(mark("indent"), 0) / PT, bu = first(["buNone", "buChar", "buAutoNum", "buBlip"]);
      pf.l = Math.max(0, l); pf.i = Math.max(-pf.l, ind);
      if (bu && said && local(bu.tag) !== "buNone") {
        var bt = local(bu.tag), bc = first(["buClr", "buClrTx"]), bz = first(["buSzPct", "buSzPts", "buSzTx"]), bf = first(["buFont", "buFontTx"]), face = bf ? bf.get("typeface") || "" : "", mk;
        if (bt === "buAutoNum") { var ty = bu.get("type") || "arabicPeriod", a = /^alphaLc/.test(ty) ? "a" : /^alphaUc/.test(ty) ? "A" : /^romanLc/.test(ty) ? "i" : /^romanUc/.test(ty) ? "I" : "1"; mk = { n: /ParenBoth$/.test(ty) ? "(" + a + ")" : a + (/ParenR$/.test(ty) ? ")" : /Plain$/.test(ty) ? "" : ".") }; if (whole(bu.get("startAt"), 1) > 1) mk.at = whole(bu.get("startAt"), 1); line.r = "n"; }
        else { mk = { s: bt === "buBlip" ? "•" : sign(bu.get("char"), face) }; line.r = "b"; if (bt === "buBlip") self.lose("marks"); }
        var c = bc && local(bc.tag) === "buClr" ? self.tone(firstColour(bc)) : null, lead = runs[0]; mk.c = c ? c[0] : lead.c;
        if (bz && local(bz.tag) === "buSzPct") mk.z = Math.round(part(bz.get("val"), 1) * 100); else if (bz && local(bz.tag) === "buSzPts") mk.z = Math.round(whole(bz.get("val"), 0) / 100 / lead.pt * 100 * scale);
        mk.k = lead.pt; line.mk = mk;
      }
      line.lv = Math.min(4, lvl); line.pf = pf; paras.push(line);
    });
    if (math) this.lose("equation");
    var any = paras.some(function (l) { return l.runs.some(function (r) { return /\S/.test(r.t); }); }), w0 = bodies.length && bodies[0].find(A + "prstTxWarp") ? bodies[0].find(A + "prstTxWarp").get("prst") : "", warp = has(K.WARP, w0) ? w0 : "", auto = "none", vert = of("vert", "horz"), cols = whole(of("numCol"), 1);
    if (any && w0 && !warp && !/^text(No|Plain)/.test(w0)) this.lose("curve");
    for (var bi = 0; bi < bodies.length; bi++) { if (bodies[bi].find(A + "normAutofit")) { auto = "shrink"; break; } if (bodies[bi].find(A + "spAutoFit")) { auto = "grow"; break; } if (bodies[bi].find(A + "noAutofit")) break; }
    var wd = { paras: paras, words: any, ins: [["lIns", 91440], ["tIns", 45720], ["rIns", 91440], ["bIns", 45720]].map(function (q) { return whole(of(q[0]), q[1]) / PT; }), anchor: of("anchor", "t"), wrap: of("wrap", "square") !== "none", warp: warp, fit: auto };
    if (vert === "vert" || vert === "eaVert") wd.dir = "v90"; else if (vert === "vert270") wd.dir = "v270"; else if (/^wordArtVert/.test(vert)) wd.dir = "stk"; if (cols > 1) { wd.cols = Math.min(6, cols); wd.cgap = round(whole(of("spcCol"), 0) / EMU, 2); }
    return (this.wd = wd);
  };
  // whether a shape's own words can hold them: one look, no list, one indent, nothing on a run but its look
  function even(wd) { var p0 = wd.paras[0] || { pf: {} }; return wd.paras.every(function (l) { return !l.mk && !l.pf.l && !l.pf.i && (l.pf.lh || 0) === (p0.pf.lh || 0) && l.runs.every(function (r) { return !r.u && !r.s && !r.sup && !r.sub && !r.hl && !r.web && r.t.indexOf("\n") < 0; }); }); }

  // the layout's or the master's place a slide's one takes after: the one of its number, else of its kind, else of its family
  WP.twin = function (root, ph) {
    var kind = ph.get("type") || "body", idx = ph.get("idx"), list = [], by = {};
    root.iter(P + "sp").concat(root.iter(P + "pic")).forEach(function (k) { var o = k.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph") || k.find(P + "nvPicPr/" + P + "nvPr/" + P + "ph"); if (o) list.push([k, o.get("type") || "body", o.get("idx")]); });
    function first(f) { var x = list.filter(f)[0]; return x ? x[0] : null; }
    by.n = idx !== null ? first(function (x) { return x[2] === idx; }) : null;
    return by.n || first(function (x) { return x[1] === kind; }) || (K.isTitle(kind) ? first(function (x) { return K.isTitle(x[1]); }) : /^(dt|ftr|sldNum)$/.test(kind) ? null : first(function (x) { return x[1] === "body" || x[1] === "subTitle"; }));
  };
  // ---- a thing with what the file says of it beside its drawing: its name, its words for those who cannot see it, whether it shows, its click
  WP.also = function (k, as) {
    var nv = k.kids[0], c = nv && nv.find(P + "cNvPr"); if (!c || !as) return; var nm = clip(c.get("name"), 60), alt = clip(c.get("descr"), 200), lk = this.link(c.find(A + "hlinkClick"));
    if (nm) as.nm = nm; if (alt) as.alt = alt; if (on(c.get("hidden"))) as.hide = 1; if (lk) as.link = lk;
  };
  WP.shape = function (sp, twins, kind, isTop, role, inherit, from, via) {
    var got = RP.shape.call(this, sp, twins, kind, isTop, role, inherit, from, via), as = got[2] && got[2].as, wd = this.wd; if (!as || from !== this.slide) return got;
    var bx = got[2].box; if (!got[1] && as.k !== "line" && bx && bx[2] - bx[0] < 0.5 && bx[3] - bx[1] < 0.5) return ["", null, null];      // a form of no size, that no one sees: nothing to bring, nothing to say
    if (got[1] && wd && (wd.paras.length > 60 || wd.paras.reduce(function (n, l) { return n + l.runs.reduce(function (m, r) { return m + String(r.t || "").length; }, 0); }, 0) > 2000)) this.lose("cut");      // what a text of a slide holds (PORTAL.canvas LIMITS)
    if (as.one && wd && !even(wd)) delete as.one;
    if (got[1] && wd) ["dir", "cols", "cgap"].forEach(function (x) { if (wd[x]) got[1][x] = wd[x]; });
    var ln = null, prs = [sp].concat(twins || []); prs.forEach(function (n) { if (!ln && n) ln = n.find(P + "spPr/" + A + "ln"); });
    if (ln && as.k === "line") [["headEnd", "z1"], ["tailEnd", "z2"]].forEach(function (e) { var n = ln.find(A + e[0]), z = function (v) { return { sm: "s", lg: "l" }[v] || "m"; }; if (n && (n.get("w") || n.get("len"))) as[e[1]] = z(n.get("w")) + z(n.get("len")); });
    if (ln && as.ln) { if (ln.find(A + "miter")) as.jn = "mit"; else if (ln.find(A + "bevel")) as.jn = "bev"; }
    if (as.p === "free" && as.fq && (as.fill || as.gs || as.fk) && as.fq.every(function (q) { return q && q[0]; })) as.fq = as.fq.map(function (q) { return q.length > 1 ? [0].concat(q.slice(1)) : 0; });      // an outline left open that is painted is painted whole
    this.also(sp, as); return got;
  };
  WP.picture = function (pic, from, via) {
    var nv = pic.find(P + "nvPicPr/" + P + "nvPr"), film = nv && (nv.find(A + "videoFile") || nv.find(A + "quickTimeFile")), sound = nv && (nv.find(A + "audioFile") || nv.find(A + "wavAudioFile") || nv.find(A + "audioCd")), blip = pic.find(P + "blipFill/" + A + "blip"), self = this;
    if (from === this.slide) { if (sound) { this.lose("sound"); return ["", null]; } if (film) this.lose("film"); }
    // a picture in its layout's place, where the slide says none of its own: the layout's place, and its form
    var ph = nv && nv.find(P + "ph"), p0 = pic.find(P + "spPr"), tw = ph && from === this.slide ? this.twin(this.roots[this.lay], ph) || this.twin(this.roots[this.master], ph) : null, tp = tw && tw.find(P + "spPr");
    if (tp && p0) { var add = []; if (!p0.find(A + "xfrm") && tp.find(A + "xfrm")) add.push(tp.find(A + "xfrm")); if (!p0.find(A + "prstGeom") && !p0.find(A + "custGeom") && (tp.find(A + "prstGeom") || tp.find(A + "custGeom"))) add.push(tp.find(A + "prstGeom") || tp.find(A + "custGeom")); if (add.length) { var p1 = copyEl(p0); p1.kids = add.concat(p0.kids); pic = copyEl(pic); pic.kids = pic.kids.map(function (k) { return k === p0 ? p1 : k; }); } }
    var got = RP.picture.call(this, pic, from, via), as = got[1] && got[1].as;
    if (!as || !KIND[ext(as.part)]) { var em = blip && blip.get(R + "embed"); if (from === this.slide) this.lose(em && !this.links[em] ? "tPic" : blip && blip.get(R + "link") && !(as && as.part) ? "away" : "picture"); return ["", null]; }
    if (from !== this.slide) return got;
    var pr = pic.find(P + "spPr"), pg = pr.find(A + "prstGeom"), cg = pr.find(A + "custGeom"), kind = pg ? pg.get("prst") || "rect" : "rect", x = pr.find(A + "xfrm/" + A + "ext"), w = whole(x && x.get("cx"), 1) / PT, h = whole(x && x.get("cy"), 1) / PT;
    if (cg) { var f = freeOf(cg, w, h); if (f) { as.wn = { p: "free", fp: f.fp }; if (f.fq) as.wn.fq = f.fq; } } else if (kind !== "rect") { as.wn = { p: kind }; var av = K.adjusts(pg); if (Object.keys(av).length) as.wn.av = av; }
    var ln = pr.find(A + "ln"), lc = ln ? this.tone(firstColour(ln.find(A + "solidFill"))) : null; if (lc) { as.ln = lc[0]; as.lw = round(whole(ln.get("w"), 9525) / PT, 2); if (lc[1] < 0.95) as.lt = Math.round((1 - lc[1]) * 100); var d = ln.find(A + "prstDash"), dv = d ? d.get("val") || "" : ""; if (dv && dv !== "solid") { as.ld = /dot/i.test(dv) && !/dash/i.test(dv) ? "dot" : "dash"; as.dp = dv; } }
    if (blip) { var am = blip.find(A + "alphaModFix"); if (am) as.op = Math.round(part(am.get("amt"), 1) * 100); if (blip.kids.some(function (k) { return /^(lum|duotone|grayscl|biLevel|clrChange|clrRepl|hsl|tint)$/.test(local(k.tag)); }) || blip.iter().some(function (k) { return /^(imgEffect|brightnessContrast|saturation|colorTemperature)$/.test(local(k.tag)); })) self.lose("tint"); }
    this.fxOf(pr, as); this.also(pic, as); return got;
  };
  // one thing that cannot be read is passed over by itself and named, never with the slide or the group it stands in
  ["shape", "picture", "table"].forEach(function (k) { var was = WP[k]; WP[k] = function () { try { return was.apply(this, arguments); } catch (e) { this.lose("thing"); return ["", null, null]; } }; });
  var KIND = { png: "png", jpg: "jpeg", jpeg: "jpeg", jpe: "jpeg", jfif: "jpeg", gif: "gif", webp: "webp", svg: "svg+xml", bmp: "bmp" };
  function ext(p) { return String(p || "").replace(/^.*\./, "").toLowerCase(); }

  // ---- tables: a style the format has built in, which a file names and does not write out (the format's own list: seven to a family, the plain one
  // first, then the six accents; the last family has three). Each family is a few rules on the theme's colours
  var TS_ID = ("2D5ABB26-0587-4C30-8999-92F81FD0307C 3C2FFA5D-87B4-456A-9821-1D502468CF0F 284E427A-3D55-4303-BF80-6455036E1DE7 69C7853C-536D-4A76-A0AE-DD22124D55A5 775DCB02-9BB8-47FD-8907-85C794F793BA 35758FB7-9AC5-4552-8A53-C91805E547FA 08FB837D-C827-4EFA-A057-4D05807E0F7C " +
    "5940675A-B579-460E-94D1-54222C63F5DA D113A9D2-9D6B-4929-AA2D-F23B5EE8CBE7 18603FDC-E32A-4AB5-989C-0864C3EAD2B8 306799F8-075E-4A3A-A7F6-7FBC6576F1A4 E269D01E-BC32-4049-B463-5C60D7B0CCD2 327F97BB-C833-4FB7-BDE5-3F7075034690 638B1855-1B75-4FBE-930C-398BA8C253C6 " +
    "9D7B26C5-4107-4FEC-AEDC-1716B250A1EF 3B4B98B0-60AC-42C2-AFA5-B58CD77FA1E5 0E3FDE45-AF77-4B5C-9715-49D594BDF05E C083E6E3-FA7D-4D7B-A595-EF9225AFEA82 D27102A9-8310-4765-A935-A1911B00CA55 5FD0F851-EC5A-4D38-B0AD-8093EC10F338 68D230F3-CF80-4859-8CE7-A43EE81993B5 " +
    "7E9639D4-E3E2-4D34-9284-5A2195B3D0D7 69012ECD-51FC-41F1-AA8D-1B2483CD663E 72833802-FEF1-4C79-8D5D-14CF1EAF98D9 F2DE63D5-997A-4646-A377-4702673A728D 17292A2E-F333-43FB-9621-5CBBE7FDCDCB 5A111915-BE36-4E01-A7E5-04B1672EAD32 912C8C85-51F0-491E-9774-3900AFEF0FD7 " +
    "616DA210-FB5B-4158-B5E0-FEB733F419BA BC89EF96-8CEA-46FF-86C4-4CE0E7609802 5DA37D80-6434-44D0-A028-1B22A696006F 8799B23B-EC83-4686-B30A-512413B5E67A ED083AE6-46FA-4A59-8FB0-9F97EB10719F BDBED569-4797-4DF1-A0F4-6AAB3CD982D8 E8B1032C-EA38-4F05-BA0D-38AFFFC7BED3 " +
    "793D81CF-94F2-401A-BA57-92F5A7B2D0C5 B301B821-A1FF-4177-AEE7-76D212191A09 9DCAF9ED-07DC-4A11-8D7F-57B35C25682E 1FECB4D8-DB02-4DC6-A0A2-4F2EBAE1DC90 1E171933-4619-4E11-9A3F-F7608DF75F80 FABFCF23-3B69-468F-B69F-88F6DE6A72F2 10A1B5D5-9B99-4C35-A422-299274C87663 " +
    "073A0DAA-6AF3-43AB-8588-CEC1D06C72B9 5C22544A-7EE6-4342-B048-85BDC9FD1C3A 21E4AEA4-8DFA-4A89-87EB-49C32662AFE0 F5AB1C69-6EDB-4FF4-983F-18BD219EF322 00A15C55-8517-42AA-B614-E9B94910E393 7DF18680-E054-41AD-8BC1-D1AEF772440D 93296810-A885-4BE3-A3E7-6D5BEEA58F35 " +
    "8EC20E35-A176-4012-BC5E-935CFFF8708E 6E25E649-3F16-4E02-A733-19D2CDBF48F0 85BE263C-DBD7-4A20-BB59-AAB30ACAA65A EB344D84-9AFB-497E-A393-DC336BA19D2E EB9631B5-78F2-41C9-869B-9F39066F8104 74C1A8A3-306A-4EB7-A6B1-4F7E0EB9C5D6 2A488322-F2BA-4B5B-9748-0D474271808F " +
    "D7AC3CCA-C797-4891-BE02-D94E43425B78 69CF1AB2-1976-4502-BF36-3FF5EA218861 8A107856-5554-42FB-B03E-39F5DBC370BA 0505E3EF-67EA-436B-97B2-0124C06EBD24 C4B1156A-380E-4F78-BDF5-A606A8083BF9 22838BEF-8BB2-4498-84A7-C5851F593DF1 16D9F66E-5EB9-4882-86FB-DCBF35E3C3E4 " +
    "E8034E78-7F5D-4C2E-B375-FC64B27BC917 125E5076-3810-47DD-B79F-674D7AD40C01 37CE84F3-28C3-443E-9E96-99CF82512B78 D03447BB-5D67-496B-8E87-E561075AD55C E929F9F4-4A8F-4326-A1B4-22849713DDAB 8FD4443E-F989-4FC4-A0C8-D5A2AF1F390B AF606853-7671-496A-8E4F-DF71F8EC918B " +
    "5202B0CA-FC54-4496-8BCA-5EF66A818D29 0660B408-B3CF-4A94-85FC-2B1E0A45F4A2 91EBBBCC-DAD2-459C-BE2E-F6DE35CF9A28 46F890A9-2807-4EBB-B81D-B2AA78EC7F39").split(" ");
  // a style as its parts: { <part>: { f: fill, c: words' colour, b: bold, l: { <side>: [colour, points] } } }; a colour "name" or "name@tint" (the share of it kept)
  function builtin(fam, n) {
    var ac = n ? "accent" + (fam === 9 ? [0, 1, 3, 5][n] : n) : "dk1", a2 = fam === 9 && n ? "accent" + (n * 2) : ac, all = function (c, w) { return { left: [c, w], right: [c, w], top: [c, w], bottom: [c, w], insideH: [c, w], insideV: [c, w] }; }, bold = { b: 1 };
    if (fam === 0) return n ? { wholeTbl: { c: "dk1", l: all(ac, 1) }, band1H: { f: ac + "@40" }, band1V: { f: ac + "@40" }, firstRow: { f: ac, c: "lt1", b: 1 }, lastRow: bold, firstCol: bold, lastCol: bold } : {};
    if (fam === 1) return n ? { wholeTbl: { f: ac, c: "lt1", l: { left: [ac + "@50", 1], right: [ac + "@50", 1], top: [ac + "@50", 1], bottom: [ac + "@50", 1] } }, band1H: { f: ac + "@80" }, firstRow: { b: 1, l: { bottom: ["lt1", 1] } }, lastRow: { b: 1, l: { top: ["lt1", 1] } }, firstCol: bold, lastCol: bold } : { wholeTbl: { c: "dk1", l: all("dk1", 1) } };
    if (fam === 2) return { wholeTbl: { c: "dk1", l: { top: [ac, 1], bottom: [ac, 1] } }, band1H: { f: ac + "@20" }, band1V: { f: ac + "@20" }, firstRow: { b: 1, l: { bottom: [ac, 1] } }, lastRow: { b: 1, l: { top: [ac, 1] } }, firstCol: bold, lastCol: bold };
    if (fam === 3) return { wholeTbl: { c: "dk1", l: { left: [ac, 1], right: [ac, 1], top: [ac, 1], bottom: [ac, 1] } }, band1H: { l: { top: [ac, 1], bottom: [ac, 1] } }, band1V: { l: { left: [ac, 1], right: [ac, 1] } }, firstRow: { f: ac, c: "lt1", b: 1 }, lastRow: { b: 1, l: { top: [ac, 4] } }, firstCol: bold, lastCol: bold };
    if (fam === 4) return { wholeTbl: { c: "dk1", l: all(ac, 1) }, band1H: { f: ac + "@20" }, band1V: { f: ac + "@20" }, firstRow: { c: ac, b: 1, l: { bottom: [ac, 2] } }, lastRow: { b: 1, l: { top: [ac, 4] } }, firstCol: bold, lastCol: bold };
    if (fam === 5) return { wholeTbl: { f: "lt1", c: "dk1", l: { left: [ac, 1], right: [ac, 1], top: [ac, 1], bottom: [ac, 1], insideH: [ac, 1] } }, band1H: { f: ac + "@20" }, band1V: { f: ac + "@20" }, firstRow: { f: ac, c: "lt1", b: 1 }, lastRow: { f: "lt1", b: 1, l: { top: [ac, 4] } }, firstCol: bold, lastCol: bold };
    if (fam === 6) return { wholeTbl: { f: ac + "@20", c: "dk1", l: all("lt1", 1) }, band1H: { f: ac + "@40" }, band1V: { f: ac + "@40" }, firstRow: { f: ac, c: "lt1", b: 1, l: { bottom: ["lt1", 3] } }, lastRow: { f: ac, c: "lt1", b: 1, l: { top: ["lt1", 3] } }, firstCol: { f: ac, c: "lt1", b: 1 }, lastCol: { f: ac, c: "lt1", b: 1 } };
    if (fam === 7) return { wholeTbl: { f: "lt1", c: "dk1", l: { top: ["dk1", 2], bottom: ["dk1", 2] } }, band1H: { f: "dk1@20" }, band1V: { f: "dk1@20" }, firstRow: { f: ac, c: "lt1", b: 1, l: { bottom: ["dk1", 2] } }, lastRow: { f: "lt1", b: 1, l: { top: ["dk1", 4] } }, firstCol: { f: ac, c: "lt1", b: 1 }, lastCol: { f: ac, c: "lt1", b: 1 } };
    if (fam === 8) return { wholeTbl: { f: ac + "@20", c: "dk1", l: all(ac, 1) }, band1H: { f: ac + "@40" }, band1V: { f: ac + "@40" }, firstRow: { f: ac + "@20", c: ac, b: 1 }, lastRow: { f: ac + "@20", b: 1, l: { top: [ac, 2] } }, firstCol: bold, lastCol: bold };
    return null;
  }
  function dark(fam, n) {                                             // the two dark families
    var ac = n ? "accent" + n : "dk1";
    if (fam === 9) return { wholeTbl: { f: n ? ac : "dk1@20", c: "lt1" }, band1H: { f: n ? ac + "!60" : "dk1@40" }, band1V: { f: n ? ac + "!60" : "dk1@40" }, firstRow: { f: "dk1", c: "lt1", b: 1, l: { bottom: ["lt1", 2] } }, lastRow: { f: n ? ac + "!40" : "dk1@60", c: "lt1", b: 1, l: { top: ["lt1", 2] } }, firstCol: { f: n ? ac + "!60" : "dk1@60", c: "lt1", b: 1, l: { right: ["lt1", 2] } }, lastCol: { f: n ? ac + "!60" : "dk1@60", c: "lt1", b: 1, l: { left: ["lt1", 2] } } };
    var a = n ? "accent" + (n * 2 - 1) : "dk1", b = n ? "accent" + (n * 2) : "dk1"; return { wholeTbl: { f: a + "@20", c: "dk1" }, band1H: { f: a + "@40" }, band1V: { f: a + "@40" }, firstRow: { f: b, c: "lt1", b: 1 }, lastRow: { f: a + "@20", b: 1, l: { top: ["dk1", 4] } }, firstCol: bold1, lastCol: bold1 };
  }
  var bold1 = { b: 1 }, STYLES = {};
  function clrXml(c) { var m = /^(\w+)(?:([@!])(\d+))?$/.exec(c), at = m[3] ? "><a:" + (m[2] === "@" ? "tint" : "shade") + ' val="' + m[3] + '000"/></a:schemeClr>' : "/>"; return '<a:schemeClr val="' + m[1] + '"' + at; }
  function styleOf(id) {
    if (has(STYLES, id)) return STYLES[id]; var i = TS_ID.indexOf(id); if (i < 0) return (STYLES[id] = null);
    var fam = i < 70 ? Math.floor(i / 7) : 10, n = i < 70 ? i % 7 : i - 70, S = fam > 8 ? dark(fam, n) : builtin(fam, n), x = '<a:tblStyle xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" styleId="{' + id + '}">';
    Object.keys(S).forEach(function (k) {
      var s = S[k]; x += "<a:" + k + ">" + (s.c || s.b ? "<a:tcTxStyle" + (s.b ? ' b="on"' : "") + ">" + (s.c ? clrXml(s.c) : "") + "</a:tcTxStyle>" : "") + "<a:tcStyle>" + (s.l ? "<a:tcBdr>" + Object.keys(s.l).map(function (e) { return "<a:" + e + '><a:ln w="' + s.l[e][1] * 12700 + '"><a:solidFill>' + clrXml(s.l[e][0]) + "</a:solidFill></a:ln></a:" + e + ">"; }).join("") + "</a:tcBdr>" : "") + (s.f ? "<a:fill><a:solidFill>" + clrXml(s.f) + "</a:solidFill></a:fill>" : "") + "</a:tcStyle></a:" + k + ">";
    });
    return (STYLES[id] = K.parse(x + "</a:tblStyle>"));
  }
  WP.tstyle = function (sid) { var own = null; try { own = RP.tstyle.call(this, sid); } catch (e) { own = null; } return own || styleOf(String(sid || "").replace(/[{}]/g, "").toUpperCase()); };
  WP.cellFill = function (f, fill, tcpr, nodes) {                       // a cell's fill that is no one plain colour: a see-through one laid on the ground, a gradient's or a pattern's first colour
    var c = fill[0].charAt(0) === "#" ? [fill[0], fill[1]] : null, node = null;
    if (!c) { (tcpr ? tcpr.kids : []).forEach(function (k) { if (!node && /^(gradFill|pattFill)$/.test(local(k.tag))) node = k; }); if (!node) nodes.forEach(function (p) { var x = p[0].find(A + "tcStyle/" + A + "fill"); if (x) x.kids.forEach(function (k) { if (/^(gradFill|pattFill)$/.test(local(k.tag))) node = k; }); }); c = node && (local(node.tag) === "pattFill" ? this.tone(firstColour(node.find(A + "bgClr"))) : this.tone(firstColour(node.find(A + "gsLst/" + A + "gs")))); }
    if (!c) return null; var g = /^#[0-9A-F]{6}$/i.test((this.gr || {}).color || "") ? this.gr.color : "#FFFFFF", mix = function (i) { var a = parseInt(c[0].slice(i, i + 2), 16), b = parseInt(g.slice(i, i + 2), 16), v = Math.round(a * c[1] + b * (1 - c[1])); return (v < 16 ? "0" : "") + v.toString(16).toUpperCase(); };
    f.fill = "#" + mix(1) + mix(3) + mix(5); return 1;
  };
  WP.runMore = function (x, r) { ["u", "s", "sup", "sub"].forEach(function (k) { if (r[k]) x[k] = 1; }); if (r.hl) x.hl = r.hl; if (r.web) this.lose("cell"); };
  WP.cellMore = function (cv, tc, tcpr, paras) {
    var self = this, kinds = tc.findall(A + "txBody/" + A + "p").map(function (p) { var b = p.find(A + "pPr"); return !b ? "" : b.find(A + "buChar") ? "bullet" : b.find(A + "buAutoNum") ? "number" : ""; }), v = tcpr ? tcpr.get("vert") : null;
    if (cv.t && kinds.length && kinds[0] && kinds.every(function (k) { return k === kinds[0]; })) cv.f.list = kinds[0]; if (v === "vert" || v === "eaVert") cv.f.dir = "v90"; else if (v === "vert270") cv.f.dir = "v270";
    var br = tc.findall(A + "txBody/" + A + "p").some(function (p) { return p.find(A + "br") || p.find(A + "fld"); }); if (br) cv.t = tc.findall(A + "txBody/" + A + "p").map(function (p) { return p.kids.map(function (k) { return local(k.tag) === "br" ? "\n" : /^(r|fld)$/.test(local(k.tag)) ? K.words(k) : ""; }).join(""); }).join("\n"), delete cv.runs;
    if (paras.length) { var r0 = null; paras.forEach(function (l) { l.runs.forEach(function (r) { if (!r0 && r.t) r0 = r; }); }); if (r0) { if (r0.u) cv.f.u = 1; if (r0.s) cv.f.s = 1; cv.f.b = r0.b ? 1 : 0; } }
    var no = !cv.t && paras[0] && paras[0].none; if (no) { if (typeof no.pt === "number") cv.f.pt = round(no.pt, 2); if (/^#[0-9A-F]{6}$/i.test(no.c || "")) cv.f.c = no.c.toUpperCase(); if (no.f) cv.f.font = no.f; if (no.i) cv.f.i = 1; cv.f.b = no.b ? 1 : 0; }      // an empty cell wears what the file gives it, so words typed there look as its neighbours'
    cv.f.lh = round(((paras[0] && paras[0].pf && paras[0].pf.lh) || 1.2) / 1.2 * 1.15, 2);      // its lines as close as the file's: a table here stands wider apart, and with its lines and its room inside the rows of the file would grow
    if (!cv.f.fill) cv.f.fill = "none"; void self;
  };
  WP.laid = function (k, m, b, m0) { if (!m.tv || b.rot || b.fh || b.fv || Math.abs(b.w / (m0.w || 1) - 1) > 0.02 || Math.abs(b.h / (m0.h || 1) - 1) > 0.02) return null; var as = { k: "table", tv: m.tv }; this.also(k, as); return as; };

  // ---- which of the two ways a file writes a thing newer than the format is read: the new one where this reader knows it, else the picture beside it
  WP.members = function (g) {
    var self = this, out = [];
    g.kids.forEach(function (k) {
      if (k.tag === P + "contentPart") { self.lose("ink"); return; }
      if (k.tag === P + "graphicFrame" && isDiagram(k)) { self.hurt = 0; var dg = self.drawn(k); self.lose(!dg ? "nodiagram" : self.hurt ? "tDia" : "diagram"); if (dg) out.push(dg); return; }
      if (k.tag !== MC + "AlternateContent") { out.push(k); return; }
      var ch = k.find(MC + "Choice"), fb = k.find(MC + "Fallback"), what = "";
      (ch ? ch.iter() : []).forEach(function (n) { var l = local(n.tag); if (what) return; if (n.tag.indexOf(M) === 0) what = "equation"; else if (l === "contentPart") what = "ink"; else if (l === "model3d") what = "object"; else if (l === "graphicData" && !/\/(chart|chartex|table|diagram|ole)$/.test(n.get("uri") || "")) what = "object"; });
      if (!what && ch) { self.members(ch).forEach(function (x) { out.push(x); }); return; }
      if (what) self.lose(what); if (fb) self.members(fb).forEach(function (x) { out.push(x); });
    });
    return out;
  };

  // ---- a diagram: a file keeps what it means, and most keep beside it a drawing of it (the format's published part "drawing", whose shapes say themselves as a
  // slide's do). That drawing is read as one group of ordinary shapes at the diagram's place; with none, or one that cannot be told as this diagram's, it stays named
  var DS = "{http://schemas.microsoft.com/office/drawing/2008/diagram}";
  function isDiagram(k) { var gd = k.find(A + "graphic/" + A + "graphicData"); return !!gd && /\/diagram$/.test(gd.get("uri") || ""); }
  function made(tag, at, kids) { var e = new K.El(tag, at || {}); e.kids = kids || []; return e; }
  function framed(tag, x, y, w, h, rot, kids) { var at = {}; if (rot) at.rot = String(rot); return made(tag, at, [made(A + "off", { x: String(x), y: String(y) }), made(A + "ext", { cx: String(w), cy: String(h) })].concat(kids || [])); }
  WP.drawn = function (k) {
    var self = this, z = this.z, xf = k.find(P + "xfrm"), ref = k.iter().filter(function (n) { return local(n.tag) === "relIds"; })[0], data = ref && this.links[ref.get(R + "dm") || ""], ex = xf && xf.find(A + "ext"), of = "", tree = null;
    if (!ex || !xf.find(A + "off") || !(whole(ex.get("cx"), 0) > 0) || !(whole(ex.get("cy"), 0) > 0)) return null;
    try {
      var says = data && z.has(data.to) ? z.tree(data.to).iter().filter(function (n) { return local(n.tag) === "dataModelExt"; })[0] : null, l = says && this.links[says.get("relId") || ""], all = Object.keys(this.links).filter(function (id) { return self.links[id].kind === "diagramDrawing"; });
      if (!says && all.length === 1 && this.roots[this.slide].iter(P + "graphicFrame").filter(isDiagram).length === 1) l = this.links[all[0]];      // it names none, and the slide has the one diagram and the one drawing
      if (l && l.kind === "diagramDrawing" && z.has(l.to)) { of = l.to; tree = z.tree(of).iter(DS + "spTree")[0]; }
    } catch (e) { tree = null; }      // a part that cannot be read: as if it were not there
    if (of && damaged(z, of)) this.hurt = 1; if (!tree) return null;
    // the pictures and links its shapes name are of its own part: they stand beside the slide's own under names no slide uses
    var pre = "dg" + (this.dgN = (this.dgN || 0) + 1) + ":", rn = K.relsOf(of); if (z.has(rn)) K.rels(z.read(rn)).forEach(function (r) { var id = pre + K.attr(r, "Id"), ext = K.attr(r, "TargetMode") === "External", to = ext ? unesc(K.attr(r, "Target")) : K.target(of, r); if (!ext) self.rels[self.slide][id] = to; self.links[id] = { ext: ext, kind: K.attr(r, "Type").split("/").pop(), to: to }; });
    if (damaged(z, rn) || tree.iter().some(function (e) { var id = e.get(R + "embed"); return id && !self.links[pre + id]; })) this.hurt = 1;
    function plainly(e) {                                             // the drawing's own names of things, as a slide names them
      var o = made(e.tag.indexOf(DS) === 0 ? P + local(e.tag) : e.tag, {}, e.kids.map(plainly)); o.text = e.text; Object.keys(e.attrib).forEach(function (a) { var v = e.attrib[a]; o.attrib[a] = a.indexOf(R) === 0 && v ? pre + v : v; }); return o;
    }
    function idOf(e) { var c = e.kids[0] && e.kids[0].find(P + "cNvPr"); if (c) c.attrib.id = String(700000000 + (self.dgI = (self.dgI || 0) + 1)); }
    function shapes(t) {
      var out = []; t.kids.forEach(function (x) {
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
  function roomOf(x, pr, body, tx, named) {
    var xf = pr.find(A + "xfrm"), n = function (e, t, a) { var q = e.find(A + t); return whole(q && q.get(a), 0); }, S = [n(xf, "off", "x"), n(xf, "off", "y"), n(xf, "ext", "cx"), n(xf, "ext", "cy")], T = [n(tx, "off", "x"), n(tx, "off", "y"), n(tx, "ext", "cx"), n(tx, "ext", "cy")];
    var turn = whole(tx.get("rot"), 0), pg = pr.find(A + "prstGeom"), form = pg ? pg.get("prst") || "rect" : "", own = null; if (!(T[2] > 0 && T[3] > 0 && S[2] > 0 && S[3] > 0)) return null;
    if (form === "rect") own = [0, 0, 1, 1]; else if (form) { try { own = C.wordsBox({ k: "shape", wb: 1, p: form, av: K.adjusts(pg), w: S[2] / EMU, h: S[3] / EMU }) || [0, 0, 1, 1]; } catch (e) { own = null; } }
    var at = [(T[0] - S[0]) / S[2], (T[1] - S[1]) / S[3], (T[0] + T[2] - S[0]) / S[2], (T[1] + T[3] - S[1]) / S[3]];
    if (!turn && own && own.every(function (v, i) { return Math.abs(v - at[i]) < 0.03; })) return null;
    x.kids = x.kids.filter(function (q) { return q !== body; }); var geo = made(A + "prstGeom", { prst: "rect" }, [made(A + "avLst")]), st = x.find(P + "style");
    return named(made(P + "sp", {}, [made(P + "nvSpPr", {}, [made(P + "cNvPr", { name: "" }), made(P + "cNvSpPr", { txBox: "1" }), made(P + "nvPr")]), made(P + "spPr", {}, [framed(A + "xfrm", T[0], T[1], T[2], T[3], whole(xf.get("rot"), 0) + turn), geo, made(A + "noFill"), made(A + "ln", {}, [made(A + "noFill")])]), st && st.find(A + "fontRef") ? made(P + "style", {}, [st.find(A + "fontRef")]) : null, body].filter(Boolean)));
  }

  // ---- a frame that holds something of another kind: a table, a chart with its figures, an object by its picture ---------------------------------
  WP.frame = function (k, from) {
    var gd = k.find(A + "graphic/" + A + "graphicData"), uri = gd ? gd.get("uri") || "" : "", xf = k.find(P + "xfrm"), got, self = this; if (!xf || !xf.find(A + "off")) return null;
    if (gd && gd.find(A + "tbl")) { got = RP.table.call(this, k, from); if (!got[1]) return null; var as = { k: "table" }; if (got[1].tv) as.tv = got[1].tv; delete got[1].tv; this.also(k, as); if (as.tv) { var pr = gd.find(A + "tbl/" + A + "tblPr"); if (pr && on(pr.get("firstRow"))) as.head = 1; } return [got[0], null, got[1].box, got[1].rot, as]; }
    var pl = K.place(xf), box = [pl[0], pl[1], pl[0] + pl[2], pl[1] + pl[3]];
    if (/\/chart(ex)?$/.test(uri)) { var c = gd.iter().filter(function (n) { return local(n.tag) === "chart" && n.get(R + "id"); })[0], l = c && this.links[c.get(R + "id")], hurt = !!l && !l.ext && (!this.z.has(l.to) || damaged(this.z, l.to)), fig = hurt ? null : l && this.z.has(l.to) ? this.chart(l.to) : null, ac = { k: "chart" }, plan; plan = fig ? PORTAL.deckCharts.plan(fig) : null; if (fig) ac.fig = fig; if (plan) plan.near.forEach(function (x) { self.lose("c" + x.charAt(0).toUpperCase() + x.slice(1)); }); else this.lose(hurt ? "tChart" : PORTAL.deckCharts.why(fig) === "long" ? "cLong" : "cNone");      /* drawn live from its figures (templates/deckcharts.js); one whose file keeps none, or one too long to keep, is named */ this.also(k, ac); return ["", null, box, pl[5], ac]; }
    var pic = gd ? gd.iter(P + "pic")[0] : null; if (!pic) { this.lose(/control/i.test(uri) ? "control" : "gone"); return null; }
    this.lose("object"); var op = self.picture(pic, from); if (!op[1]) return null; op[1].as.crop = op[1].as.crop || [0, 0, 0, 0]; this.also(k, op[1].as);
    return [op[0].replace(/^<g transform="translate\([^)]*\)/, '<g transform="translate(' + box[0] + " " + box[1] + ")"), null, box, 0, op[1].as];
  };
  // a chart as plain values, from the figures the file keeps beside it: { kind, mode?, rows (the headings, then a row a member: its name, a figure a series), title, sers
  // [{ name, as, axis?, c, pct? (its figures are per cents) }], tints? { a member: its own colour }, leg ("", "b", "r", "t", "l"), lab?, grid?, near?, solid? (in three dimensions),
  // joined? (points with a line through them), two? { as, by, at } (a pie's second one), ax? { x, y } (what its axes are called), turn? (its names are drawn the last one first), sums? [the rows of a waterfall that are sums so far] } -> null where the file keeps none.
  // `kind`: columns, bars, line, area, pie, ring, scatter, bubble, radar, mix (kinds in one), and of the newer ones waterfall, treemap, sun, funnel, whisker, hist, map.
  // `near`: the file's own kind in words where the app draws another. The kinds and values are the format's own published names; how each is drawn is the app's
  var CKIND = { barChart: "columns", bar3DChart: "columns", lineChart: "line", line3DChart: "line", areaChart: "area", area3DChart: "area", pieChart: "pie", pie3DChart: "pie", ofPieChart: "pie", doughnutChart: "ring", scatterChart: "scatter", bubbleChart: "bubble", radarChart: "radar", stockChart: "line", surfaceChart: "line", surface3DChart: "line" };
  var CNEAR = { ofPieChart: "pies", stockChart: "stock", surfaceChart: "surface", surface3DChart: "surface" }, CX = { waterfall: "waterfall", treemap: "treemap", sunburst: "sun", funnel: "funnel", boxWhisker: "whisker", clusteredColumn: "hist", regionMap: "map" };
  function percentIn(form) { return /%/.test(String(form || "").replace(/"[^"]*"|\\./g, "")); }
  // which slices of a pie stand in its second one, as the app says it: under a share of the whole, or the smallest few
  function secondOf(g) { var val = function (t) { var x = g.find(CH + t); return x ? x.get("val") : null; }, by = val("splitType"), at = val("splitPos"), o = { as: val("ofPieType") === "bar" ? "bar" : "pie", by: by === "percent" ? "share" : "n" }; if (at !== null && +at > 0 && by !== "val") o.at = +at; return o; }
  function figure(v, form) { if (v == null || v === "" || !isFinite(+v)) return ""; var n = +v; if (percentIn(form)) n *= 100; return String(+n.toFixed(6)); }      // a share is written in per cent, as its axis says it
  function dayOf(n) { var d = new Date(Math.round((+n - 25569) * 86400000)); return isFinite(+d) ? d.toISOString().slice(0, 10) : String(n); }      // a day is kept as a number of days since the format's first one
  function dated(form) { var f = String(form || "").replace(/"[^"]*"|\\.|\[[^\]]*\]/g, ""); return /[yd]/i.test(f) && !/general/i.test(f); }
  function points(n, days) {                                          // the points a reference keeps, by their place; several levels of names are one name, the outer first
    var o = [], fc = n && n.iter(CH + "formatCode")[0], form = fc ? fc.text || "" : "", put = function (l, at) { l.findall(CH + "pt").forEach(function (x) { var v = x.find(CH + "v"), t = v ? v.text || "" : "", f = x.get("formatCode") || form; at[whole(x.get("idx"), 0)] = days && t !== "" && isFinite(+t) && dated(f) ? dayOf(t) : t; }); }; if (!n) return { l: o, form: form };
    var lv = n.iter(CH + "lvl"); if (!lv.length) { n.iter().forEach(function (k) { if (/^(strCache|numCache|strLit|numLit)$/.test(local(k.tag))) put(k, o); }); return { l: o, form: form }; }
    var L = lv.map(function (l) { var a = []; put(l, a); return a; }), most = L[0].length; for (var i = 0; i < most; i++) { o[i] = L.slice().reverse().map(function (a) { for (var k = i; k >= 0; k--) if (a[k]) return a[k]; return ""; }).filter(Boolean).join(" \u00b7 "); } return { l: o, form: form };
  }
  function texts(n) { return n ? clip(n.iter(A + "t").concat(n.iter(CH + "v")).map(function (x) { return x.text || ""; }).join(""), 80) : ""; }
  WP.inkOf = function (sp, line) {                                     // the one colour a part of a chart wears: its fill, or its line's
    if (!sp) return ""; var f = line ? null : sp.find(A + "solidFill") || sp.find(A + "gradFill"), l = sp.find(A + "ln"); if (!f && l) f = l.find(A + "solidFill"); if (!f && line) f = sp.find(A + "solidFill"); var c = f && this.tone(firstColour(f)); return c ? c[0].toUpperCase() : "";
  };
  WP.chart = function (p) {
    var self = this, z = this.z, d, spare = function (i) { return "#" + (self.colour["accent" + (i % 6 + 1)] || "3F6C8F"); }; try { d = z.tree(p); } catch (e) { return null; }
    var pa = d.iter(CH + "plotArea")[0]; if (!pa) return this.newer(d);
    var sers = [], kinds = {}, near = "", mode = "", lab = 0, tints = {}, tinted = 0, cats = null, axes = {}, xy = false, first = "", solid = 0, two = null, styled = 0, joined = 0;
    pa.findall(CH + "valAx").forEach(function (a) { var id = a.find(CH + "axId"), pos = a.find(CH + "crosses"); axes[id ? id.get("val") : ""] = pos && pos.get("val") === "max" ? "r" : "l"; });
    pa.kids.forEach(function (g) {
      var k = local(g.tag), kind = CKIND[k]; if (!kind) return; if (CNEAR[k]) near = near || CNEAR[k];
      var dir = g.find(CH + "barDir"), gr = g.find(CH + "grouping"), gv = gr ? gr.get("val") || "" : "", dl = g.find(CH + "dLbls"), ax = g.findall(CH + "axId").map(function (a) { return axes[a.get("val")]; }).filter(Boolean)[0] || "l";
      if (kind === "columns" && dir && dir.get("val") === "bar") kind = "bars"; var m = gv === "percentStacked" ? "full" : gv === "stacked" ? "" : kind === "columns" || kind === "bars" ? "side" : "";
      if (kind === "line" && (gv === "stacked" || gv === "percentStacked")) kind = "area", near = near || "lines"; else if (kind === "area" && gv === "standard" && g.findall(CH + "ser").length > 1) near = near || "areas";
      if (!first) { first = kind; mode = m; } if (/3DChart$/.test(k)) solid = 1; if (k === "ofPieChart") two = secondOf(g); if (kind === "scatter" && /^(line|lineMarker|smooth|smoothMarker)$/.test((g.find(CH + "scatterStyle") || { get: function () { return ""; } }).get("val") || "")) styled = 1; var shown = function (n) { return !!n && ["showVal", "showPercent"].some(function (q) { var x = n.find(CH + q); return x && on(x.get("val") === null ? "1" : x.get("val")); }); }; if (shown(dl)) lab = 1;
      g.findall(CH + "ser").forEach(function (s) {
        var at = s.find(CH + "idx"), i = sers.length, sp = s.find(CH + "spPr"), c = points(s.find(CH + "cat"), 1), v = points(s.find(CH + "val")), x = points(s.find(CH + "xVal"), 0), y = points(s.find(CH + "yVal")), b = points(s.find(CH + "bubbleSize")); if (shown(s.find(CH + "dLbls"))) lab = 1;
        if (kind === "scatter" || kind === "bubble") { xy = true; v = y; if (styled && !(sp && sp.find(A + "ln/" + A + "noFill"))) joined = 1; }
        if (!cats && c.l.length) cats = c.l; kinds[kind] = 1;
        var name = clip(points(s.find(CH + "tx")).l.join(" ") || texts(s.find(CH + "tx")), 60), ink = self.inkOf(sp, kind === "line" || kind === "radar" || kind === "scatter") || spare(at ? whole(at.get("val"), i) : i);
        sers.push({ name: name, as: kind, axis: ax, c: ink, v: v.l.map(function (q) { return figure(q, v.form); }), x: x.l, z: b.l, more: c.l.length, pct: percentIn(v.form) });
        if (i === 0) s.findall(CH + "dPt").forEach(function (q) { var n = q.find(CH + "idx"), h = self.inkOf(q.find(CH + "spPr")); if (n && h) { tints[whole(n.get("val"), 0)] = h; tinted++; } });
      });
    });
    sers = sers.filter(function (s) { return s.v.some(function (v) { return v !== "" && v !== undefined; }); }); if (!sers.length) return null;
    var hd = d.iter(CH + "chart")[0], tt = hd && hd.find(CH + "title"), off = hd && hd.find(CH + "autoTitleDeleted"), lg = hd && hd.find(CH + "legend"), lp = lg && lg.find(CH + "legendPos"), out = { kind: Object.keys(kinds).length > 1 ? "mix" : first, title: "", sers: [], rows: [], leg: lg ? { b: "b", t: "t", l: "l" }[lp ? lp.get("val") : "r"] || "r" : "" };
    out.title = tt ? texts(tt) || (sers.length === 1 ? sers[0].name : "") : sers.length === 1 && !(off && on(off.get("val"))) ? sers[0].name : "";
    var ax = {}; pa.kids.forEach(function (a) { var t = /^(catAx|dateAx|valAx)$/.test(local(a.tag)) ? a.find(CH + "title") : null, w = t ? texts(t) : "", p0 = a.find(CH + "axPos"), k = local(a.tag) !== "valAx" || (xy && p0 && /^[bt]$/.test(p0.get("val"))) ? "x" : "y"; if (w && !ax[k]) ax[k] = w; }); if (ax.x || ax.y) out.ax = ax;
    var up = !pa.kids.some(function (a) { var s = /^(catAx|dateAx)$/.test(local(a.tag)) ? a.find(CH + "scaling/" + CH + "orientation") : null; return !!s && s.get("val") === "maxMin"; }); if ((first === "bars") === up && /^(columns|bars|line|area|mix)$/.test(out.kind)) out.turn = 1;      // bars stand from the foot up in a file, or its names run the other way
    if (pa.findall(CH + "valAx").some(function (a) { return a.find(CH + "majorGridlines"); })) out.grid = 1; if (lab) out.lab = 1; if (near) out.near = near; if (solid) out.solid = 1; if (joined) out.joined = 1; if (two) out.two = two;
    sers.forEach(function (s, i) { s.name = s.name || "Series " + (i + 1); }); var had = {}; sers.forEach(function (s) { var b = s.name, n = 1; while (had[s.name.toLowerCase()]) s.name = b + " " + (++n); had[s.name.toLowerCase()] = 1; });
    if (xy) {                                                          // a point a row: its name, across, up, its size
      var bub = first === "bubble", many = sers.length > 1; out.rows = [["Point", "Across", "Up"].concat(bub ? ["Size"] : [])]; out.kind = first;
      sers.forEach(function (s) { s.v.forEach(function (v, i) { var x = s.x[i]; if (v === "" || v === undefined) return; out.rows.push([(many ? s.name + " " : "Point ") + (i + 1), x === undefined || !isFinite(+x) ? String(i + 1) : String(+x), v].concat(bub ? [figure(s.z[i])] : [])); }); out.sers.push({ name: s.name, as: s.as, c: s.c }); }); return out;
    }
    var n = Math.max.apply(null, sers.map(function (s) { return Math.max(s.v.length, (cats || []).length); })), seen = {}; out.rows = [["Category"].concat(sers.map(function (s) { return s.name; }))];
    for (var i = 0; i < n; i++) { var c0 = clip((cats || [])[i] || (cats ? "" : String(i + 1)), 110) || "(" + (i + 1) + ")", c1 = c0, k = 1; while (seen[c1]) c1 = c0 + " (" + (++k) + ")"; seen[c1] = 1; out.rows.push([c1].concat(sers.map(function (s) { return s.v[i] === undefined ? "" : s.v[i]; }))); if (tints[i]) (out.tints = out.tints || {})[c1] = tints[i]; }
    if (/^(pie|ring)$/.test(out.kind)) { out.tints = out.tints || {}; out.rows.slice(1).forEach(function (r, k) { if (!out.tints[r[0]]) out.tints[r[0]] = spare(k); }); if (sers.length > 1) out.near = out.near || "rings"; }
    if (mode) out.mode = mode; sers.forEach(function (s) { var x = { name: s.name, as: s.as, axis: s.axis, c: s.c }; if (s.pct) x.pct = 1; out.sers.push(x); }); return out;
  };
  // the kinds that came to the format later, written another way: names by their levels, one column of figures
  WP.newer = function (d) {
    var self = this, ser = d.iter().filter(function (n) { return local(n.tag) === "series" && n.get("layoutId"); })[0], kid = function (n, t) { return n ? n.iter().filter(function (k) { return k !== n && local(k.tag) === t; }) : []; }; if (!ser || !CX[ser.get("layoutId")]) return null;
    var kind = CX[ser.get("layoutId")], all = d.iter().filter(function (n) { return local(n.tag) === "series" && n.get("layoutId") === ser.get("layoutId"); }), ref = kid(ser, "dataId")[0], data = kid(d, "data").filter(function (x) { return x.get("id") !== null; }), D = data.filter(function (x) { return ref && x.get("id") === ref.get("val"); })[0] || data[0]; if (!D) return null;
    var lv = function (n) { return kid(n, "lvl").map(function (l) { var a = []; l.kids.forEach(function (q) { if (local(q.tag) === "pt") a[whole(q.get("idx"), 0)] = q.text || ""; }); return a; }); }, S = kid(D, "strDim").map(lv)[0] || [], N = kid(D, "numDim").map(lv)[0] || [], V = N[0] || []; if (!V.length) return null;
    var names = kid(ser, "txData").map(function (t) { return kid(t, "v").map(function (x) { return x.text || ""; }).join(" "); })[0] || "Value", two = kind === "sun" && S.length > 1, rows = [(two ? ["Group", "Category"] : S.length ? ["Category"] : ["Point"]).concat([clip(names, 60)])], down = function (a, i) { for (var k = i; k >= 0; k--) if (a[k]) return a[k]; return ""; };
    var sub = {}, sums = []; kid(ser, "subtotals").forEach(function (t) { kid(t, "idx").forEach(function (x) { sub[whole(x.get("val"), -1)] = 1; }); });      // a waterfall's sums so far
    V.forEach(function (v, i) { if (v === "" || v === undefined) return; var nm = two ? [clip(down(S[S.length - 1], i), 110) || "(" + (i + 1) + ")", clip(S[0][i] || down(S[1] || [], i), 110) || "(" + (i + 1) + ")"] : S.length ? [clip(S.slice().reverse().map(function (a) { return down(a, i); }).filter(Boolean).join(" \u00b7 "), 110) || "(" + (i + 1) + ")"] : ["Point " + (i + 1)]; rows.push(nm.concat([figure(v)])); if (sub[i]) sums.push(rows.length - 2); });
    if (kind === "hist" && S.length && kid(ser, "aggregation").length) kind = d.iter().some(function (n) { return local(n.tag) === "series" && n.get("layoutId") === "paretoLine"; }) ? "pareto" : "columns";      // counted by its names, not by ranges
    // boxes of several rows of figures: a box a name and row, as they stand side by side in the file
    if (kind === "whisker" && all.length > 1) { rows = [rows[0]]; if (!S.length) rows[0][0] = "Category"; all.forEach(function (s, k) {
      var r = kid(s, "dataId")[0], q = data.filter(function (x) { return r && x.get("id") === r.get("val"); })[0], n0 = kid(s, "txData").map(function (t) { return kid(t, "v").map(function (x) { return x.text || ""; }).join(" "); })[0] || "Series " + (k + 1); if (!q) return; var C0 = (kid(q, "strDim").map(lv)[0] || [])[0] || [];
      ((kid(q, "numDim").map(lv)[0] || [])[0] || []).forEach(function (v, i) { if (v !== "" && v !== undefined) rows.push([clip([down(C0, i), n0].filter(Boolean).join(" \u00b7 "), 110), figure(v)]); }); }); rows[0][1] = "Value"; names = "Value"; if (rows.length < 2) return null; }
    var tt = kid(d, "title")[0], fig = { kind: kind, rows: rows, title: tt ? clip(tt.iter(A + "t").map(function (x) { return x.text || ""; }).join(""), 80) : "", sers: [{ name: clip(names, 60), as: kind, c: "#" + (self.colour.accent1 || "3F6C8F") }], leg: "" }; if (kind === "waterfall" && sums.length) fig.sums = sums; if (kid(ser, "dataLabels").length) fig.lab = 1; if (kid(d, "legend").length) fig.leg = "b"; return fig;
  };

  // ---- a slide's ground: its own, its layout's, its master's or the theme's, a gradient whole ----------------------------------------------------
  WP.ground = function () {
    var self = this, list = [this.slide, this.lay, this.master], bg = null, from = "", i;
    for (i = 0; i < list.length && !bg; i++) { bg = this.roots[list[i]].find(P + "cSld/" + P + "bg"); from = list[i]; }
    var none = { color: "#" + (this.colour.bg1 || "FFFFFF") }; if (!bg) return none;
    function of(n, rels) {
      var t = n ? local(n.tag) : "", c, g; if (!t) return null;
      if (t === "blipFill") { var b = n.find(A + "blip"), p = b && rels[b.get(R + "embed") || ""]; return p && KIND[ext(p)] ? { part: p, color: none.color } : null; }
      function drawn(o) { var was = self.defs; self.defs = []; o.paint = self.paint(n); o.defs = self.defs.join(""); self.defs = was; return o; }      // as a drawing too: where the layout draws over it, the two are one picture
      if (t === "gradFill") { g = self.fillOf(n); if (g && g.gs) return drawn({ color: g.gs[0].c, grad: { k: g.kind === "rad" ? "rad" : "", a: Math.round(g.ang || 0), s: g.gs } }); }
      if (t === "pattFill") { c = self.tone(firstColour(n.find(A + "bgClr"))); return drawn({ color: c ? c[0] : none.color }); }
      c = self.tone(firstColour(n)); return c ? { color: c[0] } : null;
    }
    var pr = bg.find(P + "bgPr"), ref = bg.find(P + "bgRef"), got = null, FL = ["solidFill", "gradFill", "blipFill", "pattFill", "noFill"];
    if (pr) pr.kids.forEach(function (k) { if (!got && FL.indexOf(local(k.tag)) >= 0) got = of(k, self.rels[from]); });
    else if (ref) {
      var ph = this.tone(firstColour(ref)), ix = whole(ref.get("idx"), 0), th = K.rels(this.z.read(K.relsOf(this.master))).filter(function (r) { return /\/theme$/.test(K.attr(r, "Type")); })[0], tp = th ? K.target(this.master, th) : "", L = tp && ix > 1000 ? this.z.tree(tp).find(A + "themeElements/" + A + "fmtScheme/" + A + "bgFillStyleLst") : null, n = L ? L.kids[ix - 1001] : null;
      if (n && local(n.tag) !== "solidFill") { var rl = {}, was = this.colour; if (this.z.has(K.relsOf(tp))) K.rels(this.z.read(K.relsOf(tp))).forEach(function (r) { rl[K.attr(r, "Id")] = K.target(tp, r); }); this.colour = Object.assign({}, was, ph ? { phClr: ph[0].slice(1) } : {}); try { got = of(n, rl); } finally { this.colour = was; } }
      if (!got && ph) got = { color: ph[0] };
    }
    return got || none;
  };
  // what its layout and its master draw under it: one drawing, made once for every slide that has it; their words are texts of the slide
  WP.under = function () {
    var z = this.z, s = this.roots[this.slide], l = this.roots[this.lay]; if (s.get("showMasterSp") === "0" || s.get("showMasterSp") === "false") return null;
    var both = !(l.get("showMasterSp") === "0" || l.get("showMasterSp") === "false"), key = this.lay + "|" + (this.over || "") + (z.mend ? "|m" : ""), U = z.unders || (z.unders = {}); if (has(U, key)) return U[key];
    var r = new Whole(z, this.slide, "u" + Object.keys(U).length), svg = "", texts = []; r.colour = this.colour; r.links = {};
    (both ? [this.master, this.lay] : [this.lay]).forEach(function (p) {
      var t = r.roots[p].find(P + "cSld/" + P + "spTree"); if (!t) return;
      r.members(t).forEach(function (k) {
        var got = null; try { draw(); } catch (e) { return; } if (!got) return; svg += got[0] || ""; if (got[1]) texts.push(got[1]);
        function draw() { if (k.tag === P + "sp" || k.tag === P + "cxnSp") { if (!k.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph")) got = r.shape(k, [], null, true, "", null, p); }
        else if (k.tag === P + "pic") { var pc = r.picture(k, p); got = [pc[0], null]; } else if (k.tag === P + "grpSp") { var gr = r.group(k, p); got = [gr[0], null]; } else if (k.tag === P + "graphicFrame") { var tb = RP.table.call(r, k, p); got = [tb[0], null]; } }
      });
    });
    return (U[key] = svg || texts.length ? { key: key, svg: svg, defs: r.defs.join(""), texts: texts } : null);
  };
  // the code to the live version a file of the app's own carries (templates/present/export.js, `liveIn`): a mark of that file, no thing of the slide (F428). It is told by
  // what the app wrote it with, all of it: its name (in a file of one map, that of a place), and a link to the very address its description says; any other picture is a picture
  WP.codeOf = function (pic) {
    var c = pic.find(P + "nvPicPr/" + P + "cNvPr"), h = c && c.find(A + "hlinkClick"), l = h && this.links[h.get(R + "id") || ""], to = c ? String(c.get("descr") || "") : "";
    return !!l && l.ext && /^(The live version|!!m\w*-\w+)$/.test(c.get("name") || "") && /^https:\/\/\S+$/.test(to) && l.to === to;
  };
  WP.read = function () {
    var self = this, sroot = this.roots[this.slide], lroot = this.roots[this.lay], mroot = this.roots[this.master], items = [], used = {}, extra = 0, tree = sroot.find(P + "cSld/" + P + "spTree");
    try { this.gr = this.ground(); } catch (e) { this.gr = { color: "#" + (this.colour.bg1 || "FFFFFF") }; } var under = this.under();
    function sid(k) { var id = typeof k === "string" ? k : K.spid(k); if (!id || used[id]) id = String(800000000 + extra++); used[id] = 1; return id; }
    function put(id, svg, note, box, rot, as, grp, ph) { var it = { sp: id, box: box.map(function (v) { return round(v, 2); }) }; if (rot) it.rot = round(rot, 2); if (svg) it.svg = svg; if (note) it.text = note; if (as) it.as = as; if (grp && grp.length) it.grp = grp; if (ph) it.ph = ph; items.push(it); }
    var twice = {}, hurt = this.z.torn[this.slide];
    this.members(tree || { kids: [] }).forEach(function (k) { if (hurt) { var id0 = JSON.stringify(k); if (twice[id0]) return; twice[id0] = 1; }      /* in a damaged slide the very same thing read a second time is no thing of it */ try { thing(k); } catch (e) { self.lose("thing"); } });      // one that cannot be read never takes the others along
    function thing(k) {
      var got, ph, kind, twins;
      if (k.tag === P + "sp" || k.tag === P + "cxnSp") {
        ph = k.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph"); kind = null; twins = [];
        if (ph) { kind = ph.get("type") || "body"; if (!K.words(k).trim() && !k.iter(A + "blip").length) return; twins = [self.twin(lroot, ph), K.isTitle(kind) || /^(body|dt|ftr|sldNum)$/.test(kind) ? self.twin(mroot, ph) : null]; }      // an empty place is not drawn
        got = self.shape(k, twins, kind, true, "", null, self.slide); if (!got[2]) return;
        if (got[1] && (kind === "sldNum" || kind === "dt")) self.miss.field = 1;
        put(sid(k), got[0], got[1], got[2].box, got[2].rot, got[2].as, null, kind);
      } else if (k.tag === P + "pic") { if (self.codeOf(k)) return; got = self.picture(k, self.slide); if (got[1]) put(sid(k), got[0], null, got[1].box, got[1].rot, got[1].as); }
      else if (k.tag === P + "grpSp") self.open(k, self.slide, null, [], [], function (f) { put(sid(f[4]), f[0], f[1], f[2], f[5], (f[6] || {}).as, (f[6] || {}).grp); });
      else if (k.tag === P + "graphicFrame") { got = self.frame(k, self.slide); if (got) put(sid(k), got[0], got[1], got[2], got[3], got[4]); }
    }
    var res = { v: 6, whole: 1, w: round(this.w, 2), h: round(this.h, 2), ground: this.gr, items: items }; if (this.defs.length) res.defs = this.defs.join(""); if (under) res.under = under; if (this.gboxes) res.gboxes = this.gboxes; return res;
  };

  // ---- the whole file ------------------------------------------------------------------------------------------------------------------------
  function titleOf(root) {                                            // what a slide calls itself: the words of its title's place, "" where it has none
    var t = ""; root.iter(P + "sp").forEach(function (k) { var ph = k.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph"); if (!t && ph && K.isTitle(ph.get("type"))) t = k.iter(A + "p").map(function (p) { return p.kids.map(function (x) { var n = local(x.tag); return n === "br" ? " " : n === "r" || n === "fld" ? K.words(x) : ""; }).join(""); }).join(" ").replace(/\s+/g, " ").trim(); });
    if (!t) { var c = root.find(P + "cSld"), n = c && c.get("name"); t = String(n || "").replace(/\s+/g, " ").trim(); }      // no title of its own: the name the file gives the slide
    return t.slice(0, 200);
  }
  function notesOf(z, links, lose) {
    var out = ""; Object.keys(links).forEach(function (id) {
      var l = links[id]; if (l.kind !== "notesSlide" || l.ext) return; if (!z.has(l.to) || damaged(z, l.to)) lose("tNotes"); try { said(l); } catch (e) { lose("tNotes", 0); }
    });
    function said(l) {
      if (!z.has(l.to)) return;
      z.tree(l.to).iter(P + "sp").forEach(function (s) { var ph = s.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph"); if (ph && ph.get("type") === "body") out = s.findall(P + "txBody/" + A + "p").map(function (p) { return p.kids.map(function (x) { var n = local(x.tag); return n === "br" ? "\n" : n === "r" || n === "fld" ? K.words(x) : ""; }).join(""); }).join("\n").trim(); });
    }
    return out;
  }
  function slidesOf(z) {                                              // the slides in the presentation's own order, each with the section it stands in
    try { z.tree(K.PRES); } catch (e) { z.torn[K.PRES] = 1; var was = z.read; z.read = function (n) { return n === K.PRES ? "<p:presentation xmlns:p=\"" + P.slice(1, -1) + "\"/>" : was.call(z, n); }; }      // nothing of it can be read: its slides are found by their names
    var pres = z.tree(K.PRES), rl = {}, sec = {}, out = [], seen = {}, hurt = damaged(z, K.PRES) || damaged(z, K.relsOf(K.PRES)) || !z.has(K.relsOf(K.PRES)); if (z.has(K.relsOf(K.PRES))) K.rels(z.read(K.relsOf(K.PRES))).forEach(function (r) { if (K.attr(r, "TargetMode") !== "External") rl[K.attr(r, "Id")] = K.target(K.PRES, r); });
    pres.iter(S14 + "section").forEach(function (s) { var nm = clip(String(s.get("name") || "").replace(/\s+/g, " "), 60); s.iter(S14 + "sldId").forEach(function (q) { sec[q.get("id")] = nm; }); });
    pres.findall(P + "sldIdLst/" + P + "sldId").forEach(function (q) { var p = rl[q.get(R + "id")]; if (p && z.has(p) ? !seen[p] : !hurt) { if (p) seen[p] = 1; out.push({ part: p, sec: sec[q.get("id")] }); } });      // one the list names and the file has not is named as a slide that could not be read
    if (!out.some(function (s) { return s.part && z.has(s.part); })) { hurt = true; out = []; }      // it leads to none of them
    if (hurt) K.order(Object.assign(Object.create(z), { read: function (n) { return n === K.PRES ? "" : z.read(n); } })).forEach(function (p) { if (!seen[p]) out.push({ part: p }); });      // slides a damaged list no longer names
    z.listed = !hurt; return out.length ? out : K.order(z).map(function (p) { return { part: p }; });
  }
  function sizeOf(z) {                                                // the slides' size; a file that says none has the format's own first one, four to three
    var pres = z.tree(K.PRES), q = pres.find(P + "sldSz"), w = q ? whole(q.get("cx"), 0) : 0, h = q ? whole(q.get("cy"), 0) : 0; if (w > 0 && h > 0) return [w, h];
    var own = damaged(z, K.PRES) ? [12192000, 6858000] : [9144000, 6858000];      // a damaged file that no longer says it: as wide as most are today
    pres.kids = pres.kids.filter(function (k) { return k !== q; }).concat(new B.core.El(P + "sldSz", { cx: String(own[0]), cy: String(own[1]) })); return own;
  }
  // a file some program wrote with less than the format asks for (a slide with no layout, a layout with no master, a master with no theme): what
  // is missing is a plain one of the app's own, laid beside the file's parts, so its slides open too: a title over a text, dark on white
  function based(z, list, sz) {
    var add = {}, was = { has: z.has, read: z.read }, OWN = { slideLayout: "ppt/slideLayouts/own0.xml", slideMaster: "ppt/slideMasters/own0.xml", theme: "ppt/theme/own0.xml" }, NEXT = { slideLayout: "slideMaster", slideMaster: "theme" }, done = {};
    var ns = ' xmlns:a="' + A.slice(1, -1) + '" xmlns:r="' + R.slice(1, -1) + '" xmlns:p="' + P.slice(1, -1) + '"', EMPTY = '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>';
    z.has = function (n) { return has(add, n) || was.has.call(z, n); }; z.read = function (n) { return has(add, n) ? add[n] : was.read.call(z, n); };
    function place(id, type, x, y, w, h) { return '<p:sp><p:nvSpPr><p:cNvPr id="' + id + '" name=""/><p:cNvSpPr/><p:nvPr><p:ph type="' + type + '"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x="' + Math.round(sz[0] * x) + '" y="' + Math.round(sz[1] * y) + '"/><a:ext cx="' + Math.round(sz[0] * w) + '" cy="' + Math.round(sz[1] * h) + '"/></a:xfrm></p:spPr><p:txBody><a:bodyPr' + (type === "title" ? ' anchor="ctr"' : "") + "/><a:p/></p:txBody></p:sp>"; }
    function plainly(kind) {
      if (kind === "theme") return "<a:theme" + ns + ' name=""><a:themeElements><a:clrScheme name="">' + [["dk1", "20262D"], ["lt1", "FFFFFF"], ["dk2", "3B4753"], ["lt2", "F1F4F6"], ["accent1", "3F6C8F"], ["accent2", "C27A45"], ["accent3", "5F8A62"], ["accent4", "A98A3D"], ["accent5", "77619A"], ["accent6", "4C939B"], ["hlink", "2B6CA8"], ["folHlink", "6B5B8C"]].map(function (c) { return "<a:" + c[0] + '><a:srgbClr val="' + c[1] + '"/></a:' + c[0] + ">"; }).join("") + '</a:clrScheme><a:fontScheme name=""><a:majorFont><a:latin typeface="Arial"/></a:majorFont><a:minorFont><a:latin typeface="Arial"/></a:minorFont></a:fontScheme></a:themeElements></a:theme>';
      var tree = kind === "slideMaster" ? place(2, "title", 0.07, 0.05, 0.86, 0.18) + place(3, "body", 0.07, 0.26, 0.86, 0.66) : "", lv = "";
      for (var i = 1; i < 10; i++) lv += "<a:lvl" + i + 'pPr marL="' + 228600 * i + '" indent="-228600"><a:spcBef><a:spcPts val="600"/></a:spcBef><a:buChar char="•"/><a:defRPr sz="' + Math.max(1400, 2200 - 200 * i) + '"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl' + i + "pPr>";
      var tag = kind === "slideMaster" ? "sldMaster" : "sldLayout"; return "<p:" + tag + ns + "><p:cSld><p:spTree>" + tree + "</p:spTree></p:cSld>" + (tag === "sldMaster" ? '<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:txStyles><p:titleStyle><a:lvl1pPr><a:buNone/><a:defRPr sz="3200"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mj-lt"/></a:defRPr></a:lvl1pPr></p:titleStyle><p:bodyStyle>' + lv + "</p:bodyStyle></p:txStyles>" : "") + "</p:" + tag + ">";
    }
    function ready(p) { try { return z.has(p) && z.tree(p).kids.length > 0; } catch (e) { z.torn[p] = 1; return false; } }      // it is there, and something of it can be read
    z.plain = {}; z.led = {}; list.forEach(function (s) { if (s.part) z.led[s.part] = z.has(K.relsOf(s.part)); });      // whether a slide says what it leads to: without it its pictures and its notes cannot be found
    function sound(from, kind) {                                      // the part leads to one of that kind that is there, or is led to the plain one
      if (!kind || done[from]) return; done[from] = 1; var rn = K.relsOf(from), text = z.has(rn) ? z.read(rn) : EMPTY, r = K.rels(text).filter(function (x) { return new RegExp("/" + kind + "$").test(K.attr(x, "Type")); })[0], to = r ? K.target(from, r) : "";
      if (!to || !ready(to)) { if (r || damaged(z, rn) || z.names.some(function (n) { return n.indexOf("/" + kind) > 0; })) z.plain[from] = 1; if (!/<\/Relationships>|<Relationships[^>]*\/>/.test(text)) text = EMPTY.replace("></", ">" + K.rels(text).join("") + "</"); to = OWN[kind]; if (!z.has(to)) add[to] = plainly(kind); if (r) text = text.replace(r, ""); add[rn] = text.replace(/<\/Relationships>|<Relationships([^>]*)\/>/, function (m, x) { return (m.charAt(1) === "/" ? "" : "<Relationships" + x + ">") + '<Relationship Id="rIdOwn0" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/' + kind + '" Target="/' + to + '"/></Relationships>'; }); }
      sound(to, NEXT[kind]);
    }
    list.forEach(function (s) { if (s.part && z.has(s.part)) sound(s.part, "slideLayout"); });
  }
  // a file may write a part twice, for programs that know a newer thing and for those that do not (the format's own choice block), and does so round a slide's movements where one of them is
  // newer (an entrance with a bounce at its end). Of each such block that holds movements the first choice with any is read, else what stands for the others: a choice's effects are the
  // format's ordinary ones, with what is newer said beside them
  function chosen(xml) {
    var pre = (/xmlns:([\w.-]+)\s*=\s*["']http:\/\/schemas\.openxmlformats\.org\/markup-compatibility\/2006["']/.exec(xml) || [])[1]; if (!pre || !/\bpresetClass\s*=/.test(xml)) return xml;
    var o = "<" + pre + ":AlternateContent\\b", block = new RegExp(o + "[^>]*>((?:(?!" + o + ")[\\s\\S])*?)</" + pre + ":AlternateContent\\s*>", "g"), way = new RegExp("<" + pre + ":(Choice|Fallback)\\b[^>]*?(?:/>|>([\\s\\S]*?)</" + pre + ":\\1\\s*>)", "g"), was;
    do { was = xml; xml = xml.replace(block, function (all, inner) {
      if (!/\bpresetClass\s*=/.test(inner)) return all.replace(new RegExp("(</?)" + pre + ":AlternateContent", "g"), "$1" + pre + ":Kept"); var l = [], m; way.lastIndex = 0; while ((m = way.exec(inner))) l.push(m[2] || ""); return l.filter(function (t) { return /\bpresetClass\s*=/.test(t); })[0] || "";
    }); } while (xml !== was);
    return xml;
  }
  // a slide's movements as the cover's reader reads them, and what an entrance needs beside: letters that come one by one, a chart or a drawing that comes part by part, a bounce at the end
  // (templates/deckappears.js). `more`: those beyond the steps that reader takes; `over`: those it passed over for any other reason. Neither is ever silent -> null where nothing moves
  function movesOf(xml, root) {
    if (!root.iter(P + "timing").length) return null; var x = chosen(xml), t = x === xml ? root : K.parse(x), tm = t.iter(P + "timing")[0], mv = (tm && B.anim(x)) || { steps: [], odd: [] }, left = 0, in0 = 0, all = 0, acts = /^(set|anim|animEffect|animMotion|animScale|animRot|animClr)$/; if (!tm) return null;
    mv.letters = {}; mv.parts = {}; mv.bounce = {};
    tm.iter(P + "cTn").forEach(function (c) {
      if (!c.get("presetClass")) return; left++; in0 += c.iter().filter(function (b) { return acts.test(local(b.tag)); }).length; if (c.get("presetClass") !== "entr") return;
      var g = c.iter(P + "spTgt")[0], id = g && g.get("spid"), it = c.find(P + "iterate"); if (!id) return; if (it && /^(lt|wd)$/.test(it.get("type") || "")) mv.letters[id] = { ms: whole((it.find(P + "tmAbs") || c).get("val"), 0), of: whole((it.find(P + "tmPct") || c).get("val"), 0) / 100000 }; if (g.find(P + "graphicEl")) mv.parts[id] = 1;
      if (c.iter().some(function (b) { return Object.keys(b.attrib).some(function (a) { return /[bB]ounceEnd$/.test(a) && whole(b.attrib[a], 0) > 0; }); })) mv.bounce[id] = 1;
    });
    all = tm.iter().filter(function (b) { return acts.test(local(b.tag)); }).length; left -= (mv.skip || 0) + mv.steps.reduce(function (n, q) { return n + q.fx.length; }, 0);
    var main = tm.iter(P + "cTn").filter(function (c) { return c.get("nodeType") === "mainSeq"; })[0], lst = main && main.find(P + "childTnLst"), full = !!lst && (lst.kids.length > 60 || lst.kids.some(function (g) { return g.iter(P + "cTn").filter(function (c) { return c.get("presetClass"); }).length > 40; }));
    mv.more = full ? Math.max(0, left) : 0; mv.over = (full ? 0 : Math.max(0, left)) + (all > in0 ? 1 : 0); return mv.steps.length || mv.skip || mv.more || mv.over ? mv : null;
  }
  function one(z, s, i) {
    if (z.mend && z.torn[s.part]) placed(z, s.part); var was = z.led[s.part], r = new Whole(z, s.part, "d" + (i + 1)), root = r.roots[s.part], xml = z.read(s.part), d = r.read(), tl = titleOf(root), out = { screen: d, title: tl, part: s.part, left: r.miss }, tr = K.trans(xml), nt = notesOf(z, r.links, function (k, n) { if (n !== 0 || !r.miss[k]) r.lose(k); }), mv = null; try { mv = movesOf(xml, root); } catch (e) { r.lose("moves"); }
    if (!r.miss.tPic && root.iter().some(function (e) { var id = e.get(R + "embed"); return id && !r.links[id]; })) r.miss.tPic = 1;      // a picture nothing leads to
    if (damaged(z, s.part) || damaged(z, K.relsOf(s.part)) || (!was && z.plain[s.part])) r.miss.torn = 1; var theme = K.rels(z.read(K.relsOf(r.master))).filter(function (x) { return /\/theme$/.test(K.attr(x, "Type")); })[0], under = [r.lay, r.master].concat(theme ? [K.target(r.master, theme)] : []).concat(d.items.some(function (it) { return it.as && it.as.k === "table"; }) ? ["ppt/tableStyles.xml"] : []);
    if ([s.part, r.lay, r.master].some(function (p) { return z.plain[p]; }) || under.some(function (p) { return damaged(z, p) || damaged(z, K.relsOf(p)); })) r.miss.tLay = 1;
    d.title = tl; if (root.get("show") === "0" || root.get("show") === "false") out.hide = 1; if (s.sec != null) out.sec = s.sec; if (nt) out.notes = nt;
    if (tr) { if (tr.name) r.lose("trans"); out.trans = tr; } var adv = root.iter(P + "transition").some(function (t) { return t.get("advTm") !== null; }); if (adv) r.miss.times = 1;
    if (mv) out.anim = mv;
    Object.keys(r.links).forEach(function (id) { var l = r.links[id]; if (/comments?$/i.test(l.kind) && z.has(l.to)) { var cm = 1; try { cm = z.tree(l.to).iter().filter(function (x) { return local(x.tag) === "cm"; }).length; } catch (e) { cm = 1; } if (cm) r.lose("comment", cm); } });
    out.acts = /<a:hlinkClick\b/.test(xml) || /nodeType="interactiveSeq"/.test(xml) ? 1 : 0; return out;
  }
  function need(r, out, z) {                                          // the pictures a slide names, handed along once; one that is damaged or missing is named, and stands in `out.hurt`
    var d = r.screen, parts = out.parts, want = {}, take = function (t) { String(t || "").replace(/\bdata-part="([^"]+)"/g, function (m, p) { want[p] = 1; return m; }); };
    if (d.ground.part) want[d.ground.part] = 1; if (d.under) take(d.under.svg); d.items.forEach(function (it) { take(it.svg); if (it.as && it.as.part) want[it.as.part] = 1; });
    Object.keys(want).forEach(function (p) { if (!z.has(p) || damaged(z, p)) { out.hurt[p] = 1; r.left.tPic = (r.left.tPic || 0) + 1; if (!z.has(p)) d.items = d.items.filter(function (it) { return !(it.as && it.as.k === "pic" && it.as.part === p); }); } if (!parts[p] && z.has(p) && KIND[ext(p)]) parts[p] = { bytes: z.bytes(p), type: "image/" + KIND[ext(p)] }; });
  }
  // where a thing's place is what is damaged (point F719): what of it can be read, else a plain place on the slide, so its words are not lost with it
  var PHS = /^(title|ctrTitle|subTitle|body|obj|pic|chart|tbl|clipArt|dgm|media|dt|ftr|sldNum|hdr|sldImg)$/;      // the format's own places
  function placed(z, part) {
    var sz = sizeOf(z), D = { off: { x: sz[0] * 0.06, y: sz[1] * 0.25 }, ext: { cx: sz[0] * 0.6, cy: sz[1] * 0.4 } };
    z.tree(part).iter().filter(function (t) { return (t.tag === P + "sp" || t.tag === P + "graphicFrame") && K.words(t).trim(); }).forEach(function (t) {
      var e = t.find(P + "spPr/" + A + "xfrm") || t.find(P + "xfrm"), ph = t.iter(P + "ph")[0], pr = t.find(P + "spPr"), at = D;
      if (!e && pr && !(ph && PHS.test(ph.get("type") || "body"))) { e = made(A + "xfrm"); pr.kids.unshift(e); at = { off: { x: sz[0] * 0.06, y: sz[1] * 0.06 }, ext: { cx: sz[0] * 0.88, cy: sz[1] * 0.14 } }; } else if (!e || !e.kids.length) return;      // what it says of its place in the layout is no place: at the top
      ["off", "ext"].forEach(function (n, i) { var k = e.find(A + n); if (!k) { k = new K.El(A + n, {}); e.kids.splice(i, 0, k); } Object.keys(at[n]).forEach(function (v) { if (!/^-?\d+$/.test(k.get(v) || "")) k.attrib[v] = String(Math.round(at[n][v])); }); });
    });
  }
  // a slide of which a part is damaged is read both ways a damaged text can be read (PORTAL.brand's `parse`: passing over what cannot be a mark, and mending it), and the reading that holds more
  // of it stands: never less than the first gives (point F719)
  function best(z, s, i) {
    var a = null, b = null, no = null; try { a = one(z, s, i); } catch (e) { no = e; } if (a && !Object.keys(a.left).some(function (k) { return /^(torn|thing|tLay|tNotes|tDia|nodiagram)$/.test(k); })) return a;
    z.mend = 1; try { b = one(z, s, i); } catch (e) { b = null; } finally { z.mend = 0; } if (!a && !b) throw no; return !a || (b && holds(b) > holds(a)) ? b : a;
  }
  function holds(r) {                                                 // how much a reading of a slide holds: its things, the letters of its words and its cells, its notes
    return r.screen.items.reduce(function (n, it) {
      var as = it.as || {}; return n + 5 + (it.text ? it.text.paras.reduce(function (m, l) { return m + l.runs.reduce(function (k, x) { return k + String(x.t || "").length; }, 0); }, 0) : 0) + (as.tv ? as.tv.rows.reduce(function (m, w) { return m + w.reduce(function (k, c) { return k + 1 + String((c || {}).t || "").length; }, 0); }, 0) : 0) + (as.fig ? 50 : 0);
    }, String(r.notes || "").length);
  }
  function pause() { return new Promise(function (ok) { setTimeout(ok, 0); }); }
  function read(bytes, name, o) {
    o = o || {}; if (!B.unzip) return Promise.reject(K.said(K.NOT));
    return B.unzip(bytes, rest).then(function (z) {
      if (!z.has(K.PRES)) throw K.said(K.NOT); var list = slidesOf(z), sz = sizeOf(z), out = { name: name || "", size: [K.inches(sz[0]), K.inches(sz[1])], slides: [], parts: {}, of: list.length, bad: [], hurt: {} }; if (!z.listed) out.list = 1;
      if (!list.length) throw K.said("This file holds no slide.");
      based(z, list, sz);
      // a map in the file: which of its names are countries is asked of the borders, which come after the first screen
      var lands = PORTAL.late && PORTAL.late.due("bo-data") && z.names.some(function (n) { return /chartEx[^/]*\.xml$/i.test(n); }) ? PORTAL.late.of("bo-data") : null;
      return list.reduce(function (pr, s, i) {
        return pr.then(function () { if (o.step) o.step(i + 1, list.length); return i ? (i % 2 ? null : pause()) : lands || pause(); }).then(function () { var r; try { r = best(z, s, i); } catch (e) { out.bad.push(i + 1); return; } r.at = i + 1; need(r, out, z); out.slides.push(r); });
      }, Promise.resolve()).then(function () { if (!out.slides.length) throw K.said("None of the slides of this file could be read."); return out; });
    }, function (e) { throw e && e.words ? e : K.said(K.NOT); });
  }
  // a slide as the canvas laid it (PORTAL.canvas.design), what did not come along told by its reason: a shape the app has, only smaller than its smallest
  // (KINDS' least), stands as a picture for its size alone and is said so, never as a drawing without a shape (F428)
  function headed(s, g) {                                             // the text that is the slide's title, marked so (F330): a layout then gives it the title's place
    var it = s.screen.items.filter(function (x) { return K.isTitle(x.ph) && x.text; })[0], id = it ? "o" + ("000000" + (+it.sp).toString(36)).slice(-6) + "f" : ""; g.objs.forEach(function (q) { if (q.id === id && q.k === "text") q.hd = 1; });
  }
  function told(s, g) {
    if (!g) return g; headed(s, g); if (s.anim) PORTAL.deckAppears.lay(s, g); if (!g.lost || !g.lost.form) return g; var by = {}, tiny = 0, form = 0; s.screen.items.forEach(function (it) { if (it.as && !by[it.sp]) by[it.sp] = it.as; });
    g.objs.forEach(function (q) { var m = q.make && q.make.svg ? /^o([0-9a-z]{6})f$/.exec(q.id) : null, a = m && by[parseInt(m[1], 36)]; if (!m || (a && a.k === "table")) return; if (a && a.own === 1 && /^(shape|line)$/.test(a.k)) tiny++; else form++; });
    delete g.lost.form; if (form) g.lost.form = form; if (tiny) g.lost.tiny = tiny; return g;
  }
  function left(rd, more) {                                           // what does not come along, a row a kind, in the table's order
    var by = {}; (rd.slides || []).forEach(function (s) { Object.keys(s.left || {}).forEach(function (k) { if (!LEFT[k]) return; var b = by[k] || (by[k] = { k: k, words: LEFT[k], slides: [], n: 0 }); b.slides.push(s.at); b.n += s.left[k]; }); });
    if (rd.list) by.tList = { k: "tList", words: LEFT.tList, slides: (rd.slides || []).map(function (s) { return s.at; }), n: 1 };
    if ((rd.bad || []).length) by.bad = { k: "bad", words: LEFT.bad, slides: rd.bad.slice(), n: rd.bad.length }; Object.keys(more || {}).forEach(function (k) { if (LEFT[k] && more[k].length) by[k] = { k: k, words: LEFT[k], slides: more[k], n: more[k].length }; });
    return Object.keys(LEFT).filter(function (k) { return by[k]; }).map(function (k) { return by[k]; });
  }

  // ---- the same slides as titles and blocks, for the ways that lay them out again ---------------------------------------------------------------
  var MAXS = 60, MAXP = 24;
  function plain(rd) {
    var deck = { name: rd.name, slides: [], pics: 0, left: [], hidden: 0, acts: [] };
    rd.slides.forEach(function (s) {
      if (s.hide) { deck.hidden++; return; } if (deck.slides.length >= MAXS) { if (deck.left.indexOf("slides") < 0) deck.left.push("slides"); return; }
      var o = { title: "", lead: "", blocks: [], notes: (s.notes || "").slice(0, 4000) }, found = []; if (s.sec != null) o.sec = s.sec; if (s.acts) deck.acts.push(deck.slides.length + 1);
      s.screen.items.forEach(function (it) {
        if (/^(sldNum|dt|ftr|hdr)$/.test(it.ph || "")) return; var as = it.as || {}, at = { y: it.box[1], x: it.box[0] };
        if (it.text) {
          var ls = it.text.paras.map(function (l) { return { s: clip(l.runs.map(function (r) { return r.t; }).join("").replace(/\n/g, " "), 400), lvl: l.lv || 0, bu: l.r === "n" ? 2 : l.r === "b" ? 1 : 0 }; }).filter(function (l) { return l.s; }), said = ls.map(function (l) { return l.s; }).join(" "); if (!ls.length) return;
          if (K.isTitle(it.ph) && !o.title) { o.title = clip(said, 120); return; } if (it.ph === "subTitle" && !o.lead) { o.lead = clip(said, 200); return; }
          found.push(Object.assign(at, { b: { t: "text", lines: ls } }));
        } else if (as.k === "table" && as.tv) { var rows = as.tv.rows.map(function (r) { return r.map(function (c) { return clip(String(c.t || "").replace(/\n/g, " "), 400); }); }).filter(function (r) { return r.some(Boolean); }); if (rows.length) found.push(Object.assign(at, { b: { t: "table", rows: rows } })); }
        else if (as.k === "chart" && as.fig) found.push(Object.assign(at, { b: { t: "table", rows: as.fig.rows, title: as.fig.title, chart: 1 } }));
        else if (as.part && rd.parts[as.part]) {
          if (it.box[2] - it.box[0] < 43.2 && it.box[3] - it.box[1] < 43.2) return;      // smaller than 0.6 inch: an icon, not a picture of the slide
          if (deck.pics >= MAXP) { if (deck.left.indexOf("pictures") < 0) deck.left.push("pictures"); return; }
          deck.pics++; found.push(Object.assign(at, { b: { t: "pic", img: "", part: as.part } }));
        }
      });
      found.sort(function (a, b) { return a.y - b.y || a.x - b.x; }); o.blocks = found.map(function (f) { return f.b; }); deck.slides.push(o);
    });
    return deck;
  }
  function pictures(deck, rd) {                                       // the pictures `plain` named, made; one that cannot be drawn goes
    var jobs = []; deck.slides.forEach(function (s) { s.blocks.forEach(function (b) { if (b.t !== "pic" || b.img || !b.part) return; var pt = rd.parts[b.part]; jobs.push(PORTAL.pictures.fit(new Blob([pt.bytes], { type: pt.type }), "deck").then(function (r) { b.img = r.src; delete b.part; }, function () { b.t = ""; })); }); });
    return Promise.all(jobs).then(function () { deck.slides.forEach(function (s) { s.blocks = s.blocks.filter(function (b) { return b.t; }); }); return deck; });
  }
  PORTAL.deckRead = { read: read, told: told, plain: plain, pictures: pictures, left: left, LEFT: LEFT, TS_ID: TS_ID, freeOf: freeOf };
})();
