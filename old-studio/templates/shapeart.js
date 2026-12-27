// A shape of a slide and its words, drawn (PORTAL.shapeArt): the one drawing for a slide read, the editing screen, a tile's small picture, the show
// and the presentation's picture. It was a part of the presenter (present/shapes.js) and is moved here as it was (step SZ1, decision 10084): the
// presenter comes after the first screen, a slide's shapes are on it. draw(q, px, font) -> an element; `px` pixels to the inch.
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs) { var e = document.createElement(tag), k; for (k in attrs || {}) { if (k === "text") e.textContent = attrs[k]; else if (attrs[k] != null) e.setAttribute(k, attrs[k]); } return e; }
  // ---- a shape of the theme's slides (the owner, 9 December 2026, observation 6, item w; templates/canvas.js, geom): its outline as the presentation format's own preset draws it (`d`, in points, with a line's arrowheads), its fill (a colour, a gradient
  // of two, transparency), its outline (colour, width, dash), its shadow, rotated and flipped, with its words (never flipped: a shape
  // flipped upside down turns its words, as a presentation program does); an icon as its drawing in the fill's colour, a picture stretched to its
  // place. `px` is pixels to the inch, `font` the words' font when the shape names none. Drawn the same on a slide and on the preview.
  // a picture's address written into a drawing's markup is a picture's data and nothing more (step SEC, the deep review's S12.2)
  var SH_PIC = /^data:image\/(png|jpeg|gif|webp|bmp|svg\+xml);base64,[A-Za-z0-9+\/]+=*$/;
  var SH_HEX = /^#[0-9A-F]{6}$/i, shN = 0, LV_PALE = 0.25;      // the part of a shape above its figure (plan step SH7), as pale as a block's track
  function shapeEl(q, px, font) {
    if (!q || !(q.w >= 0) || !(q.h >= 0)) return null;
    var f = q.f || {}, W = q.w * px, H = q.h * px, k = px / 72, nd = el("div", { class: "pz-shp", "data-kind": q.k }), al = 1 - (+f.fa || 0) / 100;
    nd.style.cssText = "position:absolute;left:" + q.x * px + "px;top:" + q.y * px + "px;width:" + W + "px;height:" + H + "px;pointer-events:none" + (q.rot ? ";rotate:" + q.rot + "deg" : "");
    var svg = document.createElementNS(NS, "svg"), g = document.createElementNS(NS, "g"), defs = null;
    svg.setAttribute("width", String(Math.max(W, 1))); svg.setAttribute("height", String(Math.max(H, 1))); svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;left:0;top:0;overflow:visible" + (f.sh ? ";filter:drop-shadow(0 " + 0.04 * px + "px " + 0.06 * px + "px rgba(16,24,40,.3))" : "");
    g.setAttribute("transform", (q.fh ? "translate(" + W + " 0) scale(-1 1) " : "") + (q.fv ? "translate(0 " + H + ") scale(1 -1) " : "") + "scale(" + k + ")");
    var fill = "none", ln = SH_HEX.test(f.ln || "") ? f.ln : "", W72 = q.w * 72, H72 = q.h * 72, CV = PORTAL.canvas || {}, dd = "", SHADED = CV.SHADED || {};
    var stopsSvg = function (L) { return L.map(function (st) { return '<stop offset="' + st.p / 100 + '" stop-color="' + st.c + '"' + (st.a ? ' stop-opacity="' + (1 - st.a / 100) + '"' : "") + "/>"; }).join(""); };
    // a fill of another kind (round step R11): a picture or a texture laid in a pattern (stretched to the box, or tiled at its size), a
    // pattern of the file format's own in its two colours, a gradient that runs from the middle as a rectangle (and as the form's own
    // outline: drawn as the rectangle here)
    if (q.k !== "icon" && (f.fk === "pic" || f.fk === "tex") && SH_PIC.test(f.fsrc || "")) {
      var pid = "pzsg" + (++shN), tl = f.fk === "tex" || (f.fpic && f.fpic.tile), tw = f.fk === "tex" ? f.ftw : (f.fpic.tw || 1) * 72, th = f.fk === "tex" ? f.fth : (f.fpic.th || 1) * 72;
      if (!tl) { tw = W72; th = H72; }
      dd += '<pattern id="' + pid + '" patternUnits="userSpaceOnUse" width="' + Math.max(0.5, tw) + '" height="' + Math.max(0.5, th) + '"><image href="' + f.fsrc + '" width="' + Math.max(0.5, tw) + '" height="' + Math.max(0.5, th) + '" preserveAspectRatio="none"/></pattern>'; fill = "url(#" + pid + ")";
    }
    else if (q.k !== "icon" && f.fk === "pat" && CV.patternTile) {
      var pt0 = CV.patternTile(f.pat, SH_HEX.test(f.fill || "") ? f.fill : "", SH_HEX.test(f.fill2 || "") ? f.fill2 : ""), pid2 = "pzsg" + (++shN);
      dd += '<pattern id="' + pid2 + '" patternUnits="userSpaceOnUse" width="' + pt0.w + '" height="' + pt0.h + '" patternTransform="scale(' + (1 / (0.75 * k)).toFixed(4) + ')">' + pt0.svg + "</pattern>"; fill = "url(#" + pid2 + ")";      // a dot a pixel of the screen at any size, as a presentation program draws a pattern
    }
    else if (SH_HEX.test(f.fill || "") && q.k !== "icon" && (f.grad === "rect" || f.grad === "path") && (SH_HEX.test(f.fill2 || "") || (CV.stops && CV.stops(f)))) {
      var rs = (CV.stops && CV.stops(f)) || [{ p: 0, c: f.fill }, { p: 100, c: f.fill2 }], pid3 = "pzsg" + (++shN), cx = W72 / 2, cy = H72 / 2, rg = stopsSvg(rs), tri = "";
      [[[0, 0], [W72, 0], [cx, 0]], [[W72, 0], [W72, H72], [W72, cy]], [[W72, H72], [0, H72], [cx, H72]], [[0, H72], [0, 0], [0, cy]]].forEach(function (T, i) {
        var gi = pid3 + "t" + i; dd += '<linearGradient id="' + gi + '" gradientUnits="userSpaceOnUse" x1="' + cx + '" y1="' + cy + '" x2="' + T[2][0] + '" y2="' + T[2][1] + '">' + rg + "</linearGradient>";
        tri += '<path d="M' + cx + " " + cy + " L" + T[0][0] + " " + T[0][1] + " L" + T[1][0] + " " + T[1][1] + ' Z" fill="url(#' + gi + ')" stroke="url(#' + gi + ')" stroke-width="0.4"/>';
      });
      dd += '<pattern id="' + pid3 + '" patternUnits="userSpaceOnUse" width="' + Math.max(0.5, W72) + '" height="' + Math.max(0.5, H72) + '">' + tri + "</pattern>"; fill = "url(#" + pid3 + ")";
    }
    else if (SH_HEX.test(f.fill || "") && q.k !== "icon") {
      if (PORTAL.canvas && PORTAL.canvas.stops && PORTAL.canvas.stops(f) && f.gs.every(function (st) { return SH_HEX.test(st.c || ""); })) {      // a gradient's own stops and its angle (round step R6b)
        var gid = "pzsg" + (++shN), gst = f.gs.map(function (st) { return '<stop offset="' + st.p / 100 + '" stop-color="' + st.c + '"' + (st.a ? ' stop-opacity="' + (1 - st.a / 100) + '"' : "") + "/>"; }).join(""), ga = (f.ga != null ? +f.ga : 90) * Math.PI / 180, gx = Math.cos(ga) / 2, gy = Math.sin(ga) / 2;
        defs = document.createElementNS(NS, "defs");
        defs.innerHTML = f.grad === "rad" ? '<radialGradient id="' + gid + '" cx="0.5" cy="0.5" r="0.71">' + gst + "</radialGradient>" : '<linearGradient id="' + gid + '" x1="' + (0.5 - gx) + '" y1="' + (0.5 - gy) + '" x2="' + (0.5 + gx) + '" y2="' + (0.5 + gy) + '">' + gst + "</linearGradient>"; fill = "url(#" + gid + ")";
      }
      else if (SH_HEX.test(f.fill2 || "")) { var id = "pzsg" + (++shN), stops = '<stop offset="0" stop-color="' + f.fill + '"/><stop offset="1" stop-color="' + f.fill2 + '"/>'; defs = document.createElementNS(NS, "defs");
        defs.innerHTML = f.grad === "rad" ? '<radialGradient id="' + id + '" cx="0.5" cy="0.5" r="0.5">' + stops + "</radialGradient>" : '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' + stops + "</linearGradient>"; fill = "url(#" + id + ")"; }      // a radial one from the middle (`grad`: rad), as a presentation program's path gradient
      else fill = f.fill;
    }
    var lw = f.lw != null ? +f.lw : 1, dp = PORTAL.canvas && PORTAL.canvas.dash ? PORTAL.canvas.dash(f) : null, dash = dp ? PORTAL.canvas.DASHES[dp].map(function (v) { return v * lw; }).join(" ") : f.ld === "dash" ? 4 * lw + " " + 3 * lw : f.ld === "dot" ? lw + " " + 1.6 * lw : "";      // a file's exact pattern (round step R6c)
    if (q.k === "icon") {                                           // the icon's drawing (24 by 24) fitted in its place, in the fill's colour
      var sz = Math.min(q.w, q.h) * 72, gi = document.createElementNS(NS, "g"), ic = SH_HEX.test(f.fill || "") ? f.fill : ln || "#1F2933";
      gi.setAttribute("transform", "translate(" + (q.w * 72 - sz) / 2 + " " + (q.h * 72 - sz) / 2 + ") scale(" + sz / 24 + ")");
      (q.ip || []).forEach(function (d) { var pa = document.createElementNS(NS, "path"); pa.setAttribute("d", d); pa.setAttribute("fill", "none"); pa.setAttribute("stroke", ic); pa.setAttribute("stroke-opacity", String(al)); pa.setAttribute("stroke-width", "1.8"); pa.setAttribute("stroke-linecap", "round"); pa.setAttribute("stroke-linejoin", "round"); gi.appendChild(pa); });
      g.appendChild(gi);
    } else if (q.k !== "pic") {
      // a line's own (round step R11): its transparency, its gradient across its box, its join, and a compound line (two or three lines
      // side by side) cut out of one wide line by a mask; one thick beside one thin is drawn as two even lines here
      var lop = 1 - (+f.lt || 0) / 100, lg = CV.lstops ? CV.lstops(f) : null, paint = ln, lgEnd = ln;
      if (ln && lg && lg.every(function (st) { return SH_HEX.test(st.c || ""); })) {
        var lid = "pzsg" + (++shN), la = (f.lga || 0) * Math.PI / 180, ux = Math.cos(la), uy = Math.sin(la), ex = (Math.abs(W72 * ux) + Math.abs(H72 * uy)) / 2 || 1;
        dd += '<linearGradient id="' + lid + '" gradientUnits="userSpaceOnUse" x1="' + (W72 / 2 - ux * ex) + '" y1="' + (H72 / 2 - uy * ex) + '" x2="' + (W72 / 2 + ux * ex) + '" y2="' + (H72 / 2 + uy * ex) + '">' + stopsSvg(lg) + "</linearGradient>"; paint = "url(#" + lid + ")";
        // each head in the colour the gradient has where it stands (its start at the box's first corner, its end at the last)
        var at = function (px0, py0) { var t = Math.max(0, Math.min(100, (((px0 - W72 / 2) * ux + (py0 - H72 / 2) * uy) / (2 * ex) + 0.5) * 100)), i0 = 0; while (i0 < lg.length - 1 && lg[i0 + 1].p < t) i0++; var A = lg[i0], B = lg[Math.min(i0 + 1, lg.length - 1)], k0 = B.p > A.p ? (t - A.p) / (B.p - A.p) : 0, h = "#";
          [1, 3, 5].forEach(function (j) { var c0 = Math.round(parseInt(A.c.substr(j, 2), 16) * (1 - k0) + parseInt(B.c.substr(j, 2), 16) * k0); h += (c0 < 16 ? "0" : "") + c0.toString(16); }); return h.toUpperCase(); };
        ln = at(0, 0); lgEnd = at(W72, H72);
      }
      var BANDS = { dbl: [1, 1 / 3], thickThin: [1, 1 / 3], thinThick: [1, 1 / 3], tri: [1, 5 / 7, 3 / 7] }, bands = ln && BANDS[f.cmpd], heads = 0;
      (q.d || []).forEach(function (x) {
      var pa = document.createElementNS(NS, "path"); pa.setAttribute("d", x[0]);
      if (x[3] === "head") { pa.setAttribute("data-head", "1"); pa.setAttribute("fill", ln ? (heads++ === 0 && /a1/.test(q.hd || "") ? ln : lgEnd) : "none"); pa.setAttribute("stroke", "none"); if (ln && lop < 1) pa.setAttribute("fill-opacity", String(lop)); }
      else {
        // a face of a shape with depth (plan step SH10; the owner's observation 238: "Front keeps the fill"): with a gradient, a picture, a
        // texture or a pattern the front wears the fill and a face takes the fill's main colour, then its shade
        var main = SHADED[x[3]] && /^url\(/.test(fill) ? (SH_HEX.test(f.fill || "") ? f.fill : ln || "#7A8794") : fill;
        pa.setAttribute("fill", x[1] ? main : "none"); if (x[1] && fill !== "none" && al < 1) pa.setAttribute("fill-opacity", String(al));
        if (x[1] && (x[0].match(/M/g) || []).length > 1) pa.setAttribute("fill-rule", "evenodd");      // a form with a hole (a frame, a ring) keeps it open
        if (x[2] && ln && bands && x[3] !== "vee") {
          var mid = "pzsg" + (++shN), W0 = Math.max(lw, 0.25), mk = "";
          bands.forEach(function (b, i) { mk += '<path d="' + x[0] + '" fill="none" stroke="' + (i % 2 ? "#000" : "#fff") + '" stroke-width="' + W0 * b + '" stroke-linejoin="' + ({ bev: "bevel", mit: "miter" }[f.jn] || "round") + '" stroke-linecap="' + ({ rnd: "round", sq: "square" }[f.cap] || "butt") + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + "/>"; });
          dd += '<mask id="' + mid + '" maskUnits="userSpaceOnUse" x="-100000" y="-100000" width="200000" height="200000">' + mk + "</mask>";
          var pb = document.createElementNS(NS, "path"); pb.setAttribute("d", x[0]); pb.setAttribute("fill", "none"); pb.setAttribute("stroke", paint); pb.setAttribute("stroke-width", String(W0)); pb.setAttribute("mask", "url(#" + mid + ")"); pb.setAttribute("data-cmpd", f.cmpd);
          pb.setAttribute("stroke-linejoin", { bev: "bevel", mit: "miter" }[f.jn] || "round"); if (dash) pb.setAttribute("stroke-dasharray", dash); if (lop < 1) pb.setAttribute("stroke-opacity", String(lop));
          if (f.cap) pb.setAttribute("stroke-linecap", f.cap === "rnd" ? "round" : "square");
          pa.setAttribute("stroke", "none"); g.appendChild(pa); g.appendChild(pb); return;
        }
        if (x[2] && ln) { pa.setAttribute("stroke", paint); pa.setAttribute("stroke-width", String(Math.max(lw, 0.25))); pa.setAttribute("stroke-linejoin", { bev: "bevel", mit: "miter" }[f.jn] || "round"); if (lop < 1) pa.setAttribute("stroke-opacity", String(lop)); if (dash) pa.setAttribute("stroke-dasharray", dash); if (f.cap) pa.setAttribute("stroke-linecap", f.cap === "rnd" ? "round" : "square"); else if (/line|arrow|elbow/.test(q.k) || !x[1]) pa.setAttribute("stroke-linecap", f.ld === "dot" ? "round" : "butt"); }
        else pa.setAttribute("stroke", "none");
        if (x[3] === "vee" && ln) { pa.setAttribute("stroke-linejoin", "miter"); pa.setAttribute("stroke-miterlimit", "8"); pa.setAttribute("stroke-linecap", "butt"); pa.removeAttribute("stroke-dasharray"); }      // an open head: two strokes that meet in a point
      }
      g.appendChild(pa);
      // a part the format draws lighter or darker than the shape's fill (plan step SH1: a cube's sides, a bevel's edges, a button's
      // mark): white or black laid over it, at the format's own two strengths
      if (SHADED[x[3]] && x[1] && fill !== "none") { var sd = document.createElementNS(NS, "path"); sd.setAttribute("d", x[0]); sd.setAttribute("fill", SHADED[x[3]][0]); sd.setAttribute("fill-opacity", String(SHADED[x[3]][1] * al)); sd.setAttribute("stroke", "none"); sd.setAttribute("data-shade", x[3]); g.appendChild(sd); }
      });
    }
    // a shape that fills to a figure (plan step SH7; the owner's observation 172, idea 5: "it fills like a glass, to 72% when the figure is
    // 72%"): its filled paths drawn again inside the lower share of its box, the rest of the form pale; its outline as it is
    if (typeof q.lv === "number" && isFinite(q.lv) && q.k !== "pic" && q.k !== "icon" && g.firstChild) {
      var lvk = Math.max(0, Math.min(1, q.lv)), cid = "pzlv" + (++shN), cdefs = document.createElementNS(NS, "defs"), cp = document.createElementNS(NS, "clipPath"), cr = document.createElementNS(NS, "rect"), levelG = document.createElementNS(NS, "g");
      cp.setAttribute("id", cid); cp.setAttribute("clipPathUnits", "userSpaceOnUse"); cr.setAttribute("x", "-1"); cr.setAttribute("width", String(W72 + 2));
      cr.setAttribute("y", String(q.fv ? -1 : H72 * (1 - lvk))); cr.setAttribute("height", String(H72 * lvk + 1)); cp.appendChild(cr); cdefs.appendChild(cp); svg.insertBefore(cdefs, svg.firstChild);
      Array.prototype.forEach.call(g.querySelectorAll("path"), function (pa) {
        var fl0 = pa.getAttribute("fill"); if (!fl0 || fl0 === "none") return;
        var c2 = pa.cloneNode(false); c2.setAttribute("stroke", "none"); c2.removeAttribute("mask"); levelG.appendChild(c2);
        pa.setAttribute("fill-opacity", String(LV_PALE * (+pa.getAttribute("fill-opacity") || 1)));
      });
      levelG.setAttribute("clip-path", "url(#" + cid + ")"); levelG.setAttribute("data-level", String(Math.round(lvk * 1000) / 1000)); g.appendChild(levelG);
    }
    // the hand-drawn look (plan step SH6; the owner's observation 172, idea 3: "a sketched outline, as if drawn with a pen on a whiteboard,
    // with a marker stroke"): the shape's marks a little unsteady by the canvas's one rule (`handFx`, the living blocks' own), its outline
    // a marker's (round ends and joins, a point and a half at least) and drawn twice, the second time by another hand; never its words
    if (f.hw > 0 && CV.handFx && q.k !== "pic" && q.k !== "icon" && g.firstChild) {
      var hid = "pzsh" + (++shN), hg = document.createElementNS(NS, "g"), hg2 = document.createElementNS(NS, "g");
      while (g.firstChild) hg.appendChild(g.firstChild);
      Array.prototype.forEach.call(hg.querySelectorAll("path"), function (pa) {
        var sk = pa.getAttribute("stroke"); if (!sk || sk === "none" || pa.hasAttribute("mask") || pa.hasAttribute("data-shade")) return;
        pa.setAttribute("stroke-linecap", "round"); pa.setAttribute("stroke-linejoin", "round"); pa.setAttribute("stroke-width", String(Math.max(1.5, +pa.getAttribute("stroke-width") || 0)));
        var c2 = pa.cloneNode(false); c2.setAttribute("fill", "none"); c2.setAttribute("stroke-opacity", String(0.7 * (+pa.getAttribute("stroke-opacity") || 1))); hg2.appendChild(c2);
      });
      hg.setAttribute("filter", CV.handFx(svg, hid, q.w, q.h, { unit: 72, amount: f.hw, seed: f.hs || 0 })); hg.setAttribute("data-hand", "1"); g.appendChild(hg);
      if (hg2.firstChild) { hg2.setAttribute("filter", CV.handFx(svg, hid + "b", q.w, q.h, { unit: 72, amount: f.hw, seed: (f.hs || 0) + 7 })); hg2.setAttribute("data-hand", "2"); g.appendChild(hg2); }
    }
    // round step R12, effects inside the drawing (as near as a browser can; the file says them exactly): an inner shadow, the 3-D
    // format's bevel lit by its lighting in its material, its contour and its depth as the turn shows it; a shadow of its own size or
    // laid in perspective as a copy of the form behind it
    if (q.k !== "pic" && q.k !== "icon" && Array.isArray(f.fx) && f.fx.length) {
      var FXA = 35, fxl = f.fx, fid = "pzsf" + (++shN), body0 = "", top = [], under = "", HEXF = function (c, d) { return SH_HEX.test(c || "") ? c : d; };
      fxl.forEach(function (e) {
        if (e.t === "inner") { var ic0 = HEXF(e.c, "#000000"), ia = (e.a != null ? e.a : FXA) / 100; body0 += '<feComponentTransfer in="SourceAlpha" result="' + fid + 'i0"><feFuncA type="table" tableValues="1 0"/></feComponentTransfer><feGaussianBlur in="' + fid + 'i0" stdDeviation="' + (e.b || 0) / 2 + '"/><feOffset dx="' + (e.x || 0) + '" dy="' + (e.y || 0) + '" result="' + fid + 'i1"/><feFlood flood-color="' + ic0 + '" flood-opacity="' + ia + '"/><feComposite in2="' + fid + 'i1" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="' + fid + 'in"/>'; top.push(fid + "in"); }
        if (e.t === "3d") {
          var LT = { threePt: [225, 45, 1], balanced: [225, 55, 0.9], soft: [225, 60, 0.6], harsh: [225, 30, 1.3], flood: [270, 70, 1.1], contrast: [200, 25, 1.4], morning: [160, 35, 0.9], sunrise: [120, 20, 1], sunset: [60, 20, 1], chilly: [250, 45, 0.9], freezing: [270, 50, 0.8], flat: [270, 90, 0.5], twoPt: [210, 40, 1], glow: [270, 80, 0.7], brightRoom: [270, 65, 1.2] }[e.lit || "threePt"] || [225, 45, 1];
          var MT = { matte: [0.2, 8], warmMatte: [0.35, 10], plastic: [0.8, 20], metal: [1.3, 30], dkEdge: [0.5, 12], softEdge: [0.4, 10], flat: [0, 1], softmetal: [1, 18], clear: [1, 40], powder: [0.15, 6] }[e.mat || "warmMatte"] || [0.35, 10];
          if (e.bv) { var bw0 = e.bw != null ? e.bw : 6, bh0 = e.bh != null ? e.bh : 6; body0 += '<feGaussianBlur in="SourceAlpha" stdDeviation="' + Math.max(0.3, bw0 / 2) + '" result="' + fid + 'b0"/><feDiffuseLighting in="' + fid + 'b0" surfaceScale="' + Math.max(0.5, bh0 / 2) + '" diffuseConstant="1" lighting-color="#FFFFFF" result="' + fid + 'b1"><feDistantLight azimuth="' + LT[0] + '" elevation="' + LT[1] + '"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="' + fid + 'b1" operator="arithmetic" k1="' + LT[2] + '" k2="' + (1 - LT[2] * 0.6).toFixed(2) + '" k3="0" k4="0" result="' + fid + 'b2"/>' + (MT[0] ? '<feSpecularLighting in="' + fid + 'b0" surfaceScale="' + Math.max(0.5, bh0 / 2) + '" specularConstant="' + MT[0] + '" specularExponent="' + MT[1] + '" lighting-color="#FFFFFF" result="' + fid + 'b3"><feDistantLight azimuth="' + LT[0] + '" elevation="' + LT[1] + '"/></feSpecularLighting><feComposite in="' + fid + 'b3" in2="SourceAlpha" operator="in" result="' + fid + 'b4"/>' : ""); top.unshift(fid + "b2"); if (MT[0]) top.push(fid + "b4"); }
          if (e.cw && SH_HEX.test(e.cc || "")) under += '<feMorphology in="SourceAlpha" operator="dilate" radius="' + e.cw + '" result="' + fid + 'm0"/><feFlood flood-color="' + e.cc + '"/><feComposite in2="' + fid + 'm0" operator="in"/><feComposite in2="SourceAlpha" operator="out" result="' + fid + 'c0"/>';
          var dx0 = -Math.sin((e.rx || 0) * Math.PI / 180), dy0 = Math.sin((e.ry || 0) * Math.PI / 180), dz0 = Math.min(40, e.dz || 0);
          if (dz0 && (dx0 || dy0)) { var dm = ""; for (var di = 1; di <= 8; di++) dm += '<feMergeNode in="' + fid + 'd' + di + '"/>'; for (var dj = 1; dj <= 8; dj++) under += '<feOffset in="SourceAlpha" dx="' + dx0 * dz0 * dj / 8 + '" dy="' + dy0 * dz0 * dj / 8 + '" result="' + fid + 'd' + dj + '"/>'; under += '<feMerge result="' + fid + 'd0">' + dm + '</feMerge><feFlood flood-color="' + HEXF(e.dc, "#555555") + '"/><feComposite in2="' + fid + 'd0" operator="in" result="' + fid + 'd9"/>'; }
        }
      });
      if (body0 || under) {
        var base = top.length && top[0].slice(-2) === "b2" ? top.shift() : "SourceGraphic", mg = (under.indexOf(fid + "d9") >= 0 ? '<feMergeNode in="' + fid + 'd9"/>' : "") + (under.indexOf(fid + "c0") >= 0 ? '<feMergeNode in="' + fid + 'c0"/>' : "") + '<feMergeNode in="' + base + '"/>' + top.map(function (r) { return '<feMergeNode in="' + r + '"/>'; }).join("");
        dd += '<filter id="' + fid + '" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">' + under + body0 + "<feMerge>" + mg + "</feMerge></filter>";
        g.setAttribute("filter", "url(#" + fid + ")");
      }
      var ds = fxl.filter(function (e) { return e.t === "drop" && ((e.s != null && e.s !== 100) || e.sy != null || e.kx); })[0];
      if (ds) {                                                       // a copy of the form, filled in the shadow's colour, blurred, sized and slanted from its foot
        var sx0 = (ds.s != null ? ds.s : 100) / 100, sy0 = (ds.sy != null ? ds.sy : ds.s != null ? ds.s : 100) / 100, kx0 = Math.tan((ds.kx || 0) * Math.PI / 180), anc = ds.sy != null || ds.kx ? H72 : H72 / 2, sg = document.createElementNS(NS, "g"), sid = "pzsf" + (++shN);
        dd += '<filter id="' + sid + '" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="' + (ds.b || 0) / 2 + '"/></filter>';
        sg.setAttribute("transform", g.getAttribute("transform") + " translate(" + ((ds.x || 0) + W72 / 2) + " " + ((ds.y || 0) + anc) + ") matrix(" + sx0 + " 0 " + (kx0 * sy0) + " " + sy0 + " 0 0) translate(" + -W72 / 2 + " " + -anc + ")");
        sg.setAttribute("filter", "url(#" + sid + ")"); sg.setAttribute("opacity", String((ds.a != null ? ds.a : FXA) / 100));
        (q.d || []).forEach(function (x) { if (!x[1]) return; var pp = document.createElementNS(NS, "path"); pp.setAttribute("d", x[0]); pp.setAttribute("fill", HEXF(ds.c, "#000000")); sg.appendChild(pp); });
        svg.appendChild(sg);
      }
    }
    if (dd) { if (!defs) defs = document.createElementNS(NS, "defs"); defs.insertAdjacentHTML("beforeend", dd); }
    if (defs) svg.insertBefore(defs, svg.firstChild); svg.appendChild(g);
    if (q.k === "pic" && /^data:image\//.test(q.src || "")) {          // a picture: stretched to its place, flipped as the shape is
      var im = el("img", { src: q.src, alt: "" }); im.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:fill;opacity:" + al + (q.fh || q.fv ? ";scale:" + (q.fh ? -1 : 1) + " " + (q.fv ? -1 : 1) : "") + (f.sh ? ";filter:drop-shadow(0 " + 0.04 * px + "px " + 0.06 * px + "px rgba(16,24,40,.3))" : "");
      nd.appendChild(im);
      if (ln) { var fr = el("i"); fr.style.cssText = "position:absolute;inset:0;border:" + Math.max(1, lw * k) + "px " + (f.ld === "dash" ? "dashed" : f.ld === "dot" ? "dotted" : "solid") + " " + ln; nd.appendChild(fr); }
    } else nd.appendChild(svg);
    // a shape with a count (plan steps SH9 and SH11): its words a paragraph a part, each in its part's room (a line more goes into the last)
    if (typeof q.t === "string" && q.t && Array.isArray(q.tbs) && q.tbs.length) {
      var ls = q.t.split("\n"), nr = q.tbs.length; if (ls.length > nr) ls = ls.slice(0, nr - 1).concat([ls.slice(nr - 1).join(" ")]);
      ls.forEach(function (t, i) { if (t && Array.isArray(q.tbs[i])) nd.appendChild(shapeWords(Object.assign({}, q, { t: t, tb: q.tbs[i], f: (q.f && (q.f.pad != null || Array.isArray(q.f.ins))) ? q.f : Object.assign({ pad: 0.03 }, q.f || {}) }), px, font)); });      // a part's room is small: a thin inset unless its own
    }
    else if (typeof q.t === "string" && q.t) nd.appendChild(shapeWords(q, px, font));
    return nd;
  }
  // a shape's words: its own font, size, colours, style and paragraph; inset as a presentation program insets them (a tenth of an inch at the
  // sides, a twentieth above and below) unless its padding says otherwise; a text box's start at its top left, a shape's in its middle
  function shapeWords(q, px, font) {
    var f = q.f || {}, tb = q.k === "text", w = el("div", { class: "pz-shw" }), al = f.al || (tb ? "left" : "center"), an = f.an || (tb ? "t" : "m"), deco = [f.u ? "underline" : "", f.s ? "line-through" : ""].filter(Boolean).join(" ");
    var pad = f.pad != null ? f.pad * px + "px" : Array.isArray(f.ins) && f.ins.length === 4 ? [f.ins[1], f.ins[2], f.ins[3], f.ins[0]].map(function (v) { return v * px + "px"; }).join(" ") : 0.05 * px + "px " + 0.1 * px + "px";      // its own four insets (round step R13)
    // where the words stand: the whole box, or (plan step SH1) the part of it the presentation format gives this preset's words (`q.tb`:
    // left, top, right, foot as parts of the box, flipped with a shape flipped across), so they read the same in the app and in a file
    var B = Array.isArray(q.tb) && q.tb.length === 4 && q.tb.every(isFinite) ? q.tb : null, bx = B ? (q.fh ? [1 - B[2], B[1], 1 - B[0], B[3]] : B) : null;
    var at = bx ? "top:" + bx[1] * 100 + "%;right:" + (1 - bx[2]) * 100 + "%;bottom:" + (1 - bx[3]) * 100 + "%;left:" + bx[0] * 100 + "%" : "inset:0";
    w.style.cssText = "position:absolute;" + at + ";display:flex;flex-direction:column;overflow:hidden;white-space:pre-wrap;word-break:break-word;box-sizing:border-box;padding:" + pad + ";text-align:" + al + ";justify-content:" + ({ t: "flex-start", b: "flex-end" }[an] || "center") +
      ";font-family:" + (f.font ? '"' + String(f.font).replace(/["\\;]/g, "") + '", ' + font : font) + ";font-size:" + (f.pt || 18) / 72 * px + "px;line-height:" + (f.lh || 1.15) + ";color:" + (SH_HEX.test(f.c || "") ? f.c : "#1F2933") + ";font-weight:" + (f.fw || (f.b ? 700 : 400)) + (f["case"] ? ";text-transform:" + (f["case"] === "upper" ? "uppercase" : "capitalize") : "") +
      (f.i ? ";font-style:italic" : "") + (deco ? ";text-decoration:" + deco : "") + (f.ls != null ? ";letter-spacing:" + f.ls / 72 * px + "px" : "") + (q.fv ? ";rotate:180deg" : "") + (f.dir === "v90" || f.dir === "v270" ? ";writing-mode:vertical-rl" + (f.dir === "v270" ? ";rotate:180deg" : "") : "");
    if (f.wrap === "none") w.style.whiteSpace = "pre";
    var CV = PORTAL.canvas, WC = CV && CV.wordCss ? CV.wordCss(f, function (c) { return c; }, px / 72) : { box: {}, para: {} }, on = function (n, o) { Object.keys(o).forEach(function (x) { n.style[x] = o[x]; }); };      // the letters' own fill, outline and effects, columns, stacked (round step R13)
    on(w, WC.box);
    var cw = CV && CV.WARPS && CV.WARPS.indexOf(f.warp) >= 0 && CV.curveSvg ? CV.curveSvg(document, f.warp, String(q.t), (q.w || 0) * px, (q.h || 0) * px, (f.pt || 18) / 72 * px) : null;
    if (cw) { w.appendChild(cw); return w; }      // words on a curve (round step R6d: PORTAL.canvas.curve)
    var lines = String(q.t).split("\n");
    lines.forEach(function (t, i) { var p = el("div", { text: (f.list === "bullet" && t ? "\u2022 " : f.list === "number" && t ? (i + 1) + ". " : "") + t }); if (SH_HEX.test(f.hl || "") && t) p.style.background = f.hl; if (!t) p.innerHTML = "&#8203;"; on(p, WC.para); w.appendChild(p); });
    return w;
  }
  PORTAL.shapeArt = { draw: shapeEl };
})();
