// The one icon picker (PORTAL.icons; plan step S11c; the owner, 10 December 2026, observation 17: "wherever there is an option to select
// an icon, I want to use this concept, where the user is prompted to select the list of icons (whether static or animated) and increase
// the weight"; "it will be one icon picker in the application"; chosen: "Rebuilt in the app's style"). The icons are the package the
// owner sent (assets/icons/madav-icon-picker/: 2,176 Lucide icons, ISC licence, LICENSE.txt kept with them) and, first, the five Madav
// brand marks (assets/icons/madav-brand-icons/, LICENSES.txt kept with them; observation 62; put in by engine/build/icons.py), each with its own
// animation in plain CSS and the words it is found by; its rule for drawing one (`svg(settings)` of madav-icon-picker.js) is taken here
// word for word: the shapes and animations unchanged, only the line's weight and colour set. The package's own window is not loaded
// (decision 318): the picker is one of the app's own windows, in the house look, with the app's one Colours window and its languages.
//
//   ready()            -> a promise, true once the icons are read (the page's block ic-data, compressed by the build; unpacked once)
//   take(data)         -> the icons given as the package's data (a check in Node, a downloaded file's plain block)
//   has(name), label(name), how(name) -> whether an icon is known, its name in words, how it moves (the package's words, in English)
//   norm(settings)     -> { name, motion: "static" | "animated", play: "loop" | "hover", weight 0.5 to 3, color: "#rrggbb" | "" }
//   svg(settings, o)   -> the icon as markup (o.size, o.still: standing still, o.within: the selector whose hover plays it)
//   node(settings, o)  -> the same as an element (drawn at once when the icons are read, else as soon as they are)
//   paths(name)        -> its static shapes as path data on the 24 by 24 grid (a slide's file draws them: templates/deckfile.js)
//   filled(name)       -> whether it is drawn by its fill alone (the brand marks: a line's weight does not act on them)
//   OLD                -> the 37 names of the canvas's former gallery, each its Lucide twin (an icon kept before S11c: its weight 1.8)
//   used(text), carry(text) -> the icons a downloaded file's blocks name; the plain block that carries only those
//   open(o)            -> the picker: a promise of { name, motion, play, weight, color } or null (o.value: the settings it starts on,
//                         o.title, o.button: its words, o.theme: [[hex, name]] the place's colours first)
//
// A new place that chooses an icon goes through it (CLAUDE.md, "One icon picker"), as a new colour goes through the Colours window.
// It stands in a downloaded file (a slide draws its icons by it), without its window (the marks below) and with only the icons used.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = G.PORTAL = G.PORTAL || {}, SVGNS = "http://www.w3.org/2000/svg";
  var NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/, MAXN = 48, HEX = /^#[0-9a-f]{6}$/i, W0 = 1.5, W_OLD = 1.8, WMIN = 0.5, WMAX = 3;
  // the canvas's former gallery (S6 to S11b), each name read as its Lucide twin at the weight it was drawn with (decision 320; the
  // canvas's cleaner and its strict copy in functions/api/store.js read the same table: change the three together)
  var OLD = { check: "check", cross: "x", plus: "plus", arrow: "arrow-right", star: "star", heart: "heart", home: "house", user: "user", people: "users",
    chart: "chart-column", trend: "trending-up", pie: "chart-pie", target: "target", flag: "flag", idea: "lightbulb", gear: "settings", globe: "globe",
    mail: "mail", phone: "phone", calendar: "calendar", clock: "clock-3", lock: "lock", shield: "shield-check", bolt: "zap", leaf: "leaf",
    coin: "circle-dollar-sign", cart: "shopping-cart", doc: "file-text", folder: "folder", chat: "message-square", pin: "map-pin", search: "search",
    link: "link", cloud: "cloud", trophy: "trophy", info: "info", warning: "triangle-exclamation-point" };

  // ---- the icons' data -------------------------------------------------------------------------------------------------------------
  var DATA = null, BY = null, LOADING = null, WAIT = [];
  function take(d) {
    if (!d || !Array.isArray(d.icons)) return false;
    DATA = d; BY = Object.create(null);
    d.icons.forEach(function (i) { if (Array.isArray(i) && typeof i[0] === "string" && Array.isArray(i[3])) BY[i[0]] = i; });
    if (G.PORTAL.icons && G.PORTAL.icons.mine) G.PORTAL.icons.mine.take();      // one's own icons (round step R16), where the app's part stands
    var w = WAIT; WAIT = []; w.forEach(function (x) { paint(x[0], x[1], x[2]); });
    return true;
  }
  function block() {
    var s = G.document && G.document.getElementById("ic-data"); if (!s) return {};
    try { return JSON.parse(s.textContent || "{}") || {}; } catch (e) { return {}; }
  }
  function ready() {
    if (DATA) return Promise.resolve(true);
    if (LOADING) return LOADING;
    // the block stands after the shell (plan step PF12): asked before it has arrived whole, the icons wait for it (PORTAL.late, boot)
    if (G.document && G.PORTAL.late && G.PORTAL.late.due("ic-data")) return (LOADING = G.PORTAL.late().then(function () { LOADING = null; return ready(); }));
    var b = block();
    if (Array.isArray(b.icons)) return Promise.resolve(take(b));
    if (typeof b.z !== "string" || !b.z) return Promise.resolve(false);
    LOADING = unzip(b.z).then(function (t) { return take(JSON.parse(t)); }).then(null, function () { LOADING = null; return false; });
    return LOADING;
  }
  function bytes(b64) { var s = atob(b64), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  function unzip(b64) {
    var u = bytes(b64);
    if (typeof DecompressionStream !== "undefined" && typeof Response !== "undefined") return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
    return new Promise(function (ok) { ok(new TextDecoder().decode(gunzip(u))); });
  }
  // a small reader of gzip where the browser has none of its own (DecompressionStream): the header passed, the deflate blocks read
  // (stored, fixed and dynamic codes), as the format describes them
  var LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  var DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  var ORD = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  function gunzip(src) {
    if (src[0] !== 31 || src[1] !== 139 || src[2] !== 8) throw new Error("not gzip");
    var fl = src[3], pos = 10;
    if (fl & 4) pos += 2 + (src[pos] | src[pos + 1] << 8);
    if (fl & 8) { while (src[pos++]); } if (fl & 16) { while (src[pos++]); } if (fl & 2) pos += 2;
    var out = new Uint8Array(src.length * 8 + 1024), op = 0, bit = 0;
    function room(n) { if (op + n <= out.length) return; var b = new Uint8Array(Math.max(out.length * 2, op + n)); b.set(out); out = b; }
    function bits(n) { var v = 0; for (var i = 0; i < n; i++) { v |= ((src[pos] >> bit) & 1) << i; if (++bit === 8) { bit = 0; pos++; } } return v; }
    function table(lens) {
      var count = new Uint16Array(16), offs = new Uint16Array(16), sym = new Uint16Array(lens.length), i;
      for (i = 0; i < lens.length; i++) count[lens[i]]++;
      count[0] = 0; for (i = 1; i < 16; i++) offs[i] = offs[i - 1] + count[i - 1];
      for (i = 0; i < lens.length; i++) if (lens[i]) sym[offs[lens[i]]++] = i;
      return { count: count, sym: sym };
    }
    function decode(t) {
      var code = 0, first = 0, index = 0;
      for (var len = 1; len < 16; len++) { code |= bits(1); var c = t.count[len]; if (code - c < first) return t.sym[index + (code - first)]; index += c; first += c; first <<= 1; code <<= 1; }
      throw new Error("bad code");
    }
    var last = 0;
    while (!last) {
      last = bits(1); var type = bits(2), lit, dist, i;
      if (type === 0) {
        if (bit) { bit = 0; pos++; } var n = src[pos] | src[pos + 1] << 8; pos += 4; room(n);
        out.set(src.subarray(pos, pos + n), op); op += n; pos += n; continue;
      }
      if (type === 1) {
        var fl2 = []; for (i = 0; i < 288; i++) fl2.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8);
        var fd = []; for (i = 0; i < 30; i++) fd.push(5);
        lit = table(fl2); dist = table(fd);
      } else if (type === 2) {
        var hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, cl = []; for (i = 0; i < 19; i++) cl.push(0);
        for (i = 0; i < hc; i++) cl[ORD[i]] = bits(3);
        var ct = table(cl), lens = [];
        while (lens.length < hl + hd) {
          var s = decode(ct);
          if (s < 16) lens.push(s);
          else { var rep = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7), v = s === 16 ? lens[lens.length - 1] : 0; while (rep--) lens.push(v); }
        }
        lit = table(lens.slice(0, hl)); dist = table(lens.slice(hl, hl + hd));
      } else throw new Error("bad block");
      for (;;) {
        var sy = decode(lit);
        if (sy < 256) { room(1); out[op++] = sy; continue; }
        if (sy === 256) break;
        sy -= 257; var len2 = LB[sy] + bits(LX[sy]), ds = decode(dist), d = DB[ds] + bits(DX[ds]);
        room(len2); for (i = 0; i < len2; i++) { out[op] = out[op - d]; op++; }
      }
    }
    return out.subarray(0, op);
  }

  // ---- one icon: its settings, its drawing -----------------------------------------------------------------------------------------
  function canon(n) { return typeof n === "string" && n.length <= MAXN && NAME.test(n) ? n : ""; }
  function weightOf(w) { w = +w; return isFinite(w) && w > 0 ? Math.round(Math.min(WMAX, Math.max(WMIN, w)) * 100) / 100 : W0; }
  function norm(s) {
    s = s || {};
    return { name: canon(s.name), motion: s.motion === "animated" ? "animated" : "static", play: s.play === "hover" ? "hover" : "loop", weight: weightOf(s.weight), color: HEX.test(s.color || "") ? String(s.color).toLowerCase() : "" };
  }
  function has(n) { return !!(BY && BY[canon(n)]); }
  function label(n) { n = canon(n); var it = n && BY && BY[n]; if (it && typeof it[5] === "string" && it[5]) return it[5]; return n ? n.replace(/-/g, " ").replace(/^./, function (c) { return c.toUpperCase(); }) : ""; }
  function how(n) { var it = BY && BY[canon(n)]; return it ? String(it[1] || "") : ""; }
  // its animation scoped to where it stands (the package's own rule: "@" before a space or ">" is the scope, "%" before a letter the
  // name of a keyframe, made the icon's own)
  function css(name, scope, pre) { return String(BY[name][2] || "").replace(/@(?=[ >])/g, scope).replace(/%(?=[a-z])/g, pre + name + "-"); }
  function animEls(name) { return BY[name][3].map(function (e, i) { return e.replace(/^<(\w+)/, '<$1 class="e' + (i + 1) + '" pathLength="1"'); }).join(""); }
  function stillNow() { var d = G.document && G.document.documentElement; return !!d && (d.hasAttribute("data-plain-out")); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function parts(s, o) {                                           // -> [attributes, inner markup], or null for an icon not known
    o = o || {}; s = norm(s); var it = BY && BY[s.name]; if (!it) return null;
    var anim = s.motion === "animated" && !o.still && !stillNow(), cls = "mi-" + s.name + "-" + s.play;
    var at = { viewBox: "0 0 24 24", fill: "none", stroke: s.color || "currentColor", "stroke-width": String(s.weight), "stroke-linecap": "round", "stroke-linejoin": "round",
      class: "mdi" + (anim ? " mdi-a " + cls : ""), "data-icon": s.name, "aria-hidden": "true" };
    if (o.size) { at.width = String(o.size); at.height = String(o.size); }
    if (!anim) return [at, it[3].join("")];
    var scope = s.play === "hover" ? (o.within ? o.within + ":hover ." + cls : "." + cls + ":hover") : "." + cls;
    // a rule of the package moves everything in the icon (`> *`), this style element too, which is never drawn: that alone made the browser
    // lay the icon out every frame (step SP4)
    return [at, "<style>." + cls + " *{transform-box:view-box}" + css(s.name, scope, "mi-") + "." + cls + " style{animation:none!important}@media (prefers-reduced-motion:reduce){." + cls + " *{animation:none!important}}</style>" + animEls(s.name)];
  }
  function svg(s, o) {
    var p = parts(s, o); if (!p) return "";
    return '<svg xmlns="' + SVGNS + '"' + Object.keys(p[0]).map(function (k) { return " " + k + '="' + esc(p[0][k]) + '"'; }).join("") + ">" + p[1] + "</svg>";
  }
  function paint(e, s, o) {
    var p = parts(s, o); if (!p) return false;
    Object.keys(p[0]).forEach(function (k) { if (k === "class") { var keep = (e.getAttribute("class") || "").split(/\s+/).filter(function (c) { return c && !/^(mdi|mdi-a|mdi-wait|mi-.*)$/.test(c); }); e.setAttribute("class", p[0][k] + (keep.length ? " " + keep.join(" ") : "")); } else e.setAttribute(k, p[0][k]); });
    e.innerHTML = p[1];
    return true;
  }
  function node(s, o) {
    var doc = (o && o.doc) || G.document, e = doc.createElementNS(SVGNS, "svg");
    e.setAttribute("viewBox", "0 0 24 24"); e.setAttribute("aria-hidden", "true"); e.setAttribute("class", "mdi");
    if (!paint(e, s, o) && !DATA && canon((s || {}).name)) { e.setAttribute("class", "mdi mdi-wait"); WAIT.push([e, s, o]); ready(); }
    return e;
  }
  // its static shapes as path data (a line, a circle, a box, a polyline written as a path), for a presentation program's freeforms
  function paths(name) { return drawn(name).map(function (x) { return x.d; }); }
  // the same, each with whether it is filled (an icon of one's own may hold lines and filled marks: round step R16)
  function drawn(name) {
    var it = BY && BY[canon(name)]; if (!it) return [];
    return it[3].map(function (e) { var d = pathOf(e); return d ? { d: d, fill: /\bfill="currentColor"/.test(e) && /\bstroke="none"/.test(e) } : null; }).filter(Boolean);
  }
  function pathOf(e) {
    return (function () {
      var tag = (/^<(\w+)/.exec(e) || [])[1], a = {}; e.replace(/([\w-]+)="([^"]*)"/g, function (m, k, v) { a[k] = v; return m; });
      var n = function (k) { return +a[k] || 0; };
      if (tag === "path") return a.d || "";
      if (tag === "line") return "M" + n("x1") + " " + n("y1") + "L" + n("x2") + " " + n("y2");
      if (tag === "polyline" || tag === "polygon") { var pt = String(a.points || "").trim().split(/[\s,]+/).map(Number), d = ""; for (var i = 0; i + 1 < pt.length; i += 2) d += (i ? "L" : "M") + pt[i] + " " + pt[i + 1]; return d + (tag === "polygon" ? "Z" : ""); }
      if (tag === "circle" || tag === "ellipse") { var cx = n("cx"), cy = n("cy"), rx = tag === "circle" ? n("r") : n("rx"), ry = tag === "circle" ? n("r") : n("ry"); return "M" + (cx - rx) + " " + cy + "A" + rx + " " + ry + " 0 1 0 " + (cx + rx) + " " + cy + "A" + rx + " " + ry + " 0 1 0 " + (cx - rx) + " " + cy + "Z"; }
      if (tag === "rect") {
        var x = n("x"), y = n("y"), w = n("width"), h = n("height"), r1 = a.rx != null ? n("rx") : n("ry"), r2 = a.ry != null ? n("ry") : r1;
        r1 = Math.min(r1, w / 2); r2 = Math.min(r2, h / 2);
        if (!r1 || !r2) return "M" + x + " " + y + "H" + (x + w) + "V" + (y + h) + "H" + x + "Z";
        return "M" + (x + r1) + " " + y + "H" + (x + w - r1) + "A" + r1 + " " + r2 + " 0 0 1 " + (x + w) + " " + (y + r2) + "V" + (y + h - r2) + "A" + r1 + " " + r2 + " 0 0 1 " + (x + w - r1) + " " + (y + h) +
          "H" + (x + r1) + "A" + r1 + " " + r2 + " 0 0 1 " + x + " " + (y + h - r2) + "V" + (y + r2) + "A" + r1 + " " + r2 + " 0 0 1 " + (x + r1) + " " + y + "Z";
      }
      return "";
    })();
  }
  // whether an icon is drawn by its fill alone (a brand mark: every shape filled, none outlined), so a slide's file fills it
  function filled(name) { var it = BY && BY[canon(name)]; return !!it && it[3].length > 0 && it[3].every(function (e) { return /\bfill="currentColor"/.test(e) && /\bstroke="none"/.test(e); }); }
  // the icons a downloaded file's blocks name (an object's `ic`, the band's and a tile's icon), and the block that carries them alone,
  // plainly (decision 319): the canvas's own drawing of a chart that waits is one of them
  function used(text) {
    var out = { "chart-column": 1 }; String(text || "").replace(/"ic":"([a-z0-9-]{1,48})"/g, function (m, n) { n = OLD[n] && !(BY && BY[n]) ? OLD[n] : n; if (canon(n)) out[n] = 1; return m; });
    return Object.keys(out).sort();
  }
  function carry(text) {
    if (!DATA) return "{}";
    return JSON.stringify({ v: DATA.v || "", icons: used(text).map(function (n) { return BY[n]; }).filter(Boolean) }).replace(/</g, "\\u003c");
  }
  // an icon kept beside a place of the app (the front page's band, a document's tile): values, never markup, cleaned by one rule:
  // { ic: its name, iw: its weight, motion?: "animated", play?: "hover", c?: "#rrggbb" (none: as the words around it) }
  function rec(v) {
    if (!v || typeof v !== "object") return null; var n = canon(v.ic); if (!n) return null;
    var o = { ic: n, iw: weightOf(v.iw) }; if (v.motion === "animated") { o.motion = "animated"; if (v.play === "hover") o.play = "hover"; }
    if (HEX.test(v.c || "")) o.c = String(v.c).toLowerCase();
    return o;
  }
  function keep(s) { s = norm(s); return s.name ? rec({ ic: s.name, iw: s.weight, motion: s.motion, play: s.play, c: s.color }) : null; }      // what the picker gave, as kept
  function settingsOf(r) { r = rec(r); return r ? { name: r.ic, motion: r.motion || "static", play: r.play || "loop", weight: r.iw, color: r.c || "" } : null; }      // what is kept, as the picker and the drawing read it
  P.icons = { OLD: OLD, W0: W0, W_OLD: W_OLD, ready: ready, take: take, has: has, label: label, how: how, norm: norm, svg: svg, node: node, paint: paint, paths: paths, drawn: drawn, filled: filled, used: used, carry: carry,
    rec: rec, keep: keep, settings: settingsOf, count: function () { return DATA ? DATA.icons.length : 0; }, gunzip: gunzip };

  /*app<*/
  // ---- the picker: one of the app's own windows (a <dialog> in the top layer, over the editing screen, a view or a presentation; on a
  // phone a sheet from below): a search over every icon by its name and meaning, the icons drawn live in a grid (180 at a time as the
  // grid is scrolled), and beside them the one chosen, large, with Static or Animated, Always or On hover, its weight and its colour
  // (its circle opens the app's one Colours window, the place's colours first; "As the text" follows the words around it). Add (Save
  // when changing one) and Cancel; a double click on an icon adds it; Escape or a click beside the window cancels and changes nothing.
  // What was chosen last (style, weight, colour) starts the next one (this device's: portal.icon-last). Its look is the block "the icon
  // picker" in shell.css; its words speak French and Spanish (the shell's word list), the icons' names stay as the package gives them.
  // ---- icons of one's own (round step R16; the owner's observation 55: "give the user the ability to upload his own shapes and icons";
  // chosen: "SVG, plus PNG as a fixed picture", "a Yours group", "also built in from Git"). An SVG is read by the canvas's one rule
  // (PORTAL.canvas.svgOf) into its outlines as values and drawn by the picker's own rule: a line drawing takes the weight and the colour,
  // a filled one the colour; a PNG (or JPEG, WebP) is a fixed picture of its own colours. Kept in this browser (portal.icons-own: Back up
  // and the workspace carry it), named "u-…"; built in from the repository's folder assets/icons/yours/ (the block yo-data,
  // engine/build/yours.py), named "y-…". They lead the grid under "Yours"; one's own is renamed and removed in the picker.
  var OWN = "portal.icons-own", OWN_MAX = 60, OWN_ID = /^[uy]-[a-z0-9]+(?:-[a-z0-9]+)*$/, PICT = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/, DPATH = /^[MLCZ0-9 .-]+$/;
  var YOURS = [];
  function oneLine(v, n) { return typeof v === "string" ? v.replace(/[\u0000-\u001f<>]+/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  // a kept icon, cleaned: { n, t, s: [[0 | 1, "M…"]] } (whole numbers on 2400) or { n, t, src } (a picture of at most 300,000 letters)
  function ownClean(v) {
    if (!v || typeof v !== "object" || typeof v.n !== "string" || v.n.length > MAXN || !OWN_ID.test(v.n)) return null;
    var o = { n: v.n, t: oneLine(v.t, 60) || "My icon" };
    if (typeof v.src === "string") { if (v.src.length > 300000 || !PICT.test(v.src)) return null; o.src = v.src; return o; }
    if (!Array.isArray(v.s)) return null; var len = 0;
    o.s = v.s.slice(0, 200).filter(function (x) { return Array.isArray(x) && (x[0] === 0 || x[0] === 1) && typeof x[1] === "string" && x[1].length <= 60000 && DPATH.test(x[1]) && (len += x[1].length) <= 120000; }).map(function (x) { return [x[0], x[1]]; });
    return o.s.length ? o : null;
  }
  function ownList() { try { var v = JSON.parse(localStorage.getItem(OWN) || "{}"); return (Array.isArray(v.list) ? v.list : []).map(ownClean).filter(function (x) { return x && x.n.charAt(0) === "u"; }).slice(0, OWN_MAX); } catch (e) { return []; } }
  // a document from someone else (step SEC2): one's own icons read by the same rule before Restore keeps them (PORTAL.workspace.clean)
  P.icons.keptRules = {}; P.icons.keptRules[OWN] = function (v) { return { v: 1, list: (v && Array.isArray(v.list) ? v.list : []).map(ownClean).filter(function (x) { return x && x.n.charAt(0) === "u"; }).slice(0, OWN_MAX) }; };
  function ownPut(list) { try { localStorage.setItem(OWN, JSON.stringify({ v: 1, list: list })); return true; } catch (e) { return false; } }
  // as the package gives an icon: [name, how it moves, its animation, its shapes, its words]; the outlines on the icon's 24
  function markOf(v) {
    if (v.src) return ['<image href="' + v.src + '" x="0" y="0" width="24" height="24" preserveAspectRatio="xMidYMid meet"/>'];
    return v.s.map(function (x) { var d = x[1].replace(/-?\d+/g, function (n) { return String(+n / 100); }); return x[0] ? '<path d="' + d + '" fill="currentColor" stroke="none"/>' : '<path d="' + d + '"/>'; });
  }
  function builtIn() {                                             // the repository's own, read once (an SVG by the canvas's rule)
    var b = {}; try { b = JSON.parse((G.document.getElementById("yo-data") || {}).textContent || "{}") || {}; } catch (e) {}
    var C = P.canvas, out = [];
    (Array.isArray(b.icons) ? b.icons : []).forEach(function (x) {
      if (!x || typeof x.n !== "string") return;
      if (typeof x.png === "string") { var c = ownClean({ n: x.n, t: x.t, src: "data:image/png;base64," + x.png }); if (c) out.push(c); return; }
      var r = C && C.svgOf ? C.svgOf({ text: x.svg, as: "icon" }) : null; if (r && r.s) { var c2 = ownClean({ n: x.n, t: x.t, s: r.s }); if (c2) out.push(c2); }
    });
    return out;
  }
  var BUILT = null;
  function mineTake() {
    if (!BY) return;
    YOURS.forEach(function (n) { delete BY[n]; });
    if (!BUILT) BUILT = builtIn();
    var all = ownList().concat(BUILT); YOURS = [];
    all.forEach(function (v) { if (YOURS.indexOf(v.n) >= 0) return; BY[v.n] = [v.n, "", "", markOf(v), oneLine(v.t, 60).toLowerCase() + " yours own", v.t, !!v.src, v.n.charAt(0) === "u"]; YOURS.push(v.n); });
  }
  // an icon of one's own made from a file -> a promise of its name, or an Error that says why
  function mineAdd(f) {
    var X = P.pictures, why = X.why(f), svg = X.kind(f) === "svg"; if (why) return Promise.reject(new Error(t(why)));      // the one rule of every picture brought in
    var list = ownList(); if (list.length >= OWN_MAX) return Promise.reject(new Error(t("You keep up to 60 icons of your own: remove one first.")));
    var id = "u-" + Math.random().toString(36).slice(2, 9).replace(/[^a-z0-9]/g, "a"), name = oneLine(f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "), 60) || "My icon";
    // a drawing whose outlines cannot be taken as an icon (too detailed, none found) is kept as a picture of itself, as any other picture
    var pic = function () { return X.take(f, "icon").then(function (g) { return { n: id, t: name, src: g.src }; }, function (e) { throw new Error(t(e.message)); }); };
    var got = svg ? f.text().then(function (text) { var r = P.canvas && P.canvas.svgOf ? P.canvas.svgOf({ text: text, as: "icon" }) : {}; return r.s ? { n: id, t: name, s: r.s } : pic(); }) : pic();
    return got.then(function (v) {
      var c = ownClean(v); if (!c) throw new Error(t("This file could not be read."));
      list.unshift(c); if (!ownPut(list)) throw new Error(t("This browser has no room left to keep it."));
      mineTake(); return c.n;
    });
  }
  function mineName(n, words) { var list = ownList(), v = list.filter(function (x) { return x.n === n; })[0], w = oneLine(words, 60); if (!v || !w) return false; v.t = w; ownPut(list); mineTake(); return true; }
  function mineDrop(n) { var list = ownList(), k = list.filter(function (x) { return x.n !== n; }); if (k.length === list.length) return false; ownPut(k); mineTake(); return true; }
  P.icons.mine = { take: mineTake, add: mineAdd, name: mineName, drop: mineDrop, list: function () { return YOURS.slice(); }, KEY: OWN };

  var LAST = "portal.icon-last", BATCH = 180, W = null;
  var IC = { mag: ["M21 21l-4.3-4.3", "M11 19a8 8 0 1 0 0-16a8 8 0 1 0 0 16z"], drop: ["M12 3.5c3 4 5 6.8 5 9.5a5 5 0 0 1-10 0c0-2.7 2-5.5 5-9.5z"],
    still: ["M5 12h14"], plus: ["M12 5v14", "M5 12h14"], move: ["M3 12c3-6 6 6 9 0s6 6 9 0"], loop: ["M17 2l4 4-4 4", "M3 11V9a3 3 0 0 1 3-3h15", "M7 22l-4-4 4-4", "M21 13v2a3 3 0 0 1-3 3H3"], hover: ["M9 9l10.5 4-4.5 1.5L13.5 19z", "M4 4h.01", "M8 3h.01", "M3 8h.01"] };
  function el(tag, at, kids) {
    var e = G.document.createElement(tag);
    Object.keys(at || {}).forEach(function (k) { var v = at[k]; if (v == null || v === false) return; if (k === "text") e.textContent = v; else e.setAttribute(k, v === true ? "" : v); });
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? G.document.createTextNode(c) : c); });
    return e;
  }
  function ic(ps) { var s = G.document.createElementNS(SVGNS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); ps.forEach(function (d) { var p = G.document.createElementNS(SVGNS, "path"); p.setAttribute("d", d); s.appendChild(p); }); return s; }
  function t(s) { var L = P.shell && P.shell.lang; return L ? L.t(s) : s; }
  function last() { try { var v = JSON.parse(localStorage.getItem(LAST) || "{}"); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; } }
  function open(o) {
    o = o || {};
    if (P.late && P.late.due("shell-panel")) return P.late.of("shell-panel").then(function () { return open(o); });      // its rows are the panel's, which comes after the shell (step EN8)
    if (W) W.cancel();
    return new Promise(function (resolve) {
      var D = G.document, start = o.value && canon(o.value.name) ? o.value : null, change = !!start;
      var s = norm(Object.assign({ motion: "animated", play: "loop", weight: W0 }, last(), start || {}));
      if (!start) s.name = "";
      var was0 = JSON.stringify(s), sel = s.name, F = [], shown = 0, styled = {}, done = false;
      // the head, the search, the grid
      var q = el("input", { type: "search", id: "icp-q", placeholder: "Search icons, such as bell, arrow or money", "aria-label": "Search icons", autocomplete: "off", spellcheck: "false" });
      var ct = el("span", { class: "icp-ct", id: "icp-ct", "aria-live": "polite" });
      var g = el("div", { class: "icp-g", id: "icp-g", role: "listbox", "aria-label": "Icons", translate: "no" }), more = el("div", { class: "icp-more" }), msg = el("p", { class: "icp-msg", id: "icp-msg", hidden: true });
      var gs = el("div", { class: "icp-gs", id: "icp-gs" }, [g, more, msg]);
      // an icon of one's own (round step R16): an SVG drawing or a picture, chosen or dropped on the grid
      var addB = el("button", { type: "button", class: "tb", id: "icp-add", title: "Add an icon of your own: an SVG drawing, or a picture" }, [ic(IC.plus), el("span", { text: "Add icon" })]);
      var left = el("div", { class: "icp-left" }, [el("div", { class: "icp-sr" }, [el("label", { class: "icp-find" }, [ic(IC.mag), q]), ct, addB]), gs]);
      // the side: the one chosen, large, and how it is drawn
      var pv = el("div", { class: "icp-pv", id: "icp-pv" }), hint = el("span", { class: "icp-hint", id: "icp-hint" });
      var nm = el("p", { class: "icp-nm", id: "icp-nm", translate: "no" }), hw = el("p", { class: "icp-hw", id: "icp-hw", translate: "no" });
      // how it is drawn: the right panel's own rows (PORTAL.panel.rows, step EN8). A place at the panel's rows hears nothing of its own:
      // each row reads and writes `s`, and `look` paints the grid and the large icon
      var oname, odel, csw, cw, ctx, cb;
      function val(k) { return { get: function () { return s[k]; }, set: function (v) { s[k] = v; look(); } }; }
      var rows = P.panel.rows([
        { ctl: "custom", key: "own", label: "Its name", when: function () { return !!(sel && BY[sel] && BY[sel][7]); }, make: function () {      // one's own: its name and Remove
          oname = el("input", { type: "text", id: "icp-oname", maxlength: "60", "aria-label": "Its name", autocomplete: "off", spellcheck: "false", translate: "no" });
          odel = el("button", { type: "button", class: "tb icp-odel", id: "icp-odel", text: "Remove" });
          return el("div", { class: "icp-own" }, [oname, odel]); } },
        Object.assign({ ctl: "seg", id: "icp-motion", label: "Style", opts: [["static", "Static", IC.still], ["animated", "Animated", IC.move]] }, val("motion")),
        Object.assign({ ctl: "seg", id: "icp-play", label: "Plays", opts: [["loop", "Always", IC.loop], ["hover", "On hover", IC.hover]], when: function () { return s.motion === "animated"; } }, val("play")),
        Object.assign({ ctl: "slider", id: "icp-w", label: "Weight", min: WMIN, max: WMAX, step: 0.25, dec: 2 }, val("weight")),
        // the colour as a row of two, as Style and Plays: "As the text", or a colour of its own (its circle and code; a click opens the app's
        // one Colours window, also when it is the one in force)
        { ctl: "custom", label: "Colour", make: function () {
          csw = el("span", { class: "cpk-sw icp-csw", "aria-hidden": "true" }); cw = el("span", { class: "icp-cw", id: "icp-cw", translate: "no" });
          ctx = el("button", { type: "button", class: "seg-b", id: "icp-ctext", "data-v": "text", "aria-pressed": "false" }, [ic(["M6 19L12 5l6 14", "M8.6 13.5h6.8"]), el("span", { text: "As the text" })]);
          cb = el("button", { type: "button", class: "seg-b", id: "icp-c", "data-v": "own", "aria-pressed": "false", "aria-label": "Colour" }, [csw, cw]);
          return el("div", { class: "seg pn-seg icp-cseg", role: "group", "aria-label": "Colour" }, [ctx, cb]); } }]);
      var side = el("div", { class: "icp-side" }, [el("div", { class: "icp-pvw" }, [pv, hint]), el("div", { class: "icp-who" }, [nm, hw]), rows.el]);
      var cancelB = el("button", { type: "button", class: "tb", id: "icp-cancel", text: "Cancel" }), okB = el("button", { type: "button", class: "tb pz-go", id: "icp-ok", text: o.button || (change ? "Save" : "Add") });
      var tipP = el("p", { class: "icp-tip", id: "icp-tip", role: "status", text: "A double click on an icon adds it." });
      var styles = el("style", { id: "icp-css" });
      // a press outside it (observation 457, "Keep and close"): an icon that stood there and was changed is kept, as Save keeps it; one not added yet is not
      var win = P.win.open({ top: true, back: "icp", id: "icp", cls: "icp-card", x: "icp-x", title: o.title || (change ? "Change this icon" : "Choose an icon"), line: "Search it, choose it, then say how it is drawn.", body: [styles, el("div", { class: "icp-body" }, [left, side])], said: tipP, foot: [cancelB, okB],
        full: { key: "icons", id: "icp-full" }, esc: function () { if (!cwOpen()) finish(null); }, out: function () { if (change && sel && JSON.stringify(s) !== was0) add(); else finish(null); } }), dlg = win.back, card = win.el;
      // the window keeps what is done in it: a click closes no menu under it, a key typed acts on nothing under it (the editing screen's)
      ["pointerdown", "mousedown", "click", "input", "change", "focusin", "paste", "dblclick", "keydown"].forEach(function (k) { dlg.addEventListener(k, function (e) { e.stopPropagation(); }); });

      // the grid's own animations: an icon's rule added only once it is drawn (the tile plays it under the pointer when Animated is chosen)
      function ensure(names) {
        var add = names.filter(function (n) { return !styled[n] && BY[n]; }); if (!add.length) return;
        styles.appendChild(D.createTextNode(add.map(function (n) { styled[n] = 1; return css(n, ":is(.icp-g.anim .icp-t:hover,.icp-g.anim .icp-t:focus-visible,.icp-pv.loop,.icp-pv.hover:hover) .icp-a-" + n, "icp-"); }).join("\n")));
      }
      function draw(n) { return '<svg class="icp-ic icp-a-' + n + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + animEls(n) + "</svg>"; }
      function tile(n) { var on = sel === n; return '<button type="button" class="icp-t' + (YOURS.indexOf(n) >= 0 ? " icp-y" : "") + '" role="option" id="icp-t-' + n + '" data-n="' + n + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" title="' + esc(label(n)) + '">' + draw(n) + "<span>" + esc(YOURS.indexOf(n) >= 0 ? label(n) : n) + "</span></button>"; }
      var NY = 0;                                                   // how many of the list are one's own: they lead it under "Yours"
      function head(i) { return NY && i === 0 ? '<p class="icp-gh" id="icp-gh-yours">' + esc(t("Yours")) + "</p>" : NY && i === NY ? '<p class="icp-gh">' + esc(t("Every icon")) + "</p>" : ""; }
      function grow() { if (shown >= F.length) return; var at = shown, next = F.slice(shown, shown + BATCH); shown += next.length; ensure(next); g.insertAdjacentHTML("beforeend", next.map(function (n, j) { return head(at + j) + tile(n); }).join("")); }
      var io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) grow(); }, { root: gs, rootMargin: "600px 0px" }) : null;
      if (io) io.observe(more); else gs.addEventListener("scroll", function () { if (gs.scrollTop + gs.clientHeight > gs.scrollHeight - 600) grow(); });
      function rank(n, w0) { return n === w0 ? 0 : n.indexOf(w0) === 0 ? 1 : n.indexOf(w0) >= 0 ? 2 : 3; }
      function filter() {
        var w0 = q.value.trim().toLowerCase(), words = w0.split(/\s+/).filter(Boolean);
        var hit = function (i) { if (!words.length) return true; var hay = i[0] + " " + (i[4] || "") + " " + String(i[1] || "").toLowerCase(); return words.every(function (x) { return hay.indexOf(x) >= 0; }); };
        var mine = YOURS.map(function (n) { return BY[n]; }).filter(function (i) { return i && hit(i); }).map(function (i) { return i[0]; });
        F = DATA.icons.filter(function (i) { return YOURS.indexOf(i[0]) < 0 && hit(i); }).map(function (i) { return i[0]; });
        if (words.length) F.sort(function (a, b) { return rank(a, w0) - rank(b, w0) || (a < b ? -1 : a > b ? 1 : 0); });
        NY = mine.length; F = mine.concat(F);
        g.innerHTML = ""; shown = 0; grow(); gs.scrollTop = 0;
        msg.hidden = F.length > 0; if (!F.length) msg.textContent = t("No icon matches these words. Try a simpler one, such as arrow, star or sound.");
        ct.textContent = t(F.length === 1 ? "1 icon" : F.length.toLocaleString("en-GB") + " icons");
      }
      function tileOf(n) { return g.querySelector('.icp-t[data-n="' + n + '"]'); }
      function reveal(n) { var i = F.indexOf(n); if (i < 0) return null; while (shown <= i) grow(); return tileOf(n); }
      function choose(n, quiet) {
        if (!BY[n]) return;
        var old = sel && tileOf(sel); if (old) { old.setAttribute("aria-selected", "false"); old.tabIndex = -1; }
        sel = n; s.name = n;
        var tl = reveal(n); if (tl) { tl.setAttribute("aria-selected", "true"); tl.tabIndex = 0; if (!quiet) tl.scrollIntoView({ block: "nearest" }); }
        ensure([n]); pv.innerHTML = draw(n); nm.textContent = label(n); hw.textContent = how(n) || (YOURS.indexOf(n) >= 0 ? t(BY[n][7] ? "Your own icon" : "Built in for everyone") : "");
        oname.value = BY[n][7] ? label(n) : "";
        look();
      }
      // what is chosen shows on the controls, the grid and the large icon
      function colourName() { var th = s.color && (o.theme || []).filter(function (x) { return x && String(x[0]).toLowerCase() === s.color; })[0]; return th ? t(th[1]) : ""; }      // one of the place's colours says its name on hover
      function look() {
        card.style.setProperty("--icw", String(s.weight)); card.style.setProperty("--icc", s.color || "var(--tx)");
        g.classList.toggle("anim", s.motion === "animated");
        pv.className = "icp-pv" + (s.motion === "animated" ? " " + s.play : "") + (sel ? "" : " none");
        hint.textContent = sel && s.motion === "animated" && s.play === "hover" ? t("Point at it to play") : "";
        rows.paint();
        csw.style.setProperty("--c", s.color || "transparent"); csw.classList.toggle("icp-text", !s.color); cw.textContent = s.color ? s.color.toUpperCase() : t("A colour");
        cb.title = colourName() || (s.color ? s.color.toUpperCase() : t("A colour"));
        ctx.classList.toggle("on", !s.color); ctx.setAttribute("aria-pressed", String(!s.color)); cb.classList.toggle("on", !!s.color); cb.setAttribute("aria-pressed", String(!!s.color));
        okB.disabled = !sel;
        if (!sel) { nm.textContent = ""; hw.textContent = ""; nm.appendChild(el("span", { class: "icp-none", text: t("No icon chosen yet") })); }
      }
      function cwOpen() { return !!D.querySelector("dialog.cw[open]"); }
      function finish(r) {
        if (done) return; done = true; W = null;
        if (io) io.disconnect();
        win.close();
        if (o.from && o.from.isConnected) { try { o.from.focus({ preventScroll: true }); } catch (e) {} }
        resolve(r);
      }
      function add() {
        if (!sel) return;
        var r = norm(s); r.name = sel;
        try { localStorage.setItem(LAST, JSON.stringify({ motion: r.motion, play: r.play, weight: r.weight, color: r.color })); } catch (e) {}
        finish(r);
      }
      // the controls
      cancelB.addEventListener("click", function () { finish(null); }); okB.addEventListener("click", add);
      var qt = 0; q.addEventListener("input", function () { clearTimeout(qt); qt = setTimeout(function () { if (DATA) filter(); }, 90); });
      q.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") { e.preventDefault(); var n = sel && F.indexOf(sel) >= 0 ? sel : F[0]; if (n) { choose(n); var tl = tileOf(n); if (tl) tl.focus(); } }
        else if (e.key === "Enter") { e.preventDefault(); if (sel && F.indexOf(sel) >= 0) add(); else if (F[0]) choose(F[0]); }
      });
      g.addEventListener("click", function (e) { var tl = e.target.closest(".icp-t"); if (tl) choose(tl.getAttribute("data-n"), true); });
      g.addEventListener("dblclick", function (e) { var tl = e.target.closest(".icp-t"); if (tl) { choose(tl.getAttribute("data-n"), true); add(); } });
      g.addEventListener("keydown", function (e) {
        var keys = ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Home", "End", "Enter", " "]; if (keys.indexOf(e.key) < 0) return;
        e.preventDefault(); if (e.key === "Enter" || e.key === " ") { if (sel) add(); return; }
        var first = g.querySelector(".icp-t"), cols = first ? Math.max(1, Math.round(g.clientWidth / (first.offsetWidth + 4))) : 1, i = Math.max(0, F.indexOf(sel));
        var d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
        i = e.key === "Home" ? 0 : e.key === "End" ? F.length - 1 : Math.min(F.length - 1, Math.max(0, i + d));
        if (F[i]) { choose(F[i]); var tl = tileOf(F[i]); if (tl) tl.focus(); }
      });
      function tipSay(x, bad) { tipP.textContent = t(x); tipP.classList.toggle("bad", !!bad); clearTimeout(tipP._t); tipP._t = setTimeout(function () { tipP.textContent = t("A double click on an icon adds it."); tipP.classList.remove("bad"); }, 5200); }
      function fromFile(f) {
        P.icons.mine.add(f).then(function (n) { q.value = ""; filter(); choose(n); tipSay("Your icon is kept in this browser, under Yours."); },
          function (e) { tipSay(e && e.message ? e.message : "This file could not be read.", true); });
      }
      // the one engine (step OL-4): one click shows Upload, Folder and Drive right under Add icon, each at once (observation 393); a file dropped on the grid lands
      // through its one drop zone, asking Upload (observation 396)
      addB.addEventListener("click", function () { if (P.bringin) P.bringin.offer({ at: addB, from: "icons", where: o.where || "", makes: ["icon"], said: function (x) { tipSay(x, true); }, done: function (f) { fromFile(f); } }); });
      if (P.bringin) P.bringin.zone(gs, { where: o.where || "", said: function (x) { tipSay(x, true); }, take: function (f) { fromFile(f); } });
      P.inplace.field(oname, { max: 60, keep: function (v) { return !!(sel && P.icons.mine.name(sel, v)); }, empty: function (w) { tipSay(w, true); },
        done: function (kept) { if (kept) { var n = sel; filter(); choose(n, true); tipSay("Renamed."); } } });      // the one rule of naming (step EN4)
      odel.addEventListener("click", function () { var n = sel; if (!n || !P.icons.mine.drop(n)) return; sel = s.name = ""; filter(); look(); pv.innerHTML = ""; tipSay("Removed from your icons."); });
      ctx.addEventListener("click", function () { s.color = ""; look(); });
      cb.addEventListener("click", function () {
        if (!(P.colour && P.colour.open)) return;
        var was = s.color, now = s.color || ((P.company || {}).colours || {}).deep || "#1f2a33";
        P.colour.open({ value: now, label: t("Icon colour"), theme: o.theme || null, from: cb,
          oninput: function (hex) { s.color = String(hex).toLowerCase(); look(); },
          ondone: function (hex) { s.color = String(hex).toLowerCase(); look(); },
          oncancel: function () { s.color = was; look(); } });
      });
      W = { cancel: function () { finish(null); } };
      if (P.shell && P.shell.lang && P.shell.lang.root) { try { P.shell.lang.root(dlg); } catch (e) {} }
      look(); msg.hidden = false; msg.textContent = t("Reading the icons…");
      try { q.focus({ preventScroll: true }); } catch (e) {}
      ready().then(function (ok) {
        if (done) return;
        if (!ok || !DATA) { msg.hidden = false; msg.textContent = t("The icons could not be read in this copy."); return; }
        filter();
        if (s.name && BY[s.name]) choose(s.name); else { s.name = sel = ""; look(); }
      });
    });
  }
  P.icons.open = open;
  P.icons.shut = function () { if (W) W.cancel(); };
  /*>app*/
})();
