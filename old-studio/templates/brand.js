// The company's settings in the page (PORTAL.brand): the rules of engine/company.py written again for the browser, so that an
// editor can set the portal up for a company in Settings (names, brand colour, logo and emblem) and the page takes them at once;
// and the page's reader of a presentation slide, what a cover or a closing slide of a design theme's own file is drawn from.
//
// THE SAME RULES AS THE PYTHON: change the two together (tests/test_brand.py runs both, through tools/check-template.mjs). There
// is no slide template any more (plan step D2): the build's reader of a slide (engine/build/draw.py) was deleted, its drawings of
// the test files frozen first as goldens (tests/templates/golden/), and the page's reader is held to them.
//
//   colours(given)    -> the six colours, the ones not given worked out from the brand by contrast (company.colours)
//   css(colours)      -> the tokens every stylesheet starts with (company.css)
//   mark(svg)         -> an emblem's SVG as the page shows it (frontpage.mark)
//   one(bytes, which, name) -> a promise of a file's first slide as a cover or a closing slide of a theme's own, with all it needs
//                        to stand in another deck; refused with an Error that says why in words
//   special(bytes, slide, key, roles) -> a promise of one slide as a drawing, for the checks
//
// It runs in the page and in Node (the checks); it is not part of a downloaded file: settings belong to the app.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};

  // ---- numbers as Python writes them: the one rule of templates/canvas.js (`fixed`, `n`), which is read before this file, in the
  // page and in the checks; the shapes' geometry (`preset`, `geom`) is there too
  var CV = G.PORTAL.canvas;
  if (!CV) throw new Error("templates/canvas.js must be read before templates/brand.js");
  var fixed = CV.fixed, n = CV.n;
  function round(x, nd) { return Number(fixed(x, nd || 0)); }
  function int(v) { var k = parseInt(v, 10); if (isNaN(k)) throw new Error("not a number: " + v); return k; }
  function esc(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  // ---- the company's colours (engine/company.py) ---------------------------------------------------------------------
  var HEX = /^#[0-9A-Fa-f]{6}$/, NEUTRAL = "#2F6FED", COLOURS = ["brand", "strong", "ink", "deep", "title", "titleOnDark"];
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function hexOf(c) { return "#" + c.map(function (v) { var k = Math.max(0, Math.min(255, Math.trunc(round(v)))); return (k < 16 ? "0" : "") + k.toString(16).toUpperCase(); }).join(""); }
  function mix(c, to, share) { return c.map(function (a, i) { return a + (to[i] - a) * share; }); }
  function luminance(c) { var lin = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]); }
  function contrast(a, b) { var la = luminance(a), lb = luminance(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05); }
  function darken(c, least) { for (var step = 0; step <= 100; step++) { var d = mix(c, [0, 0, 0], step / 100); if (contrast(d, [255, 255, 255]) >= least) return d; } return [0, 0, 0]; }
  function colours(given) {
    given = given && typeof given === "object" ? given : {};
    var ok = {}; Object.keys(given).forEach(function (k) { if (typeof given[k] === "string" && HEX.test(given[k])) ok[k] = given[k].toUpperCase(); });
    var acc = G.PORTAL && G.PORTAL.theme && G.PORTAL.theme.accent, brand = rgb(ok.brand || (typeof acc === "string" && HEX.test(acc) ? acc.toUpperCase() : NEUTRAL)), strong = darken(brand, 4.0);
    var rules = { brand: brand, strong: strong, ink: darken(brand, 4.5), deep: mix(brand, [0, 0, 0], 0.8), title: ok.strong ? rgb(ok.strong) : strong, titleOnDark: mix(brand, [255, 255, 255], 0.6) };
    if (!ok.brand) ok = {};                                           // no brand given: the theme's accent, and every shade follows from it
    var out = {}; COLOURS.forEach(function (k) { out[k] = ok[k] || hexOf(rules[k]); }); return out;
  }
  function css(c) {
    var t = function (h) { return rgb(h).join(","); };
    // the key (plan step RL1, observation 280): the brand deepened until a white icon stands 3.2 to 1 on it, the rail's tools' ground; worked out, never kept
    var key = hexOf(darken(rgb(c.brand), 3.2));
    // readable on every Brand colour (observation 464, "Mend the rule"): the words on a fill of the brand (white, or the brand's dark
    // shade where white does not read) and the brand as the dark face shows it (lightened until it stands on the dark ground); the
    // canvas's one rule (PORTAL.canvas.onAcc, lit), which a design theme's holder asks too
    var on = CV.onAcc(c.brand, c.deep), lt = CV.lit(c.brand), sl = CV.litShade(c.brand, c.strong);      // `sl`: the strong shade in the dark face, itself while the brand needs no lightening
    return ":root,:host{--brand:" + c.brand + ";--brand-rgb:" + t(c.brand) + ";--brand-strong:" + c.strong + ";--brand-strong-rgb:" + t(c.strong) + ";--brand-ink:" + c.ink +
      ";--brand-deep:" + c.deep + ";--brand-deep-rgb:" + t(c.deep) + ";--brand-title:" + c.title + ";--brand-title-dark:" + c.titleOnDark +
      ";--brand-key:" + key + ";--brand-key-rgb:" + t(key) + ";--on-acc:" + on + ";--brand-lit:" + lt + ";--brand-lit-rgb:" + t(lt) + ";--brand-strong-lit:" + sl + "}";
  }
  // ---- a colour as written (#rgb, #rrggbb, #rrggbbaa, rgb(), rgba()) -> [r, g, b, alpha]: the rule of `rgba` in engine/theme.py ----
  var T_NUM = "(?:\\d+\\.\\d+|\\.\\d+|\\d+)";
  function tRgba(text) {
    var t = String(text).trim();
    if (t.charAt(0) === "#") { var h = t.slice(1); if (h.length === 3 || h.length === 4) h = h.split("").map(function (c) { return c + c; }).join(""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1]; }
    var p = (t.match(new RegExp(T_NUM, "g")) || []).map(Number);
    return [Math.trunc(round(p[0])), Math.trunc(round(p[1])), Math.trunc(round(p[2])), p.length > 3 ? p[3] : 1];
  }
  // an emblem as the page shows it (frontpage.mark): its own styles out (the page's stylesheet animates it), its size set by the page
  function mark(svg) {
    svg = String(svg || "").replace(/<style>[\s\S]*?<\/style>/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/^\s*<\?xml[^>]*\?>/, "");
    svg = svg.replace(/<svg ([^>]*?)width="\d+" height="\d+"/, '<svg class="brand-mark" $1');
    if (!/class="brand-mark"/.test(svg)) svg = svg.replace(/<svg\b/, '<svg class="brand-mark"');
    svg = svg.replace(/(<g>\s*<text fill="var\(--mark-title)/, '<circle class="core" r="407" fill="var(--mark-core, transparent)"/>$1');
    return svg.replace(/>\s+</g, "><").trim();
  }

  // ---- a zip, every entry read at once --------------------------------------------------------------------------------
  // `rest(bytes)`: given by a reader that takes a damaged file too (templates/deckread.js, point F719): what can be read of a part cut off or damaged. The answer's `torn` then names each part
  // that is not whole (its bytes, its length or its check sum are not what the file says of it; `tree` adds one whose text does not close), and none is ever passed over. Without it such a file is refused
  var SUMS = null;
  function sumOf(b) { if (!SUMS) { SUMS = new Int32Array(256); for (var n0 = 0; n0 < 256; n0++) { var c = n0; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; SUMS[n0] = c; } } var s = -1; for (var i = 0; i < b.length; i++) s = SUMS[(s ^ b[i]) & 255] ^ (s >>> 8); return (s ^ -1) >>> 0; }
  function unzip(b, rest) {
    if (typeof DecompressionStream === "undefined") return Promise.reject(said("This browser cannot open a PowerPoint file. Use a recent version of Edge, Chrome, Firefox or Safari."));
    var v = new DataView(b.buffer, b.byteOffset, b.byteLength), end = -1, i, list = [];
    try {
      for (i = b.length - 22; i >= 0 && i >= b.length - 66000; i--) if (v.getUint32(i, true) === 0x06054b50) { end = i; break; }
      if (end < 0) throw 0;
      var count = v.getUint16(end + 10, true), at = v.getUint32(end + 16, true);
      for (i = 0; i < count; i++) {
        if (v.getUint32(at, true) !== 0x02014b50) throw 0;
        var len = v.getUint16(at + 28, true);
        list.push({ name: new TextDecoder("utf-8").decode(b.subarray(at + 46, at + 46 + len)), method: v.getUint16(at + 10, true), size: v.getUint32(at + 20, true), sum: v.getUint32(at + 16, true), full: v.getUint32(at + 24, true), local: v.getUint32(at + 42, true) });
        at += 46 + len + v.getUint16(at + 30, true) + v.getUint16(at + 32, true);
      }
    } catch (e) { return Promise.reject(said(NOT_DECK)); }
    var files = {}, torn = {};
    function soft(f) {                                                // a part of a file that may be damaged: whole, or what can be read of it, and named
      var raw = new Uint8Array(0); try { if (v.getUint32(f.local, true) !== 0x04034b50) throw 0; var at = f.local + 30 + v.getUint16(f.local + 26, true) + v.getUint16(f.local + 28, true); raw = b.subarray(at, at + f.size); } catch (e) { torn[f.name] = 1; files[f.name] = raw; return null; }
      function keep(a) { files[f.name] = a; if ((a.length !== f.full && f.full !== 0xFFFFFFFF) || (f.sum && sumOf(a) !== f.sum)) torn[f.name] = 1; }
      if (f.method === 0) { keep(raw); return null; } if (f.method !== 8) { torn[f.name] = 1; files[f.name] = new Uint8Array(0); return null; }
      return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer().then(function (a) { keep(new Uint8Array(a)); }, function () { if (!f.sum) torn[f.name] = 1; keep(rest(raw, f.full)); });
    }
    return Promise.all(list.map(function (f) {
      if (rest) return soft(f); var start = f.local + 30 + v.getUint16(f.local + 26, true) + v.getUint16(f.local + 28, true), raw = b.subarray(start, start + f.size);
      if (f.method === 0) { files[f.name] = raw; return null; }
      if (f.method !== 8) return Promise.reject(said(NOT_DECK));
      return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer().then(function (a) { files[f.name] = new Uint8Array(a); });
    })).then(function () {
      var dec = new TextDecoder("utf-8", { ignoreBOM: true }), texts = {}, trees = {}, again = {};
      return {
        names: list.map(function (f) { return f.name; }), torn: torn,
        has: function (name) { return Object.prototype.hasOwnProperty.call(files, name); },
        bytes: function (name) { if (!this.has(name)) throw new Error("There is no item named '" + name + "' in the archive"); return files[name]; },
        read: function (name) { if (!(name in texts)) { texts[name] = dec.decode(this.bytes(name)); if (torn[name]) texts[name] = texts[name].replace(/\uFFFD+$/, ""); } return texts[name]; },      // a letter cut in two is no letter
        // read once, however many slides ask (step OP1); `mend` (point F719): a text that does not close as it began read the other way, its broken marks mended
        tree: function (name) {
          var t = trees[name], text = t && !(this.mend && torn[name]) ? "" : this.read(name); if (t === undefined) { try { t = parse(text); } catch (e) { t = null; } trees[name] = t; if (!t || t.open) torn[name] = 1; }
          return t && !(this.mend && torn[name]) ? t : again[name] || (again[name] = parse(text, 1));
        }
      };
    }, function (e) { throw e && e.words ? e : said(NOT_DECK); });
  }
  function b64(bytes) {
    var s = "", i; for (i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }

  // ---- XML read as ElementTree reads it: tags and attributes as {namespace}name, the text of each element -----------------
  var NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
  function unent(t) { return t.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|amp|lt|gt|quot|apos);/g, function (m, e) { return e.charAt(0) === "#" ? String.fromCodePoint(e.charAt(1) === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : NAMED[e]; }); }
  var SPOILT = /<([^\w\s<>]?)([A-Za-z][\w.-]*:?[\w.-]*)([^<>]*)>?/g;      // a mark with a sign in it that does not belong there: before its name (a closing one's own is broken), after it, or its end missing
  function El(tag, attrib) { this.tag = tag; this.attrib = attrib; this.kids = []; this.text = null; }
  El.prototype.get = function (k) { return Object.prototype.hasOwnProperty.call(this.attrib, k) ? this.attrib[k] : null; };
  function steps(path) { return path.match(/(\{[^}]*\})?[^/{]+/g) || []; }
  El.prototype.findall = function (path) {
    var deep = path.indexOf(".//") === 0, st = steps(deep ? path.slice(3) : path), cur = [this];
    st.forEach(function (tag, i) {
      var next = [];
      cur.forEach(function (e) {
        if (deep && i === 0) e.iter(tag).forEach(function (d) { if (d !== e) next.push(d); });
        else e.kids.forEach(function (k) { if (k.tag === tag) next.push(k); });
      });
      cur = next;
    });
    return cur;
  };
  El.prototype.find = function (path) { var r = this.findall(path); return r.length ? r[0] : null; };
  El.prototype.iter = function (tag) { var out = []; (function walk(e) { if (!tag || e.tag === tag) out.push(e); e.kids.forEach(walk); })(this); return out; };
  // A text that is damaged is read on past the damage: what cannot be a mark is passed over (`open` says so). `mend`: read so that a broken mark spoils as little as can be: one whose name still
  // stands is that mark, with those of its values that can be read; a closing one closes the last of its name, or, where nothing of its name stands open, what it is the broken name of
  function like(a, b) { if (Math.abs(a.length - b.length) > 1) return false; var same = 0; for (var i = 0; i < Math.min(a.length, b.length); i++) if (a.charAt(i) === b.charAt(i)) same++; return same * 2 > a.length || same >= a.length - 1; }
  // the marks a slide's words, places and tables stand in, by their published names: a mark that is none of them but for one letter is that one; and where their names come from
  var MARKS = ("p:sld p:sldLayout p:sldMaster p:notes p:cSld p:spTree p:sp p:pic p:cxnSp p:grpSp p:graphicFrame p:nvSpPr p:nvPicPr p:nvGrpSpPr p:nvCxnSpPr p:nvGraphicFramePr p:cNvPr p:cNvSpPr p:cNvPicPr p:nvPr p:ph p:spPr p:grpSpPr p:txBody p:xfrm p:blipFill p:style " +
    "a:xfrm a:off a:ext a:chOff a:chExt a:prstGeom a:avLst a:bodyPr a:lstStyle a:p a:pPr a:r a:rPr a:t a:br a:fld a:endParaRPr a:solidFill a:schemeClr a:srgbClr a:graphic a:graphicData a:tbl a:tblPr a:tblGrid a:gridCol a:tr a:tc a:tcPr a:txBody a:blip a:stretch a:fillRect a:ln a:noFill").split(" "), HOMES = null;
  function named(name) {
    if (MARKS.indexOf(name) >= 0) return name;
    var l = MARKS.filter(function (k) { if (k.length !== name.length || k.length < 4) return false; var off = 0; for (var i = 0; i < k.length; i++) if (k.charAt(i) !== name.charAt(i)) off++; return off === 1; }); return l.length === 1 ? l[0] : name;
  }
  function parse(text, mend) {
    text = text.replace(/\r\n?/g, "\n"); HOMES = HOMES || { a: A.slice(1, -1), p: P.slice(1, -1), r: R.slice(1, -1) };
    var root = null, stack = [], names = [], next = 0, open = false, scopes = [Object.assign({ xml: "http://www.w3.org/XML/1998/namespace" }, mend ? HOMES : {})], re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[([\s\S]*?)\]\]>|<!DOCTYPE[^>]*>|<(\/?)([^\s/>]+)((?:\s+[^\s=]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g, m;
    function addText(t) { var top = stack[stack.length - 1]; if (top && !top.kids.length) top.text = (top.text || "") + t; }
    while ((m = re.exec(text))) {
      if (m.index !== next) open = true;                              // signs that are no part of such a text: it is damaged there
      if (mend && (m.index !== next || (m[3] !== undefined && !/^[A-Za-z][\w:.-]*$/.test(m[3])))) { SPOILT.lastIndex = Math.min(next, m.index); var sp = SPOILT.exec(text); if (sp && sp.index <= m.index) { re.lastIndex = SPOILT.lastIndex; m = [sp[0], undefined, sp[1], sp[2], sp[3], /\/$/.test(sp[3]) ? "/" : "", undefined]; } }
      next = re.lastIndex;
      if (m[6] !== undefined) { addText(unent(m[6])); continue; }
      if (m[1] !== undefined) { addText(m[1]); continue; }
      if (m[3] === undefined) continue;
      if (mend && m[3].indexOf(":") > 0) m[3] = named(m[3]);
      if (m[2]) {
        if (names[names.length - 1] !== m[3]) open = true;
        if (mend) { var n0 = names.lastIndexOf(m[3]); if (n0 < 0 && names.length && like(names[names.length - 1], m[3])) n0 = names.length - 1; if (n0 < 0) continue; stack.length = names.length = n0; scopes.length = n0 + 1; continue; }
        stack.pop(); names.pop(); scopes.pop(); continue;
      }
      var attrs = {}, raw = [], am, AR = /([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, scope = Object.create(scopes[scopes.length - 1]);
      while ((am = AR.exec(m[4] || ""))) {
        var k = am[1], val = unent((am[2] !== undefined ? am[2] : am[3]).replace(/[\t\n]/g, " "));
        if (k === "xmlns") scope[""] = val; else if (k.indexOf("xmlns:") === 0) scope[k.slice(6)] = mend && HOMES[k.slice(6)] && like(HOMES[k.slice(6)], val) ? HOMES[k.slice(6)] : val; else raw.push([k, val]);
      }
      var qn = function (name, isTag) { var c = name.indexOf(":"); if (c < 0) return isTag && scope[""] ? "{" + scope[""] + "}" + name : name; var ns = scope[name.slice(0, c)]; return ns !== undefined ? "{" + ns + "}" + name.slice(c + 1) : name; };
      raw.forEach(function (a) { attrs[qn(a[0], false)] = a[1]; });
      var e = new El(qn(m[3], true), attrs);
      if (stack.length) stack[stack.length - 1].kids.push(e); else if (!root) root = e;
      if (!m[5]) { stack.push(e); names.push(m[3]); scopes.push(scope); }
    }
    if (!root) throw new Error("no element found");
    if (open || stack.length || next !== text.length) root.open = true; return root;      // `open`: it does not close as it began: cut off, or damaged inside (point F719)
  }

  // ---- a presentation file's parts ----------------------------------------------------------------------------------------------
  var A = "{http://schemas.openxmlformats.org/drawingml/2006/main}", P = "{http://schemas.openxmlformats.org/presentationml/2006/main}",
    R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}", EMU = 914400.0, PT = 12700.0;
  var PRES = "ppt/presentation.xml";
  function rels(text) { return text.match(/<Relationship\b[^>]*?\/>/g) || []; }
  function dirname(p) { var i = p.lastIndexOf("/"); return i < 0 ? "" : p.slice(0, i).replace(/\/+$/, "") || (p.charAt(0) === "/" ? "/" : ""); }
  function basename(p) { return p.slice(p.lastIndexOf("/") + 1); }
  function normpath(p) {
    if (p === "") return ".";
    var abs = p.charAt(0) === "/", out = [];
    p.split("/").forEach(function (c) {
      if (c === "" || c === ".") return;
      if (c !== ".." || (!abs && !out.length) || (out.length && out[out.length - 1] === "..")) out.push(c);
      else if (out.length) out.pop();
    });
    var s = out.join("/"); return (abs ? "/" : "") + s || (abs ? "/" : ".");
  }
  function join(a, b) { return b.charAt(0) === "/" || a === "" ? b : a.replace(/\/?$/, "/") + b; }
  function relsOf(part) { return dirname(part) + "/_rels/" + basename(part) + ".rels"; }
  function attr(rel, name) { var m = new RegExp("\\b" + name + "=(?:\"([^\"]*)\"|'([^']*)')").exec(rel); return m ? m[1] || m[2] || "" : ""; }      // between double quotes or single ones, as the format allows
  function target(part, rel) { return normpath(join(dirname(part), attr(rel, "Target"))).replace(/^\//, ""); }      // written from the root (a part named by its whole path) by some programs: the same part (step OP1)
  function inches(v) { return round(int(v) / EMU, 4); }
  function words(e) { return e.iter(A + "t").map(function (t) { return t.text || ""; }).join(""); }

  // The slides in the order the presentation itself gives them, whatever their files are called
  function order(z) {
    var out = [], pres = z.read(PRES), r = relsOf(PRES);
    if (z.has(r)) {
      var by = {}; rels(z.read(r)).forEach(function (rel) { if (attr(rel, "TargetMode") !== "External") by[attr(rel, "Id")] = target(PRES, rel); });
      var lst = /<p:sldIdLst>([\s\S]*?)<\/p:sldIdLst>/.exec(pres), re = /<p:sldId\b[^>]*?r:id="([^"]+)"/g, m;
      while ((m = re.exec(lst ? lst[1] : ""))) if (by[m[1]] && z.has(by[m[1]]) && out.indexOf(by[m[1]]) < 0) out.push(by[m[1]]);
    }
    if (!out.length) {
      var num = function (p) { var k = /(\d+)\.xml$/.exec(p); return k ? int(k[1]) : 0; };
      out = z.names.filter(function (p) { return /^ppt\/slides\/[^/]+\.xml$/.test(p); }).sort(function (a, b) { return num(a) - num(b) || (a < b ? -1 : a > b ? 1 : 0); });
    }
    return out;
  }
  // what a slide's layout and master draw on it by themselves, apart from their placeholders, in paint order
  function spots(z, slide) {
    var c = chain(z, slide), lay = c[0], master = c[1], colour = c[2], ltext = z.read(lay), back = colour.bg1 || "FFFFFF", out = [];
    var list = (/<p:sldLayout\b[^>]*showMasterSp="0"/.test(ltext) ? [] : [master]).concat([lay]);
    list.forEach(function (part) {
      var rs = {}; if (z.has(relsOf(part))) rels(z.read(relsOf(part))).forEach(function (r) { rs[attr(r, "Id")] = r; });
      top(z.read(part)).forEach(function (shape) {
        if (shape.indexOf("<p:ph") >= 0) return;
        shape = shape.replace(/<a:hlink(?:Click|Hover)\b[^>]*?(?:\/>|>[\s\S]*?<\/a:hlink(?:Click|Hover)>)/g, "");
        shape = shape.replace(/<a:schemeClr val="(\w+)"(\/?)>/g, function (m, v, s) { return v in colour ? '<a:srgbClr val="' + colour[v] + '"' + s + ">" : m; });
        if (shape.indexOf("<a:schemeClr") < 0) shape = shape.split("</a:schemeClr>").join("</a:srgbClr>");
        var box = emu(shape), head = shape.indexOf("</p:spPr>") >= 0 ? shape.slice(0, shape.indexOf("</p:spPr>")) : "";
        if (shape.indexOf("<p:sp>") === 0 && box && !/<a:t>[^<]*\S[^<]*<\/a:t>/.test(shape) && head.indexOf("<a:ln><a:noFill/></a:ln>") >= 0 &&
            head.indexOf('<a:solidFill><a:srgbClr val="' + back + '"/></a:solidFill>') >= 0) {
          out = out.filter(function (f) { return !(f[1] && box[0] <= f[1][0] && box[1] <= f[1][1] && f[1][2] <= box[2] && f[1][3] <= box[3]); });
          return;
        }
        out.push([shape, box, part, rs]);
      });
    });
    return out;
  }
  function sizeOf(z) { var m = /<p:sldSz\b[^>]*?cx="(\d+)"[^>]*?cy="(\d+)"/.exec(z.read(PRES)); return [int(m[1]), int(m[2])]; }
  var XMLHEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  // the shapes standing directly in a slide's, a layout's or a master's tree, each as its own text, in paint order
  function top(xml) {
    var a = xml.indexOf("<p:spTree>"); if (a < 0) return [];
    var tree = xml.slice(a, xml.indexOf("</p:spTree>")), out = [], depth = 0, start = 0, re = /<(\/?)p:(sp|grpSp|pic|cxnSp|graphicFrame)>/g, m;
    while ((m = re.exec(tree))) {
      if (m[1]) { depth -= 1; if (depth === 0) out.push(tree.slice(start, m.index + m[0].length)); }
      else { if (depth === 0) start = m.index; depth += 1; }
    }
    return out;
  }
  function emu(shape) {
    var off = /<a:off x="(-?\d+)" y="(-?\d+)"\/>/.exec(shape), ext = /<a:ext cx="(\d+)" cy="(\d+)"\/>/.exec(shape);
    if (!off || !ext) return null;
    return [int(off[1]), int(off[2]), int(off[1]) + int(ext[1]), int(off[2]) + int(ext[2])];
  }
  function layoutOf(z, slide) { var r = rels(z.read(relsOf(slide))).filter(function (x) { return /\/slideLayout$/.test(attr(x, "Type")); })[0]; return r ? target(slide, r) : null; }
  function first(list, what) { if (!list.length) throw new Error("no " + what); return list[0]; }
  function chain(z, slide) {
    var lay = layoutOf(z, slide);
    if (!lay || !z.has(lay)) throw said("A slide of this file has no layout. Save it again as .pptx and choose that file.");
    var master = target(lay, first(rels(z.read(relsOf(lay))).filter(function (r) { return /\/slideMaster$/.test(attr(r, "Type")); }), "master"));
    var theme = target(master, first(rels(z.read(relsOf(master))).filter(function (r) { return /\/theme$/.test(attr(r, "Type")); }), "theme"));
    var scheme = {}, m, re = /<a:(dk1|lt1|dk2|lt2|accent\d|hlink|folHlink)><a:(?:srgbClr val|sysClr val="\w+" lastClr)="([0-9A-Fa-f]{6})"/g, tt = z.read(theme);
    while ((m = re.exec(tt))) scheme[m[1]] = m[2].toUpperCase();
    var cmap = /<p:clrMap ([^>]*)\/>/.exec(z.read(master)), names = {}, re2 = /(\w+)="(\w+)"/g;
    if (cmap) while ((m = re2.exec(cmap[1]))) names[m[1]] = m[2];
    var colour = {}; Object.keys(scheme).forEach(function (k) { colour[k] = scheme[k]; });
    Object.keys(names).forEach(function (k) { if (names[k] in scheme) colour[k] = scheme[names[k]]; });
    return [lay, master, colour];
  }
  function plain(z, slide) {
    var c = chain(z, slide), list = [slide, c[0], c[1]];
    for (var i = 0; i < list.length; i++) { var bg = /<p:bg>[\s\S]*?<\/p:bg>/.exec(z.read(list[i])); if (bg) return bg[0].indexOf("blipFill") < 0; }
    return true;
  }
  function marks(z, slide, start) {
    var found = spots(z, slide);
    var out = [], pics = [], id = start, k = 0;
    found.forEach(function (f) {
      var shape = f[0], part = f[2], rs = f[3], seen = {}, used = [], m, re = /\br:(\w+)="([^"]+)"/g, ok = true;
      while ((m = re.exec(shape))) if (!seen[m[1] + "\u0000" + m[2]]) { seen[m[1] + "\u0000" + m[2]] = 1; used.push([m[1], m[2]]); }
      used.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0; });
      for (var i = 0; i < used.length; i++) {
        var rel = rs[used[i][1]];
        if (used[i][0] !== "embed" || !rel || attr(rel, "TargetMode") === "External" || !/\/image$/.test(attr(rel, "Type"))) { ok = false; break; }
      }
      if (!ok) return;
      used.forEach(function (u) {
        k += 1; var nid = "rIdMark" + (start + k);
        shape = shape.split('r:embed="' + u[1] + '"').join('r:embed="' + nid + '"');
        pics.push({ id: nid, part: target(part, rs[u[1]]) });
      });
      out.push(shape.replace(/(<p:cNvPr id=")\d+(")/g, function (m0, a, b) { return id < start + 480 ? a + (id++) + b : m0; }));
    });
    return { xml: out.join(""), pics: pics };
  }
  // the cover as a pattern: the title placeholder takes @@TITLE@@ and the first other text placeholder the file leaves empty
  // takes @@BYLINE@@, found by what a placeholder is, never by its index or its name
  var EMPTY_P = /(<a:p>(?:<a:pPr[^>]*\/>|<a:pPr[^>]*>[\s\S]*?<\/a:pPr>)?)(<a:endParaRPr[^>]*\/>|<a:endParaRPr[^>]*>[\s\S]*?<\/a:endParaRPr>)?/;
  function typed(end, words) {                                      // words typed into an empty paragraph, as a presentation program writes them: its end properties become the run's
    return "<a:r>" + (end ? end.replace("<a:endParaRPr", "<a:rPr").replace("</a:endParaRPr>", "</a:rPr>") : '<a:rPr lang="en-US" dirty="0"/>') + "<a:t>" + words + "</a:t></a:r>";
  }
  function roles(cover) {
    var title = false, by = false, seen = { empty: null, subTitle: null, body: null }, at = -1;
    var wordsIn = function (sp) { return (sp.match(/<a:t>([^<]*)<\/a:t>/g) || []).map(function (t) { return t.replace(/^<a:t>|<\/a:t>$/g, ""); }).join("").trim(); };
    (cover.match(/<p:sp>[\s\S]*?<\/p:sp>/g) || []).forEach(function (sp, i) {
      var ph = /<p:ph\b([^>]*)\/?>/.exec(sp); if (!ph) return;
      var kind = /type="([^"]+)"/.exec(ph[1]); kind = kind ? kind[1] : "body";
      if (kind !== "body" && kind !== "subTitle") return;
      var key = wordsIn(sp) ? kind : "empty"; if (seen[key] === null) seen[key] = i;
    });
    var pick = seen.empty !== null ? seen.empty : seen.subTitle !== null ? seen.subTitle : seen.body;
    return cover.replace(/<p:sp>[\s\S]*?<\/p:sp>/g, function (sp) {
      at++;
      var ph = /<p:ph\b([^>]*)\/?>/.exec(sp); if (!ph) return sp;
      var kind = /type="([^"]+)"/.exec(ph[1]); kind = kind ? kind[1] : "body";
      var w = (sp.match(/<a:t>([^<]*)<\/a:t>/g) || []).map(function (t) { return t.replace(/^<a:t>|<\/a:t>$/g, ""); }).join("").trim(), hit = false;
      if ((kind === "title" || kind === "ctrTitle") && !title) {
        if (w) {
          sp = sp.replace(/(<a:t>)[^<]*(<\/a:t>)/, function (m, a, b) { hit = true; return a + "@@TITLE@@" + b; });
          sp = sp.replace(/(@@TITLE@@<\/a:t><\/a:r>)(?:<a:r>[\s\S]*?<\/a:r>)+/, "$1");
        } else sp = sp.replace(EMPTY_P, function (m, a, e) { hit = true; return a + typed(e, "@@TITLE@@"); });
        title = hit;
      } else if (at === pick && !by) {
        if (w) {                                                    // sample words give way: the first run with words keeps its look and takes the line; the rest goes
          var paras = sp.match(/<a:p>[\s\S]*?<\/a:p>|<a:p\/>/g) || [], keep = paras.filter(function (p) { return /<a:t>[^<]*\S[^<]*<\/a:t>/.test(p); })[0];
          var nw = keep.replace(/(<a:t>)[^<]*\S[^<]*(<\/a:t>)/, function (m, a, b) { hit = true; return a + "@@BYLINE@@" + b; });
          nw = nw.replace(/(@@BYLINE@@<\/a:t><\/a:r>)(?:\s*<a:(?:r|br|fld)\b[\s\S]*?<\/a:(?:r|br|fld)>|\s*<a:br\/>)+/, "$1");
          nw = nw.replace(/(<a:p>(?:<a:pPr[^>]*\/>|<a:pPr[^>]*>[\s\S]*?<\/a:pPr>)?)[\s\S]*?(<a:r>(?:(?!<\/a:r>)[\s\S])*@@BYLINE@@)/, "$1$2");
          var i0 = sp.indexOf(paras[0]), last = paras[paras.length - 1], i1 = sp.lastIndexOf(last) + last.length;
          sp = sp.slice(0, i0) + nw + sp.slice(i1);
        } else sp = sp.replace(EMPTY_P, function (m, a, e) { hit = true; return a + typed(e, "@@BYLINE@@"); });
        by = hit;
      }
      return sp;
    });
  }

  // ---- a slide as a drawing (the build's twin, engine/build/draw.py, was deleted at plan step D2; tests/templates/golden/) ------
  var PRESET = { black: "000000", white: "FFFFFF", red: "FF0000", green: "008000", blue: "0000FF", gray: "808080", grey: "808080", yellow: "FFFF00", orange: "FFA500", silver: "C0C0C0", navy: "000080", darkGreen: "006400", ltGray: "D3D3D3", dkGray: "A9A9A9" };
  var DASH = CV.DASHES;                                              // the presets' patterns: the canvas's one table (round step R6c)
  var TITLES = ["title", "ctrTitle"], PI = Math.PI;
  function isTitle(k) { return TITLES.indexOf(k) >= 0; }
  function radians(d) { return d * PI / 180; }
  function mod1(x) { var r = x % 1.0; return r < 0 ? r + 1.0 : r; }
  // a colour made lighter (`tint`: so much of it, the rest white) or darker (`shade`: the rest black) as the format means it: mixed as light is, never as the written figures are
  function mixed(c, v, white) { return c.map(function (x) { var l = (x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)) * v + (white ? 1 - v : 0); return l <= 0.0031308 ? l * 12.92 : 1.055 * Math.pow(l, 1 / 2.4) - 0.055; }); }
  function toHls(r, g, b) {
    var maxc = Math.max(r, g, b), minc = Math.min(r, g, b), sumc = maxc + minc, rangec = maxc - minc, l = sumc / 2.0, s, h;
    if (minc === maxc) return [0.0, l, 0.0];
    s = l <= 0.5 ? rangec / sumc : rangec / (2.0 - maxc - minc);
    var rc = (maxc - r) / rangec, gc = (maxc - g) / rangec, bc = (maxc - b) / rangec;
    h = r === maxc ? bc - gc : g === maxc ? 2.0 + rc - bc : 4.0 + gc - rc;
    return [mod1(h / 6.0), l, s];
  }
  function fromHls(h, l, s) {
    if (s === 0.0) return [l, l, l];
    var m2 = l <= 0.5 ? l * (1.0 + s) : l + s - (l * s), m1 = 2.0 * l - m2;
    var v = function (hue) { hue = mod1(hue); if (hue < 1 / 6) return m1 + (m2 - m1) * hue * 6.0; if (hue < 0.5) return m2; if (hue < 2 / 3) return m1 + (m2 - m1) * (2 / 3 - hue) * 6.0; return m1; };
    return [v(h + 1 / 3), v(h), v(h - 1 / 3)];
  }
  // ---- the presentation format's own forms (audit 2.3): `preset` is in templates/canvas.js;
  // here the adjustments a form carries in the file
  function adjusts(prst) {
    var out = {};
    (prst ? prst.findall(A + "avLst/" + A + "gd") : []).forEach(function (gd) {
      var f = (gd.get("fmla") || "").trim().split(/\s+/);
      if (f.length === 2 && f[0] === "val" && /^-?\d+$/.test(f[1])) out[gd.get("name") || ""] = int(f[1]);
    });
    return out;
  }
  function patternMarks(prst, fg) {                                  // the rule of `pattern_marks` in the build's former draw.py
    var k = String(prst || "").toLowerCase(), pre = function (l) { return l.some(function (p) { return k.indexOf(p) === 0; }); }, has = function (p) { return k.indexOf(p) >= 0; };
    var wd = pre(["lt", "nar"]) ? 0.4 : pre(["dk", "wd"]) ? 1.4 : 0.8;
    var line = function (d) { return '<path d="' + d + '" fill="none" stroke="' + fg[0] + '" stroke-width="' + n(wd) + '"' + (fg[1] < 1 ? ' stroke-opacity="' + n(fg[1]) + '"' : "") + (pre(["dash"]) ? ' stroke-dasharray="2 2"' : "") + "/>"; };
    var sq = function (x, y, z) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(z) + '" height="' + n(z) + '" fill="' + fg[0] + '"' + (fg[1] < 1 ? ' fill-opacity="' + n(fg[1]) + '"' : "") + "/>"; };
    var dot = function (share) { return sq((6 - 6 * Math.sqrt(share)) / 2, (6 - 6 * Math.sqrt(share)) / 2, 6 * Math.sqrt(share)); };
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
  function Reader(z, slide, key) {
    var c = chain(z, slide), self = this;
    this.z = z; this.key = key; this.lay = c[0]; this.master = c[1]; this.colour = c[2]; this.slide = slide;
    var theme = z.read(target(this.master, first(rels(z.read(relsOf(this.master))).filter(function (r) { return /\/theme$/.test(attr(r, "Type")); }), "theme")));
    var major = /<a:majorFont><a:latin typeface="([^"]+)"/.exec(theme), minor = /<a:minorFont><a:latin typeface="([^"]+)"/.exec(theme);
    this.fonts = { "+mj-lt": major ? major[1] : "", "+mn-lt": minor ? minor[1] : "" };
    var lines = /<a:lnStyleLst>([\s\S]*?)<\/a:lnStyleLst>/.exec(theme);
    this.widths = lines ? (lines[1].match(/<a:ln w="(\d+)"/g) || []).map(function (t) { return int(/(\d+)/.exec(t)[1]); }) : [];
    this.roots = {}; this.rels = {};
    [slide, this.lay, this.master].forEach(function (part) {
      self.roots[part] = z.tree(part);
      var name = relsOf(part), map = {};
      if (z.has(name)) rels(z.read(name)).forEach(function (r) { map[attr(r, "Id")] = target(part, r); });
      self.rels[part] = map;
    });
    var pres = z.tree(PRES), size = pres.find(P + "sldSz");
    this.w = int(size.get("cx")) / PT; this.h = int(size.get("cy")) / PT;
    this.dflt = pres.find(P + "defaultTextStyle");
    this.defs = []; this.plainForms = []; this.count = 0;
  }
  var RP = Reader.prototype;
  // what the reading of a whole presentation says beyond a cover's and a closing's (step OP1, templates/deckread.js): each a question asked where this
  // reader has no twin for a thing; none here
  ["formMore", "photoMore", "fillMore", "lineMore", "seeMore", "cellFill", "cellMore", "runMore", "laid"].forEach(function (k) { RP[k] = function () { return null; }; });
  RP.members = function (g) { return g.kids; };
  RP.tone = function (node) {
    if (!node) return null;
    var tag = node.tag.replace(A, ""), hexv = tag === "srgbClr" ? node.get("val") : tag === "schemeClr" ? this.colour[node.get("val")] : tag === "prstClr" ? PRESET[node.get("val")] : tag === "sysClr" ? node.get("lastClr") : null;
    if (!hexv) return null;
    var c = [0, 2, 4].map(function (i) { return parseInt(hexv.slice(i, i + 2), 16) / 255.0; }), alpha = 1.0;
    node.kids.forEach(function (k) {
      var name = k.tag.replace(A, ""), v = int(k.get("val") || 0) / 100000.0;
      if (name === "alpha") alpha = v;
      else if (name === "lumMod" || name === "lumOff") { var hls = toHls(c[0], c[1], c[2]), ll = Math.min(1.0, Math.max(0.0, name === "lumMod" ? hls[1] * v : hls[1] + v)); c = fromHls(hls[0], ll, hls[2]); }
      else if (name === "shade" || name === "tint") c = mixed(c, v, name === "tint");
    });
    return ["#" + c.map(function (x) { var k = round(Math.min(1.0, Math.max(0.0, x)) * 255); return (k < 16 ? "0" : "") + k.toString(16).toUpperCase(); }).join(""), alpha];
  };
  function firstColour(node) {
    if (!node) return null;
    for (var i = 0; i < node.kids.length; i++) if ([A + "srgbClr", A + "schemeClr", A + "prstClr", A + "sysClr"].indexOf(node.kids[i].tag) >= 0) return node.kids[i];
    return null;
  }
  RP.uid = function (kind) { this.count += 1; return this.key + "-" + kind + this.count; };
  RP.paint = function (node, flip) {
    flip = flip || [false, false];
    if (!node) return null;
    var tag = node.tag.replace(A, ""), self = this;
    if (tag === "noFill") return ["none", 1.0];
    if (tag === "solidFill") return this.tone(firstColour(node)) || null;
    if (tag === "gradFill") {
      var stops = [];
      node.findall(A + "gsLst/" + A + "gs").forEach(function (gs) { var c = self.tone(firstColour(gs)); if (c) stops.push([int(gs.get("pos") || 0) / 1000.0, c]); });
      if (!stops.length) return null;
      stops = stops.map(function (s, i) { return [s, i]; }).sort(function (a, b) { return a[0][0] - b[0][0] || a[1] - b[1]; }).map(function (x) { return x[0]; });
      var body = stops.map(function (s) { return '<stop offset="' + n(s[0]) + '%" stop-color="' + s[1][0] + '"' + (s[1][1] < 1 ? ' stop-opacity="' + n(s[1][1]) + '"' : "") + "/>"; }).join("");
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
      var fg = this.tone(firstColour(node.find(A + "fgClr"))) || ["#000000", 1.0], bg = this.tone(firstColour(node.find(A + "bgClr"))) || ["#FFFFFF", 1.0], pid = this.uid("p");
      this.defs.push('<pattern id="' + pid + '" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="' + bg[0] + '"' + (bg[1] < 1 ? ' fill-opacity="' + n(bg[1]) + '"' : "") + "/>" + patternMarks(node.get("prst"), fg) + "</pattern>");
      return ["url(#" + pid + ")", 1.0];
    }
    return null;
  };
  // ---- a shape of a slide of a theme's own as one of the page's own kinds (round step R6b; the owner's observation 40: "Everything from
  // the file becomes modifiable"). What the reading says of a shape beside its drawing, in plain values, so the canvas can make it a
  // shape, a line, a picture or a text of its own (PORTAL.canvas.fromFile, `fileKind`): its form by its own name with its adjustments,
  // its fill (one colour, or a gradient's stops with their places and its angle), its outline (colour, width, dash, the heads of a
  // line), its drop shadow, a picture's part and its cuts. `own`: 1 where the canvas draws all of it; else `why`, what it has no twin
  // for ("form", "fill", "outline", "words", "picture"). Rules on what a shape is, never on its name or its file
  RP.fillOf = function (node, flip) {
    if (!node) return null;
    var tag = node.tag.replace(A, ""), self = this;
    if (tag === "noFill") return { none: 1 };
    if (tag === "solidFill") { var c = this.tone(firstColour(node)); return c ? { c: c[0], a: c[1] } : null; }
    if (tag !== "gradFill") return null;
    var stops = [];
    node.findall(A + "gsLst/" + A + "gs").forEach(function (gs) { var c = self.tone(firstColour(gs)); if (c) stops.push([int(gs.get("pos") || 0) / 1000.0, c]); });
    if (stops.length < 2 || stops.length > 8) return null;
    stops = stops.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return a[0][0] - b[0][0] || a[1] - b[1]; }).map(function (x) { return x[0]; });
    var lin = node.find(A + "lin"), rad = !lin && !!node.find(A + "path"), ang = lin ? int(lin.get("ang") || 0) / 60000.0 : 0;
    if (flip && flip[0]) ang = 180 - ang;
    if (flip && flip[1]) ang = -ang;
    return { gs: stops.map(function (x) { var o = { p: round(Math.max(0, Math.min(100, x[0])), 2), c: x[1][0] }; if (x[1][1] < 1) o.a = Math.round((1 - x[1][1]) * 100); return o; }), kind: rad ? "rad" : "lin", ang: round(((ang % 360) + 360) % 360, 2) };
  };
  var OWN_HEADS = { triangle: "tri", arrow: "arrow", stealth: "stealth", oval: "oval", diamond: "diamond" };
  // (since plan step SH1 a flowchart's process, alternate process, terminator and decision are kinds of the gallery: read as themselves,
  // so a flowchart written back keeps what its boxes mean; decision 1902)
  var OWN_FORMS = { rect: ["rect"], ellipse: ["ellipse"], roundRect: ["roundRect"],
    line: ["line"], straightConnector1: ["line"], bentConnector3: ["elbow"], bentConnector2: ["elbow", null, "hv"], curvedConnector3: ["curve"], curvedConnector2: ["curve", null, "hv"] };
  function ownForm(kind, av) {                                         // the page's form for a form of the file: [name, adjustments, a line's way], or null
    if (Object.prototype.hasOwnProperty.call(OWN_FORMS, kind)) {
      var f = OWN_FORMS[kind]; if (/Connector3$/.test(kind) && Object.keys(av).some(function (k) { return av[k] !== 50000; })) return null;      // a bend moved off the middle has no twin
      return [f[0], f[1] || (f[0] === "roundRect" ? av : {}), f[2] || ""];
    }
    return (CV.FORMS || []).indexOf(kind) >= 0 || ((CV.PRESETS || []).indexOf(kind) >= 0 && (CV.LINES || []).indexOf(kind) < 0) ? [kind, av, ""] : null;
  }
  RP.shadow = function (pr) {
    var sh = pr ? pr.find(A + "effectLst/" + A + "outerShdw") : null;
    if (!sh) return "";
    var c = this.tone(firstColour(sh)) || ["#000000", 0.4], dist = int(sh.get("dist") || 0) / PT, ang = radians(int(sh.get("dir") || 0) / 60000.0), fid = this.uid("s");
    this.defs.push('<filter id="' + fid + '" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="' + n(dist * Math.cos(ang)) + '" dy="' + n(dist * Math.sin(ang)) + '" stdDeviation="' + n(int(sh.get("blurRad") || 0) / PT / 2) + '" flood-color="' + c[0] + '" flood-opacity="' + n(c[1]) + '"/></filter>');
    return ' filter="url(#' + fid + ')"';
  };
  RP.outline = function (pr, w, h) {
    var cust = pr ? pr.find(A + "custGeom") : null;
    if (cust) {
      var out = [];
      cust.findall(A + "pathLst/" + A + "path").forEach(function (path) {
        var pw = parseFloat(path.get("w") || 0), ph = parseFloat(path.get("h") || 0), sx = pw ? w / pw : 1 / PT, sy = ph ? h / ph : 1 / PT, d = [], cur = [0.0, 0.0];
        var at = function (pt) { return [parseFloat(pt.get("x")) * sx, parseFloat(pt.get("y")) * sy]; };
        path.kids.forEach(function (cmd) {
          var name = cmd.tag.replace(A, ""), pts = cmd.findall(A + "pt").map(at);
          if (name === "moveTo" && pts.length) d.push("M" + n(pts[0][0]) + " " + n(pts[0][1]));
          else if (name === "lnTo" && pts.length) d.push("L" + n(pts[0][0]) + " " + n(pts[0][1]));
          else if (name === "cubicBezTo" && pts.length === 3) d.push("C" + pts.map(function (p) { return n(p[0]) + " " + n(p[1]); }).join(" "));
          else if (name === "quadBezTo" && pts.length === 2) d.push("Q" + pts.map(function (p) { return n(p[0]) + " " + n(p[1]); }).join(" "));
          else if (name === "arcTo") {
            var rx = parseFloat(cmd.get("wR")) * sx, ry = parseFloat(cmd.get("hR")) * sy, st = radians(int(cmd.get("stAng")) / 60000.0), sw = radians(int(cmd.get("swAng")) / 60000.0);
            var cx = cur[0] - rx * Math.cos(st), cy = cur[1] - ry * Math.sin(st);
            pts = [[cx + rx * Math.cos(st + sw), cy + ry * Math.sin(st + sw)]];
            d.push("A" + n(rx) + " " + n(ry) + " 0 " + (Math.abs(sw) > PI ? 1 : 0) + " " + (sw > 0 ? 1 : 0) + " " + n(pts[0][0]) + " " + n(pts[0][1]));
          } else if (name === "close") d.push("Z");
          if (pts.length) cur = pts[pts.length - 1];
        });
        var shade = { lighten: "lt", lightenLess: "ltl", darken: "dk", darkenLess: "dkl" }[path.get("fill")];      // a face of a shape with depth (plan step SH10): the format's own lighter or darker path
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
    var got = kind !== "rect" && kind !== "flowChartProcess" ? CV.preset(kind, w, h, adjusts(prst)) : null;
    if (got) return [got, "path"];
    if (kind !== "rect" && kind !== "flowChartProcess") this.plainForms.push(kind);      // a form this reader does not know: its box
    return [[["M0 0 H" + n(w) + " V" + n(h) + " H0 Z", true, true]], "rect"];
  };
  function place(xfrm) {
    var off = xfrm.find(A + "off"), ext = xfrm.find(A + "ext");
    var x = int(off.get("x")) / PT, y = int(off.get("y")) / PT, w = int(ext.get("cx")) / PT, h = int(ext.get("cy")) / PT, t = "translate(" + n(x) + " " + n(y) + ")";
    var rot = int(xfrm.get("rot") || 0) / 60000.0;
    if (rot) t += " rotate(" + n(rot) + " " + n(w / 2) + " " + n(h / 2) + ")";
    var fh = xfrm.get("flipH") === "1", fv = xfrm.get("flipV") === "1";
    if (fh || fv) t += " translate(" + n(fh ? w : 0) + " " + n(fv ? h : 0) + ") scale(" + (fh ? "-1" : "1") + " " + (fv ? "-1" : "1") + ")";
    return [x, y, w, h, t, rot, [fh, fv]];
  }
  // ---- a member of a group as it stands on the slide (round step R6; the owner's observation 40.2d: a group "should open into its
  // own things"): its own place led through each group it stands in, innermost first, by the canvas's one rule (PORTAL.canvas.groupIn);
  // its drawing is made at its own size and drawn as much wider and higher as the groups make it. `via`: the groups' frames, outermost first
  function frameOf(xfrm) {
    var pl = place(xfrm), ch = xfrm.find(A + "chOff"), ce = xfrm.find(A + "chExt"), has = ch && ce && int(ce.get("cx")) && int(ce.get("cy"));
    return { x: pl[0], y: pl[1], w: pl[2], h: pl[3], rot: pl[5], fh: pl[6][0], fv: pl[6][1], cx: has ? int(ch.get("x")) / PT : pl[0], cy: has ? int(ch.get("y")) / PT : pl[1], cw: has ? int(ce.get("cx")) / PT : pl[2], ch: has ? int(ce.get("cy")) / PT : pl[3] };
  }
  function through(pl, via) {
    var b = { x: pl[0], y: pl[1], w: pl[2], h: pl[3], rot: pl[5], fh: pl[6][0], fv: pl[6][1] };
    for (var i = via.length - 1; i >= 0; i--) b = CV.groupIn(b, via[i]);
    var kx = pl[2] > 0 ? b.w / pl[2] : 1, ky = pl[3] > 0 ? b.h / pl[3] : 1, t = "translate(" + n(b.x) + " " + n(b.y) + ")";
    if (b.rot) t += " rotate(" + n(b.rot) + " " + n(b.w / 2) + " " + n(b.h / 2) + ")";
    if (b.fh || b.fv) t += " translate(" + n(b.fh ? b.w : 0) + " " + n(b.fv ? b.h : 0) + ") scale(" + (b.fh ? "-1" : "1") + " " + (b.fv ? "-1" : "1") + ")";
    if (Math.abs(kx - 1) > 1e-6 || Math.abs(ky - 1) > 1e-6) t += " scale(" + n(kx) + " " + n(ky) + ")";
    return [b.x, b.y, b.w, b.h, t, b.rot, [!!b.fh, !!b.fv]];
  }
  RP.levels = function (sp, twins, kind, lvl) {
    var tag = A + "lvl" + (lvl + 1) + "pPr", out = [];
    [sp].concat(twins).forEach(function (node) { var ls = node ? node.find(P + "txBody/" + A + "lstStyle") : null; if (ls && ls.find(tag)) out.push(ls.find(tag)); });
    if (kind !== null && kind !== undefined) {
      var style = this.roots[this.master].find(P + "txStyles/" + P + (isTitle(kind) ? "titleStyle" : "bodyStyle"));
      if (style && style.find(tag)) out.push(style.find(tag));
    }
    if (this.dflt && this.dflt.find(tag)) out.push(this.dflt.find(tag));
    return out;
  };
  RP.run = function (rpr, levels, style, title) {
    var ch = (rpr ? [rpr] : []).concat(levels.filter(function (lv) { return lv.find(A + "defRPr"); }).map(function (lv) { return lv.find(A + "defRPr"); }));
    var at = function (name) { for (var i = 0; i < ch.length; i++) if (ch[i].get(name) !== null) return ch[i].get(name); return null; };
    var ref = style ? style.find(A + "fontRef") : null, self = this;
    var colour = rpr && rpr.find(A + "solidFill") ? this.tone(firstColour(rpr.find(A + "solidFill"))) : null;
    if (!colour && ref) colour = this.tone(firstColour(ref));
    for (var i = 0; i < ch.length && !colour; i++) if (ch[i].find(A + "solidFill")) colour = self.tone(firstColour(ch[i].find(A + "solidFill")));
    var font = null;
    for (i = 0; i < ch.length; i++) { var latin = ch[i].find(A + "latin"); if (latin && latin.get("typeface")) { font = latin.get("typeface"); break; } }
    font = font ? (font in this.fonts ? this.fonts[font] : font) : this.fonts[title ? "+mj-lt" : "+mn-lt"];
    var out = { pt: int(at("sz") || 1800) / 100.0, c: (colour || ["#000000", 1.0])[0], f: font || "" };
    if (colour && colour[1] < 1) out.o = round(colour[1], 3);
    if (at("b") === "1") out.b = 1;
    if (at("i") === "1") out.i = 1;
    if (at("spc") && int(at("spc"))) out.sp = int(at("spc")) / 100.0;
    if (at("cap") === "all") out.cap = 1;
    var sh = rpr ? rpr.find(A + "effectLst/" + A + "outerShdw") : null;
    if (sh) {
      var c = this.tone(firstColour(sh)) || ["#000000", 0.4], dist = int(sh.get("dist") || 0) / PT, ang = radians(int(sh.get("dir") || 0) / 60000.0);
      out.sh = [round(dist * Math.cos(ang), 2), round(dist * Math.sin(ang), 2), round(int(sh.get("blurRad") || 0) / PT, 2), c[0], round(c[1], 2)];
    }
    return out;
  };
  RP.text = function (sp, twins, kind) {
    var body = sp.find(P + "txBody"), self = this;
    if (!body) return null;
    var bodies = [body.find(A + "bodyPr")].concat(twins.map(function (t) { return t ? t.find(P + "txBody/" + A + "bodyPr") : null; })).filter(Boolean);
    var of = function (name, otherwise) { for (var i = 0; i < bodies.length; i++) if (bodies[i].get(name) !== null) return bodies[i].get(name); return otherwise; };
    var style = sp.find(P + "style"), paras = [], fit = bodies.length ? bodies[0].find(A + "normAutofit") : null;
    var scale = fit ? int(fit.get("fontScale") || 100000) / 100000.0 : 1.0;
    body.findall(A + "p").forEach(function (p) {
      var ppr = p.find(A + "pPr"), lvl = ppr ? int(ppr.get("lvl") || 0) : 0, levels = self.levels(sp, twins, kind, lvl), mk = (ppr ? [ppr] : []).concat(levels);
      var mark = function (name, otherwise) { for (var i = 0; i < mk.length; i++) if (mk[i].get(name) !== null) return mk[i].get(name); return otherwise === undefined ? null : otherwise; };
      var runs = [], line = { al: { ctr: "center", r: "right", just: "justify" }[mark("algn")] || "left" };
      var pad = (int(mark("marL", 0)) + int(mark("indent", 0))) / PT;
      if (pad > 0) line.ml = round(pad, 2);
      for (var i = 0; i < mk.length; i++) { var pct = mk[i].find(A + "lnSpc/" + A + "spcPct"); if (pct) { if (int(pct.get("val")) !== 100000) line.ls = int(pct.get("val")) / 100000.0; break; } }
      p.kids.forEach(function (k) {
        if (k.tag === A + "r") {
          var look = self.run(k.find(A + "rPr"), levels, style, isTitle(kind));
          look.t = k.findall(A + "t").map(function (t) { return t.text || ""; }).join("");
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
    var any = paras.some(function (l) { return l.runs.some(function (r) { return r.t.trim(); }); });
    var warp = bodies.length && bodies[0].find(A + "prstTxWarp") ? bodies[0].find(A + "prstTxWarp").get("prst") : "";
    // how its words fit their box (a slide of its own made editable, plan step S8): the first of the chain that says it; none when none says
    var auto = "none"; for (var bi = 0; bi < bodies.length; bi++) { if (bodies[bi].find(A + "normAutofit")) { auto = "shrink"; break; } if (bodies[bi].find(A + "spAutoFit")) { auto = "grow"; break; } if (bodies[bi].find(A + "noAutofit")) break; }
    return { paras: paras, words: any, ins: [["lIns", 91440], ["tIns", 45720], ["rIns", 91440], ["bIns", 45720]].map(function (q) { return int(of(q[0], q[1])) / PT; }),
      anchor: of("anchor", "t"), wrap: of("wrap", "square") !== "none", warp: warp, fit: auto };
  };
  // the curves a file's words may follow that the page draws as its own (round step R6d: PORTAL.canvas.curve)
  var WARP = { textArchUp: "arch", textArchDown: "archdn", textCircle: "circle" };
  function oneLook(wd) {                                             // every run of its words in one look, its paragraphs alike
    var rs = []; wd.paras.forEach(function (l) { l.runs.forEach(function (r) { if (r.t.trim()) rs.push(r); }); });
    var lk = function (r) { return [r.f, r.pt, r.c, r.b || 0, r.i || 0, r.sp || 0, r.cap || 0, r.o || 1].join("|"); };
    return !!rs.length && rs.every(function (r) { return lk(r) === lk(rs[0]); }) && wd.paras.every(function (l) { return !l.ml && (l.al || "left") === (wd.paras[0].al || "left"); });
  }
  var FILLS = ["noFill", "solidFill", "gradFill", "blipFill", "pattFill", "grpFill"].map(function (t) { return A + t; });
  RP.shape = function (sp, twins, kind, isTop, role, inherit, part, via) {
    twins = (twins || []).slice(); kind = kind === undefined ? null : kind; isTop = isTop === undefined ? true : isTop; role = role || "";
    var self = this, prs = [sp].concat(twins).filter(function (node) { return node && node.find(P + "spPr"); }).map(function (node) { return node.find(P + "spPr"); });
    var xfrm = null; for (var i = 0; i < prs.length; i++) if (prs[i].find(A + "xfrm")) { xfrm = prs[i].find(A + "xfrm"); break; }
    if (!xfrm || !xfrm.find(A + "off")) return ["", null, null];
    var pl = place(xfrm), x = pl[0], y = pl[1], w = pl[2], h = pl[3], t = pl[4], rot = pl[5], flip = pl[6];
    var on = via ? through(pl, via) : null, X = on ? on[0] : x, Y = on ? on[1] : y, W = on ? on[2] : w, H = on ? on[3] : h, ROT = on ? on[5] : rot;      // where it stands on the slide
    if (on) t = on[4];
    var pr = prs.length ? prs[0] : null, style = sp.find(P + "style");
    var geom = pr; for (i = 0; i < prs.length; i++) if (prs[i].find(A + "custGeom") || prs[i].find(A + "prstGeom")) { geom = prs[i]; break; }
    var ol = this.outline(geom, w, h), paths = ol[0], form = ol[1], fill = null, photo = null, fillNode = null, strokeNode = null;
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
      this.defs.push('<clipPath id="' + cid + '">' + paths.filter(function (pth) { return pth[0] && pth[1]; }).map(function (pth) { return '<path d="' + pth[0] + '"' + ((pth[0].match(/M/g) || []).length > 1 ? ' clip-rule="evenodd"' : "") + "/>"; }).join("") + "</clipPath>");
      var fw = w / Math.max(0.01, 1 - photo[1][0] - photo[1][2]), fh = h / Math.max(0.01, 1 - photo[1][1] - photo[1][3]);
      // a picture that does not turn with its form (rotWithShape="0", round step R5: the owner's observation 40.2e) stands upright in the
      // form's box, turned back round its middle inside the cut, which turns with the form (one flip of the form turns it the other way)
      // the picture then fills the upright box round the turned form (as wide and high as the form stands on the slide), centred on it
      // inside a turned group it is the whole turn on the slide that it stays upright against, and the flips it stands with there (round step R6b)
      var upR = on ? ROT : rot, upF = on ? on[6] : flip, up = photo[2] && upR ? ' transform="rotate(' + n(upF[0] !== upF[1] ? upR : -upR) + " " + n(w / 2) + " " + n(h / 2) + ')"' : "", bx = 0, by = 0;
      if (up) {
        var ca = Math.abs(Math.cos(upR * PI / 180)), sa = Math.abs(Math.sin(upR * PI / 180)), bw = w * ca + h * sa, bh = w * sa + h * ca;
        bx = (w - bw) / 2; by = (h - bh) / 2; fw = bw / Math.max(0.01, 1 - photo[1][0] - photo[1][2]); fh = bh / Math.max(0.01, 1 - photo[1][1] - photo[1][3]);
      }
      var img = '<image data-part="' + esc(photo[0]) + '"' + (this.ids ? ' data-fr="' + (up ? n(bx) + " " + n(by) + " " + n(bw) + " " + n(bh) : "0 0 " + n(w) + " " + n(h)) + '"' : "") + ' x="' + n(bx - photo[1][0] * fw) + '" y="' + n(by - photo[1][1] * fh) + '" width="' + n(fw) + '" height="' + n(fh) + '" preserveAspectRatio="none"';      // `data-fr`: the frame the picture fills, for a picture put in its place (round step R6)
      out += up ? '<g clip-path="url(#' + cid + ')">' + img + up + "/></g>" : img + ' clip-path="url(#' + cid + ')"/>';
    }
    if (fill[0] !== "none" || line || (role && fill[0] !== "none")) {
      var dbl = ln && ln.get("cmpd") === "dbl" && form === "ellipse" && line && fill[0] === "none";
      paths.forEach(function (pth) {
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
        var SHD = pth[3] && CV.SHADED ? CV.SHADED[pth[3]] : null;
        if (SHD && f[0] !== "none") out += '<path d="' + d + '" fill="' + SHD[0] + '" fill-opacity="' + n(SHD[1] * f[1]) + '"/>';      // laid over it at the format's two strengths, as SH1's faces
      });
    }
    var note = null;
    if (wd && (wd.words || role)) {
      var ownWarp = !!(this.ids && wd.warp && WARP[wd.warp] && oneLook(wd));      // words on a curve the page draws (round step R6d): a text of the page, not a drawing
      if ((wd.warp && !ownWarp) || !isTop) out += wd.warp ? this.curved(wd, w, h) : this.lines(wd, w, h);
      else {
        note = { x: round(X, 2), y: round(Y, 2), w: round(W, 2), h: round(H, 2), ins: wd.ins.map(function (v) { return round(v, 2); }), anchor: wd.anchor, wrap: wd.wrap, paras: wd.paras };
        if (ROT) note.rot = round(ROT, 2);
        if (this.ids && part === this.slide) note.fit = wd.fit;      // a slide of its own: how its words fit their box, kept when it is made editable
      }
    }
    if (out) out = '<g transform="' + t + '"' + this.shadow(pr) + ">" + out + "</g>";
    var mask = form === "rect" && !(wd && wd.words) && fill[1] >= 1 && !line && fill[0].charAt(0) === "#" ? fill[0] : "";
    // what it is and how it is painted, for the page that makes it a thing of its own (round step R6): a line, a picture in a form or
    // a shape; its one fill colour and its outline where it has them
    var as = { k: photo ? "pic" : sp.tag === P + "cxnSp" || form === "line" || /Connector\d$/.test(form || "") ? "line" : "shape" };
    if (!photo && fill[0].charAt(0) === "#") { as.fill = fill[0]; if (fill[1] < 1) as.fa = Math.round((1 - fill[1]) * 100); } else if (!photo && fill[0] !== "none") as.grad = 1;
    if (line && stroke[0].charAt(0) === "#") { as.ln = stroke[0]; as.lw = round(width, 2); }
    if (this.ids) {                                                    // as one of the page's own kinds (round step R6b)
      var why = "", pg = geom ? geom.find(A + "prstGeom") : null, cg = geom ? geom.find(A + "custGeom") : null, of = cg ? null : ownForm(pg ? pg.get("prst") : "rect", adjusts(pg)), FL = on ? on[6] : flip;
      if (!of) of = this.formMore(cg, pg, w, h, as);
      if (!of) why = "form";
      else { as.p = of[0]; if (Object.keys(of[1]).length) as.av = of[1]; if (of[2]) as.way = of[2]; if (/^(line|elbow|curve)$/.test(of[0])) as.k = "line"; }
      if (FL[0]) as.fh = 1; if (FL[1]) as.fv = 1;
      if (photo && this.photoMore(photo, of, as, { words: !!(wd && wd.words), line: !!line, up: !!(photo[2] && (on ? ROT : rot)), node: fillNode })) {}
      else if (photo) {
        if (!of || of[0] !== "rect" || (wd && wd.words) || line || (photo[2] && (on ? ROT : rot)) || photo[1].some(function (v) { return v < -4; })) why = why || "picture";
        else { as.part = photo[0]; as.crop = photo[1].map(function (v) { return round(Math.max(-4, Math.min(0.95, v)), 4); }); }      // a cut below nothing: the picture fitted inside its frame (round step R6c: the page stands it where it shows)
      } else if (as.k !== "line") {
        var fo = fillNode && fillNode.tag !== A + "grpFill" ? this.fillOf(fillNode, flip) : null;
        if (fo && fo.gs) { as.gs = fo.gs; as.gk = fo.kind; if (fo.kind === "lin") as.ga = fo.ang; }
        else if (fill[0] !== "none" && fill[0].charAt(0) !== "#" && !this.fillMore(fillNode, as)) why = why || "fill";      // a pattern, or a fill this reader does not say in values
      }
      if (line) {
        if (stroke[0].charAt(0) !== "#") { if (!this.lineMore(strokeNode, as, width)) why = why || "outline"; }
        else if (stroke[1] < 0.95 && !this.seeMore(as, stroke[1])) { if (as.k === "line" || (!photo && fill[0] === "none" && !(wd && wd.words))) as.la = Math.round(stroke[1] * 100); else why = why || "outline"; }      // a see-through outline: the whole thing's strength where the outline is all it draws
        var cm = ln ? ln.get("cmpd") || "" : ""; if (/^(dbl|thickThin|thinThick|tri)$/.test(cm)) as.cmpd = cm;      // a double or triple outline, as a value (round step R6d)
        var dv = ln && ln.find(A + "prstDash") ? ln.find(A + "prstDash").get("val") || "" : ln && ln.find(A + "custDash") ? "dash" : "";
        if (dv && dv !== "solid") { as.ld = /dot/i.test(dv) && !/dash/i.test(dv) ? "dot" : "dash"; if (Object.prototype.hasOwnProperty.call(DASH, dv)) as.dp = dv; }      // its exact preset (round step R6c)
        if (ln && (ln.get("cap") === "rnd" || ln.get("cap") === "sq")) as.cap = ln.get("cap");
        if (as.k === "line" && sp.tag === P + "cxnSp") {                // the things its ends are joined to in the file (round step R6c)
          var cx = sp.find(P + "nvCxnSpPr/" + P + "cNvCxnSpPr"), c1 = cx ? cx.find(A + "stCxn") : null, c2 = cx ? cx.find(A + "endCxn") : null;
          if (c1 && /^\d{1,9}$/.test(c1.get("id") || "")) as.j1 = c1.get("id"); if (c2 && /^\d{1,9}$/.test(c2.get("id") || "")) as.j2 = c2.get("id");
        }
        if (as.k === "line" && ln) { var he = ln.find(A + "headEnd"), te = ln.find(A + "tailEnd"); if (he && OWN_HEADS[he.get("type")]) as.a1 = OWN_HEADS[he.get("type")]; if (te && OWN_HEADS[te.get("type")]) as.a2 = OWN_HEADS[te.get("type")]; }
      } else if (as.k === "line") why = why || "outline";              // a line with nothing to draw it
      // words on a curve the page draws (round step R6d), and whether every run of its words wears one look (the page's shape holds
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
  RP.fxOf = function (pr, as) {                                        // a thing's effects, as values
    var osh = pr ? pr.find(A + "effectLst/" + A + "outerShdw") : null;
    var ish = pr ? pr.find(A + "effectLst/" + A + "innerShdw") : null, sft = pr ? pr.find(A + "effectLst/" + A + "softEdge") : null;      // an inner shadow and soft edges, as values (round step R6c)
    if (ish) { var ic = this.tone(firstColour(ish)) || ["#000000", 0.4], idd = int(ish.get("dist") || 0) / PT, ia = radians(int(ish.get("dir") || 0) / 60000.0); as.ix = [round(idd * Math.cos(ia), 2), round(idd * Math.sin(ia), 2), round(int(ish.get("blurRad") || 0) / PT / 2, 2), ic[0], Math.round(ic[1] * 100)]; }
    if (sft && int(sft.get("rad") || 0) > 0) as.soft = round(int(sft.get("rad")) / PT, 2);
    var glw = pr ? pr.find(A + "effectLst/" + A + "glow") : null;      // a glow, as values (round step R12; decision 799 left it)
    if (glw && int(glw.get("rad") || 0) > 0) { var gc = this.tone(firstColour(glw)) || ["#FFC000", 0.6]; as.gl = [round(int(glw.get("rad")) / PT, 2), gc[0], Math.round(gc[1] * 100)]; }
    if (osh) { var oc = this.tone(firstColour(osh)) || ["#000000", 0.4], od = int(osh.get("dist") || 0) / PT, oa = radians(int(osh.get("dir") || 0) / 60000.0); as.fx = [round(od * Math.cos(oa), 2), round(od * Math.sin(oa), 2), round(int(osh.get("blurRad") || 0) / PT / 2, 2), oc[0], Math.round(oc[1] * 100)]; }      // its blur as the page draws a drop shadow's (half the file's radius: as this reader's own drawing has it)
  };
  function upper(c) { return c.toUpperCase() === c && c.toLowerCase() !== c; }
  function advance(text, look) {
    var em = 0; for (var i = 0; i < text.length; i++) { var c = text.charAt(i); em += c === " " ? 0.26 : upper(c) ? 0.64 : 0.5; }
    em *= look.b ? 1.06 : 1.0;
    return em + text.length * (look.sp || 0) / look.pt;
  }
  function styleOf(look, size) {
    return 'font-family="' + esc((look.f ? "'" + look.f + "', " : "") + (CV.standIn ? CV.standIn(look.f) : "Arial, Helvetica, sans-serif")) + '" font-size="' + n(size || look.pt) + '" fill="' + look.c + '"' +
      ("o" in look ? ' fill-opacity="' + n(look.o) + '"' : "") + (look.b ? ' font-weight="700"' : "") + (look.i ? ' font-style="italic"' : "");
  }
  RP.curved = function (wd, w, h) {
    var runs = []; wd.paras.forEach(function (l) { l.runs.forEach(function (r) { if (r.t) runs.push(r); }); });
    if (!runs.length) return "";
    var text = runs.map(function (r) { return r.t; }).join(""), look = runs[0], lk = {}; Object.keys(look).forEach(function (k) { lk[k] = look[k]; }); lk.sp = 0;
    var ems = advance(text, lk), r0 = Math.min(w, h) / 2, size = 0.94 * 2 * PI * r0 / (ems + 2 * PI * 0.74), rb = r0 - size * 0.74, pid = this.uid("t"), k = w ? h / w : 1;
    this.defs.push('<path id="' + pid + '" d="M' + n(w / 2 - rb) + " " + n(h / 2) + " A" + n(rb) + " " + n(rb * k) + " 0 1 1 " + n(w / 2 + rb) + " " + n(h / 2) + " A" + n(rb) + " " + n(rb * k) + " 0 1 1 " + n(w / 2 - rb) + " " + n(h / 2) + '"/>');
    return "<text " + styleOf(look, size) + ' xml:space="preserve"><textPath href="#' + pid + '" textLength="' + n(2 * PI * rb * 0.995) + '" lengthAdjust="spacing">' + esc(text) + "</textPath></text>";
  };
  RP.lines = function (wd, w, h) {
    var rows = [];
    wd.paras.forEach(function (l) { var rs = l.runs.filter(function (r) { return r.t; }); if (rs.length) rows.push([l, rs]); });
    if (!rows.length) return "";
    var heights = rows.map(function (q) { return Math.max.apply(null, q[1].map(function (r) { return r.pt; })) * 1.2 * (q[0].ls || 1); });
    var total = heights.reduce(function (a, b) { return a + b; }, 0), ins = wd.ins, y = wd.anchor === "t" ? ins[1] : wd.anchor === "b" ? h - ins[3] - total : (h - total) / 2, out = "";
    rows.forEach(function (q, i) {
      var l = q[0], al = l.al === "center" ? ["middle", w / 2] : l.al === "right" ? ["end", w - ins[2]] : ["start", ins[0] + (l.ml || 0)];
      var spans = q[1].map(function (r) { return "<tspan " + styleOf(r) + ">" + esc(r.t.split("\n").join(" ")) + "</tspan>"; }).join("");
      out += '<text x="' + n(al[1]) + '" y="' + n(y + heights[i] * 0.8) + '" text-anchor="' + al[0] + '" xml:space="preserve">' + spans + "</text>";
      y += heights[i];
    });
    return out;
  };
  RP.blip = function (node, part) {                                 // the picture a blipFill shows and its cuts, or null
    if (part === undefined || part === null || !Object.prototype.hasOwnProperty.call(this.rels, part)) return null;
    var self = this, ids = node.iter().map(function (b) { return b.get(R + "embed"); }).filter(Boolean);
    var files = ids.filter(function (i) { return self.rels[part][i]; }).map(function (i) { return self.rels[part][i]; });
    var svg = files.filter(function (f) { return /\.svg$/i.test(f); }); if (svg.length) files = svg;
    if (!files.length) return null;
    var src = node.find(A + "srcRect");
    return [files[0], src ? ["l", "t", "r", "b"].map(function (k) { return int(src.get(k) || 0) / 100000.0; }) : [0, 0, 0, 0]];
  };
  // a table (audit 2.3): its cells, their fills and borders, and their words, by the table's own style (the rule of `table` in the build's former draw.py)
  RP.tstyle = function (sid) {
    if (!sid || !this.z.has("ppt/tableStyles.xml")) return null;
    var all = parse(this.z.read("ppt/tableStyles.xml")).iter(A + "tblStyle");
    for (var i = 0; i < all.length; i++) if (all[i].get("styleId") === sid) return all[i];
    return null;
  };
  RP.edge = function (ln) {
    if (!ln) return null;
    if (ln.tag === A + "lnRef") {
      var c = this.tone(firstColour(ln)), idx = int(ln.get("idx") || 0);
      return c && idx > 0 ? [c[0], (0 < idx && idx <= this.widths.length ? this.widths[idx - 1] : 9525 * Math.max(1, idx)) / PT] : null;
    }
    if (ln.find(A + "noFill")) return null;
    var cl = this.tone(firstColour(ln.find(A + "solidFill")));
    return cl ? [cl[0], int(ln.get("w") || 12700) / PT] : null;
  };
  RP.table = function (frame, part) {
    var self = this, gd = frame.find(A + "graphic/" + A + "graphicData"), uri = gd ? gd.get("uri") || "" : "", tbl = gd ? gd.find(A + "tbl") : null, xfrm = frame.find(P + "xfrm");
    if (!tbl || !xfrm || !xfrm.find(A + "off")) { this.plainForms.push(uri.indexOf("/chart") >= 0 ? "a chart" : uri.indexOf("/diagram") >= 0 ? "a diagram" : "an object"); return ["", null]; }
    var pl = place(xfrm), x = pl[0], y = pl[1], w = pl[2], h = pl[3], t = pl[4];
    var cols = tbl.findall(A + "tblGrid/" + A + "gridCol").map(function (c) { return int(c.get("w") || 0) / PT; }), rows = tbl.findall(A + "tr");
    var hs = rows.map(function (r) { return int(r.get("h") || 0) / PT; }), pr = tbl.find(A + "tblPr");
    var on = function (k) { return !!pr && (pr.get(k) === "1" || pr.get(k) === "true"); };
    var sid = pr ? pr.find(A + "tableStyleId") : null, style = this.tstyle(sid ? (sid.text || "").trim() : "");
    var nr = rows.length, nc = cols.length, out = "", words = "";
    // the table said as values (round step R6c), for a slide made from the file: each cell's words, its one look, its fill, its four edges,
    // its span; the columns' widths and the rows' heights in inches, the cells' margins. Each cell says all it shows, so no switch is on
    var tv = this.ids ? { cw: cols.map(function (v) { return round(v / 72, 2); }), rh: hs.map(function (v) { return round(v / 72, 2); }), rows: rows.map(function () { var r = []; for (var c0 = 0; c0 < nc; c0++) r.push({ t: "" }); return r; }) } : null;
    var sum = function (l, a, b) { var s = 0; for (var i = a; i < Math.min(b, l.length); i++) s += l[i]; return s; };
    rows.forEach(function (row, ri) {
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
        [["T", "lnT", cx, cy, cx + cw, cy], ["B", "lnB", cx, cy + ch, cx + cw, cy + ch], ["L", "lnL", cx, cy, cx, cy + ch], ["R", "lnR", cx + cw, cy, cx + cw, cy + ch]].forEach(function (e) {
          var side = e[0], mine = tcpr ? tcpr.find(A + e[1]) : null, got = mine ? self.edge(mine) : null;
          if (!mine) nodes.forEach(function (p) {
            var outer = { T: ri === 0, B: lastR === nr - 1, L: ci === 0, R: lastC === nc - 1 }[side], name;
            if (side === "T" || side === "B") name = outer || p[1] === "r" ? { T: "top", B: "bottom" }[side] : "insideH";
            else name = outer || p[1] === "c" ? { L: "left", R: "right" }[side] : "insideV";
            var ed = p[0].find(A + "tcStyle/" + A + "tcBdr/" + A + name);
            if (ed) got = self.edge(ed.find(A + "ln") ? ed.find(A + "ln") : ed.find(A + "lnRef"));
          });
          if (got && cv0) cv0.bd[{ T: "t", B: "b", L: "l", R: "r" }[side]] = { c: got[0], w: round(Math.max(0.25, Math.min(6, got[1])), 2) };
          if (got) out += '<path d="M' + n(e[2]) + " " + n(e[3]) + " L" + n(e[4]) + " " + n(e[5]) + '" stroke="' + got[0] + '" stroke-width="' + n(got[1]) + '"/>';
        });
        var tx = null;
        nodes.forEach(function (p) {
          var ts = p[0].find(A + "tcTxStyle");
          if (ts) {
            var c = self.tone(firstColour(ts) !== null ? firstColour(ts) : firstColour(ts.find(A + "fontRef")));
            tx = { c: c ? c[0] : (tx || {}).c, b: ts.get("b") === "on" || (ts.get("b") !== "off" && !!(tx || {}).b) };
          }
        });
        var paras = tc.findall(A + "txBody/" + A + "p").map(function (p) {
          var ppr = p.find(A + "pPr"), lv = self.levels(null, [], null, ppr && /^\d$/.test(ppr.get("lvl") || "") ? int(ppr.get("lvl")) : 0);
          var line = { al: { ctr: "center", r: "right", just: "justify" }[ppr ? ppr.get("algn") : null] || "left" };
          function lookOf(rpr) {
            var look = self.run(rpr, lv, null, false);
            if (tx && tx.c && (!rpr || !rpr.find(A + "solidFill"))) { look.c = tx.c; delete look.o; }
            if (tx && tx.b && (!rpr || rpr.get("b") === null)) look.b = 1;
            return look;
          }
          line.runs = p.findall(A + "r").map(function (r) {
            var look = lookOf(r.find(A + "rPr"));
            look.t = r.findall(A + "t").map(function (e) { return e.text || ""; }).join("");
            return look;
          });
          if (!line.runs.length) line.none = lookOf(p.find(A + "endParaRPr") || null);      // what words typed into it would look like (a whole presentation's cell keeps it: `cellMore`)
          return line;
        });
        var mar = function (k, d) { return tcpr && tcpr.get(k) && /^\d+$/.test(tcpr.get(k)) ? int(tcpr.get(k)) / PT : d / PT; };
        if (cv0) {                                                   // its words and their one look (the first run's), its alignment and anchor
          var rs0 = [], fr0 = null; paras.forEach(function (pl) { (pl.runs || []).forEach(function (r) { if (!fr0 && r.t) fr0 = r; }); });
          cv0.t = paras.map(function (pl) { return (pl.runs || []).map(function (r) { return r.t; }).join(""); }).join("\n");
          if (fr0) { if (typeof fr0.pt === "number") cv0.f.pt = round(fr0.pt, 2); if (fr0.c && /^#[0-9A-F]{6}$/i.test(fr0.c)) cv0.f.c = fr0.c.toUpperCase(); if (fr0.b) cv0.f.b = 1; if (fr0.i) cv0.f.i = 1; if (fr0.f) cv0.f.font = fr0.f; }
          paras.forEach(function (pl, pi) {                            // a word of another look than the first: the cell's runs
            if (pi) rs0.push({ t: "\n" });
            (pl.runs || []).forEach(function (r) { if (!r.t) return; var x = { t: r.t }; if (fr0 && !!r.b !== !!fr0.b) x.b = r.b ? 1 : 0; if (fr0 && !!r.i !== !!fr0.i) x.i = r.i ? 1 : 0; if (r.c && /^#[0-9A-F]{6}$/i.test(r.c) && fr0 && r.c !== fr0.c) x.c = r.c.toUpperCase(); if (typeof r.pt === "number" && fr0 && r.pt !== fr0.pt) x.sz = round(r.pt, 2); if (r.f && fr0 && r.f !== fr0.f) x.f = r.f; self.runMore(x, r); rs0.push(x); });
          });
          if (rs0.some(function (r) { return Object.keys(r).length > 1; })) cv0.runs = rs0; if (paras[0] && paras[0].al !== "left") cv0.f.al = paras[0].al;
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
  RP.picture = function (pic, part, via) {
    var pr = pic.find(P + "spPr"), xfrm = pr ? pr.find(A + "xfrm") : null, self = this;
    if (!xfrm) return ["", null];
    var pl = place(xfrm), x = pl[0], y = pl[1], w = pl[2], h = pl[3], t = pl[4], on = via ? through(pl, via) : null;
    if (on) t = on[4];
    var ids = pic.iter().map(function (b) { return b.get(R + "embed"); }).filter(Boolean);
    var files = ids.filter(function (i) { return self.rels[part][i]; }).map(function (i) { return self.rels[part][i]; });
    var svg = files.filter(function (f) { return /\.svg$/i.test(f); }); if (svg.length) files = svg;      // the drawing itself where the file has one
    if (!files.length) return ["", null];
    var src = pic.find(P + "blipFill/" + A + "srcRect"), cut = src ? ["l", "t", "r", "b"].map(function (k) { return int(src.get(k) || 0) / 100000.0; }) : [0, 0, 0, 0];
    var fw = w / Math.max(0.01, 1 - cut[0] - cut[2]), fh = h / Math.max(0.01, 1 - cut[1] - cut[3]), clip = "";
    // as a picture of the page's own (round step R6b): its part of the file and its cuts
    var asPic = function (fl) { var o = { k: "pic" }; if (self.ids && cut.some(function (v) { return v < -4; })) o.why = "picture"; else if (self.ids) { o.own = 1; o.part = files[0]; o.crop = cut.map(function (v) { return round(Math.max(-4, Math.min(0.95, v)), 4); }); if (fl[0]) o.fh = 1; if (fl[1]) o.fv = 1; } return o; };
    if (cut.some(Boolean)) { var cid = this.uid("c"); this.defs.push('<clipPath id="' + cid + '"><rect width="' + n(w) + '" height="' + n(h) + '"/></clipPath>'); clip = ' clip-path="url(#' + cid + ')"'; }
    return ['<g transform="' + t + '"' + clip + '><image data-part="' + esc(files[0]) + '"' + (this.ids ? ' data-fr="0 0 ' + n(w) + " " + n(h) + '"' : "") + ' x="' + n(-cut[0] * fw) + '" y="' + n(-cut[1] * fh) + '" width="' + n(fw) + '" height="' + n(fh) + '" preserveAspectRatio="none"/></g>',
      on ? { box: [on[0], on[1], on[0] + on[2], on[1] + on[3]], mask: "", rot: on[5], as: asPic(on[6]) } : { box: [x, y, x + w, y + h], mask: "", rot: pl[5], as: asPic(pl[6]) }];
  };
  // a group of the slide's own, opened (round step R6): each member handed to `sink` as a shape of its own, with its place on the slide,
  // its id and the ids of the groups it stands in, outermost first; a member with no twin of its own (a table) is drawn as the groups lay it
  RP.open = function (g, part, inherit, via, grp, sink) {
    var pr = g.find(P + "grpSpPr"), xfrm = pr ? pr.find(A + "xfrm") : null, self = this, gid = spidOf(g);
    if (!xfrm || !xfrm.find(A + "off")) return;
    var F = frameOf(xfrm), via2 = via.concat([F]), grp2 = gid ? grp.concat([gid]) : grp;
    if (gid) { var gb = { x: F.x, y: F.y, w: F.w, h: F.h, rot: F.rot }; for (var gi = via.length - 1; gi >= 0; gi--) gb = CV.groupIn(gb, via[gi]); (this.gboxes = this.gboxes || {})[gid] = [round(gb.x, 2), round(gb.y, 2), round(gb.w, 2), round(gb.h, 2), round(gb.rot || 0, 2)]; }      // where the group itself stands (its upright box, its turn)
    pr.kids.forEach(function (k) { if ([A + "solidFill", A + "gradFill", A + "noFill"].indexOf(k.tag) >= 0) inherit = self.paint(k); });
    this.members(g).forEach(function (k) {
      var got = null;
      if (k.tag === P + "sp" || k.tag === P + "cxnSp") got = self.shape(k, [], null, true, "", inherit, part, via2);
      else if (k.tag === P + "pic") { var pc = self.picture(k, part, via2); got = [pc[0], null, pc[1]]; }
      else if (k.tag === P + "grpSp") { self.open(k, part, inherit, via2, grp2, sink); return; }
      else if (k.tag === P + "graphicFrame") {
        var tb = self.table(k, part), m = tb[1]; if (!m) return;
        // a table has no place rule of its own: it is laid upright at the box it takes on the slide (PORTAL.canvas.groupIn through every
        // group, as each member is) and turned by its place like every member, so a turned group turns it (round step R6b: it was drawn
        // unturned where a group turned it, its turn taken out of the drawing and never given to its place)
        var m0 = { x: m.box[0], y: m.box[1], w: m.box[2] - m.box[0], h: m.box[3] - m.box[1], rot: 0 }, b = m0;
        for (var i = via2.length - 1; i >= 0; i--) b = CV.groupIn(b, via2[i]);
        var tt = "translate(" + n(b.x) + " " + n(b.y) + ")" + (b.rot ? " rotate(" + n(b.rot) + " " + n(b.w / 2) + " " + n(b.h / 2) + ")" : "") + (b.fh || b.fv ? " translate(" + n(b.fh ? b.w : 0) + " " + n(b.fv ? b.h : 0) + ") scale(" + (b.fh ? "-1" : "1") + " " + (b.fv ? "-1" : "1") + ")" : "") + " scale(" + n(m0.w > 0 ? b.w / m0.w : 1) + " " + n(m0.h > 0 ? b.h / m0.h : 1) + ") translate(" + n(-m0.x) + " " + n(-m0.y) + ")";
        var wrap = '<g transform="' + tt + '">' + tb[0] + "</g>";
        got = [wrap, null, { box: [b.x, b.y, b.x + b.w, b.y + b.h], mask: "", rot: b.rot || 0, as: self.laid(k, m, b, m0) || { k: "table", laid: 1 } }];
      }
      if (!got || !got[2]) return;
      sink([got[0], got[1], got[2].box, "", spidOf(k), got[2].rot || 0, { grp: grp2, as: got[2].as }]);
    });
  };
  RP.group = function (g, part, inherit) {
    var pr = g.find(P + "grpSpPr"), xfrm = pr ? pr.find(A + "xfrm") : null, self = this;
    if (!xfrm || !xfrm.find(A + "off")) return ["", null];
    var pl = place(xfrm), x = pl[0], y = pl[1], w = pl[2], h = pl[3], t = pl[4], ch = xfrm.find(A + "chOff"), ce = xfrm.find(A + "chExt");
    if (ch && ce && int(ce.get("cx")) && int(ce.get("cy"))) t += " scale(" + n(w * PT / int(ce.get("cx"))) + " " + n(h * PT / int(ce.get("cy"))) + ") translate(" + n(-int(ch.get("x")) / PT) + " " + n(-int(ch.get("y")) / PT) + ")";
    else t += " translate(" + n(-x) + " " + n(-y) + ")";
    pr.kids.forEach(function (k) { if ([A + "solidFill", A + "gradFill", A + "noFill"].indexOf(k.tag) >= 0) inherit = self.paint(k); });     // the group's own fill, for the members that ask for it
    var inner = "";
    g.kids.forEach(function (k) {
      if (k.tag === P + "sp" || k.tag === P + "cxnSp") inner += self.shape(k, [], null, false, "", inherit, part)[0];
      else if (k.tag === P + "pic") inner += self.picture(k, part)[0];
      else if (k.tag === P + "grpSp") inner += self.group(k, part, inherit)[0];
      else if (k.tag === P + "graphicFrame") inner += self.table(k, part)[0];
    });
    return [inner ? '<g transform="' + t + '">' + inner + "</g>" : "", { box: [x, y, x + w, y + h], mask: "", rot: pl[5] }];
  };
  RP.ground = function () {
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
    return { color: "#" + (this.colour.bg1 || "FFFFFF") };
  };
  RP.twin = function (root, ph) {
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
  RP.byLine = function () {                                       // the cover's placeholder for the presenter: an empty one first, else one with sample words, a subtitle before any other
    var tree = this.roots[this.slide].find(P + "cSld/" + P + "spTree"), empty = null, sub = null, body = null;
    (tree ? tree.kids : []).forEach(function (k) {
      if (k.tag !== P + "sp") return;
      var ph = k.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph"), kind = ph ? ph.get("type") || "body" : null;
      if (kind !== "body" && kind !== "subTitle") return;
      if (!words(k).trim()) empty = empty || k; else if (kind === "subTitle") sub = sub || k; else body = body || k;
    });
    return empty || sub || body;
  };
  RP.read = function (asRoles) {
    var ground = this.ground(), sroot = this.roots[this.slide], lroot = this.roots[this.lay], self = this, parts = [];
    if (sroot.get("showMasterSp") !== "0") { if (lroot.get("showMasterSp") !== "0") parts.push(this.master); parts.push(this.lay); }
    parts.push(this.slide);
    var found = [], by = asRoles ? this.byLine() : null;
    parts.forEach(function (part) {
      var tree = self.roots[part].find(P + "cSld/" + P + "spTree");
      (tree ? tree.kids : []).forEach(function (k) {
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
          if (sid && k.find(P + "grpSpPr/" + A + "xfrm/" + A + "off")) {      // a group of a slide of its own comes in opened: every member a shape of its own (round step R6)
            var gp = place(k.find(P + "grpSpPr/" + A + "xfrm"));
            if (gp[0] + gp[2] <= 0 || gp[1] + gp[3] <= 0 || gp[0] >= self.w || gp[1] >= self.h) return;
            self.open(k, part, null, [], [], function (f) { found.push(f); });
            return;
          }
          got = self.group(k, part); svg = got[0]; meta = got[1];
        }
        else if (k.tag === P + "graphicFrame") { got = self.table(k, part); svg = got[0]; meta = got[1]; if (meta) { meta.as = { k: "table" }; if (meta.tv) meta.as.tv = meta.tv; delete meta.tv; } }
        if (!meta) return;
        var box = meta.box;
        if (box[2] <= 0 || box[3] <= 0 || box[0] >= self.w || box[1] >= self.h) return;      // wholly outside the slide
        if (meta.mask && !role && meta.mask === ground.color) {
          found = found.filter(function (f) { return !(box[0] <= f[2][0] + 0.01 && box[1] <= f[2][1] + 0.01 && f[2][2] <= box[2] + 0.01 && f[2][3] <= box[3] + 0.01); });
          return;
        }
        found.push([svg, note, box, role, sid, meta.rot || 0, sid && meta.as ? { as: meta.as } : null]);
      });
    });
    // a slide of its own: each of its shapes with its id, its box and its turn (the drawing is turned already: a shape made editable,
    // plan step S8, is drawn without it and turned by its own place)
    var items = [], mine = function (it, f) { if (f[4]) { it.sp = f[4]; it.box = f[2].map(function (v) { return round(v, 2); }); if (f[5]) it.rot = round(f[5], 2); if (f[6] && f[6].grp && f[6].grp.length) it.grp = f[6].grp; if (f[6] && f[6].as && ("svg" in it || !f[0])) it.as = f[6].as; } return it; };      // words with nothing drawn under them say what they are on their text (round step R6d)
    found.forEach(function (f) {
      if (f[0]) {
        var last = items[items.length - 1];
        if (last && "svg" in last && !f[3] && !("role" in last) && !f[4] && !("sp" in last)) last.svg += f[0];
        else { var it = { svg: f[0] }; if (f[3]) it.role = f[3]; items.push(mine(it, f)); }
      }
      if (f[1]) { var tx = { text: f[1] }; if (f[3]) tx.role = f[3]; items.push(mine(tx, f)); }
    });
    if (this.defs.length) items.unshift({ svg: "<defs>" + this.defs.join("") + "</defs>" });
    var pl = {}; this.plainForms.forEach(function (p) { pl[p] = 1; });
    var res = { w: round(this.w, 2), h: round(this.h, 2), ground: ground, items: items, plain: Object.keys(pl).sort() };
    if (this.ids && this.gboxes) res.gboxes = this.gboxes;
    if (this.ids) res.v = 5;                                          // a slide of its own, its groups opened (round step R6) and its shapes said as the page's own kinds (R6b; 5: curves and outlines, R6d)
    return res;
  };
  function special(z, slide, key, asRoles, ids) { var r = new Reader(z, slide, key); r.ids = !!ids; return r.read(!!asRoles); }
  function spidOf(k) { var nv = k.kids[0], c = nv && nv.find(P + "cNvPr"); return c && /^\d{1,9}$/.test(c.get("id") || "") ? c.get("id") : ""; }      // a shape's own id (cNvPr), as an animation names it

  // ---- a cover or a closing slide of its own (the owner, 8 December 2026: "Option to upload Cover Slide (presentation file type
  // only)... Option to upload Closing slide"). The FIRST slide of a presentation file, in the presentation's own order, read by
  // the rules of a cover or a closing slide (`roles`, `special`, `marks`, `plain`), with everything it needs to stand in another
  // deck: its layout, master, theme and media. Every part but the slide is given a name of its own (a prefix), so that no path
  // meets one of the deck's; `graft` then lays it over the portal's own package (templates/deckfile.js, `pkg`). Only in the app:
  // nothing is built from such a file, so there is no Python twin. No rule names a shape, a slide or a file.
  var NO_FIRST = "This file has no slide. Its first slide is the one that is used: save a presentation with one slide and choose that file.";
  function one(z, which, name) {
    var list = order(z); if (!list.length) throw said(NO_FIRST);
    var S = list[0], cover = which === "cover", tag = cover ? "cv-" : "cl-", names = {}, keep = {}, ord = [];
    chain(z, S);                                                      // a slide without a layout is said in words
    z.names.forEach(function (x) { names[x] = 1; });
    function take(part) {
      if (keep[part] || !names[part]) return;
      keep[part] = 1; ord.push(part);
      var r = relsOf(part); if (!names[r]) return;
      rels(z.read(r)).forEach(function (rel) {
        if (attr(rel, "TargetMode") === "External") return;
        var kind = attr(rel, "Type").split("/").pop();
        if (["notesSlide", "notesMaster", "handoutMaster", "tags", "comments", "slide"].indexOf(kind) >= 0) return;
        if (kind === "slideLayout" && part.indexOf("ppt/slideMasters/") === 0) return;      // a master lists all its layouts: only the used one is kept
        take(target(part, rel));
      });
    }
    take(S);
    var to = function (p) { return p === S ? p : join(dirname(p), tag + basename(p)); };
    function keptRels(part) {                                          // a part's relationships to what is kept, each led to the part's new name
      var r = relsOf(part); if (!names[r]) return [];
      return rels(z.read(r)).filter(function (rel) { return attr(rel, "TargetMode") === "External" || keep[target(part, rel)]; }).map(function (rel) {
        if (attr(rel, "TargetMode") === "External") return rel;
        return rel.replace(/\bTarget="([^"]*)"/, function (m, t) { var i = t.lastIndexOf("/"); return 'Target="' + t.slice(0, i + 1) + tag + t.slice(i + 1) + '"'; });
      });
    }
    var parts = {}, masters = [], types = [], defaults = {}, ct = z.has("[Content_Types].xml") ? z.read("[Content_Types].xml") : "", over = {}, defs = {}, m, re;
    re = /<Override\b[^>]*?PartName="\/?([^"]+)"[^>]*?ContentType="([^"]+)"/g; while ((m = re.exec(ct))) over[m[1]] = m[2];
    re = /<Default\b[^>]*?Extension="([^"]+)"[^>]*?ContentType="([^"]+)"/g; while ((m = re.exec(ct))) defs[m[1].toLowerCase()] = m[2];
    ord.forEach(function (part) {
      if (part === S) return;
      var np = to(part), ext = part.split(".").pop().toLowerCase();
      if (over[part]) types.push([np, over[part]]); else if (defs[ext]) defaults[ext] = defs[ext];
      if (!/\.xml$/.test(part)) { parts[np] = { b64: b64(z.bytes(part)) }; return; }
      var text = z.read(part), rs = keptRels(part);
      if (part.indexOf("ppt/slideMasters/") === 0) {
        var ids = {}; rs.forEach(function (rel) { ids[attr(rel, "Id")] = 1; });
        text = text.replace(/<p:sldLayoutId\b[^>]*?r:id="([^"]+)"[^>]*\/>/g, function (m0, id) { return ids[id] ? m0 : ""; });
        masters.push(np);
      }
      parts[np] = text;
      if (rs.length) parts[relsOf(np)] = XMLHEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rs.join("") + "</Relationships>";
    });
    var xml = z.read(S), slide = { xml: cover ? roles(xml) : xml, rels: keptRels(S).join("") };
    if (!cover) {
      var dk = marks(z, S, 9501); dk.pics.forEach(function (p) { p.part = to(p.part); });
      slide.dark = dk; slide.plain = plain(z, S);
    }
    var drawn = null;
    try {
      drawn = special(z, S, cover ? "cv" : "cl", cover, true);
      var an = animOf(xml), tr = transOf(xml); if (an) drawn.anim = an; if (tr) drawn.trans = tr;      // its own animations and the transition it comes in with
      if (drawn.ground && drawn.ground.part) drawn.ground.part = to(drawn.ground.part);
      drawn.items.forEach(function (it) { if (it.svg) it.svg = it.svg.replace(/\bdata-part="([^"]+)"/g, function (m0, p) { return 'data-part="' + to(p) + '"'; }); });
      drawn.items.forEach(function (it) { if (it.as && typeof it.as.part === "string") it.as.part = to(it.as.part); });      // a picture said as the page's own kind names its part the same way (round step R6b)
    } catch (e) { drawn = null; }
    var sz = sizeOf(z);
    return { which: cover ? "cover" : "closing", name: name || "", parts: parts, slide: slide, screen: drawn, masters: masters.sort(), types: types, defaults: defaults, size: [inches(sz[0]), inches(sz[1])], of: list.length };
  }
  // A deck's package (the portal's own, templates/deckfile.js `pkg`) with a slide of its own (`one`) in the place of its cover or its
  // closing slide: on screen (`screen`), and in the presentation file (`slides`, and its parts beside the package's: the extra master
  // registered in the presentation with ids that meet none, the parts' types said). The package is not changed; the slide's own
  // size is kept as it is: where the two differ in size, the screen says so.
  // ---- a slide of another size than the deck's, scaled to fit, centred (round step R5; the owner's observation 40.2a: "Scale to fit,
  // centred"): every place and size of its slide, its layout and its master in proportion, by one fixed rule on the file's own words: each
  // place (an offset, a group's child offset) made k times as large and moved by the bands, each size (an extent, a group's child extent),
  // each text size, letter spacing, inset, margin, indent, absolute spacing, line width, shadow and table column or row made k times as
  // large. A group maps its children's frame onto its own, so the same rule on both keeps every child where it was within its group. The
  // slide's own background still fills the whole slide, the bands at its sides included. `F`: { k, x, y } (PORTAL.canvas.fitIn), x and y in inches
  function scaleXml(xml, F) {
    if (!F || (F.k === 1 && !F.x && !F.y)) return xml;
    var k = F.k, ox = F.x * 914400, oy = F.y * 914400, m = function (v) { return String(Math.round(+v * k)); };
    function attrs(tag, fn) { return tag.replace(/\s(\w+)="(-?\d+)"/g, function (a, name, v) { var r = fn(name, v); return r == null ? a : " " + name + '="' + r + '"'; }); }
    return String(xml)
      .replace(/<a:(off|chOff)\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "x" ? String(Math.round(+v * k + ox)) : n0 === "y" ? String(Math.round(+v * k + oy)) : null; }); })
      .replace(/<a:(ext|chExt)\b[^>]*\scx="[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "cx" || n0 === "cy" ? m(v) : null; }); })
      .replace(/<a:(rPr|defRPr|endParaRPr)\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "sz" ? String(Math.max(100, Math.round(+v * k))) : n0 === "spc" ? m(v) : null; }); })
      .replace(/<a:bodyPr\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return /^[ltrb]Ins$/.test(n0) ? m(v) : null; }); })
      .replace(/<a:(pPr|lvl\dpPr)\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "marL" || n0 === "indent" || n0 === "marR" ? m(v) : null; }); })
      .replace(/<a:spcPts\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "val" ? m(v) : null; }); })
      .replace(/<a:ln\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "w" ? m(v) : null; }); })
      .replace(/<a:(outerShdw|innerShdw|prstShdw|reflection|glow|softEdge)\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "dist" || n0 === "blurRad" || n0 === "rad" ? m(v) : null; }); })
      .replace(/<a:gridCol\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "w" ? m(v) : null; }); })
      .replace(/<a:tr\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "h" ? m(v) : null; }); });
  }
  function graft(data, x) {
    if (!data || !data.parts || !x || !x.parts || !x.slide || (x.which !== "cover" && x.which !== "closing")) return data;
    // a slide of another size than the deck's: its own parts scaled to fit, centred (round step R5)
    var D = data.size || (data.frame ? [data.frame.w, data.frame.h] : null), Fz = D && x.size && CV && CV.fitIn ? CV.fitIn(x.size[0], x.size[1], D[0], D[1]) : null;
    if (Fz && (Fz.k !== 1 || Fz.x || Fz.y)) {
      var x2 = {}, kx; for (kx in x) x2[kx] = x[kx];
      x2.parts = {}; for (kx in x.parts) x2.parts[kx] = typeof x.parts[kx] === "string" && /^ppt\/(slideLayouts|slideMasters)\/[^/]+\.xml$/.test(kx) ? scaleXml(x.parts[kx], Fz) : x.parts[kx];
      x2.slide = {}; for (kx in x.slide) x2.slide[kx] = x.slide[kx];
      x2.slide.xml = scaleXml(x.slide.xml, Fz);
      if (x.slide.dark && typeof x.slide.dark.xml === "string") x2.slide.dark = { xml: scaleXml(x.slide.dark.xml, Fz), pics: x.slide.dark.pics };      // a closing's copies for a dark ground, scaled alike
      x = x2;
    }
    var PRR = "ppt/_rels/presentation.xml.rels", CT = "[Content_Types].xml", d = {}, k;
    for (k in data) d[k] = data[k];
    d.parts = {}; for (k in data.parts) d.parts[k] = data.parts[k];
    d.slides = {}; for (k in data.slides || {}) d.slides[k] = data.slides[k];
    d.screen = {}; for (k in data.screen || {}) d.screen[k] = data.screen[k];
    var pres = d.parts[PRES], rl = d.parts[PRR], ct = d.parts[CT];
    if (typeof pres !== "string" || typeof rl !== "string" || typeof ct !== "string") return data;
    var top = 2147483648, m, re = /<p:sldMasterId\b[^>]*?\bid="(\d+)"/g;
    while ((m = re.exec(pres))) top = Math.max(top, +m[1]);
    Object.keys(d.parts).forEach(function (p) {
      if (p.indexOf("ppt/slideMasters/") !== 0 || typeof d.parts[p] !== "string") return;
      var r2 = /<p:sldLayoutId\b[^>]*?\bid="(\d+)"/g, m2; while ((m2 = r2.exec(d.parts[p]))) top = Math.max(top, +m2[1]);
    });
    Object.keys(x.parts).forEach(function (p) { d.parts[p] = x.parts[p]; });
    var ids = "", rs = "";
    x.masters.forEach(function (p, i) {
      d.parts[p] = String(x.parts[p]).replace(/(<p:sldLayoutId\b[^>]*?\bid=")\d+(")/g, function (m0, a, b) { return a + (++top) + b; });
      var rid = "rId" + (x.which === "cover" ? "Cv" : "Cl") + "Master" + (i + 1);
      ids += '<p:sldMasterId id="' + (++top) + '" r:id="' + rid + '"/>';
      rs += '<Relationship Id="' + rid + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="' + p.replace(/^ppt\//, "") + '"/>';
    });
    d.parts[PRES] = pres.indexOf("</p:sldMasterIdLst>") >= 0 ? pres.replace("</p:sldMasterIdLst>", ids + "</p:sldMasterIdLst>") : pres.replace("<p:sldIdLst>", "<p:sldMasterIdLst>" + ids + "</p:sldMasterIdLst><p:sldIdLst>");
    d.parts[PRR] = rl.replace("@@SLIDE_RELS@@", rs + "@@SLIDE_RELS@@");
    var add = "";
    Object.keys(x.defaults || {}).sort().forEach(function (e) { if (!new RegExp('<Default Extension="' + e + '"', "i").test(ct)) add += '<Default Extension="' + esc(e) + '" ContentType="' + esc(x.defaults[e]) + '"/>'; });
    (x.types || []).forEach(function (t) { add += '<Override PartName="/' + esc(t[0]) + '" ContentType="' + esc(t[1]) + '"/>'; });
    d.parts[CT] = ct.replace("@@SLIDE_TYPES@@", add + "@@SLIDE_TYPES@@");
    d.slides[x.which] = x.slide;
    if (x.screen) d.screen[x.which] = x.screen; else delete d.screen[x.which];
    return d;
  }
  // whether a slide of its own has the size of the deck's slides (`data.frame`; a hundredth of an inch is no difference)
  function sameSize(data, x) { var f = data && (data.size ? { w: data.size[0], h: data.size[1] } : data.frame); return !f || !x || !x.size || (Math.abs(f.w - x.size[0]) < 0.011 && Math.abs(f.h - x.size[1]) < 0.011); }

  // ---- a slide's own animations and the transition it comes in with (observation 6, item y; the owner, 9 December 2026: "if a
  // a presentation program is loaded/uploaded with animation in it... the animation is shown when using it as a slide on HTML here"; chosen:
  // "as in a presentation program", "the common set", the file's "own slide transition"). Read from the slide's <p:timing> and <p:transition>
  // by fixed rules into a description of values, never code, that templates/present.js plays (`anPlay`). Only for a cover or a
  // closing slide of a theme's own (`one`): only in the app, so there is no Python twin. Each effect: when it starts within its
  // step (`at`, ms), how long it takes (`dur`), how often (`rep`, 0 for ever), the shape (`sp`, its cNvPr id) and its paragraphs
  // (`p`, first and last), its class (`c`: in, em, out, path), what plays it (`k`) and how (`d`, `x`), a presentation program's name for it
  // (`name`) and, where it plays as the nearest common effect, that effect's name (`as`). A step waits for a click or follows
  // by itself (`on`). What cannot be played (an effect a click on a shape starts, a sound, a video) is counted (`skip`).
  var AN_KINDS = { appear: "Appear", fade: "Fade", fly: "Fly In", float: "Float In", wipe: "Wipe", split: "Split", shape: "Shape", wheel: "Wheel", bars: "Random Bars", grow: "Grow & Turn", zoom: "Zoom", swivel: "Swivel", bounce: "Bounce", blinds: "Blinds", wedge: "Wedge",
    pulse: "Pulse", cpulse: "Colour Pulse", scale: "Grow/Shrink", spin: "Spin", teeter: "Teeter", fadeTo: "Transparency", dark: "Darken", light: "Lighten", grey: "Desaturate", blink: "Blink", path: "Motion path" };
  // a presentation program's entrance (and exit) effects by their preset number: [its name, what plays it, 1 where that is the nearest common one]
  var AN_ENTR = { 1: ["Appear", "appear"], 2: ["Fly In", "fly"], 3: ["Blinds", "blinds"], 4: ["Box", "shape"], 5: ["Checkerboard", "blinds", 1], 6: ["Circle", "shape"], 7: ["Crawl In", "fly", 1], 8: ["Diamond", "shape"], 9: ["Dissolve In", "fade", 1], 10: ["Fade", "fade"],
    11: ["Flash Once", "fade", 1], 12: ["Peek In", "wipe", 1], 13: ["Plus", "shape"], 14: ["Random Bars", "bars"], 15: ["Spiral In", "grow", 1], 16: ["Split", "split"], 17: ["Stretch", "zoom", 1], 18: ["Strips", "wipe", 1], 19: ["Swivel", "swivel"], 20: ["Wedge", "wedge"],
    21: ["Wheel", "wheel"], 22: ["Wipe", "wipe"], 23: ["Zoom", "zoom"], 24: ["Random Effects", "fade", 1], 25: ["Boomerang", "swivel", 1], 26: ["Bounce", "bounce"], 27: ["Colour Typewriter", "appear", 1], 28: ["Credits", "fly", 1], 29: ["Ease In", "zoom", 1], 30: ["Float", "float", 1],
    31: ["Grow & Turn", "grow"], 34: ["Light Speed", "fly", 1], 35: ["Pinwheel", "grow", 1], 37: ["Rise Up", "float", 1], 38: ["Swish", "fly", 1], 39: ["Thin Line", "split", 1], 40: ["Unfold", "zoom", 1], 41: ["Whip", "fly", 1], 42: ["Float In", "float"], 43: ["Centre Revolve", "swivel", 1],
    45: ["Fade Swivel", "swivel", 1], 47: ["Float Down", "float"], 48: ["Sling", "fly", 1], 49: ["Spinner", "grow", 1], 50: ["Compress", "zoom", 1], 51: ["Zip", "fly", 1], 52: ["Arc Up", "float", 1], 53: ["Zoom", "zoom"], 54: ["Glide", "float", 1], 55: ["Expand", "zoom", 1], 56: ["Flip", "swivel", 1], 58: ["Fold", "wipe", 1] };
  var AN_EMPH = { 1: ["Fill Colour", "cpulse", 1], 2: ["Change Font", "pulse", 1], 3: ["Font Colour", "cpulse", 1], 4: ["Font Size", "scale", 1], 5: ["Font Style", "pulse", 1], 6: ["Grow/Shrink", "scale"], 7: ["Line Colour", "cpulse", 1], 8: ["Spin", "spin"], 9: ["Transparency", "fadeTo"], 10: ["Bold Flash", "pulse", 1],
    14: ["Blast", "pulse", 1], 15: ["Bold Reveal", "pulse", 1], 16: ["Brush Colour", "cpulse", 1], 18: ["Underline", "pulse", 1], 19: ["Object Colour", "cpulse", 1], 20: ["Colour Wave", "cpulse", 1], 21: ["Complementary Colour", "cpulse", 1], 22: ["Complementary Colour 2", "cpulse", 1], 23: ["Contrasting Colour", "cpulse", 1],
    24: ["Darken", "dark"], 25: ["Desaturate", "grey"], 26: ["Pulse", "pulse"], 27: ["Colour Pulse", "cpulse"], 28: ["Grow With Colour", "scale", 1], 30: ["Lighten", "light"], 31: ["Style Emphasis", "pulse", 1], 32: ["Teeter", "teeter"], 33: ["Vertical Highlight", "cpulse", 1], 34: ["Wave", "teeter", 1], 35: ["Blink", "blink"], 36: ["Shimmer", "teeter", 1] };
  // an effect a presentation program draws with a filter of its own: what plays it, read from the filter's name (for a preset this reader does not know)
  var AN_FILTER = { fade: "fade", dissolve: "fade", wipe: "wipe", strips: "wipe", barn: "split", blinds: "blinds", checkerboard: "blinds", box: "shape", circle: "shape", diamond: "shape", plus: "shape", randombar: "bars", wheel: "wheel", wedge: "wedge", slide: "fly" };
  var AN_FLY = { 1: "t", 2: "r", 3: "tr", 4: "b", 6: "br", 8: "l", 9: "tl", 12: "bl" }, AN_SLIDE = { fromTop: "t", fromBottom: "b", fromLeft: "l", fromRight: "r" };
  function anOut(n) { return n === "Appear" ? "Disappear" : n === "Grow & Turn" ? "Shrink & Turn" : n === "Rise Up" ? "Sink Down" : n.replace(/\bIn\b/, "Out"); }
  function anLocal(tag) { return String(tag || "").replace(/^\{[^}]*\}/, ""); }
  function anMs(v) { v = String(v == null ? "" : v); return /^\d+(\.\d+)?$/.test(v) ? Math.min(600000, +v) : 0; }
  function anDelay(cTn) {                                          // when a node starts, from its first condition with a time
    var c = cTn && cTn.find(P + "stCondLst"); if (!c) return 0;
    for (var i = 0; i < c.kids.length; i++) if (/^\d+(\.\d+)?$/.test(c.kids[i].get("delay") || "") && !c.kids[i].get("evt")) return anMs(c.kids[i].get("delay"));
    return 0;
  }
  function anPars(cTn) { var l = cTn && cTn.find(P + "childTnLst"); return l ? l.kids.filter(function (k) { return k.tag === P + "par"; }) : []; }
  function anPath(t) {                                             // a motion path (the presentation format's own, in shares of the slide) -> its points, curves sampled
    var tok = String(t || "").match(/[MLCZEmlcze]|-?\d*\.?\d+(?:e-?\d+)?/g) || [], pts = [], cur = [0, 0], start = [0, 0], cmd = "", i = 0, num = function () { var v = +tok[i++]; return isFinite(v) ? Math.max(-4, Math.min(4, v)) : 0; };
    while (i < tok.length && pts.length < 96) {
      if (/^[A-Za-z]$/.test(tok[i])) { cmd = tok[i++].toUpperCase(); if (cmd === "Z") { pts.push(start.slice()); cur = start.slice(); } if (cmd === "E") break; continue; }
      if (cmd === "M") { cur = [num(), num()]; start = cur.slice(); if (!pts.length) pts.push(cur.slice()); cmd = "L"; }
      else if (cmd === "L") { cur = [num(), num()]; pts.push(cur.slice()); }
      else if (cmd === "C") { var a = cur, b = [num(), num()], c = [num(), num()], e = [num(), num()]; for (var s = 1; s <= 8; s++) { var u = s / 8, v = 1 - u; pts.push([v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * e[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * e[1]]); } cur = e; }
      else i++;
    }
    if (pts.length && (pts[0][0] || pts[0][1])) pts.unshift([0, 0]);
    return pts.length > 1 ? pts.map(function (p) { return [round(p[0], 4), round(p[1], 4)]; }) : null;
  }
  function anEffect(ec, off) {                                     // one effect node -> its description, or { skip } when it cannot be played
    var cls = { entr: "in", emph: "em", exit: "out", path: "path" }[ec.get("presetClass")]; if (!cls) return { skip: 1 };
    var id = /^\d+$/.test(ec.get("presetID") || "") ? +ec.get("presetID") : 0, sub = /^\d+$/.test(ec.get("presetSubtype") || "") ? +ec.get("presetSubtype") : 0;
    var lst = ec.find(P + "childTnLst"), bs = lst ? lst.kids : [], tg = ec.iter(P + "spTgt")[0], sp = tg && /^\d{1,9}$/.test(tg.get("spid") || "") ? tg.get("spid") : "";
    if (!sp) return { skip: 1 };
    var pr = tg.find(P + "txEl/" + P + "pRg"), span = 0, back = false, flt = "", has = {};
    bs.forEach(function (b) {
      var t = b.find(P + "cBhvr/" + P + "cTn"); has[anLocal(b.tag)] = b;
      if (b.tag === P + "animEffect" && !flt) flt = b.get("filter") || "";
      if (!t) return;
      var rc = t.get("repeatCount"), times = /^\d+$/.test(rc || "") ? Math.max(0.1, +rc / 1000) : 1, ar = t.get("autoRev") === "1" || t.get("autoRev") === "true";
      if (ar) back = true;
      span = Math.max(span, anDelay(t) + anMs(t.get("dur")) * times * (ar ? 2 : 1));
    });
    var fm = /^([a-zA-Z]+)(?:\(([^)]*)\))?/.exec(flt) || [], fn = fm[1] || "", fa = fm[2] || "";
    var row = cls === "em" ? AN_EMPH[id] : cls === "path" ? ["Motion path", "path"] : AN_ENTR[id], k, name, near;
    if (row) { name = row[0]; k = row[1]; near = !!row[2]; }
    else {                                                         // a preset this reader does not know: what its behaviours say, the nearest common one
      name = "Effect " + id; near = true;
      if (cls === "em") k = has.animRot ? "spin" : has.animScale ? "scale" : has.animClr ? "cpulse" : "pulse";
      else k = AN_FILTER[fn] || (has.animScale ? "zoom" : "fade");
    }
    if (cls === "out") name = anOut(name);
    var o = { at: Math.min(600000, off + anDelay(ec)), dur: Math.round(span), sp: sp, c: cls, k: k, name: name };
    if (pr && /^\d+$/.test(pr.get("st") || "") && /^\d+$/.test(pr.get("end") || "")) o.p = [Math.min(999, +pr.get("st")), Math.min(999, Math.max(+pr.get("st"), +pr.get("end")))];
    var rc = ec.get("repeatCount"); o.rep = rc === "indefinite" ? 0 : /^\d+$/.test(rc || "") ? Math.max(0.1, Math.min(100, +rc / 1000)) : 1;
    if (near) o.as = cls === "out" ? anOut(AN_KINDS[k]) : AN_KINDS[k];
    // how it plays: its side, its form, its spokes; a size, a turn, a transparency, a path
    var d = "";
    if (k === "fly") d = fn === "slide" ? AN_SLIDE[fa] || "b" : AN_FLY[sub] || "b";
    else if (k === "float") d = id === 47 ? "d" : "u";
    else if (k === "wipe") d = fn === "wipe" && /^(down|up|left|right)$/.test(fa) ? fa : fn === "strips" ? "down" : { 1: "down", 4: "up", 8: "right", 2: "left" }[sub] || "up";
    else if (k === "split") d = { inVertical: "iv", outVertical: "ov", inHorizontal: "ih", outHorizontal: "oh" }[fa] || "ov";
    else if (k === "shape") d = ({ box: "b", circle: "c", diamond: "d", plus: "p" }[fn] || { 4: "b", 6: "c", 8: "d", 13: "p" }[id] || "c") + (fa === "in" ? "i" : fa === "out" ? "o" : sub === 16 ? "i" : "o");
    else if (k === "wheel") d = String(/^[1-8]$/.test(fa) ? +fa : [1, 2, 3, 4, 8].indexOf(sub) >= 0 ? sub : 1);
    else if (k === "bars" || k === "blinds") d = fa === "vertical" || sub === 5 ? "v" : "h";
    else if (k === "zoom") d = id === 23 && sub === 32 ? "o" : "i";
    if (d) o.d = d;
    if (k === "scale") { var by = has.animScale && (has.animScale.find(P + "by") || has.animScale.find(P + "to")), sx = by ? anMs(by.get("x")) / 100000 : 1.5, sy = by ? anMs(by.get("y")) / 100000 : sx; o.x = { s: [round(Math.max(0.05, Math.min(8, sx || 1.5)), 3), round(Math.max(0.05, Math.min(8, sy || sx || 1.5)), 3)] }; }
    else if (k === "spin") { var rb = has.animRot && /^-?\d+$/.test(has.animRot.get("by") || "") ? +has.animRot.get("by") / 60000 : 360; o.x = { r: round(Math.max(-3600, Math.min(3600, rb)), 2) }; }
    else if (k === "fadeTo") {
      var op = 0.5; bs.forEach(function (b) { var an = b.find(P + "cBhvr/" + P + "attrNameLst/" + P + "attrName"), v = b.find(P + "to/" + P + "strVal"); if (an && an.text === "style.opacity" && v && /^\d*\.?\d+$/.test(v.get("val") || "")) op = +v.get("val"); });
      if (has.animEffect && /opacity:\s*(\d*\.?\d+)/.test(has.animEffect.get("prLst") || "")) op = +/opacity:\s*(\d*\.?\d+)/.exec(has.animEffect.get("prLst"))[1];
      o.x = { o: round(Math.max(0, Math.min(1, op)), 3) };
    } else if (k === "path") { var pts = anPath(has.animMotion && has.animMotion.get("path")); if (!pts) return { skip: 1 }; o.x = { pts: pts }; }
    if (back && (k === "scale" || k === "spin")) o.back = 1;      // it goes there and back: nothing of it stays
    return o;
  }
  function animOf(xml) {
    var root; try { root = parse(xml); } catch (e) { return null; }
    var tm = root.iter(P + "timing")[0]; if (!tm) return null;
    var nodes = tm.iter(P + "cTn"), main = nodes.filter(function (c) { return c.get("nodeType") === "mainSeq"; })[0], steps = [], odd = {}, skip = 0;
    nodes.forEach(function (c) { if (c.get("nodeType") === "interactiveSeq") skip += c.iter(P + "cTn").filter(function (x) { return !!x.get("presetClass"); }).length; });
    anPars(main).slice(0, 60).forEach(function (g) {               // a step: what one click (or nothing) starts
      var gc = g.find(P + "cTn"), fx = [], first = "";
      anPars(gc).forEach(function (s) {                            // the effects that start together, at their own time in the step
        var sc = s.find(P + "cTn"), off = anDelay(sc);
        anPars(sc).forEach(function (e) {
          var ec = e.find(P + "cTn"); if (!ec || !ec.get("presetClass") || fx.length >= 40) return;
          var f = anEffect(ec, off); if (f.skip) { skip++; return; }
          if (!first) first = ec.get("nodeType") || "";
          if (f.as) odd[f.name] = f.as;
          fx.push(f);
        });
      });
      if (fx.length) steps.push({ on: first === "clickEffect" || (steps.length && first !== "withEffect" && first !== "afterEffect") ? "click" : "auto", fx: fx });
    });
    if (!steps.length && !skip) return null;
    var out = { steps: steps, odd: Object.keys(odd).sort().map(function (n) { return [n, odd[n]]; }) };
    if (skip) out.skip = skip;
    return out;
  }
  // the transition a slide comes in with -> one of the show's own (templates/present.js, `TR`: its key, side and seconds): the
  // newer one presentation program 2010 and 2013 write first, else the older one beside it for older programs; a presentation program's name for it
  // where the show's is only the nearest; null when it has none (the show's transition is then used)
  var TR_SIDE = { l: "r", r: "l", u: "b", d: "t", lu: "b", ru: "b", ld: "t", rd: "t" };
  var TR_OF = { fade: ["fade"], dissolve: ["fade", "", "Dissolve"], cut: ["none"], push: ["push", "s"], wipe: ["wipe", "s"], split: ["split", "o"], reveal: ["reveal", "s"], circle: ["shape", "c"], diamond: ["shape", "d"], plus: ["shape", "d", "Plus"],
    pull: ["uncover", "s"], cover: ["cover", "s"], pan: ["pan", "s"], warp: ["zoom", "io"], flip: ["flip", "s"], doors: ["doors", "o"], zoom: ["box"], wheel: ["clock", "c"], wheelReverse: ["clock", "a"], wedge: ["clock", "c", "Wedge"],
    blinds: ["blinds", "o"], checker: ["blinds", "o", "Checkerboard"], comb: ["blinds", "o", "Comb"], randomBar: ["blinds", "o", "Random Bars"], strips: ["wipe", "s", "Strips"], newsflash: ["zoom", "i", "Newsflash"], random: ["random"], gallery: ["gallery", "s"],
    "switch": ["switch", "s"], ferris: ["ferris", "s"], conveyor: ["conveyor", "s"], flythrough: ["fly", "io"], vortex: ["rotate", "s", "Vortex"], ripple: ["zoom", "i", "Ripple"], honeycomb: ["fade", "", "Honeycomb"], glitter: ["fade", "", "Glitter"], shred: ["fade", "", "Shred"],
    flash: ["fade", "", "Flash"], window: ["doors", "o", "Window"], morph: ["fade", "", "Morph"] };
  var TR_PRST = { curtains: "Curtains", wind: "Wind", prestige: "Prestige", fracture: "Fracture", crush: "Crush", peelOff: "Peel Off", pageCurlDouble: "Page Curl", pageCurlSingle: "Page Curl", airplane: "Airplane", origami: "Origami", drape: "Drape" };
  var TR_TWO = { flip: 1, reveal: 1, gallery: 1, "switch": 1, ferris: 1, conveyor: 1, rotate: 1, orbit: 1, cube: 1, fall: 1 };
  function transOf(xml) {
    var root; try { root = parse(xml); } catch (e) { return null; }
    var list = root.iter(P + "transition"), t = null, eff = null;
    for (var i = 0; i < list.length && !eff; i++) { var e = list[i].kids.filter(function (k) { return !/^(sndAc|extLst)$/.test(anLocal(k.tag)); })[0]; if (e) { t = list[i]; eff = e; } }
    if (!eff) return null;
    var nm = anLocal(eff.tag), dir = eff.get("dir") || "", o;
    if (nm === "prism") o = { m: eff.get("isContent") === "1" ? eff.get("isInverted") === "1" ? "orbit" : "rotate" : "cube", d: TR_SIDE[dir || "l"] };
    else if (nm === "prstTrans") { var pk = eff.get("prst") || ""; o = pk === "fallOver" ? { m: "fall", d: eff.get("invX") === "1" ? "l" : "r" } : { m: "fade", name: TR_PRST[pk] || "A transition of its own" }; }
    else {
      var row = TR_OF[nm] || ["fade", "", "A transition of its own"];
      o = { m: row[0] };
      if (row[1] === "s") o.d = TR_SIDE[dir || "l"] || "r";
      else if (row[1] === "o") o.d = (eff.get("orient") || dir || "horz") === "vert" ? "v" : "h";
      else if (row[1] === "io") o.d = dir === "out" ? "o" : "i";
      else if (row[1]) o.d = row[1];
      if (row[2]) o.name = row[2];
    }
    if (TR_TWO[o.m] && o.d !== "l") o.d = "r";                     // a transition with two sides only
    var ms = anMs(t.get("{http://schemas.microsoft.com/office/powerpoint/2010/main}dur")) || { fast: 500, med: 750, slow: 1000 }[t.get("spd") || "fast"] || 500;
    o.s = Math.max(0.2, Math.min(3, Math.round(ms / 100) / 10));
    return o;
  }

  // ---- a file that is no presentation file, said in words ----------------------------------------------------------------------
  var NOT_DECK = "This file is not a PowerPoint file (.pptx): it could not be opened. Save it as .pptx and choose that file.";
  function said(message) { var e = new Error(message); e.words = true; return e; }
  // ---- what an editor set in Settings (kept in this browser only: the owner's choice), applied before anything is drawn ------------
  // The build's settings file stays the default: what the editor leaves empty is the build's. The names and colours are kept under
  // "portal.company" (read here, at once, before the shell names its pages: its bar, its words and its routes use them); the logo,
  // the emblem, the cover and the closing slide are kept with the uploaded files (the shell puts them in place before the first page is drawn).
  // Both are rewritten into the page's own texts (the boot script, the stylesheets, the data blocks), so a file downloaded from
  // the page carries the company as it shows.
  var KEY = "portal.company", BUILT = null, NAMES = ["name", "short", "product", "productShort", "currency"];
  function own() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || "null"); return o && typeof o === "object" && !Array.isArray(o) ? o : null; } catch (e) { return null; }
  }
  // A design theme's Basics, kept beside its values only while its slides set their own (observation 430, step DT1; while they follow, what
  // the slides wear is Basics): { brand: "#RRGGBB", heading, body: a font's name ("" the house's), lg: which of the theme's logos (-1 none) }
  // -> the same cleaned, or null. The same rule as `basics` in functions/api/store.js: change the two together (tools/check-store.mjs)
  function basics(v) {
    if (!v || typeof v !== "object" || Array.isArray(v) || typeof v.brand !== "string" || !HEX.test(v.brand)) return null;
    var f = function (x) { return typeof x === "string" && /^[^"\\;:<>{}()\/\u0000-\u001f]{1,60}$/.test(x) ? x : ""; };
    return { brand: v.brand.toUpperCase(), heading: f(v.heading), body: f(v.body), lg: v.lg >= 0 && v.lg < 8 && v.lg === Math.floor(v.lg) ? v.lg : -1 };
  }
  // What the default design theme gives the app (observation 464 b; the owner, 22 December 2026: "when in settings, if the user chooses a
  // theme ... the band color, title font, and reading font are what get applied across the application"): its Basics' Brand colour and
  // two fonts, and nothing else of it (the app's grounds, shapes, sizes and logo stay Madav's). Only once a theme was chosen in Settings:
  // `app: 1` on the values in force, written by the shell as a theme is chosen (`thDefault`), sent with the company's settings and never
  // set by itself, so an app that had a theme as its default before that build stays Madav's until one is chosen ("Stay Madav until
  // chosen again"). `v`: a theme's values (none given: the ones in force) -> { brand: "#RRGGBB" ("" the build's), heading, body: a
  // font's name ("" the house's) }, or null while no theme dresses the app. Basics as they are kept: `basics` while the slides set
  // their own, else what the slides wear (the shell's `thBasics` reads the same)
  function dress(v) {
    v = arguments.length ? v : own(); if (!v || typeof v !== "object" || Array.isArray(v) || v.app !== 1) return null;
    var b = basics(v.basics), cv = v.canvas && typeof v.canvas === "object" && !Array.isArray(v.canvas) ? v.canvas : {}, lf = (cv.look && cv.look.fonts) || {};
    var f = b || basics({ brand: "#000000", heading: lf.heading, body: lf.body });      // the Look's two typefaces, read by the one rule of a font's name
    return { brand: b ? b.brand : v.colours && HEX.test(v.colours.brand || "") ? String(v.colours.brand).toUpperCase() : "", heading: f.heading, body: f.body };
  }
  // Admin Control's switches as set in this browser (plan step OL0): the company's key `admin`, kept under a name of its own so a
  // design theme's values (which move from theme to theme under "portal.company") never carry them away; part of the backup
  var ADMIN_KEY = "portal.admin";
  function adminOwn() { try { var a = JSON.parse(localStorage.getItem(ADMIN_KEY) || "null"); return a && typeof a === "object" && !Array.isArray(a) ? a : null; } catch (e) { return null; } }
  // The app's own web address (step DM2: Settings > Web address), kept under a name of its own (`portal.site`), as Admin Control's
  // switches are: { address? }, only when an editor set it (present is set, also when empty: none); else the build's. One rule cleans
  // it (`siteClean`, `address`: the same rule as engine/company.py `address` and the store's `site`). Part of the backup, shared with
  // the company's settings. Until step TH-F (observation 473) the foot's words and links stood beside it (`foot`): they belong to a
  // design theme's section Downloaded file now, and whatever still holds them (this browser, a backup, the shared store) hands them
  // over once: `siteFoot` reads them, the shell puts them into the default theme (`siteCarry` in templates/shell/themes.js)
  var SITE_KEY = "portal.site", SITE_ADDR = /^https:\/\/[A-Za-z0-9.-]{1,253}(?::\d{1,5})?(?:\/[^\s#?<>"'`\\]{0,240})?$/;
  function address(v) { v = typeof v === "string" ? v.trim() : ""; return v.length <= 300 && SITE_ADDR.test(v) ? v : ""; }
  function siteClean(v) {
    var o = {}; if (!v || typeof v !== "object" || Array.isArray(v)) return o;
    if ("address" in v) o.address = address(v.address);
    return o;
  }
  function siteOwn() { try { var a = JSON.parse(localStorage.getItem(SITE_KEY) || "null"); a = siteClean(a); return Object.keys(a).length ? a : null; } catch (e) { return null; } }
  function siteFoot(v) {                                              // the foot's words kept there before step TH-F, cleaned (the ones the build says itself left out); null: none
    var FL = G.PORTAL.filelook, s = FL && FL.footSet && isObj(v) ? FL.footSet(v.foot) : {}, b = FL && FL.footKeep ? FL.footKeep(G.PORTAL.foot) : {};
    Object.keys(s).forEach(function (n) { if (JSON.stringify(s[n]) === JSON.stringify(b[n])) delete s[n]; });
    return Object.keys(s).length ? s : null;
  }
  function word(v) { return typeof v === "string" && v.replace(/\s+/g, " ").trim() ? v.replace(/\s+/g, " ").trim().slice(0, 80) : ""; }
  // the company as it shows: the editor's words where given, else the build's; a short form not given follows a name that is
  // (the build's rule: the short form is the name when left out)
  function merged(o) {
    var b = BUILT, c = {};
    c.name = word(o.name) || b.name;
    c.short = word(o.short) || (word(o.name) ? c.name : b.short);
    c.product = word(o.product) || b.product;
    c.productShort = word(o.productShort) || (word(o.product) ? c.product : b.productShort);
    c.title = word(o.product) ? c.product : b.title;
    var cu = word(o.currency).toUpperCase(); c.currency = /^[A-Z]{3}$/.test(cu) ? cu : b.currency || "EUR";      // a three-letter code, else the build's
    c.terms = terms(o.terms, b.terms);
    var op = Array.isArray(o.ops) ? ops(o.ops) : b.ops ? JSON.parse(JSON.stringify(b.ops)) : null; if (op) c.ops = op;      // the blocks of Ops KPIs: the editor's list, else the build's
    // Settings > Admin Control (plan step OL0): the surfaces each capability is switched off on, what was set in this browser
    // (`adminOwn`; an empty one is everything on again), else the build's; cleaned by the core engine's one rule (templates/core.js)
    if (G.PORTAL.core) { var am = adminOwn(), ad = G.PORTAL.core.clean(am || b.admin); if (am || b.admin) c.admin = ad; }
    var so = siteOwn(), ad0 = so && "address" in so ? so.address : b.address || ""; if (ad0) c.address = ad0;      // the app's own web address (step DM2)
    if (b.pages) c.pages = b.pages.slice();                          // which pages exist stays the build's: a file downloaded from the page carries it
    if (b.keep) c.keep = JSON.parse(JSON.stringify(b.keep));          // what is kept of one's own sources stays the build's (step DM3; PORTAL.workspace.keeps cleans it)
    c.colours = o.colours && HEX.test(o.colours.brand || "") ? colours(o.colours) : JSON.parse(JSON.stringify(b.colours));
    return c;
  }
  // The words of the company's trade an editor set (CoE, CHR, Work ID...: the keys of TERMS in engine/company.py), over the build's.
  // The same rules as `terms` and `plural` there: change the two together (tests/test_company.py compares them). A key the editor
  // gives a word for takes that word, with its plural by the language's common rule when none is given, and its French and
  // Spanish only where the editor gives them (else the word stays as written, as a name does); any other key is the build's.
  var TERM_LANGS = ["fr", "es"];
  function plural(one, lang) {
    if (!one) return one;
    var last = one.charAt(one.length - 1), low = one.toLowerCase();
    if (last !== last.toLowerCase()) return lang === "en" ? one + "s" : one;
    if (lang === "fr") return /[sxz]$/.test(low) ? one : one + "s";
    if (lang === "es") return one + (/[aeiouáéó]$/.test(low) ? "s" : "es");
    if (/[^aeiou]y$/.test(low)) return one.slice(0, -1) + "ies";
    return one + (/(s|x|z|ch|sh)$/.test(low) ? "es" : "s");
  }
  function termWord(v) { return typeof v === "string" ? v.replace(/[<>{}]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60) : ""; }      // a word: no markup, no placeholder
  function forms(v, lang) {
    if (typeof v === "string") v = { one: v };
    if (!v || typeof v !== "object") return null;
    var one = termWord(v.one); if (!one) return null;
    return { one: one, many: termWord(v.many) || plural(one, lang) };
  }
  function terms(given, built) {
    var out = {}; given = given && typeof given === "object" && !Array.isArray(given) ? given : {}; built = built || {};
    Object.keys(built).forEach(function (k) {
      var g = given[k], mine = forms(g, "en"), b = JSON.parse(JSON.stringify(built[k]));
      if (!mine) {                                                   // no English word: the build's, with the editor's French or Spanish over it
        TERM_LANGS.forEach(function (l) { var f = g && typeof g === "object" ? forms(g[l], l) : null; if (f) b[l] = f; });
        out[k] = b; return;
      }
      TERM_LANGS.forEach(function (l) { var f = g && typeof g === "object" ? forms(g[l], l) : null; if (f) mine[l] = f; });
      out[k] = mine;
    });
    return out;
  }
  // The blocks of Ops KPIs and the order of their tabs (`ops` in engine/company.py: the same rules, change the two together;
  // tests/test_brand.py compares them): a key of OPS is the portal's own block, an object { name, id, join, column } a block of
  // the company's own. Not a list: null (the portal's four, in their order).
  var OPS = ["team", "projects", "chrs", "run"], OPS_JOINS = ["workId", "personId"];
  function ops(given) {
    if (!Array.isArray(given)) return null;
    var out = [], used = {}, own = 0;
    given.forEach(function (v) {
      if (typeof v === "string") { var k0 = v.trim().toLowerCase(); if (OPS.indexOf(k0) >= 0 && !used[k0]) { used[k0] = 1; out.push(k0); } return; }
      if (!v || typeof v !== "object" || Array.isArray(v) || own >= 8) return;
      var name = typeof v.name === "string" ? v.name.replace(/[<>{}]/g, " ").replace(/\s+/g, " ").trim().slice(0, 40).trim() : ""; if (!name) return;
      var raw = typeof v.id === "string" && v.id.trim() ? v.id : name, base = raw.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 24).replace(/^-+|-+$/g, "") || "block", k = base, n = 2;
      while (used[k] || OPS.indexOf(k) >= 0 || k === "summary") { k = base.slice(0, 20).replace(/^-+|-+$/g, "") + "-" + n; n++; }
      used[k] = 1; own++;
      var b = { id: k, name: name };
      if (OPS_JOINS.indexOf(v.join) >= 0) { b.join = v.join; var col = typeof v.column === "string" ? v.column.replace(/[<>{}]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60) : ""; if (col) b.column = col; }
      out.push(b);
    });
    return out;
  }
  function jsonEnd(t, i) {                                           // where the JSON object that starts at i ends
    var depth = 0, str = false;
    for (; i < t.length; i++) {
      var ch = t.charAt(i);
      if (str) { if (ch === "\\") i++; else if (ch === '"') str = false; continue; }
      if (ch === '"') str = true; else if (ch === "{") depth++; else if (ch === "}" && --depth === 0) return i + 1;
    }
    return -1;
  }
  var TOKENS = /:root,:host\{--brand:[^}]*\}/;
  function texts(c) {                                                // the page's own texts, so that what is drawn and what is downloaded agree
    var boot = document.getElementById("boot");
    if (boot) {
      var t = boot.textContent, at = t.indexOf("company: "), end = at < 0 ? -1 : jsonEnd(t, at + 9);
      if (end > 0) boot.textContent = t = t.slice(0, at + 9) + JSON.stringify(c).replace(/</g, "\\u003c") + t.slice(end);
    }
    ["shell-style", "css-portal"].forEach(function (id) { var e = document.getElementById(id); if (e && TOKENS.test(e.textContent)) e.textContent = e.textContent.replace(TOKENS, css(c.colours)); });
    var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute("content", c.colours.deep);
  }
  function setNames(c) { Object.keys(c).forEach(function (k) { G.PORTAL.company[k] = c[k]; }); if (!c.admin) delete G.PORTAL.company.admin; }
  // a picture an editor gives is shown, not run. Since plan step PF0 the emblem is not searched for what could act: it is read and
  // written again from what a drawing may hold (the emblem's rule below, the same text as the store's: tests/test_doors.py holds the
  // two equal and tools/check-store.mjs runs both on one corpus). Whatever gives an emblem to the page (what this browser keeps, what
  // the shared store sends, a backup restored, a copy continued from a drive) goes through `clean` before it is a block's `mark`:
  // the one place that writes it is `coUse` in templates/shell/themes.js.
  // ---- the emblem's rule: begin (one text, the same in templates/brand.js and functions/api/store.js; plan step PF0) ----
  // A drawing someone gives is read, never searched for bad words: it is read tag by tag and written again from the drawing
  // elements and attributes listed here, and from nothing else. So no script, no handler, no style sheet, no link, no picture
  // from elsewhere, no foreign content and nothing after the drawing's end can come through, whatever way it is spelt; an
  // address inside it may only name a part of the drawing itself (#id), and every id gets a mark of its own so that it can
  // never stand for a part of the app. Read once from left to right (a long text costs its length); what cannot be read to
  // its end is left out from there. The answer read again gives itself.
  var EM_MAX = 2200000, EM_DEEP = 40, EM_COUNT = 20000, EM_VAL = 200000, EM_EL = {}, EM_AT = {}, EM_CSS = {}, EM_TX = { text: 1, tspan: 1, title: 1, desc: 1 };
  ("svg g defs title desc path rect circle ellipse line polyline polygon text tspan linearGradient radialGradient stop clipPath mask use " +
    "filter feGaussianBlur feOffset feMerge feMergeNode feColorMatrix feFlood feComposite feBlend feDropShadow").split(" ").forEach(function (n) { EM_EL[n.toLowerCase()] = n; });
  ("fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity " +
    "stop-color stop-opacity font-family font-size font-weight font-style text-anchor dominant-baseline letter-spacing word-spacing display visibility clip-path clip-rule " +
    "mask filter color paint-order vector-effect flood-color flood-opacity").split(" ").forEach(function (n) { EM_CSS[n] = 1; EM_AT[n] = n; });
  ("id class style x y x1 y1 x2 y2 cx cy r rx ry d points width height viewBox preserveAspectRatio transform offset gradientUnits gradientTransform spreadMethod fx fy fr " +
    "textLength lengthAdjust dx dy rotate href xlink:href xmlns xmlns:xlink version clipPathUnits maskUnits maskContentUnits filterUnits primitiveUnits stdDeviation in in2 result " +
    "values type mode operator k1 k2 k3 k4 color-interpolation-filters aria-hidden role focusable").split(" ").forEach(function (n) { EM_AT[n.toLowerCase()] = n; });
  function emId(id) { return id.indexOf("emb-") === 0 ? id : "emb-" + id; }
  // a value that may name colours, lengths and the drawing's own parts: only the functions listed, an address only of the drawing's own
  function emFn(v) {
    v = v.replace(/url\(\s*#([\w.-]+)\s*\)/g, function (m, id) { return "url(#" + emId(id) + ")"; });
    return v.replace(/url\(#[\w.-]+\)/g, "").replace(/(^|[^\w-])(rgb|rgba|hsl|hsla|var|translate|rotate|scale|matrix|skewX|skewY)\(/g, "$1").indexOf("(") >= 0 ? null : v;
  }
  function emVal(name, v) {
    v = v.replace(/[\t\n\r ]+/g, " ").trim();
    if (v.length > EM_VAL || /[&<>"\\\u0000-\u001f\u007f]/.test(v)) return null;
    if (name === "href" || name === "xlink:href") return /^#[\w.-]+$/.test(v) ? "#" + emId(v.slice(1)) : null;
    if (name === "id") return /^[\w.-]+$/.test(v) ? emId(v) : null;
    if (name === "class") return /^[\w -]+$/.test(v) ? v : null;
    if (name === "xmlns") return v === "http://www.w3.org/2000/svg" ? v : null;
    if (name === "xmlns:xlink") return v === "http://www.w3.org/1999/xlink" ? v : null;
    if (name === "style") {
      var keep = [];
      v.split(";").forEach(function (d) {
        var c = d.indexOf(":"), p = c < 0 ? "" : d.slice(0, c).trim().toLowerCase(), x = c < 0 ? null : emFn(d.slice(c + 1).trim());
        if (EM_CSS[p] === 1 && x) keep.push(p + ":" + x);
      });
      return keep.length ? keep.join(";") : null;
    }
    return emFn(v);
  }
  // one tag from its "<": { end, close, self, name, attrs } or null when it does not end
  function emTag(s, i) {
    var n = s.length, j = i + 1, close = s.charAt(j) === "/", a, c, q, e, nm, val, attrs = [];
    if (close) j++;
    a = j; while (j < n && /[A-Za-z0-9:._-]/.test(s.charAt(j))) j++;
    if (j === a || !/[A-Za-z]/.test(s.charAt(a))) return null;
    var name = s.slice(a, j);
    for (;;) {
      while (j < n && /\s/.test(s.charAt(j))) j++;
      if (j >= n) return null;
      c = s.charAt(j);
      if (c === ">") return { end: j + 1, close: close, self: false, name: name, attrs: attrs };
      if (c === "/") { if (s.charAt(j + 1) === ">") return { end: j + 2, close: close, self: true, name: name, attrs: attrs }; j++; continue; }
      a = j; while (j < n && !/[\s=>\/]/.test(s.charAt(j))) j++;
      if (j === a) { j++; continue; }
      nm = s.slice(a, j); val = "";
      while (j < n && /\s/.test(s.charAt(j))) j++;
      if (s.charAt(j) === "=") {
        j++; while (j < n && /\s/.test(s.charAt(j))) j++;
        q = s.charAt(j);
        if (q === '"' || q === "'") { e = s.indexOf(q, j + 1); if (e < 0) return null; val = s.slice(j + 1, e); j = e + 1; }
        else { a = j; while (j < n && !/[\s>]/.test(s.charAt(j))) j++; val = s.slice(a, j); }
      }
      if (attrs.length < 200) attrs.push([nm, val]);
    }
  }
  // past an element that has no place here, with all it holds: where it ends, or -1 when it does not
  function emSkip(s, i, lname) {
    var re = new RegExp("<(/?)" + lname.replace(/[^a-z0-9]/g, "\\$&") + "(?=[\\s>/])", "gi"), deep = 1, m, t;
    re.lastIndex = i;
    while ((m = re.exec(s))) {
      t = emTag(s, m.index); if (!t) return -1;
      re.lastIndex = t.end;
      if (t.close) { if (--deep === 0) return t.end; } else if (!t.self) deep++;
    }
    return -1;
  }
  // `rule` (optional): other lists to read by, { el, at, max } (a cover's kept drawing: templates/brand.js, `drawing`)
  function emClean(svg, rule) {
    var EL = rule && rule.el || EM_EL, AT = rule && rule.at || EM_AT;
    svg = String(svg == null ? "" : svg); if (svg.length > (rule && rule.max || EM_MAX)) return "";
    var out = [], stack = [], i = 0, n = svg.length, count = 0, lt, e, t, ln, at, seen, k, an, v, top;
    while (i < n) {
      lt = svg.indexOf("<", i); top = stack.length ? stack[stack.length - 1] : "";
      if (top && EM_TX[top]) { t = svg.slice(i, lt < 0 ? n : lt).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ""); if (t) out.push(t); }
      if (lt < 0) break; i = lt;
      if (svg.substr(i, 4) === "<!--") { e = svg.indexOf("-->", i + 4); if (e < 0) break; i = e + 3; continue; }
      if (svg.substr(i, 9) === "<![CDATA[") { e = svg.indexOf("]]>", i + 9); if (e < 0) break; i = e + 3; continue; }
      if (svg.charAt(i + 1) === "!" || svg.charAt(i + 1) === "?") { e = svg.indexOf(">", i); if (e < 0) break; i = e + 1; continue; }
      t = emTag(svg, i); if (!t) break;
      i = t.end; ln = t.name.toLowerCase();
      if (t.close) {
        k = stack.lastIndexOf(ln);
        if (k >= 0) { while (stack.length > k) out.push("</" + EL[stack.pop()] + ">"); if (!stack.length) break; }
        continue;
      }
      if (!stack.length && ln !== "svg") continue;                    // nothing stands before the drawing
      if (!EL[ln] || stack.length >= EM_DEEP || count >= EM_COUNT) { if (!t.self) { i = emSkip(svg, i, ln); if (i < 0) break; } continue; }
      count++; at = ""; seen = {};
      for (k = 0; k < t.attrs.length; k++) {
        an = AT[t.attrs[k][0].toLowerCase()]; if (!an || seen[an]) continue;
        v = emVal(an.toLowerCase(), t.attrs[k][1]); if (v == null || v === "") continue;
        seen[an] = 1; at += " " + an + '="' + v + '"';
      }
      out.push("<" + EL[ln] + at + (t.self ? "/>" : ">"));
      if (!t.self) stack.push(ln); else if (!stack.length) break;
    }
    while (stack.length) out.push("</" + EL[stack.pop()] + ">");
    return out.join("");
  }
  // ---- the emblem's rule: end ----
  function clean(svg) { return emClean(svg); }
  // ---- a cover's or a closing slide's kept drawing (the deep review's S5, second half; step SEC): what `one` drew from a file is kept
  // with the theme, in a backup and in a drive's copy, so it is read again by the emblem's own rule before it is ever put into a page,
  // with the few elements and attributes a file's drawing is made of beside the emblem's (a picture by its part's name only: its
  // address is set by the page from the file's own bytes; a pattern; words along a path). `drawing(inner)` -> the inner drawing again
  var DR_EL = {}, DR_AT = {}, DR_MEMO = [], k0;
  for (k0 in EM_EL) DR_EL[k0] = EM_EL[k0];
  for (k0 in EM_AT) DR_AT[k0] = EM_AT[k0];
  "image pattern textPath".split(" ").forEach(function (n) { DR_EL[n.toLowerCase()] = n; });
  "data-part data-fr patternUnits patternContentUnits patternTransform xml:space".split(" ").forEach(function (n) { DR_AT[n.toLowerCase()] = n; });
  var DR_RULE = { el: DR_EL, at: DR_AT, max: 8000000 };
  function drawing(inner) {
    inner = String(inner == null ? "" : inner);
    for (var i = 0; i < DR_MEMO.length; i++) if (DR_MEMO[i][0] === inner) return DR_MEMO[i][1];
    var out = emClean("<svg>" + inner + "</svg>", DR_RULE);
    out = out.indexOf("<svg>") === 0 ? out.slice(5, out.length - 6) : "";
    DR_MEMO.unshift([inner, out]); if (DR_MEMO.length > 48) DR_MEMO.pop();
    return out;
  }
  // ---- the app's colour and the slides' colours (round step R1; the owner, 11 December 2026: "band colour in Theme is only for
  // slides. Lets add Band Color in Setting which is applicable across application"). Two sets of the six colours:
  //   PORTAL.company.colours   the app's: the build's (the house theme's accent unless the settings give one), or the colour the
  //                            reader chose in Settings > App colour (kept with the reader's settings, "portal-prefs", `accent`),
  //                            or, with none chosen there, the Brand colour of the default design theme once it dresses the app
  //                            (`dress`, observation 464), its shades by the contrast rules above. The tokens at the head of
  //                            every stylesheet are these.
  //   PORTAL.company.slides    what slides wear with no theme said: the default design theme's colours; left out while they are
  //                            the app's own (PORTAL.canvas.worn() reads the two). Never a stylesheet's tokens: a page shown as a
  //                            slide and a canvas's drawing are given them where they are drawn (present.js, canvas.js).
  // Both are written into the boot script, so a file made from the page carries them.
  var PREFS = "portal-prefs", ACC = null;
  function accent() {
    if (ACC !== null) return ACC;                                    // the colour set in this visit (observation 438: also when the small store is full)
    try { var p = JSON.parse(localStorage.getItem(PREFS) || "null"), a = p && p.accent; return typeof a === "string" && HEX.test(a) ? a.toUpperCase() : ""; } catch (e) { return ""; }
  }
  function worn() { var a = accent(); if (a) return a; var d = dress(); return d ? d.brand : ""; }      // the app's colour in force: the reader's own first, then the theme's ("" the build's)
  function appOf(a) { return a && HEX.test(a) ? colours({ brand: a }) : JSON.parse(JSON.stringify(BUILT.colours)); }
  function split(c, a) {                                             // `c`: the company as merged (its colours the default theme's) -> the same with the app's colours and the slides' apart
    var th = c.colours, ap = appOf(a);
    c.colours = ap;
    if (JSON.stringify(th) !== JSON.stringify(ap)) c.slides = th; else delete c.slides;
    return c;
  }
  function setAll(c) { setNames(c); if (!c.slides) delete G.PORTAL.company.slides; if (!c.address) delete G.PORTAL.company.address; texts(c); }
  var here = typeof document !== "undefined" && G.PORTAL.company && !document.documentElement.hasAttribute("data-file");
  if (here) {
    BUILT = JSON.parse(JSON.stringify(G.PORTAL.company));
    var mine = own(), acc0 = worn();
    if (mine || acc0 || adminOwn() || siteOwn()) setAll(split(merged(mine || {}), acc0));
  }
  // what a document from someone else may hold of the company's and a theme's (step SEC2, the deep review's S5 first half): read by the
  // same rules as one's own before Restore or Continue from my drive keep it (PORTAL.workspace.clean asks every component's `keptRules`):
  // Admin Control's switches by the core engine's rule, the web address by `siteClean` (the foot's words of a document made before step TH-F handed on, to be carried as the page opens), and in a design theme's files (the default's
  // `company`, `theme:<id>`, a presentation's own cover's and closing's `deckend:…`) every emblem by the emblem's rule and every drawing
  // a cover or a closing keeps (`screen.items[].svg`) by the drawing rule, wherever it stands in the record
  function filesRule(rec) {
    (function walk(v, d) {
      if (!v || typeof v !== "object" || d > 8) return;
      if (Array.isArray(v)) { if (v.length && typeof v[0] === "object") v.forEach(function (x) { walk(x, d + 1); }); return; }
      if (v.emblem && typeof v.emblem === "object" && typeof v.emblem.svg === "string") v.emblem.svg = clean(v.emblem.svg);
      if (v.screen && typeof v.screen === "object" && Array.isArray(v.screen.items)) v.screen.items.forEach(function (it) { if (it && typeof it === "object" && "svg" in it) it.svg = typeof it.svg === "string" ? drawing(it.svg) : ""; });
      Object.keys(v).forEach(function (k) { if (k !== "emblem" && k !== "screen") walk(v[k], d + 1); });
    })(rec, 0);
    return rec;
  }
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  var keptRules = { "@files": filesRule };
  keptRules[ADMIN_KEY] = function (v) { return isObj(v) && G.PORTAL.core ? G.PORTAL.core.clean(v) : undefined; };
  keptRules[SITE_KEY] = function (v) { var c = siteClean(v), f = siteFoot(v); if (f) c.foot = f; return Object.keys(c).length ? c : undefined; };
  G.PORTAL.brand = {
    keptRules: keptRules,
    colours: colours, css: css, mark: mark, clean: clean, drawing: drawing, unzip: unzip, contrast: function (a, b) { return contrast(rgb(a), rgb(b)); },
    // a design theme's own files: `one(bytes, "cover" | "closing", name)` the first slide of a file with all it needs, `graft(data, one)`
    // the portal's own package (templates/deckfile.js, `pkg`) with it in place, `sameSize(data, one)` whether its slide is the deck's size
    one: function (bytes, which, name) { return unzip(bytes).then(function (z) { if (!z.has(PRES)) throw said(NOT_DECK); try { return one(z, which, name); } catch (e) { throw e && e.words ? e : said("This slide could not be read: " + (e && e.message || "it is not as a presentation file is written") + "."); } }); },
    graft: graft, sameSize: sameSize, scaleXml: scaleXml,
    // a slide's own animations and transition (`one` keeps them on its drawing as `anim` and `trans`), read from its XML
    anim: animOf, trans: transOf,
    // a slide of its own made editable (plan step S8, `fromFile`): one()'s data -> { objs, pmap, more }, the rule of templates/canvas.js
    objects: function (data, which, size) { return CV.fromFile(data, which, size); },
    // one slide of a presentation file drawn by the reader (a slide's part, or "first": the first in the presentation's own order)
    // the reader itself and what it stands on, for the one reading of a whole presentation (step OP1: templates/deckread.js, which comes after the shell)
    core: { Reader: Reader, parse: parse, rels: rels, relsOf: relsOf, attr: attr, target: target, order: order, chain: chain, El: El, trans: transOf, spid: spidOf, isTitle: isTitle, place: place, firstColour: firstColour, words: words, adjusts: adjusts, oneLook: oneLook, toHls: toHls, mixed: mixed, fromHls: fromHls,
      int: int, round: round, inches: inches, b64: b64, said: said, WARP: WARP, PRESET: PRESET, PRES: PRES, NOT: NOT_DECK, A: A, P: P, R: R, EMU: EMU, PT: PT },
    special: function (bytes, slide, key, asRoles) { return unzip(bytes).then(function (z) { return special(z, /\.xml$/.test(slide) ? slide : order(z)[0], key, asRoles); }); },
    fixed: fixed, KEY: KEY, NAMES: NAMES, own: own, basics: basics, merged: function (o) { return merged(o || {}); }, terms: function (g, built) { return terms(g, built || BUILT && BUILT.terms); }, plural: plural, ops: ops, OPS: OPS,
    built: function () { return BUILT ? JSON.parse(JSON.stringify(BUILT)) : null; },
    // Admin Control's switches (plan step OL0): `admin.own()` what this browser set (null: the build's), `admin.set(sw)` keeps them
    // (cleaned by the core engine's rule) and writes PORTAL.company and the page's own texts again, at once
    admin: { KEY: ADMIN_KEY, own: adminOwn, set: function (sw) {
      if (!BUILT || !G.PORTAL.core) return null; var v = G.PORTAL.core.clean(sw);
      try { if (Object.keys(v).length || BUILT.admin) localStorage.setItem(ADMIN_KEY, JSON.stringify(v)); else localStorage.removeItem(ADMIN_KEY); } catch (e) { return null; }
      setAll(split(merged(own() || {}), worn())); return G.PORTAL.core.clean(G.PORTAL.company.admin);
    } },
    // the app's own web address (step DM2): `site.own()` what this browser set (null: the build's), `site.clean(v)` the one rule,
    // `site.address(v)` the address's rule, `site.built()` the build's { address }, `site.now()` as it shows, `site.set(v)` keeps it
    // (cleaned; {} or null: the build's again) and writes PORTAL.company and the page's texts; `site.foot(v)` the foot's words such a
    // value still holds from before step TH-F, to be carried into the default theme
    site: { KEY: SITE_KEY, own: siteOwn, clean: siteClean, address: address, foot: siteFoot,
      built: function () { return { address: BUILT && BUILT.address || "" }; },
      now: function () { return { address: G.PORTAL.company.address || "" }; },
      set: function (v) {
        if (!BUILT) return null; var c = siteClean(v);
        try {
          var k = Object.assign({}, c), f = siteFoot(JSON.parse(localStorage.getItem(SITE_KEY) || "null")); if (f) k.foot = f;      // words that still wait to be carried stay
          if (Object.keys(k).length) localStorage.setItem(SITE_KEY, JSON.stringify(k)); else localStorage.removeItem(SITE_KEY);
        } catch (e) { return null; }
        setAll(split(merged(own() || {}), worn())); return c;
      } },
    // the app's colour: `accent()` the one the reader chose ("" while none is chosen), `dress()` what the default theme gives the app
    // once it dresses it (above; null: nothing), `app(hex)` the page's own texts and PORTAL.company written again for a colour of the
    // reader's ("" gives the theme's back where it dresses the app, else the build's; the caller keeps the choice with the reader's
    // settings), `tokens(text, colours)` a stylesheet's text with the app's tokens written again (a view's own copy)
    accent: accent, dress: dress,
    app: function (hex) { if (!BUILT) return null; ACC = hex && HEX.test(hex) ? hex.toUpperCase() : ""; var c = split(merged(own() || {}), worn()); setAll(c); return JSON.parse(JSON.stringify(c.colours)); },
    tokens: function (text, c) { return TOKENS.test(text) ? text.replace(TOKENS, css(c)) : text; },
    // a colour as written -> [r, g, b, alpha]
    rgba: tRgba,
    on: !!here
  };
})();
