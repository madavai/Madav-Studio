// A page as a presentation program shapes: every tile, circle, line, text, picture and drawing of the page that is laid out as a slide
// becomes a shape of its own in the file, so that it can be changed in a presentation program (the owner: "I want to download it as
// editable information... I can change boxes, text, everything, and circles in a presentation program").
//
//   PORTAL.deckfile.draw(host, { x, y, k, id, ids }) -> a promise of { xml, media: [{ rid, name, bytes }], shapes }
//
// `host` is the view as it stands laid out for its slide; x and y are where its top left corner goes on the slide (inches),
// k is inches per CSS pixel, id the first shape id to use, or `ids` the slide's one counter of shape ids (`PORTAL.deckfile.ids`).
// With `self`, `host` is one thing of a slide drawn from its canvas (a live chart), written with its own box.
// Nothing here decides anything about content: it reads what the browser has drawn (boxes, computed styles, the lines a text
// was broken into) and writes the same thing as DrawingML.
// What cannot be a shape (an animated emblem, a drawing with filters) is put in as a picture of that part alone.
// present.js falls back to a picture of the whole page if this fails for a page.
//
// Also the portal's own presentation package (plan step S3, docs/plan-editor.md section 7: a deck needs no slide template) and a
// canvas's objects as the presentation format's own shapes (`pkg`, `objects`, `ids`: see their block at the end). Those run in the page and in
// Node (tools/check-deckfile.mjs builds a deck from them and checks it).
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  var PORTAL = G.PORTAL = G.PORTAL || {};
  var EMU = 914400, SVGNS = "http://www.w3.org/2000/svg";
  function esc(t) { return String(t).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function px(v) { var n = parseFloat(v); return isFinite(n) ? n : 0; }
  function hex2(n) { n = Math.max(0, Math.min(255, Math.round(n))).toString(16).toUpperCase(); return n.length < 2 ? "0" + n : n; }

  // ---- colours: whatever form the browser reports -> { hex, a }
  var probe = null;
  function color(s) {
    if (!s || s === "none" || s === "transparent") return null;
    var m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(s);
    if (m) return mk(+m[1], +m[2], +m[3], alpha(m[4]));
    m = /^color\(srgb\s+([\d.e-]+)\s+([\d.e-]+)\s+([\d.e-]+)(?:\s*\/\s*([\d.]+%?))?\)$/.exec(s);
    if (m) return mk(m[1] * 255, m[2] * 255, m[3] * 255, alpha(m[4]));
    m = /^#([0-9a-f]{3,8})$/i.exec(s);
    if (m) { var h = m[1]; if (h.length <= 4) h = h.replace(/./g, "$&$&"); return mk(parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1); }
    try {                                                            // any other form (a name, oklch, color-mix): the browser paints one pixel of it
      if (!probe) { var c = document.createElement("canvas"); c.width = c.height = 1; probe = c.getContext("2d", { willReadFrequently: true }); }
      probe.clearRect(0, 0, 1, 1); probe.fillStyle = "#010203"; probe.fillStyle = s; if (probe.fillStyle === "#010203" && s !== "#010203") return null; probe.fillRect(0, 0, 1, 1);
      var d = probe.getImageData(0, 0, 1, 1).data; return d[3] ? mk(d[0] * 255 / d[3], d[1] * 255 / d[3], d[2] * 255 / d[3], d[3] / 255) : null;
    } catch (e) { return null; }
    function alpha(a) { return a === undefined ? 1 : /%$/.test(a) ? parseFloat(a) / 100 : parseFloat(a); }
    function mk(r, g, b, a) { return a > 0.004 ? { hex: hex2(r) + hex2(g) + hex2(b), a: Math.min(1, a) } : null; }
  }
  function clr(c, op) { var a = Math.round(c.a * (op == null ? 1 : op) * 100000); return '<a:srgbClr val="' + c.hex + '">' + (a < 99500 ? '<a:alpha val="' + Math.max(0, a) + '"/>' : "") + "</a:srgbClr>"; }
  function solid(c, op) { return "<a:solidFill>" + clr(c, op) + "</a:solidFill>"; }

  // "linear-gradient(...)" as the browser reports it -> a gradient fill; anything it cannot read -> null. `under`: the box's own colour
  // under it (a chart's column: its colour with a sheen of see-through whites and blacks over it), which each stop is laid over, as the
  // browser paints it (a gradient alone would leave the column white)
  function over(c, b) {
    var a = c.a + b.a * (1 - c.a); if (!(a > 0)) return { hex: c.hex, a: 0 };
    var ch = function (k) { return hex2((parseInt(c.hex.substr(k, 2), 16) * c.a + parseInt(b.hex.substr(k, 2), 16) * b.a * (1 - c.a)) / a); };
    return { hex: ch(0) + ch(2) + ch(4), a: a };
  }
  function split(s) { var out = [], depth = 0, cur = "", i, ch; for (i = 0; i < s.length; i++) { ch = s[i]; if (ch === "(") depth++; if (ch === ")") depth--; if (ch === "," && !depth) { out.push(cur.trim()); cur = ""; } else cur += ch; } if (cur.trim()) out.push(cur.trim()); return out; }
  function gradient(s, op, under) {
    var m = /^(linear|radial)-gradient\((.*)\)$/.exec(s); if (!m) return null;
    var parts = split(m[2]), angle = 180, stops = [], i;
    if (m[1] === "linear" && /^(-?[\d.]+)deg$/.test(parts[0])) angle = parseFloat(parts.shift());
    else if (m[1] === "linear" && /^to /.test(parts[0])) { var to = parts.shift(); angle = /right/.test(to) ? (/top/.test(to) ? 45 : /bottom/.test(to) ? 135 : 90) : /left/.test(to) ? (/top/.test(to) ? 315 : /bottom/.test(to) ? 225 : 270) : /top/.test(to) ? 0 : 180; }
    else if (m[1] === "radial" && !/^(rgb|#|color\()/.test(parts[0])) parts.shift();
    for (i = 0; i < parts.length; i++) {                              // a stop is a colour and, at most, a place in per cent; anything else (calc(), pixels, two places) is not read
      var q = /^(rgba?\([^)]*\)|color\([^)]*\)|#[0-9a-fA-F]+|[a-z]+)(?:\s+(-?[\d.]+)%)?$/.exec(parts[i]); if (!q) return null;
      var c = color(q[1]);
      if (!c) { var z = /^rgba?\(([^)]*)\)$/.exec(q[1]); if (!z) return null; var n = z[1].split(/[\s,/]+/); c = { hex: hex2(+n[0]) + hex2(+n[1]) + hex2(+n[2]), a: 0 }; }
      stops.push([under ? over(c, under) : c, q[2] === undefined ? null : parseFloat(q[2])]);
    }
    if (stops.length < 2) return null;
    stops.forEach(function (st, j) { if (st[1] === null) st[1] = j === 0 ? 0 : j === stops.length - 1 ? 100 : null; });
    for (i = 1; i < stops.length - 1; i++) if (stops[i][1] === null) { var a0 = i - 1, b0 = i + 1; while (stops[b0][1] === null) b0++; stops[i][1] = stops[a0][1] + (stops[b0][1] - stops[a0][1]) / (b0 - a0); }
    var gs = stops.map(function (st) { return '<a:gs pos="' + Math.round(Math.max(0, Math.min(100, st[1])) * 1000) + '">' + clr(st[0], op) + "</a:gs>"; }).join("");
    if (m[1] === "radial") return '<a:gradFill rotWithShape="1"><a:gsLst>' + gs + '</a:gsLst><a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path></a:gradFill>';
    return '<a:gradFill rotWithShape="1"><a:gsLst>' + gs + '</a:gsLst><a:lin ang="' + Math.round((((angle - 90) % 360) + 360) % 360 * 60000) + '" scaled="0"/></a:gradFill>';
  }

  // ---- SVG paths: any path data -> absolute moves, lines and cubic curves
  function arc(x1, y1, rx, ry, phi, fa, fs, x2, y2) {               // an elliptical arc as cubic curves (the SVG implementation notes)
    var sin = Math.sin(phi * Math.PI / 180), cos = Math.cos(phi * Math.PI / 180), out = [];
    var x1p = cos * (x1 - x2) / 2 + sin * (y1 - y2) / 2, y1p = -sin * (x1 - x2) / 2 + cos * (y1 - y2) / 2;
    if (!x1p && !y1p) return out;
    rx = Math.abs(rx); ry = Math.abs(ry); if (!rx || !ry) return [["L", x2, y2]];
    var lam = x1p * x1p / (rx * rx) + y1p * y1p / (ry * ry); if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
    var num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p, den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
    var co = (fa === fs ? -1 : 1) * Math.sqrt(Math.max(0, num / den)), cxp = co * rx * y1p / ry, cyp = -co * ry * x1p / rx;
    var cx = cos * cxp - sin * cyp + (x1 + x2) / 2, cy = sin * cxp + cos * cyp + (y1 + y2) / 2;
    function ang(ux, uy, vx, vy) { var d = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy); return d; }
    var t1 = ang(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry), dt = ang((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
    if (!fs && dt > 0) dt -= 2 * Math.PI; else if (fs && dt < 0) dt += 2 * Math.PI;
    var n = Math.max(1, Math.ceil(Math.abs(dt) / (Math.PI / 2) - 1e-9)), d = dt / n, t = 4 / 3 * Math.tan(d / 4), i;
    function pt(a) { var ca = Math.cos(a), sa = Math.sin(a); return [cx + rx * ca * cos - ry * sa * sin, cy + rx * ca * sin + ry * sa * cos, -rx * sa * cos - ry * ca * sin, -rx * sa * sin + ry * ca * cos]; }
    for (i = 0; i < n; i++) { var p = pt(t1 + i * d), q = pt(t1 + (i + 1) * d); out.push(["C", p[0] + t * p[2], p[1] + t * p[3], q[0] - t * q[2], q[1] - t * q[3], q[0], q[1]]); }
    return out;
  }
  function parsePath(d) {
    var tok = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) || [], i = 0, cmd = "", out = [], x = 0, y = 0, sx = 0, sy = 0, lx = null, ly = null, lq = null;
    function num() { return parseFloat(tok[i++]); }
    function flagNum() {                                             // arc flags may be written without a separator: "a1 1 0 01.5 2"
      var t = tok[i];
      if (t.length > 1 && /^[01]/.test(t) && !/^[01]?\./.test(t)) { tok[i] = t.slice(1); return +t[0]; }
      i++; return parseFloat(t);
    }
    while (i < tok.length) {
      if (/^[a-zA-Z]$/.test(tok[i])) cmd = tok[i++]; else if (!cmd) { i++; continue; } else if (cmd === "M") cmd = "L"; else if (cmd === "m") cmd = "l";
      var rel = cmd === cmd.toLowerCase(), c = cmd.toUpperCase(), ox = rel ? x : 0, oy = rel ? y : 0, a, b, e, f, g, h2;
      if (c === "Z") { out.push(["Z"]); x = sx; y = sy; lx = lq = null; continue; }
      if (i >= tok.length) break;
      if (c === "M") { x = ox + num(); y = oy + num(); sx = x; sy = y; out.push(["M", x, y]); lx = lq = null; }
      else if (c === "L") { x = ox + num(); y = oy + num(); out.push(["L", x, y]); lx = lq = null; }
      else if (c === "H") { x = ox + num(); out.push(["L", x, y]); lx = lq = null; }
      else if (c === "V") { y = oy + num(); out.push(["L", x, y]); lx = lq = null; }
      else if (c === "C") { a = ox + num(); b = oy + num(); e = ox + num(); f = oy + num(); g = ox + num(); h2 = oy + num(); out.push(["C", a, b, e, f, g, h2]); lx = e; ly = f; x = g; y = h2; lq = null; }
      else if (c === "S") { a = lx === null ? x : 2 * x - lx; b = lx === null ? y : 2 * y - ly; e = ox + num(); f = oy + num(); g = ox + num(); h2 = oy + num(); out.push(["C", a, b, e, f, g, h2]); lx = e; ly = f; x = g; y = h2; lq = null; }
      else if (c === "Q" || c === "T") {
        if (c === "Q") { a = ox + num(); b = oy + num(); } else { a = lq === null ? x : 2 * x - lq[0]; b = lq === null ? y : 2 * y - lq[1]; }
        g = ox + num(); h2 = oy + num();
        out.push(["C", x + 2 / 3 * (a - x), y + 2 / 3 * (b - y), g + 2 / 3 * (a - g), h2 + 2 / 3 * (b - h2), g, h2]); lq = [a, b]; x = g; y = h2; lx = null;
      }
      else if (c === "A") { a = num(); b = num(); e = num(); f = flagNum(); g = flagNum(); var ex = ox + num(), ey = oy + num(); arc(x, y, a, b, e, f, g, ex, ey).forEach(function (s) { out.push(s); }); x = ex; y = ey; lx = lq = null; }
      else { i++; }
      if (isNaN(x) || isNaN(y)) return out.slice(0, -1);
    }
    return out;
  }
  function ellipsePath(cx, cy, rx, ry) { var k = 0.5522847498; return [["M", cx + rx, cy], ["C", cx + rx, cy + k * ry, cx + k * rx, cy + ry, cx, cy + ry], ["C", cx - k * rx, cy + ry, cx - rx, cy + k * ry, cx - rx, cy], ["C", cx - rx, cy - k * ry, cx - k * rx, cy - ry, cx, cy - ry], ["C", cx + k * rx, cy - ry, cx + rx, cy - k * ry, cx + rx, cy], ["Z"]]; }
  function rectPath(x, y, w, h, rx, ry) {
    if (!rx && !ry) return [["M", x, y], ["L", x + w, y], ["L", x + w, y + h], ["L", x, y + h], ["Z"]];
    rx = Math.min(rx || ry, w / 2); ry = Math.min(ry || rx, h / 2);
    return parsePath("M" + (x + rx) + " " + y + "H" + (x + w - rx) + "A" + rx + " " + ry + " 0 0 1 " + (x + w) + " " + (y + ry) + "V" + (y + h - ry) + "A" + rx + " " + ry + " 0 0 1 " + (x + w - rx) + " " + (y + h) + "H" + (x + rx) + "A" + rx + " " + ry + " 0 0 1 " + x + " " + (y + h - ry) + "V" + (y + ry) + "A" + rx + " " + ry + " 0 0 1 " + (x + rx) + " " + y + "Z");
  }

  // ================================================================ one page
  function draw(host, o) {
    var out = [], media = [], waits = [], id = o.id || 100, root = host.shadowRoot || host, pics = {}, count = 0;
    var keepVis = host.style.visibility; host.style.visibility = "visible";      // the page is laid out off screen and hidden: what is "hidden" below must be the page's own doing
    var H = host.getBoundingClientRect(), K = o.k * EMU;
    function X(v) { return Math.round(o.x * EMU + (v - H.left) * K); }
    function Y(v) { return Math.round(o.y * EMU + (v - H.top) * K); }
    function L(v) { return Math.max(0, Math.round(v * K)); }
    function nid() { return o.ids ? o.ids.next() : id++; }        // the slide's one counter, where the slide gives one
    var lifted = host.hasAttribute("data-pz-lift");                  // tiles of the page stand in the slide's boxes, beside the page (present.js, liftTiles)
    function inside(r) { return r.width > 0.05 && r.height > 0.05 && (lifted || (r.right > H.left - 2 && r.left < H.right + 2 && r.bottom > H.top - 2 && r.top < H.top + Math.max(H.height, host.scrollHeight) + 2)); }
    function xfrm(r, rot, flipH, flipV) {
      return "<a:xfrm" + (rot ? ' rot="' + Math.round(rot * 60000) + '"' : "") + (flipH ? ' flipH="1"' : "") + (flipV ? ' flipV="1"' : "") + '><a:off x="' + X(r.left) + '" y="' + Y(r.top) + '"/><a:ext cx="' + L(r.width) + '" cy="' + L(r.height) + '"/></a:xfrm>';
    }
    function sp(name, r, geom, fill, ln, extra, body, rot, fh, fv) {
      count++;
      return '<p:sp><p:nvSpPr><p:cNvPr id="' + nid() + '" name="' + esc(name) + '"/><p:cNvSpPr' + (body && !fill && !ln ? ' txBox="1"' : "") + "/><p:nvPr/></p:nvSpPr><p:spPr>" + xfrm(r, rot, fh, fv) + geom + (fill || "<a:noFill/>") + (ln || "<a:ln><a:noFill/></a:ln>") + (extra || "") +
        "</p:spPr>" + (body || '<p:txBody><a:bodyPr rtlCol="0" anchor="ctr"/><a:lstStyle/><a:p><a:endParaRPr lang="en-US"/></a:p></p:txBody>') + "</p:sp>";
    }
    function prst(name, adj) { return '<a:prstGeom prst="' + name + '"><a:avLst>' + (adj || "") + "</a:avLst></a:prstGeom>"; }
    function line(w, c, op, dash, cap, tail) {
      return '<a:ln w="' + Math.max(1, L(w)) + '"' + (cap ? ' cap="' + cap + '"' : "") + ">" + solid(c, op) + (dash ? '<a:prstDash val="' + dash + '"/>' : "") + (cap === "rnd" ? "<a:round/>" : "") + (tail ? '<a:tailEnd type="triangle"/>' : "") + "</a:ln>";
    }
    function rule(name, x1, y1, x2, y2, w, c, op, dash) {             // a straight line as a shape of its own
      var r = { left: Math.min(x1, x2), top: Math.min(y1, y2), width: Math.abs(x2 - x1), height: Math.abs(y2 - y1) };
      out.push(sp(name, r, prst("line"), null, line(w, c, op, dash), null, null, 0, false, (x2 < x1) !== (y2 < y1) && x1 !== x2 && y1 !== y2));
    }

    // ---- a picture: an <img>, or a part of the page that cannot be shapes, drawn on a canvas and stored once
    function store(canvas) {
      var b64 = canvas.toDataURL("image/png").split(",")[1], bin = atob(b64), u = new Uint8Array(bin.length), i;
      for (i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      var rid = "rIdShape" + (media.length + 1); media.push({ rid: rid, bytes: u }); return rid;
    }
    function pic(name, r, rid, geom, crop, ln, op) {
      count++;
      return '<p:pic><p:nvPicPr><p:cNvPr id="' + nid() + '" name="' + esc(name) + '"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="' + rid + '">' +
        (op < 0.995 ? '<a:alphaModFix amt="' + Math.round(op * 100000) + '"/>' : "") + "</a:blip>" + (crop || "") + "<a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>" + xfrm(r) + (geom || prst("rect")) + (ln || "") + "</p:spPr></p:pic>";
    }
    function later(index, promise) { out[index] = ""; waits.push(promise.then(function (s) { out[index] = s || ""; }, function () { out[index] = ""; })); }
    function load(src) { return new Promise(function (ok, no) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { no(new Error("picture")); }; im.src = src; }); }
    function raster(im, w, h, sx, sy, sw, sh) {
      var c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
      var g = c.getContext("2d"); if (sw) g.drawImage(im, sx, sy, sw, sh, 0, 0, c.width, c.height); else g.drawImage(im, 0, 0, c.width, c.height);
      return c;
    }
    function res(r) { return Math.min(4, Math.max(2, 220 * o.k)) * Math.min(1, 2400 / Math.max(r.width, r.height, 1)); }      // about 220 dots to the inch on the slide

    // ---- boxes
    function radii(cs, r, s) {
      var m = Math.min(r.width, r.height) / 2;
      return ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"].map(function (k) {
        var v = cs[k].split(" ")[0]; return Math.min(m, /%$/.test(v) ? parseFloat(v) / 100 * Math.min(r.width, r.height) : px(v) * s);
      });
    }
    function geomOf(r, rad) {
      var m = Math.min(r.width, r.height), big = Math.max.apply(null, rad), small = Math.min.apply(null, rad);
      if (big < 0.6) return [prst("rect"), 0];
      var adj = Math.min(50000, Math.round(big / m * 100000));
      if (small > big * 0.6) return big >= m / 2 - 0.6 && Math.abs(r.width - r.height) < 1.2 ? [prst("ellipse"), 0] : [prst("roundRect", '<a:gd name="adj" fmla="val ' + adj + '"/>'), 0];
      var tl = rad[0] > 0.6, tr = rad[1] > 0.6, br = rad[2] > 0.6, bl = rad[3] > 0.6, two = '<a:gd name="adj1" fmla="val ' + adj + '"/><a:gd name="adj2" fmla="val 0"/>';
      if (tl && tr && !br && !bl) return [prst("round2SameRect", two), 0];
      if (!tl && !tr && br && bl) return [prst("round2SameRect", two), 2];      // flipped top to bottom
      if (tl && bl && !tr && !br) return [prst("round2SameRect", two), 3];      // turned: handled by the caller as a quarter turn
      if (tr && br && !tl && !bl) return [prst("round2SameRect", two), 1];
      return [prst("roundRect", '<a:gd name="adj" fmla="val ' + adj + '"/>'), 0];
    }
    function shadow(cs, op) {
      var s = cs.boxShadow; if (!s || s === "none") return "";
      var first = split(s).filter(function (p) { return p.indexOf("inset") < 0; })[0]; if (!first) return "";
      var cm = /(rgba?\([^)]*\)|color\([^)]*\)|#[0-9a-f]+)/i.exec(first), c = cm ? color(cm[1]) : null; if (!c) return "";
      var n = first.replace(cm[1], "").trim().split(/\s+/).map(px), dx = n[0] || 0, dy = n[1] || 0, blur = n[2] || 0;
      if (!dx && !dy && !blur) return "";
      return '<a:effectLst><a:outerShdw blurRad="' + L(blur) + '" dist="' + L(Math.sqrt(dx * dx + dy * dy)) + '" dir="' + Math.round(((Math.atan2(dy, dx) * 180 / Math.PI) + 360) % 360 * 60000) + '" algn="ctr" rotWithShape="0">' + clr(c, op) + "</a:outerShdw></a:effectLst>";
    }
    var SIDES = [["Top", 0], ["Right", 1], ["Bottom", 2], ["Left", 3]];
    function borders(cs, s) {
      return SIDES.map(function (d) {
        var st = cs["border" + d[0] + "Style"], w = st === "none" || st === "hidden" ? 0 : px(cs["border" + d[0] + "Width"]) * s, c = w ? color(cs["border" + d[0] + "Color"]) : null;
        return { w: c ? w : 0, c: c, dash: st === "dashed" ? "dash" : st === "dotted" ? "sysDot" : "" };
      });
    }
    // The box of an element (or of a ::before / ::after): fill, outline, corners, shadow. -> true when it drew something
    function box(name, cs, r, op, s, rot, body) {
      if (!inside(r)) return false;
      var bg = color(cs.backgroundColor), img = cs.backgroundImage, grad = img && img !== "none" && /gradient\(/.test(img) ? gradient(split(img)[0], op, bg) : null;
      var b = borders(cs, s), any = b.some(function (x) { return x.w > 0; }), same = any && b.every(function (x) { return x.c && Math.abs(x.w - b[0].w) < 0.05 && x.c.hex === b[0].c.hex && x.c.a === b[0].c.a && x.dash === b[0].dash; });
      // a ring drawn as an inner shadow without blur ("inset 0 0 0 1.5px") is an outline
      if (!any && cs.boxShadow && cs.boxShadow !== "none") split(cs.boxShadow).some(function (p0) {
        if (p0.indexOf("inset") < 0) return false;
        var cm = /(rgba?\([^)]*\)|color\([^)]*\)|#[0-9a-f]+)/i.exec(p0), c0 = cm ? color(cm[1]) : null, n0 = cm ? p0.replace(cm[1], "").replace("inset", "").trim().split(/\s+/).map(px) : [];
        if (!c0 || n0[0] || n0[1] || n0[2] || !(n0[3] > 0)) return false;
        b = b.map(function () { return { w: n0[3] * s, c: c0, dash: "" }; }); any = same = true; return true;
      });
      var sh = shadow(cs, op), mask = cs.maskImage && cs.maskImage !== "none" || cs.webkitMaskImage && cs.webkitMaskImage !== "none";
      var ring = cs.boxShadow && /(^|,)\s*(?:[^,]*?\s)?0px 0px 0px [\d.]+px/.test(cs.boxShadow.replace(/\([^)]*\)/g, "c"));
      if (!bg && !grad && !any && !sh && !body && !ring) return false;
      var rad = radii(cs, r, s), g = geomOf(r, rad), fill = grad || (bg ? solid(bg, op) : null);
      if (mask && bg) { out.push(sp(name, r, prst("chevron", '<a:gd name="adj" fmla="val 70000"/>'), solid(bg, op), null, null, null, rot)); return true; }      // the timeline's open arrowhead
      if (cs.boxShadow && cs.boxShadow !== "none") split(cs.boxShadow).forEach(function (p1) {      // a ring round the box ("0 0 0 2px"): a shape of its own behind it
        if (p1.indexOf("inset") >= 0) return;
        var cm1 = /(rgba?\([^)]*\)|color\([^)]*\)|#[0-9a-f]+)/i.exec(p1), c1 = cm1 ? color(cm1[1]) : null, n1 = cm1 ? p1.replace(cm1[1], "").trim().split(/\s+/).map(px) : [];
        if (!c1 || n1[0] || n1[1] || n1[2] || !(n1[3] > 0)) return;
        var e1 = n1[3] * s, r1 = rect(r.left - e1, r.top - e1, r.width + 2 * e1, r.height + 2 * e1);
        out.push(sp(name + " ring", r1, geomOf(r1, rad.map(function (v) { return v > 0.6 ? v + e1 : 0; }))[0], bg || grad ? solid(c1, op) : null, bg || grad ? null : line(e1, c1, op), null, null, rot));
      });
      if (bg || grad || same || sh || body) {
        var ln = same ? line(b[0].w, b[0].c, op, b[0].dash) : null, rr = r, turn = rot || 0, fv = false;
        if (same) { var half = b[0].w / 2; rr = { left: r.left + half, top: r.top + half, width: Math.max(0.1, r.width - b[0].w), height: Math.max(0.1, r.height - b[0].w) }; }      // a presentation program draws an outline on the edge, the browser inside it
        if (g[1] === 2) fv = true;
        if (g[1] === 1 || g[1] === 3) {                               // corners on one side only: the shape with two round corners, turned a quarter
          var cx = rr.left + rr.width / 2, cy = rr.top + rr.height / 2; rr = { left: cx - rr.height / 2, top: cy - rr.width / 2, width: rr.height, height: rr.width }; turn += g[1] === 1 ? 90 : 270;
        }
        out.push(sp(name, rr, g[0], fill, ln, sh, body, turn, false, fv));
      }
      if (any && !same) {                                             // sides that differ: each one a line of its own
        if (b[0].w) rule(name + " line", r.left, r.top + b[0].w / 2, r.right, r.top + b[0].w / 2, b[0].w, b[0].c, op, b[0].dash);
        if (b[2].w) rule(name + " line", r.left, r.bottom - b[2].w / 2, r.right, r.bottom - b[2].w / 2, b[2].w, b[2].c, op, b[2].dash);
        if (b[3].w) rule(name + " line", r.left + b[3].w / 2, r.top, r.left + b[3].w / 2, r.bottom, b[3].w, b[3].c, op, b[3].dash);
        if (b[1].w) rule(name + " line", r.right - b[1].w / 2, r.top, r.right - b[1].w / 2, r.bottom, b[1].w, b[1].c, op, b[1].dash);
      }
      return true;
    }
    function rect(l, t, w, h) { return { left: l, top: t, width: w, height: h, right: l + w, bottom: t + h }; }
    // ::before and ::after: the drawn ones (a dot before a line of a list, a rule, the axis of a chart)
    function pseudo(el, which, r, op, s) {
      var cs = getComputedStyle(el, which); if (!cs || cs.content === "none" || cs.content === "normal" || cs.display === "none" || cs.visibility === "hidden") return;
      if (cs.content !== '""' && cs.content !== "''") return;         // a text put there by the stylesheet is a hint for the screen ("Swipe sideways"), not content
      var w = px(cs.width), h = px(cs.height), ecs = getComputedStyle(el), pr;
      if (cs.position === "absolute" || cs.position === "fixed") {
        var bl = px(ecs.borderLeftWidth), bt = px(ecs.borderTopWidth), pw = r.width / s - bl - px(ecs.borderRightWidth), ph = r.height / s - bt - px(ecs.borderBottomWidth);
        var left = cs.left !== "auto" ? px(cs.left) : cs.right !== "auto" ? pw - px(cs.right) - w : 0, top = cs.top !== "auto" ? px(cs.top) : cs.bottom !== "auto" ? ph - px(cs.bottom) - h : 0;
        left += px(cs.marginLeft); top += px(cs.marginTop);
        pr = rect(r.left + (bl + left) * s, r.top + (bt + top) * s, w * s, h * s);
      } else {                                                         // in the flow (the dot of a pill): at the start or the end of the element's content, on its middle line
        if (!w || !h) return;
        var cl = r.left + (px(ecs.borderLeftWidth) + px(ecs.paddingLeft)) * s, cr = r.right - (px(ecs.borderRightWidth) + px(ecs.paddingRight)) * s;
        pr = rect(which === "::before" ? cl : cr - w * s, r.top + (r.height - h * s) / 2, w * s, h * s);
      }
      var m = /matrix\(([^)]+)\)/.exec(cs.transform || ""), rot = 0;
      if (m) { var q = m[1].split(",").map(parseFloat); rot = Math.atan2(q[1], q[0]) * 180 / Math.PI; pr = rect(pr.left + q[4] * s, pr.top + q[5] * s, pr.width, pr.height); }
      box("Mark", cs, pr, op * (parseFloat(cs.opacity) || (cs.opacity === "0" ? 0 : 1)), s, rot);
    }

    // ---- text
    function fontOf(cs) { var f = (cs.fontFamily || "").split(",")[0].replace(/["']/g, "").trim(); return !f || /^(system-ui|sans-serif|serif|monospace|-apple-system|inherit)$/i.test(f) ? "Segoe UI" : f; }
    function rpr(cs, s, op, tag) {
      var c = color(cs.color) || { hex: "000000", a: 1 }, w = parseInt(cs.fontWeight, 10) || 400, f = fontOf(cs), sz = Math.max(100, Math.round(px(cs.fontSize) * s * o.k * 72 * 100));
      var sp0 = cs.letterSpacing && cs.letterSpacing !== "normal" ? Math.round(px(cs.letterSpacing) * s * o.k * 72 * 100) : 0;
      // words formatted with the format ribbon (lib/widgets.js: a run's span says so with --wr): a highlight, raised or lowered
      var hl = /\S/.test(cs.getPropertyValue("--wr")) ? color(cs.backgroundColor) : null, bl = cs.verticalAlign === "super" ? ' baseline="30000"' : cs.verticalAlign === "sub" ? ' baseline="-25000"' : "";
      return "<a:" + tag + ' lang="en-US" sz="' + sz + '" b="' + (w >= 600 ? 1 : 0) + '" i="' + (cs.fontStyle === "italic" ? 1 : 0) + '"' + (/underline/.test(cs.textDecorationLine || "") ? ' u="sng"' : "") + (/line-through/.test(cs.textDecorationLine || "") ? ' strike="sngStrike"' : "") +
        (sp0 ? ' spc="' + sp0 + '"' : "") + bl + ' dirty="0">' + solid(c, op) + (hl ? '<a:highlight><a:srgbClr val="' + hl.hex + '"/></a:highlight>' : "") + '<a:latin typeface="' + esc(f) + '"/><a:ea typeface="' + esc(f) + '"/><a:cs typeface="' + esc(f) + '"/></a:' + tag + ">";
    }
    function shown(cs) { return cs.display !== "none" && cs.visibility !== "hidden" && cs.visibility !== "collapse"; }
    // The pieces of text under `node` in reading order, each with the style of the element it stands in: [text, style] or "br"
    function pieces(node, list) {
      Array.prototype.forEach.call(node.childNodes, function (n) {
        if (n.nodeType === 3) { if (n.nodeValue) list.push([n.nodeValue, getComputedStyle(n.parentNode), n]); }
        else if (n.nodeType === 1) { if (n.tagName === "BR") list.push("br"); else if (n.namespaceURI !== SVGNS && shown(getComputedStyle(n))) {
          var ics = getComputedStyle(n), gapA = px(ics.marginLeft) + px(ics.paddingLeft), gapB = px(ics.marginRight) + px(ics.paddingRight);      // room beside a word, kept as a space
          if (gapA > 1.5) list.push([" ", ics]); pieces(n, list); if (gapB > 1.5) list.push([" ", ics]);
        } }
      });
      return list;
    }
    function tidy(list) {                                             // white space as the browser collapses it
      var res0 = [], start = true, space = false;
      list.forEach(function (p) {
        if (p === "br") { res0.push("br"); start = true; space = false; return; }
        var pre = /^pre/.test(p[1].whiteSpace), t = pre ? p[0] : p[0].replace(/[ \t\r\n\f]+/g, " ");
        if (!pre) { if ((start || space) && t.charAt(0) === " ") t = t.slice(1); }
        if (!t) return;
        var tt = p[1].textTransform; if (tt === "uppercase") t = t.toUpperCase(); else if (tt === "lowercase") t = t.toLowerCase(); else if (tt === "capitalize") t = t.replace(/(^|\s)(\S)/g, function (a, b, c) { return b + c.toUpperCase(); });
        res0.push([t, p[1]]); start = false; space = / $/.test(t);
      });
      while (res0.length && res0[res0.length - 1] !== "br" && /^ *$/.test(res0[res0.length - 1][0])) res0.pop();
      if (res0.length && res0[res0.length - 1] !== "br") res0[res0.length - 1] = [res0[res0.length - 1][0].replace(/ +$/, ""), res0[res0.length - 1][1]];
      return res0;
    }
    function linesOf(range) {                                         // the lines a text was broken into: [{top, bottom, left, right}]
      var rs = Array.prototype.filter.call(range.getClientRects(), function (q) { return q.width > 0.01 && q.height > 0.01; }), lines = [];
      rs.forEach(function (q) {
        var mid = (q.top + q.bottom) / 2, l = null, i;
        for (i = 0; i < lines.length; i++) if (mid > lines[i].top && mid < lines[i].bottom) { l = lines[i]; break; }
        if (!l) lines.push({ top: q.top, bottom: q.bottom, left: q.left, right: q.right });
        else { l.left = Math.min(l.left, q.left); l.right = Math.max(l.right, q.right); l.top = Math.min(l.top, q.top); l.bottom = Math.max(l.bottom, q.bottom); }
      });
      return lines.sort(function (a, b) { return a.top - b.top; });
    }
    // One text, as the element shows it. `el` gives the style of the paragraph; `range` what is measured; `list` the pieces.
    // `within`, when given, is the box shape the text is written into (a pill, a numbered circle, a button).
    // A line that is cut off on the page (a long name in a list, with or without its three dots) is cut at the same place here:
    // a presentation program has no "cut what does not fit", and the whole name would run over what stands beside it.
    function cut(el, list) {
      var limit = Infinity, dots = false, a, n = 0;
      for (a = el; a && a.nodeType === 1 && n < 12; a = a.parentElement, n++) {
        var c = getComputedStyle(a); if (c.overflowX === "visible") continue;
        var q = a.getBoundingClientRect(), right = q.right - px(c.borderRightWidth) - (a === el ? px(c.paddingRight) : 0);
        if (right < limit) limit = right; if (c.textOverflow === "ellipsis") dots = true;
      }
      if (limit === Infinity) return list;
      var res0 = [], done = false, rg = document.createRange();
      list.forEach(function (p) {
        if (done) return; if (p === "br" || !p[2]) { res0.push(p); return; }
        rg.selectNode(p[2]); var all = rg.getBoundingClientRect(); if (!all.width || all.right <= limit + 2.5) { res0.push(p); return; }
        var room = limit - (dots ? px(p[1].fontSize) * 0.9 : 0), lo = 0, hi = p[2].nodeValue.length;
        while (lo < hi) { var mid = (lo + hi + 1) >> 1; rg.setStart(p[2], 0); rg.setEnd(p[2], mid); if (rg.getBoundingClientRect().right <= room) lo = mid; else hi = mid - 1; }
        var kept = p[2].nodeValue.slice(0, lo).replace(/\s+$/, "");
        if (kept || dots) res0.push([kept + (dots ? "\u2026" : ""), p[1]]);
        done = true;
      });
      res0.limit = limit; return res0;
    }
    function text(el, cs, range, list, op, s, within) {
      var limit = null;
      if (!/^vertical/.test(cs.writingMode)) { var lines0 = linesOf(range); if (lines0.length === 1) { list = cut(el, list); if (list.limit !== undefined) limit = list.limit; } }
      list = tidy(list); if (!list.some(function (p) { return p !== "br" && /\S/.test(p[0]); })) return null;
      var lines = linesOf(range); if (!lines.length) return null;
      var tr = rect(Math.min.apply(null, lines.map(function (l) { return l.left; })), lines[0].top, 0, 0); tr.right = Math.max.apply(null, lines.map(function (l) { return l.right; })); tr.bottom = lines[lines.length - 1].bottom;
      if (limit !== null && tr.right > limit) tr.right = Math.max(tr.left + 1, limit);
      tr.width = tr.right - tr.left; tr.height = tr.bottom - tr.top;
      if (!inside(tr)) return null;
      var er = el.getBoundingClientRect(), cl = er.left + (px(cs.borderLeftWidth) + px(cs.paddingLeft)) * s, cr = er.right - (px(cs.borderRightWidth) + px(cs.paddingRight)) * s;
      var vertical = /^vertical/.test(cs.writingMode), one = lines.length === 1 || vertical;
      // where the text stands in its line, read from the page itself: flex and grid centre things that text-align never hears of
      var gapL = tr.left - cl, gapR = cr - tr.right, algn = "l";
      if (vertical) algn = "ctr";
      else if (Math.abs(gapL - gapR) < 1.5 && gapL > 1.5) algn = "ctr";
      else if (gapR < gapL - 1.5 && (gapR < 1.5 || /right|end/.test(cs.textAlign))) algn = "r";
      else if (/center/.test(cs.textAlign) && !one) algn = "ctr";
      else if (/right|end/.test(cs.textAlign) && !one) algn = "r";
      if (cs.textAlign === "justify" && !one) algn = "just";
      var pitch = lines.length > 1 ? (lines[lines.length - 1].top - lines[0].top) / (lines.length - 1) : 0;
      // a text that begins beside something in its first line and goes on below it from the left (a name after its number)
      var rest = lines.length > 1 ? Math.min.apply(null, lines.slice(1).map(function (l) { return l.left; })) : 0, hang = lines.length > 1 && algn === "l" && !within && lines[0].left - rest > 1.5 ? lines[0].left - rest : 0;
      var ppr = '<a:pPr algn="' + algn + '" marL="0" indent="' + L(hang) + '">' + (pitch ? '<a:lnSpc><a:spcPts val="' + Math.round(pitch * o.k * 72 * 100) + '"/></a:lnSpc>' : '<a:lnSpc><a:spcPct val="100000"/></a:lnSpc>') +
        '<a:spcBef><a:spcPts val="0"/></a:spcBef><a:spcAft><a:spcPts val="0"/></a:spcAft><a:buNone/></a:pPr>';
      var paras = [""], last = cs;
      list.forEach(function (p) { if (p === "br") { paras.push(""); return; } last = p[1]; paras[paras.length - 1] += "<a:r>" + rpr(p[1], s, op, "rPr") + "<a:t>" + esc(p[0]) + "</a:t></a:r>"; });
      var bodyXml = paras.map(function (r0) { return "<a:p>" + ppr + r0 + rpr(last, s, op, "endParaRPr") + "</a:p>"; }).join("");
      var vert = vertical ? (/matrix\(-1, 0, 0, -1/.test(cs.transform) ? ' vert="vert270"' : ' vert="vert"') : "";
      if (within) {                                                   // written into its own box: a presentation program keeps it there when the box is moved or resized
        var wr = within, il = Math.max(0, (one ? 0 : cl - wr.left)), ir = Math.max(0, (one ? 0 : wr.right - cr));
        var mid = Math.abs((tr.top + tr.bottom) / 2 - (wr.top + wr.bottom) / 2) < Math.max(2, wr.height * 0.12);
        if (one && algn !== "ctr") { il = Math.max(0, tr.left - wr.left); ir = Math.max(0, wr.right - tr.right); if (algn === "r") il = 0; else ir = 0; }
        return '<p:txBody><a:bodyPr wrap="' + (one ? "none" : "square") + '" lIns="' + L(il) + '" tIns="' + (mid ? 0 : L(Math.max(0, tr.top - wr.top))) + '" rIns="' + L(ir) + '" bIns="0" rtlCol="0" anchor="' + (mid ? "ctr" : "t") + '"' + vert + "><a:noAutofit/></a:bodyPr><a:lstStyle/>" + bodyXml + "</p:txBody>";
      }
      var r;
      if (one) r = rect(tr.left, tr.top, tr.width, tr.height);         // one line: exactly where it stands, never wrapped
      else {                                                           // several lines: the width the browser broke them in, and a little more so that a presentation program breaks no earlier
        var wl = Math.min(cl, tr.left), wr2 = Math.max(cr, tr.right), slack = Math.min(6, (wr2 - wl) * 0.02);
        r = rect(algn === "r" ? wl - slack : algn === "ctr" ? wl - slack / 2 : wl, tr.top, wr2 - wl + slack, tr.height);
      }
      var bp = '<p:txBody><a:bodyPr wrap="' + (one ? "none" : "square") + '" lIns="0" tIns="0" rIns="0" bIns="0" rtlCol="0" anchor="' + (one ? "ctr" : "t") + '"' + vert + "><a:noAutofit/></a:bodyPr><a:lstStyle/>" + bodyXml + "</p:txBody>";
      return sp("Text", r, prst("rect"), null, null, null, bp);
    }
    function plain(cs) { return cs.display === "inline" || cs.display === "contents"; }
    function inlineOnly(el) {                                         // an element whose children are all words in the same line of thought: <b>, <span>, <small>, <a>, <br>
      for (var c = el.firstElementChild; c; c = c.nextElementSibling) {
        if (c.tagName === "BR") continue;
        if (c.namespaceURI === SVGNS) return false;
        var cs = getComputedStyle(c); if (cs.display === "none") continue;
        if (!plain(cs) || (color(cs.backgroundColor) && !/\S/.test(cs.getPropertyValue("--wr"))) || px(cs.borderTopWidth) + px(cs.borderBottomWidth) + px(cs.borderLeftWidth) + px(cs.borderRightWidth) > 0 || !inlineOnly(c)) return false;
      }
      return true;
    }
    function ownText(el) { for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) return true; return false; }

    // ---- drawings (inline SVG)
    function mat(el) { var m = el.getScreenCTM(); return m ? [m.a, m.b, m.c, m.d, m.e, m.f] : [1, 0, 0, 1, 0, 0]; }
    function apply(m, x, y) { return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; }
    // what a drawing shows is cut at its own frame on the screen (a map drawn closer than the world); a shape of a file is not, so what reaches over the frame is
    // cut here: `CUT` { l, t, r, b } the frame on the screen, null where the drawing lets its parts out (step CP2b)
    var CUT = null;
    function frameOf(svg) { var cs = getComputedStyle(svg), r = svg.getBoundingClientRect(); return /visible/.test(cs.overflowX + cs.overflowY) ? null : { l: r.left, t: r.top, r: r.right, b: r.bottom }; }
    function outOf(r) { return !CUT ? 0 : r.right <= CUT.l || r.left >= CUT.r || r.bottom <= CUT.t || r.top >= CUT.b ? 2 : r.left < CUT.l - 1 || r.right > CUT.r + 1 || r.top < CUT.t - 1 || r.bottom > CUT.b + 1 ? 1 : 0; }      // 2: wholly outside, 1: in part
    function cutSegs(segs, filled) {      // the lines in the screen's own units, each part of a filled shape closed along the frame, a line in the pieces that show
      var out = [], part = [], shut = false, SIDES = [[0, 1, CUT.l], [0, -1, CUT.r], [1, 1, CUT.t], [1, -1, CUT.b]];
      function cross(a, b, s) { var k = (s[2] - a[s[0]]) / (b[s[0]] - a[s[0]]), p = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; p[s[0]] = s[2]; return p; }
      function done() {
        if (filled && part.length > 2) {
          var P = SIDES.reduce(function (L, s) { var o = []; L.forEach(function (b, i) { var a = L[(i || L.length) - 1], ia = (a[s[0]] - s[2]) * s[1] >= 0, ib = (b[s[0]] - s[2]) * s[1] >= 0; if (ia !== ib) o.push(cross(a, b, s)); if (ib) o.push(b); }); return o; }, part);
          if (P.length > 2) { P.forEach(function (p, i) { out.push([i ? "L" : "M", p[0], p[1]]); }); out.push(["Z"]); }
        } else if (!filled && part.length > 1) {
          var last = null; (shut ? part.concat([part[0]]) : part).forEach(function (b, i, L) {
            if (!i) return; var a = L[i - 1], q = [a, b]; SIDES.forEach(function (s) { if (!q) return; var ia = (q[0][s[0]] - s[2]) * s[1] >= 0, ib = (q[1][s[0]] - s[2]) * s[1] >= 0; if (!ia && !ib) q = null; else if (ia !== ib) q = ia ? [q[0], cross(q[0], q[1], s)] : [cross(q[0], q[1], s), q[1]]; });
            if (!q) { last = null; return; } if (!last || last[0] !== q[0][0] || last[1] !== q[0][1]) out.push(["M", q[0][0], q[0][1]]); out.push(["L", q[1][0], q[1][1]]); last = q[1];
          });
        }
        part = []; shut = false;
      }
      segs.forEach(function (q) {
        if (q[0] === "M") { done(); part = [[q[1], q[2]]]; } else if (!part.length) return;
        else if (q[0] === "L") part.push([q[1], q[2]]); else if (q[0] === "Z") { var p0 = part[0]; shut = true; done(); part = [p0]; }
        else if (q[0] === "C") { var a = part[part.length - 1], i, t, u; for (i = 1; i <= 12; i++) { t = i / 12; u = 1 - t; part.push([0, 1].map(function (x) { return u * u * u * a[x] + 3 * u * u * t * q[1 + x] + 3 * u * t * t * q[3 + x] + t * t * t * q[5 + x]; })); } }
      });
      done(); return out;
    }
    function custom(name, segs, m, fill, ln) {                        // path segments in the drawing's own units -> a freeform shape
      var pts = [], minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      segs = segs.map(function (sg) {
        var q = [sg[0]], i, p;
        for (i = 1; i < sg.length; i += 2) { p = apply(m, sg[i], sg[i + 1]); q.push(p[0], p[1]); if (p[0] < minX) minX = p[0]; if (p[0] > maxX) maxX = p[0]; if (p[1] < minY) minY = p[1]; if (p[1] > maxY) maxY = p[1]; }
        return q;
      });
      if (!isFinite(minX)) return;
      if (outOf({ left: minX, top: minY, right: maxX, bottom: maxY })) {
        segs = cutSegs(segs, !!fill); if (!segs.length) return; minX = minY = Infinity; maxX = maxY = -Infinity;
        segs.forEach(function (q) { if (q.length > 2) { minX = Math.min(minX, q[1]); maxX = Math.max(maxX, q[1]); minY = Math.min(minY, q[2]); maxY = Math.max(maxY, q[2]); } });
      }
      var r = rect(minX, minY, maxX - minX, maxY - minY); if (!(r.right > H.left - 2 && r.left < H.right + 2)) return;
      var W = Math.max(1, L(r.width)), Hh = Math.max(1, L(r.height));
      function P(x, y) { return '<a:pt x="' + Math.round((x - minX) * K) + '" y="' + Math.round((y - minY) * K) + '"/>'; }
      var body = "", open = false;
      segs.forEach(function (q) {
        if (q[0] === "M") { body += "<a:moveTo>" + P(q[1], q[2]) + "</a:moveTo>"; open = true; }
        else if (!open) return;
        else if (q[0] === "L") body += "<a:lnTo>" + P(q[1], q[2]) + "</a:lnTo>";
        else if (q[0] === "C") body += "<a:cubicBezTo>" + P(q[1], q[2]) + P(q[3], q[4]) + P(q[5], q[6]) + "</a:cubicBezTo>";
        else if (q[0] === "Z") body += "<a:close/>";
      });
      var geom = '<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst><a:path w="' + W + '" h="' + Hh + '"' + (fill ? "" : ' fill="none"') + ">" + body + "</a:path></a:pathLst></a:custGeom>";
      out.push(sp(name, r, geom, fill, ln));
    }
    function paintOf(v, svg) {                                        // a fill or stroke as the browser reports it; a gradient gives its middle colour
      if (!v || v === "none") return null;
      var u = /url\(["']?#([^"')]+)/.exec(v);
      if (u) { var g = svg.querySelector("#" + CSS.escape(u[1])), st = g ? g.querySelectorAll("stop") : []; if (!st.length) return null; var mid = st[Math.floor((st.length - 1) / 2)], cs = getComputedStyle(mid), c = color(cs.stopColor); if (c) c.a *= parseFloat(cs.stopOpacity || 1); return c; }
      return color(v);
    }
    function heavy(svg) {                                             // what shapes cannot say: movement, filters, masks, pictures and patterns inside the drawing
      return !!svg.querySelector("animate,animateTransform,animateMotion,set,filter,mask,image,foreignObject,pattern,use,symbol");
    }
    function svgPicture(svg, r, op, only) {                           // that drawing alone as a picture, as it looks now; `only`: just that part of it
      if (only) only.setAttribute("data-deck-only", "1");
      var clone = svg.cloneNode(true), from = [svg].concat(Array.prototype.slice.call(svg.querySelectorAll("*"))), to = [clone].concat(Array.prototype.slice.call(clone.querySelectorAll("*")));
      var PROPS = ["fill", "fill-opacity", "fill-rule", "stroke", "stroke-width", "stroke-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "opacity", "font-family", "font-size", "font-weight", "font-style", "text-anchor", "dominant-baseline", "letter-spacing", "visibility", "display", "transform", "transform-origin", "transform-box", "filter", "mix-blend-mode", "stop-color", "stop-opacity", "color"];
      from.forEach(function (e, i) { if (!to[i] || !to[i].style) return; var cs = getComputedStyle(e); PROPS.forEach(function (p) { var v = cs.getPropertyValue(p); if (v) to[i].style.setProperty(p, v); }); });
      Array.prototype.forEach.call(clone.querySelectorAll("animate,animateTransform,animateMotion,set,script"), function (a) { a.remove(); });
      if (only) {                                                     // everything else of the drawing is left out: it is written as shapes
        only.removeAttribute("data-deck-only"); var keep = clone.querySelector("[data-deck-only]");
        Array.prototype.slice.call(clone.querySelectorAll("*")).forEach(function (e) { if (e === keep || e.contains(keep) || keep.contains(e) || e.closest("defs") || /^defs$/i.test(e.tagName)) return; e.remove(); });
      }
      var vb = svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? null : "0 0 " + (svg.clientWidth || r.width) + " " + (svg.clientHeight || r.height);
      clone.setAttribute("xmlns", SVGNS); clone.setAttribute("width", r.width); clone.setAttribute("height", r.height); if (vb && !clone.getAttribute("viewBox")) clone.setAttribute("viewBox", vb);
      clone.style.setProperty("width", r.width + "px"); clone.style.setProperty("height", r.height + "px"); clone.style.removeProperty("transform");
      var k = res(r), at = out.length; out.push("");
      later(at, load("data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(clone))).then(function (im) { return pic("Drawing", r, store(raster(im, r.width * k, r.height * k)), null, null, null, op); }));
    }
    function svgWalk(svg, el, op) {
      Array.prototype.forEach.call(el.children, function (c) {
        var tag = c.tagName.toLowerCase(); if (/^(defs|title|desc|style|clippath|lineargradient|radialgradient|marker|metadata)$/.test(tag)) return;
        var cs = getComputedStyle(c); if (!shown(cs)) return;
        var o2 = op * (cs.opacity === "" ? 1 : parseFloat(cs.opacity)); if (!(o2 > 0.004)) return;
        if (cs.clipPath && cs.clipPath !== "none" && (tag === "g" || tag === "path")) { svgPicture(svg, svg.getBoundingClientRect(), op, c); return; }      // a part cut to a frame (the map's land): shapes cannot be cut, so that part is a picture
        if (tag === "g" || tag === "svg" || tag === "a") { svgWalk(svg, c, o2); return; }
        var m = mat(c), sc = Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) || 1;
        if (tag === "text") { svgText(c, cs, m, sc, o2); return; }
        var fillC = paintOf(cs.fill, svg), strokeC = paintOf(cs.stroke, svg), sw = px(cs.strokeWidth) * (cs.vectorEffect === "non-scaling-stroke" ? 1 : sc);
        if (strokeC && !(sw > 0)) strokeC = null;
        if (tag === "line" || tag === "polyline") fillC = tag === "line" ? null : fillC;
        var fo = fillC ? o2 * parseFloat(cs.fillOpacity === "" ? 1 : cs.fillOpacity) : 0, so = strokeC ? o2 * parseFloat(cs.strokeOpacity === "" ? 1 : cs.strokeOpacity) : 0;
        if (!(fo > 0.004)) fillC = null; if (!(so > 0.004)) strokeC = null;
        if (!fillC && !strokeC) return;
        var dashes = cs.strokeDasharray && cs.strokeDasharray !== "none" ? cs.strokeDasharray.split(/[\s,]+/).map(px) : null, cap = cs.strokeLinecap === "round" ? "rnd" : cs.strokeLinecap === "square" ? "sq" : null;
        var tail = cs.markerEnd && cs.markerEnd !== "none", segs = null, f = function (n) { return px(c.getAttribute(n)); }, a = function (n) { var v = c[n] && c[n].baseVal; return v ? v.value : f(n); };
        var straight = Math.abs(m[1]) < 1e-6 && Math.abs(m[2]) < 1e-6, total = 0;
        // a ring or an arc drawn as one long dash of a circle: the part of the line that shows, as a line of its own
        if (strokeC && dashes && dashes.length >= 2 && c.getTotalLength) {
          try { total = c.getTotalLength(); } catch (e) { total = 0; }
          var scaleLen = c.getAttribute("pathLength") ? total / px(c.getAttribute("pathLength")) : 1, d0 = dashes[0] * scaleLen, gap = dashes[1] * scaleLen, off = px(cs.strokeDashoffset) * scaleLen;
          if (total > 0 && d0 + gap >= total - 0.5 && dashes.length === 2) {
            if (d0 <= 0.01) { strokeC = null; if (!fillC) return; }
            else if (d0 < total - 0.5) {
              var from0 = ((-off % total) + total) % total, n = Math.max(8, Math.min(120, Math.ceil(d0 / 3))), i2, pts = [];
              for (i2 = 0; i2 <= n; i2++) { var pp = c.getPointAtLength((from0 + d0 * i2 / n) % total); pts.push([i2 ? "L" : "M", pp.x, pp.y]); }
              if (fillC) shapeOf(c, tag, m, straight, solid(fillC, fo), null, a, f);
              custom("Arc", pts, m, null, line(sw, strokeC, so, null, cap));
              return;
            }
            dashes = null;
          }
        }
        var dash = dashes ? (dashes[0] <= sw / sc * 1.6 ? "sysDot" : "dash") : null;
        shapeOf(c, tag, m, straight, fillC ? solid(fillC, fo) : null, strokeC ? line(sw, strokeC, so, dash, cap, tail) : null, a, f);
      });
    }
    function shapeOf(c, tag, m, straight, fill, ln, a, f) {
      var p, q, r, far = CUT ? outOf(c.getBoundingClientRect()) : 0; if (far === 2 && c.getBoundingClientRect().width + c.getBoundingClientRect().height > 0) return; if (far) straight = false;      // over the frame: cut as lines
      if (tag === "circle" || tag === "ellipse") {
        var rx = tag === "circle" ? a("r") : a("rx"), ry = tag === "circle" ? rx : a("ry"), cx = a("cx"), cy = a("cy");
        if (straight) { p = apply(m, cx - rx, cy - ry); q = apply(m, cx + rx, cy + ry); r = rect(Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])); if (inside(r)) out.push(sp(tag === "circle" ? "Circle" : "Oval", r, prst("ellipse"), fill, ln)); }
        else custom("Oval", ellipsePath(cx, cy, rx, ry), m, fill, ln);
      } else if (tag === "rect") {
        var x = a("x"), y = a("y"), w = a("width"), h = a("height"), rx2 = c.hasAttribute("rx") ? a("rx") : 0, ry2 = c.hasAttribute("ry") ? a("ry") : 0;
        if (!(w > 0 && h > 0)) return;
        if (straight) {
          p = apply(m, x, y); q = apply(m, x + w, y + h); r = rect(Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1]));
          var rad = Math.min(rx2 || ry2, w / 2, h / 2) * Math.abs(m[0]);
          if (inside(r)) out.push(sp("Box", r, rad > 0.6 ? prst("roundRect", '<a:gd name="adj" fmla="val ' + Math.min(50000, Math.round(rad / Math.min(r.width, r.height) * 100000)) + '"/>') : prst("rect"), fill, ln));
        } else custom("Box", rectPath(x, y, w, h, rx2, ry2), m, fill, ln);
      } else if (tag === "line") {
        if (far) { custom("Line", [["M", a("x1"), a("y1")], ["L", a("x2"), a("y2")]], m, null, ln); return; }
        p = apply(m, a("x1"), a("y1")); q = apply(m, a("x2"), a("y2")); if (!ln) return;
        r = rect(Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1]));
        var down = (q[0] >= p[0]) === (q[1] >= p[1]);                  // the line shape runs from top left to bottom right unless it is flipped
        if (r.right > H.left - 2 && r.left < H.right + 2) out.push(sp("Line", r, prst("line"), null, ln, null, null, 0, false, !down && r.width > 0.01 && r.height > 0.01));
      } else if (tag === "polyline" || tag === "polygon") {
        var nums = (c.getAttribute("points") || "").match(/-?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) || [], segs = [], i;
        for (i = 0; i + 1 < nums.length; i += 2) segs.push([i ? "L" : "M", +nums[i], +nums[i + 1]]);
        if (tag === "polygon") segs.push(["Z"]);
        if (segs.length > 1) custom(tag === "polygon" ? "Shape" : "Line", segs, m, tag === "polygon" || fill ? fill : null, ln);
      } else if (tag === "path") {
        var segs2 = parsePath(c.getAttribute("d") || ""); if (segs2.length > 1) custom(fill ? "Shape" : "Line", segs2, m, fill, ln);
      }
    }
    function svgText(c, cs, m, sc, op) {
      var t = (c.textContent || "").replace(/\s+/g, " ").trim(); if (!t) return;
      var r = c.getBoundingClientRect(); if (!inside(r) || outOf(r) === 2) return;
      var ang = Math.atan2(m[1], m[0]) * 180 / Math.PI, anchor = cs.textAnchor === "middle" ? "ctr" : cs.textAnchor === "end" ? "r" : "l", rr = r;
      if (Math.abs(ang) > 0.5) { var bb; try { bb = c.getBBox(); } catch (e) { bb = null; } if (bb) { var cx = r.left + r.width / 2, cy = r.top + r.height / 2; rr = rect(cx - bb.width * sc / 2, cy - bb.height * sc / 2, bb.width * sc, bb.height * sc); } }
      var fillC = color(cs.fill) || { hex: "000000", a: 1 }, w = parseInt(cs.fontWeight, 10) || 400, fam = fontOf(cs);
      var run = '<a:rPr lang="en-US" sz="' + Math.max(100, Math.round(px(cs.fontSize) * sc * o.k * 72 * 100)) + '" b="' + (w >= 600 ? 1 : 0) + '" i="' + (cs.fontStyle === "italic" ? 1 : 0) + '" dirty="0">' + solid(fillC, op * parseFloat(cs.fillOpacity === "" ? 1 : cs.fillOpacity)) + '<a:latin typeface="' + esc(fam) + '"/><a:ea typeface="' + esc(fam) + '"/><a:cs typeface="' + esc(fam) + '"/></a:rPr>';
      var body = '<p:txBody><a:bodyPr wrap="none" lIns="0" tIns="0" rIns="0" bIns="0" rtlCol="0" anchor="ctr"><a:noAutofit/></a:bodyPr><a:lstStyle/><a:p><a:pPr algn="' + anchor + '" marL="0" indent="0"><a:buNone/></a:pPr><a:r>' + run + "<a:t>" + esc(t) + "</a:t></a:r></a:p></p:txBody>";
      out.push(sp("Text", rr, prst("rect"), null, null, null, body, Math.abs(ang) > 0.5 ? ang : 0));
    }

    // ---- the walk over the page, in the order the browser paints it
    function layer(el) {                                              // the order the browser paints siblings in: below (negative z-index), in the flow, positioned, above
      if (el.nodeType !== 1) return [1, 0];
      var c = getComputedStyle(el), z = c.zIndex === "auto" ? 0 : parseInt(c.zIndex, 10) || 0;
      if (c.position === "static" && !(z && /flex|grid/.test(getComputedStyle(el.parentElement || el).display))) return [1, 0];
      return z < 0 ? [0, z] : z > 0 ? [3, z] : [2, 0];
    }
    function walk(node, op, consumed) {
      var kids = Array.prototype.map.call(node.children || [], function (el, i) { var l = layer(el); return [l[0], l[1], i, el]; });
      kids.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
      kids.map(function (k) { return k[3]; }).forEach(function (el) {
        var tag = el.tagName.toLowerCase(); if (tag === "style" || tag === "script" || tag === "template" || tag === "link" || tag === "datalist") return;
        var cs = getComputedStyle(el); if (cs.display === "none") return;
        var o2 = op * (cs.opacity === "" ? 1 : parseFloat(cs.opacity)); if (!(o2 > 0.004)) return;
        var hidden = cs.visibility === "hidden" || cs.visibility === "collapse";      // its children may still say "visible"
        var r = el.getBoundingClientRect();
        if (el.namespaceURI === SVGNS) {
          if (hidden || !inside(r)) return;
          if (heavy(el)) svgPicture(el, r, o2); else { var bgs = color(cs.backgroundColor); if (bgs) box("Drawing ground", cs, r, o2, 1); CUT = frameOf(el); svgWalk(el, el, o2); CUT = null; }
          return;
        }
        if (cs.display === "contents") { walk(el, o2, consumed); return; }
        var s = el.offsetWidth ? r.width / el.offsetWidth : 1; if (!(s > 0.05 && s < 20)) s = 1;
        var m = /^matrix\(([^)]+)\)/.exec(cs.transform || ""), rot = 0;
        if (m) { var q = m[1].split(",").map(parseFloat); rot = Math.atan2(q[1], q[0]) * 180 / Math.PI; if (Math.abs(rot) > 0.5 && Math.abs(Math.abs(rot) - 180) > 0.5) { var sx = Math.sqrt(q[0] * q[0] + q[1] * q[1]), cx = r.left + r.width / 2, cy = r.top + r.height / 2; r = rect(cx - el.offsetWidth * sx / 2, cy - el.offsetHeight * sx / 2, el.offsetWidth * sx, el.offsetHeight * sx); s = sx; } else rot = 0; }
        if (tag === "img") { if (!hidden) image(el, cs, r, o2, s); return; }
        if (tag === "canvas") { if (!hidden && inside(r)) { try { out.push(pic("Drawing", r, store(el), null, null, null, o2)); } catch (e) {} } return; }
        if (tag === "br" || tag === "wbr") return;
        // a text that fills its own box (a pill, a button, a numbered circle, a cell): the box and its words are one shape
        var words = !hidden && ownText(el), whole = words && inlineOnly(el), body = null, drew = false, name = /^(button|a)$/.test(tag) ? "Button" : /^t[dh]$/.test(tag) ? "Cell" : /^h[1-6]$/.test(tag) ? "Heading" : "Box";
        if (!hidden && !consumed) {
          if (tag === "select" || tag === "input" || tag === "textarea") { field(el, cs, r, o2, s); return; }
          var hasBox = !!(color(cs.backgroundColor) || (cs.backgroundImage !== "none" && /gradient\(/.test(cs.backgroundImage)) || borders(cs, s).some(function (b) { return b.w > 0; }));
          if (whole && hasBox && inside(r)) { var rg = document.createRange(); rg.selectNodeContents(el); body = text(el, cs, rg, pieces(el, []), o2, s, r); }
          drew = box(name, cs, r, o2, s, rot, body);
          pseudo(el, "::before", r, o2, s);
        }
        if (whole && !consumed) {
          if (!body || !drew) { var rg2 = document.createRange(); rg2.selectNodeContents(el); var t = text(el, cs, rg2, pieces(el, []), o2, s); if (t) out.push(t); }
          walk(el, o2, true);                                           // its inline children are in the text already; only what is not text is still to come
        } else if (consumed) walk(el, o2, true);
        else {
          walk(el, o2, false);
          if (words) Array.prototype.forEach.call(el.childNodes, function (n) {      // words beside other things (an icon and a name): each stretch of words a text of its own
            if (n.nodeType !== 3 || !/\S/.test(n.nodeValue)) return;
            var rg3 = document.createRange(); rg3.selectNode(n); var t3 = text(el, cs, rg3, [[n.nodeValue, cs]], o2, s); if (t3) out.push(t3);
          });
        }
        if (!hidden && !consumed) pseudo(el, "::after", r, o2, s);
      });
    }
    function image(el, cs, r, op, s) {
      if (!inside(r) || !el.complete || !el.naturalWidth) { if (inside(r) && /\.svg|image\/svg/.test(el.currentSrc || el.src || "")) { /* an SVG without a size of its own */ } else return; }
      var nw = el.naturalWidth || r.width, nh = el.naturalHeight || r.height, fit = cs.objectFit, crop = "", bl = px(cs.borderLeftWidth) * s, bt = px(cs.borderTopWidth) * s;
      var ir = rect(r.left + bl, r.top + bt, r.width - bl - px(cs.borderRightWidth) * s, r.height - bt - px(cs.borderBottomWidth) * s); if (ir.width < 0.5 || ir.height < 0.5) return;
      var sxx = 0, syy = 0, sw = nw, sh = nh;
      if (fit === "cover") {                                           // the part of the picture that shows, as the browser cut it
        var pos = (cs.objectPosition || "50% 50%").split(" "), fx = /%$/.test(pos[0]) ? parseFloat(pos[0]) / 100 : 0.5, fy = /%$/.test(pos[1] || "") ? parseFloat(pos[1]) / 100 : 0.5;
        if (nw / nh > ir.width / ir.height) { sw = nh * ir.width / ir.height; sxx = (nw - sw) * fx; } else { sh = nw * ir.height / ir.width; syy = (nh - sh) * fy; }
      } else if (fit === "contain" || fit === "scale-down") {
        var ratio = Math.min(ir.width / nw, ir.height / nh), w2 = nw * ratio, h2 = nh * ratio; ir = rect(ir.left + (ir.width - w2) / 2, ir.top + (ir.height - h2) / 2, w2, h2);
      }
      var key = (el.currentSrc || el.src) + "|" + [sxx, syy, sw, sh].map(Math.round).join(","), k = res(ir), rad = radii(cs, r, s), par = el.parentElement;
      if (Math.max.apply(null, rad) < 0.6 && par) {                    // a photo made round by the frame that holds it
        var pc = getComputedStyle(par), pr = par.getBoundingClientRect();
        if (pc.overflowX !== "visible" && Math.abs(pr.width - r.width) < 6 * s + 2 && Math.abs(pr.height - r.height) < 6 * s + 2) rad = radii(pc, pr, s);
      }
      var g = geomOf(ir, rad)[0];
      var b = borders(cs, s), ln = b[0].w ? line(b[0].w, b[0].c, op) : "";
      try {
        if (!pics[key]) pics[key] = store(raster(el, Math.min(sw, ir.width * k), Math.min(sh, ir.height * k), sxx, syy, sw, sh));
        out.push(pic(el.alt || "Picture", ir, pics[key], g, crop, ln, op));
      } catch (e) {                                                    // a picture the canvas may not read: loaded once more by itself
        var at = out.length; out.push("");
        later(at, load(el.currentSrc || el.src).then(function (im) { return pic(el.alt || "Picture", ir, store(raster(im, ir.width * k, ir.height * k, sxx, syy, sw, sh)), g, crop, ln, op); }));
      }
    }
    function field(el, cs, r, op, s) {                                // a choice or an entry field: its box and what it says now
      var t = el.tagName === "SELECT" ? (el.selectedOptions[0] ? el.selectedOptions[0].textContent : "") : el.type === "checkbox" || el.type === "radio" ? "" : el.value || el.placeholder || "";
      var pl = (px(cs.borderLeftWidth) + px(cs.paddingLeft)) * s, body = '<p:txBody><a:bodyPr wrap="none" lIns="' + L(pl) + '" tIns="0" rIns="0" bIns="0" rtlCol="0" anchor="ctr"><a:noAutofit/></a:bodyPr><a:lstStyle/><a:p><a:pPr algn="l" marL="0" indent="0"><a:buNone/></a:pPr>' +
        (t ? "<a:r>" + rpr(cs, s, op, "rPr") + "<a:t>" + esc(t.replace(/\s+/g, " ").trim()) + "</a:t></a:r>" : rpr(cs, s, op, "endParaRPr")) + "</a:p></p:txBody>";
      box("Field", cs, r, op, s, 0, body);
    }

    try { walk(o.self ? { children: [host] } : root, 1, false); }      // `self`: the host is a thing of a slide drawn on its own (a live chart: step S10b; a table is the presentation format's own since step S13a), its own box with it
    finally { host.style.visibility = keepVis; }
    return Promise.all(waits).then(function () {
      media.forEach(function (md, i) { md.name = "shape" + (i + 1) + ".png"; });
      return { xml: out.join(""), media: media, shapes: count };
    });
  }

  // ==== The portal's own presentation package, and a canvas's objects as the presentation format's own shapes (plan step S3; docs/plan-editor.md,
  // section 7). A deck needs no slide template: its master, its two layouts ("Main", with the title's placeholder, and "Blank") and
  // its theme are written here from the design theme's values (its colours by their tokens, read from the theme and the house
  // theme, its two typefaces); a cover and a closing slide designed on the canvas, and the decoration of the theme's Main, are
  // the presentation format's own shapes, written in inches as they stand, with no measuring of a page. templates/canvas.js is the model and its
  // renderer the screen's twin: what a word says is PORTAL.canvas.says, a colour is a token read against the theme, on a dark ground
  // a word or an icon that could not be read (below 4.5 to 1) is white; a shape's fill and
  // outline, a picture and a logo keep their colours. Nothing here is a company's: colours, names and typefaces are read from the theme, PORTAL.company
  // and PORTAL.theme.
  //   ids(from)        -> one counter of shape ids for a slide (from 2): every shape of the slide takes its id from it, so the
  //                       theme's decoration, the title, the page number and a dense page never meet
  //   objects(list, o) -> a promise of { xml, rels, media: [{ name, bytes }], left: [the kinds not written], next, moved: [what is said of
  //          the things that follow a driver, written in their finished state by the motion engine's twin: plan step L1] }
  //     o: { ids, theme | look, colours | palette, files: { logos, spics, logo }, ground ("#RRGGBB" or { a, b }), words, which,
  //          ph ({ title: 'type="title"' }: a kind written as the layout's placeholder), num ({ page, pages }: the page number written,
  //          as the presentation format's own field), drawn(q, ids) (a live chart: a promise of { xml, rels, media } the caller
  //          draws, or null: left out and said in `left`), rows(q) (a table's rows as the slide draws them, in inches: its row heights),
  //          fits(q) (a table that shrinks its words to fit: by cell, "row,column", how much smaller the slide drew them),
  //          name (what its media and rels are called after), bytes(src) -> a promise of { bytes, ext, w, h } (any picture: the
  //          page's own drawing; without it a PNG or a JPEG is read as it is),
  //          link(to) (step S14c: the file name of the slide an address is in this file, "slide3.xml", or "" where the file does not
  //          hold it) }
  //     and, for what a click on a thing does (step S14c): timing (the slide's <p:timing>, to stand before </p:sld>, or ""), clicks
  //     (how many clicks have no twin in a presentation program and are left out)
  //   pkg(o)           -> a promise of { parts, slides: { content, cover, closing }, own: true }: present.js's export fills its
  //                       markers (@@SLIDE_IDS@@, @@SLIDE_RELS@@, @@SLIDE_TYPES@@, @@SHAPES@@, @@TITLE@@, @@BYLINE@@), and an
  //                       uploaded slide is grafted onto it (templates/brand.js, graft); its cover and closing slide are written
  //                       from their canvas by `end` (below)
  //     o: { theme, colours, title (the deck's, in the file's properties), name, ground (the deck's: a closing slide with no picture
  //          of its own takes a dark one), files, bytes, ends (a cover and a closing slide the theme designs, with its look) }
  var NSS = ' xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"';
  var XHEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/", CTP = "application/vnd.openxmlformats-officedocument.";
  var GRP = '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';
  var ROLE_SIZE = { h: "heading", v: "title", q: "heading", by: "small" }, ROLE_K = { v: 1.2, q: 1.3 }, ROLE_LH = { h: 1.2, v: 1.05, q: 1.35 };
  var LINES = { line: "line", arrow: "straightConnector1", elbow: "bentConnector3", curve: "curvedConnector3" }, ENDS = { tri: "triangle", arrow: "arrow", stealth: "stealth", oval: "oval", diamond: "diamond" };
  // a shape's connection sites are the canvas's one table (PORTAL.canvas.sites: each form's own list, in the order a presentation
  // file has them), so a site's place in it is what a connector names (round step R9)
  var LINESN = { elbow: ["bentConnector2", "bentConnector3", "bentConnector4", "bentConnector5"], curve: ["curvedConnector2", "curvedConnector3", "curvedConnector4", "curvedConnector5"] };
  // the four dots as sites of a free form (an icon a line is joined to): the presentation format's own names for the middle of each side
  // any shape as a window (plan step SH8; the mock's idea 8: "A picture cropped to a shape is the format's own: exact"): the picture's
  // own geometry is its window's form, a preset by its name with its adjustments, a shape by rule as the canvas says it is written
  // (`own.file`), a free form as one custom geometry (its silhouette: a depth shape's faces are left out, they shade nothing here)
  function winGeom(q, box) {
    var C = PORTAL.canvas || {}, wn = q.wn || {}, g = { k: "shape", p: wn.p, av: wn.av, fp: wn.fp, fq: wn.fq, x: box.x, y: box.y, w: box.w, h: box.h };
    if (C.own && C.own.has(wn.p)) { var cv2 = C.own.file(g, false); if (cv2) { g = Object.assign(g, cv2); if (!cv2.av) delete g.av; if (cv2.p === "free" && !cv2.fq) delete g.fq; } }
    delete g.fs;
    if (g.p === "free") return '<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst>' + freePaths(g) + "</a:pathLst></a:custGeom>";
    return '<a:prstGeom prst="' + esc(g.p) + '"><a:avLst' + (g.av && Object.keys(g.av).length ? ">" + Object.keys(g.av).sort().map(function (k) { return '<a:gd name="' + esc(k) + '" fmla="val ' + Math.round(g.av[k]) + '"/>'; }).join("") + "</a:avLst>" : "/>") + "</a:prstGeom>";
  }
  // a free form's runs as custom geometry (round steps R14, R15): its closed runs one filled path (a hole stays open), each open run
  // a path of its own that is not filled; a segment whose handles stand on its ends a line, any other a cubic curve
  function freePaths(q) {
    var fq = Array.isArray(q.fq) ? q.fq : [], fs = Array.isArray(q.fs) ? q.fs : [], FILLS = { lt: "lighten", ltl: "lightenLess", dk: "darken", dkl: "darkenLess" }, pt = function (x, y) { return '<a:pt x="' + Math.round(x) + '" y="' + Math.round(y) + '"/>'; }, shut = "", open = "", faces = "";
    (Array.isArray(q.fp) ? q.fp : []).forEach(function (c, r) {
      if (!Array.isArray(c) || c.length < 6 || !c.every(function (v) { return typeof v === "number" && isFinite(v); })) return;
      var m = c.length / 2, e = fq[r], cq = Array.isArray(e) && e.length === 1 + 5 * m ? e : null, op = Array.isArray(e) && !!e[0], d = "<a:moveTo>" + pt(c[0], c[1]) + "</a:moveTo>";
      var seg = function (a, b) {
        if (cq) { var o = 1 + 5 * a, n = 1 + 5 * b; if (cq[o + 3] !== c[2 * a] || cq[o + 4] !== c[2 * a + 1] || cq[n + 1] !== c[2 * b] || cq[n + 2] !== c[2 * b + 1]) return "<a:cubicBezTo>" + pt(cq[o + 3], cq[o + 4]) + pt(cq[n + 1], cq[n + 2]) + pt(c[2 * b], c[2 * b + 1]) + "</a:cubicBezTo>"; }
        return "<a:lnTo>" + pt(c[2 * b], c[2 * b + 1]) + "</a:lnTo>";
      };
      for (var i = 1; i < m; i++) d += seg(i - 1, i);
      if (op) open += '<a:path w="100000" h="100000" fill="none">' + d + "</a:path>";
      else if (FILLS[fs[r]]) faces += '<a:path w="100000" h="100000" fill="' + FILLS[fs[r]] + '">' + d + (cq ? seg(m - 1, 0) : "") + "<a:close/></a:path>";      // a face (plan step SH10): the format's own lighter or darker path
      else shut += d + (cq ? seg(m - 1, 0) : "") + "<a:close/>";
    });
    return (shut ? '<a:path w="100000" h="100000">' + shut + "</a:path>" : "") + faces + open;
  }
  var SITES4 = '<a:cxnLst><a:cxn ang="16200000"><a:pos x="hc" y="t"/></a:cxn><a:cxn ang="10800000"><a:pos x="l" y="vc"/></a:cxn><a:cxn ang="5400000"><a:pos x="hc" y="b"/></a:cxn><a:cxn ang="0"><a:pos x="r" y="vc"/></a:cxn></a:cxnLst>';
  var NAMES = { title: "Title", subtitle: "Subtitle", text: "Text", shape: "Shape", pic: "Picture", icon: "Icon", logo: "Logo", box: "Box", num: "Page number", table: "Table", chart: "Chart", steps: "Steps" };
  function emu(v) { return Math.round(v * EMU); }
  function ids(from) { var n = from > 1 ? Math.floor(from) : 2; return { next: function () { return n++; }, at: function () { return n; } }; }
  function srgb(hex, a) { var v = String(hex).slice(1).toUpperCase(); return a != null && a < 0.995 ? "<a:srgbClr val=\"" + v + "\"><a:alpha val=\"" + Math.max(0, Math.round(a * 100000)) + "\"/></a:srgbClr>" : "<a:srgbClr val=\"" + v + "\"/>"; }
  // a thing's effects in the file's own words (round step R12): a glow, an inner and an outer shadow (its size, its slant and the
  // corner it is laid from for one in perspective), a reflection and soft edges in the effect list; the 3-D rotation and lighting as
  // the scene, the bevel, depth, contour and material as the shape's 3-D properties. A blur of what stands behind and a blend mode are
  // the screen's only
  function fxXml(f, ink, dark) {
    var glow = "", inner = "", outer = "", refl = "", soft = "", scene = "", sp3 = "", E = function (v) { return Math.round((v || 0) * 12700); }, A = function (v) { return Math.round(((v % 360) + 360) % 360 * 60000); };
    // a height above the page and a material (plan rows AL2 and F15): in a file flat, its shadow at rest; neon a glow, paper a shadow
    var MTF = typeof PORTAL !== "undefined" && PORTAL.matter && (f.hz || f.mat) ? PORTAL.matter.flat(f) : [];
    ((f.sh ? [{ t: "drop", x: 0, y: 2.88, b: 4.32, a: 30 }] : []).concat(f.fx || [], MTF)).forEach(function (e) {
      var c = ink(e.c) || dark || "#000000", a = (e.a != null ? e.a : 35) / 100, x = e.x || 0, y = e.y || 0, blur = E(e.b);
      var at = ' blurRad="' + blur + '" dist="' + E(Math.sqrt(x * x + y * y)) + '" dir="' + A(Math.atan2(y, x) * 180 / Math.PI) + '"';
      if (e.t === "drop" && !outer) {
        var persp = e.sy != null || e.kx, sx = e.s != null ? e.s : 100, sy = e.sy != null ? e.sy : sx;
        outer = "<a:outerShdw" + at + (sx !== 100 ? ' sx="' + Math.round(sx * 1000) + '"' : "") + (sy !== 100 ? ' sy="' + Math.round(sy * 1000) + '"' : "") + (e.kx ? ' kx="' + Math.round(e.kx * 60000) + '"' : "") + ' algn="' + (persp ? "b" : "ctr") + '" rotWithShape="0">' + srgb(c, a) + "</a:outerShdw>";
      }
      else if (e.t === "inner" && !inner) inner = "<a:innerShdw" + at + ">" + srgb(c, a) + "</a:innerShdw>";
      else if (e.t === "glow" && !glow) glow = '<a:glow rad="' + E(e.b != null ? e.b : 8) + '">' + srgb(c, a) + "</a:glow>";
      else if (e.t === "refl" && !refl) refl = '<a:reflection blurRad="' + blur + '" stA="' + Math.round((e.a != null ? e.a : 50) * 1000) + '" stPos="0" endA="0" endPos="' + Math.round(Math.min(100, e.s != null ? e.s : 50) * 1000) + '" dist="' + E(e.d) + '" dir="5400000" sy="-100000" algn="bl" rotWithShape="0"/>';
      else if (e.t === "blur" && !soft && blur) soft = '<a:softEdge rad="' + blur + '"/>';
      else if (e.t === "3d" && !scene) {
        scene = '<a:scene3d><a:camera prst="' + (e.pv ? "perspectiveFront" : "orthographicFront") + '"' + (e.pv ? ' fov="' + Math.round(Math.min(e.pv, 120) * 60000) + '"' : "") + ">" + (e.rx || e.ry || e.rz ? '<a:rot lat="' + A(e.ry || 0) + '" lon="' + A(e.rx || 0) + '" rev="' + A(e.rz || 0) + '"/>' : "") + '</a:camera><a:lightRig rig="' + (e.lit || "threePt") + '" dir="t"/></a:scene3d>';
        var dc = ink(e.dc), cc = ink(e.cc);
        sp3 = "<a:sp3d" + (e.dz ? ' extrusionH="' + E(e.dz) + '"' : "") + (e.cw ? ' contourW="' + E(e.cw) + '"' : "") + ' prstMaterial="' + (e.mat || "warmMatte") + '">' + (e.bv ? '<a:bevelT w="' + E(e.bw != null ? e.bw : 6) + '" h="' + E(e.bh != null ? e.bh : 6) + '" prst="' + e.bv + '"/>' : "") + (e.dz && dc ? "<a:extrusionClr>" + srgb(dc) + "</a:extrusionClr>" : "") + (e.cw && cc ? "<a:contourClr>" + srgb(cc) + "</a:contourClr>" : "") + "</a:sp3d>";
      }
    });
    return (glow || inner || outer || refl || soft ? "<a:effectLst>" + glow + inner + outer + refl + soft + "</a:effectLst>" : "") + scene + sp3;
  }
  function canvas() { if (!PORTAL.canvas) throw new Error("the canvas (templates/canvas.js) is not in this copy"); return PORTAL.canvas; }
  // a ground as the show has it ({ a, b, dark }: one colour or both ends of a gradient; dark when darker than a fifth of white)
  function groundOf(g) {
    var C = canvas(); if (!g) return null; if (typeof g === "string") g = { a: g };
    var a = C.hex(g.a), b = g.b ? C.hex(g.b) : ""; if (!a) return null;
    return { a: a, b: b, dark: (b ? (C.lum(a) + C.lum(b)) / 2 : C.lum(a)) < 0.2 };
  }
  function groundXml(g) {
    var fill = g.b ? '<a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0">' + srgb(g.a) + '</a:gs><a:gs pos="100000">' + srgb(g.b) + '</a:gs></a:gsLst><a:lin ang="3900000" scaled="0"/></a:gradFill>' : "<a:solidFill>" + srgb(g.a) + "</a:solidFill>";
    return "<p:bg><p:bgPr>" + fill + "<a:effectLst/></p:bgPr></p:bg>";
  }
  // a ground's own gradient (observation 471: `ground.pic.g` of a theme's page or a slide of one's own) as the slide's own background,
  // a real gradient fill, never a picture: its stops in their places at their transparency, linear at its angle (as a fill's: 0 from
  // left to right, 90 downwards) or radial from the middle. `P`: the palette that says a theme's colour; "" when it is none
  function groundGrad(g, P) {
    var C = canvas(), s = g && Array.isArray(g.s) ? g.s.map(function (st) { var c = st && (C.ink(st.c, P || {}) || C.hex(st.c)); return c ? '<a:gs pos="' + Math.round((+st.p || 0) * 1000) + '">' + srgb(c, 1 - (+st.a || 0) / 100) + "</a:gs>" : ""; }) : [];
    if (s.length < 2 || s.some(function (x) { return !x; })) return "";
    return '<p:bg><p:bgPr><a:gradFill rotWithShape="1"><a:gsLst>' + s.join("") + "</a:gsLst>" + (g.k === "rad" ? '<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>' : '<a:lin ang="' + Math.round((((g.a != null ? +g.a || 0 : 90) % 360) + 360) % 360 * 60000) + '" scaled="0"/>') + "</a:gradFill><a:effectLst/></p:bgPr></p:bg>";
  }
  // a picture's own size, read from its header (a PNG's or a JPEG's): [w, h], or null
  function dims(u) {
    if (u.length > 24 && u[0] === 0x89 && u[1] === 0x50 && u[2] === 0x4E) return [(u[16] << 24 | u[17] << 16 | u[18] << 8 | u[19]) >>> 0, (u[20] << 24 | u[21] << 16 | u[22] << 8 | u[23]) >>> 0];
    if (u.length > 4 && u[0] === 0xFF && u[1] === 0xD8) {
      for (var i = 2; i + 9 < u.length;) {
        if (u[i] !== 0xFF) { i++; continue; }
        var m = u[i + 1]; if (m === 0xFF || (m >= 0xD0 && m <= 0xD9) || m === 0x01) { i += m === 0xFF ? 1 : 2; continue; }
        if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return [u[i + 7] << 8 | u[i + 8], u[i + 5] << 8 | u[i + 6]];
        i += 2 + (u[i + 2] << 8 | u[i + 3]);
      }
    }
    return null;
  }
  function plainBytes(src) {                                         // a PNG or a JPEG as it is: anything else needs the page to draw it (`o.bytes`)
    var m = /^data:image\/(png|jpeg);base64,([A-Za-z0-9+\/=]+)$/.exec(src || ""), bin; if (!m) return Promise.resolve(null);
    try { bin = atob(m[2]); } catch (e) { return Promise.resolve(null); }          // not a picture after all: left out, and said
    var u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    var d = dims(u); return Promise.resolve(d && d[0] && d[1] ? { bytes: u, ext: m[1] === "jpeg" ? "jpeg" : "png", w: d[0], h: d[1] } : null);
  }
  function faces(L) { var F = (PORTAL.theme || {}).fonts || {}; return { head: (L.fonts && L.fonts.heading) || (F.title && F.title.family) || "", body: (L.fonts && L.fonts.body) || (F.reading && F.reading.family) || "" }; }
  // a web address its words or a thing open (step OP1): the format's own link; its place among the slide's relations is given once the slide is whole (`webs`)
  function webXml(u) { return '<a:hlinkClick r:id="@@W:' + esc(u) + '@@"/>'; }
  function webs(xml, base) {
    var n = 0, by = {}, rels = ""; xml = xml.replace(/r:id="@@W:([^"]*)@@"/g, function (m, u) { if (!by[u]) { by[u] = "rId" + base + "Web" + (++n); rels += '<Relationship Id="' + by[u] + '" Type="' + REL + 'hyperlink" Target="' + u + '" TargetMode="External"/>'; } return 'r:id="' + by[u] + '"'; });
    return { xml: xml, rels: rels };
  }
  function rPr(tag, r) {                                             // a run's own properties, as a presentation program orders them: size and style, its fill, its effects, its highlight, its typeface
    var face = r.font ? '<a:latin typeface="' + esc(r.font) + '"/><a:ea typeface="' + esc(r.font) + '"/><a:cs typeface="' + esc(r.font) + '"/>' : "";
    return "<a:" + tag + ' lang="en-US" sz="' + Math.round(Math.max(1, r.sz) * 100) + '" b="' + (r.b ? 1 : 0) + '" i="' + (r.i ? 1 : 0) + '"' + (r.u ? ' u="sng"' : "") + (r.s ? ' strike="sngStrike"' : "") + (r.cap ? ' cap="all"' : "") +
      (r.spc ? ' spc="' + Math.round(r.spc * 100) + '"' : "") + (r.sup ? ' baseline="30000"' : r.sub ? ' baseline="-25000"' : "") + ' dirty="0">' + (r.ln || "") + (r.fill ? r.fill(r.c, r.a) : r.c ? "<a:solidFill>" + srgb(r.c, r.a) + "</a:solidFill>" : "") + (r.fx || "") + (r.hl ? "<a:highlight>" + srgb(r.hl) + "</a:highlight>" : "") + face + (r.web ? webXml(r.web) : "") + "</a:" + tag + ">";
  }

  // the letters of a run (step TX1): the words' own case, else their text's. `each`: each word capitalised, which the format has no name for, written so
  function caseOf(x, f) { return x.cs ? (x.cs === "none" ? "" : x.cs) : f["case"] || ""; }
  function each(t) { return t.replace(/(^|\s)(\S)/g, function (m0, s0, c0) { return s0 + c0.toUpperCase(); }); }
  var WARP = { arch: "textArchUp", archdn: "textArchDown", circle: "textCircle" };      // the page's curves as the file's own (round step R6d)
  function objects(list, o) {
    o = o || {};
    var C = canvas(), L = o.look || C.look(o.theme), P = o.palette || C.palette(o.colours), gd = groundOf(o.ground), counter = o.ids || ids(2), FF = faces(L), files = o.files || {};
    var base = String(o.name || "canvas").replace(/[^A-Za-z0-9]/g, "") || "canvas", Base = base.charAt(0).toUpperCase() + base.slice(1);
    var media = [], rels = "", pics = {}, left = [], items = [];
    // what follows a driver (plan step L1; the owner's observation 97: "a presentation file takes the nearest twin or the finished state
    // and says so"): the file asks the motion engine's own rule and decides nothing itself. Every follower is written in its finished
    // state, every controller as plain shapes and words at its end; what is said of it goes back to whoever asked (`moved`)
    var MOT = PORTAL.motion, moved = [];
    // glass (plan step SH6; the owner's observation 172, idea 4: "The frost has no twin: in a file the glass is clear, and the download
    // says so"): the half-clear fill and the format's own glow are written; the frost is said
    // a chart, a live object or a block in a window (plan step SH8; the mock's idea 8: "A chart or a live object in a window is a still
    // picture, and the download says so"): how many, said apart (`wins`)
    var nWin = C.win ? (Array.isArray(list) ? list : []).filter(function (q) { return C.win.still(q); }).length : 0;
    var nGlass = (Array.isArray(list) ? list : []).filter(function (q) { return q && q.k === "shape" && q.f && Array.isArray(q.f.fx) && q.f.fx.some(function (e) { return e.t === "bgblur" && e.b > 0; }); }).length;
    // (said apart from what moves: `frost`, how many)
    if (MOT && Array.isArray(list) && list.some(function (q) { return q && (q.mo || q.k === "ctl"); })) { var tw = MOT.twin(list, { palette: P, lists: typeof C.moLists === "function" ? C.moLists(list) : {} }); list = tw.objs; moved = tw.said; }
    // a thing's recipes (plan step L2; mock section 7: "click recipes become the format's own triggers"): the file asks the recipes' own
    // twin. A recipe on a click the format has as its own trigger (grows, turns, a shape's fill changes colour, fades out, shows or hides
    // another thing) is written as one, below in `clicks`; every other recipe stands in its finished state; what is said goes back in `moved`
    var RCT = PORTAL.recipes, rclicks = [];
    if (RCT && Array.isArray(list) && list.some(function (q) { return q && q.rc; })) { var rt = RCT.twin(list, { palette: P }); list = rt.objs; rclicks = rt.clicks; moved = moved.concat(rt.said); }
    // living blocks (plan step L4; "a presentation file: the nearest twin, the finished state, said in the download's words"): the file
    // asks the blocks' own twin and decides nothing itself. Each block is written as plain shapes and words in its finished state (the
    // last month's ranking, the gauge filled, the timeline to today), from its figures as they are now (the canvas asks its page's engine)
    var BLT = PORTAL.blocks;
    if (BLT && Array.isArray(list) && list.some(function (q) { return q && q.k === "blk"; })) { if (PORTAL.farTitled) list = list.map(PORTAL.farTitled); var bfg = {}; list.forEach(function (q) { if (q && q.k === "blk" && typeof C.blkFigs === "function") { try { bfg[q.id] = C.blkFigs(q, null); } catch (e) {} } }); list = list.map(function (q) { return q && q.k === "blk" && q.wn ? Object.assign({}, q, { k: "blk~win" }) : q; }); var bt = BLT.twin(list, { palette: P, figs: bfg, frames: typeof C.blkFrames === "function" ? C.blkFrames() : null }); list = bt.objs.map(function (q) { return q && q.k === "blk~win" ? Object.assign({}, q, { k: "blk" }) : q; }); moved = moved.concat(bt.said); }      // a block in a window (plan step SH8) is a still picture inside it, as a chart's: never its plain shapes
    // a shape that fills to a figure (plan step SH7; the mock's idea 5: "In a file: two freeforms (the shape and its filled part) at the
    // figure as it is that day, the figure as words"): the shape written pale with the figure as its words when it has none of its own, and
    // its filled part the canvas's own merge of its outline with the lower share of its box (`overlap`), a freeform in the shape's colour
    if (BLT && BLT.shapeFill && C.merge && C.outline && Array.isArray(list) && list.some(function (q) { return q && q.k === "shape" && q.kf; })) {
      var lvOut = [];
      list.forEach(function (q) {
        if (!q || q.k !== "shape" || !q.kf) { lvOut.push(q); return; }
        var Fq = null; if (q.kf.from && typeof C.blkFigs === "function") { try { Fq = C.blkFigs({ id: q.id, from: q.kf.from, kpi: q.kf.kpi }, null); } catch (e) { Fq = null; } }
        var fl = BLT.shapeFill(q.kf, Fq), base = Object.assign({}, q, { f: Object.assign({}, q.f || {}) }); delete base.kf;
        if (fl.fm && BLT.shapeAt) {                                     // it follows its figure by colour, size or turning (plan step Y9): a plain shape as it stands that day
          var at = BLT.shapeAt(q, fl); base.x = at.x; base.y = at.y; base.w = at.w; base.h = at.h; if (at.rot) base.rot = at.rot; else delete base.rot;
          if (fl.t && P && /^#[0-9A-Fa-f]{6}$/.test(P[fl.t] || "")) base.f.fill = P[fl.t].toUpperCase();      // the colour as it is that day, the theme's own green, amber or red
          if (!base.t && !base.paras && fl.s) base.t = fl.s; lvOut.push(base); return;
        }
        var lav = C.own && C.own.lived ? C.own.lived(q, fl.k) : null;      // a living shape (plan step SH4): a plain shape at that day's figure, its level dial set
        if (lav) { base.av = lav; if (!base.t && !base.paras && fl.s) base.t = fl.s; lvOut.push(base); return; }
        base.f.fa = Math.round(100 - (100 - (+base.f.fa || 0)) * 0.25);
        if (!base.t && !base.paras && fl.s) base.t = fl.s;
        lvOut.push(base);
        if (!(fl.k > 0.002)) return;
        var bx = { x: q.x, y: q.y, w: q.w, h: q.h, fh: q.fh, fv: q.fv }, hh = q.h * Math.min(1, fl.k);
        var A = C.outline({ paths: C.geom(q.p, q.w * 72, q.h * 72, { av: q.av, fp: q.fp, fq: q.fq }).filter(function (x) { return x[1] && !x[3]; }).map(function (x) { return x[0]; }), scale: 72, box: bx });
        var B = C.outline({ paths: [C.geom("rect", q.w * 72, hh * 72)[0][0]], scale: 72, box: { x: q.x, y: q.fv ? q.y : q.y + q.h - hh, w: q.w, h: hh } });
        var M = C.merge({ op: "overlap", things: [A, B], grid: 0.01, least: 0.02 }), cx = q.x + q.w / 2, cy = q.y + q.h / 2, t = (+q.rot || 0) * Math.PI / 180;
        (M.pieces || []).forEach(function (pc, i) {
          var px = pc.x + pc.w / 2 - cx, py = pc.y + pc.h / 2 - cy, rx = cx + px * Math.cos(t) - py * Math.sin(t), ry = cy + px * Math.sin(t) + py * Math.cos(t);      // turned with its shape, round the shape's middle
          var lf = { fill: (q.f || {}).fill || "brand" }; if (q.f && q.f.fa) lf.fa = q.f.fa;
          lvOut.push({ id: "o" + String(q.id || "").slice(1, 6) + "v" + i, k: "shape", p: "free", x: rx - pc.w / 2, y: ry - pc.h / 2, w: pc.w, h: pc.h, rot: q.rot || 0, fp: pc.fp, f: lf });
        });
      });
      list = lvOut;
    }
    // lines that stay joined (plan step S6c; decision 468): a line's end that names a thing written here as a shape or a picture is
    // the presentation format's own connection (`a:stCxn`, `a:endCxn`: the shape's id in this file and the site's index), so the line follows the
    // thing in a presentation program too. `things`: what the list holds, by its id (a theme's parts and a slide's own apart); `made`: the id each
    // was written under; `held`: the things a line names. A thing with no connection sites in a presentation program (a table's frame) or not
    // written at all leaves the line where it stands, free
    var things = {}, made = {}, held = {};
    function keyOf(q) { return (q.of === "theme" ? "t:" : "o:") + q.id; }
    // `o.ext`: things of the same slide written elsewhere under an id of their own ({ <key>: { q, at } }: a presentation file's own shapes
    // when a line of it is written anew, round step R6d), so a line joined to one stays joined in the file
    var ext = o.ext && typeof o.ext === "object" ? o.ext : {};
    Object.keys(ext).forEach(function (k) { if (!things[k] && ext[k] && ext[k].q && /^\d{1,9}$/.test(String(ext[k].at))) { things[k] = ext[k].q; made[k] = String(ext[k].at); } });
    function target(q, j) { var t = j && typeof j.id === "string" ? things[(q.of === "theme" ? "t:" : "o:") + j.id] : null; return t && C.joins && C.joins(t) && !t.hide && t.k !== "table" && t.k !== "chart" ? t : null; }      // a table's frame and a live chart (drawn as the page draws it) have no sites
    (Array.isArray(list) ? list : []).forEach(function (q) { if (q && typeof q === "object" && typeof q.id === "string" && q.id && !things[keyOf(q)]) things[keyOf(q)] = q; });
    (Array.isArray(list) ? list : []).forEach(function (q) { if (!q || typeof q !== "object" || q.k !== "shape" || !LINES[q.p] || q.hide) return; [q.j1, q.j2].forEach(function (j) { var t = target(q, j); if (t) held[keyOf(t)] = 1; }); });
    function wrote(q, id) { if (q && typeof q.id === "string" && q.id && things[keyOf(q)] === q && !ext[keyOf(q)]) made[keyOf(q)] = id; return id; }
    // what a click on a thing does (plan step S14c; decision 605): the things a click names and the thing clicked, each with its group
    // (what a click acts on is the whole group of each thing it names, as on screen), so a live chart among them is written as one group
    // a click can name; `acts`: the things that act on a click, with what they do
    // how a thing comes in on its step and goes out after it (plan step ST1; "in a file the format's own entrance effects and with/after
    // timing"): where the slide is written whole (`o.enter`; never a slide per step, whose slides already show each step), the steps
    // become the clicks of the file's own main sequence: on a step's click the things that come in on it play their entrance, those
    // whose last step was the one before play their exit; when each starts is the canvas's own rule (`enterTimes`)
    var ents = [], entDelay = null;
    if (o && o.enter && typeof C.enterTimes === "function" && Array.isArray(list)) {
      var stp = list.filter(function (q) { return q && q.k === "steps" && q.of !== "theme" && !q.hide; })[0], sord = stp ? stp.steps.map(function (s) { return s.id; }) : [];
      sord.forEach(function (sid, si) {
        var outs = [], ins = [], au0 = stp.steps[si].au;
        // the press after the step `n` in which a thing marked `ap`, or one that stands with the slide, goes (step PS1): never a step taken by itself
        var goAt = function (n) { for (var j = n + 1; j < sord.length; j++) if (!stp.steps[j].au) return j; return -1; };
        list.forEach(function (q) {
          if (!q || typeof q !== "object" || q.of === "theme" || q.hide) return;
          if (!Array.isArray(q.shows)) { if (q.se && q.se.out && goAt(-1) === si) outs.push([q, q.se]); return; }
          // with Trail or Build up (plan step ST4) what comes after is not there yet: a thing that says no entrance of its own fades in on its first step
          var se = q.se || (stp.out === "trail" || stp.out === "build" ? { "in": "fade" } : null); if (q.ap && !(se && se["in"])) se = Object.assign({}, se, { "in": "fade", s: 0.4 }); if (!se) return;
          var at0 = q.shows.map(function (x) { return sord.indexOf(x); }).filter(function (x) { return x >= 0; }); if (!at0.length) return;
          if (se.out && (q.ap ? goAt(Math.max.apply(null, at0)) === si : Math.max.apply(null, at0) === si - 1)) outs.push([q, se]);
          if (q.pts) { if (at0.indexOf(si) >= 0) ins.push([q, se, C.appears.groups(q.paras)[at0.indexOf(si)]]); } else if (se["in"] && Math.min.apply(null, at0) === si) ins.push([q, se]);
        });
        if (!outs.length && !ins.length) return;
        var tms = C.enterTimes({ list: ins.map(function (x) { return { id: x[0].id, d: x[1].d, s: x[1].s }; }), tm: stp.tm }).at, fx = [];
        outs.forEach(function (x) { fx.push({ id: x[0].id, way: x[1].out, side: x[1].to || "l", back: 1, d: 0, s: x[1].s || C.ENTER_S[2] }); });
        ins.forEach(function (x) { fx.push({ id: x[0].id, way: x[1]["in"], side: x[1].from || "l", back: 0, d: tms[x[0].id].d, s: tms[x[0].id].s, pt: x[2] || null, bg: x[2] && x[2][0] === 0 && x[0].f && (x[0].f.fill || x[0].f.ln || x[0].f.fk) }); });
        fx.au = au0 ? 1 : 0;
        fx.si = si; ents.push(fx);
      });
      // a recorded pace (plan step ST8; the owner's observation 174, S10 "File keeps: fully: the format's own rehearsed timings"): the steps
      // play by themselves, each when the one before has stood its seconds (PORTAL.stepTime.delays), as a presentation program's rehearsal keeps them
      var DLY = stp && stp.rp && G.PORTAL && G.PORTAL.stepTime ? G.PORTAL.stepTime.delays(stp) : [];
      if (DLY.length && ents.length) { var cum = 0, at0 = []; DLY.forEach(function (d) { cum += d; at0.push(cum); }); entDelay = ents.map(function (fx) { return at0[fx.si] || 0; }); moved.push("The steps play by themselves at the pace recorded, as the file's own timings."); }
      if (ents.length) { var nE = 0, nDraw = 0; ents.forEach(function (fx) { nE += fx.length; fx.forEach(function (f) { if (f.way === "draw") nDraw++; }); }); moved.push(nE + (nE === 1 ? " thing comes in or goes out" : " things come in or go out") + " by the file’s own effects, a click a step." + (nDraw ? " An outline that draws itself is a wipe in the file." : "")); }
    }
    var acts = [], part = {}, gs = {};
    (Array.isArray(list) ? list : []).forEach(function (q) { if (q && typeof q === "object" && q.of !== "theme" && !q.hide && typeof q.id === "string" && q.id && q.g) (gs[q.g] = gs[q.g] || []).push(q.id); });
    function unitOf(id) { var t = things["o:" + id]; return !t || t.hide ? [] : t.g ? gs[t.g] || [id] : [id]; }
    (Array.isArray(list) ? list : []).forEach(function (q) {
      var v = q && typeof q === "object" && q.of !== "theme" && !q.hide && typeof q.id === "string" && C.onOf ? C.onOf(q.on) : null; if (!v) return;
      acts.push({ q: q, v: v }); unitOf(q.id).forEach(function (id) { part[id] = 1; });
      (v.things || []).forEach(function (id) { unitOf(id).forEach(function (x) { part[x] = 1; }); });
    });
    // the site a dot is in a presentation program: the dots are those of the thing's box as it stands; a flipped thing's sites are flipped with it
    // (round step R9) an end joined to one of the thing's own sites names it; one kept by the middle of a side of its box names the
    // site nearest to that middle as the thing stands
    function site(t, j) {
      var S = C.sites(t); if (j.s != null) return Math.max(0, Math.min(S.length - 1, j.s));
      var m = [[0.5, 0], [0, 0.5], [0.5, 1], [1, 0.5]][j.d] || [0.5, 0], best = 0, far = Infinity;
      S.forEach(function (p, i) { var dd = Math.pow((p.x - m[0]) * Math.max(0.01, t.w), 2) + Math.pow((p.y - m[1]) * Math.max(0.01, t.h), 2); if (dd < far - 1e-9) { far = dd; best = i; } });
      return best;
    }
    function cxn(q) {
      return [["stCxn", q.j1], ["endCxn", q.j2]].map(function (e) { var t = target(q, e[1]); return t ? "<a:" + e[0] + ' id="@@J:' + keyOf(t) + '@@" idx="' + site(t, e[1]) + '"/>' : ""; }).join("");
    }
    function ink(c) { return C.ink(c, P); }
    var KEPT = 0;                                                      // the words being written keep their own colours on a dark ground (`ck`, step OP1)
    function wink(c, dflt) { var h = ink(c) || ink(dflt); return !KEPT && gd && gd.dark && h && !C.legible(h, gd) ? "#FFFFFF" : h; }      // a word or an icon on a dark ground
    function alphaOf(f) { return f && f.op != null && f.op < 100 ? f.op / 100 : 1; }
    function app(t) { var lg = PORTAL.shell && PORTAL.shell.lang; return lg && lg.t ? lg.t(t) : t; }      // the app's own word, in the reader's language
    // a picture written once: its rel id and its own size; `logo`: a logo box's
    function picture(src, logo) {
      var key = src + (logo ? "|logo" : "");
      if (!pics[key]) pics[key] = (o.bytes || plainBytes)(src, 0, logo).then(function (p) {      // a logo that moves comes back as its still picture (step TH-E)
        if (!p || !(p.w > 0) || !(p.h > 0)) return null;
        var n = media.length + 1, file = base + "-" + n + "." + p.ext, rid = "rId" + Base + n;
        media.push({ name: file, bytes: p.bytes }); rels += '<Relationship Id="' + rid + '" Type="' + REL + 'image" Target="../media/' + file + '"/>';
        return { rid: rid, w: p.w, h: p.h };
      }, function () { return null; });
      return pics[key];
    }
    function xfrm(q, box) { box = box || q; return "<a:xfrm" + (q.rot ? ' rot="' + Math.round(q.rot * 60000) + '"' : "") + (q.fh ? ' flipH="1"' : "") + (q.fv ? ' flipV="1"' : "") + '><a:off x="' + emu(box.x) + '" y="' + emu(box.y) + '"/><a:ext cx="' + emu(Math.max(0, box.w)) + '" cy="' + emu(Math.max(0, box.h)) + '"/></a:xfrm>'; }
    function geom(box, f, prst, av) {
      // its form by its own name, with its adjustments where it has some (round step R6b: a shape read from a file keeps them)
      if (prst) return '<a:prstGeom prst="' + prst + '"><a:avLst' + (av && Object.keys(av).length ? ">" + Object.keys(av).sort().map(function (k) { return '<a:gd name="' + esc(k) + '" fmla="val ' + Math.round(av[k]) + '"/>'; }).join("") + "</a:avLst>" : "/>") + "</a:prstGeom>";
      if (!(f && f.r > 0)) return '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>';
      return '<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val ' + Math.max(0, Math.min(50000, Math.round(f.r / 96 / Math.max(0.01, Math.min(box.w, box.h)) * 100000))) + '"/></a:avLst></a:prstGeom>';
    }
    // a fill of another kind (round step R11): the slide's ground (the shape says it: `useBgFill`), a pattern of the format's own in its
    // two colours, a picture or a texture (`pp`: its written picture) stretched or tiled; a gradient from the middle as a rectangle or as
    // the form's own outline
    var PATH = { rad: "circle", rect: "rect", path: "shape" };
    function fill(f, q, pp) {
      if (f.fk === "bg") return "";
      if (f.fk === "pat") { var a0 = (1 - (+f.fa || 0) / 100) * alphaOf(f); return '<a:pattFill prst="' + (C.PATTERNS && C.PATTERNS[f.pat] ? f.pat : "pct25") + '"><a:fgClr>' + srgb(ink(f.fill) || P.dark || "#000000", a0) + "</a:fgClr><a:bgClr>" + srgb(ink(f.fill2) || "#FFFFFF", a0) + "</a:bgClr></a:pattFill>"; }
      if ((f.fk === "pic" || f.fk === "tex") && pp) {
        var a1 = (1 - (+f.fa || 0) / 100) * alphaOf(f), tl = f.fk === "tex" || (f.fpic && f.fpic.tile), tw = f.fk === "tex" ? 1 : (f.fpic.tw || 1), th = f.fk === "tex" ? 1 : (f.fpic.th || 1);
        return '<a:blipFill dpi="0" rotWithShape="1"><a:blip r:embed="' + pp.rid + '"' + (a1 < 0.995 ? '><a:alphaModFix amt="' + Math.round(a1 * 100000) + '"/></a:blip>' : "/>") + "<a:srcRect/>" +
          (tl ? '<a:tile tx="0" ty="0" sx="' + Math.round(tw * 96 / pp.w * 100000) + '" sy="' + Math.round(th * 96 / pp.h * 100000) + '" flip="none" algn="tl"/>' : "<a:stretch><a:fillRect/></a:stretch>") + "</a:blipFill>";
      }
      var c = ink(f.fill); if (!c || f.fk) return "<a:noFill/>";
      // a gradient's own angle is kept as it runs inside the shape as the page draws it: a shape flipped is written with the angle
      // turned over again, so the file shows the gradient the way the page does (the reader turns it over the same way: brand.js `fillOf`)
      var gang = f.ga != null ? f.ga : 90; if (q && f.ga != null) { if (q.fv) gang = -gang; if (q.fh) gang = 180 - gang; gang = ((gang % 360) + 360) % 360; }
      var a = (1 - (+f.fa || 0) / 100) * alphaOf(f), c2 = ink(f.fill2);
      var gs = C.stops ? C.stops(f) : null;                            // a gradient's own stops and its angle (round step R6b)
      if (gs) return '<a:gradFill rotWithShape="1"><a:gsLst>' + gs.map(function (st) { return '<a:gs pos="' + Math.round(st.p * 1000) + '">' + srgb(ink(st.c) || c, a * (1 - (st.a || 0) / 100)) + "</a:gs>"; }).join("") + "</a:gsLst>" +
        (PATH[f.grad] ? '<a:path path="' + PATH[f.grad] + '"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>' : '<a:lin ang="' + Math.round(gang * 60000) + '" scaled="0"/>') + "</a:gradFill>";
      if (!c2) return "<a:solidFill>" + srgb(c, a) + "</a:solidFill>";
      return '<a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0">' + srgb(c, a) + '</a:gs><a:gs pos="100000">' + srgb(c2, a) + "</a:gs></a:gsLst>" +
        (PATH[f.grad] ? '<a:path path="' + PATH[f.grad] + '"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>' : '<a:lin ang="5400000" scaled="0"/>') + "</a:gradFill>";
    }
    // round step R11: an arrowhead's width and length at each end, a compound line, its join, its transparency and a gradient of its own
    var HZ = { s: "sm", m: "med", l: "lg" };
    function hsz(z) { return /^[sml]{2}$/.test(z || "") && z !== "mm" ? ' w="' + HZ[z.charAt(0)] + '" len="' + HZ[z.charAt(1)] + '"' : ""; }
    function line(f, q) {
      var c = ink(f.ln), heads = q && LINES[q.p] ? (ENDS[q.a1] ? '<a:headEnd type="' + ENDS[q.a1] + '"' + hsz(q.z1) + "/>" : "") + (ENDS[q.a2] ? '<a:tailEnd type="' + ENDS[q.a2] + '"' + hsz(q.z2) + "/>" : "") : "";
      if (!c) return "<a:ln><a:noFill/></a:ln>";
      var dp = PORTAL.canvas && PORTAL.canvas.dash ? PORTAL.canvas.dash(f) : null;                   // a file's exact pattern and its line's ends (round step R6c)
      var a = alphaOf(f) * (1 - (+f.lt || 0) / 100), lg = C.lstops ? C.lstops(f) : null;
      var paint = lg ? '<a:gradFill rotWithShape="1"><a:gsLst>' + lg.map(function (st) { return '<a:gs pos="' + Math.round(st.p * 1000) + '">' + srgb(ink(st.c) || c, a * (1 - (st.a || 0) / 100)) + "</a:gs>"; }).join("") + '</a:gsLst><a:lin ang="' + Math.round((f.lga || 0) * 60000) + '" scaled="0"/></a:gradFill>' : "<a:solidFill>" + srgb(c, a) + "</a:solidFill>";
      var jn = f.jn === "bev" ? "<a:bevel/>" : f.jn === "mit" ? '<a:miter lim="800000"/>' : "<a:round/>";
      return '<a:ln w="' + Math.round((f.lw != null ? f.lw : 1) * 12700) + '"' + (f.cap === "rnd" || f.cap === "sq" ? ' cap="' + f.cap + '"' : "") + (f.cmpd ? ' cmpd="' + f.cmpd + '"' : "") + ">" + paint + (dp ? '<a:prstDash val="' + dp + '"/>' : f.ld === "dash" ? '<a:prstDash val="dash"/>' : f.ld === "dot" ? '<a:prstDash val="sysDot"/>' : "") + jn + heads + "</a:ln>";
    }
    // effects (a kept shadow `sh` is one drop shadow, decision 37): written by `fxXml` (round step R12)
    function effects(f) { return fxXml(f, ink, P.dark); }
    // words: paragraphs with their roles' sizes and looks (a heading, a bullet, a numbered step, a figure, a statement, the line
    // under it, a link's words), runs as typed, insets, anchor, direction and fitting, as the renderer draws them
    function body(q, ps, d) { KEPT = q.f && q.f.ck ? 1 : 0; try { return body0(q, ps, d); } finally { KEPT = 0; } }
    function body0(q, ps, d) {
      var FGS = typeof PORTAL !== "undefined" && PORTAL.figs; if (FGS && FGS.live) ps = FGS.live(ps, FGS.now);      // a live figure in the words (plan step Y1): its value as of the download
      var f = q.f || {}, pt0 = f.pt || d.pt || L.sizes.body, kk = pt0 / (d.pt || L.sizes.body), a = alphaOf(f), prev = "";
      var pad = f.pad != null ? [f.pad, f.pad, f.pad, f.pad] : Array.isArray(f.ins) && f.ins.length === 4 ? [f.ins[1], f.ins[2], f.ins[3], f.ins[0]] : d.pad != null ? [d.pad, d.pad, d.pad, d.pad] : [0.05, 0.1, 0.05, 0.1];
      var an = { t: "t", m: "ctr", b: "b" }[f.an || d.an || "t"], al = { center: "ctr", right: "r", justify: "just" }[f.al || d.al] || "l", face = f.font || d.face || FF.body, colour = wink(f.c, d.c || "dark");
      var bold = f.fw ? f.fw >= 600 : f.b != null ? !!f.b : (d.fw || 400) >= 600, hl = ink(f.hl);
      // the letters' own fill, outline and effects (round step R13): a gradient from the words' colour to a second, hollow letters, an
      // outline, and a shadow, a glow and a reflection, each the run's own property
      var t2 = ink(f.tc2), tln = ink(f.tln), tLn = tln ? '<a:ln w="' + Math.round((f.tlw != null ? f.tlw : 1) * 12700) + '"><a:solidFill>' + srgb(tln, a) + "</a:solidFill></a:ln>" : "";
      var tFill = f.tfk === "none" ? function () { return "<a:noFill/>"; } : f.tfk === "grad" && t2 ? function (c, a0) { return '<a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0">' + srgb(c || t2, a0) + '</a:gs><a:gs pos="100000">' + srgb(t2, a0) + '</a:gs></a:gsLst><a:lin ang="' + Math.round((f.tga != null ? f.tga : 90) * 60000) + '" scaled="0"/></a:gradFill>'; } : null;
      var tFx = f.tfx && f.tfx.length ? fxXml({ fx: f.tfx.map(function (e) { return e.t === "glow" && !e.c ? Object.assign({}, e, { c: "brand" }) : e; }) }, ink, P.dark) : "";      // a glow with no colour of its own in the brand, as on the page
      var MKS = C.marksOf ? C.marksOf(ps, f.list) : [];
      var paras = ps.map(function (p, pi) {
        var r = p.r || (f.list === "bullet" ? "b" : f.list === "number" ? "n" : ""), sz = ROLE_SIZE[r] ? L.sizes[ROLE_SIZE[r]] * (ROLE_K[r] || 1) * kk : pt0, em = sz / 72;
        var pfc = (r === "h" || r === "v" || r === "q") && !f.font ? FF.head || face : face, pc = r === "v" ? wink(f.c, "strong") : r === "by" ? wink("grey") : r === "go" ? wink("ink", "strong") : colour;
        var lh = f.lh || ROLE_LH[r] || d.lh || 1.2, marL = (f.ind || 0) * 0.25, ind = 0, bu = "<a:buNone/>", before = f.sb != null ? f.sb : 0, after = f.sa != null ? f.sa : 0, acc = ink("brand") || ink("strong");
        if (r === "b") { marL += (p.lv || 0) * 0.25 + 1.1 * em; ind = -0.85 * em; bu = (acc ? "<a:buClr>" + srgb(acc) + "</a:buClr>" : "") + '<a:buFont typeface="Arial"/><a:buChar char="•"/>'; }
        else if (r === "n") { marL += 1.94 * em; ind = -1.94 * em; bu = (acc ? "<a:buClr>" + srgb(acc) + "</a:buClr>" : "") + '<a:buAutoNum type="arabicPeriod"/>'; if (f.sb == null) before = 0.15 * sz; if (f.sa == null) after = 0.15 * sz; }
        if (r === "h" && f.sa == null) after = 0.35 * sz;
        // a paragraph's own place and mark (step OP1), as the slide draws them
        var pf = p.pf || {}, own = MKS[pi] ? p.mk || (r === "n" ? { n: "1.", c: "brand" } : { s: MKS[pi], c: "brand" }) : null, pal = pf.al ? { center: "ctr", right: "r", justify: "just" }[pf.al] || "l" : al;
        if (pf.l != null || pf.i != null || own) { marL = pf.l || 0; ind = pf.i || 0; before = f.sb != null ? f.sb : 0; after = f.sa != null ? f.sa : 0; }
        if (own) { var oc = own.c ? wink(own.c) : ""; bu = (oc ? "<a:buClr>" + srgb(oc) + "</a:buClr>" : "") + (own.z ? '<a:buSzPct val="' + own.z * 1000 + '"/>' : "") + (own.n ? '<a:buAutoNum type="' + autoNum(own.n) + '"' + (own.at ? ' startAt="' + own.at + '"' : "") + "/>" : '<a:buFont typeface="Arial"/><a:buChar char="' + esc(own.s) + '"/>'); }
        if (((prev === "b" || prev === "n") && r !== prev) || r === "go") before = Math.max(before, 0.5 * sz);
        if (r === "by") before = Math.max(before, 0.3 * sz);
        prev = r;
        if (pf.lh != null) lh = pf.lh; if (pf.sb != null) before = pf.sb; if (pf.sa != null) after = pf.sa;
        var ppr = '<a:pPr marL="' + emu(marL) + '" indent="' + emu(ind) + '"' + (own && p.lv ? ' lvl="' + p.lv + '"' : "") + ' algn="' + pal + '"><a:lnSpc><a:spcPct val="' + Math.round(lh / 1.2 * 100000) + '"/></a:lnSpc><a:spcBef><a:spcPts val="' + Math.round(before * 100) + '"/></a:spcBef><a:spcAft><a:spcPts val="' + Math.round(after * 100) + '"/></a:spcAft>' + bu + "</a:pPr>";
        var runs = (p.runs && p.runs.length ? p.runs : [{ t: p.t || "" }]).filter(function (x) { return x.t; }).map(function (x) {
          var cs = caseOf(x, f), t = cs === "title" && !/^@@\w+@@$/.test(x.t) ? each(x.t) : x.t;
          var pr = rPr("rPr", { sz: x.sz || sz, b: x.b != null ? !!x.b : r === "h" ? false : bold, i: x.i != null ? !!x.i : !!f.i, u: x.u != null ? !!x.u : !!f.u, s: x.s != null ? !!x.s : !!f.s,
            sup: x.sup || f.va === "sup", sub: x.sub || f.va === "sub", cap: cs === "upper", spc: x.ls != null ? x.ls : f.ls, c: x.c ? wink(x.c) : pc, a: a, hl: ink(x.hl) || hl, font: x.f || pfc, ln: tLn, fill: tFill, fx: tFx, web: x.web });
          if (x.dt) { var lg9 = { fr: "fr-FR", es: "es-ES" }[((typeof PORTAL !== "undefined" && PORTAL.shell && PORTAL.shell.lang) || { now: String }).now()] || "en-GB"; return '<a:fld id="{5B1C2E9A-7D34-4A60-8F21-6C0E9D3B7A52}" type="datetime3">' + pr.replace('lang="en-US"', 'lang="' + lg9 + '"') + "<a:t>" + esc(t) + "</a:t></a:fld>"; }      // the footer's day (step PS1): the format's own date, as it is on the day it is opened
          return t.split("\n").map(function (bit) { return bit ? "<a:r>" + pr + "<a:t>" + esc(bit) + "</a:t></a:r>" : ""; }).join("<a:br>" + pr + "</a:br>");      // a line break kept inside its paragraph
        }).join("");
        return "<a:p>" + ppr + runs + rPr("endParaRPr", { sz: pf.pt && !p.t ? pf.pt : sz, font: pfc }) + "</a:p>";
      });
      return '<p:txBody><a:bodyPr wrap="' + (f.wrap === "none" ? "none" : "square") + '" lIns="' + emu(pad[3]) + '" tIns="' + emu(pad[0]) + '" rIns="' + emu(pad[1]) + '" bIns="' + emu(pad[2]) + '" rtlCol="0" anchor="' + an + '"' + (f.dir === "v90" ? ' vert="vert"' : f.dir === "v270" ? ' vert="vert270"' : f.dir === "stk" ? ' vert="wordArtVert"' : "") + (f.cols >= 2 ? ' numCol="' + f.cols + '" spcCol="' + emu(f.cgap != null ? f.cgap : 0.3) + '"' : "") + ">" +
        (WARP[f.warp] ? '<a:prstTxWarp prst="' + WARP[f.warp] + '"><a:avLst/></a:prstTxWarp>' : "") +      // words on a curve (round step R6d)
        (f.fit === "shrink" ? "<a:normAutofit/>" : f.fit === "grow" ? "<a:spAutoFit/>" : "<a:noAutofit/>") + "</a:bodyPr><a:lstStyle/>" + (paras.join("") || '<a:p><a:endParaRPr lang="en-US"/></a:p>') + "</p:txBody>";
    }
    // how a list's numbers are written, by the format's own names (step OP1)
    function autoNum(how) { var a = /[1aAiI]/.exec(how)[0]; return { "1": "arabic", a: "alphaLc", A: "alphaUc", i: "romanLc", I: "romanUc" }[a] + (how.charAt(0) === "(" ? "ParenBoth" : /\)$/.test(how) ? "ParenR" : /\.$/.test(how) || a !== "1" ? "Period" : "Plain"); }
    var EMPTY = '<p:txBody><a:bodyPr rtlCol="0" anchor="ctr"/><a:lstStyle/><a:p><a:endParaRPr lang="en-US"/></a:p></p:txBody>';
    // a shape's head; `ph`: the layout's placeholder it is (a slide's title, step S10b: a real title for a presentation program's outline)
    function sp(q, inner, txBox, ph) { var f = q.f || {}, id = wrote(q, counter.next()); return '<p:sp><p:nvSpPr><p:cNvPr id="' + id + '" name="' + esc(q.nm || (NAMES[q.k] || "Shape") + " " + id) + '"/>' + (ph ? '<p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph ' + ph + "/></p:nvPr>" : "<p:cNvSpPr" + (txBox ? ' txBox="1"' : "") + "/><p:nvPr/>") + "</p:nvSpPr><p:spPr>" + xfrm(q) + inner + effects(f) + "</p:spPr>"; }
    function words(q, s, d, ph) { var f = q.f || {}; return sp(q, geom(q, f) + fill(f) + line(f), !(ink(f.fill) || ink(f.ln)), ph) + body(q, s.paras.map(function (p) { return s.app ? { t: app(p.t) } : p; }), d) + "</p:sp>"; }
    // the page number (a slide of one's own, step S10b; `o.num`: { page, pages } as the screen counts them): the presentation format's own number of the
    // slide, as a field, with the words round it where it reads "Page 3" or "3 of 8", in the theme's small size, its colour and place
    function num(q) {
      var f = q.f || {}, st = q.start && !o.num.count ? q.start - 1 : 0, p = (o.num.page || 1) + st, all = (o.num.pages || p) + st, al = { center: "ctr", right: "r" }[f.al] || "l";
      var pr = rPr("rPr", { sz: f.pt || L.sizes.small, b: f.fw ? f.fw >= 600 : !!f.b, i: !!f.i, c: wink(f.c, "grey"), a: alphaOf(f), font: f.font || FF.body });
      var run = function (t) { return "<a:r>" + pr + "<a:t>" + esc(t) + "</a:t></a:r>"; }, fld = '<a:fld id="{8D2A8B6C-4F3E-4C1B-9E55-3A1F2B7C9D40}" type="slidenum">' + pr + "<a:t>" + p + "</a:t></a:fld>";
      return sp(q, geom(q, f) + fill(f) + line(f), !(ink(f.fill) || ink(f.ln))) + '<p:txBody><a:bodyPr wrap="none" lIns="0" tIns="0" rIns="0" bIns="0" rtlCol="0" anchor="ctr"><a:noAutofit/></a:bodyPr><a:lstStyle/><a:p><a:pPr algn="' + al + '"/>' +
        (q.reads === "page" ? run("Page ") + fld : q.reads === "nof" ? fld + run(" of " + all) : fld) + "</a:p></p:txBody></p:sp>";
    }
    // a note under a thing (a slide's own, as a tile had under it): one line in the small size, the quiet colour, under its box
    function memoOf(q) { return { k: "text", g: q.g, x: q.x, y: q.y + q.h, w: q.w, h: Math.max(0.12, L.sizes.small * 1.4 / 72) }; }
    function memo(q) { return words(memoOf(q), { paras: [{ t: q.memo }] }, { c: "grey", pt: L.sizes.small, pad: 0 }); }
    function shape(q, pp, tried) {
      var f = q.f || {};
      // a shape with a count (plan steps SH9 and SH11; observation 172: "In a file: a group of ordinary shapes"): its parts as plain
      // editable shapes, each with its words, in one group; turned or flipped it is written whole, as one freeform with its words
      var mp = !q.mp && C.own && C.own.parts ? C.own.parts(q) : null;
      if (mp) return Promise.all(mp.map(function (x) { x.mp = 1; return Promise.resolve(shape(x)); })).then(function (xs) { return one(q, xs.join("")); });
      if (LINES[q.p]) {
        // a line that bends takes its way (step S6c): one bend is a presentation program's connector of one bend; one that runs down first is
        // a presentation program's connector (which runs across first) turned a quarter in a box as wide as this one is high, flipped so that
        // its start stands where the line's does
        // (round step R9) its parts by its way: two to five, the connector of that many parts; where it bends as the connector's own
        // adjustments, each a part of the line's width or height from its start (a bend may lie beyond the line's box)
        var id = wrote(q, counter.next()), way = LINESN[q.p] ? q.way || "" : "", down = way.charAt(0) === "v", nb = !LINESN[q.p] ? 0 : way === "hv" || way === "vh" ? 0 : way === "h4" || way === "v4" ? 2 : way === "h5" || way === "v5" ? 3 : 1, prst = LINESN[q.p] ? LINESN[q.p][nb] : LINES[q.p];
        var bn = nb && Array.isArray(q.bend) && q.bend.length === nb ? q.bend : null, lq = q, av = null;
        if (bn || nb > 1) {
          var LEAST = 0.01, ww = bn && q.w < LEAST ? LEAST : q.w, hh = bn && q.h < LEAST ? LEAST : q.h; av = {};      // a bend beside a line with no width (or height) needs a little of it to be said as a part of it
          if (ww !== q.w || hh !== q.h) lq = Object.assign({}, q, { w: ww, h: hh });
          for (var bi = 0; bi < nb; bi++) { var ext = ((bi % 2 === 0) !== down) ? ww : hh; av["adj" + (bi + 1)] = bn ? Math.max(-2000000000, Math.min(2000000000, Math.round(bn[bi] / Math.max(LEAST, ext) * 100000))) : 50000; }
        }
        var bx = down ? { x: lq.x + lq.w / 2 - lq.h / 2, y: lq.y + lq.h / 2 - lq.w / 2, w: lq.h, h: lq.w } : lq, tq = down ? { rot: ((q.rot || 0) + 90) % 360, fh: q.fv, fv: !q.fh } : q, c2 = cxn(q);
        return '<p:cxnSp><p:nvCxnSpPr><p:cNvPr id="' + id + '" name="' + esc(q.nm || (q.p === "elbow" ? "Elbow connector " : q.p === "curve" ? "Curved connector " : q.p === "arrow" ? "Arrow " : "Line ") + id) + '"/>' + (c2 ? "<p:cNvCxnSpPr>" + c2 + "</p:cNvCxnSpPr>" : "<p:cNvCxnSpPr/>") + "<p:nvPr/></p:nvCxnSpPr><p:spPr>" + xfrm(tq, bx) + geom(q, f, prst, av) + line(f, q) + effects(f) + "</p:spPr></p:cxnSp>";
      }
      // a shape by rule (plan step SH6; the owner's observation 172: "in a file the format's own preset where one matches, else an editable
      // freeform"): the canvas says which (`own.file`: a preset where its dials land on one; a shape a line is joined to stays a freeform,
      // so the line holds on at the same place). The hand-drawn look: its outline as a freeform moved by the canvas's one rule (`hand`).
      // A freeform written so carries the shape's own connection sites, in the canvas's order
      var ownX = "", gq = q;                                           // `gq`: the form the file holds; the thing itself stays as it is (a line's end names it)
      if (C.own && C.own.has(q.p) || (f.hw > 0 && C.hand && q.p !== "free")) {
        var q0 = q, cv2 = C.own && C.own.has(q.p) ? C.own.file(q, !!(q.id && held[keyOf(q)]) || f.hw > 0) : null;
        if (f.hw > 0 && C.hand) { var hq = cv2 || q, hd = C.hand({ paths: C.geom(hq.p, q.w * 72, q.h * 72, { av: hq.av, fp: hq.fp, fq: hq.fq }).filter(function (x) { return x[1]; }).map(function (x) { return x[0]; }), w: q.w * 72, h: q.h * 72, amount: f.hw, seed: f.hs || 0 }); if (hd) cv2 = { p: "free", fp: hd.fp }; }
        if (cv2) {
          gq = Object.assign({}, q, cv2); if (!cv2.av) delete gq.av; if (cv2.p === "free" && !cv2.fq) delete gq.fq;
          if (cv2.p === "free") { var gd = "", cx = ""; C.sites(q0).forEach(function (st, i) { var a = st.out[0] > 0 ? 0 : st.out[0] < 0 ? 10800000 : st.out[1] < 0 ? 16200000 : 5400000; gd += '<a:gd name="sx' + i + '" fmla="*/ w ' + Math.round(st.x * 100000) + ' 100000"/><a:gd name="sy' + i + '" fmla="*/ h ' + Math.round(st.y * 100000) + ' 100000"/>'; cx += '<a:cxn ang="' + a + '"><a:pos x="sx' + i + '" y="sy' + i + '"/></a:cxn>'; });
            ownX = "<a:custGeom><a:avLst/><a:gdLst>" + gd + "</a:gdLst><a:ahLst/><a:cxnLst>" + cx + '</a:cxnLst><a:rect l="0" t="0" r="r" b="b"/><a:pathLst>' + freePaths(gq) + "</a:pathLst></a:custGeom>"; }
        }
      }
      var said = q.paras ? q.paras.map(function (p) { return p.t; }).join("\n") : q.t || "";
      // a picture or a texture as its fill (round step R11): written once, then the shape
      var fsrc = f.fk === "pic" ? (f.fpic && (typeof f.fpic.src === "string" ? f.fpic.src : (files.spics || [])[f.fpic.p])) : f.fk === "tex" && C.texture ? C.texture(f.tex, ink(f.fill)).url : "";
      if (fsrc && !pp && !tried) return picture(fsrc).then(function (p1) { return shape(q, p1 || null, true); });
      // a free form (round step R14): one custom geometry, its runs the sub-paths of one path, so a run inside another is a hole
      var gx = ownX ? ownX : q.p === "free" ? "<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/>" + (q.id && held[keyOf(q)] ? SITES4 : "<a:cxnLst/>") + '<a:rect l="0" t="0" r="r" b="b"/><a:pathLst>' + freePaths(q) + "</a:pathLst></a:custGeom>" : geom(q, f, gq.p, gq.av);
      var out = sp(q, gx + fill(f, q, pp) + line(f)) + (said ? body({ f: Object.assign({ al: "center", an: "m" }, f) }, said.split("\n").map(function (t) { return { t: t }; }), { c: "dark", lh: 1.15 }) : EMPTY) + "</p:sp>";
      return f.fk === "bg" ? out.replace(/^<p:sp>/, '<p:sp useBgFill="1">') : out;
    }
    function path(cmds, solid, both) {                              // an icon's drawing on its 24 by 24 grid, in hundredths (a line's, or a filled mark's; `both`: the icon holds the two, so a filled mark is not outlined)
      var pt = function (x, y) { return '<a:pt x="' + Math.round(x * 100) + '" y="' + Math.round(y * 100) + '"/>'; };
      return '<a:path w="2400" h="2400"' + (solid ? (both ? ' stroke="0"' : "") : ' fill="none"') + ">" + cmds.map(function (c) { return c[0] === "M" ? "<a:moveTo>" + pt(c[1], c[2]) + "</a:moveTo>" : c[0] === "L" ? "<a:lnTo>" + pt(c[1], c[2]) + "</a:lnTo>" : c[0] === "C" ? "<a:cubicBezTo>" + pt(c[1], c[2]) + pt(c[3], c[4]) + pt(c[5], c[6]) + "</a:cubicBezTo>" : c[0] === "Z" ? "<a:close/>" : ""; }).join("") + "</a:path>";
    }
    function icon(q) {
      var f = q.f || {}, side = Math.min(q.w, q.h), box = { x: q.x + (q.w - side) / 2, y: q.y + (q.h - side) / 2, w: side, h: side }, c = wink(f.c || f.fill, "dark");
      // an icon of the one picker (templates/icons.js, step S11c): its static shapes as one editable freeform at its weight and colour,
      // standing still (an animation has no twin in a slide's shapes: decision 324)
      var I = PORTAL.icons, wt = q.iw != null ? q.iw : I ? I.W0 : 1.5;
      var solid = !!(I && I.filled && I.filled(q.ic));             // a brand mark is its fill, with no line (observation 62)
      var dn = I ? (I.drawn ? I.drawn(q.ic) : I.paths(q.ic).map(function (d) { return { d: d, fill: solid }; })) : [], both = !solid && dn.some(function (x) { return x.fill; });      // an icon of one's own may hold both (round step R16)
      var paths = dn.map(function (x) { return path(parsePath(x.d), x.fill, both); }).join(""); if (!paths || !c) { left.push("icon"); return ""; }
      var id = wrote(q, counter.next());
      return '<p:sp><p:nvSpPr><p:cNvPr id="' + id + '" name="' + esc(q.nm || "Icon " + id) + '" descr="' + esc((I && I.label(q.ic)) || q.ic) + '"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>' + xfrm(q, box) +
        "<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/>" + (q.id && held[keyOf(q)] ? SITES4 : "<a:cxnLst/>") + '<a:rect l="0" t="0" r="r" b="b"/><a:pathLst>' + paths + "</a:pathLst></a:custGeom>" + (solid ? "<a:solidFill>" + srgb(c, alphaOf(f)) + "</a:solidFill><a:ln><a:noFill/></a:ln>" : (both ? "<a:solidFill>" + srgb(c, alphaOf(f)) + "</a:solidFill>" : "<a:noFill/>") +
        '<a:ln w="' + Math.round(side * 72 * wt / 24 * 12700) + '" cap="rnd"><a:solidFill>' + srgb(c, alphaOf(f)) + "</a:solidFill><a:round/></a:ln>") + effects(f) + "</p:spPr>" + EMPTY + "</p:sp>";
    }
    // a picture: filled (cut to its box), fitted, or cropped as chosen; a logo always fitted in its box, with its proportions
    function pic(q, src) {
      var f = q.f || {}, logo = q.k === "logo", fit = logo ? "fit" : q.fit || "fill";
      return picture(src, logo).then(function (p) {
        if (!p) { left.push(q.k); return ""; }
        var id = wrote(q, counter.next()), box = q, crop = "", A = q.w / q.h, I = p.w / p.h, k, cut;
        if (fit === "fit") { k = Math.min(q.w / p.w, q.h / p.h); box = { x: q.x + (q.w - p.w * k) / 2, y: q.y + (q.h - p.h * k) / 2, w: p.w * k, h: p.h * k }; }
        else if (fit === "crop" && q.crop) crop = '<a:srcRect l="' + Math.round(q.crop[0] * 100000) + '" t="' + Math.round(q.crop[1] * 100000) + '" r="' + Math.round(q.crop[2] * 100000) + '" b="' + Math.round(q.crop[3] * 100000) + '"/>';
        else { cut = Math.round((I > A ? (1 - A / I) : (1 - I / A)) / 2 * 100000); if (cut > 0) crop = I > A ? '<a:srcRect l="' + cut + '" r="' + cut + '"/>' : '<a:srcRect t="' + cut + '" b="' + cut + '"/>'; }
        var a = alphaOf(f), say = logo ? (PORTAL.company || {}).name || "" : q.alt || "";
        return '<p:pic><p:nvPicPr><p:cNvPr id="' + id + '" name="' + esc(q.nm || (NAMES[q.k] || "Picture") + " " + id) + '"' + (say ? ' descr="' + esc(say) + '"' : "") + '/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="' + p.rid + '">' +
          (a < 0.995 ? '<a:alphaModFix amt="' + Math.round(a * 100000) + '"/>' : "") + "</a:blip>" + crop + '<a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>' + xfrm(q, box) + (q.wn ? winGeom(q, box) : geom(box, f)) + (logo ? "" : ink(f.ln) ? line(f) : "") + effects(f) + "</p:spPr></p:pic>";
      });
    }
    // a live object in a window (plan step SH8): its still picture cut to the window's form; what shows through, moved and drawn larger
    // (`wo`), the part of the picture in view (a part beyond the picture is a negative crop, which the format takes as room round it)
    function winStill(p, q) { if (!q.wn) return p; p.wn = q.wn; var c = winCrop(q.wo); if (c) { p.fit = "crop"; p.crop = c; } return p; }
    function winCrop(wo) {
      var m = C.win && C.win.move(wo); if (!m) return null; var r = function (v) { return Math.round(v * 100000) / 100000; };
      return [r(0.5 - (0.5 + m[0]) / m[2]), r(0.5 - (0.5 + m[1]) / m[2]), r(0.5 - (0.5 - m[0]) / m[2]), r(0.5 - (0.5 - m[1]) / m[2])];
    }
    // a table (plan step S13a; the owner's observation 12): the presentation format's own table, in a graphic frame. Its columns at the widths the
    // slide draws them (PORTAL.canvas.tcols), each row at its height (the caller's measure of the slide as it is drawn, `o.rows(q)`,
    // in inches; else the height it keeps; else one line of its words), a merged cell as gridSpan and rowSpan with hMerge and vMerge on
    // the cells under it; each cell its words (its runs, a line break, a figure standing right with its column's heading), its padding
    // as the cell's margins. Its look (plan step S13b; decision 486) is written as the cells' own properties, never a named table style,
    // so the file looks the same in any program: what the canvas's one rule says each cell and each line shows (PORTAL.canvas.tlook:
    // the table's style and its switches, and what a cell set by hand) is the cell's fill (one colour, or two as a gradient down), its
    // four lines (colour, width, dash; none written as none), its anchor, its alignment, its line spacing and its runs' properties
    // (family, size, weight, italic, underline, strikethrough, colour, highlight, capitals). The switches go along as the table's own
    // (firstRow, firstCol, lastRow, lastCol, bandRow, bandCol). A table's rounded corners and its shadow have no twin in a presentation program's
    // table: it is written square, without them. Since plan step S13c a cell is written as it shows (PORTAL.canvas.tsay): a figure
    // as its format writes it, a total worked out in the total row, each as plain words; a column's colour scale is its cells' fills
    // (the one rule's: `tlook`), its data bars have no twin and are left out; a cell's margins are the table's own (`cpad`), its
    // words' direction the presentation format's own (`vert`), a list in a cell one paragraph a line with the presentation format's own bullets or numbers;
    // words a table shrank to fit are written at the size the slide drew them (`o.fits(q)`: by cell, how much smaller)
    // Since plan step N15a a table is written with the rows its filters show (PORTAL.canvas.tview: the one rule's, its bands and its
    // total following them); a row's measure and a cell's fit are read by the place the row has in the table (`of`)
    // Since plan step N15b a date, a short figure, a figure in brackets and a column's own currency are plain words as `tsay` writes
    // them; a figure below zero in red is its run's colour; a cell a rule lights (above, below, between, words, top or bottom, the
    // values met twice) is its cell's fill (`tlook`); an arrow or a dot by value is a character (▲ ▼ ▶ ●) in its colour before the
    // words; a small line or bars of the row's figures in a cell have no twin in a presentation program's table and are left out
    function table(q) {
      var q0 = q, OF;
      // a table linked to a data set (step N15d) is written with what the data set holds now, as the slide shows it
      if (q0.ln && C.tlink) { var LK = typeof PORTAL !== "undefined" && PORTAL.shell && PORTAL.shell.pages, LC = null; try { LC = LK && typeof LK.linked === "function" ? LK.linked(q0.ln.s) : null; } catch (x) { LC = null; } if (LC && C.thash(LC) !== q0.ln.h) q0 = C.tlink(q0, LC); } if (C.troom) q0 = C.troom(q0);      // (an answer that grew: step FN2)
      q = C.tview ? C.tview(q0) : q0; if (C.tspilt) C.tspilt(q); OF = q.of || (q0.rows || []).map(function (r, i) { return i; });
      var f = q.f || {}, R = q.rows || [], W = C.tcols(q), cov = C.tcover(q), cp = q.cpad || [0.05, 0.08, 0.05, 0.08], pt0 = f.pt || L.sizes.body, face = f.font || FF.body, al = alphaOf(f);
      var TL = C.tlook(q, P, gd ? gd.a : ""), meas = typeof o.rows === "function" ? o.rows(q0) : null, one = pt0 * 1.2 / 72 + cp[0] + cp[2];
      var SAY = C.tsay(q), FIT = (typeof o.fits === "function" && o.fits(q0)) || {}, acc = ink("brand") || ink("strong");
      var H = R.map(function (r, i) { return Math.max(0.01, meas && meas[OF[i]] > 0 ? meas[OF[i]] : q.rh && q.rh[i] > 0 ? q.rh[i] : one); });
      var figs = (R[0] || []).map(function (c0, ci) { var bd = R.slice(q.head ? 1 : 0); return bd.length > 0 && bd.every(function (r) { return r[ci].r === "v" || !r[ci].t; }) && bd.some(function (r) { return r[ci].r === "v"; }); });
      // a side of a cell: the line the slide draws there (its colour at its strength, its width in points, its dash), or none
      function side(tag, ln) {
        if (!ln) return "<a:" + tag + ' w="0"><a:noFill/></a:' + tag + ">";
        return "<a:" + tag + ' w="' + Math.max(1, Math.round(ln.w * 12700)) + '" cap="flat" cmpd="sng" algn="ctr"><a:solidFill>' + srgb(ln.c, ln.a * al) + '</a:solidFill><a:prstDash val="' + (ln.d === "dash" ? "dash" : ln.d === "dot" ? "sysDot" : "solid") + '"/><a:round/></a:' + tag + ">";
      }
      function cellXml(ri, ci) {
        var at = cov[ri][ci], A = R[at[0]][at[1]], own = at[0] === ri && at[1] === ci, cs = A.cs || 1, rs = A.rs || 1, K = TL.cell[at[0]][at[1]], cf = A.f || {}, head = K.part === "head";
        var says = SAY[at[0]][at[1]], shown = says.t !== (A.t || ""), right = A.r === "v" || (head && figs[at[1]]) || !!says.total, kf = +FIT[OF[at[0]] + "," + at[1]] || 1;
        var attrs = (ci === at[1] && cs > 1 ? ' gridSpan="' + cs + '"' : "") + (ri === at[0] && rs > 1 ? ' rowSpan="' + rs + '"' : "") + (ci > at[1] ? ' hMerge="1"' : "") + (ri > at[0] ? ' vMerge="1"' : "");
        var sz0 = (cf.pt || pt0) * kf, fam = cf.font || face, bold = cf.fw ? cf.fw >= 600 : cf.b != null ? !!cf.b : K.bold, hl = ink(cf.hl);
        var end = rPr("endParaRPr", { sz: sz0, font: fam }), lst = cf.list === "bullet" || cf.list === "number" ? cf.list : "";
        // its words: what it shows where that is not what it keeps (a figure written by its format, a total), in the look of its first words
        var src = shown ? [Object.assign({}, A.runs && A.runs[0] ? A.runs[0] : {}, { t: says.lr ? says.lr[0] + "\t" + says.lr[1] : says.t })] : A.runs && A.runs.length ? A.runs : [{ t: A.t || "" }];
        // step N15b: a figure below zero in red is the run's own colour; an arrow or a dot by value a character before the words, in its colour
        var red = says.red ? TL.ink(at[0], at[1], P.bad ? "bad" : "strong") : "";
        var prOf = function (x, c1) { return rPr("rPr", { sz: x.sz ? x.sz * kf : sz0, b: x.b != null ? !!x.b : bold, i: x.i != null ? !!x.i : !!cf.i, u: x.u != null ? !!x.u : !!cf.u, s: x.s != null ? !!x.s : !!cf.s, sup: x.sup, sub: x.sub, cap: caseOf(x, cf) === "upper", c: c1 || red || TL.ink(at[0], at[1], x.c), a: al, hl: ink(x.hl) || hl, font: x.f || fam }); };
        var icon1 = own && K.icon ? "<a:r>" + prOf({}, K.icon.c) + "<a:t>" + ({ up: "\u25B2", down: "\u25BC", flat: "\u25B6", dot: "\u25CF", ok: "\u2713", near: "\u25C6", behind: "\u25B2" }[K.icon.s] || "") + " </a:t></a:r>" : "";
        var lettered = function (x, t) { return caseOf(x, cf) === "title" ? each(t) : t; };
        var algn = { left: "l", center: "ctr", right: "r" }[cf.al] || (right ? "r" : "l"), lnSpc = cf.lh ? '<a:lnSpc><a:spcPct val="' + Math.round(cf.lh / 1.2 * 100000) + '"/></a:lnSpc>' : "", paras;
        // step TE3b: words that stand in are the paragraph's margin; accounting's figure stands at a tab of its own at the cell's right edge, less the room of a bracket it has not
        var into = cf.ind ? cf.ind * 0.9 * sz0 / 72 : 0, wide = 0, k4; for (k4 = at[1]; k4 < at[1] + cs; k4++) wide += W[k4];
        var inset = into ? (algn === "r" ? ' marR="' : ' marL="') + emu(into) + '"' : "", tab = says.lr ? '<a:tabLst><a:tab pos="' + emu(Math.max(0.1, wide - cp[1] - cp[3] - (says.lr[2] ? 0.34 * sz0 / 72 : 0) - 0.005)) + '" algn="r"/></a:tabLst>' : ""; if (says.lr) algn = "l";
        if (own && lst && src.some(function (x) { return x.t; })) {       // a list: one paragraph a line, with the presentation format's own bullet or number
          var em = sz0 / 72, lines = [[]];
          src.forEach(function (x) { x.t.split("\n").forEach(function (bit, k2) { if (k2) lines.push([]); if (bit) lines[lines.length - 1].push("<a:r>" + prOf(x) + "<a:t>" + esc(lettered(x, bit)) + "</a:t></a:r>"); }); });
          var bu = (lst === "bullet" && acc ? "<a:buClr>" + srgb(acc) + "</a:buClr>" : "") + (lst === "bullet" ? '<a:buFont typeface="Arial"/><a:buChar char="•"/>' : '<a:buAutoNum type="arabicPeriod"/>');
          paras = lines.map(function (ln) { return '<a:p><a:pPr marL="' + emu((lst === "number" ? 1.7 : 1.15) * em) + '" indent="' + emu(-(lst === "number" ? 1.7 : 0.95) * em) + '" algn="' + algn + '">' + lnSpc + bu + "</a:pPr>" + ln.join("") + end + "</a:p>"; }).join("");
        } else {
          var runs = own ? src.filter(function (x) { return x.t; }).map(function (x) { var pr = prOf(x); return lettered(x, x.t).split("\n").map(function (bit) { return bit ? "<a:r>" + pr + "<a:t>" + esc(bit) + "</a:t></a:r>" : ""; }).join("<a:br>" + pr + "</a:br>"); }).join("") : "";
          // how a total is made, a quiet word before its figure where the cell has room for both on one line (step R-Total-2)
          var hw = own && says.how && !cf.dir && PORTAL.howmade ? PORTAL.howmade.fit(says.how, ((wide - cp[1] - cp[3] - into) * 72 / sz0 - says.t.length * 0.62 - 0.4) / 0.78) : "", hx = hw ? "<a:r>" + prOf({ sz: (cf.pt || pt0) * 0.78, b: 0, i: 0, u: 0, s: 0 }) + "<a:t>" + esc(algn === "l" && !says.lr ? "  " + hw : hw + "  ") + "</a:t></a:r>" : ""; runs = !hw ? runs : says.lr ? runs.replace("\t", function (t) { return t + "</a:t></a:r>" + hx.replace("  </a:t>", "</a:t>") + "<a:r>" + prOf(src[0]) + "<a:t>  "; }) : algn === "l" ? runs + hx : hx + runs;      // (accounting: between its sign and its figure)
          paras = '<a:p><a:pPr' + inset + ' algn="' + algn + '"' + (lnSpc || tab ? ">" + lnSpc + tab + "</a:pPr>" : "/>") + icon1 + runs + end + "</a:p>";
        }
        var fl = !K.fill ? "<a:noFill/>" : !K.fill2 ? "<a:solidFill>" + srgb(K.fill.c, K.fill.a * al) + "</a:solidFill>"
          : '<a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0">' + srgb(K.fill.c, K.fill.a * al) + '</a:gs><a:gs pos="100000">' + srgb(K.fill2.c, K.fill2.a * al) + '</a:gs></a:gsLst><a:lin ang="5400000" scaled="0"/></a:gradFill>';
        return "<a:tc" + attrs + "><a:txBody><a:bodyPr/><a:lstStyle/>" + paras + "</a:txBody>" +
          '<a:tcPr marL="' + emu(cp[3]) + '" marR="' + emu(cp[1]) + '" marT="' + emu(cp[0]) + '" marB="' + emu(cp[2]) + '" anchor="' + ({ t: "t", b: "b" }[cf.an] || "ctr") + '"' + (cf.dir === "v90" || cf.dir === "d45" ? ' vert="vert"' : cf.dir === "v270" || cf.dir === "u45" ? ' vert="vert270"' : "") + ">" +
          side("lnL", TL.v[ri][ci]) + side("lnR", TL.v[ri][ci + 1]) + side("lnT", TL.h[ri][ci]) + side("lnB", TL.h[ri + 1][ci]) + fl + "</a:tcPr></a:tc>";
      }
      var id = wrote(q0, counter.next()), hsum = H.reduce(function (a0, v) { return a0 + v; }, 0);
      return '<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="' + id + '" name="' + esc(q.nm || "Table " + id) + '"/><p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr><p:nvPr/></p:nvGraphicFramePr>' +
        '<p:xfrm><a:off x="' + emu(q.x) + '" y="' + emu(q.y) + '"/><a:ext cx="' + emu(q.w) + '" cy="' + emu(hsum) + '"/></p:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl>' +
        "<a:tblPr" + (q.head ? ' firstRow="1"' : "") + (q.fcol ? ' firstCol="1"' : "") + (q.total ? ' lastRow="1"' : "") + (q.lcol ? ' lastCol="1"' : "") + (q.band ? ' bandRow="1"' : "") + (q.bcol ? ' bandCol="1"' : "") + "/><a:tblGrid>" + W.map(function (w) { return '<a:gridCol w="' + emu(w) + '"/>'; }).join("") + "</a:tblGrid>" +
        R.map(function (r, ri) { return '<a:tr h="' + emu(H[ri]) + '">' + r.map(function (c0, ci) { return cellXml(ri, ci); }).join("") + "</a:tr>"; }).join("") +
        "</a:tbl></a:graphicData></a:graphic></p:graphicFrame>";
    }
    // a title or a subtitle as large as the slide writes it (the canvas's one rule, step FX27), with room for a reader's wider font (`o.title`:
    // the cover's own words, where what is written is a place they are put into)
    function headAt(q, s, near) {
      var t = s.paras[0].t, h = C.headFit(q, /^@@TITLE@@$/.test(t) ? o.title || "" : t, { look: L, near: near, slack: 1.2 }); if (h.k >= 1) return q;
      return Object.assign({}, q, { h: h.h || q.h, f: Object.assign({}, q.f || {}, { pt: Math.round(((q.f || {}).pt || L.sizes[q.k]) * h.k * 100) / 100 }) });
    }
    (Array.isArray(list) ? list : []).forEach(function (q) {
      if (!q || typeof q !== "object" || q.hide) return;
      var x = "", s, src;
      if (q.k === "title" || q.k === "subtitle") { s = C.says(q, o); if (s && s.paras[0].t) x = words(headAt(q, s, list), s, { pt: L.sizes[q.k], face: FF.head, c: q.k === "title" ? "strong" : "grey", an: "m", pad: 0, lh: 1.12 }, o.ph && o.ph[q.k]); }
      else if (q.k === "text") { s = C.says(q, o); if (s) x = words(q, s, { c: "dark" }); }
      else if (q.k === "shape") x = shape(q);
      else if (q.k === "icon") x = icon(q);
      else if (q.k === "logo") { src = typeof q.src === "string" && q.src ? q.src : q.lg >= 0 ? (files.logos || [])[q.lg] : ""; if (/^data:image\//.test(src || "")) x = pic(q, src); }      // a slide's own file for it (step N13), else the theme's by its place
      // a live object (step N13): a presentation file runs nothing, so it is the still picture of its first frame, at its place and size
      else if (q.k === "html") { src = typeof o.still === "function" ? o.still(q) : C.htmlStill ? C.htmlStill(q) : ""; if (/^data:image\//.test(src || "")) x = pic(winStill({ id: q.id, k: "pic", x: q.x, y: q.y, w: q.w, h: q.h, fit: "fill", alt: q.nm || "" }, q), src); else left.push("html"); }
      else if (q.k === "pic") { src = typeof q.src === "string" ? q.src : (files.spics || [])[q.p]; if (/^data:image\//.test(src || "")) x = pic(q, src); else left.push("pic"); }
      else if (q.k === "box") { var f = q.f || {}; if (ink(f.fill) || ink(f.ln)) x = sp(q, geom(q, f) + fill(f) + line(f)) + EMPTY + "</p:sp>"; }
      else if (q.k === "num") { if (o.num) x = num(q); }                 // a page's number on a slide of one's own (the deck's own pages: present.js, planNum)
      else if (q.k === "table" && Array.isArray(q.rows) && q.rows.length) x = table(q);      // the presentation format's own table (step S13a)
      else if (C.stepsHid && C.stepsHid(q)) return;                    // steps with no strip: nothing of them is drawn (step PS1)
      else if ((q.k === "chart" || q.k === "steps" || (q.k === "blk" && q.wn)) && typeof o.drawn === "function") {      // drawn as the page draws it (step S10b): its shapes, or itself as a picture, from the caller; a slide's step strip with its chips as the slide shows them (step S14b)
        x = Promise.resolve().then(function () { return o.drawn(q, counter); }).then(function (d) { if (!d || !d.xml) { left.push(q.k); return ""; } rels += d.rels || ""; (d.media || []).forEach(function (m) { media.push(m); }); return part[q.id] ? one(q, d.xml) : d.xml; }, function () { left.push(q.k); return ""; });
      }
      else if (q.k !== "main") left.push(q.k);                           // a live chart with no drawing given (written as the presentation format's own in step S14); a drawing of an uploaded slide stays in its file's own slide (`patch`)
      items.push({ q: q, x: x, solo: q.k === "table" });                 // a table stands by itself in the file: a presentation program groups no table
      if (q.memo && typeof q.memo === "string") { var mid = counter.at(), mx = memo(q); items.push({ q: memoOf(q), x: mx, of: q.of === "theme" ? "" : q.id, sid: mid }); }      // its note, under it (in its group); its id, taken as it is written, goes with its thing's
    });
    // the shapes a page draws for a live chart, as one group (step S14c: a click may name it, or show and hide it)
    function one(q, inner) {
      var gid = wrote(q, counter.next()), off = '<a:off x="' + emu(q.x) + '" y="' + emu(q.y) + '"/><a:ext cx="' + emu(q.w) + '" cy="' + emu(q.h) + '"/>';
      return '<p:grpSp><p:nvGrpSpPr><p:cNvPr id="' + gid + '" name="' + esc(q.nm || (NAMES[q.k] || "Group") + " " + gid) + '"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm>' + off + off.replace("<a:off", "<a:chOff").replace("<a:ext", "<a:chExt") + "</a:xfrm></p:grpSpPr>" + inner + "</p:grpSp>";
    }
    // what a click on a thing does, as a presentation program has it (plan step S14c; decision 605): a show, a hide and a show-or-hide are a presentation program's
    // own triggers, an interactive sequence started by a click on the thing (a Fade in, a Fade out, or both on its two clicks: a third
    // starts it again); a go to a slide the file holds is the thing's own hyperlink to that slide. A highlight, a step, a page of the
    // portal and a slide the file does not hold have no twin: left out, and counted (`clicks`). A thing in a group is clicked, shown and
    // hidden as its group (a presentation program animates no shape inside a group); a thing and its note together. `top`: each thing's ids as they
    // stand in the file (its group's where it is in one) -> { xml (the hyperlinks in), timing, rels, left }
    function clicks(xml, top) {
      var res = { xml: xml, timing: "", rels: "", left: 0 }; if (!acts.length && !rclicks.length && !ents.length) return res;
      function tops(ids) { var out = []; ids.forEach(function (id) { unitOf(id).forEach(function (x) { (top[x] || []).forEach(function (s) { if (out.indexOf(s) < 0) out.push(s); }); }); }); return out; }
      var kind = {}; xml.replace(/<p:(sp|pic|grpSp|graphicFrame|cxnSp)><p:nv\w+><p:cNvPr id="(\d+)"/g, function (m, k, id) { kind[id] = k; return m; });
      var cid = 1, used = {}, links = {}, seqs = "", built = [], said = {};
      // how many letters a text of the file says, all of it or the paragraph `pn` alone
      function lettersOf(spid, pn) {
        if (!said[spid]) { var at = xml.indexOf('<p:sp><p:nvSpPr><p:cNvPr id="' + spid + '"'), t = at < 0 ? "" : xml.slice(at, xml.indexOf("</p:sp>", at)); said[spid] = (t.match(/<a:p>[\s\S]*?<\/a:p>/g) || []).map(function (p) { return (p.match(/<a:t>[^<]*/g) || []).reduce(function (n, x) { return n + x.slice(5).replace(/&[^;]+;/g, "x").length; }, 0); }); }
        return pn == null ? said[spid].reduce(function (a, v) { return a + v; }, 0) : said[spid][pn] || 0;
      }
      function nid() { return ++cid; }
      var byPoint = {}, tgt0 = tgt;
      function tgt(spid) { return '<p:tgtEl><p:spTgt spid="' + spid + '"/></p:tgtEl>'; }
      function seen(spid) { if (built.indexOf(spid) < 0) built.push(spid); }
      // an emphasis on a click (plan step L2): the presentation format's own Grow/Shrink (preset 6), Spin (preset 8) and Fill Color (preset 1)
      function emph(f, first) {
        var spid = f[1], v = f[2]; seen(spid); var dur = String(Math.max(200, Math.round((f[3] || 0.8) * 1000))), bh = function (attr) { return '<p:cBhvr><p:cTn id="' + nid() + '" dur="' + dur + '" fill="hold"/>' + tgt(spid) + (attr ? '<p:attrNameLst><p:attrName>' + attr + "</p:attrName></p:attrNameLst>" : "") + "</p:cBhvr>"; };
        var pre = f[0] === "grow" ? 6 : f[0] === "spin" ? 8 : 1, inner = "";
        if (f[0] === "grow") inner = "<p:animScale>" + bh("") + '<p:by x="' + Math.round(v * 1000) + '" y="' + Math.round(v * 1000) + '"/></p:animScale>';
        else if (f[0] === "spin") inner = '<p:animRot by="' + Math.round(v * 60000) + '">' + bh("r") + "</p:animRot>";
        else inner = '<p:animClr clrSpc="rgb" dir="cw">' + bh("fillcolor") + '<p:to><a:srgbClr val="' + String(v || "#000000").replace("#", "").toUpperCase() + '"/></p:to></p:animClr><p:set>' + bh("fill.type") + '<p:to><p:strVal val="solid"/></p:to></p:set>';
        return '<p:par><p:cTn id="' + nid() + '" presetID="' + pre + '" presetClass="emph" presetSubtype="0" fill="hold" nodeType="' + (first ? "clickEffect" : "withEffect") + '"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>' + inner + "</p:childTnLst></p:cTn></p:par>";
      }
      function fade(spid, first, out) {                               // the presentation format's own Fade (preset 10), in or out, half a second
        seen(spid);
        var head = '<p:par><p:cTn id="' + nid() + '" presetID="10" presetClass="' + (out ? "exit" : "entr") + '" presetSubtype="0" fill="hold" grpId="0" nodeType="' + (first ? "clickEffect" : "withEffect") + '"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>';
        var vis = function (v, at) { return '<p:set><p:cBhvr><p:cTn id="' + nid() + '" dur="1" fill="hold"><p:stCondLst><p:cond delay="' + at + '"/></p:stCondLst></p:cTn>' + tgt(spid) + '<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="' + v + '"/></p:to></p:set>'; };
        var eff = function () { return '<p:animEffect transition="' + (out ? "out" : "in") + '" filter="fade"><p:cBhvr><p:cTn id="' + nid() + '" dur="500"/>' + tgt(spid) + "</p:cBhvr></p:animEffect>"; };
        return out ? head + eff() + vis("hidden", 499) + "</p:childTnLst></p:cTn></p:par>" : head + vis("visible", 0) + eff() + "</p:childTnLst></p:cTn></p:par>";
      }
      // an entrance or an exit of a step (plan step ST1), as the presentation format has it: Fade (preset 10), Fly In (2), Wipe (22, also an
      // outline drawn), Fade-zoom (53), letters one by one (a wipe iterated by letter), Split (16), Rise Up (42)
      function enterFx(f, spid, first, pn) {                          // `pn`: the paragraph of a text that comes point by point (step PS1), null its box
        seen(spid); if (pn !== undefined) byPoint[spid] = 1;
        var tgt = pn === undefined ? tgt0 : function (s1) { return '<p:tgtEl><p:spTgt spid="' + s1 + '">' + (pn === null ? "<p:bg/>" : '<p:txEl><p:pRg st="' + pn + '" end="' + pn + '"/></p:txEl>') + "</p:spTgt></p:tgtEl>"; };
        var PRE = { fade: 10, fly: 2, wipe: 22, zoom: 53, type: 22, split: 16, rise: 42, draw: 22 }, SUB = { l: 8, r: 2, t: 1, b: 4 }, DIR = { l: "left", r: "right", t: "up", b: "down" };
        var all = Math.max(100, Math.round(f.s * 1000)), dur = all, way = f.way, apart = 8333, side = way === "fly" || way === "wipe" ? f.side : "l", sub = way === "fly" || way === "wipe" || way === "type" || way === "draw" ? SUB[side] : way === "split" ? 37 : way === "zoom" ? 16 : 0;
        // letters one by one: each begins a little after the one before it, and the last has come when the way's own length is over (point F724): `apart` in shares of one letter's length
        var many = way === "type" && kind[spid] === "sp" ? lettersOf(spid, pn) : 0; if (many > 1) { dur = Math.max(100, Math.round(all / (1 + (many - 1) / 12))); apart = Math.max(1, Math.round((all - dur) / (dur * (many - 1)) * 100000)); }
        var vis = function (v, at) { return '<p:set><p:cBhvr><p:cTn id="' + nid() + '" dur="1" fill="hold"><p:stCondLst><p:cond delay="' + at + '"/></p:stCondLst></p:cTn>' + tgt(spid) + '<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="' + v + '"/></p:to></p:set>'; };
        var eff = function (filter) { return '<p:animEffect transition="' + (f.back ? "out" : "in") + '" filter="' + filter + '"><p:cBhvr><p:cTn id="' + nid() + '" dur="' + dur + '"/>' + tgt(spid) + "</p:cBhvr></p:animEffect>"; };
        var anim = function (attr, from, to) { var a = f.back ? to : from, b = f.back ? from : to; return '<p:anim calcmode="lin" valueType="num"><p:cBhvr additive="base"><p:cTn id="' + nid() + '" dur="' + dur + '" fill="hold"/>' + tgt(spid) + "<p:attrNameLst><p:attrName>" + attr + '</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst><p:tav tm="0"><p:val><p:strVal val="' + a + '"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="' + b + '"/></p:val></p:tav></p:tavLst></p:anim>'; };
        var body = way === "fade" ? eff("fade") : way === "wipe" || way === "type" || way === "draw" ? eff("wipe(" + DIR[side] + ")") : way === "split" ? eff(f.back ? "barn(inVertical)" : "barn(outVertical)")
          : way === "fly" ? (side === "l" ? anim("ppt_x", "0-#ppt_w/2", "#ppt_x") : side === "r" ? anim("ppt_x", "1+#ppt_w/2", "#ppt_x") : side === "t" ? anim("ppt_y", "0-#ppt_h/2", "#ppt_y") : anim("ppt_y", "1+#ppt_h/2", "#ppt_y"))
          : way === "zoom" ? anim("ppt_w", "0", "#ppt_w") + anim("ppt_h", "0", "#ppt_h") + eff("fade") : anim("ppt_y", "#ppt_y+.1", "#ppt_y") + eff("fade");
        return '<p:par><p:cTn id="' + nid() + '" presetID="' + PRE[way] + '" presetClass="' + (f.back ? "exit" : "entr") + '" presetSubtype="' + sub + '" fill="hold" grpId="0" nodeType="' + (first ? "clickEffect" : "withEffect") + '"><p:stCondLst><p:cond delay="' + Math.round(f.d * 1000) + '"/></p:stCondLst>'
          + (way === "type" && kind[spid] === "sp" ? '<p:iterate type="lt"><p:tmPct val="' + apart + '"/></p:iterate>' : "") + "<p:childTnLst>" + (f.back ? body + vis("hidden", dur - 1) : vis("visible", 0) + body) + "</p:childTnLst></p:cTn></p:par>";
      }
      function mainSeq() {                                            // the steps as the file's own clicks, one after the other
        var x = "";
        if (entDelay) {                                               // a recorded pace (plan step ST8): one group that starts with the slide, each step at its time
          var sq = nid(), inn = "";
          ents.forEach(function (fx, k) {
            var inner = "", first = true;
            fx.forEach(function (f) { tops([f.id]).forEach(function (spid) { var e1 = enterFx(f, spid, first); if (first) e1 = e1.replace('nodeType="clickEffect"', 'nodeType="afterEffect"'); inner += e1; first = false; }); });
            if (inner) inn += '<p:par><p:cTn id="' + nid() + '" fill="hold"><p:stCondLst><p:cond delay="' + entDelay[k] + '"/></p:stCondLst><p:childTnLst>' + inner + "</p:childTnLst></p:cTn></p:par>";
          });
          if (inn) x = '<p:par><p:cTn id="' + nid() + '" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="' + sq + '"/></p:cond></p:stCondLst><p:childTnLst>' + inn + "</p:childTnLst></p:cTn></p:par>";
          return x ? '<p:seq concurrent="1" nextAc="seek"><p:cTn id="' + sq + '" dur="indefinite" nodeType="mainSeq"><p:childTnLst>' + x + '</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>' : "";
        }
        // a step taken by itself (step PS1) plays in the press before it, once that has ended ("after previous"); with none before it, as the slide opens
        var sq2 = nid(), runs = []; ents.forEach(function (fx) { if (fx.au && runs.length) runs[runs.length - 1].push(fx); else runs.push([fx]); });
        runs.forEach(function (run) {
          var parts = "", wait = 0;
          run.forEach(function (fx) {
            var inner = "", first = true, len = 0;
            fx.forEach(function (f) { len = Math.max(len, f.d + f.s); tops([f.id]).forEach(function (spid, k) { (f.pt && !k ? (f.bg ? [null] : []).concat(f.pt) : [undefined]).forEach(function (pn) { var e1 = enterFx(f, spid, first, pn); if (first && fx.au) e1 = e1.replace('nodeType="clickEffect"', 'nodeType="afterEffect"'); inner += e1; first = false; }); }); });
            if (inner) parts += '<p:par><p:cTn id="' + nid() + '" fill="hold"><p:stCondLst><p:cond delay="' + wait + '"/></p:stCondLst><p:childTnLst>' + inner + "</p:childTnLst></p:cTn></p:par>"; wait += Math.round(len * 1000);
          });
          if (parts) x += '<p:par><p:cTn id="' + nid() + '" fill="hold"><p:stCondLst><p:cond delay="indefinite"/>' + (run[0].au ? '<p:cond evt="onBegin" delay="0"><p:tn val="' + sq2 + '"/></p:cond>' : "") + "</p:stCondLst><p:childTnLst>" + parts + "</p:childTnLst></p:cTn></p:par>";
        });
        return x ? '<p:seq concurrent="1" nextAc="seek"><p:cTn id="' + sq2 + '" dur="indefinite" nodeType="mainSeq"><p:childTnLst>' + x + '</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>' : "";
      }
      function seq(src, groups) {                                     // one click on `src` a group of effects; the next click the next group
        var x = '<p:seq concurrent="1" nextAc="seek"><p:cTn id="' + nid() + '" restart="whenNotActive" fill="hold" evtFilter="cancelBubble" nodeType="interactiveSeq"><p:stCondLst><p:cond evt="onClick" delay="0">' + tgt(src) + '</p:cond></p:stCondLst><p:endSync evt="end" delay="0"><p:rtn val="all"/></p:endSync><p:childTnLst>';
        groups.forEach(function (g, gi) {
          x += '<p:par><p:cTn id="' + nid() + '" fill="hold"><p:stCondLst><p:cond delay="' + (gi ? "indefinite" : "0") + '"/></p:stCondLst><p:childTnLst><p:par><p:cTn id="' + nid() + '" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>';
          g.fx.forEach(function (f, i) { x += f[0] === "in" || f[0] === "out" ? fade(f[1], i === 0, f[0] === "out") : emph(f, i === 0); });
          x += "</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>";
        });
        return x + '</p:childTnLst></p:cTn><p:nextCondLst><p:cond evt="onNext" delay="0">' + tgt(src) + "</p:cond></p:nextCondLst></p:seq>";
      }
      var JUMPS = { next: "nextslide", prev: "previousslide", first: "firstslide", last: "lastslide", back: "lastslideviewed" };
      // each thing clicked: its clicks in order, each a group of effects (S14c's show, hide or both on its two clicks; a recipe's effects
      // join its first click)
      var per = {}, order = [];
      function put(src, groups) { if (!per[src]) { per[src] = []; order.push(src); } groups.forEach(function (g, i) { if (per[src][i]) per[src][i].fx = per[src][i].fx.concat(g.fx); else per[src].push({ fx: g.fx.slice() }); }); }
      function fx(kind, spids) { return spids.map(function (s) { return [kind, s]; }); }
      acts.forEach(function (a) {
        var v = a.v, src = (top[a.q.id] || [])[0];
        if (!src || used[src]) { res.left++; return; }                // not written, or a second click on what a presentation program holds as one shape (a group)
        if (v.go) {
          if (v.go === "rel" && JUMPS[v.to]) { used[src] = 1; links[src] = { jump: JUMPS[v.to] }; return; }      // along the presentation: the format's own jump, with no address (plan step SH1)
          var to = v.go === "slide" && typeof o.link === "function" ? o.link(v.to) : "";
          if (!to) { res.left++; return; }
          used[src] = 1; links[src] = to; return;
        }
        if (v["do"] === "highlight") { res.left++; return; }
        var self = tops([a.q.id]), aim = [];
        v.things.forEach(function (id) {
          if ((v["do"] === "show" || v["do"] === "toggle") && unitOf(id).indexOf(a.q.id) >= 0) return;      // a show never names its own group: it would start hidden
          tops([id]).forEach(function (s) { if (aim.indexOf(s) < 0 && (v["do"] === "hide" || self.indexOf(s) < 0)) aim.push(s); });
        });
        if (!aim.length) { res.left++; return; }
        used[src] = 1;
        put(src, v["do"] === "show" ? [{ fx: fx("in", aim) }] : v["do"] === "hide" ? [{ fx: fx("out", aim) }] : [{ fx: fx("in", aim) }, { fx: fx("out", aim) }]);
      });
      rclicks.forEach(function (c) {                                  // a recipe on a click (plan step L2): its effect on the first click of its thing
        var src = (top[c.id] || [])[0]; if (!src || links[src]) return;
        if (c.t === "grow") put(src, [{ fx: [["grow", src, c.v, c.s]] }]);
        else if (c.t === "turn") put(src, [{ fx: [["spin", src, c.v, c.s]] }]);
        else if (c.t === "colour" && kind[src] === "sp") put(src, [{ fx: [["clr", src, c.c, c.s]] }]);
        else if (c.t === "fade") put(src, [{ fx: [["out", src]] }]);
        else if (c.t === "show") { var self = tops([c.id]), aim = []; tops(c.things).forEach(function (s) { if (aim.indexOf(s) < 0 && (c["do"] === "hide" || self.indexOf(s) < 0)) aim.push(s); }); if (aim.length) put(src, [{ fx: fx(c["do"] === "hide" ? "out" : "in", aim) }]); }
      });
      seqs = mainSeq();                                               // the steps' own clicks stand first (plan step ST1)
      order.forEach(function (src) { seqs += seq(src, per[src]); });
      var n = 0;
      res.xml = xml.replace(/<p:cNvPr id="(\d+)"([^>]*?)\/>/g, function (m, id, rest) {      // a click that goes to a slide: the thing's own hyperlink to it
        if (!links[id]) return m;
        if (links[id].jump) return '<p:cNvPr id="' + id + '"' + rest + '><a:hlinkClick r:id="" action="ppaction://hlinkshowjump?jump=' + links[id].jump + '"/></p:cNvPr>';
        var rid = "rId" + Base + "Go" + (++n); res.rels += '<Relationship Id="' + rid + '" Type="' + REL + 'slide" Target="' + links[id] + '"/>';
        return '<p:cNvPr id="' + id + '"' + rest + '><a:hlinkClick r:id="' + rid + '" action="ppaction://hlinksldjump"/></p:cNvPr>';
      });
      if (seqs) res.timing = '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>' + seqs + "</p:childTnLst></p:cTn></p:par></p:tnLst>" +
        (built.some(function (s) { return kind[s] === "sp"; }) ? "<p:bldLst>" + built.filter(function (s) { return kind[s] === "sp"; }).map(function (s) { return '<p:bldP spid="' + s + '" grpId="0"' + (byPoint[s] ? ' build="p"' : "") + ' animBg="1"/>'; }).join("") + "</p:bldLst>" : "") + "</p:timing>";
      return res;
    }
    return Promise.all(items.map(function (t) { return Promise.resolve(t.x); })).then(function (xs) {
      var out = "", grp = null, top = {};
      // where each thing of the slide's own stands in the file (step S14c): its own id and its note's, or its group's
      function at(t, id) { var oid = t.of !== undefined ? t.of : t.q.of === "theme" ? "" : t.q.id; if (!oid || !id) return; var a = top[oid] || (top[oid] = []); if (a.indexOf(id) < 0) a.push(id); }
      function flush() {
        if (!grp) return;
        if (grp.l.length < 2) { out += grp.l.map(function (t) { return t.x; }).join(""); grp.l.forEach(function (t) { at(t, t.sid || made[keyOf(t.q)]); }); }
        else {
          var qs = grp.l.map(function (t) { return t.q; }), x0 = Math.min.apply(null, qs.map(function (q) { return q.x; })), y0 = Math.min.apply(null, qs.map(function (q) { return q.y; }));
          var x1 = Math.max.apply(null, qs.map(function (q) { return q.x + q.w; })), y1 = Math.max.apply(null, qs.map(function (q) { return q.y + q.h; })), id = counter.next();
          var off = '<a:off x="' + emu(x0) + '" y="' + emu(y0) + '"/><a:ext cx="' + emu(x1 - x0) + '" cy="' + emu(y1 - y0) + '"/>';
          out += '<p:grpSp><p:nvGrpSpPr><p:cNvPr id="' + id + '" name="Group ' + id + '"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm>' + off + off.replace("<a:off", "<a:chOff").replace("<a:ext", "<a:chExt") + "</a:xfrm></p:grpSpPr>" + grp.l.map(function (t) { return t.x; }).join("") + "</p:grpSp>";
          grp.l.forEach(function (t) { at(t, id); });
        }
        grp = null;
      }
      items.forEach(function (t, i) {                                // objects of one group that stand together are a presentation program's group
        t.x = xs[i]; if (!t.x) return;
        if (t.q.g && !t.solo && grp && grp.g === t.q.g) { grp.l.push(t); return; }
        flush(); grp = { g: t.solo ? 0 : t.q.g || 0, l: [t] }; if (!grp.g) flush();
      });
      flush();
      out = out.replace(/<a:(st|end)Cxn id="@@J:([^@"]+)@@" idx="(\d+)"\/>/g, function (m, e, key, idx) { return made[key] ? "<a:" + e + 'Cxn id="' + made[key] + '" idx="' + idx + '"/>' : ""; }).replace(/<p:cNvCxnSpPr><\/p:cNvCxnSpPr>/g, "<p:cNvCxnSpPr/>");
      var ck = clicks(out, top), wx = ck.xml; items.forEach(function (t) { var id = t.q.web && t.q.of !== "theme" ? (top[t.q.id] || [])[0] : ""; if (id) wx = wx.replace(new RegExp('<p:cNvPr id="' + id + '"([^>]*?)/>'), function (m, rest) { return '<p:cNvPr id="' + id + '"' + rest + ">" + webXml(t.q.web) + "</p:cNvPr>"; }); });
      var wb = webs(wx, Base);
      return { xml: wb.xml, rels: rels + ck.rels + wb.rels, media: media, left: left, next: counter.at ? counter.at() : 0, timing: ck.timing, clicks: ck.left, moved: moved, frost: nGlass, wins: nWin };
    });
  }

  // ---- a cover or a closing slide written from its canvas (plan step S7): its objects as the presentation format's own shapes, its ground (its
  // colour, and its picture as a shape behind everything: cut, fitted, stretched or tiled as on screen, at its transparency). A closing
  // slide with no picture of its own takes the deck's ground when it is dark, as the screen has it.
  //   end(c, o) -> a promise of { xml (the slide), rels (its pictures; the caller adds its layout), media, plain, left }
  //     c: { objs, ground, gpic?: { src, w, h, fit, a } }; o: { look, palette | colours, ground (the deck's), words, which, files, bytes,
  //        white, ids }
  function end(c, o) {
    o = o || {}; c = c || {};
    var C = canvas(), L = o.look || C.look(null), S = C.size(L), P = o.palette || C.palette(o.colours), gd = groundOf(o.ground), g0 = c.ground || {}, which = o.which === "closing" ? "closing" : "cover";
    var gp = c.gpic && typeof c.gpic.src === "string" ? c.gpic : null, plain = which === "closing" && !gp && !g0.pic, show = plain && gd && gd.dark, counter = o.ids || ids(2);
    var base = which.charAt(0).toUpperCase() + which.slice(1), gh = C.ink(g0.c, P) || "#FFFFFF";
    var back = show ? groundXml(gd) : g0.pic && g0.pic.g && groundGrad(g0.pic.g, P) ? groundGrad(g0.pic.g, P) : gh.toUpperCase() !== "#FFFFFF" ? "<p:bg><p:bgPr><a:solidFill>" + srgb(gh) + "</a:solidFill><a:effectLst/></p:bgPr></p:bg>" : "";
    var got = gp && !show ? (o.bytes || plainBytes)(gp.src).then(null, function () { return null; }) : Promise.resolve(null);
    return got.then(function (pic) {
      var under = "", rels = "", media = [];
      if (pic && pic.w > 0 && pic.h > 0) {                            // the ground's picture: a shape as large as the slide (Fit: as large as it fits), first in paint order
        var file = which + "-ground." + pic.ext, rid = "rId" + base + "Ground", A = S.w / S.h, Pa = pic.w / pic.h, q = function (v) { return Math.round(Math.max(0, v) * 100000); };
        var box = { x: 0, y: 0, w: S.w, h: S.h }, fill = "<a:stretch><a:fillRect/></a:stretch>", cut = "";
        if (gp.fit === "tile") fill = '<a:tile tx="0" ty="0" sx="100000" sy="100000" flip="none" algn="tl"/>';
        else if (gp.fit === "fit") box = Pa > A ? { x: 0, y: (S.h - S.w / Pa) / 2, w: S.w, h: S.w / Pa } : { x: (S.w - S.h * Pa) / 2, y: 0, w: S.h * Pa, h: S.h };
        else if (gp.fit !== "stretch") cut = Pa > A ? '<a:srcRect l="' + q((1 - A / Pa) / 2) + '" r="' + q((1 - A / Pa) / 2) + '"/>' : '<a:srcRect t="' + q((1 - Pa / A) / 2) + '" b="' + q((1 - Pa / A) / 2) + '"/>';
        var amt = Math.round((1 - (+gp.a || 0) / 100) * 100000);
        media.push({ name: file, bytes: pic.bytes }); rels += '<Relationship Id="' + rid + '" Type="' + REL + 'image" Target="../media/' + file + '"/>';
        under = '<p:sp><p:nvSpPr><p:cNvPr id="' + counter.next() + '" name="Ground picture"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="' + emu(box.x) + '" y="' + emu(box.y) + '"/><a:ext cx="' + emu(box.w) + '" cy="' + emu(box.h) + '"/></a:xfrm>' +
          '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:blipFill dpi="0" rotWithShape="1"><a:blip r:embed="' + rid + '">' + (amt < 100000 ? '<a:alphaModFix amt="' + amt + '"/>' : "") + "</a:blip>" + cut + fill + '</a:blipFill><a:ln><a:noFill/></a:ln></p:spPr></p:sp>';
      }
      return objects(c.objs || [], { ids: counter, look: L, palette: P, ground: show ? gd : gh, words: o.words, title: o.title, which: which, files: o.files, bytes: o.bytes, name: which }).then(function (r) {
        return { xml: XHEAD + "<p:sld" + NSS + "><p:cSld>" + back + "<p:spTree>" + GRP + under + r.xml + "</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>",
          rels: rels + r.rels, media: media.concat(r.media), plain: plain, left: r.left };
      });
    });
  }

  // ---- an uploaded cover or closing slide made editable, written back into its own file (plan step S8, section 7): the file's slide is
  // patched, so all it holds that the canvas does not (its layout and master, placeholders it leaves empty, a chart, its own drawing, its
  // animations) stays as the file has it. Against what the canvas started from (PORTAL.canvas.fromFile of the file's drawing): a shape
  // moved, sized or turned gets its place written (explicitly, also where a placeholder took it from its layout); words retyped or
  // formatted take the place of its paragraphs (its body's own properties and list styles kept, an anchor, insets or fitting changed
  // written into them); a shape removed leaves the slide, and its effects the timeline (an effect on a paragraph no longer there too);
  // the slide's own shapes stand in the canvas's order; a thing added on the canvas is written by `objects` with ids above every id of
  // the slide. The cover's title and presenter's line keep the export's markers. What cannot be done is said (`said`).
  //   patch(xml, o) -> a promise of { xml, rels, media, left, said }
  //     o: { objs (the canvas's), screen (the file's drawing), which, look, palette | colours, ground, files, bytes }
  var PATCH_TAGS = /<(\/?)([A-Za-z_][\w:.-]*)((?:\s+[A-Za-z_][\w:.-]*\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>/g;
  function xtree(text) {                                              // elements as written (start and end tags kept whole), for a patch that writes back what it does not touch
    var root = { kids: [] }, stack = [root], at = 0, m; PATCH_TAGS.lastIndex = 0;
    while ((m = PATCH_TAGS.exec(text))) {
      var top = stack[stack.length - 1]; if (m.index > at) top.kids.push(text.slice(at, m.index)); at = m.index + m[0].length;
      if (m[1]) { if (top.name !== m[2] || stack.length < 2) throw new Error("not as a presentation file is written: </" + m[2] + ">"); top.close = m[0]; stack.pop(); continue; }
      var e = { name: m[2], open: m[0], kids: [], close: "" }; top.kids.push(e); if (!m[4]) stack.push(e);
    }
    if (stack.length !== 1) throw new Error("not as a presentation file is written: <" + stack[stack.length - 1].name + "> never closed");
    if (at < text.length) root.kids.push(text.slice(at));
    return root;
  }
  function xsave(e) { return typeof e === "string" ? e : e.open + e.kids.map(xsave).join("") + e.close; }
  function xkids(e, name) { return e.kids.filter(function (k) { return typeof k !== "string" && (!name || k.name === name); }); }
  function xall(e, name, out) { out = out || []; (e.kids || []).forEach(function (k) { if (typeof k === "string") return; if (k.name === name) out.push(k); xall(k, name, out); }); return out; }
  function xattr(e, k) { var m = new RegExp("\\s" + k.replace(/[:.]/g, "\\$&") + '="([^"]*)"').exec(e.open); return m ? m[1] : null; }
  function xset(e, k, v) { var re = new RegExp("(\\s" + k.replace(/[:.]/g, "\\$&") + '=")[^"]*(")'); if (re.test(e.open)) { e.open = v == null ? e.open.replace(new RegExp("\\s" + k.replace(/[:.]/g, "\\$&") + '="[^"]*"'), "") : e.open.replace(re, "$1" + v + "$2"); } else if (v != null) e.open = e.open.replace(/\s*(\/?)>$/, " " + k + '="' + v + '"$1>'); }
  // the timeline of a slide's own animations with what is gone taken out: an effect on a shape removed, or on a paragraph no longer there
  // (`para(sp, st, end)` -> [st, end] or null); a group, a step and the whole sequence left empty go; a step that waited for a click still
  // does (its first effect says so); the build list forgets what is gone. "" when nothing of the timeline is left
  function prune(timing, gone, para) {
    var T = xtree(timing), tm = xkids(T, "p:timing")[0]; if (!tm) return timing;
    function eff(par) { var c = xkids(par, "p:cTn")[0]; return c && xattr(c, "presetClass") != null ? c : null; }
    function targets(e) { return xall(e, "p:spTgt"); }
    function walk(e) {                                                  // effects first; then what they leave empty
      e.kids = e.kids.filter(function (k) {
        if (typeof k === "string") return true;
        if (k.name === "p:par" && eff(k)) {
          var ok = true;
          targets(k).forEach(function (t) {
            var sp = xattr(t, "spid") || ""; if (gone(sp)) { ok = false; return; }
            var rg = xall(t, "p:pRg")[0]; if (!rg) return;
            var r = para(sp, +xattr(rg, "st"), +xattr(rg, "end")); if (!r) { ok = false; return; }
            xset(rg, "st", String(r[0])); xset(rg, "end", String(r[1]));
          });
          return ok;
        }
        // a sequence a click on a shape starts (interactive): gone with its shape
        if (k.name === "p:seq" && xall(k, "p:cTn").some(function (c) { return xattr(c, "nodeType") === "interactiveSeq"; }) && xall(xkids(k, "p:nextCondLst")[0] || { kids: [] }, "p:spTgt").concat(xall(xkids(k, "p:prevCondLst")[0] || { kids: [] }, "p:spTgt")).concat(xall(k, "p:cond").reduce(function (a, c) { return /evt="onClick"/.test(c.open) ? a.concat(xall(c, "p:spTgt")) : a; }, [])).some(function (t) { return gone(xattr(t, "spid") || ""); })) return false;
        walk(k);
        if (k.name === "p:par" || k.name === "p:seq") {                // a group or a step left with nothing in it
          var c = xkids(k, "p:cTn")[0], lst = c && xkids(c, "p:childTnLst")[0];
          if (c && lst && !xkids(lst).length && xattr(c, "nodeType") !== "tmRoot") return false;
        }
        return true;
      });
    }
    // which effect led each step (a click, or by itself) before anything went
    var main = xall(tm, "p:cTn").filter(function (c) { return xattr(c, "nodeType") === "mainSeq"; })[0], lead = [];
    function stepsOf() { var l = main && xkids(main, "p:childTnLst")[0]; return l ? xkids(l, "p:par") : []; }
    function firstEff(step) { return xall(step, "p:cTn").filter(function (c) { return xattr(c, "presetClass") != null; })[0] || null; }
    stepsOf().forEach(function (st) { var f = firstEff(st); lead.push([st, f ? xattr(f, "nodeType") : ""]); });
    walk(tm);
    lead.forEach(function (x) { if (stepsOf().indexOf(x[0]) < 0) return; var f = firstEff(x[0]); if (f && x[1] === "clickEffect" && xattr(f, "nodeType") !== "clickEffect") xset(f, "nodeType", "clickEffect"); });
    xall(tm, "p:bldLst").forEach(function (b) { b.kids = b.kids.filter(function (k) { return typeof k === "string" || !gone(xattr(k, "spid") || ""); }); });
    var left = main && xkids(main, "p:childTnLst")[0], any = left && xkids(left, "p:par").length, inter = xall(tm, "p:cTn").some(function (c) { return xattr(c, "nodeType") === "interactiveSeq"; });
    return any || inter ? T.kids.map(xsave).join("") : "";
  }
  function patch(xml, o) {
    o = o || {};
    var C = canvas(), which = o.which === "closing" ? "closing" : "cover", L = o.look || C.look(null), P = o.palette || C.palette(o.colours), files = o.files || {};
    var base = C.fromFile(o.screen, which, o.size), was = {}, now = {}, said = [], notes = [];      // `said`: why the patch could not be made whole (the caller then keeps the file's own slide); `notes`: what it wrote another way, for the record      // `size`: the deck's slide, which the file's own slide is scaled to fit (round step R5, brand.js `graft`)
    base.objs.forEach(function (q) { if (q.sp) was[q.sp] = q; });
    // a thing of the page that stands inside its shape's own frame (round step R6c: a hairline as a line along its middle, a picture fitted
    // inside its frame where it shows): its frame on the slide, so the shape is written in its own frame, moved and sized as the thing is
    var frames = {}, fk = base.fit || { k: 1, x: 0, y: 0 };
    ((o.screen && (o.screen.screen || o.screen).items) || []).forEach(function (it) {
      var b = it && it.sp && was[it.sp] && !frames[it.sp] && Array.isArray(it.box) && it.box.length === 4 ? it.box : null; if (!b) return;
      var fr = { x: fk.x + b[0] / 72 * fk.k, y: fk.y + b[1] / 72 * fk.k, w: (b[2] - b[0]) / 72 * fk.k, h: (b[3] - b[1]) / 72 * fk.k }, q0 = was[it.sp];
      if (q0.k === "pic" || (q0.k === "shape" && it.as && it.as.k === "shape" && /^(line)$/.test(q0.p))) if (["x", "y", "w", "h"].some(function (k) { return Math.abs(fr[k] - q0[k]) > 0.011; })) frames[it.sp] = fr;
    });
    function spot(q, b0, sp) {                                        // the box its shape is written in
      var fr = frames[sp]; if (!fr) return q;
      var kx = b0.w ? q.w / b0.w : 1, ky = b0.h ? q.h / b0.h : 1, t0 = -(b0.rot || 0) * Math.PI / 180, t1 = (q.rot || 0) * Math.PI / 180;
      var dx = fr.x + fr.w / 2 - (b0.x + b0.w / 2), dy = fr.y + fr.h / 2 - (b0.y + b0.h / 2), lx = (dx * Math.cos(t0) - dy * Math.sin(t0)) * kx * (!!q.fh !== !!b0.fh ? -1 : 1), ly = (dx * Math.sin(t0) + dy * Math.cos(t0)) * ky * (!!q.fv !== !!b0.fv ? -1 : 1);
      var cx = q.x + q.w / 2 + lx * Math.cos(t1) - ly * Math.sin(t1), cy = q.y + q.h / 2 + lx * Math.sin(t1) + ly * Math.cos(t1), w = fr.w * kx, h = fr.h * ky;
      return Object.assign({}, q, { x: cx - w / 2, y: cy - h / 2, w: w, h: h });
    }
    (o.objs || []).forEach(function (q) { if (q && q.sp && was[q.sp] && !now[q.sp] && !q.hide) now[q.sp] = q; });      // a shape switched off (a title taken away) leaves the slide too
    var J = JSON.stringify, sameBox = function (a, b) { return a.x === b.x && a.y === b.y && a.w === b.w && a.h === b.h && (a.rot || 0) === (b.rot || 0) && !!a.fh === !!b.fh && !!a.fv === !!b.fv; };
    var wf = function (f) { var o = Object.assign({}, f || {}); ["fill", "fa", "ln", "lw", "fill2", "grad", "gs", "ga", "ld", "r"].forEach(function (k) { delete o[k]; }); return o; };      // its box's look is its shape's (`dress`), not its words'
    var sameWords = function (a, b) { return J({ t: a.t, paras: a.paras, f: wf(a.f), k: a.k }) === J({ t: b.t, paras: b.paras, f: wf(b.f), k: b.k }); };
    var a0 = xml.indexOf("<p:spTree>"), a1 = xml.lastIndexOf("</p:spTree>"); if (a0 < 0 || a1 < 0) return Promise.reject(new Error("the slide has no tree of shapes"));
    var tree = xtree(xml.slice(a0, a1 + "</p:spTree>".length)), st = xkids(tree, "p:spTree")[0], kids = xkids(st);
    var head = kids.filter(function (k) { return k.name === "p:nvGrpSpPr" || k.name === "p:grpSpPr"; }), body = kids.filter(function (k) { return head.indexOf(k) < 0 && k.name !== "p:extLst"; }), tail = kids.filter(function (k) { return k.name === "p:extLst"; });
    var maxId = 1; xml.replace(/<p:cNvPr\b[^>]*?\sid="(\d+)"/g, function (m, i) { maxId = Math.max(maxId, +i); return m; });
    var counter = ids(maxId + 1), removed = {}, retyped = {};
    // the file's own shapes that stand on the page, by the key a join names them by (round step R6d): a line written anew, or a thing of
    // the page's own, joined to one of them names it by its own id in the file, so it stays joined there
    var ext = {}; (o.objs || []).forEach(function (q) { if (q && q.sp && now[q.sp] === q && typeof q.id === "string") ext[(q.of === "theme" ? "t:" : "o:") + q.id] = { q: q, at: q.sp }; });
    function spOf(e) { var c = xall(e, "p:cNvPr")[0]; return c ? xattr(c, "id") || "" : ""; }
    function emuOf(v) { return String(emu(v)); }
    // a shape's place: off and ext written (a group keeps its children's frame), its turn; a drawing's flips the file's, turned over where
    // the canvas flips it
    function place(e, q, chain) {
      if (chain && chain.length) { var b1 = { x: q.x, y: q.y, w: q.w, h: q.h, rot: q.rot || 0 }; chain.forEach(function (G) { b1 = C.groupOut(b1, G); }); q = Object.assign({}, q, b1); }      // a member of a group: its place in its group's own frame (PORTAL.canvas.groupOut, outermost first)
      var pr = e.name === "p:grpSp" ? xkids(e, "p:grpSpPr")[0] : e.name === "p:graphicFrame" ? null : xkids(e, "p:spPr")[0], xf;
      if (e.name === "p:graphicFrame") xf = xkids(e, "p:xfrm")[0];
      else if (pr) xf = xkids(pr, "a:xfrm")[0];
      if (!xf && pr) {                                                // a placeholder took its place from its layout: written explicitly now
        xf = { name: "a:xfrm", open: "<a:xfrm>", kids: [], close: "</a:xfrm>" };
        if (/\/>$/.test(pr.open)) { pr.open = pr.open.replace(/\s*\/>$/, ">"); pr.close = "</" + pr.name + ">"; }
        pr.kids.unshift(xf);
      }
      if (!xf) throw new Error("a shape with no place of its own");
      if (/\/>$/.test(xf.open)) { xf.open = xf.open.replace(/\s*\/>$/, ">"); xf.close = "</" + xf.name + ">"; }
      xset(xf, "rot", q.rot ? String(Math.round(q.rot * 60000)) : null);
      if (q.k === "art" && e.name !== "p:graphicFrame") ["fh", "fv"].forEach(function (k) {      // a drawing flipped on the canvas: flipped again from the file's own
        var at = k === "fh" ? "flipH" : "flipV", was0 = /^(1|true)$/.test(xattr(xf, at) || ""); xset(xf, at, was0 !== !!q[k] ? "1" : null);
      });
      var off = xkids(xf, "a:off")[0], ext = xkids(xf, "a:ext")[0], O = '<a:off x="' + emuOf(q.x) + '" y="' + emuOf(q.y) + '"/>', X = '<a:ext cx="' + emuOf(Math.max(0, q.w)) + '" cy="' + emuOf(Math.max(0, q.h)) + '"/>';
      if (off) { off.open = O; off.kids = []; off.close = ""; } else xf.kids.unshift(O);
      if (ext) { ext.open = X; ext.kids = []; ext.close = ""; } else xf.kids.splice(1, 0, X);
    }
    // words: the canvas's paragraphs, in the look the canvas gives them, each paragraph's own properties the file's where it keeps one
    function ink(c) { return C.ink(c, P); }
    function runsXml(q, ps, pprs, w0) {
      var f = q.f || {}, a = f.op != null && f.op < 100 ? f.op / 100 : 1, sh = (f.fx || []).filter(function (e) { return e.t === "drop"; })[0];
      var fx = sh ? '<a:effectLst><a:outerShdw blurRad="' + Math.round((sh.b || 0) * 12700) + '" dist="' + Math.round(Math.sqrt((sh.x || 0) * (sh.x || 0) + (sh.y || 0) * (sh.y || 0)) * 12700) + '" dir="' + Math.round(((Math.atan2(sh.y || 0, sh.x || 0) * 180 / Math.PI) + 360) % 360 * 60000) + '" algn="ctr" rotWithShape="0">' + srgb(ink(sh.c) || P.dark || "#000000", (sh.a != null ? sh.a : 35) / 100) + "</a:outerShdw></a:effectLst>" : "";
      var bold = f.fw ? f.fw >= 600 : !!f.b, al = { center: "ctr", right: "r", justify: "just" }[f.al] || "l", al0 = { center: "ctr", right: "r", justify: "just" }[w0.al] || "l", lh = f.lh, lh0 = w0.lh;
      return ps.map(function (p, i) {
        var pp = pprs[Math.min(i, pprs.length - 1)] || "";
        if (al !== al0) pp = pp ? (/\salgn="/.test(pp) ? pp.replace(/\salgn="[^"]*"/, ' algn="' + al + '"') : pp.replace(/^<a:pPr/, '<a:pPr algn="' + al + '"')) : '<a:pPr algn="' + al + '"/>';
        if (lh != null && lh !== lh0) { var sp = '<a:lnSpc><a:spcPct val="' + Math.round(lh / 1.2 * 100000) + '"/></a:lnSpc>'; pp = !pp ? "<a:pPr>" + sp + "</a:pPr>" : /\/>$/.test(pp) ? pp.replace(/\s*\/>$/, ">") + sp + "</a:pPr>" : pp.replace(/<a:lnSpc>[\s\S]*?<\/a:lnSpc>/, "").replace(/^(<a:pPr[^>]*>)/, "$1" + sp); }
        var rs = (p.runs && p.runs.length ? p.runs : [{ t: p.t || "" }]).filter(function (x) { return x.t; }).map(function (x) {
          var r = { sz: x.sz || f.pt || L.sizes.body, b: x.b != null ? !!x.b : bold, i: x.i != null ? !!x.i : !!f.i, u: x.u != null ? !!x.u : !!f.u, s: x.s != null ? !!x.s : !!f.s, sup: x.sup || f.va === "sup", sub: x.sub || f.va === "sub",
            cap: caseOf(x, f) === "upper", spc: x.ls != null ? x.ls : f.ls, c: ink(x.c) || ink(f.c), a: a, hl: ink(x.hl) || ink(f.hl), font: x.f || f.font, fx: fx };
          return "<a:r>" + rPr("rPr", r) + "<a:t>" + esc(x.t) + "</a:t></a:r>";
        }).join("");
        return "<a:p>" + pp + rs + rPr("endParaRPr", { sz: f.pt || L.sizes.body, font: f.font }) + "</a:p>";
      }).join("");
    }
    function words(e, q, b0) {
      var tb = xkids(e, "p:txBody")[0]; if (!tb) throw new Error("a text with no body");
      var f = q.f || {}, f0 = b0.f || {}, bp = xkids(tb, "a:bodyPr")[0];
      if (bp) {                                                       // what the canvas changed of the body: its anchor, its insets, how its words fit
        if ((f.an || "t") !== (f0.an || "t")) xset(bp, "anchor", { m: "ctr", b: "b" }[f.an] || "t");
        if (f.pad != null && f.pad !== f0.pad) ["lIns", "tIns", "rIns", "bIns"].forEach(function (k) { xset(bp, k, emuOf(f.pad)); });
        if ((f.fit || "grow") !== (f0.fit || "grow")) {
          if (/\/>$/.test(bp.open)) { bp.open = bp.open.replace(/\s*\/>$/, ">"); bp.close = "</a:bodyPr>"; }
          bp.kids = bp.kids.filter(function (k) { return typeof k === "string" || !/^a:(noAutofit|normAutofit|spAutoFit)$/.test(k.name); });
          var tag = f.fit === "shrink" ? "<a:normAutofit/>" : f.fit === "grow" ? "<a:spAutoFit/>" : "<a:noAutofit/>", wi = bp.kids.findIndex(function (k) { return typeof k !== "string" && k.name === "a:prstTxWarp"; });
          bp.kids.splice(wi + 1, 0, tag);
        }
      }
      var pprs = xkids(tb, "a:p").map(function (p) { var pp = xkids(p, "a:pPr")[0]; return pp ? xsave(pp) : ""; }), keep = tb.kids.filter(function (k) { return typeof k !== "string" && (k.name === "a:bodyPr" || k.name === "a:lstStyle"); });
      var ps = q.k === "title" ? [{ t: "@@TITLE@@" }] : q.role === "by" ? [{ t: "@@BYLINE@@" }] : (q.paras && q.paras.length ? q.paras : [{ t: "" }]);
      if (!keep.some(function (k) { return k.name === "a:lstStyle"; })) keep.push("<a:lstStyle/>");
      tb.kids = keep.concat([runsXml(q, ps, pprs, { al: f0.al, lh: f0.lh })]);
    }
    // a thing of the file dressed on the canvas (round step R6; the owner's observation 40: "Everything from the file becomes modifiable"),
    // written into its shape's own properties, each only where it differs from what the file gave: a fill colour (one solid colour in the
    // place of its fill), an outline's colour and width (none at a width of nothing), a drop shadow, an opacity (a picture's own; a shape's
    // on the fill colour the canvas gave it), and another picture in the place of its own (cut to cover its frame). Nothing else of the
    // shape is touched
    var FILLT = /^a:(noFill|solidFill|gradFill|blipFill|pattFill|grpFill)$/, extra = [];
    function opened(x) { if (/\/>$/.test(x.open)) { x.open = x.open.replace(/\s*\/>$/, ">"); x.close = "</" + x.name + ">"; } return x; }
    function elx(name, text) { return { name: name, open: text, kids: [], close: "" }; }
    function after(pr, names) { var at = 0; pr.kids.forEach(function (k, i) { if (typeof k !== "string" && names.test(k.name)) at = i + 1; }); return at; }
    function hexOf(c) { var h = ink(c); return h ? h.toUpperCase() : ""; }
    function dress(e, q, b0, tag) {
      var f = q.f || {}, f0 = b0.f || {}, art = q.k === "art" || q.k === "pic", op = f.op != null ? f.op : 100, op0 = f0.op != null ? f0.op : 100, a = art && op < 100 ? op / 100 : 1;
      // a look the page does not say (a page kept before this step) is the file's own
      var gradCh = q.k !== "art" && J([f.fill2, f.grad, f.gs, f.ga]) !== J([f0.fill2, f0.grad, f0.gs, f0.ga]), fillCh = !!hexOf(f.fill) && (hexOf(f.fill) !== hexOf(f0.fill) || (f.fa || 0) !== (f0.fa || 0) || gradCh), lnCh = !!hexOf(f.ln) && hexOf(f.ln) !== hexOf(f0.ln), lwCh = f.lw != null && f.lw !== f0.lw, opCh = art && op !== op0, fxCh = art && J(f.fx || []) !== J(f0.fx || []), picCh = art && typeof q.p === "number";
      if (!fillCh && !lnCh && !lwCh && !opCh && !fxCh && !picCh) return;
      var pr = xkids(e, "p:spPr")[0]; if (!pr) return;                  // a frame of the file (a table) has no such look
      opened(pr);
      var blip = e.name === "p:pic" ? xall(e, "a:blip")[0] : xall(pr, "a:blip")[0];
      if (blip && opCh) { opened(blip); blip.kids = blip.kids.filter(function (k) { return typeof k === "string" || k.name !== "a:alphaModFix"; }); if (a < 0.995) blip.kids.unshift('<a:alphaModFix amt="' + Math.round(a * 100000) + '"/>'); }
      if (e.name !== "p:pic" && hexOf(f.fill) && (fillCh || opCh)) {
        pr.kids = pr.kids.filter(function (k) { return typeof k === "string" || !FILLT.test(k.name); });
        var gs1 = C.stops ? C.stops(f) : null, c2x = hexOf(f.fill2), a1x = Math.min(a, f.fa != null ? 1 - f.fa / 100 : 1), gk = f.grad === "rad" ? '<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>' : '<a:lin ang="' + Math.round((gs1 && f.ga != null ? f.ga : 90) * 60000) + '" scaled="0"/>';
        // one colour, or a gradient (its own stops, else its two colours: round step R6b), in the place of its fill
        var fx1 = gs1 ? '<a:gradFill rotWithShape="1"><a:gsLst>' + gs1.map(function (st) { return '<a:gs pos="' + Math.round(st.p * 1000) + '">' + srgb(hexOf(st.c) || hexOf(f.fill), a1x * (1 - (st.a || 0) / 100)) + "</a:gs>"; }).join("") + "</a:gsLst>" + gk + "</a:gradFill>"
          : c2x && q.k !== "art" ? '<a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0">' + srgb(hexOf(f.fill), a1x) + '</a:gs><a:gs pos="100000">' + srgb(c2x, a1x) + "</a:gs></a:gsLst>" + gk + "</a:gradFill>" : "<a:solidFill>" + srgb(hexOf(f.fill), a1x) + "</a:solidFill>";
        pr.kids.splice(after(pr, /^a:(xfrm|custGeom|prstGeom)$/), 0, elx(/^<a:gradFill/.test(fx1) ? "a:gradFill" : "a:solidFill", fx1));
      }
      if (lnCh || lwCh || (opCh && hexOf(f.ln))) {
        var ln = xkids(pr, "a:ln")[0], none = f.lw === 0, paint = none ? "<a:noFill/>" : hexOf(f.ln) ? "<a:solidFill>" + srgb(hexOf(f.ln), a) + "</a:solidFill>" : "";
        if (!ln && !paint && !(f.lw > 0)) { /* nothing to write */ }
        else if (!ln) pr.kids.splice(after(pr, /^a:(xfrm|custGeom|prstGeom|noFill|solidFill|gradFill|blipFill|pattFill|grpFill)$/), 0, elx("a:ln", "<a:ln" + (f.lw > 0 ? ' w="' + Math.round(f.lw * 12700) + '"' : "") + ">" + (paint || "<a:solidFill>" + srgb(P.dark || "#000000") + "</a:solidFill>") + "</a:ln>"));
        else {
          opened(ln); if (f.lw > 0 && lwCh) xset(ln, "w", String(Math.round(f.lw * 12700)));
          if (paint) { ln.kids = ln.kids.filter(function (k) { return typeof k === "string" || !/^a:(noFill|solidFill|gradFill|pattFill)$/.test(k.name); }); ln.kids.unshift(paint); }
        }
      }
      if (fxCh) {
        var fxw = fxXml(f, ink, P.dark);
        var own3 = /<a:scene3d>/.test(fxw);      // the file's own 3-D stays unless a 3-D effect of the page stands in its place
        pr.kids = pr.kids.filter(function (k) { return typeof k === "string" || !(own3 ? /^a:(effectLst|effectDag|scene3d|sp3d)$/ : /^a:(effectLst|effectDag)$/).test(k.name); });
        if (fxw) { var lst = /^<a:effectLst>.*?<\/a:effectLst>/.exec(fxw), sc = /<a:scene3d>.*<\/a:scene3d>/.exec(fxw), s3 = /<a:sp3d\b.*<\/a:sp3d>/.exec(fxw), at0 = after(pr, /^a:(xfrm|custGeom|prstGeom|noFill|solidFill|gradFill|blipFill|pattFill|grpFill|ln)$/);
          [lst && elx("a:effectLst", lst[0]), sc && elx("a:scene3d", sc[0]), s3 && elx("a:sp3d", s3[0])].filter(Boolean).forEach(function (x, n0) { pr.kids.splice(at0 + n0, 0, x); }); }
      }
      if (picCh && blip && /^data:image\//.test((files.spics || [])[q.p] || "")) {
        extra.push(objects([{ id: "o00000pc", k: "pic", x: q.x, y: q.y, w: Math.max(0.05, q.w), h: Math.max(0.05, q.h), p: q.p, fit: "fill" }], { ids: counter, look: L, palette: P, ground: o.ground, words: {}, which: which, files: files, bytes: o.bytes, ext: ext, name: which + "p" + tag }).then(function (r) {
          var m = /r:embed="([^"]+)"/.exec(r.xml), cut = /<a:srcRect\b[^>]*\/>/.exec(r.xml); if (!m) { said.push("a picture could not be put in its place"); return; }
          media = media.concat(r.media); rels += r.rels;
          opened(blip); xset(blip, "r:embed", m[1]); xset(blip, "r:link", null); blip.kids = blip.kids.filter(function (k) { return typeof k === "string" || k.name !== "a:extLst"; });
          var bf = xall(e, e.name === "p:pic" ? "p:blipFill" : "a:blipFill")[0];
          if (bf) { bf.kids = bf.kids.filter(function (k) { return typeof k === "string" || k.name !== "a:srcRect"; }); if (cut) bf.kids.splice(bf.kids.indexOf(blip) + 1, 0, cut[0]); }
        }, function () { said.push("a picture could not be put in its place"); }));
      }
    }
    // A picture of the page's own kind (round step R6b): its cuts as the page has them (the file's own picture: `srcRect`), its corner
    // (a rounded rectangle), written only where they differ from the file's
    function cuts(e, q, b0) {
      var f = q.f || {}, f0 = b0.f || {}, pr = xkids(e, "p:spPr")[0], bf = xall(e, e.name === "p:pic" ? "p:blipFill" : "a:blipFill")[0]; if (!pr) return;
      if (bf && typeof q.p !== "number" && (J(q.crop || null) !== J(b0.crop || null) || (q.fit || "") !== (b0.fit || ""))) {
        if ((q.fit || "") !== "crop") notes.push("a picture of your file keeps its own cut in the file");      // fitted another way: its own size is not known here, so the file's cut stands
        else {
          var cr = Array.isArray(q.crop) ? q.crop : [0, 0, 0, 0], sr = cr.some(Boolean) ? '<a:srcRect l="' + Math.round(cr[0] * 100000) + '" t="' + Math.round(cr[1] * 100000) + '" r="' + Math.round(cr[2] * 100000) + '" b="' + Math.round(cr[3] * 100000) + '"/>' : "";
          opened(bf); bf.kids = bf.kids.filter(function (k) { return typeof k === "string" || k.name !== "a:srcRect"; });
          if (sr) { var bi = -1; bf.kids.forEach(function (k, i) { if (typeof k !== "string" && k.name === "a:blip") bi = i; }); bf.kids.splice(bi + 1, 0, sr); }
        }
      }
      if ((f.r || 0) !== (f0.r || 0)) {
        opened(pr); pr.kids = pr.kids.filter(function (k) { return typeof k === "string" || !/^a:(custGeom|prstGeom)$/.test(k.name); });
        var gx = f.r > 0 ? '<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val ' + Math.max(0, Math.min(50000, Math.round(f.r / 96 / Math.max(0.01, Math.min(q.w, q.h)) * 100000))) + '"/></a:avLst></a:prstGeom>' : '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>';
        pr.kids.splice(after(pr, /^a:xfrm$/), 0, elx("a:prstGeom", gx));
      }
    }
    // A shape or a line of the page's own kind whose look was changed on the page (its form, its adjustments, its fill or gradient, its
    // border, its heads, its effects, its words): written anew from the object, as any shape of the page is (PORTAL.deckfile.objects),
    // under its file's own id, so the file's animations still name it; inside a group, in the group's own frame. One left as its
    // file has it is only placed
    function lookOf(q) { return J({ p: q.p, av: q.av || null, a1: q.a1 || "", a2: q.a2 || "", way: q.way || "", bend: q.bend || null, t: q.t || "", paras: q.paras || null, f: q.f || null, j1: q.j1 || null, j2: q.j2 || null }); }      // a join changed on the page: written anew, joined as the page joins it (round step R6d; free before it)
    function anew(m, q, tag) {
      var q2 = Object.assign({}, q); ["g", "sp", "hide"].forEach(function (k) { delete q2[k]; });      // its joins kept: named by the file's own ids (`ext`, round step R6d)
      if (m.chain && m.chain.length) { var b1 = { x: q.x, y: q.y, w: q.w, h: q.h, rot: q.rot || 0 }, fh = !!q.fh, fv = !!q.fv; m.chain.forEach(function (G) { b1 = C.groupOut(b1, G); if (G.fh) fh = !fh; if (G.fv) fv = !fv; }); Object.assign(q2, b1); if (!q2.rot) delete q2.rot; if (fh) q2.fh = 1; else delete q2.fh; if (fv) q2.fv = 1; else delete q2.fv; }
      var idn = +m.sp, one = { next: function () { return idn; }, at: function () { return idn; } };
      extra.push(objects([q2], { ids: one, look: L, palette: P, ground: o.ground, words: {}, which: which, files: files, bytes: o.bytes, ext: ext, name: which + "n" + tag }).then(function (r) {
        if (!r.xml) { said.push("a shape could not be written anew"); return; }
        m.e.open = r.xml; m.e.kids = []; m.e.close = "";
      }, function () { said.push("a shape could not be written anew"); }));
    }
    // the slide's shapes in the page's own order and groups (`flat`, above): what the reader never made a thing first, as the file has
    // it; then each thing of the page in turn: a shape of the file as patched (or written anew), a thing of the page's own as any slide
    // writes it; things of one group that stand together are one plain group, under the file's own id where they are all of one group
    // of the file (so an effect on that group still plays). The timeline loses what names a shape or a group that is gone
    function flatOut() {
      var byE = {}, units = [], cur = null, jobs2 = [], left2 = [], usedG = {}, elOf = {};
      mine.forEach(function (m) { elOf[m.sp] = m.e; });
      (o.objs || []).forEach(function (q) {
        if (!q || q.hide) return; var mineQ = !!(q.sp && now[q.sp] === q); if (!mineQ && (q.k === "art" || (q.sp && was[q.sp]))) return;
        var it = { q: q, mine: mineQ, x: "" };
        if (q.g && cur && cur.g === q.g) cur.l.push(it); else { cur = { g: q.g || 0, l: [it] }; units.push(cur); }
        if (!q.g) cur = null;
      });
      units.forEach(function (u, ui) {                                  // the page's own things of a unit, written together where they stand together
        var run2 = [];
        var end2 = function () { if (!run2.length) return; var list = run2; run2 = []; jobs2.push(objects(list.map(function (t) { var c = Object.assign({}, t.q); delete c.g; return c; }), { ids: counter, look: L, palette: P, ground: o.ground, words: {}, which: which, files: files, bytes: o.bytes, ext: ext, name: which + "f" + ui + "x" + jobs2.length }).then(function (r) { media = media.concat(r.media); rels += r.rels; left2 = left2.concat(r.left); list[0].x = r.xml; })); };
        u.l.forEach(function (t) { if (t.mine) end2(); else run2.push(t); }); end2();
      });
      return Promise.all(extra).then(function () { return Promise.all(jobs2); }).then(function () {
        var out = "", keptG = {};
        body.forEach(function (e) { var key = Object.keys(byKey).filter(function (k) { return byKey[k] === e; })[0]; if (!key) out += xsave(e); });
        units.forEach(function (u) {
          var inner = u.l.map(function (t) { return t.mine ? xsave(elOf[t.q.sp]) : t.x; }).join(""), n = u.l.filter(function (t) { return t.mine || t.x; }).length;
          if (!u.g || n < 2) { out += inner; return; }
          var keys = {}; u.l.forEach(function (t) { if (t.mine) keys[topOf[t.q.sp]] = 1; });
          var ks = Object.keys(keys), gid = ks.length === 1 && byKey[ks[0]] && byKey[ks[0]].name === "p:grpSp" ? spOf(byKey[ks[0]]) : "";
          if (!gid || usedG[gid]) gid = String(counter.next()); usedG[gid] = 1; keptG[gid] = 1;
          var qs = u.l.map(function (t) { return t.q; }), x0 = Math.min.apply(null, qs.map(function (q) { return q.x; })), y0 = Math.min.apply(null, qs.map(function (q) { return q.y; })), x1 = Math.max.apply(null, qs.map(function (q) { return q.x + q.w; })), y1 = Math.max.apply(null, qs.map(function (q) { return q.y + q.h; }));
          var off = '<a:off x="' + emuOf(x0) + '" y="' + emuOf(y0) + '"/><a:ext cx="' + emuOf(Math.max(0, x1 - x0)) + '" cy="' + emuOf(Math.max(0, y1 - y0)) + '"/>';
          out += '<p:grpSp><p:nvGrpSpPr><p:cNvPr id="' + gid + '" name="Group ' + gid + '"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm>' + off + off.replace("<a:off", "<a:chOff").replace("<a:ext", "<a:chExt") + "</a:xfrm></p:grpSpPr>" + inner + "</p:grpSp>";
        });
        var lost = 0; groupsIn.forEach(function (g) { var gs = spOf(g); if (gs && !keptG[gs] && !removed[gs]) { removed[gs] = 1; lost++; } });
        var t2 = head.map(xsave).join("") + out + tail.map(xsave).join(""), x2 = xml.slice(0, a0) + "<p:spTree>" + t2 + "</p:spTree>" + xml.slice(a1 + "</p:spTree>".length);
        var tg = /<p:timing\b[\s\S]*?<\/p:timing>/.exec(x2);
        if (tg) {
          try {
            var before = (tg[0].match(/<p:spTgt\b/g) || []).length, t3 = timeline(tg[0]), after2 = (t3.match(/<p:spTgt\b/g) || []).length;
            if (lost && after2 < before) notes.push("an effect on a group that is no longer one was left out");
            x2 = x2.replace(tg[0], function () { return t3; });
          } catch (x) { x2 = x2.replace(tg[0], function () { return ""; }); said.push("its animations could not be kept"); }
        }
        return { xml: x2, rels: rels, media: media, left: left2, said: said, notes: notes, flat: 1 };
      });
    }
    // the timeline: what is gone taken out, a paragraph's effect led to where it stands in words retyped (or gone with them)
    function timeline(t) {
      return prune(t, function (sp) { return !!removed[sp]; }, function (sp, a, b) {
        var q = retyped[sp]; if (!q) return [a, b];
        var map = base.pmap[sp], n = (q.paras || []).length, s0 = map ? map[a] : a, e0 = map ? (b + 1 < map.length ? map[b + 1] - 1 : n - 1) : b;
        return typeof s0 === "number" && s0 < n ? [s0, Math.max(s0, Math.min(n - 1, e0))] : null;
      });
    }
    // the slide's own shapes: patched, or gone; in the canvas's order, with what was added standing where the canvas has it. A group of the
    // file stands opened on the canvas (round step R6): each member is patched where it stands in its group, its place led back into the
    // group's own frame; a member removed leaves its group, a group left empty leaves the slide; the group's place in the order is its
    // first member's
    var mine = [], seen = {}, media = [], rels = "", topOf = {}, byKey = {}, goneKey = {}, groupsIn = [];
    function num(x, k) { var v = x ? +xattr(x, k) : NaN; return isFinite(v) ? v / EMU : 0; }
    function frame(g) {
      var pr = xkids(g, "p:grpSpPr")[0], xf = pr && xkids(pr, "a:xfrm")[0]; if (!xf) return null;
      var off = xkids(xf, "a:off")[0], ext = xkids(xf, "a:ext")[0], co = xkids(xf, "a:chOff")[0], ce = xkids(xf, "a:chExt")[0], has = co && ce && num(ce, "cx") && num(ce, "cy");
      var G = { x: num(off, "x"), y: num(off, "y"), w: num(ext, "cx"), h: num(ext, "cy"), rot: (+xattr(xf, "rot") || 0) / 60000, fh: /^(1|true)$/.test(xattr(xf, "flipH") || ""), fv: /^(1|true)$/.test(xattr(xf, "flipV") || "") };
      G.cx = has ? num(co, "x") : G.x; G.cy = has ? num(co, "y") : G.y; G.cw = has ? num(ce, "cx") : G.w; G.ch = has ? num(ce, "cy") : G.h; return G;
    }
    function into(g, key, chain) {
      var F = frame(g), ch = F ? [F].concat(chain) : chain, any = false;      // innermost first: the way back out of the slide goes outermost first
      xkids(g).forEach(function (k) {
        if (k.name === "p:nvGrpSpPr" || k.name === "p:grpSpPr") return;
        var sp = spOf(k);
        if (sp && was[sp] && !seen[sp]) { seen[sp] = 1; mine.push({ e: k, sp: sp, chain: ch.slice().reverse(), par: g }); topOf[sp] = key; any = true; }
        else if (k.name === "p:grpSp" && into(k, key, ch)) any = true;
      });
      if (any) groupsIn.push(g);
      return any;
    }
    body.forEach(function (e, i) {
      var sp = spOf(e);
      if (sp && was[sp]) { if (!seen[sp]) { seen[sp] = 1; mine.push({ e: e, sp: sp, chain: null, par: null }); topOf[sp] = sp; byKey[sp] = e; } }
      else if (e.name === "p:grpSp" && into(e, "g" + i, [])) byKey["g" + i] = e;
    });
    // Which rule the slide takes (round step R6b). While the page keeps the file's own structure (every group of the file still a group
    // with the same members in the file's order) the file's slide is patched where it stands: `flat` is false. Once the page orders the
    // members of a group otherwise, ungroups one or groups the file's things another way, the slide's shapes are written in the page's
    // own order and groups (`flat`): every shape of the file at its own place on the slide, under its own id, the page's groups as plain
    // groups. A group of the file that is no longer written takes the effects that name it with it (said). Where a group of the file is
    // flipped, or lends its fill to its members, its shapes cannot leave it: the slide is patched and that is said
    var seq = (o.objs || []).filter(function (q) { return q && !q.hide && q.sp && now[q.sp] === q && topOf[q.sp]; }), fileAt = {}, flat = false;
    mine.forEach(function (m, i) { fileAt[m.sp] = i; });
    (function () {
      var keyG = {}, gKey = {}, prev = null, done = {}, last = {}, isG = function (k) { return !!byKey[k] && byKey[k].name === "p:grpSp"; };
      seq.forEach(function (q) {
        var k = topOf[q.sp];
        if (isG(k)) { if (!q.g) flat = true; else { if (keyG[k] == null) keyG[k] = q.g; else if (keyG[k] !== q.g) flat = true; } }
        if (q.g) { if (gKey[q.g] == null) gKey[q.g] = k; else if (gKey[q.g] !== k) flat = true; }
        if (k !== prev) { if (done[k]) flat = true; if (prev != null) done[prev] = 1; prev = k; }
        if (last[k] != null && fileAt[q.sp] < last[k]) flat = true; last[k] = fileAt[q.sp];
      });
      if (flat && mine.some(function (m) { return now[m.sp] && ((m.chain || []).some(function (G) { return G.fh || G.fv; }) || (m.chain && m.chain.length && xsave(m.e).indexOf("<a:grpFill") >= 0)); })) { flat = false; notes.push("the order inside a group of your file stays the file's"); }
    })();
    mine.forEach(function (m, i) {
      var q = now[m.sp], b0 = was[m.sp];
      if (!q) { removed[m.sp] = 1; if (m.par) m.par.kids = m.par.kids.filter(function (k) { return k !== m.e; }); else goneKey[m.sp] = 1; return; }
      if (flat && m.chain && m.chain.length) { try { place(m.e, spot(q, b0, m.sp), null); } catch (x0) { said.push(x0 && x0.message || "a shape could not be placed"); } m = { e: m.e, sp: m.sp, chain: null, par: m.par }; b0 = Object.assign({}, b0, { x: q.x, y: q.y, w: q.w, h: q.h, rot: q.rot, fh: q.fh, fv: q.fv }); }      // it leaves its group: at its own place on the slide
      try {
        var fr0 = frames[m.sp], hl = !!fr0 && q.k === "shape", held = !!fr0 && (hl || (q.k === "pic" && ((q.fit || "") !== "crop" || J(q.crop || null) === J(b0.crop || null))));      // (fitted another way, its file's cut stands: `cuts`)      // a hairline, and a picture fitted inside its frame while its cuts are as they came: placed in the shape's own frame
        var resized = hl && (q.w !== b0.w || q.h !== b0.h || (q.rot || 0) !== (b0.rot || 0) || !!q.fh !== !!b0.fh || !!q.fv !== !!b0.fv);
        if (!sameBox(q, b0) || (frames[m.sp] && q.k === "pic" && !held)) place(m.e, held ? spot(q, b0, m.sp) : q, m.chain);
        if ((q.k === "text" || q.k === "title") && !sameWords(q, b0)) { words(m.e, q, b0); if (q.k === "text" && !q.role) retyped[m.sp] = q; }
        if (q.k === "shape" && b0.k === "shape") { if (lookOf(q) !== lookOf(b0) || resized) anew(m, q, String(i)); }      // one of the page's own kinds (round step R6b); a hairline changed is written as the line it is (R6c)
        else { dress(m.e, q, b0, String(i)); if (q.k === "pic" && b0.k === "pic") cuts(m.e, q, b0); }
      } catch (x) { said.push(x && x.message || "a shape could not be changed"); }
    });
    // a group left with no shape in it goes (innermost first), and an effect that names it with it
    function hollow(g) { return !xkids(g).some(function (k) { return /^p:(sp|pic|cxnSp|grpSp|graphicFrame|contentPart)$/.test(k.name); }); }
    groupsIn.forEach(function (g) {
      if (!hollow(g)) return; var gs = spOf(g); if (gs) removed[gs] = 1;
      var top = Object.keys(byKey).filter(function (k) { return byKey[k] === g; })[0]; if (top) goneKey[top] = 1;
      groupsIn.forEach(function (p2) { if (p2 !== g) p2.kids = p2.kids.filter(function (k) { return k !== g; }); });
    });
    if (flat) return flatOut();
    var order = [], run = [], runs = [];
    (o.objs || []).forEach(function (q) {
      if (!q || q.hide) return;
      if (q.sp && now[q.sp] === q) { var key = topOf[q.sp]; if (key && !goneKey[key] && order.indexOf(key) < 0) { runs.push(run); run = []; order.push(key); } }
      else if (q.k !== "art" && !(q.sp && was[q.sp])) run.push(q);
    });
    runs.push(run);                                                    // runs[0]: what stands before the first of the file's shapes; runs[i + 1] after the i-th
    var at = 0, left = [], jobs = runs.map(function (list, i) {
      return list.length ? objects(list, { ids: counter, look: L, palette: P, ground: o.ground, words: {}, which: which, files: files, bytes: o.bytes, ext: ext, name: which + "x" + i }).then(function (r) { media = media.concat(r.media); rels += r.rels; left = left.concat(r.left); return r.xml; }) : Promise.resolve("");
    });
    return Promise.all(extra).then(function () { return Promise.all(jobs); }).then(function (xs) {
      var slots = 0, out = "", keyOf = function (e) { return Object.keys(byKey).filter(function (k) { return byKey[k] === e; })[0] || ""; };
      body.forEach(function (e) {
        var key = keyOf(e);
        if (key && goneKey[key]) return;
        if (key && order.indexOf(key) >= 0) { if (!slots) out += xs[0]; var k = order[slots++]; out += xsave(byKey[k]) + xs[order.indexOf(k) + 1]; return; }
        out += xsave(e);
      });
      if (!slots) out += xs.join("");
      var t2 = head.map(xsave).join("") + out + tail.map(xsave).join(""), x2 = xml.slice(0, a0) + "<p:spTree>" + t2 + "</p:spTree>" + xml.slice(a1 + "</p:spTree>".length);
      // the timeline: what is gone taken out, a paragraph's effect led to where it stands in words retyped (or gone with them)
      var tg = /<p:timing\b[\s\S]*?<\/p:timing>/.exec(x2);
      if (tg) {
        try {
          var t3 = prune(tg[0], function (sp) { return !!removed[sp]; }, function (sp, a, b) {
            var q = retyped[sp]; if (!q) return [a, b];
            var map = base.pmap[sp], n = (q.paras || []).length, s0 = map ? map[a] : a, e0 = map ? (b + 1 < map.length ? map[b + 1] - 1 : n - 1) : b;
            return typeof s0 === "number" && s0 < n ? [s0, Math.max(s0, Math.min(n - 1, e0))] : null;
          });
          x2 = x2.replace(tg[0], function () { return t3; });
        } catch (x) { x2 = x2.replace(tg[0], function () { return ""; }); said.push("its animations could not be kept"); }
      }
      return { xml: x2, rels: rels, media: media, left: left, said: said, notes: notes };
    });
  }

  function pkg(o) {
    o = o || {};
    var C = canvas(), th = o.theme && o.theme.main ? o.theme : C.house(), L = C.look(th), S = C.size(L), P = C.palette(o.colours), FF = faces(L), co = PORTAL.company || {};
    var name = String(o.name || co.product || co.name || "").replace(/[\u0000-\u001f]/g, "").trim(), title = String(o.title || name);
    var cx = emu(S.w), cy = emu(S.h), gd = groundOf(o.ground), parts = {};
    function hex(c, dflt) { return (C.ink(c, P) || dflt).slice(1).toUpperCase(); }
    function bg(c, gr) { var h = C.ink(c, P), gx = gr ? groundGrad(gr, P) : ""; if (gx) return gx; return h && h.toUpperCase() !== "#FFFFFF" ? "<p:bg><p:bgPr><a:solidFill>" + srgb(h) + "</a:solidFill><a:effectLst/></p:bgPr></p:bg>" : ""; }
    function slide(inner, ground) { return XHEAD + "<p:sld" + NSS + "><p:cSld>" + (ground || "") + "<p:spTree>" + GRP + inner + "</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>"; }
    function layout(n) { return '<Relationship Id="rIdLayout" Type="' + REL + 'slideLayout" Target="../slideLayouts/slideLayout' + n + '.xml"/>'; }
    function rels(list) { return XHEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + list + "</Relationships>"; }
    function rel(id, type, to) { return '<Relationship Id="' + id + '" Type="' + type + '" Target="' + to + '"/>'; }
    var main = C.canvas(th, "main"), T0 = (main.objs || []).concat((C.house().main || {}).objs || []).filter(function (q) { return q.k === "title"; })[0] || { x: 0, y: 0, w: S.w, h: S.h / 8 };
    var tx = '<a:off x="' + emu(T0.x) + '" y="' + emu(T0.y) + '"/><a:ext cx="' + emu(T0.w) + '" cy="' + emu(T0.h) + '"/>';
    var lvl = function (sz, clr, font, extra) { return '<a:lvl1pPr marL="0" indent="0" algn="l" defTabSz="914400" rtl="0" eaLnBrk="1" latinLnBrk="0" hangingPunct="1">' + (extra || "") + '<a:defRPr sz="' + Math.round(sz * 100) + '" kern="1200"><a:solidFill><a:schemeClr val="' + clr + '"/></a:solidFill><a:latin typeface="' + font + '"/><a:ea typeface="' + font.replace("lt", "ea") + '"/><a:cs typeface="' + font.replace("lt", "cs") + '"/></a:defRPr></a:lvl1pPr>'; };
    // the package: the presentation, one master with its two layouts, one theme, its properties
    parts["[Content_Types].xml"] = XHEAD + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
      '<Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Default Extension="jpg" ContentType="image/jpeg"/>' +
      [["/ppt/presentation.xml", CTP + "presentationml.presentation.main+xml"], ["/ppt/slideMasters/slideMaster1.xml", CTP + "presentationml.slideMaster+xml"], ["/ppt/slideLayouts/slideLayout1.xml", CTP + "presentationml.slideLayout+xml"],
        ["/ppt/slideLayouts/slideLayout2.xml", CTP + "presentationml.slideLayout+xml"], ["/ppt/theme/theme1.xml", CTP + "theme+xml"], ["/ppt/presProps.xml", CTP + "presentationml.presProps+xml"], ["/ppt/viewProps.xml", CTP + "presentationml.viewProps+xml"],
        ["/ppt/tableStyles.xml", CTP + "presentationml.tableStyles+xml"], ["/docProps/core.xml", "application/vnd.openxmlformats-package.core-properties+xml"], ["/docProps/app.xml", CTP + "extended-properties+xml"]]
        .map(function (t) { return '<Override PartName="' + t[0] + '" ContentType="' + t[1] + '"/>'; }).join("") + "@@SLIDE_TYPES@@</Types>";
    parts["_rels/.rels"] = rels(rel("rId1", REL + "officeDocument", "ppt/presentation.xml") + rel("rId2", "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", "docProps/core.xml") + rel("rId3", REL + "extended-properties", "docProps/app.xml"));
    parts["docProps/core.xml"] = XHEAD + '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>' + esc(title) + "</dc:title></cp:coreProperties>";
    parts["docProps/app.xml"] = XHEAD + '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><TotalTime>0</TotalTime></Properties>';
    parts["ppt/presentation.xml"] = XHEAD + "<p:presentation" + NSS + ' saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>@@SLIDE_IDS@@</p:sldIdLst>' +
      '<p:sldSz cx="' + cx + '" cy="' + cy + '"' + (L.size === "4:3" ? ' type="screen4x3"' : "") + '/><p:notesSz cx="6858000" cy="9144000"/><p:defaultTextStyle><a:defPPr><a:defRPr lang="en-US"/></a:defPPr>' + lvl(18, "tx1", "+mn-lt") + "</p:defaultTextStyle></p:presentation>";
    parts["ppt/_rels/presentation.xml.rels"] = rels(rel("rId1", REL + "slideMaster", "slideMasters/slideMaster1.xml") + rel("rId2", REL + "theme", "theme/theme1.xml") + rel("rId3", REL + "presProps", "presProps.xml") +
      rel("rId4", REL + "viewProps", "viewProps.xml") + rel("rId5", REL + "tableStyles", "tableStyles.xml") + "@@SLIDE_RELS@@");
    parts["ppt/presProps.xml"] = XHEAD + "<p:presentationPr" + NSS + "/>";
    parts["ppt/viewProps.xml"] = XHEAD + "<p:viewPr" + NSS + '><p:normalViewPr><p:restoredLeft sz="15620"/><p:restoredTop sz="94660"/></p:normalViewPr><p:slideViewPr><p:cSldViewPr snapToGrid="0"><p:cViewPr varScale="1"><p:scale><a:sx n="100" d="100"/><a:sy n="100" d="100"/></p:scale><p:origin x="0" y="0"/></p:cViewPr><p:guideLst/></p:cSldViewPr></p:slideViewPr><p:gridSpacing cx="76200" cy="76200"/></p:viewPr>';
    parts["ppt/tableStyles.xml"] = XHEAD + '<a:tblStyleLst xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" def="{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}"/>';
    // the theme: its colours by the design theme's tokens (the brand's shades and the house face's), its two typefaces, and a presentation program's
    // full set of formats (three of each list: a presentation program asks to repair a theme without them)
    var sch = [["dk1", hex("dark", "#000000")], ["lt1", hex("white", "#FFFFFF")], ["dk2", hex("deep", "#000000")], ["lt2", hex("panel", "#FFFFFF")], ["accent1", hex("brand", "#000000")], ["accent2", hex("strong", "#000000")], ["accent3", hex("ink", "#000000")],
      ["accent4", hex("deep", "#000000")], ["accent5", hex("grey", "#000000")], ["accent6", hex("dark", "#000000")], ["hlink", hex("strong", "#000000")], ["folHlink", hex("grey", "#000000")]];
    var three = function (x) { return x + x + x; }, ph = function (mod) { return '<a:solidFill><a:schemeClr val="phClr"' + (mod ? ">" + mod + "</a:schemeClr>" : "/>") + "</a:solidFill>"; };
    var tn = esc(name || "Theme");
    parts["ppt/theme/theme1.xml"] = XHEAD + '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="' + tn + '"><a:themeElements><a:clrScheme name="' + tn + '">' + sch.map(function (c) { return "<a:" + c[0] + '><a:srgbClr val="' + c[1] + '"/></a:' + c[0] + ">"; }).join("") + "</a:clrScheme>" +
      '<a:fontScheme name="' + tn + '"><a:majorFont><a:latin typeface="' + esc(FF.head) + '"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="' + esc(FF.body) + '"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme>' +
      '<a:fmtScheme name="' + tn + '"><a:fillStyleLst>' + ph() + ph('<a:tint val="50000"/>') + ph('<a:shade val="80000"/>') + "</a:fillStyleLst><a:lnStyleLst>" +
      [6350, 12700, 19050].map(function (w) { return '<a:ln w="' + w + '" cap="flat" cmpd="sng" algn="ctr">' + ph() + '<a:prstDash val="solid"/><a:miter lim="800000"/></a:ln>'; }).join("") + "</a:lnStyleLst><a:effectStyleLst>" + three("<a:effectStyle><a:effectLst/></a:effectStyle>") + "</a:effectStyleLst>" +
      "<a:bgFillStyleLst>" + ph() + ph('<a:tint val="95000"/>') + ph('<a:shade val="90000"/>') + "</a:bgFillStyleLst></a:fmtScheme></a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>";
    // the master: a white ground, the title's placeholder where the theme's Main has its title, a presentation program's colour map, its two
    // layouts, and the text styles in the theme's two typefaces and the Look's sizes
    var tbody = '<p:txBody><a:bodyPr vert="horz" lIns="0" tIns="0" rIns="0" bIns="0" rtlCol="0" anchor="ctr"><a:noAutofit/></a:bodyPr><a:lstStyle/><a:p><a:endParaRPr lang="en-US"/></a:p></p:txBody>';
    parts["ppt/slideMasters/slideMaster1.xml"] = XHEAD + "<p:sldMaster" + NSS + '><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree>' + GRP +
      '<p:sp><p:nvSpPr><p:cNvPr id="2" name="Title"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm>' + tx + '</a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>' + tbody + "</p:sp>" +
      '</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>' +
      '<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/><p:sldLayoutId id="2147483650" r:id="rId2"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle>' + lvl(L.sizes.title, "accent2", "+mj-lt", '<a:lnSpc><a:spcPct val="90000"/></a:lnSpc><a:spcBef><a:spcPct val="0"/></a:spcBef><a:buNone/>') + "</p:titleStyle>" +
      "<p:bodyStyle>" + lvl(L.sizes.body, "tx1", "+mn-lt", '<a:lnSpc><a:spcPct val="100000"/></a:lnSpc><a:spcBef><a:spcPts val="0"/></a:spcBef><a:buNone/>') + "</p:bodyStyle><p:otherStyle>" + lvl(18, "tx1", "+mn-lt") + "</p:otherStyle></p:txStyles></p:sldMaster>";
    parts["ppt/slideMasters/_rels/slideMaster1.xml.rels"] = rels(rel("rId1", REL + "slideLayout", "../slideLayouts/slideLayout1.xml") + rel("rId2", REL + "slideLayout", "../slideLayouts/slideLayout2.xml") + rel("rId3", REL + "theme", "../theme/theme1.xml"));
    parts["ppt/slideLayouts/slideLayout1.xml"] = XHEAD + "<p:sldLayout" + NSS + ' type="titleOnly" preserve="1"><p:cSld name="Main"><p:spTree>' + GRP +
      '<p:sp><p:nvSpPr><p:cNvPr id="2" name="Title 1"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr><p:spPr/>' + tbody.replace(/<a:bodyPr[^>]*>[\s\S]*?<\/a:bodyPr>/, "<a:bodyPr/>") + "</p:sp></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>";
    parts["ppt/slideLayouts/slideLayout2.xml"] = XHEAD + "<p:sldLayout" + NSS + ' type="blank" preserve="1"><p:cSld name="Blank"><p:spTree>' + GRP + "</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>";
    parts["ppt/slideLayouts/_rels/slideLayout1.xml.rels"] = parts["ppt/slideLayouts/_rels/slideLayout2.xml.rels"] = rels(rel("rId1", REL + "slideMaster", "../slideMasters/slideMaster1.xml"));
    // the cover and the closing slide designed on the canvas, on "Blank": the cover's title and presenter's line are the markers the
    // export fills (the deck's title, the presenter and the date asked when downloading); a closing slide with no picture of its
    // own takes the deck's ground when it is dark, as the screen has it (present.js, dressSpecial). One the theme designs (`o.ends`,
    // plan step S7: its objects, ground, picture and files, in the theme's look) stands in the house's place
    function endOne(which, words) {
      var E = o.ends && o.ends[which] && Array.isArray(o.ends[which].objs) && !o.ends[which].up ? o.ends[which] : null;      // a file of the theme's own made editable is grafted, then patched (`patch`)
      // (a presentation's own cover or closing brings the look and the colours of the theme it was copied from: plan step S12d)
      return end(E || C.canvas(th, which), { look: E && (E.look || o.ends.look) ? E.look || o.ends.look : L, palette: E && E.colours ? C.palette(E.colours) : P, ground: gd, words: words, title: o.title, which: which, files: E ? E.files : o.files, bytes: o.bytes }).then(function (r) {
        r.media.forEach(function (m) { parts["ppt/media/" + m.name] = m.bytes; });
        return { xml: r.xml, rels: layout(2) + r.rels, plain: r.plain, left: r.left };
      });
    }
    return Promise.all([endOne("cover", { title: "@@TITLE@@", by: o.byOwn ? "" : "@@BYLINE@@" }), endOne("closing", {})]).then(function (e) {      // `byOwn`: the presenter's line typed on a presentation's own cover stays

      return { parts: parts, slides: { content: { xml: slide("@@SHAPES@@", bg((main.ground || {}).c, ((main.ground || {}).pic || {}).g)), rels: layout(1) }, cover: e[0], closing: e[1] }, own: true, size: [S.w, S.h] };
    });
  }
  // a presentation's own sections in its file (plan step NF4): the presentation format's own list of sections, the extension of the
  // presentation part a presentation program writes (`p14:sectionLst`), each slide in exactly one section by its id in `p:sldIdLst` (256 for
  // the first). `runs`: [{ name, n }] in order, `n` the number of slides each holds, every slide of the file in one (a slide before the first
  // section of its own is in a first section of its own name, as a presentation program asks of every slide). The answer is the `p:extLst` to
  // close `p:presentation` with, "" for no run. A pure rule: names are plain text, written escaped
  function sections(runs) {
    var at = 256, out = (runs || []).filter(function (r) { return r && r.n > 0; }).map(function (r, i) {
      var h = ("000000000000" + (i + 1).toString(16)).slice(-12).toUpperCase(), ids = "";
      for (var k = 0; k < r.n; k++) ids += '<p14:sldId id="' + (at++) + '"/>';
      return '<p14:section name="' + esc(String(r.name || "").replace(/[\u0000-\u001f]/g, " ").trim() || "Untitled section") + '" id="{6D616461-7653-4543-8000-' + h + '}"><p14:sldIdLst>' + ids + "</p14:sldIdLst></p14:section>";
    }).join("");
    return out ? '<p:extLst><p:ext uri="{521415D9-36F7-43E2-AB2F-B90AF26B5E84}"><p14:sectionLst xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main">' + out + "</p14:sectionLst></p:ext></p:extLst>" : "";
  }
  // ---- notes for the presenter in the file (plan step ST4; the owner's observation 174, "S6 a step's own pace and a note for the
  // presenter"): the format's own notes pages. Pure: words in, parts out.
  //   notesText(slide, steps, at) -> the words of one slide's notes page: the slide's own notes, then each step's note by step, in order
  //     ("Step 2 · Its name: the note"); `at` a step's place: that step's note alone (a slide per step); none: every step's. "" where
  //     there is nothing to say
  //   notesMaster() -> { xml, rels } the one notes master (its theme a copy of the slide's: `ppt/theme/theme2.xml`)
  //   notesPage(text, slide) -> { xml, rels } a notes page of one slide (`slide` its part's name, "slide3.xml"), a paragraph a line
  function notesText(slide, steps, at) {
    var out = [], one = typeof at === "number" && at >= 0;
    var clean = function (t) { return typeof t === "string" ? t.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").replace(/\r/g, "").trim() : ""; };
    if (clean(slide)) out.push(clean(slide));
    (Array.isArray(steps) ? steps : []).forEach(function (s, i) {
      if (!s || typeof s !== "object" || (one && i !== at)) return; var t = clean(s.nt); if (!t) return;
      out.push("Step " + (i + 1) + (clean(s.name) ? " · " + clean(s.name) : "") + ": " + t);
    });
    return out.join("\n\n").slice(0, 8000);
  }
  var NREL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/";
  function nph(id, name, type, idx, x, y, w, h, body) {
    return '<p:sp><p:nvSpPr><p:cNvPr id="' + id + '" name="' + name + '"/><p:cNvSpPr><a:spLocks noGrp="1"' + (type === "sldImg" ? ' noRot="1" noChangeAspect="1"' : "") + '/></p:cNvSpPr><p:nvPr><p:ph type="' + type + '"' + (idx ? ' idx="' + idx + '"' : "") + '/></p:nvPr></p:nvSpPr>' +
      '<p:spPr>' + (w ? '<a:xfrm><a:off x="' + x + '" y="' + y + '"/><a:ext cx="' + w + '" cy="' + h + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom>' : "") + '</p:spPr>' + (body == null ? "" : '<p:txBody><a:bodyPr/><a:lstStyle/>' + body + '</p:txBody>') + '</p:sp>';
  }
  function ntree(inner) { return '<p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>' + inner + '</p:spTree></p:cSld>'; }
  function notesMaster() {
    var map = '<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>';
    return { xml: XHEAD + "<p:notesMaster" + NSS + ">" + ntree(nph(2, "Slide Image Placeholder 1", "sldImg", 2, 381000, 685800, 6096000, 3429000, null) + nph(3, "Notes Placeholder 2", "body", 3, 685800, 4400550, 5486400, 3600450, '<a:p><a:endParaRPr lang="en-US"/></a:p>')) + map + "</p:notesMaster>",
      rels: XHEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + NREL + 'theme" Target="../theme/theme2.xml"/></Relationships>' };
  }
  function notesPage(text, slide) {
    var paras = String(text || "").split("\n").map(function (l) { return l ? '<a:p><a:r><a:rPr lang="en-US" dirty="0"/><a:t>' + esc(l) + '</a:t></a:r></a:p>' : '<a:p><a:endParaRPr lang="en-US"/></a:p>'; }).join("") || '<a:p><a:endParaRPr lang="en-US"/></a:p>';
    return { xml: XHEAD + "<p:notes" + NSS + ">" + ntree(nph(2, "Slide Image Placeholder 1", "sldImg", 0, 0, 0, 0, 0, null) + nph(3, "Notes Placeholder 2", "body", 1, 0, 0, 0, 0, paras)) + '<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:notes>',
      rels: XHEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + NREL + 'notesMaster" Target="../notesMasters/notesMaster1.xml"/><Relationship Id="rId2" Type="' + NREL + 'slide" Target="../slides/' + slide + '"/></Relationships>' };
  }
  // ---- one endless canvas in the file (plan step AL7b; the owner's observation 176, "in a file the places as slides with morph"). Two pure
  // rules on a slide's text, which `present/export.js` asks once every place of a file is written:
  //   mapNames(xml, tag)      every top-level shape of the slide named "!!<tag>-…" (a name "!!x" becomes "!!<tag>-x", one already
  //                           "!!<tag>-…" stays, else its id): one thing, one name, on every slide it stands on (the format's morph)
  //   beside(xml, rels, others) -> { xml, rels }: the slide with other slides' shapes copied behind its own, each moved by `dx`, `dy`
  //                           inches (others: [{ xml, rels, dx, dy, tag }], `rels` the relationships as written for each slide): ids
  //                           renumbered after the slide's own (a joined line's ends with them, an end joined to nothing copied let go),
  //                           a picture's or a link's relationship copied under a new id (the media are shared by name), a placeholder
  //                           made a plain shape; a page number's field, the live code and a shape with no place of its own are not copied
  var MAP_TOP = /<(\/?)p:(sp|pic|grpSp|graphicFrame|cxnSp|contentPart)(?=[\s>\/])[^>]*?(\/?)>/g;
  function mapTree(x) {
    var a = x.indexOf("<p:spTree>"), b = x.lastIndexOf("</p:spTree>"); if (a < 0 || b < a) return null;
    var head = /^<p:spTree>\s*<p:nvGrpSpPr>[\s\S]*?<\/p:nvGrpSpPr>\s*<p:grpSpPr(?:\/>|>[\s\S]*?<\/p:grpSpPr>)/.exec(x.slice(a)), s = a + (head ? head[0].length : "<p:spTree>".length);
    return { at: s, end: b, inner: x.slice(s, b) };
  }
  function mapTops(inner, at) {                                     // the top-level shapes: their text, or with `at` { from, to, text }
    var out = [], d = 0, from = -1, m; MAP_TOP.lastIndex = 0;
    while ((m = MAP_TOP.exec(inner))) {
      if (m[1]) { d--; if (d === 0 && from >= 0) { out.push({ from: from, to: MAP_TOP.lastIndex, text: inner.slice(from, MAP_TOP.lastIndex) }); from = -1; } continue; }
      if (m[3]) { if (d === 0) out.push({ from: m.index, to: MAP_TOP.lastIndex, text: m[0] }); continue; }
      if (d === 0) from = m.index; d++;
    }
    return at ? out : out.map(function (e) { return e.text; });
  }
  function mapNames(xml, tag) {
    var x = String(xml || ""), T = mapTree(x); if (!T) return x;
    var rest = "", k = 0, to = "!!" + String(tag).replace(/[^\w-]/g, "") + "-";
    mapTops(T.inner, true).forEach(function (e) {
      rest += T.inner.slice(k, e.from) + e.text.replace(/<p:cNvPr\b[^>]*>/, function (c) {
        var id = (/\bid="(\d+)"/.exec(c) || [])[1] || "0", nm0 = (/\bname="([^"]*)"/.exec(c) || [])[1];
        var nm = nm0 && nm0.indexOf(to) === 0 ? nm0 : nm0 && /^!!/.test(nm0) ? to + nm0.slice(2) : to + id;
        return nm0 == null ? c.replace(/\bid="\d+"/, function (v) { return v + ' name="' + nm + '"'; }) : c.replace(/\bname="[^"]*"/, function () { return 'name="' + nm + '"'; });
      });
      k = e.to;
    });
    return x.slice(0, T.at) + rest + T.inner.slice(k) + x.slice(T.end);
  }
  function beside(xml, rels, others) {
    var x = String(xml || ""), T = mapTree(x), R = String(rels || ""); if (!T) return { xml: x, rels: R };
    var top = 1, more = "", added = {}, E = 914400;
    x.replace(/<p:cNvPr\b[^>]*\bid="(\d+)"/g, function (m, v) { top = Math.max(top, +v); return m; });
    (Array.isArray(others) ? others : []).forEach(function (o, k) {
      var OT = o && mapTree(String(o.xml || "")); if (!OT) return;
      var dx = Math.round((+o.dx || 0) * E), dy = Math.round((+o.dy || 0) * E), tag = String(o.tag || k).replace(/\W/g, ""), ids = {}, ors = String(o.rels || "");
      var els = mapTops(OT.inner).filter(function (el) { return !/type="(?:slidenum|sldNum)"/.test(el) && !/name="The live version"/.test(el) && /<a:off x="-?\d+" y="-?\d+"/.test(el); });
      els.forEach(function (el) { el.replace(/<p:cNvPr\b[^>]*\bid="(\d+)"/g, function (m, v) { if (!ids[v]) ids[v] = String(++top); return m; }); });
      els.forEach(function (el) {
        el = el.replace(/<a:off x="(-?\d+)" y="(-?\d+)"/, function (m, a, b) { return '<a:off x="' + (+a + dx) + '" y="' + (+b + dy) + '"'; });
        el = el.replace(/(<p:cNvPr\b[^>]*\bid=")(\d+)"/g, function (m, a, v) { return a + ids[v] + '"'; });
        el = el.replace(/<a:(stCxn|endCxn) id="(\d+)" idx="\d+"\/>/g, function (m, w, v) { return ids[v] ? m.replace('id="' + v + '"', 'id="' + ids[v] + '"') : ""; });
        el = el.replace(/<p:nvPr>\s*<p:ph\b[^>]*\/>\s*<\/p:nvPr>/g, "<p:nvPr/>").replace(/<p:cNvSpPr>\s*<a:spLocks noGrp="1"\/>\s*<\/p:cNvSpPr>/g, "<p:cNvSpPr/>");
        el = el.replace(/\br:(embed|id|link|pict)="([^"]+)"/g, function (m, w, v) {
          var nv = "rIdB" + tag + v.replace(/\W/g, ""), re = new RegExp('<Relationship\\b[^>]*\\bId="' + v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + '"[^>]*\\/>'), rel = re.exec(ors);
          if (!rel) return m;
          if (!added[nv]) { added[nv] = 1; R += rel[0].replace(/\bId="[^"]*"/, 'Id="' + nv + '"'); }
          return "r:" + w + '="' + nv + '"';
        });
        more += el;
      });
    });
    return { xml: x.slice(0, T.at) + more + x.slice(T.at), rels: R };
  }
  PORTAL.deckfile = { notesText: notesText, notesMaster: notesMaster, notesPage: notesPage, sections: sections, draw: draw, parsePath: parsePath, ids: ids, objects: objects, pkg: pkg, groundGrad: groundGrad, patch: patch, prune: prune, winGeom: winGeom, mapNames: mapNames, beside: beside };
})();
