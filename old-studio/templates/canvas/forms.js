  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: flat
  uses model.js: AV, G, isObj
  uses objects.js: defHandles, defParse, geom, onOval, PI, pin, STARS
  */
  // ---- a form's adjust handles (round step R10; the owner's observation 50, "shapes handled as expected"). One rule on a form's own
  // name, its box and its adjustments (the values `preset` draws by: a rounded corner's reach, an arrow's head and shaft, a star's
  // inner points, a callout's pointer, a brace's curl...). It keeps nothing, draws nothing and names nothing of what the form stands
  // on; whoever lays forms out by hand asks it the same way.
  //   adjust({ op: "handles", p, box: { x, y, w, h, rot?, fh?, fv? }, av }) -> [{ i, x, y, names }]: where each handle of the form
  //     stands, in the box's own frame (from its top left corner, before its turn; a flipped box's handles flipped with it)
  //   adjust({ op: "move", p, box, av, i, at: { x, y } }) -> the adjustments with handle `i` brought to the point `at` of the page
  //     (whole numbers, each held inside what its form allows), or null where the form has no such handle
  // A new form's handles are a branch of `shaping`, never code in a screen.
  function shaping(p, w, h, g) {
    var ss = Math.min(w, h), hc = w / 2, vc = h / 2, K = 100000, H = [];
    if (!(w > 0 && h > 0)) return H;
    var V = function (name, def, lo, hi) { return pin(lo, g(name, def), hi); };
    var one = function (name, v) { var o = {}; o[name] = v; return o; };
    var add = function (x, y, put) { H.push({ x: x, y: y, put: put }); };
    // a length along the top from the left corner (far: from the right), a length down a side from the top (foot: from the foot),
    // each a part of the shorter side; a thickness about the middle
    var top = function (name, def, hi, far, y) { var x = ss * V(name, def, 0, hi) / K; add(far ? w - x : x, y || 0, function (px) { return one(name, pin(0, (far ? w - px : px) / ss * K, hi)); }); };
    var side = function (name, def, hi, x, foot) { var y = ss * V(name, def, 0, hi) / K; add(x, foot ? h - y : y, function (px, py) { return one(name, pin(0, (foot ? h - py : py) / ss * K, hi)); }); };
    var thickY = function (name, x) { var y = vc - h * V(name, 50000, 0, K) / (2 * K); add(x, y, function (px, py) { return one(name, pin(0, (vc - py) * 2 * K / h, K)); }); };
    var thickX = function (name, y) { var x = hc - w * V(name, 50000, 0, K) / (2 * K); add(x, y, function (px) { return one(name, pin(0, (hc - px) * 2 * K / w, K)); }); };
    var angle = function (name, def) {
      var at = onOval(w, h, g(name, def) / 60000);
      add(at[0], at[1], function (px, py) { var t = Math.atan2((py - vc) / vc, (px - hc) / hc), a = Math.atan2(h * Math.sin(t), w * Math.cos(t)) * 180 / PI; return one(name, Math.round(((a % 360) + 360) % 360) * 60000); });
    };
    var a, a2, hi, x;
    if (p === "roundRect") top("adj", 16667, 50000);
    else if (p === "triangle") { a = V("adj", 50000, 0, K); add(w * a / K, 0, function (px) { return one("adj", pin(0, px / w * K, K)); }); }
    else if (p === "hexagon" || p === "trapezoid") top("adj", 25000, 50000 * w / ss);
    else if (p === "parallelogram") top("adj", 25000, K * w / ss);
    else if (p === "octagon") top("adj", 29289, 50000);
    else if (p === "plus") top("adj", 25000, 50000);
    else if (p === "frame") top("adj1", 12500, 50000);
    else if (p === "snip1Rect" || p === "round1Rect") top("adj", 16667, 50000, true);
    else if (p === "snip2SameRect") { top("adj1", 16667, 50000); top("adj2", 0, 50000, false, h); }
    else if (p === "chevron" || p === "homePlate") top("adj", 50000, K * w / ss, true);
    else if (p === "donut") { a = ss * V("adj", 25000, 0, 50000) / K; add(a, vc, function (px) { return one("adj", pin(0, px / ss * K, 50000)); }); }
    else if (p === "rightArrow" || p === "notchedRightArrow") { thickY("adj1", 0); top("adj2", 50000, K * w / ss, true); }
    else if (p === "leftArrow") { thickY("adj1", w); top("adj2", 50000, K * w / ss); }
    else if (p === "upArrow") { thickX("adj1", h); side("adj2", 50000, K * h / ss, 0); }
    else if (p === "downArrow") { thickX("adj1", 0); side("adj2", 50000, K * h / ss, 0, true); }
    else if (p === "leftRightArrow") { x = ss * V("adj2", 50000, 0, 50000 * w / ss) / K; thickY("adj1", x); top("adj2", 50000, 50000 * w / ss); }
    else if (p === "upDownArrow") { x = ss * V("adj2", 50000, 0, 50000 * h / ss) / K; thickX("adj1", x); side("adj2", 50000, 50000 * h / ss, 0); }
    else if (p.indexOf("star") === 0 && Object.prototype.hasOwnProperty.call(STARS, p.slice(4))) {
      a = V("adj", STARS[p.slice(4)], 0, 50000); add(hc, vc - vc * a / 50000, function (px, py) { return one("adj", pin(0, (vc - py) / vc * 50000, 50000)); });
    }
    else if (p === "wedgeRectCallout" || p === "wedgeRoundRectCallout" || p === "wedgeEllipseCallout" || p === "cloudCallout") {
      add(hc + w * g("adj1", -20833) / K, vc + h * g("adj2", 62500) / K, function (px, py) { return { adj1: pin(-300000, (px - hc) / w * K, 300000), adj2: pin(-300000, (py - vc) / h * K, 300000) }; });
    }
    else if (p === "leftBracket" || p === "rightBracket") side("adj", 8333, 50000 * h / ss, p === "leftBracket" ? 0 : w);
    else if (p === "bracketPair") side("adj", 16667, 50000, 0);
    else if (p === "leftBrace" || p === "rightBrace") {
      a2 = V("adj2", 50000, 0, K); hi = Math.min(K - a2, a2) / 2 * h / ss; side("adj1", 8333, hi, hc);
      add(p === "leftBrace" ? 0 : w, h * a2 / K, function (px, py) { return one("adj2", pin(0, py / h * K, K)); });
    }
    else if (p === "teardrop") { a = V("adj", K, 0, 2 * K); add(hc + hc * a / K, 0, function (px) { return one("adj", pin(0, (px - hc) / hc * K, 2 * K)); }); }
    else if (p === "arc" || p === "pie" || p === "chord") { var se = { arc: [16200000, 0], pie: [0, 16200000], chord: [2700000, 16200000] }[p]; angle("adj1", se[0]); angle("adj2", se[1]); }
    else {                                                            // any other preset: the handles the format itself gives it (plan step SH1; `defHandles`, objects.js)
      var dd = defParse(p), av0 = {}; if (dd) { dd.av.forEach(function (x) { av0[x[0]] = g(x[0], x[1]); }); defHandles(p, w, h, av0).forEach(function (x) { H.push(x); }); }
    }
    return H;
  }
  function adjust(d) {
    d = isObj(d) ? d : {};
    var b = isObj(d.box) ? d.box : {}, w = +b.w || 0, h = +b.h || 0, av = isObj(d.av) ? d.av : {}, p = typeof d.p === "string" ? d.p : "";
    var g = function (k, dflt) { return typeof av[k] === "number" && isFinite(av[k]) ? av[k] : dflt; }, H = shaping(p, w, h, g);
    if (d.op === "handles") return H.map(function (x, i) { return { i: i, x: b.fh ? w - x.x : x.x, y: b.fv ? h - x.y : x.y, names: Object.keys(x.put(x.x, x.y)) }; });
    if (d.op === "move") {
      var hd = H[d.i], at = isObj(d.at) ? d.at : null; if (!hd || !at || !isFinite(+at.x) || !isFinite(+at.y)) return null;
      var cx = (+b.x || 0) + w / 2, cy = (+b.y || 0) + h / 2, t = -(+b.rot || 0) * PI / 180, dx = at.x - cx, dy = at.y - cy;
      var lx = dx * Math.cos(t) - dy * Math.sin(t) + w / 2, ly = dx * Math.sin(t) + dy * Math.cos(t) + h / 2;
      if (b.fh) lx = w - lx; if (b.fv) ly = h - ly;
      var put = hd.put(lx, ly), out = {}; Object.keys(av).forEach(function (k) { if (AV.test(k) && typeof av[k] === "number" && isFinite(av[k])) out[k] = Math.round(av[k]); });
      Object.keys(put).forEach(function (k) { out[k] = Math.round(put[k]); });
      return out;
    }
    return null;
  }
  G.PORTAL.canvas.adjust = adjust;

  // ---- a shape's words moved by hand (plan step SH1; the owner's observation 173: "in some shapes, the text's proposed position may not be
  // appropriate, so the user should be able to drag and position the text"). Where the words stand in a shape is its four insets (`f.ins`:
  // left, top, right, foot, in inches: the value the panel's Text options keep and a presentation file writes), so nothing new is kept:
  // the side the words move away from grows. One rule, beside `adjust`, for whoever lets the words be dragged (the Shapes window's
  // drawing, the handle on the slide):
  //   wordsIns(cx, cy, w, h) -> [l, t, r, b]: the insets with which the words' middle stands `cx` to the right of and `cy` below the middle
  //     of the room `w` by `h` they have (each inset held between none and an inch, and inside the room)
  //   wordsAt({ op: "handle", box: { x, y, w, h, rot?, fh? }, f, tb? }) -> { x, y }: where the words' middle stands, in the box's own frame
  //   wordsAt({ op: "move", box, f, tb?, at: { x, y } }) -> the insets with the words' middle brought to the point `at` of the page
  // `tb`: the part of the box the form gives its words (`wordsBox`), else the whole box
  var INS0 = [0.1, 0.05, 0.1, 0.05];
  function wordsIns(cx, cy, w, h) {
    var mx = Math.min(1, Math.max(INS0[0], (+w || 0) - 0.3)), my = Math.min(1, Math.max(INS0[1], (+h || 0) - 0.2)), lim = function (v, m) { return Math.round(Math.max(0, Math.min(m, v)) * 100) / 100; };
    cx = +cx || 0; cy = +cy || 0;
    return [lim(INS0[0] + Math.max(0, 2 * cx), mx), lim(INS0[1] + Math.max(0, 2 * cy), my), lim(INS0[2] + Math.max(0, -2 * cx), mx), lim(INS0[3] + Math.max(0, -2 * cy), my)];
  }
  function wordsAt(d) {
    d = isObj(d) ? d : {};
    var b = isObj(d.box) ? d.box : {}, w = +b.w || 0, h = +b.h || 0, f = isObj(d.f) ? d.f : {}, I = Array.isArray(f.ins) && f.ins.length === 4 && f.ins.every(function (v) { return typeof v === "number" && isFinite(v); }) ? f.ins : INS0;
    var T = Array.isArray(d.tb) && d.tb.length === 4 && d.tb.every(function (v) { return typeof v === "number" && isFinite(v); }) ? d.tb : [0, 0, 1, 1];
    if (b.fh) T = [1 - T[2], T[1], 1 - T[0], T[3]];
    var L = T[0] * w, R = T[2] * w, Tp = T[1] * h, B = T[3] * h;
    if (d.op === "handle") return { x: (L + I[0] + R - I[2]) / 2, y: (Tp + I[1] + B - I[3]) / 2 };
    if (d.op === "move") {
      var at = isObj(d.at) ? d.at : null; if (!at || !isFinite(+at.x) || !isFinite(+at.y)) return null;
      var cx = (+b.x || 0) + w / 2, cy = (+b.y || 0) + h / 2, t = -(+b.rot || 0) * PI / 180, dx = at.x - cx, dy = at.y - cy;
      var lx = dx * Math.cos(t) - dy * Math.sin(t) + w / 2, ly = dx * Math.sin(t) + dy * Math.cos(t) + h / 2;
      return wordsIns(lx - (L + R) / 2, ly - (Tp + B) / 2, R - L, B - Tp);
    }
    return null;
  }
  G.PORTAL.canvas.wordsAt = wordsAt; G.PORTAL.canvas.wordsIns = wordsIns;

  // ---- merging forms (round step R14): one rule on outlines, beside `snap`, `join` and `adjust`. It is told only outlines (plain
  // points) and which way to put them together; it keeps nothing, draws nothing and names nothing of what the forms stand on.
  //   outline({ paths: [d...], scale, box: { x, y, w, h, rot?, fh?, fv? }, tol? }) -> [part...]: each path of a form (as `geom`
  //     writes it, `scale` units to the inch) as closed runs of points where its box puts them (flipped, then turned round its
  //     middle), its curves cut into chords no further than `tol` inches from them (a thousandth); a part = [[[x, y]...]...]
  //   merge({ op, things: [[part...]...] }) -> { pieces: [{ x, y, w, h, fp, area }] }: `op` is "join" (in any), "combine" (in an
  //     odd number), "overlap" (in all), "cut" (in the first and in no later one) or "split" (a piece for every region the outlines
  //     part, each connected piece by itself). A thing is inside where any of its parts is; a part is filled by the even-odd rule.
  //     A piece is its box in inches and its outline `fp` (runs of whole numbers, x then y, 0 to 100000 across the box; a run
  //     inside another is a hole), with its area in square inches. Nothing left: no piece. Thirty things at most. A result of more
  //     than 256 runs comes as several pieces (no outer run parted from its holes).
  //     `grid` (inches): each piece's box is set on that grid, round its outline; `least`: no box narrower or lower than that.
  // The points are put on a grid of a ten-thousandth of an inch, every edge is cut where it meets another, and each cut edge is
  // kept where exactly one of its two sides is inside: counted exactly, in whole numbers. A new way of merging is a branch of `keeps`.
  function flat(ds, tol) {
    var tk = ds.match(/[MLHVCQAZ]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || [], i = 0, out = [], cur = null, x = 0, y = 0, sx = 0, sy = 0, cmd = "", rel = false;
    var num = function () { return +tk[i++] || 0; };
    var to = function (X, Y) { if (!cur) cur = [[x, y]]; cur.push([X, Y]); x = X; y = Y; };
    var end = function () { if (cur && cur.length > 2) out.push(cur); cur = null; };
    var steps = function (v) { return Math.max(1, Math.min(400, Math.ceil(v))); };
    while (i < tk.length) {
      if (/^[a-z]$/i.test(tk[i])) { rel = tk[i] !== tk[i].toUpperCase(); cmd = tk[i++].toUpperCase(); if (cmd === "Z") { end(); x = sx; y = sy; continue; } }
      else if (cmd === "M") cmd = "L";
      else if (!cmd || cmd === "Z") { i++; continue; }
      var ox = rel ? x : 0, oy = rel ? y : 0, k, m, t, u;
      if (cmd === "M") { end(); x = sx = ox + num(); y = sy = oy + num(); cur = [[x, y]]; }
      else if (cmd === "L") { var lx = ox + num(), ly = oy + num(); to(lx, ly); }
      else if (cmd === "H") to(ox + num(), y);
      else if (cmd === "V") to(x, oy + num());
      else if (cmd === "C" || cmd === "Q") {
        var x0 = x, y0 = y, x1 = ox + num(), y1 = oy + num(), x2 = ox + num(), y2 = oy + num(), x3 = x2, y3 = y2, dd;
        if (cmd === "C") { x3 = ox + num(); y3 = oy + num(); dd = Math.max(Math.sqrt(Math.pow(x0 - 2 * x1 + x2, 2) + Math.pow(y0 - 2 * y1 + y2, 2)), Math.sqrt(Math.pow(x1 - 2 * x2 + x3, 2) + Math.pow(y1 - 2 * y2 + y3, 2))); m = steps(Math.sqrt(0.75 * dd / tol)); }
        else { dd = Math.sqrt(Math.pow(x0 - 2 * x1 + x2, 2) + Math.pow(y0 - 2 * y1 + y2, 2)); m = steps(Math.sqrt(dd / (4 * tol))); }
        for (k = 1; k <= m; k++) {
          t = k / m; u = 1 - t;
          if (k === m) to(x3, y3);
          else if (cmd === "C") to(u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3);
          else to(u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2);
        }
      }
      else if (cmd === "A") {
        var rx = Math.abs(num()), ry = Math.abs(num()), ph = num() * PI / 180, big = num() !== 0, sw = num() !== 0, ex = ox + num(), ey = oy + num(), ax = x, ay = y;
        if (!(rx > 0 && ry > 0) || (ax === ex && ay === ey)) { if (ax !== ex || ay !== ey) to(ex, ey); continue; }
        var cp = Math.cos(ph), sp = Math.sin(ph), hx = (ax - ex) / 2, hy = (ay - ey) / 2, px = cp * hx + sp * hy, py = -sp * hx + cp * hy, lam = px * px / (rx * rx) + py * py / (ry * ry);
        if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
        var den = rx * rx * py * py + ry * ry * px * px, co = Math.sqrt(Math.max(0, (rx * rx * ry * ry - den) / den)) * (big === sw ? -1 : 1), cxp = co * rx * py / ry, cyp = -co * ry * px / rx;
        var ccx = cp * cxp - sp * cyp + (ax + ex) / 2, ccy = sp * cxp + cp * cyp + (ay + ey) / 2, a1 = Math.atan2((py - cyp) / ry, (px - cxp) / rx), a2 = Math.atan2((-py - cyp) / ry, (-px - cxp) / rx), da = a2 - a1;
        if (sw && da < 0) da += 2 * PI; else if (!sw && da > 0) da -= 2 * PI;
        var rm = Math.max(rx, ry); m = steps(Math.abs(da) / (2 * Math.acos(Math.max(0, 1 - tol / rm)) || 1e9));
        for (k = 1; k <= m; k++) { if (k === m) { to(ex, ey); break; } var an = a1 + da * k / m, ux = rx * Math.cos(an), uy = ry * Math.sin(an); to(ccx + cp * ux - sp * uy, ccy + sp * ux + cp * uy); }
      }
      else i++;
    }
    end();
    return out;
  }
  function outline(d) {
    d = isObj(d) ? d : {};
    var b = isObj(d.box) ? d.box : {}, sc = +d.scale > 0 ? +d.scale : 72, tol = (+d.tol > 0 ? +d.tol : 0.001) * sc, w = +b.w || 0, h = +b.h || 0;
    var cx = (+b.x || 0) + w / 2, cy = (+b.y || 0) + h / 2, t = (+b.rot || 0) * PI / 180, ct = Math.cos(t), st = Math.sin(t);
    var put = function (p) { var lx = p[0] / sc, ly = p[1] / sc; if (b.fh) lx = w - lx; if (b.fv) ly = h - ly; lx -= w / 2; ly -= h / 2; return [cx + lx * ct - ly * st, cy + lx * st + ly * ct]; };
    return (Array.isArray(d.paths) ? d.paths : []).map(function (ds) { return flat(String(ds), tol).map(function (c) { return c.map(put); }); }).filter(function (part) { return part.length; });
  }
  var MERGES = ["join", "combine", "split", "overlap", "cut"];
  function merge(d) {
    d = isObj(d) ? d : {};
    var op = d.op, U = 10000, things = Array.isArray(d.things) ? d.things : [], nT = things.length, segs = [], owner = [], none = { pieces: [] };
    if (nT < 2 || nT > 30 || MERGES.indexOf(op) < 0) return none;                 // thirty things at most: more is refused whole, never merged in part
    var gq = +d.grid > 0 ? Math.max(1, Math.round(+d.grid * U)) : 0, lq = +d.least > 0 ? Math.round(+d.least * U) : 0;
    things.forEach(function (parts, ti) {
      (Array.isArray(parts) ? parts : []).forEach(function (part) {
        var pi = owner.length; owner.push(ti);
        (Array.isArray(part) ? part : []).forEach(function (c) {
          if (!Array.isArray(c)) return;
          var pts = c.filter(function (p) { return Array.isArray(p) && isFinite(+p[0]) && isFinite(+p[1]); }).map(function (p) { return [Math.round(+p[0] * U), Math.round(+p[1] * U)]; }), m = pts.length;
          for (var i = 0; i < m; i++) { var a = pts[i], b = pts[(i + 1) % m]; if (a[0] !== b[0] || a[1] !== b[1]) segs.push([a[0], a[1], b[0], b[1], pi]); }
        });
      });
    });
    var nP = owner.length, cross = function (ax, ay, bx, by, cx, cy) { return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax); }, sg = function (v) { return v > 0 ? 1 : v < 0 ? -1 : 0; };
    // every edge is cut where another meets it; a cut is put on the grid, which may make edges meet anew: again, until none does
    for (var pass = 0; pass < 8; pass++) {
      var cuts = [], any = false, ord = segs.map(function (s, i) { return i; }), lo = segs.map(function (s) { return Math.min(s[0], s[2]); }), hi = segs.map(function (s) { return Math.max(s[0], s[2]); });
      var cutAt = function (i, x, y) {
        var s = segs[i]; if ((x === s[0] && y === s[1]) || (x === s[2] && y === s[3])) return;
        if (x < Math.min(s[0], s[2]) || x > Math.max(s[0], s[2]) || y < Math.min(s[1], s[3]) || y > Math.max(s[1], s[3])) return;
        (cuts[i] = cuts[i] || []).push([x, y]); any = true;
      };
      ord.sort(function (a, b) { return lo[a] - lo[b]; });
      for (var oi = 0; oi < ord.length; oi++) {
        var i = ord[oi], s = segs[i], sy0 = Math.min(s[1], s[3]), sy1 = Math.max(s[1], s[3]);
        for (var oj = oi + 1; oj < ord.length; oj++) {
          var j = ord[oj], t = segs[j]; if (lo[j] > hi[i]) break;
          if (Math.max(t[1], t[3]) < sy0 || Math.min(t[1], t[3]) > sy1) continue;
          var o1 = cross(s[0], s[1], s[2], s[3], t[0], t[1]), o2 = cross(s[0], s[1], s[2], s[3], t[2], t[3]);
          if (o1 === 0 && o2 === 0) { cutAt(i, t[0], t[1]); cutAt(i, t[2], t[3]); cutAt(j, s[0], s[1]); cutAt(j, s[2], s[3]); continue; }      // on one line: each one's ends inside the other
          if (sg(o1) * sg(o2) > 0) continue;
          var o3 = cross(t[0], t[1], t[2], t[3], s[0], s[1]), o4 = cross(t[0], t[1], t[2], t[3], s[2], s[3]);
          if (sg(o3) * sg(o4) > 0) continue;
          var X, Y;
          if (o1 === 0) { X = t[0]; Y = t[1]; } else if (o2 === 0) { X = t[2]; Y = t[3]; } else if (o3 === 0) { X = s[0]; Y = s[1]; } else if (o4 === 0) { X = s[2]; Y = s[3]; }
          else { var f = o3 / (o3 - o4); X = Math.round(s[0] + (s[2] - s[0]) * f); Y = Math.round(s[1] + (s[3] - s[1]) * f); }
          cutAt(i, X, Y); cutAt(j, X, Y);
        }
      }
      if (!any) break;
      var next = [];
      segs.forEach(function (s, i) {
        var c = cuts[i]; if (!c) { next.push(s); return; }
        var dx = s[2] - s[0], dy = s[3] - s[1], px = s[0], py = s[1];
        c.sort(function (a, b) { return ((a[0] - s[0]) * dx + (a[1] - s[1]) * dy) - ((b[0] - s[0]) * dx + (b[1] - s[1]) * dy); });
        c.concat([[s[2], s[3]]]).forEach(function (p) { if (p[0] !== px || p[1] !== py) next.push([px, py, p[0], p[1], s[4]]); px = p[0]; py = p[1]; });
      });
      segs = next;
    }
    // each cut edge once, with the parts it bounds (twice in one part: not its edge)
    var seen = {}, edges = [];
    segs.forEach(function (s) {
      var fw = s[0] < s[2] || (s[0] === s[2] && s[1] < s[3]), a = fw ? [s[0], s[1]] : [s[2], s[3]], b = fw ? [s[2], s[3]] : [s[0], s[1]], k = a[0] + "," + a[1] + "," + b[0] + "," + b[1], e = seen[k];
      if (!e) { e = seen[k] = { a: a, b: b, own: [] }; edges.push(e); }
      e.own[s[4]] = !e.own[s[4]];
    });
    edges = edges.filter(function (e) { return e.own.some(Boolean); });
    // which things each side of an edge is inside: from the middle of the edge a ray runs to the side (along x; along y for a level
    // edge), and the edges of a part it crosses are counted; the other side differs by the edge itself
    edges.forEach(function (e) {
      var mx = e.a[0] + e.b[0], my = e.a[1] + e.b[1], lev = e.a[1] === e.b[1], par = [], k, g, cx, cy, dx, dy, cr;
      for (var n2 = 0; n2 < edges.length; n2++) {
        g = edges[n2]; if (g === e) continue;
        cx = 2 * g.a[0]; cy = 2 * g.a[1]; dx = 2 * g.b[0]; dy = 2 * g.b[1];
        if (!lev) { if ((cy > my) === (dy > my)) continue; cr = (dx - cx) * (my - cy) - (dy - cy) * (mx - cx); if (cr === 0 || (cr > 0) !== (dy > cy)) continue; }
        else { if ((cx > mx) === (dx > mx)) continue; cr = (dy - cy) * (mx - cx) - (dx - cx) * (my - cy); if (cr === 0 || (cr > 0) !== (dx > cx)) continue; }
        for (k = 0; k < nP; k++) if (g.own[k]) par[k] = !par[k];
      }
      var mp = 0, mm = 0;
      for (k = 0; k < nP; k++) { if (par[k]) mp |= 1 << owner[k]; if (!par[k] !== !e.own[k]) mm |= 1 << owner[k]; }
      e.mp = mp; e.mm = mm;                                          // the things on its far side (along the ray) and on its near side
    });
    var all = (1 << nT) - 1, bits = function (m) { var c = 0; while (m) { c += m & 1; m >>>= 1; } return c; };
    var keeps = { join: function (m) { return m !== 0; }, combine: function (m) { return bits(m) % 2 === 1; }, overlap: function (m) { return m === all; }, cut: function (m) { return m === 1; } };
    // the kept edges, each turned so that the inside lies on its left, are walked into closed runs (at a point where runs meet, the
    // tightest turn: two regions that touch at a point stay two runs)
    var runs = function (F) {
      var D = [], out = {}, used = [], loops = [];
      edges.forEach(function (e) {
        var fp = F(e.mp), fm = F(e.mm); if (fp === fm) return;
        var lev = e.a[1] === e.b[1], up = lev ? fp : (e.b[1] < e.a[1]) === fp;      // from a to b?
        D.push(up ? [e.a[0], e.a[1], e.b[0], e.b[1]] : [e.b[0], e.b[1], e.a[0], e.a[1]]);
      });
      D.forEach(function (e, i) { var k = e[0] + "," + e[1]; (out[k] = out[k] || []).push(i); });
      D.forEach(function (e0, i0) {
        if (used[i0]) return;
        var loop = [], i = i0, guard = 0;
        while (i >= 0 && guard++ <= D.length) {
          used[i] = true; var e = D[i]; loop.push([e[0], e[1]]);
          var cand = out[e[2] + "," + e[3]] || [], a0 = Math.atan2(e[1] - e[3], e[0] - e[2]), best = -1, bd = 99;
          for (var c = 0; c < cand.length; c++) {
            var j = cand[c]; if (used[j] && j !== i0) continue;
            var g = D[j], dl = a0 - Math.atan2(g[3] - g[1], g[2] - g[0]); while (dl <= 1e-12) dl += 2 * PI; while (dl > 2 * PI + 1e-12) dl -= 2 * PI;
            if (dl < bd) { bd = dl; best = j; }
          }
          if (best === i0) break; i = best;
        }
        // points on one line with their neighbours go
        for (var again = true, r = 0; again && r < 4 && loop.length > 2; r++) {
          var m = loop.length, kept = loop.filter(function (p, q) { var a = loop[(q + m - 1) % m], b = loop[(q + 1) % m]; return cross(a[0], a[1], p[0], p[1], b[0], b[1]) !== 0; });
          again = kept.length !== m; loop = kept;
        }
        if (loop.length > 2) loops.push(loop);
      });
      return loops;
    };
    var area = function (c) { var s = 0, m = c.length; for (var i = 0; i < m; i++) { var a = c[i], b = c[(i + 1) % m]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
    var within = function (px, py, c) { var inn = false, m = c.length; for (var i = 0, j = m - 1; i < m; j = i++) { var a = c[i], b = c[j]; if ((a[1] > py) !== (b[1] > py) && px < a[0] + (py - a[1]) * (b[0] - a[0]) / (b[1] - a[1])) inn = !inn; } return inn; };
    var thin = function (c, tolU) {
      var out = [], m = c.length;
      for (var i = 0; i < m; i++) { var a = out.length ? out[out.length - 1] : c[m - 1], p = c[i], b = c[(i + 1) % m], len = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)); if (len > 0 && Math.abs(cross(a[0], a[1], b[0], b[1], p[0], p[1])) / len < tolU && m - (i - out.length) > 3) continue; out.push(p); }
      return out.length > 2 ? out : c;
    };
    var piece = function (loops) {
      loops = loops.filter(function (c) { return Math.abs(area(c)) >= 100; });      // a sliver the grid left is nothing
      if (!loops.length) return null;
      if (loops.length > 256) loops = loops.slice().sort(function (a, b) { return Math.abs(area(b)) - Math.abs(area(a)); }).slice(0, 256);      // one outer run with more holes than a piece holds: the smallest go
      var count = function () { return loops.reduce(function (s, c) { return s + c.length; }, 0); };
      for (var tolU = 2, r = 0; count() > 4000 && r < 14; r++, tolU *= 2) loops = loops.map(function (c) { return thin(c, tolU); });
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, ar = 0;
      loops.forEach(function (c) { ar += area(c); c.forEach(function (p) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }); });
      if (!(x1 > x0 && y1 > y0)) return null;
      if (gq) { x0 = Math.floor(x0 / gq) * gq; y0 = Math.floor(y0 / gq) * gq; x1 = Math.ceil(x1 / gq) * gq; y1 = Math.ceil(y1 / gq) * gq; }      // its box on the caller's grid, round it: the outline stays where it is
      var w = Math.max(x1 - x0, lq), h = Math.max(y1 - y0, lq);
      return { x: x0 / U, y: y0 / U, w: w / U, h: h / U, area: Math.abs(ar) / (U * U), fp: loops.map(function (c) { var o = []; c.forEach(function (p) { o.push(Math.round((p[0] - x0) / w * 100000), Math.round((p[1] - y0) / h * 100000)); }); return o; }) };
    };
    // the runs of a region as sets: each outer run with the holes in it
    var sets = function (loops) {
      var outer = [], holes = [];
      loops.forEach(function (c) { (area(c) > 0 ? outer : holes).push(c); });
      var out = outer.map(function (c) { return [c]; });
      holes.forEach(function (c) {
        var px = (c[0][0] + c[1][0]) / 2, py = (c[0][1] + c[1][1]) / 2, at = -1;
        outer.forEach(function (o, i) { if (within(px, py, o) && (at < 0 || area(o) < area(outer[at]))) at = i; });
        if (at >= 0) out[at].push(c);
      });
      return out;
    };
    var pieces = [];
    if (op !== "split") {
      // one piece; where it would hold more runs than a piece may, as many pieces as it takes, no outer run parted from its holes
      var all0 = runs(keeps[op]).filter(function (c) { return Math.abs(area(c)) >= 100; }), packs = [all0];
      if (all0.length > 256) { packs = [[]]; sets(all0).forEach(function (s) { var last = packs[packs.length - 1]; if (last.length && last.length + s.length > 256) packs.push(last = []); Array.prototype.push.apply(last, s); }); }
      packs.forEach(function (l) { var one = piece(l); if (one) pieces.push(one); });
    }
    else {
      var masks = {}; edges.forEach(function (e) { if (e.mp) masks[e.mp] = 1; if (e.mm) masks[e.mm] = 1; });
      Object.keys(masks).map(Number).sort(function (a, b) { return a - b; }).forEach(function (M) {
        sets(runs(function (m) { return m === M; })).forEach(function (s) { var p = piece(s); if (p) pieces.push(p); });
      });
      pieces.sort(function (a, b) { return a.y - b.y || a.x - b.x; });
    }
    return { pieces: pieces };
  }
  G.PORTAL.canvas.outline = outline;
  G.PORTAL.canvas.merge = merge;
  G.PORTAL.canvas.MERGES = MERGES;

  // ---- a form's points (round step R15; the owner's observation 50: "edit points", a freeform drawn click by click, a scribble drawn
  // by hand). One rule on outlines as points, beside `outline` and `merge`: it keeps nothing, draws nothing and names nothing of what
  // the outline stands on. Runs are `[{ open, pts: [{ x, y, ix, iy, ox, oy, k }] }]` in inches in the box's own frame (from its top
  // left corner, before its turn): each point with the handle that comes into it (`ix`, `iy`) and the one that goes out (`ox`, `oy`;
  // a handle on its point: none), `k` its kind (0 corner, 1 smooth: both handles in one line and as long, 2 straight: in one line).
  //   points({ op: "read", p, w, h, av?, fp?, fq?, fh?, fv? }) -> runs: a free form's own, any other form's outline as `geom` draws it
  //     (its arcs as curves), flipped as it is drawn
  //   points({ op: "write", runs, box: { x, y, w, h, rot? }, least? }) -> { x, y, w, h, fp, fq? }: the outline's own box on the page
  //     (round its curves; turned with the box, the points staying where they stand) and the free form's values; null: nothing to keep
  //   points({ op: "local", box, at }) -> { x, y }: a point of the page in the box's own frame
  //   points({ op: "near", runs, at, reach? }) -> { r, i, t, x, y, d } | null: the nearest place on the outline (segment `i` runs from
  //     point i to the next; `t` along it), within `reach` when one is given
  //   points({ op: "insert", runs, r, i, t }), ({ op: "remove", runs, r, i }), ({ op: "move", runs, r, i, part: "pt" | "in" | "out",
  //     to }), ({ op: "kind", runs, r, i, kind: "corner" | "smooth" | "straight" }), ({ op: "segment", runs, r, i, curved }) -> runs
  //     anew (the input untouched); null where the change cannot be made (a run keeps three points, an open one two)
  //   smooth({ pts: [[x, y]...], tol?, reach? }) -> run: a line drawn by hand as a few curves: the points within `tol` of a straight
  //     line between the ones kept go (a hundredth of the drawing's size when none is said), and each point kept is smooth, its handles
  //     a sixth of the way between its neighbours; closed when its end comes back within `reach` of its start
  var KINDN = { corner: 0, smooth: 1, straight: 2 };
  function cpts(runs) { return (Array.isArray(runs) ? runs : []).map(function (r) { return { open: !!r.open, pts: (r.pts || []).map(function (p) { return { x: +p.x || 0, y: +p.y || 0, ix: isFinite(+p.ix) ? +p.ix : +p.x || 0, iy: isFinite(+p.iy) ? +p.iy : +p.y || 0, ox: isFinite(+p.ox) ? +p.ox : +p.x || 0, oy: isFinite(+p.oy) ? +p.oy : +p.y || 0, k: p.k === 1 || p.k === 2 ? p.k : 0 }; }) }; }); }
  function pt0(x, y) { return { x: x, y: y, ix: x, iy: y, ox: x, oy: y, k: 0 }; }
  function bez(a, b, c, d, t) { var u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; }
  function segOf(run, i) { var P = run.pts, a = P[i], b = P[(i + 1) % P.length]; return [a.x, a.y, a.ox, a.oy, b.ix, b.iy, b.x, b.y]; }
  function segs(run) { return run.pts.length - (run.open ? 1 : 0); }
  function kindOf(p) {
    var ax = p.ix - p.x, ay = p.iy - p.y, bx = p.ox - p.x, by = p.oy - p.y, la = Math.hypot(ax, ay), lb = Math.hypot(bx, by);
    if (la < 1e-6 || lb < 1e-6 || Math.abs(ax * by - ay * bx) > 1e-3 * la * lb || ax * bx + ay * by > 0) return 0;
    return Math.abs(la - lb) < 1e-3 * Math.max(la, lb) ? 1 : 2;
  }
  function arcs(x0, y0, rx, ry, ph, big, sw, ex, ey, add) {
    if (!(rx > 0 && ry > 0) || (x0 === ex && y0 === ey)) { add(null, null, ex, ey); return; }
    var cp = Math.cos(ph), sp = Math.sin(ph), hx = (x0 - ex) / 2, hy = (y0 - ey) / 2, px = cp * hx + sp * hy, py = -sp * hx + cp * hy, lam = px * px / (rx * rx) + py * py / (ry * ry);
    if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
    var den = rx * rx * py * py + ry * ry * px * px, co = Math.sqrt(Math.max(0, (rx * rx * ry * ry - den) / den)) * (big === sw ? -1 : 1), cxp = co * rx * py / ry, cyp = -co * ry * px / rx;
    var cx = cp * cxp - sp * cyp + (x0 + ex) / 2, cy = sp * cxp + cp * cyp + (y0 + ey) / 2, a1 = Math.atan2((py - cyp) / ry, (px - cxp) / rx), a2 = Math.atan2((-py - cyp) / ry, (-px - cxp) / rx), da = a2 - a1;
    if (sw && da < 0) da += 2 * PI; else if (!sw && da > 0) da -= 2 * PI;
    var n = Math.max(1, Math.ceil(Math.abs(da) / (PI / 2) - 1e-9)), st = da / n, kk = 4 / 3 * Math.tan(st / 4);
    var at = function (a) { var ux = rx * Math.cos(a), uy = ry * Math.sin(a); return [cx + cp * ux - sp * uy, cy + sp * ux + cp * uy]; };
    var dv = function (a) { var ux = -rx * Math.sin(a), uy = ry * Math.cos(a); return [cp * ux - sp * uy, sp * ux + cp * uy]; };
    for (var j = 0; j < n; j++) { var b0 = a1 + st * j, b1 = b0 + st, p0 = at(b0), p1 = j === n - 1 ? [ex, ey] : at(b1), d0 = dv(b0), d1 = dv(b1); add([p0[0] + kk * d0[0], p0[1] + kk * d0[1]], [p1[0] - kk * d1[0], p1[1] - kk * d1[1]], p1[0], p1[1]); }
  }
  // a path as `geom` writes it -> runs (M, L, H, V, C, Q, A, Z; capital or small)
  function parsePts(ds, shut) {
    var tk = String(ds).match(/[MLHVCQAZ]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || [], i = 0, out = [], cur = null, x = 0, y = 0, sx = 0, sy = 0, cmd = "", rel = false;
    var num = function () { return +tk[i++] || 0; };
    var to = function (c1, c2, X, Y) {
      if (!cur) cur = { open: true, pts: [pt0(x, y)] };
      var L = cur.pts[cur.pts.length - 1]; if (c1) { L.ox = c1[0]; L.oy = c1[1]; }
      var P = pt0(X, Y); if (c2) { P.ix = c2[0]; P.iy = c2[1]; } cur.pts.push(P); x = X; y = Y;
    };
    var end = function (closed) {
      if (!cur) return;
      var P = cur.pts;
      if (closed || shut) {
        var f = P[0], l = P[P.length - 1];
        if (P.length > 1 && Math.abs(f.x - l.x) < 1e-9 && Math.abs(f.y - l.y) < 1e-9) { f.ix = l.ix; f.iy = l.iy; P.pop(); }
        cur.open = false;
      }
      if (P.length >= 2) out.push(cur);
      cur = null;
    };
    while (i < tk.length) {
      if (/^[a-z]$/i.test(tk[i])) { rel = tk[i] !== tk[i].toUpperCase(); cmd = tk[i++].toUpperCase(); if (cmd === "Z") { end(true); x = sx; y = sy; continue; } }
      else if (cmd === "M") cmd = "L";
      else if (!cmd || cmd === "Z") { i++; continue; }
      var ox = rel ? x : 0, oy = rel ? y : 0;
      if (cmd === "M") { end(false); x = sx = ox + num(); y = sy = oy + num(); cur = { open: true, pts: [pt0(x, y)] }; }
      else if (cmd === "L") { var lx = ox + num(), ly = oy + num(); to(null, null, lx, ly); }
      else if (cmd === "H") to(null, null, ox + num(), y);
      else if (cmd === "V") to(null, null, x, oy + num());
      else if (cmd === "C") { var c1 = [ox + num(), oy + num()], c2 = [ox + num(), oy + num()], ex = ox + num(), ey = oy + num(); to(c1, c2, ex, ey); }
      else if (cmd === "Q") { var q1 = [ox + num(), oy + num()], qx = ox + num(), qy = oy + num(); to([x + 2 / 3 * (q1[0] - x), y + 2 / 3 * (q1[1] - y)], [qx + 2 / 3 * (q1[0] - qx), qy + 2 / 3 * (q1[1] - qy)], qx, qy); }
      else if (cmd === "A") { var rx = Math.abs(num()), ry = Math.abs(num()), ph = num() * PI / 180, big = num() !== 0, sw = num() !== 0, ax = ox + num(), ay = oy + num(); arcs(x, y, rx, ry, ph, big, sw, ax, ay, to); }
      else i++;
    }
    end(false);
    out.forEach(function (r) { r.pts.forEach(function (p) { p.k = kindOf(p); }); });
    return out;
  }
  function points(d) {
    d = isObj(d) ? d : {};
    var op = d.op;
    if (op === "read") {
      var w = +d.w || 0, h = +d.h || 0, out = [];
      if (d.p === "free") {
        var fq = Array.isArray(d.fq) ? d.fq : [], X = function (v) { return v * w / 100000; }, Y = function (v) { return v * h / 100000; };
        (Array.isArray(d.fp) ? d.fp : []).forEach(function (c, r) {
          var m = c.length / 2, q = Array.isArray(fq[r]) && fq[r].length === 1 + 5 * m ? fq[r] : null, run = { open: !!(Array.isArray(fq[r]) && fq[r][0]), pts: [] };
          for (var i = 0; i < m; i++) { var P = pt0(X(c[2 * i]), Y(c[2 * i + 1])); if (q) { var b = 1 + 5 * i; P.k = q[b] === 1 || q[b] === 2 ? q[b] : 0; P.ix = X(q[b + 1]); P.iy = Y(q[b + 2]); P.ox = X(q[b + 3]); P.oy = Y(q[b + 4]); } run.pts.push(P); }
          out.push(run);
        });
      } else {
        var seen = {};
        geom(d.p, w, h, { av: d.av }).forEach(function (g) { if (!g[1] && !g[2]) return; if (seen[g[0]]) return; seen[g[0]] = 1; Array.prototype.push.apply(out, parsePts(g[0], !!g[1])); });
      }
      if (d.fh || d.fv) out.forEach(function (r) { r.pts.forEach(function (p) { if (d.fh) { p.x = w - p.x; p.ix = w - p.ix; p.ox = w - p.ox; } if (d.fv) { p.y = h - p.y; p.iy = h - p.iy; p.oy = h - p.oy; } }); });
      return out;
    }
    var B = isObj(d.box) ? d.box : {}, bw = +B.w || 0, bh = +B.h || 0, t = (+B.rot || 0) * PI / 180, ct = Math.cos(t), st = Math.sin(t), cx = (+B.x || 0) + bw / 2, cy = (+B.y || 0) + bh / 2;
    if (op === "local") { var at = isObj(d.at) ? d.at : {}, dx = (+at.x || 0) - cx, dy = (+at.y || 0) - cy; return { x: dx * ct + dy * st + bw / 2, y: -dx * st + dy * ct + bh / 2 }; }
    var runs = cpts(d.runs);
    if (op === "write") {
      runs = runs.filter(function (r) { return r.pts.length >= 2; });
      if (!runs.length) return null;
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, grow = function (x, y) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
      runs.forEach(function (r) { r.pts.forEach(function (p) { grow(p.x, p.y); }); for (var i = 0; i < segs(r); i++) { var s = segOf(r, i); for (var k = 1; k < 24; k++) grow(bez(s[0], s[2], s[4], s[6], k / 24), bez(s[1], s[3], s[5], s[7], k / 24)); } });
      var lst = +d.least > 0 ? +d.least : 0.05, nw = Math.max(lst, x1 - x0), nh = Math.max(lst, y1 - y0); x0 -= (nw - (x1 - x0)) / 2; y0 -= (nh - (y1 - y0)) / 2;
      var K = 100000, NX = function (v) { return Math.round((v - x0) / nw * K); }, NY = function (v) { return Math.round((v - y0) / nh * K); }, any = false;
      var fp = [], fq2 = [], left = 4000;
      runs.slice(0, 256).forEach(function (r) {
        if (r.pts.length === 2) r = points({ op: "insert", runs: [r], r: 0, i: 0, t: 0.5 })[0];      // two points (a closed run of two curves, an open line): a third in the middle of the first side, the outline unchanged
        if (r.pts.length > left) return; left -= r.pts.length;
        var c = [], q = [r.open ? 1 : 0], curved = false;
        r.pts.forEach(function (p) { c.push(pin(0, NX(p.x), K), pin(0, NY(p.y), K)); q.push(p.k, NX(p.ix), NY(p.iy), NX(p.ox), NY(p.oy)); if (Math.abs(p.ix - p.x) > 1e-9 || Math.abs(p.iy - p.y) > 1e-9 || Math.abs(p.ox - p.x) > 1e-9 || Math.abs(p.oy - p.y) > 1e-9 || p.k) curved = true; });
        fp.push(c); if (curved || r.open) { any = true; fq2.push(curved ? q : [1]); } else fq2.push(0);
      });
      if (!fp.length) return null;
      var mx = x0 + nw / 2 - bw / 2, my = y0 + nh / 2 - bh / 2, pcx = cx + mx * ct - my * st, pcy = cy + mx * st + my * ct;
      var res = { x: pcx - nw / 2, y: pcy - nh / 2, w: nw, h: nh, fp: fp }; if (any) res.fq = fq2;
      return res;
    }
    if (op === "near") {
      var A = isObj(d.at) ? d.at : {}, best = null;
      runs.forEach(function (r, ri) { for (var i = 0; i < segs(r); i++) { var s = segOf(r, i); for (var k = 0; k <= 48; k++) { var tt = k / 48, px = bez(s[0], s[2], s[4], s[6], tt), py = bez(s[1], s[3], s[5], s[7], tt), dd = Math.hypot(px - A.x, py - A.y); if (!best || dd < best.d) best = { r: ri, i: i, t: tt, x: px, y: py, d: dd }; } } });
      if (best) {                                                      // a closer look round the nearest of the 48
        var s0 = segOf(runs[best.r], best.i);
        for (var k2 = -20; k2 <= 20; k2++) { var t2 = pin(0, best.t + k2 / 960, 1), qx = bez(s0[0], s0[2], s0[4], s0[6], t2), qy = bez(s0[1], s0[3], s0[5], s0[7], t2), d2 = Math.hypot(qx - A.x, qy - A.y); if (d2 < best.d) { best.t = t2; best.x = qx; best.y = qy; best.d = d2; } }
      }
      return best && (!(+d.reach > 0) || best.d <= +d.reach) ? best : null;
    }
    var R = runs[d.r], n = R ? R.pts.length : 0, i = +d.i;
    if (!R || !(i >= 0 && i < n) || i !== Math.floor(i)) return null;
    var P = R.pts[i];
    if (op === "insert") {
      if (i >= segs(R)) return null;
      var tt2 = pin(0.001, +d.t || 0.5, 0.999), s1 = segOf(R, i), L = function (a, b) { return a + (b - a) * tt2; };
      var q0x = L(s1[0], s1[2]), q0y = L(s1[1], s1[3]), q1x = L(s1[2], s1[4]), q1y = L(s1[3], s1[5]), q2x = L(s1[4], s1[6]), q2y = L(s1[5], s1[7]);
      var r0x = L(q0x, q1x), r0y = L(q0y, q1y), r1x = L(q1x, q2x), r1y = L(q1y, q2y), N = { x: L(r0x, r1x), y: L(r0y, r1y), ix: r0x, iy: r0y, ox: r1x, oy: r1y, k: 0 };
      var nx = R.pts[(i + 1) % n], flatSeg = s1[2] === s1[0] && s1[3] === s1[1] && s1[4] === s1[6] && s1[5] === s1[7];
      if (flatSeg) { N.ix = N.ox = N.x; N.iy = N.oy = N.y; }
      else { P.ox = q0x; P.oy = q0y; nx.ix = q2x; nx.iy = q2y; N.k = 1; }
      R.pts.splice(i + 1, 0, N); return runs;
    }
    if (op === "remove") {
      if (n - 1 < (R.open ? 2 : 3)) { if (runs.length < 2) return null; runs.splice(d.r, 1); return runs; }
      R.pts.splice(i, 1); return runs;
    }
    if (op === "move") {
      var to = isObj(d.to) ? d.to : {}, tx = +to.x, ty = +to.y; if (!isFinite(tx) || !isFinite(ty)) return null;
      if (d.part === "in" || d.part === "out") {
        var mine = d.part === "in" ? ["ix", "iy"] : ["ox", "oy"], other = d.part === "in" ? ["ox", "oy"] : ["ix", "iy"];
        P[mine[0]] = tx; P[mine[1]] = ty;
        var vx = tx - P.x, vy = ty - P.y, lv = Math.hypot(vx, vy);
        if (P.k && lv > 1e-9) {
          var lo = P.k === 1 ? lv : Math.hypot(P[other[0]] - P.x, P[other[1]] - P.y);
          if (lo > 1e-9) { P[other[0]] = P.x - vx / lv * lo; P[other[1]] = P.y - vy / lv * lo; }
        }
        return runs;
      }
      var ddx = tx - P.x, ddy = ty - P.y; P.x = tx; P.y = ty; P.ix += ddx; P.iy += ddy; P.ox += ddx; P.oy += ddy; return runs;
    }
    if (op === "kind") {
      var kn = KINDN[d.kind]; if (kn === undefined) return null;
      P.k = kn; if (!kn) return runs;
      var pv = R.pts[(i - 1 + n) % n], nv = R.pts[(i + 1) % n];
      if (R.open && i === 0) pv = P; if (R.open && i === n - 1) nv = P;
      var lin = Math.hypot(P.ix - P.x, P.iy - P.y), lout = Math.hypot(P.ox - P.x, P.oy - P.y), ux = (P.ox - P.x) - (P.ix - P.x), uy = (P.oy - P.y) - (P.iy - P.y);
      if (Math.hypot(ux, uy) < 1e-9) { ux = nv.x - pv.x; uy = nv.y - pv.y; }
      var lu = Math.hypot(ux, uy); if (lu < 1e-9) return runs; ux /= lu; uy /= lu;
      if (lin < 1e-9) lin = Math.hypot(P.x - pv.x, P.y - pv.y) / 3; if (lout < 1e-9) lout = Math.hypot(nv.x - P.x, nv.y - P.y) / 3;
      if (kn === 1) lin = lout = (lin + lout) / 2;
      P.ix = P.x - ux * lin; P.iy = P.y - uy * lin; P.ox = P.x + ux * lout; P.oy = P.y + uy * lout; return runs;
    }
    if (op === "segment") {
      if (i >= segs(R)) return null;
      var Q = R.pts[(i + 1) % n];
      if (!d.curved) { P.ox = P.x; P.oy = P.y; Q.ix = Q.x; Q.iy = Q.y; if (P.k) P.k = 0; if (Q.k) Q.k = 0; return runs; }
      if (P.ox === P.x && P.oy === P.y) { P.ox = P.x + (Q.x - P.x) / 3; P.oy = P.y + (Q.y - P.y) / 3; }
      if (Q.ix === Q.x && Q.iy === Q.y) { Q.ix = Q.x - (Q.x - P.x) / 3; Q.iy = Q.y - (Q.y - P.y) / 3; }
      return runs;
    }
    return null;
  }
  function smooth(d) {
    d = isObj(d) ? d : {};
    var raw = (Array.isArray(d.pts) ? d.pts : []).filter(function (p) { return Array.isArray(p) && isFinite(+p[0]) && isFinite(+p[1]); }).map(function (p) { return [+p[0], +p[1]]; });
    var P = [];
    raw.forEach(function (p) { var l = P[P.length - 1]; if (!l || l[0] !== p[0] || l[1] !== p[1]) P.push(p); });
    if (P.length < 2) return null;
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; P.forEach(function (p) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); });
    var size = Math.max(x1 - x0, y1 - y0), tol = +d.tol > 0 ? +d.tol : Math.max(1e-4, size / 100), reach = +d.reach > 0 ? +d.reach : 0;
    var closed = reach > 0 && P.length > 3 && Math.hypot(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) <= reach;
    if (closed) P[P.length - 1] = P[0].slice();
    // the points within `tol` of a straight line between the ones kept go (the same points always give the same curves)
    var keep = new Array(P.length), stack = [[0, P.length - 1]]; keep[0] = keep[P.length - 1] = true;
    while (stack.length) {
      var s = stack.pop(), a = P[s[0]], b = P[s[1]], far = -1, fd = tol, lab = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (var i = s[0] + 1; i < s[1]; i++) { var p = P[i], dd = lab > 1e-12 ? Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / lab : Math.hypot(p[0] - a[0], p[1] - a[1]); if (dd > fd) { fd = dd; far = i; } }
      if (far > 0) { keep[far] = true; stack.push([s[0], far], [far, s[1]]); }
    }
    var K = P.filter(function (p, i) { return keep[i]; });
    if (closed) K.pop();
    if (closed && K.length < 3) closed = false;
    var n = K.length, run = { open: !closed, pts: K.map(function (p) { return pt0(p[0], p[1]); }) };
    if (n < 2) return null;
    run.pts.forEach(function (q, i) {
      var pv = K[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], nv = K[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
      if (!closed && (i === 0 || i === n - 1)) {                      // an open end: its one handle a third of the way to its neighbour
        var o = i === 0 ? K[1] : K[n - 2], hx = (o[0] - q.x) / 3, hy = (o[1] - q.y) / 3;
        if (i === 0) { q.ox = q.x + hx; q.oy = q.y + hy; } else { q.ix = q.x + hx; q.iy = q.y + hy; }
        return;
      }
      var tx = (nv[0] - pv[0]) / 6, ty = (nv[1] - pv[1]) / 6;
      q.ix = q.x - tx; q.iy = q.y - ty; q.ox = q.x + tx; q.oy = q.y + ty; q.k = 1;
    });
    return run;
  }
  // ---- a drawing of one's own (round step R16; the owner's observation 55: "give the user the ability to upload his own shapes and
  // icons"): an SVG file read by one rule into plain values, never markup. Only its outlines are kept: nothing of a script, a style, a
  // link, a text or a picture in the file is read or kept. It names no slide, theme or kind of thing.
  //   svgOf({ text, as: "shape" | "icon" })
  //     "shape" -> { fp, fq?, r } a free form (R14's and R15's values: its outline across its box) and its width over its height
  //     "icon"  -> { s: [[0 | 1, "M… C… Z"]] } each outline drawn by its line (0) or filled (1), absolute, in whole numbers on a grid of
  //                2400 across the icon's 24
  //     either  -> { why } when nothing can be drawn from it (said in words)
  // Read: path, rect, circle, ellipse, line, polyline, polygon, inside any g or svg, each element's and its groups' transforms, fill and
  // stroke (an attribute or the style attribute); what is hidden, unfilled and unstroked is passed over; defs, clip paths, masks,
  // symbols, gradients, patterns, markers, text and pictures are passed over whole.
  var SVG_SKIP = { defs: 1, clippath: 1, mask: 1, symbol: 1, style: 1, script: 1, pattern: 1, marker: 1, lineargradient: 1, radialgradient: 1, filter: 1, text: 1, foreignobject: 1, image: 1 };
  var SVG_MAX = 400000;
  function svgMul(a, b) { return [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]]; }
  function svgNums(s) { return (String(s || "").match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g) || []).map(Number); }
  function svgTf(s) {
    var m = [1, 0, 0, 1, 0, 0];
    String(s || "").replace(/(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g, function (all, f, a) {
      var n = svgNums(a), t;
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
  function svgPath(ds) {
    var s = String(ds || ""), i = 0, out = [], cur = null, x = 0, y = 0, sx = 0, sy = 0, cmd = "", pc = null, pq = null, guard = 0;
    function ws() { while (i < s.length && /[\s,]/.test(s[i])) i++; }
    function num() { ws(); var m = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(s.slice(i, i + 40)); if (!m) return null; i += m[0].length; return +m[0]; }
    function flag() { ws(); var c = s[i]; if (c === "0" || c === "1") { i++; return c === "1"; } return null; }
    function to(c1, c2, X, Y) {
      if (!cur) cur = { open: true, pts: [pt0(x, y)] };
      var L = cur.pts[cur.pts.length - 1]; if (c1) { L.ox = c1[0]; L.oy = c1[1]; }
      var Pn = pt0(X, Y); if (c2) { Pn.ix = c2[0]; Pn.iy = c2[1]; } cur.pts.push(Pn); x = X; y = Y;
    }
    function end(closed) {
      if (!cur) return; var Q = cur.pts;
      if (closed) { var f = Q[0], l = Q[Q.length - 1]; if (Q.length > 1 && Math.abs(f.x - l.x) < 1e-9 && Math.abs(f.y - l.y) < 1e-9) { f.ix = l.ix; f.iy = l.iy; Q.pop(); } cur.open = false; }
      if (Q.length >= 2) out.push(cur); cur = null;
    }
    while (i < s.length && guard++ < 200000) {
      ws(); if (i >= s.length) break;
      var c = s[i];
      if (/[a-zA-Z]/.test(c)) { cmd = c; i++; if (cmd === "z" || cmd === "Z") { end(true); x = sx; y = sy; pc = pq = null; cmd = ""; continue; } if (!/[MLHVCSQTA]/i.test(cmd)) break; }
      else if (!cmd) break;
      var rel = cmd === cmd.toLowerCase(), C0 = cmd.toUpperCase(), ox = rel ? x : 0, oy = rel ? y : 0, a, b, c1, c2, e;
      if (C0 === "M") { a = num(); b = num(); if (a == null || b == null) break; end(false); x = sx = ox + a; y = sy = oy + b; cur = { open: true, pts: [pt0(x, y)] }; cmd = rel ? "l" : "L"; pc = pq = null; continue; }
      if (C0 === "L") { a = num(); b = num(); if (a == null || b == null) break; to(null, null, ox + a, oy + b); pc = pq = null; continue; }
      if (C0 === "H") { a = num(); if (a == null) break; to(null, null, ox + a, y); pc = pq = null; continue; }
      if (C0 === "V") { a = num(); if (a == null) break; to(null, null, x, oy + a); pc = pq = null; continue; }
      if (C0 === "C" || C0 === "S") {
        var n = []; for (var k = 0; k < (C0 === "C" ? 6 : 4); k++) { var v = num(); if (v == null) { n = null; break; } n.push(v); } if (!n) break;
        if (C0 === "C") { c1 = [ox + n[0], oy + n[1]]; c2 = [ox + n[2], oy + n[3]]; e = [ox + n[4], oy + n[5]]; }
        else { c1 = pc ? [2 * x - pc[0], 2 * y - pc[1]] : [x, y]; c2 = [ox + n[0], oy + n[1]]; e = [ox + n[2], oy + n[3]]; }
        to(c1, c2, e[0], e[1]); pc = c2; pq = null; continue;
      }
      if (C0 === "Q" || C0 === "T") {
        var qn = []; for (var kq = 0; kq < (C0 === "Q" ? 4 : 2); kq++) { var vq = num(); if (vq == null) { qn = null; break; } qn.push(vq); } if (!qn) break;
        var q1 = C0 === "Q" ? [ox + qn[0], oy + qn[1]] : pq ? [2 * x - pq[0], 2 * y - pq[1]] : [x, y], qe = C0 === "Q" ? [ox + qn[2], oy + qn[3]] : [ox + qn[0], oy + qn[1]];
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
  function svgShapeD(tag, a) {
    var n = function (k) { var v = parseFloat(a[k]); return isFinite(v) ? v : 0; };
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
  function svgRead(text) {
    var t = String(text || "");
    if (t.length > SVG_MAX) return { why: "This drawing is larger than 400 KB: choose a simpler file." };
    t = t.replace(/<!--[\s\S]*?-->/g, "").replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, "").replace(/<\?[\s\S]*?\?>/g, "").replace(/<!DOCTYPE(?:[^>[]|\[[^\]]*\])*>/gi, "");
    var TAG = /<(\/?)([A-Za-z][\w:.-]*)((?:[^<>"']|"[^"<]*"|'[^'<]*')*?)(\/?)>/g, AT = /([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, m, stack = [], els = [], view = null, root = false, skip = 0, seen = 0;
    function attrs(s) {
      var a = {}, x; AT.lastIndex = 0;
      while ((x = AT.exec(s))) a[x[1].toLowerCase().replace(/^.*:/, "")] = x[2] != null ? x[2] : x[3];
      if (a.style) a.style.split(";").forEach(function (d) { var kv = d.split(":"); if (kv.length === 2) a[kv[0].trim().toLowerCase()] = kv[1].trim(); });
      return a;
    }
    function paintOf(v) { v = String(v == null ? "" : v).trim().toLowerCase(); return v === "none" || v === "transparent" ? false : v ? true : null; }
    while ((m = TAG.exec(t))) {
      if (++seen > 20000) return { why: "This drawing is too detailed: choose a simpler file." };
      var close = !!m[1], name = m[2].toLowerCase().replace(/^.*:/, ""), self = !!m[4];
      if (close) { if (stack.length) { var top = stack.pop(); if (top.skip) skip--; } continue; }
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
        runs.forEach(function (r) { r.pts.forEach(function (p) { [["x", "y"], ["ix", "iy"], ["ox", "oy"]].forEach(function (k) { var X = p[k[0]], Y = p[k[1]]; p[k[0]] = M[0] * X + M[2] * Y + M[4]; p[k[1]] = M[1] * X + M[3] * Y + M[5]; }); p.k = kindOf(p); }); });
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
  function svgBox(els) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, g = function (x, y) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
    els.forEach(function (e) { e.runs.forEach(function (r) { r.pts.forEach(function (p) { g(p.x, p.y); }); for (var i = 0; i < segs(r); i++) { var s = segOf(r, i); for (var k = 1; k < 16; k++) g(bez(s[0], s[2], s[4], s[6], k / 16), bez(s[1], s[3], s[5], s[7], k / 16)); } }); });
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  function svgOf(d) {
    d = isObj(d) ? d : {};
    var R = svgRead(d.text); if (R.why) return R;
    var B = svgBox(R.els); if (!isFinite(B.w) || !isFinite(B.h) || !(B.w > 0 || B.h > 0)) return { why: "No outline was found in this drawing: a drawing of lines or filled shapes is needed." };
    var all = []; R.els.forEach(function (e) { all = all.concat(e.runs); });
    var npts = 0; all.forEach(function (r) { npts += Math.max(3, r.pts.length); });
    if (d.as === "shape") {
      if (all.length > 256 || npts > 4000) return { why: "This drawing is too detailed for a shape: up to 4000 points." };
      var sc = 1 / Math.max(B.w, B.h); all.forEach(function (r) { r.pts.forEach(function (p) { ["x", "ix", "ox"].forEach(function (k) { p[k] = (p[k] - B.x) * sc; }); ["y", "iy", "oy"].forEach(function (k) { p[k] = (p[k] - B.y) * sc; }); }); });
      var res = points({ op: "write", runs: all, box: { x: 0, y: 0, w: 0, h: 0 }, least: 0.01 });
      if (!res) return { why: "No outline was found in this drawing: a drawing of lines or filled shapes is needed." };
      var out = { fp: res.fp, r: Math.round(Math.max(0.05, Math.min(20, res.w / res.h)) * 1000) / 1000 }; if (res.fq) out.fq = res.fq;
      return out;
    }
    // an icon: on its own frame where the file says one that holds what it draws, else round what it draws; 24 across, centred
    var F = R.view && B.x >= R.view[0] - R.view[2] * 0.05 && B.y >= R.view[1] - R.view[3] * 0.05 && B.x + B.w <= R.view[0] + R.view[2] * 1.05 && B.y + B.h <= R.view[1] + R.view[3] * 1.05 ? { x: R.view[0], y: R.view[1], w: R.view[2], h: R.view[3], pad: 0 } : { x: B.x, y: B.y, w: B.w, h: B.h, pad: 1 };
    var k = (24 - 2 * F.pad) / Math.max(F.w, F.h, 1e-9), offx = (24 - F.w * k) / 2 - F.x * k, offy = (24 - F.h * k) / 2 - F.y * k;
    var N = function (v, o) { return Math.round((v * k + o) * 100); }, X = function (v) { return N(v, offx); }, Y = function (v) { return N(v, offy); }, s = [], len = 0;
    R.els.forEach(function (e) {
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
  G.PORTAL.canvas.points = points;
  G.PORTAL.canvas.svgOf = svgOf;
  G.PORTAL.canvas.smooth = smooth;
