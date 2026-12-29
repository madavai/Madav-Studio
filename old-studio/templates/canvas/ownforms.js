  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: handFx, ruleHas, ruleOf, tailOf
  uses model.js: AV, G, isObj, rnd
  uses objects.js: defParse, FTAGS, geom, PI, pin, S4, SHADED
  uses forms.js: flat
  */
  /*>app*/
  // (step WK1) these shapes are drawn in a downloaded file too: this part stands outside the app-only part that guides.js opens
  // and apart.js closes, so a file of the portal keeps it (objects.js asks ruleHas, ruleOf)
  // ---- shapes by rule, with dials (plan steps SH6 and SH3; the owner's observation 172: "I want you to be more innovative because Madav
  // Studio is built on HTML. There is room to be more creative and to have more flexible, beautiful, dynamic shapes"; "these shapes should
  // have the features like [a presentation program's] shapes, where they can be connected and shapes can be changed. I should be able to
  // use these shapes with current shapes"). A shape by rule is a kind of the gallery like any preset (`p`), so connectors, Change shape,
  // the right bar, words, merging, Recent and pinned and the shape reader take it with no code of their own. Its rule answers a FREE FORM
  // (the canvas's own `fp` and `fq`), so `geom` draws it by the free form's rule and a presentation file holds it as an editable freeform.
  // Its dials are the shape's own adjust values (`av`: `adj1` to `adj8`, whole numbers), so the cleaner, the store's strict copy, Undo
  // and Copy keep them as they keep a preset's; a form "dealt by a number" keeps that number as a dial ("Another one" deals the next), so
  // the same number always gives the same form. Values in, values out: no page, no clock.
  //   own.has(kind)                 whether the kind is a shape by rule
  //   own.of(kind, w, h, av, ph)    -> { fp, fq, sites: [[x, y, degrees]] (parts of the box), box: [l, t, r, b] (the words' room) } or null;
  //                                 `ph` (0 to 1): where a form that breathes stands in its breath (none: at rest)
  //   own.dials(kind)               -> [{ a (the adjust value's name), n (its name), lo, hi, d (its value when none is kept), seed?: 1,
  //                                 w? (the words the shape reader hears it by: a word, or [a word, the value it says]),
  //                                 q? (its value when a phrase is read and does not say it), fig?: 1 (the dial a bare figure sets) }]
  //   own.breathes(kind)            whether the form can breathe (the motion engine's follower `breathe`)
  //   own.size(kind)                -> [w, h] in inches it is placed at by itself, or null (as any shape)
  //   own.next(kind, av)            -> the adjust values with the next number dealt ("Another one")
  //   own.file(q, free?)            -> what a presentation file holds: { p, av } where the dials land on a preset of the format (its
  //                                 outline compared point by point with the preset's own), else (or `free` asked) { p: "free", fp, fq }
  // A node of a run is [x, y, the handle that comes in (x, y), the handle that goes out (x, y)], in the unit of `w` and `h`.
  function oNode(x, y) { return [x, y, x, y, x, y]; }
  function oPoly(pts) { return { p: pts.map(function (q) { return oNode(q[0], q[1]); }) }; }
  // corners rounded: each corner cut back along its two sides by `k` (0 to 1: none to half a side) and bent through the corner
  function oRound(pts, k) {
    var m = pts.length, t = pin(0, k, 1) * 0.5, out = [];
    if (t < 0.002) return oPoly(pts);
    for (var i = 0; i < m; i++) {
      var c = pts[i], a = pts[(i - 1 + m) % m], b = pts[(i + 1) % m], s = [c[0] + (a[0] - c[0]) * t, c[1] + (a[1] - c[1]) * t], e = [c[0] + (b[0] - c[0]) * t, c[1] + (b[1] - c[1]) * t];
      out.push([s[0], s[1], s[0], s[1], s[0] + (c[0] - s[0]) * 2 / 3, s[1] + (c[1] - s[1]) * 2 / 3]);
      out.push([e[0], e[1], e[0] + (c[0] - e[0]) * 2 / 3, e[1] + (c[1] - e[1]) * 2 / 3, e[0], e[1]]);
    }
    return { p: out };
  }
  // corners rounded by a length of their own (each cut back `r` along its two sides, half a side at most): the same at any width
  function oRoundBy(pts, r) {
    var m = pts.length, out = []; if (!(r > 0.001)) return oPoly(pts);
    for (var i = 0; i < m; i++) {
      var c = pts[i], a = pts[(i - 1 + m) % m], b = pts[(i + 1) % m], la = Math.sqrt(Math.pow(a[0] - c[0], 2) + Math.pow(a[1] - c[1], 2)), lb = Math.sqrt(Math.pow(b[0] - c[0], 2) + Math.pow(b[1] - c[1], 2)), ta = la > 0 ? Math.min(0.5, r / la) : 0, tb = lb > 0 ? Math.min(0.5, r / lb) : 0;
      var s0 = [c[0] + (a[0] - c[0]) * ta, c[1] + (a[1] - c[1]) * ta], e0 = [c[0] + (b[0] - c[0]) * tb, c[1] + (b[1] - c[1]) * tb];
      out.push([s0[0], s0[1], s0[0], s0[1], s0[0] + (c[0] - s0[0]) * 2 / 3, s0[1] + (c[1] - s0[1]) * 2 / 3]);
      out.push([e0[0], e0[1], e0[0] + (c[0] - e0[0]) * 2 / 3, e0[1] + (c[1] - e0[1]) * 2 / 3, e0[0], e0[1]]);
    }
    return { p: out };
  }
  // a soft line through every point, closed (or open: its ends stand as they are)
  function oSmooth(pts, open) {
    var m = pts.length, g = function (i) { return open ? pts[Math.max(0, Math.min(m - 1, i))] : pts[(i + m) % m]; };
    return { p: pts.map(function (b, i) { var a = g(i - 1), c = g(i + 1), dx = (c[0] - a[0]) / 6, dy = (c[1] - a[1]) / 6; return [b[0], b[1], b[0] - dx, b[1] - dy, b[0] + dx, b[1] + dy]; }), open: !!open };
  }
  // points along every run, eight to a part: what its bounds and its outermost points are read from
  function oWalk(runs, fn) {
    runs.forEach(function (r) {
      var P = r.p, m = P.length, last = r.open ? m - 1 : m;
      for (var i = 0; i < last; i++) {
        var a = P[i], b = P[(i + 1) % m];
        for (var j = 0; j < 8; j++) { var t = j / 8, u = 1 - t; fn(u * u * u * a[0] + 3 * u * u * t * a[4] + 3 * u * t * t * b[2] + t * t * t * b[0], u * u * u * a[1] + 3 * u * u * t * a[5] + 3 * u * t * t * b[3] + t * t * t * b[1]); }
      }
      if (r.open && m) fn(P[m - 1][0], P[m - 1][1]);
    });
  }
  // a run with every part cut in two at its middle (the same line, twice the points)
  function oHalve(r) {
    var P = r.p, m = P.length, out = [], last = r.open ? m - 1 : m, mid = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
    P = P.map(function (q) { return q.slice(); });
    for (var i = 0; i < last; i++) {
      var a = P[i], b = P[(i + 1) % m], p0 = [a[0], a[1]], p1 = [a[4], a[5]], p2 = [b[2], b[3]], p3 = [b[0], b[1]], q0 = mid(p0, p1), q1 = mid(p1, p2), q2 = mid(p2, p3), r0 = mid(q0, q1), r1 = mid(q1, q2), s0 = mid(r0, r1);
      a[4] = q0[0]; a[5] = q0[1]; b[2] = q2[0]; b[3] = q2[1]; out.push(a); out.push([s0[0], s0[1], r0[0], r0[1], r1[0], r1[1]]);
    }
    if (r.open) out.push(P[m - 1]); else { out[0] = P[0]; }
    return { p: out, open: r.open, sh: r.sh };
  }
  function oBounds(runs) { var B = [Infinity, Infinity, -Infinity, -Infinity]; oWalk(runs, function (x, y) { if (x < B[0]) B[0] = x; if (y < B[1]) B[1] = y; if (x > B[2]) B[2] = x; if (y > B[3]) B[3] = y; }); return B; }
  // the runs brought from the bounds `B` to the box of w by h
  function oFit(runs, B, w, h) {
    var sx = B[2] - B[0] > 1e-9 ? w / (B[2] - B[0]) : 1, sy = B[3] - B[1] > 1e-9 ? h / (B[3] - B[1]) : 1;
    return runs.map(function (r) { return { open: r.open, sh: r.sh, p: r.p.map(function (q) { return [(q[0] - B[0]) * sx, (q[1] - B[1]) * sy, (q[2] - B[0]) * sx, (q[3] - B[1]) * sy, (q[4] - B[0]) * sx, (q[5] - B[1]) * sy]; }) }; });
  }
  // where a line may join a soft form: its outermost point towards the top, the left, the foot and the right (the order of the four middles)
  function oFour(runs, w, h) {
    var T = null, L = null, F = null, R = null, ex = Math.max(w, h) * 0.004, B = oBounds(runs), mx = (B[0] + B[2]) / 2, my = (B[1] + B[3]) / 2;
    // of the points as far out as any (a flat side has many), the one nearest the middle of that side
    oWalk(runs, function (x, y) {
      if (y <= B[1] + ex && (!T || Math.abs(x - mx) < Math.abs(T[0] - mx))) T = [x, y]; if (x <= B[0] + ex && (!L || Math.abs(y - my) < Math.abs(L[1] - my))) L = [x, y];
      if (y >= B[3] - ex && (!F || Math.abs(x - mx) < Math.abs(F[0] - mx))) F = [x, y]; if (x >= B[2] - ex && (!R || Math.abs(y - my) < Math.abs(R[1] - my))) R = [x, y];
    });
    var s = function (q, deg) { return [w > 0 ? pin(0, q[0] / w, 1) : 0.5, h > 0 ? pin(0, q[1] / h, 1) : 0.5, deg]; };
    return T ? [s(T, 270), s(L, 180), s(F, 90), s(R, 0)] : S4;
  }
  function oDeg(dx, dy) { return Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 180 : 0) : dy < 0 ? 270 : 90; }      // the way a line leaves a point that lies (dx, dy) from the middle
  function oDial(g, d) { var v = g(d.a, d.d); return Math.round(pin(d.lo, v, d.hi)); }
  var OWN = {
    // one shape, endless forms: so many sides, how deep its points go, how round its corners are, a twist
    polyStar: {
      dials: [{ a: "adj1", n: "Sides", lo: 3, hi: 24, d: 7, q: 5, fig: 1, w: ["sides", "points", "corners"] }, { a: "adj2", n: "Depth of points", lo: 0, hi: 80, d: 35, q: 0, w: [["star", 50], ["pointed", 50], ["polygon", 0]] },
        { a: "adj3", n: "Roundness", lo: 0, hi: 100, d: 45, q: 0, w: [["rounded", 60], ["soft", 60]] }, { a: "adj4", n: "Twist", lo: -30, hi: 30, d: 0, q: 0, w: [["twisted", 20]] }],
      make: function (w, h, g) {
        var D = this.dials, nn = oDial(g, D[0]), dp = oDial(g, D[1]) / 100, rd = oDial(g, D[2]) / 100, tw = oDial(g, D[3]) * PI / 180, star = dp > 0.005, m = star ? nn * 2 : nn, P = [], i;
        for (i = 0; i < m; i++) { var inn = star && i % 2, a = -PI / 2 + i * 2 * PI / m + (star ? (inn ? tw : 0) : tw), rr = inn ? 1 - dp : 1; P.push([rr * Math.cos(a), rr * Math.sin(a)]); }
        var B = [Infinity, Infinity, -Infinity, -Infinity]; P.forEach(function (q) { B[0] = Math.min(B[0], q[0]); B[1] = Math.min(B[1], q[1]); B[2] = Math.max(B[2], q[0]); B[3] = Math.max(B[3], q[1]); });
        var Q = P.map(function (q) { return [(q[0] - B[0]) / (B[2] - B[0]) * w, (q[1] - B[1]) / (B[3] - B[1]) * h]; }), cx = -B[0] / (B[2] - B[0]), cy = -B[1] / (B[3] - B[1]);
        // a line joins it at its points (its corners), twelve at most; with more, at the four outermost
        var tips = Q.filter(function (q, j) { return !star || j % 2 === 0; }), sites = tips.length <= 12 ? tips.map(function (q) { var x = w > 0 ? q[0] / w : 0.5, y = h > 0 ? q[1] / h : 0.5; return [x, y, oDeg(x - cx, y - cy)]; }) : null;
        var k = Math.max(0.3, (star ? 1 - dp : Math.cos(PI / nn)) * 0.7) / 2, kx = k / (B[2] - B[0]) * 2, ky = k / (B[3] - B[1]) * 2;
        return { runs: [oRound(Q, rd)], sites: sites, box: [pin(0, cx - kx, 1), pin(0, cy - ky, 1), pin(0, cx + kx, 1), pin(0, cy + ky, 1)], pts: Q, star: star, n: nn, plain: rd < 0.002 && (star ? Math.abs(tw) < 1e-6 : true) };
      }
    },
    // a soft form dealt by a number: so many bumps, each as far in or out as the number says; it can breathe
    blob: {
      dials: [{ a: "adj1", n: "Another one", lo: 1, hi: 9999, d: 7, seed: 1 }, { a: "adj2", n: "Bumps", lo: 3, hi: 10, d: 6, fig: 1, w: ["bumps"] }, { a: "adj3", n: "Wobble", lo: 0, hi: 60, d: 34, w: [["wobbly", 50]] }],
      breathes: true,
      make: function (w, h, g, ph) {
        var D = this.dials, seed = oDial(g, D[0]), m = oDial(g, D[1]), wb = oDial(g, D[2]) / 100;
        var at = function (p) { var R = rnd(seed), pts = []; for (var i = 0; i < m; i++) { var a = i * 2 * PI / m + R() * 0.5, k = (R() - 0.5) * 2 * wb, q = R() * 2 * PI, rr = 1 + k * (1 + 0.35 * Math.sin(q + p * 2 * PI)); pts.push([rr * Math.cos(a), rr * Math.sin(a)]); } return [oSmooth(pts)]; };
        var rest = at(0), B = oBounds(rest), runs = oFit(ph ? at(ph) : rest, B, w, h);
        return { runs: runs, sites: oFour(oFit(rest, B, w, h), w, h), box: [0.22, 0.22, 0.78, 0.78] };
      }
    },
    // a band between two waves: even waves, or waves dealt by a number; it can breathe
    waveBand: {
      dials: [{ a: "adj1", n: "Another one", lo: 0, hi: 9999, d: 0, seed: 1 }, { a: "adj2", n: "Waves", lo: 1, hi: 6, d: 2, fig: 1, w: ["waves"] }, { a: "adj3", n: "Depth", lo: 0, hi: 60, d: 30, w: [["deep", 45]] }],
      breathes: true,
      make: function (w, h, g, ph) {
        var D = this.dials, seed = oDial(g, D[0]), nw = oDial(g, D[1]), dp = oDial(g, D[2]) / 100 * 0.5, m = nw * 2, R = rnd(seed), top = [], i;
        for (i = 0; i <= m; i++) { var even = i % 2 ? -1 : 1, k = seed ? (R() - 0.5) * 2 : even * 0.8, q = seed ? R() * 2 * PI : i, lift = k * (ph ? 1 + 0.35 * (Math.sin(q + ph * 2 * PI) - Math.sin(q)) : 1); top.push([w * i / m, h * (dp + dp * pin(-1, lift, 1))]); }
        var band = h * (1 - 2 * dp), a = oSmooth(top, true).p, b = a.map(function (q) { return [q[0], q[1] + band, q[4], q[5] + band, q[2], q[3] + band]; }).reverse();
        var mid = top[Math.round(m / 2)][1], run = { p: a.concat(b) };
        return { runs: [run], sites: [[0.5, h > 0 ? mid / h : 0, 270], [0, h > 0 ? (top[0][1] + band / 2) / h : 0.5, 180], [0.5, h > 0 ? (mid + band) / h : 1, 90], [1, h > 0 ? (top[m][1] + band / 2) / h : 0.5, 0]], box: [0.08, pin(0, 2 * dp + 0.02, 0.45), 0.92, pin(0.55, 1 - 2 * dp - 0.02, 1)] };
      }
    }
  };
  // ---- Madav's own shapes, wave 1 (plan step SH3; the owner's observation 172: "I need at least another 50 options"; the 95 new shapes,
  // chosen: all eight families; observation 236, the shapes that are the same form as a preset of the gallery: "Drop the duplicates").
  // Four families: Soft and organic, Modern geometry, Labels and badges, Arrows and flows. Each shape is ONE LINE of the table: its kind,
  // its dials (adjust values), the size it is placed at, its words' room, and a rule that answers its runs on a box of 100 by 100
  // (`real`: in the box's own unit, where a corner must stay round at any shape of box; `fit`: brought to fill the box). A line joins it at
  // its outermost points unless the line says its own sites. The technical call of the plan's row: presets of the one table BY KIND, each
  // with its own `av`, never one kind with a `form` name: the gallery, Change shape, Recent and pinned, the reader, Grow a diagram and the
  // store's strict copy all key on `p`, so each works with no code changed; "Another one" is a dial like any other, so it is kept.
  var OK = 0.5523;                                                     // a quarter of a circle as one curve
  function oEll(cx, cy, rx, ry) { return { p: [[cx + rx, cy, cx + rx, cy - ry * OK, cx + rx, cy + ry * OK], [cx, cy + ry, cx + rx * OK, cy + ry, cx - rx * OK, cy + ry], [cx - rx, cy, cx - rx, cy + ry * OK, cx - rx, cy - ry * OK], [cx, cy - ry, cx - rx * OK, cy - ry, cx + rx * OK, cy - ry]] }; }
  // the nodes of an arc of an oval from the angle a0 to a1 (degrees, clockwise on the page), in so many parts
  function oArc(cx, cy, rx, ry, a0, a1, parts) {
    var out = [], d = (a1 - a0) / parts * PI / 180, k = 4 / 3 * Math.tan(d / 4);
    for (var i = 0; i <= parts; i++) { var a = a0 * PI / 180 + i * d, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a), tx = -rx * Math.sin(a) * k, ty = ry * Math.cos(a) * k; out.push([x, y, i ? x - tx : x, i ? y - ty : y, i < parts ? x + tx : x, i < parts ? y + ty : y]); }
    return out;
  }
  // a path written with M, L, C, Q and Z (whole places, no relative ones) as runs
  function oPath(d) {
    var tk = String(d).match(/[MLCQZ]|-?\d+(?:\.\d+)?/g) || [], i = 0, runs = [], cur = null, num = function () { return +tk[i++]; }, c = "";
    var shut = function (open) { if (!cur) return; var P = cur.p, a = P[0], z = P[P.length - 1]; if (!open && P.length > 1 && Math.abs(a[0] - z[0]) + Math.abs(a[1] - z[1]) < 1e-6) { a[2] = z[2]; a[3] = z[3]; P.pop(); } if (open) cur.open = true; runs.push(cur); cur = null; };
    while (i < tk.length) {
      if (/[MLCQZ]/.test(tk[i])) c = tk[i++];
      if (c === "Z") { shut(false); continue; }
      if (c === "M") { shut(true); var mx = num(), my = num(); cur = { p: [oNode(mx, my)] }; c = "L"; continue; }
      if (!cur) break; var last = cur.p[cur.p.length - 1], x, y;
      if (c === "L") { x = num(); y = num(); cur.p.push(oNode(x, y)); }
      else if (c === "C") { var x1 = num(), y1 = num(), x2 = num(), y2 = num(); x = num(); y = num(); last[4] = x1; last[5] = y1; cur.p.push([x, y, x2, y2, x, y]); }
      else if (c === "Q") { var qx = num(), qy = num(); x = num(); y = num(); last[4] = last[0] + (qx - last[0]) * 2 / 3; last[5] = last[1] + (qy - last[1]) * 2 / 3; cur.p.push([x, y, x + (qx - x) * 2 / 3, y + (qy - y) * 2 / 3, x, y]); }
      else break;
    }
    shut(true); return runs;
  }
  // a rectangle whose four corners are round by their own radius (top left, top right, foot right, foot left), in the box's own unit
  function oBox4(w, h, r) {
    var P = [], c = function (x, y, ax, ay, bx, by, rr) { if (rr < 1e-6) { P.push(oNode(x, y)); return; } P.push([x + ax * rr, y + ay * rr, x + ax * rr, y + ay * rr, x + ax * rr * (1 - OK), y + ay * rr * (1 - OK)]); P.push([x + bx * rr, y + by * rr, x + bx * rr * (1 - OK), y + by * rr * (1 - OK), x + bx * rr, y + by * rr]); };
    c(0, 0, 0, 1, 1, 0, r[0]); c(w, 0, -1, 0, 0, 1, r[1]); c(w, h, 0, -1, -1, 0, r[2]); c(0, h, 1, 0, 0, -1, r[3]); return { p: P };
  }
  function oStar(nn, depth, twist) { var P = [], m = depth > 0.005 ? nn * 2 : nn; for (var i = 0; i < m; i++) { var inn = m > nn && i % 2, a = -PI / 2 + i * 2 * PI / m + (inn ? twist || 0 : 0), rr = inn ? 1 - depth : 1; P.push([50 + 50 * rr * Math.cos(a), 50 + 50 * rr * Math.sin(a)]); } return P; }
  function oRing(fn, parts) { var P = []; for (var i = 0; i < parts; i++) { var t = i / parts * 2 * PI, q = fn(t); P.push([50 + q[0] * 50, 50 + q[1] * 50]); } return oSmooth(P); }
  // a run given a face's shade (plan step SH10); a run moved by (dx, dy) in the box's unit
  function oSh(r, tag) { r.sh = tag; return r; }
  function oAt(r, dx, dy) { return { p: r.p.map(function (q) { return [q[0] + dx, q[1] + dy, q[2] + dx, q[3] + dy, q[4] + dx, q[5] + dy]; }) }; }
  var RD = function (d) { return { a: "adj", n: "Roundness", lo: 0, hi: 100, d: d }; }, LV = function (d) { return { a: "adj1", n: "Level", lo: 0, hi: 100, d: d, fig: 1, lv: 1 }; }, MID = [0.18, 0.2, 0.82, 0.8], WIDE = [1.6, 1];
  // kind, dials, the size placed at, the words' room, the rule (its values in the dials' order), options
  var OWN1 = [
    // Soft and organic
    ["pebble", [{ a: "adj1", n: "Another one", lo: 1, hi: 9999, d: 3, seed: 1 }, { a: "adj2", n: "Wobble", lo: 0, hi: 40, d: 16 }], null, [0.2, 0.2, 0.8, 0.8], null, { blob: 5 }],
    ["squircle", [{ a: "adj", n: "Squareness", lo: 22, hi: 80, d: 40 }], null, [0.14, 0.14, 0.86, 0.86], function (v) { var e = 20 / v[0]; return [oRing(function (t) { var c = Math.cos(t), s = Math.sin(t); return [(c < 0 ? -1 : 1) * Math.pow(Math.abs(c), e), (s < 0 ? -1 : 1) * Math.pow(Math.abs(s), e)]; }, 48)]; }, { fit: 1 }],
    ["egg", [{ a: "adj", n: "Taper", lo: 0, hi: 30, d: 14 }], [1, 1.3], [0.2, 0.3, 0.8, 0.85], function (v) { var k = v[0] / 100; return [oRing(function (t) { return [Math.cos(t) * (0.8 + k * Math.sin(t)), Math.sin(t)]; }, 32)]; }, { fit: 1 }],
    ["bean", [{ a: "adj", n: "Bend", lo: 0, hi: 60, d: 34 }], WIDE, [0.2, 0.36, 0.8, 0.86], function (v) { var k = v[0] / 100; return [oRing(function (t) { return [Math.cos(t), 0.6 * Math.sin(t) - k * Math.cos(t) * Math.cos(t)]; }, 32)]; }, { fit: 1 }],
    ["petal", [{ a: "adj", n: "Fullness", lo: 10, hi: 45, d: 26 }], [1, 1.4], [0.25, 0.25, 0.75, 0.75], function (v) { var c = v[0]; return oPath("M50 0 C110 " + c + " 110 " + (100 - c) + " 50 100 C-10 " + (100 - c) + " -10 " + c + " 50 0 Z"); }, { fit: 1 }],
    ["leaf", [{ a: "adj", n: "Fullness", lo: 30, hi: 85, d: 58 }], null, [0.26, 0.26, 0.74, 0.74], function (v) { var f = v[0], g = 100 - f; return oPath("M0 100 C0 " + g + " " + g + " 0 100 0 C100 " + f + " " + f + " 100 0 100 Z"); }],
    ["flame", [], [1, 1.3], [0.24, 0.45, 0.76, 0.92], function () { return oPath("M50 0 C56 22 84 38 84 66 C84 86 68 100 50 100 C32 100 16 86 16 66 C16 50 28 41 35 27 C39 38 46 41 48 43 C46 27 46 14 50 0 Z"); }, { fit: 1 }],
    ["flower", [{ a: "adj1", n: "Petals", lo: 3, hi: 12, d: 6, fig: 1 }, { a: "adj2", n: "Depth", lo: 5, hi: 40, d: 18 }], null, [0.26, 0.26, 0.74, 0.74], function (v) { var k = v[1] / 100; return [oRing(function (t) { var r = 1 + k * Math.cos(v[0] * t); return [r * Math.sin(t), -r * Math.cos(t)]; }, v[0] * 8)]; }, { fit: 1 }],
    ["clover", [{ a: "adj1", n: "Leaves", lo: 3, hi: 6, d: 4, fig: 1 }], null, [0.28, 0.28, 0.72, 0.72], function (v) { return [oRing(function (t) { var r = 0.3 + 0.7 * Math.pow(Math.abs(Math.cos(v[0] * t / 2)), 0.7); return [r * Math.sin(t), -r * Math.cos(t)]; }, v[0] * 12)]; }, { fit: 1 }],
    // Modern geometry
    ["pillShape", [RD(100)], WIDE, [0.12, 0.15, 0.88, 0.85], function (v, w, h) { var r = Math.min(w, h) / 2 * v[0] / 100; return [oBox4(w, h, [r, r, r, r])]; }, { real: 1, grow: "w" }],
    ["roundTriangle", [RD(40)], null, [0.25, 0.45, 0.75, 0.9], function (v) { return [oRound([[50, 0], [100, 100], [0, 100]], v[0] / 100)]; }],
    ["roundHexagon", [RD(30)], null, MID, function (v) { return [oRound([[25, 0], [75, 0], [100, 50], [75, 100], [25, 100], [0, 50]], v[0] / 100)]; }],
    ["curvedTriangle", [{ a: "adj", n: "Bulge", lo: 0, hi: 40, d: 22 }], null, [0.25, 0.4, 0.75, 0.85], function (v) { var b = v[0]; return oPath("M50 0 Q" + (75 + b * 0.9) + " " + (50 - b * 0.45) + " 100 100 Q50 " + (100 + b) + " 0 100 Q" + (25 - b * 0.9) + " " + (50 - b * 0.45) + " 50 0 Z"); }, { fit: 1 }],
    ["lens", [], [1, 1.4], [0.24, 0.25, 0.76, 0.75], function () { return oPath("M50 0 C92 28 92 72 50 100 C8 72 8 28 50 0 Z"); }, { fit: 1 }],
    ["archShape", [RD(100)], [1.2, 1.4], [0.12, 0.3, 0.88, 0.95], function (v, w, h) { var r = Math.min(w / 2, h) * v[0] / 100; return [oBox4(w, h, [r, r, 0, 0])]; }, { real: 1 }],
    ["slantCard", [{ a: "adj1", n: "Slant", lo: 0, hi: 40, d: 18 }, { a: "adj2", n: "Roundness", lo: 0, hi: 100, d: 25 }], WIDE, [0.2, 0.15, 0.8, 0.85], function (v) { return [oRound([[v[0], 0], [100, 0], [100 - v[0], 100], [0, 100]], v[1] / 100)]; }],
    ["cutCard", [{ a: "adj", n: "Cut depth", lo: 5, hi: 60, d: 28 }], WIDE, [0.08, 0.12, 0.86, 0.9], function (v, w, h) { var c = Math.min(w, h) * v[0] / 100; return [oPoly([[0, 0], [w - c, 0], [w, c], [w, h], [0, h]])]; }, { real: 1 }],
    ["leafCard", [RD(55)], WIDE, [0.12, 0.14, 0.88, 0.86], function (v, w, h) { var r = Math.min(w, h) / 2 * v[0] / 100; return [oBox4(w, h, [r, 0, r, 0])]; }, { real: 1 }],
    ["sparkle", [{ a: "adj", n: "Fullness", lo: 0, hi: 36, d: 8 }], null, [0.32, 0.32, 0.68, 0.68], function (v) { var a = 50 + v[0], b = 50 - v[0]; return oPath("M50 0 Q" + a + " " + b + " 100 50 Q" + a + " " + a + " 50 100 Q" + b + " " + a + " 0 50 Q" + b + " " + b + " 50 0 Z"); }],
    ["softStar", [{ a: "adj1", n: "Depth of points", lo: 10, hi: 80, d: 50 }, { a: "adj2", n: "Roundness", lo: 0, hi: 100, d: 50 }], null, [0.3, 0.34, 0.7, 0.74], function (v) { return [oRound(oStar(5, v[0] / 100), v[1] / 100)]; }, { fit: 1 }],
    // Labels and badges
    // a tag's point, a ticket's notches, a ribbon arrow's head and notch and a chevron's point keep their size whatever the width (plan step
    // SH7: "a tag's point and a ribbon's notch are worked out again at each width, never stretched"): in the box's own unit, by its height
    ["tag", [{ a: "adj", n: "Head", lo: 15, hi: 50, d: 32 }], WIDE, [0.06, 0.15, 0.62, 0.85], function (v, w, h) { var hd = Math.min(w * 0.6, h * v[0] / 100 * 1.6), x = w - hd, c = Math.min(h * 0.06, w * 0.05); return [{ p: [[c, 0, c, 0, c, 0], oNode(x, 0), oNode(w, h / 2), oNode(x, h), [c, h, c, h, c - c * OK, h], [0, h - c, 0, h - c * (1 - OK), 0, h - c], [0, c, 0, c, 0, c * (1 - OK)]].map(function (q, k) { return k === 0 ? [c, 0, c - c * OK, 0, c, 0] : q; }) }, oEll(x + h * 0.064, h / 2, h * 0.08, h * 0.08)]; }, { real: 1, grow: "w" }],
    ["bookmark", [{ a: "adj", n: "Notch", lo: 5, hi: 50, d: 24 }], [0.9, 1.4], [0.1, 0.06, 0.9, 0.68], function (v) { return [oPoly([[0, 0], [100, 0], [100, 100], [50, 100 - v[0]], [0, 100]])]; }],
    ["pennant", [RD(15)], WIDE, [0.05, 0.3, 0.55, 0.7], function (v) { return [oRound([[0, 0], [100, 50], [0, 100]], v[0] / 100)]; }, { grow: "w" }],
    ["ticket", [{ a: "adj", n: "Notch", lo: 4, hi: 22, d: 12 }], WIDE, [0.16, 0.1, 0.84, 0.9], function (v, w, h) { var m = Math.min(h * v[0] / 100 * 1.4, w * 0.3, h * 0.45), k = m * OK, c = h / 2, a = c - m, b = c + m; return [{ p: [oNode(0, 0), oNode(w, 0), [w, a, w, a, w - k, a], [w - m, c, w - m, c - k, w - m, c + k], [w, b, w - k, b, w, b], oNode(w, h), oNode(0, h), [0, b, 0, b, k, b], [m, c, m, c + k, m, c - k], [0, a, k, a, 0, a]] }]; },
      { real: 1, grow: "w", sites: function (v, w, h) { var m = Math.min(h * v[0] / 100 * 1.4, w * 0.3, h * 0.45); return [[0.5, 0, 270], [w > 0 ? m / w : 0, 0.5, 180], [0.5, 1, 90], [w > 0 ? 1 - m / w : 1, 0.5, 0]]; } }],
    ["rosette", [{ a: "adj1", n: "Sides", lo: 8, hi: 24, d: 16, fig: 1 }, { a: "adj2", n: "Depth of points", lo: 4, hi: 30, d: 12 }], null, [0.24, 0.24, 0.76, 0.76], function (v) { return [oRound(oStar(v[0], v[1] / 100), 0.6)]; }, { fit: 1, grow: "wh" }],
    ["burstSeal", [{ a: "adj1", n: "Sides", lo: 8, hi: 24, d: 12, fig: 1 }, { a: "adj2", n: "Depth of points", lo: 10, hi: 60, d: 30 }], null, [0.26, 0.26, 0.74, 0.74], function (v) { return [oPoly(oStar(v[0], v[1] / 100))]; }, { fit: 1, grow: "wh" }],
    ["wavySeal", [{ a: "adj1", n: "Waves", lo: 6, hi: 24, d: 14, fig: 1 }, { a: "adj2", n: "Depth", lo: 2, hi: 15, d: 7 }], null, [0.22, 0.22, 0.78, 0.78], function (v) { var k = v[1] / 100; return [oRing(function (t) { var r = 1 + k * Math.cos(v[0] * t); return [r * Math.sin(t), -r * Math.cos(t)]; }, v[0] * 6)]; }, { fit: 1, grow: "wh" }],
    ["thoughtBubble", [], [1.5, 1.3], [0.2, 0.14, 0.86, 0.6], function () { return oPath("M22 62 C6 62 2 40 18 34 C16 14 44 4 56 18 C70 4 98 16 90 38 C104 48 96 68 78 64 C70 76 44 76 38 64 C32 68 26 66 22 62 Z").concat([oEll(24, 82, 7, 7), oEll(9, 94.5, 4.5, 4.5)]); },
      { sites: function () { return [[0.5, 0.1, 270], [0.05, 0.47, 180], [0.09, 0.99, 90], [0.96, 0.42, 0]]; } }],
    ["medal", [], [1, 1.4], [0.26, 0.12, 0.74, 0.6], function () { var A = oArc(50, 36, 36, 36, 50, -230, 4); return [{ p: A.concat([oNode(18, 100), oNode(50, 84), oNode(82, 100)]) }]; }],
    ["cornerSash", [{ a: "adj", n: "Width", lo: 20, hi: 70, d: 45 }], null, [0.08, 0.08, 0.56, 0.56], function (v) { return [oPoly([[0, 100 - v[0]], [100 - v[0], 0], [100, 0], [0, 100]])]; }],
    ["shieldShape", [], [1.1, 1.3], [0.16, 0.18, 0.84, 0.68], function () { return oPath("M50 0 L100 14 L100 46 C100 74 78 90 50 100 C22 90 0 74 0 46 L0 14 Z"); }],
    ["folderTab", [{ a: "adj", n: "Tab width", lo: 20, hi: 70, d: 38 }], WIDE, [0.06, 0.2, 0.94, 0.94], function (v) { var t = v[0]; return oPath("M0 8 Q0 0 8 0 L" + t + " 0 L" + (t + 10) + " 12 L92 12 Q100 12 100 20 L100 92 Q100 100 92 100 L8 100 Q0 100 0 92 Z"); }],
    // Arrows and flows
    ["taperArrow", [{ a: "adj1", n: "Head", lo: 15, hi: 60, d: 34 }, { a: "adj2", n: "Shaft", lo: 4, hi: 40, d: 18 }], WIDE, [0.3, 0.36, 0.76, 0.64], function (v) { var x = 100 - v[0], s = v[1]; return [oPoly([[0, 50], [x, 50 - s], [x, 0], [100, 50], [x, 100], [x, 50 + s]])]; }],
    ["ribbonArrow", [{ a: "adj1", n: "Head", lo: 15, hi: 60, d: 30 }, { a: "adj2", n: "Shaft", lo: 6, hi: 45, d: 26 }, { a: "adj3", n: "Notch", lo: 0, hi: 30, d: 16 }], WIDE, [0.2, 0.28, 0.78, 0.72], function (v, w, h) { var x = w - Math.min(w * 0.6, h * v[0] / 100 * 1.6), s = h * v[1] / 100, c = h / 2, nt = Math.min(w * 0.3, h * v[2] / 100 * 1.6); return [oPoly([[0, c - s], [x, c - s], [x, 0], [w, c], [x, h], [x, c + s], [0, c + s], [nt, c]])]; }, { real: 1, grow: "w" }],
    ["splitArrow", [RD(0)], WIDE, [0.02, 0.4, 0.4, 0.6], function (v) { return [oRound([[6, 44], [36, 44], [58, 24], [50, 16], [84, 12], [80, 46], [72, 38], [49, 50], [72, 62], [80, 54], [84, 88], [50, 84], [58, 76], [36, 56], [6, 56]], v[0] / 100 * 0.6)]; }, { fit: 1 }],
    ["softChevron", [{ a: "adj1", n: "Point", lo: 10, hi: 60, d: 38 }, { a: "adj2", n: "Roundness", lo: 0, hi: 100, d: 30 }], WIDE, [0.4, 0.2, 0.74, 0.8], function (v, w, h) { var q = Math.min(w * 0.45, h * v[0] / 100 * 1.6); return [oRoundBy([[0, 0], [w - q, 0], [w, h / 2], [w - q, h], [0, h], [q, h / 2]], h * v[1] / 100 * 0.35)]; }, { real: 1, grow: "w" }],
    ["doubleChevron", [{ a: "adj", n: "Point", lo: 10, hi: 45, d: 32 }], WIDE, [0.3, 0.3, 0.7, 0.7], function (v) { var q = v[0], b = (100 - q) * 0.42, o = 100 - b - q, one = function (x) { return oPoly([[x, 0], [x + b, 0], [x + b + q, 50], [x + b, 100], [x, 100], [x + q, 50]]); }; return [one(0), one(o)]; }],
    ["dottedTrail", [{ a: "adj", n: "Dots", lo: 2, hi: 6, d: 4, fig: 1 }], [1.8, 0.8], [0.1, 0.3, 0.6, 0.7], function (v) { var runs = [], m = v[0], x = 0; for (var i = 0; i < m; i++) { var r = 62 / m * (0.26 + 0.2 * i / Math.max(1, m - 1)); runs.push(oEll(x + r, 50, r, r * 2.2)); x += 2 * r + 62 / m * 0.2; } runs.push(oPoly([[72, 10], [100, 50], [72, 90]])); return runs; },
      { sites: function () { return [[0.86, 0.3, 270], [0, 0.5, 180], [0.86, 0.7, 90], [1, 0.5, 0]]; } }],
    ["spiral", [{ a: "adj", n: "Coils", lo: 2, hi: 5, d: 3, fig: 1 }], null, [0.3, 0.3, 0.7, 0.7], function (v) { var P = [], m = v[0] * 16; for (var i = 0; i <= m; i++) { var t = i / 16 * 2 * PI, r = 0.08 + 0.92 * i / m; P.push([50 + 50 * r * Math.cos(t), 50 + 50 * r * Math.sin(t)]); } return [oSmooth(P, true)]; }, { fit: 1 }],
    // ---- Madav's own shapes, wave 2 (plan step SH4; the owner's observation 172: the 95 new shapes, chosen "all eight families"; observation
    // 236, the same form as a preset: "Drop the duplicates", so the Sticky note, the format's Folded corner, is left out). Four families:
    // Diagram pieces (pieces that fit each other: the parts of a ring or a pie stand in the whole ring's box, so a part dragged onto another
    // snaps to the same box and the ring closes, by the canvas's one rule of lining up, `PORTAL.canvas.snap`; the layers of a pyramid or a
    // funnel are as wide as the whole, so edge to edge they close it), Frames and windows (a frame has an opening, `hole`: Into the shape
    // puts the thing chosen with it there, behind the frame, plan step SH8), Annotations (marks over a slide, placed in the hand-drawn look
    // of plan step SH6: the line's `hw`) and Living shapes (a level dial, `lv`, which a shape that fills to a figure sets from that figure,
    // plan step SH7: "In a file: plain shapes at that day's figure"; the pulse breathes on the motion engine's follower)
    // Diagram pieces
    ["ringPart", [{ a: "adj1", n: "Parts", lo: 2, hi: 12, d: 4, fig: 1 }, { a: "adj2", n: "Which one", lo: 1, hi: 12, d: 1 }, { a: "adj3", n: "Thickness", lo: 10, hi: 48, d: 28 }], null, [0.3, 0.3, 0.7, 0.7], function (v) {
      var n = v[0], i = Math.min(v[1], n), t = v[2], g = 1.2, a0 = -90 + (i - 1) * 360 / n + g, a1 = -90 + i * 360 / n - g, k = Math.max(1, Math.ceil((a1 - a0) / 90));
      return [{ p: oArc(50, 50, 50, 50, a0, a1, k).concat(oArc(50, 50, 50 - t, 50 - t, a1, a0, k)) }]; }],
    ["pieSlice", [{ a: "adj1", n: "Parts", lo: 2, hi: 12, d: 4, fig: 1 }, { a: "adj2", n: "Which one", lo: 1, hi: 12, d: 1 }], null, [0.3, 0.3, 0.7, 0.7], function (v) {
      var n = v[0], i = Math.min(v[1], n), g = 0.8, a0 = -90 + (i - 1) * 360 / n + g, a1 = -90 + i * 360 / n - g;
      return [{ p: [oNode(50, 50)].concat(oArc(50, 50, 50, 50, a0, a1, Math.max(1, Math.ceil((a1 - a0) / 90)))) }]; }],
    ["pyramidLayer", [{ a: "adj1", n: "Layers", lo: 2, hi: 8, d: 4, fig: 1 }, { a: "adj2", n: "Which one", lo: 1, hi: 8, d: 2 }], [2.4, 0.7], [0.3, 0.12, 0.7, 0.88], function (v) {
      var n = v[0], i = Math.min(v[1], n), t = 50 * (i - 1) / n, b = 50 * i / n;
      return [oPoly(t < 0.01 ? [[50, 0], [50 + b, 100], [50 - b, 100]] : [[50 - t, 0], [50 + t, 0], [50 + b, 100], [50 - b, 100]])]; }],
    ["funnelSlice", [{ a: "adj1", n: "Layers", lo: 2, hi: 8, d: 4, fig: 1 }, { a: "adj2", n: "Which one", lo: 1, hi: 8, d: 1 }], [2.4, 0.7], [0.3, 0.12, 0.7, 0.88], function (v) {
      var n = v[0], i = Math.min(v[1], n), t = 50 * (1 - 0.66 * (i - 1) / n), b = 50 * (1 - 0.66 * i / n);
      return [oPoly([[50 - t, 0], [50 + t, 0], [50 + b, 100], [50 - b, 100]])]; }],
    ["puzzlePiece", [{ a: "adj", n: "Tab", lo: 6, hi: 13, d: 10 }], null, [0.1, 0.3, 0.75, 0.9], function (v) {
      var r = v[0], q = 0.8 * r, e = 0.6 * r, A = 36.87;
      return [{ p: [oNode(0, 16)].concat(oArc(42, 16 - e, r, r, 180 - A, 360 + A, 4), [oNode(84, 16)], oArc(84 + e, 58, r, r, -90 - A, 90 + A, 4), [oNode(84, 100), oNode(0, 100)], oArc(e, 58, r, r, 90 + A, -90 - A, 4)) }]; }, { fit: 1 }],
    ["honeycomb", [{ a: "adj", n: "Cells", lo: 1, hi: 7, d: 3, fig: 1 }], null, [0.2, 0.2, 0.8, 0.8], function (v) {
      var R = 10, s = Math.sqrt(3) * R, at = [[0, 0], [120, 1], [60, 1], [0, 1], [180, 1], [240, 1], [300, 1]], out = [];
      for (var i = 0; i < v[0]; i++) { var a = at[i][0] * PI / 180, cx = Math.cos(a) * s * at[i][1], cy = Math.sin(a) * s * at[i][1], P = []; for (var j = 0; j < 6; j++) { var b = (-90 + 60 * j) * PI / 180; P.push([cx + 0.93 * R * Math.cos(b), cy + 0.93 * R * Math.sin(b)]); } out.push(oPoly(P)); }
      return out; }, { fit: 1 }],
    ["gearShape", [{ a: "adj", n: "Teeth", lo: 5, hi: 16, d: 8, fig: 1 }], null, [0.32, 0.32, 0.68, 0.68], function (v) {
      var n = v[0], P = [], st = 2 * PI / n, hw = st * 0.22;
      for (var i = 0; i < n; i++) { var c = -PI / 2 + i * st; [[c - st / 2 + hw * 0.3, 0.8], [c - hw * 1.15, 0.8], [c - hw * 0.8, 1], [c + hw * 0.8, 1], [c + hw * 1.15, 0.8]].forEach(function (q) { P.push([50 + 50 * q[1] * Math.cos(q[0]), 50 + 50 * q[1] * Math.sin(q[0])]); }); }
      return [oPoly(P), oEll(50, 50, 18, 18)]; }],
    ["overlapShape", [{ a: "adj1", n: "Circles", lo: 2, hi: 3, d: 2, fig: 1 }, { a: "adj2", n: "Overlap", lo: 10, hi: 60, d: 35 }], WIDE, [0.3, 0.3, 0.7, 0.7], function (v) {
      var n = v[0], k = v[1] / 100, r = 30, d = 2 * r * (1 - k), out = [], x0 = -d * (n - 1) / 2;
      for (var i = 0; i < n; i++) { var e = oEll(x0 + i * d, n === 3 && i === 1 ? -r * 0.55 : 0, r, r); out.push(i ? oSh(e, i === 1 ? "lt" : "dkl") : e); }
      return out; }, { fit: 1 }],
    ["mapPin", [], [0.9, 1.2], [0.25, 0.12, 0.75, 0.6], function () {
      return oPath("M50 100 C34 76 14 60 14 36 C14 16 30 0 50 0 C70 0 86 16 86 36 C86 60 66 76 50 100 Z").concat([oEll(50, 36, 13, 13)]); }, { fit: 1, sites: function () { return [[0.5, 0, 270], [0, 0.36, 180], [0.5, 1, 90], [1, 0.36, 0]]; } }],
    ["milestoneFlag", [{ a: "adj", n: "Notch", lo: 0, hi: 40, d: 20 }], [1.4, 1.1], [0.12, 0.06, 0.78, 0.46], function (v) {
      return [oPoly([[0, 0], [7, 0], [7, 100], [0, 100]]), oPoly([[7, 4], [100, 4], [100 - v[0] * 0.6, 26], [100, 48], [7, 48]])]; }],
    ["targetShape", [{ a: "adj", n: "Rings", lo: 2, hi: 5, d: 3, fig: 1 }], null, [0.3, 0.3, 0.7, 0.7], function (v) {
      var out = []; for (var i = 0; i < v[0]; i++) { var r = 50 * (1 - i / v[0]); out.push(oEll(50, 50, r, r)); } return out; }],
    ["stairsShape", [{ a: "adj", n: "Steps", lo: 2, hi: 6, d: 4, fig: 1 }], WIDE, [0.55, 0.6, 0.98, 0.96], function (v) {
      var n = v[0], s = 100 / n, P = [[0, 100]]; for (var i = 0; i < n; i++) { P.push([i * s, 100 - (i + 1) * s]); P.push([(i + 1) * s, 100 - (i + 1) * s]); } P.push([100, 100]); return [oPoly(P)]; }],
    ["layersShape", [{ a: "adj", n: "Layers", lo: 2, hi: 4, d: 3, fig: 1 }], [1.3, 1.1], [0.2, 0.1, 0.8, 0.4], function (v) {
      var n = v[0], hh = 24, o = 14, out = [oPoly([[50, 0], [100, hh], [50, 2 * hh], [0, hh]])], x = 25 * o / hh;
      for (var j = 1; j < n; j++) { var y = hh + (j - 1) * o + o / 2; out.push(oSh(oPoly([[0, hh + j * o], [x, y], [50, 2 * hh + (j - 1) * o], [100 - x, y], [100, hh + j * o], [50, 2 * hh + j * o]]), j % 2 ? "lt" : "ltl")); }
      return out; }, { fit: 1 }],
    // Frames and windows: the opening (`hole`, parts of the box) is where Into the shape puts what shows through the frame
    ["phoneFrame", [], [1.1, 2.1], [0.1, 0.12, 0.9, 0.88], function (v, w, h) {
      var R = Math.min(w, h) * 0.16, b = Math.min(w, h) * 0.07, bt = b * 2.2;
      return [oBox4(w, h, [R, R, R, R]), oAt(oBox4(w - 2 * b, h - 2 * bt, [R * 0.4, R * 0.4, R * 0.4, R * 0.4]), b, bt)]; },
      { real: 1, hole: function (v, w, h) { var b = Math.min(w, h) * 0.07, bt = b * 2.2; return [b / w, bt / h, 1 - b / w, 1 - bt / h]; } }],
    ["browserWindow", [], [2.4, 1.6], [0.04, 0.22, 0.96, 0.96], function (v, w, h) {
      var r = Math.min(w, h) * 0.05, m = Math.min(w, h) * 0.035, bh = Math.min(h * 0.2, Math.max(h * 0.12, w * 0.07)), d = bh * 0.13;
      return [oBox4(w, h, [r, r, r, r]), oAt(oBox4(w - 2 * m, h - bh - m, [0, 0, r * 0.6, r * 0.6]), m, bh), oEll(m + bh * 0.4, bh / 2, d, d), oEll(m + bh * 0.75, bh / 2, d, d), oEll(m + bh * 1.1, bh / 2, d, d)]; },
      { real: 1, hole: function (v, w, h) { var m = Math.min(w, h) * 0.035, bh = Math.min(h * 0.2, Math.max(h * 0.12, w * 0.07)); return [m / w, bh / h, 1 - m / w, 1 - m / h]; } }],
    ["laptopFrame", [], [2.4, 1.6], [0.15, 0.1, 0.85, 0.76], function (v, w, h) {
      var r = Math.min(w, h) * 0.04, m = Math.min(w, h) * 0.05, lh = h * 0.84;
      return [oAt(oBox4(w * 0.8, lh, [r, r, 0, 0]), w * 0.1, 0), oAt(oBox4(w * 0.8 - 2 * m, lh - 2 * m, [0, 0, 0, 0]), w * 0.1 + m, m), oPoly([[0, h * 0.88], [w, h * 0.88], [w * 0.95, h], [w * 0.05, h]])]; },
      { real: 1, hole: function (v, w, h) { var m = Math.min(w, h) * 0.05; return [(w * 0.1 + m) / w, m / h, (w * 0.9 - m) / w, (h * 0.84 - m) / h]; } }],
    ["instantPhoto", [{ a: "adj", n: "Caption", lo: 12, hi: 40, d: 26 }], [1.4, 1.7], [0.08, 0.76, 0.92, 0.96], function (v) {
      var c = 100 - v[0]; return [oPoly([[0, 0], [100, 0], [100, 100], [0, 100]]), oPoly([[7, 6], [93, 6], [93, c], [7, c]])]; },
      { hole: function (v) { return [0.07, 0.06, 0.93, (100 - v[0]) / 100]; } }],
    ["archFrame", [], [1.3, 1.7], [0.2, 0.4, 0.8, 0.9], function (v, w, h) {
      var m = Math.min(w, h) * 0.1, R = w / 2 * 0.999, r = (w - 2 * m) / 2 * 0.999;
      return [oBox4(w, h, [R, R, 0, 0]), oAt(oBox4(w - 2 * m, h - 2 * m, [r, r, 0, 0]), m, m)]; },
      { real: 1, hole: function (v, w, h) { var m = Math.min(w, h) * 0.1; return [m / w, m / h, 1 - m / w, 1 - m / h, "archShape"]; } }],
    ["cornerMarks", [{ a: "adj", n: "Length", lo: 10, hi: 45, d: 25 }], WIDE, [0.1, 0.1, 0.9, 0.9], function (v) {
      var L = v[0]; return oPath("M0 " + L + " L0 0 L" + L + " 0 M" + (100 - L) + " 0 L100 0 L100 " + L + " M100 " + (100 - L) + " L100 100 L" + (100 - L) + " 100 M" + L + " 100 L0 100 L0 " + (100 - L)); },
      { hole: function () { return [0, 0, 1, 1]; }, look: { ln: "brand", lw: 3 } }],
    ["tornPaper", [{ a: "adj", n: "Another one", lo: 1, hi: 9999, d: 5, seed: 1 }], [2, 1.4], [0.08, 0.1, 0.92, 0.8], function (v) {
      var R = rnd(v[0]), P = [[0, 0], [100, 0]]; for (var x = 100; x >= 0; x -= 5) P.push([x, 88 + R() * 12]);
      return [oPoly(P)]; }],
    ["tapeStrip", [], [1.6, 0.45], [0.1, 0.1, 0.9, 0.9], function () {
      var P = [], i; for (i = 0; i <= 4; i++) P.push([i % 2 ? 4 : 0, i * 25]); for (i = 4; i >= 0; i--) P.push([i % 2 ? 96 : 100, i * 25]); return [oPoly(P)]; },
      { look: { fill: "brand", fa: 45 } }],
    // Annotations: marks over a slide, in the hand-drawn look (plan step SH6: the line's roughness `hw`)
    ["markerStroke", [{ a: "adj", n: "Another one", lo: 1, hi: 9999, d: 3, seed: 1 }], [2.2, 0.4], [0.04, 0.1, 0.96, 0.9], function (v) {
      var R = rnd(v[0]), P = [], i; for (i = 0; i <= 8; i++) P.push([4 + i * 11.5, 6 + R() * 10]); P.push([100, 50]); for (i = 8; i >= 0; i--) P.push([4 + i * 11.5, 84 + R() * 10]); P.push([0, 50]);
      return [oSmooth(P)]; }, { look: { fill: "brand", fa: 55, hw: 8 } }],
    ["circleIt", [{ a: "adj", n: "Another one", lo: 1, hi: 9999, d: 7, seed: 1 }], [1.8, 1.1], [0.2, 0.2, 0.8, 0.8], function (v) {
      var R = rnd(v[0]), P = [], m = 26, i; for (i = 0; i <= m; i++) { var t = -PI * 0.75 + i / m * 2.2 * PI, r = 1 + (R() - 0.5) * 0.06 - 0.05 * i / m; P.push([50 + 50 * r * Math.cos(t), 50 + 50 * r * Math.sin(t)]); }
      return [oSmooth(P, true)]; }, { fit: 1, look: { ln: "brand", lw: 3, hw: 12 } }],
    ["squiggle", [{ a: "adj", n: "Waves", lo: 3, hi: 12, d: 6, fig: 1 }], [2, 0.4], [0.1, 0.1, 0.9, 0.9], function (v) {
      var n = v[0] * 2, P = []; for (var i = 0; i <= n; i++) P.push([100 * i / n, i % 2 ? 0 : 100]); return [oSmooth(P, true)]; }, { look: { ln: "brand", lw: 3, hw: 10 } }],
    ["handArrow", [], [1.6, 1.1], [0.05, 0.05, 0.5, 0.5], function () {
      return oPath("M0 100 C24 50 56 22 100 18 M80 0 L100 18 L84 40"); }, { fit: 1, look: { ln: "brand", lw: 3, hw: 12 }, sites: function () { return [[1, 0.2, 270], [0, 1, 180], [0, 1, 90], [1, 0.2, 0]]; } }],
    ["braceLabel", [], [2.2, 1], [0.24, 0.56, 0.76, 0.96], function () {
      return oPath("M0 0 Q0 18 14 18 L36 18 Q50 18 50 34 Q50 18 64 18 L86 18 Q100 18 100 0").concat([oAt(oBox4(56, 44, [12, 12, 12, 12]), 22, 54)]); }, { look: { ln: "brand", lw: 3, hw: 10 } }],
    ["measureMark", [], [2.4, 0.6], [0.15, 0, 0.85, 0.42], function () {
      return oPath("M0 20 L0 80 M100 20 L100 80 M0 50 L100 50 M12 38 L0 50 L12 62 M88 38 L100 50 L88 62"); }, { look: { ln: "brand", lw: 2.5, hw: 8 } }],
    ["spotMark", [{ a: "adj1", n: "Across", lo: 10, hi: 90, d: 50 }, { a: "adj2", n: "Size", lo: 8, hi: 45, d: 24 }], [3, 1.8], [0.02, 0.02, 0.3, 0.2], function (v) {
      return [oPoly([[0, 0], [100, 0], [100, 100], [0, 100]]), oEll(v[0], 50, v[1] * 0.6, v[1])]; }, { look: { fill: "dark", fa: 30 } }],
    ["tickStamp", [], null, [0.25, 0.25, 0.75, 0.75], function () {
      return [oEll(50, 50, 50, 50), oEll(50, 50, 43, 43), oPoly([[26, 50], [33, 43], [44, 54], [67, 28], [74, 35], [44, 68]])]; }, { look: { fill: "brand", hw: 10 } }],
    ["crossOut", [], [2, 0.6], [0.1, 0.1, 0.9, 0.9], function () {
      return [{ p: [oNode(0, 20), oNode(100, 0), oNode(2, 50), oNode(98, 40), oNode(4, 100), oNode(96, 92)], open: true }]; }, { look: { ln: "bad", lw: 3, hw: 10 } }],
    // Living shapes: a level dial (`lv`) a figure sets (plan step SH7); the part not reached a lighter face, the part reached the front or a darker face
    ["progressPill", [LV(64)], [2.2, 0.45], [0.1, 0.1, 0.9, 0.9], function (v, w, h) {
      var p = h * 0.14, ih = h - 2 * p, bw = Math.max(ih, (w - 2 * p) * v[0] / 100), out = [oBox4(w, h, [h / 2, h / 2, h / 2, h / 2])];
      if (v[0] > 0) out.push(oSh(oAt(oBox4(bw, ih, [ih / 2, ih / 2, ih / 2, ih / 2]), p, p), "dk")); return out; }, { real: 1 }],
    ["progressRing", [LV(64)], null, [0.24, 0.3, 0.76, 0.7], function (v) {
      var t = 16, out = [oEll(50, 50, 50, 50), oEll(50, 50, 50 - t, 50 - t)], a = Math.min(359.4, v[0] * 3.6);
      if (a > 0.5) { var k = Math.max(1, Math.ceil(a / 90)); out.push(oSh({ p: oArc(50, 50, 49, 49, -90, -90 + a, k).concat(oArc(50, 50, 51 - t, 51 - t, -90 + a, -90, k)) }, "dk")); }
      return out; }],
    ["ratingStars", [LV(80), { a: "adj2", n: "Stars", lo: 3, hi: 7, d: 5 }], [2.4, 0.5], [0.1, 0.1, 0.9, 0.9], function (v, w, h) {
      var n = v[1], s = Math.min(h, w / (n + (n - 1) * 0.12)), g = n > 1 ? (w - n * s) / (n - 1) : 0, on = Math.round(v[0] / 100 * n), out = [], lit = [];
      for (var i = 0; i < n; i++) { var x0 = i * (s + g), y0 = (h - s) / 2, P = oStar(5, 0.55).map(function (q) { return [x0 + q[0] / 100 * s, y0 + q[1] / 100 * s]; }); out.push(oPoly(P)); if (i >= on) lit.push(oSh(oPoly(P), "lt")); }
      return out.concat(lit); }, { real: 1 }],
    ["batteryShape", [LV(70)], [1.6, 0.8], [0.1, 0.18, 0.84, 0.82], function (v, w, h) {
      var bw = w * 0.92, r = h * 0.14, m = h * 0.09, out = [oBox4(bw, h, [r, r, r, r]), oAt(oBox4(bw - 2 * m, h - 2 * m, [r * 0.5, r * 0.5, r * 0.5, r * 0.5]), m, m), oAt(oBox4(w - bw - m * 0.4, h * 0.36, [0, r * 0.3, r * 0.3, 0]), bw + m * 0.4, h * 0.32)];
      var fw = (bw - 4 * m) * v[0] / 100; if (fw > 0.01) out.push(oAt(oBox4(fw, h - 4 * m, [r * 0.3, r * 0.3, r * 0.3, r * 0.3]), 2 * m, 2 * m)); return out; }, { real: 1 }],
    ["signalBars", [LV(75), { a: "adj2", n: "Bars", lo: 3, hi: 6, d: 4 }], [1.1, 1], [0.05, 0.05, 0.4, 0.4], function (v) {
      var n = v[1], bw = 100 / (n * 1.3 - 0.3), on = Math.round(v[0] / 100 * n), out = [], lit = [];
      for (var i = 0; i < n; i++) { var x = i * bw * 1.3, t = 100 - 100 * (i + 1) / n, b = oBox4(bw, 100 - t, [2, 2, 0, 0]), q = oAt(b, x, t); out.push(q); if (i >= on) lit.push(oSh(oAt(b, x, t), "lt")); }
      return out.concat(lit); }],
    ["levelDots", [LV(60), { a: "adj2", n: "Dots", lo: 3, hi: 8, d: 5 }], [2, 0.45], [0.1, 0.1, 0.9, 0.9], function (v, w, h) {
      var n = v[1], r = Math.min(h / 2, w / (n * 2 + (n - 1) * 0.6) ), g = n > 1 ? (w - 2 * r * n) / (n - 1) : 0, on = Math.round(v[0] / 100 * n), out = [], lit = [];
      for (var i = 0; i < n; i++) { var cx = r + i * (2 * r + g); out.push(oEll(cx, h / 2, r, r)); if (i >= on) lit.push(oSh(oEll(cx, h / 2, r, r), "lt")); }
      return out.concat(lit); }, { real: 1 }],
    ["countdownShape", [LV(70)], null, [0.25, 0.25, 0.75, 0.75], function (v) {
      var a = Math.min(359.4, v[0] * 3.6), out = [oEll(50, 50, 50, 50)];
      if (a > 0.5) out.push(oSh({ p: [oNode(50, 50)].concat(oArc(50, 50, 50, 50, -90, -90 + a, Math.max(1, Math.ceil(a / 90)))) }, "dk"));
      return out; }],
    ["toggleShape", [LV(100)], [1.2, 0.6], [0.1, 0.1, 0.9, 0.9], function (v, w, h) {
      var r = h / 2, k = h * 0.36, p = r - k, cx = r + (w - 2 * r) * v[0] / 100;
      return [oBox4(w, h, [r, r, r, r]), oEll(cx, h / 2, k, k)]; }, { real: 1 }],
    ["pulseShape", [{ a: "adj", n: "Rings", lo: 1, hi: 3, d: 2, fig: 1 }], null, [0.36, 0.36, 0.64, 0.64], function (v, w, h, ph) {
      var n = v[0], st = 38 / n, out = [oEll(50, 50, 12, 12)], f = ph ? Math.sin(ph * PI) : 0;
      for (var i = 0; i < n; i++) { var ro = Math.min(50, 12 + st * (i + 1) + f * st * 0.3), ri = ro - Math.max(1.5, st * 0.22); out.push(oSh({ p: oArc(50, 50, ro, ro, 0, 360, 4).concat(oArc(50, 50, ri, ri, 360, 0, 4)) }, i % 2 ? "ltl" : "lt")); }
      return out; }, { breathe: 1 }],
    // ---- Madav's own shapes, wave 3 (plan step SH10; the owner's observation 172, the second round: "Shapes with depth" and "Symbols for
    // work", "Just make sure you're not confusing shapes with icons"; observation 238: "Front keeps the fill"). A depth shape is ONE free form:
    // its silhouette (the runs with no tag, the front) and its faces (a run's `sh`: SH1's four shades, `lt`, `ltl`, `dk`, `dkl`), so it is one
    // connector target, one fill, one Change shape, and in a file one freeform whose faces are the format's own lighter and darker paths.
    // Shapes with depth
    ["stackDiscs", [{ a: "adj", n: "Discs", lo: 2, hi: 5, d: 3, fig: 1 }], [1.2, 1.3], [0.12, 0.3, 0.88, 0.86], function (v) {
      var n = v[0], ry = 11, t = (100 - 2 * ry) / n, sil = { p: oArc(50, ry, 50, ry, 180, 360, 2).concat(oArc(50, 100 - ry, 50, ry, 0, 180, 2)) }, out = [sil, oSh(oEll(50, ry, 50, ry), "ltl")];
      for (var i = 1; i < n; i++) { var y = ry + i * t; out.push(oSh({ p: oArc(50, y, 50, ry, 0, 180, 2).concat(oArc(50, y + 4, 50, ry, 180, 0, 2)) }, "dkl")); }
      return out; }],
    ["prism", [{ a: "adj", n: "Depth", lo: 10, hi: 50, d: 30 }], [1.3, 1], [0.12, 0.55, 0.55, 0.94], function (v) {
      var d = v[0], L = 100 - d, dy = d * 0.5;
      return [oPoly([[0, 100], [L / 2, dy], [L / 2 + d, 0], [100, 100 - dy], [L, 100]]), oSh(oPoly([[L / 2, dy], [L / 2 + d, 0], [100, 100 - dy], [L, 100]]), "dkl")]; }],
    ["pyramid", [{ a: "adj", n: "Turn", lo: 20, hi: 80, d: 42 }], [1.2, 1.1], [0.2, 0.55, 0.62, 0.86], function (v) {
      var p = v[0]; return [oPoly([[50, 0], [0, 82], [p, 100], [100, 82]]), oSh(oPoly([[50, 0], [p, 100], [100, 82]]), "dkl")]; }],
    ["cone", [{ a: "adj", n: "Base", lo: 4, hi: 24, d: 12 }], [1, 1.2], [0.24, 0.5, 0.76, 0.86], function (v) {
      var ry = v[0], cy = 100 - ry;
      return [{ p: [oNode(50, 0)].concat(oArc(50, cy, 50, ry, 180, 0, 2)) }, oSh({ p: [oNode(50, 0)].concat(oArc(50, cy, 50, ry, 0, 90, 1)) }, "dkl")]; }],
    ["ball", [{ a: "adj", n: "Shine", lo: 6, hi: 24, d: 14 }], null, [0.2, 0.22, 0.8, 0.8], function (v) {
      var k = v[0], A = oArc(50, 50, 50, 50, -30, 120, 3), f = A[0], l = A[A.length - 1];
      f[2] = 80; f[3] = 42; l[4] = 42; l[5] = 80;
      return [oEll(50, 50, 50, 50), oSh({ p: A }, "dkl"), oSh(oEll(34, 31, k, k * 0.8), "lt")]; }],
    ["podium", [], [1.6, 1.1], [0.04, 0.6, 0.96, 0.98], function () {
      return [oPoly([[0, 40], [33, 40], [33, 0], [67, 0], [67, 57], [100, 57], [100, 100], [0, 100]]), oSh(oPoly([[0, 40], [33, 40], [33, 100], [0, 100]]), "ltl"), oSh(oPoly([[67, 57], [100, 57], [100, 100], [67, 100]]), "dkl")]; }],
    ["liftCard", [{ a: "adj", n: "Lift", lo: 4, hi: 24, d: 10 }], WIDE, [0.08, 0.1, 0.84, 0.82], function (v) {
      var l = v[0], m = 100 - l;
      return [oPoly([[0, 0], [m, 0], [m, l], [100, l], [100, 100], [l, 100], [l, m], [0, m]]), oSh(oPoly([[m, l], [100, l], [100, 100], [l, 100], [l, m], [m, m]]), "dkl")]; }],
    ["foldRibbon", [], WIDE, [0.1, 0.06, 0.74, 0.66], function () {
      return [oPoly([[6, 26], [78, 26], [78, 40], [94, 40], [86, 55], [94, 70], [62, 70], [62, 58], [6, 58], [16, 42]]), oSh(oPoly([[78, 40], [94, 40], [86, 55], [94, 70], [62, 70], [62, 58], [78, 58]]), "dkl"), oSh(oPoly([[78, 58], [62, 70], [62, 58]]), "dk")]; }, { fit: 1 }],
    ["solidArrow", [{ a: "adj", n: "Depth", lo: 4, hi: 24, d: 12 }], WIDE, [0.04, 0.3, 0.6, 0.62], function (v) {
      var d = v[0], H = 100 - d, a = H * 0.3, b = H * 0.7;
      return [oPoly([[0, a], [60, a], [60, 0], [100, H / 2], [100, H / 2 + d], [60, H + d], [60, b + d], [0, b + d]]), oSh(oPoly([[100, H / 2], [100, H / 2 + d], [60, H + d], [60, b + d], [0, b + d], [0, b], [60, b], [60, H]]), "dkl")]; }],
    // Symbols for work: shapes, never icons (the owner chose "Shapes, apart from icons"): their marks are holes of the one form (even-odd)
    ["server", [{ a: "adj", n: "Racks", lo: 2, hi: 4, d: 3, fig: 1 }], [1.4, 1.2], [0.36, 0.06, 0.94, 0.94], function (v) {
      var n = v[0], g = 6, u = (100 - (n - 1) * g) / n, out = [];
      for (var i = 0; i < n; i++) { var y = i * (u + g), c = y + u / 2; out.push(oAt(oBox4(100, u, [5, 5, 5, 5]), 0, y)); out.push(oEll(12, c, 3.5, Math.min(3.5, u / 4))); out.push(oPoly([[62, c - 1.6], [88, c - 1.6], [88, c + 1.6], [62, c + 1.6]])); }
      return out; }],
    ["personShape", [], [1, 1.2], [0.18, 0.56, 0.82, 0.96], function () {
      return [oEll(50, 20, 20, 20), oPath("M10 100 C10 66 28 50 50 50 C72 50 90 66 90 100 Z")[0]]; }, { fit: 1 }],
    ["teamShape", [], [1.5, 1.1], [0.24, 0.62, 0.76, 0.98], function () {
      var one = function (cx, top, s) { return [oEll(cx, top + 18 * s, 18 * s, 18 * s), oPath("M" + (cx - 34 * s) + " " + (top + 100 * s) + " C" + (cx - 34 * s) + " " + (top + 66 * s) + " " + (cx - 18 * s) + " " + (top + 46 * s) + " " + cx + " " + (top + 46 * s) + " C" + (cx + 18 * s) + " " + (top + 46 * s) + " " + (cx + 34 * s) + " " + (top + 66 * s) + " " + (cx + 34 * s) + " " + (top + 100 * s) + " Z")[0]]; };
      return one(12, 34, 0.5).concat(one(50, 0, 0.66), one(88, 34, 0.5)); }, { fit: 1 }],
    ["screenShape", [], [1.4, 1.1], [0.1, 0.12, 0.9, 0.66], function () {
      return [oPoly([[0, 0], [100, 0], [100, 72], [0, 72]]), oPoly([[6, 6], [94, 6], [94, 66], [6, 66]]), oPoly([[43, 72], [57, 72], [57, 86], [43, 86]]), oAt(oBox4(50, 10, [4, 4, 4, 4]), 25, 86)]; }],
    ["lockShape", [], [1, 1.2], [0.2, 0.5, 0.8, 0.96], function () {
      return [oPath("M24 44 L24 30 C24 0 76 0 76 30 L76 44 L66 44 L66 30 C66 13 34 13 34 30 L34 44 Z")[0], oAt(oBox4(72, 56, [8, 8, 8, 8]), 14, 44),
        oPath("M50 58 C54.4 58 58 61.6 58 66 C58 69 56.4 71.4 54 72.6 L55 84 L45 84 L46 72.6 C43.6 71.4 42 69 42 66 C42 61.6 45.6 58 50 58 Z")[0]]; }, { fit: 1 }],
    ["queue", [{ a: "adj", n: "Items", lo: 2, hi: 5, d: 3, fig: 1 }], [1.8, 0.9], [0.02, 0.2, 0.64, 0.8], function (v) {
      var n = v[0], g = 4, bw = (66 - (n - 1) * g) / n, out = [];
      for (var i = 0; i < n; i++) out.push(oAt(oBox4(bw, 70, [3, 3, 3, 3]), i * (bw + g), 15));
      out.push(oPoly([[72, 10], [100, 50], [72, 90]])); return out; }],
    ["message", [], [1.4, 1], [0.1, 0.62, 0.9, 0.86], function () {
      return [oAt(oBox4(100, 80, [6, 6, 6, 6]), 0, 10), oPoly([[6, 18], [50, 50], [94, 18], [94, 28], [50, 60], [6, 28]])]; }],
    ["timer", [], [1, 1.1], [0.2, 0.68, 0.8, 0.9], function () {
      return [oPoly([[42, 0], [58, 0], [58, 9], [42, 9]]), oEll(50, 56, 42, 42), oPoly([[47.5, 26], [52.5, 26], [52.5, 53.6], [67.2, 62], [64.8, 66.3], [47.5, 57.4]])]; }],
    ["building", [{ a: "adj", n: "Floors", lo: 2, hi: 6, d: 4, fig: 1 }], [1.1, 1.3], [0.06, 0.86, 0.94, 0.98], function (v) {
      var n = v[0], out = [oPoly([[0, 0], [62, 0], [62, 100], [0, 100]]), oPoly([[62, 36], [100, 36], [100, 100], [62, 100]])], s = 80 / n;
      for (var i = 0; i < n; i++) { var y = 8 + i * s; out.push(oPoly([[12, y], [50, y], [50, y + s * 0.4], [12, y + s * 0.4]])); if (y > 40) out.push(oPoly([[72, y], [90, y], [90, y + s * 0.4], [72, y + s * 0.4]])); }
      return out; }],
    ["globeShape", [], null, [0.2, 0.2, 0.8, 0.8], function () {
      return [oEll(50, 50, 50, 50), oPath("M50 4 C26 26 26 74 50 96 C74 74 74 26 50 4 Z")[0], oPath("M50 10 C33 30 33 70 50 90 C67 70 67 30 50 10 Z")[0],
        oPoly([[4, 47.5], [31, 47.5], [31, 52.5], [4, 52.5]]), oPoly([[38, 47.5], [62, 47.5], [62, 52.5], [38, 52.5]]), oPoly([[69, 47.5], [96, 47.5], [96, 52.5], [69, 52.5]])]; }]
  ];
  // ---- Grounds, patterns and dividers (plan step SH11; the owner's observation 172, the second round: "Shapes that dress a slide rather
  // than say something. Density and size are dials; each wears the design theme's colours. In a file: editable shapes, grouped (a dense
  // pattern as one freeform)"). Each is ONE line of `OWN1` (decision 3205): its dials Density and Size (a pattern dealt by a number keeps
  // "Another one"), drawn in the box's own unit (`real`), placed in the theme's brand colour, half clear (`look`), its tones SH1's shades;
  // a ground is a thing ON the slide, sent behind as any shape is, never the slide's own ground (decision 3206); a dense pattern is one
  // free form, so a file holds it as one freeform, under 240 runs (the free form's limit is 256)
  function oClip(P, w, h) {      // a convex polygon cut to the box (Sutherland and Hodgman, four sides)
    var sides = [function (p) { return p[0] >= 0; }, function (p) { return p[0] <= w; }, function (p) { return p[1] >= 0; }, function (p) { return p[1] <= h; }];
    var cut = [function (a, b) { var t = (0 - a[0]) / (b[0] - a[0]); return [0, a[1] + t * (b[1] - a[1])]; }, function (a, b) { var t = (w - a[0]) / (b[0] - a[0]); return [w, a[1] + t * (b[1] - a[1])]; },
      function (a, b) { var t = (0 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), 0]; }, function (a, b) { var t = (h - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), h]; }];
    for (var s = 0; s < 4 && P.length; s++) { var out = [], inn = sides[s]; for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length]; if (inn(a)) { out.push(a); if (!inn(b)) out.push(cut[s](a, b)); } else if (inn(b)) out.push(cut[s](a, b)); } P = out; }
    return P.length >= 3 ? oPoly(P) : null;
  }
  function oDots(w, h, dens, fn) { var cols = dens, cell = w / cols, rows = Math.max(1, Math.round(h / cell)); while (cols * rows > 240) rows--; var ch = h / rows, out = []; for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) { var e = fn(cell * (c + 0.5), ch * (r + 0.5), Math.min(cell, ch)); if (e) out.push(e); } return out; }
  var DENS = function (lo, hi, d) { return { a: "adj1", n: "Density", lo: lo, hi: hi, d: d, fig: 1, w: ["dense", "density"] }; }, SIZE = function (lo, hi, d) { return { a: "adj2", n: "Size", lo: lo, hi: hi, d: d }; }, ANOTHER = function (d) { return { a: "adj3", n: "Another one", lo: 1, hi: 9999, d: d, seed: 1 }; };
  var GROUND = [6, 3.4], PAT = { real: 1, look: { fill: "brand", fa: 55 } }, BOX9 = [0.1, 0.1, 0.9, 0.9];
  var GROUNDS = [
    ["dotGrid", [DENS(4, 24, 12), SIZE(10, 90, 30)], GROUND, BOX9, function (v, w, h) { return oDots(w, h, v[0], function (x, y, c) { var r = c * v[1] / 200; return oEll(x, y, r, r); }); }, PAT],
    ["halftoneFade", [DENS(4, 24, 14), SIZE(10, 95, 70)], GROUND, BOX9, function (v, w, h) { return oDots(w, h, v[0], function (x, y, c) { var r = c * v[1] / 200 * (1 - 0.9 * x / w); return r > c * 0.02 ? oEll(x, y, r, r) : null; }); }, PAT],
    ["stripes", [DENS(3, 40, 12), SIZE(10, 80, 40)], GROUND, BOX9, function (v, w, h) {
      var n = v[0], s = (w + h) / n, bw = s * v[1] / 100, out = [];
      for (var i = -1; i <= n + 1; i++) { var x = i * s - h, P = oClip([[x, h], [x + h, 0], [x + h + bw, 0], [x + bw, h]], w, h); if (P) out.push(P); }
      return out; }, PAT],
    ["gridLines", [DENS(3, 24, 8), SIZE(1, 20, 4)], GROUND, BOX9, function (v, w, h) {
      var cols = v[0], cell = w / cols, rows = Math.max(1, Math.round(h / cell)), ch = h / rows, t = Math.max(0.5, Math.min(cell, ch) * v[1] / 100), out = [], r, c;
      for (r = 0; r <= rows; r++) { var y = Math.min(h - t / 2, Math.max(t / 2, r * ch)); out.push(oRect(0, y - t / 2, w, y + t / 2)); }
      for (c = 0; c <= cols; c++) { var x = Math.min(w - t / 2, Math.max(t / 2, c * cell)); for (r = 0; r < rows; r++) { var y0 = Math.max(t / 2, r * ch) + t / 2, y1 = Math.min(h - t / 2, (r + 1) * ch) - t / 2; if (y1 - y0 > 0.2) out.push(oRect(x - t / 2, y0, x + t / 2, y1)); } }
      return out; }, PAT],
    ["confetti", [DENS(10, 120, 40), SIZE(5, 60, 34), ANOTHER(7)], GROUND, BOX9, function (v, w, h) {
      var R = rnd(v[2]), cols = Math.max(1, Math.round(Math.sqrt(v[0] * w / Math.max(1, h)))), rows = Math.max(1, Math.ceil(v[0] / cols)), cw = w / cols, ch = h / rows, out = [], tags = ["", "lt", "dk", "ltl"], k = 0;
      for (var r = 0; r < rows; r++) for (var c = 0; c < cols && k < v[0]; c++, k++) {
        var s = Math.min(cw, ch) * v[1] / 100 * (0.6 + R() * 0.6), x = cw * (c + 0.5) + (R() - 0.5) * (cw - s) * 0.8, y = ch * (r + 0.5) + (R() - 0.5) * (ch - s) * 0.8, a = R() * PI, f = R(), e;
        if (f < 0.34) e = oEll(x, y, s / 2, s / 2);
        else { var m = f < 0.67 ? 4 : 3, P = []; for (var j = 0; j < m; j++) { var b = a + j * 2 * PI / m, rr = m === 4 ? (j % 2 ? s * 0.25 : s * 0.6) : s * 0.55; P.push([x + rr * Math.cos(b), y + rr * Math.sin(b)]); } e = oPoly(P); }
        out.push(oSh(e, tags[Math.floor(R() * 4)]));
      }
      return out; }, PAT],
    ["cornerRings", [DENS(2, 8, 4), SIZE(10, 80, 40)], [4, 3], BOX9, function (v, w, h) {
      var n = v[0], out = [];
      for (var i = 0; i < n; i++) { var ro = (i + 1) / n, ri = ro - v[1] / 100 / n; out.push({ p: oArc(0, 0, w * ro, h * ro, 0, 90, 2).concat(oArc(0, 0, w * ri, h * ri, 90, 0, 2)) }); }
      return out; }, PAT],
    ["waveHorizon", [DENS(1, 6, 2), SIZE(20, 90, 50)], GROUND, BOX9, function (v, w, h) {
      var n = v[0] * 2, top = h * (1 - v[1] / 100), band = function (y0, ph) { var P = [[0, h]]; for (var i = 0; i <= n * 4; i++) { var x = w * i / (n * 4); P.push([x, y0 + Math.sin(x / w * n * PI + ph) * (h - top) * 0.18]); } P.push([w, h]); return oPoly(P); };
      return [band(top + (h - top) * 0.15, 0), oSh(band(top + (h - top) * 0.45, 1.3), "dk")]; }, PAT],
    ["mountainHorizon", [DENS(2, 8, 4), SIZE(20, 95, 60), ANOTHER(3)], GROUND, BOX9, function (v, w, h) {
      var R = rnd(v[2]), top = h * (1 - v[1] / 100), ridge = function (k) { var P = [[0, h]], m = v[0] * 2; for (var i = 0; i <= m; i++) P.push([w * i / m, i % 2 ? top + (h - top) * (k + R() * 0.25) : top + (h - top) * (k + 0.35 + R() * 0.3)]); P.push([w, h]); return oPoly(P); };
      return [ridge(0), oSh(ridge(0.3), "dk")]; }, PAT],
    ["scallopEdge", [DENS(4, 30, 10), SIZE(10, 80, 45)], [6, 1], BOX9, function (v, w, h) {
      var n = v[0], r = w / n / 2, ry = Math.min(r, h * v[1] / 100), y = h - ry, P = [oNode(0, 0), oNode(w, 0)];
      for (var i = n - 1; i >= 0; i--) { var A = oArc(r * (2 * i + 1), y, r, ry, 0, 180, 2); if (i < n - 1) { var z = P[P.length - 1]; z[4] = A[0][4]; z[5] = A[0][5]; A = A.slice(1); } P = P.concat(A); }
      return [{ p: P }]; }, PAT],
    ["dividerLine", [DENS(1, 5, 1), SIZE(1, 30, 6)], [5, 0.4], BOX9, function (v, w, h) {
      var n = v[0], t = Math.max(0.5, h * v[1] / 100), d = h * 0.45, out = [], xs = [];
      for (var i = 0; i < n; i++) xs.push(w * (i + 1) / (n + 1));
      var x = 0; xs.forEach(function (c) { if (c - d - x > 0.5) out.push(oRect(x, h / 2 - t / 2, c - d * 1.3, h / 2 + t / 2)); out.push(oPoly([[c, h / 2 - d], [c + d, h / 2], [c, h / 2 + d], [c - d, h / 2]])); x = c + d * 1.3; });
      out.push(oRect(x, h / 2 - t / 2, w, h / 2 + t / 2)); return out; }, { real: 1, look: { fill: "brand" } }],
    ["sideBand", [DENS(0, 4, 1), SIZE(5, 60, 30)], [1.4, 5], BOX9, function (v, w, h) {
      var bw = w * v[1] / 100 * 2, out = [oRect(0, 0, Math.min(w, bw), h)], x = bw;
      for (var i = 0; i < v[0]; i++) { x += w * 0.08; if (x + w * 0.03 > w) break; out.push(oRect(x, 0, x + w * 0.03, h)); x += w * 0.03; }
      return out; }, { real: 1, look: { fill: "brand" } }],
    ["softMesh", [DENS(2, 6, 3), SIZE(20, 70, 42), ANOTHER(5)], GROUND, BOX9, function (v, w, h) {
      var R = rnd(v[2]), out = [], tags = ["", "lt", "dkl", "ltl", "dk", "lt"];
      for (var i = 0; i < v[0]; i++) { var rx = w * v[1] / 100 * (0.7 + R() * 0.5) / 2, ry = h * v[1] / 100 * (0.9 + R() * 0.6) / 2, x = rx + R() * Math.max(0, w - 2 * rx), y = ry + R() * Math.max(0, h - 2 * ry); out.push(oSh(oEll(x, y, Math.min(rx, w / 2), Math.min(ry, h / 2)), tags[i])); }
      return out; }, { real: 1, look: { fill: "brand", fa: 70 } }],
    ["brushStroke", [DENS(0, 6, 3), SIZE(20, 95, 70), ANOTHER(3)], [4, 1], BOX9, function (v, w, h) {
      var R = rnd(v[2]), m = 10, T = [], B = [], th = h * v[1] / 100, i;
      for (i = 0; i <= m; i++) { var x = w * i / m, k = Math.sin(PI * i / m), c = h / 2 + (R() - 0.5) * h * 0.1; T.push([x, c - th / 2 * (0.35 + 0.65 * k) - R() * th * 0.05]); B.unshift([x, c + th / 2 * (0.35 + 0.65 * k) + R() * th * 0.05]); }
      var out = [oSmooth(T.concat(B))];
      for (i = 0; i < v[0]; i++) { var y = h / 2 - th * 0.3 + th * 0.6 * (i + 0.5) / v[0], x0 = w * (0.15 + R() * 0.25), x1 = w * (0.6 + R() * 0.25), s = Math.max(0.4, th * 0.03); out.push(oPoly([[x0, y], [x1, y - s], [x1, y + s]])); }
      return out; }, { real: 1, look: { fill: "brand", fa: 10 } }]
  ];
  OWN1.push.apply(OWN1, GROUNDS);
  OWN1.forEach(function (L) {
    var o = L[5] || {}, dials = L[1], fn = L[4], rule = { dials: dials, z: L[2], breathes: !!o.blob || !!o.breathe };
    rule.make = o.blob ? function (w, h, g, ph) {                      // a soft form dealt by a number, of so many bumps (the blob's own rule)
      return OWN.blob.make.call({ dials: [dials[0], { a: "~", lo: o.blob, hi: o.blob, d: o.blob }, dials[1]] }, w, h, g, ph);
    } : function (w, h, g, ph) {
      var v = dials.map(function (d) { return oDial(g, d); }), runs = o.real ? fn(v, w, h, ph) : fn(v, w, h, ph);
      if (!o.real) { if (o.fit) runs = oFit(runs, oBounds(runs), 100, 100); runs = oFit(runs, [0, 0, 100, 100], w, h); }
      return { runs: runs, sites: o.sites ? o.sites(v, w, h) : oFour(runs, w, h), box: L[3] };
    };
    rule.box = L[3]; if (o.grow) rule.grow = o.grow; if (o.hole) rule.hole = o.hole; if (o.look) rule.look = o.look;      // a frame's opening, the look it is placed in (plan step SH4)
    OWN[L[0]] = rule;
  });
  // ---- shapes that multiply, and the ready-made diagrams (plan steps SH9 and SH11; the owner's observation 172, idea 9: "One shape with a
  // count: five steps, a ring of six, a staircase. Change the count and all of them make room; each holds its own words"; the second round,
  // Ready-made diagrams: "A whole diagram placed as one shape with a count ... Each part is an ordinary shape that holds your words ... In a
  // file: a group of ordinary shapes"). ONE shape by rule (decision 3200): its first dial the count (`adj1`, "How many"); its parts drawn
  // by one rule in the whole box (each a face, `sh`, a shade of the shape's one colour: dark and light by turns), what joins them (a road,
  // a spine, spokes) the shape's own colour under them. Each part has a room for words; the shape's words, ONE PARAGRAPH A PART, stand in
  // the rooms in order (a line more than the parts goes into the last), so typing, Undo, Copy, the cleaner and the store keep them as any
  // shape's words. The count is a dial like any other: changed, every part makes room. Steps, Ring and Stairs of idea 9 are the Process
  // chain, the Cycle and the Steps to a goal (observation 236, "Drop the duplicates"): thirteen in all (decision 3201).
  // A line of `OWN2`: kind, the count's lowest, highest and first, the size placed at, the rule (n, w, h) in the box's own unit ->
  // { extra: [runs], parts: [{ runs, room: [l, t, r, b] }] }, options (`look`: the look it is placed in)
  var TONES = ["dkl", "lt", "dk", "ltl"];
  function oRect(x0, y0, x1, y1, r) { return oAt(oBox4(Math.max(0.01, x1 - x0), Math.max(0.01, y1 - y0), [r || 0, r || 0, r || 0, r || 0]), x0, y0); }
  function oBar(x0, y0, x1, y1, t) {      // a straight band of width t from one point to another
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * t / 2, ny = dx / L * t / 2;
    return oPoly([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]);
  }
  function oPart(runs, room) { return { runs: runs, room: room }; }
  var OWN2 = [
    ["roadMap", 2, 6, 3, [5, 2.4], function (n, w, h) {
      var bh = h * 0.12, yr = function (x) { return h * 0.5 + Math.sin(x / w * 2 * PI) * h * 0.06; }, top = [], bot = [], i;
      for (i = 0; i <= 24; i++) { var x = w * i / 24; top.push([x, yr(x) - bh / 2]); bot.unshift([x, yr(x) + bh / 2]); }
      var parts = [], cw = w / n * 0.86, ph = h * 0.26;
      for (i = 0; i < n; i++) { var cx = w * (i + 0.5) / n, up = i % 2 === 0, y0 = up ? h * 0.04 : h * 0.96 - ph, ys = up ? y0 + ph : yr(cx), ye = up ? yr(cx) : y0;
        parts.push(oPart([oRect(cx - cw / 2, y0, cx + cw / 2, y0 + ph, ph * 0.5), oBar(cx, ys, cx, ye, Math.max(1, h * 0.015)), oEll(cx, yr(cx), bh * 0.38, bh * 0.38)], [cx - cw / 2 + ph * 0.2, y0, cx + cw / 2 - ph * 0.2, y0 + ph])); }
      return { extra: [oPoly(top.concat(bot))], parts: parts }; }],
    ["quadrant", 2, 9, 4, [4, 3], function (n, w, h) {
      var cols = Math.ceil(Math.sqrt(n)), rows = Math.ceil(n / cols), g = Math.min(w, h) * 0.04, cw = (w - (cols - 1) * g) / cols, ch = (h - (rows - 1) * g) / rows, r = Math.min(cw, ch) * 0.08, parts = [];
      for (var i = 0; i < n; i++) { var rw = Math.floor(i / cols), inRow = rw === rows - 1 ? n - rw * cols : cols, x0 = (w - (inRow * cw + (inRow - 1) * g)) / 2 + (i % cols) * (cw + g), y0 = rw * (ch + g);
        parts.push(oPart([oRect(x0, y0, x0 + cw, y0 + ch, r)], [x0, y0, x0 + cw, y0 + ch])); }
      return { extra: [], parts: parts }; }],
    ["cycle", 2, 8, 4, [3, 3], function (n, w, h) {
      var cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2, t = R * 0.5, gap = Math.min(6, 90 / n), parts = [];
      for (var i = 0; i < n; i++) { var a0 = -90 + i * 360 / n + gap / 2, a1 = -90 + (i + 1) * 360 / n - gap / 2, k = Math.max(1, Math.ceil((a1 - a0) / 90)), m = (a0 + a1) / 2 * PI / 180, rm = R - t / 2, mx = cx + rm * Math.cos(m), my = cy + rm * Math.sin(m);
        parts.push(oPart([{ p: oArc(cx, cy, R, R, a0, a1, k).concat(oArc(cx, cy, R - t, R - t, a1, a0, k)) }], [mx - t * 0.7, my - t * 0.4, mx + t * 0.7, my + t * 0.4])); }
      return { extra: [], parts: parts }; }],
    ["layerPyramid", 2, 7, 3, [3.6, 3], function (n, w, h) {
      var g = h * 0.03, lh = (h - (n - 1) * g) / n, cx = w / 2, wd = function (y) { return w * y / h; }, parts = [];
      for (var i = 0; i < n; i++) { var y0 = i * (lh + g), y1 = y0 + lh, a = wd(y0) / 2, b = wd(y1) / 2, ym = i ? y0 : y0 + lh * 0.45, hw = wd((ym + y1) / 2) / 2 * 0.8;
        parts.push(oPart([oPoly(a < 0.01 ? [[cx, y0], [cx + b, y1], [cx - b, y1]] : [[cx - a, y0], [cx + a, y0], [cx + b, y1], [cx - b, y1]])], [cx - hw, ym, cx + hw, y1])); }
      return { extra: [], parts: parts }; }],
    ["stageFunnel", 2, 7, 3, [3.6, 3], function (n, w, h) {
      var g = h * 0.03, lh = (h - (n - 1) * g) / n, cx = w / 2, wd = function (y) { return w * (1 - 0.7 * y / h); }, parts = [];
      for (var i = 0; i < n; i++) { var y0 = i * (lh + g), y1 = y0 + lh, a = wd(y0) / 2, b = wd(y1) / 2;
        parts.push(oPart([oPoly([[cx - a, y0], [cx + a, y0], [cx + b, y1], [cx - b, y1]])], [cx - b * 0.92, y0, cx + b * 0.92, y1])); }
      return { extra: [], parts: parts }; }],
    ["stepsGoal", 2, 7, 4, [4.4, 2.8], function (n, w, h) {
      var g = w * 0.02, bw = (w - (n - 1) * g) / n, H = h * 0.8, parts = [];
      for (var i = 0; i < n; i++) { var x0 = i * (bw + g), bh = H * (0.25 + 0.75 * (i + 1) / n), y0 = h - bh;
        parts.push(oPart([oAt(oBox4(bw, bh, [bw * 0.06, bw * 0.06, 0, 0]), x0, y0)], [x0, y0, x0 + bw, Math.min(h, y0 + Math.max(h * 0.22, bh * 0.6))])); }
      var px = w - bw / 2, top = h - H, fw = Math.min(bw * 0.45, h * 0.14);
      return { extra: [oRect(px - 1, h * 0.01, px + 1, top), oPoly([[px + 1, h * 0.01], [px + 1 + fw, h * 0.01 + fw * 0.35], [px + 1, h * 0.01 + fw * 0.7]])], parts: parts }; }],
    ["hubSpokes", 3, 8, 5, [4, 3], function (n, w, h) {
      var cx = w / 2, cy = h / 2, nw = w * 0.22, nh = h * 0.2, ex = [], nodes = [], i;
      for (i = 0; i < n; i++) { var a = (-90 + i * 360 / n) * PI / 180, x = cx + (w / 2 - nw / 2) * Math.cos(a), y = cy + (h / 2 - nh / 2) * Math.sin(a);
        ex.push(oBar(cx, cy, x, y, Math.max(1, Math.min(w, h) * 0.02))); nodes.push(oPart([oRect(x - nw / 2, y - nh / 2, x + nw / 2, y + nh / 2, nh * 0.3)], [x - nw / 2, y - nh / 2, x + nw / 2, y + nh / 2])); }
      var hx = w * 0.16, hy = h * 0.2;
      return { extra: ex, parts: [oPart([oEll(cx, cy, hx, hy)], [cx - hx * 0.72, cy - hy * 0.6, cx + hx * 0.72, cy + hy * 0.6])].concat(nodes) }; }],
    ["fishbone", 2, 8, 4, [5, 2.6], function (n, w, h) {
      var sx = w * 0.76, t = Math.max(1.5, h * 0.035), ex = [oRect(0, h / 2 - t / 2, sx, h / 2 + t / 2)], m = Math.ceil(n / 2), cw = sx / m, parts = [];
      parts.push(oPart([oPoly([[sx, h * 0.3], [w * 0.94, h * 0.3], [w, h / 2], [w * 0.94, h * 0.7], [sx, h * 0.7]])], [sx + w * 0.01, h * 0.32, w * 0.95, h * 0.68]));
      for (var i = 0; i < n; i++) { var col = Math.floor(i / 2), up = i % 2 === 0, bx = cw * (col + 0.85), lx = bx - h * 0.18, ly = up ? h * 0.13 : h * 0.87, lw = cw * 0.9, lh = h * 0.2;
        ex.push(oBar(bx, h / 2 + (up ? -t / 2 : t / 2), lx, up ? ly + lh / 2 : ly - lh / 2, t * 0.8));
        parts.push(oPart([oRect(lx - lw / 2, ly - lh / 2, lx + lw / 2, ly + lh / 2, lh * 0.3)], [lx - lw / 2, ly - lh / 2, lx + lw / 2, ly + lh / 2])); }
      return { extra: ex, parts: parts }; }],
    ["timeline", 2, 7, 4, [5, 2.4], function (n, w, h) {
      var t = h * 0.05, ex = [oRect(0, h / 2 - t / 2, w, h / 2 + t / 2, t / 2)], cw = w / n * 0.9, ch = h * 0.32, parts = [];
      for (var i = 0; i < n; i++) { var cx = w * (i + 0.5) / n, up = i % 2 === 0, y0 = up ? h * 0.03 : h * 0.97 - ch;
        parts.push(oPart([oRect(cx - cw / 2, y0, cx + cw / 2, y0 + ch, ch * 0.12), oBar(cx, up ? y0 + ch : h / 2, cx, up ? h / 2 : y0, Math.max(1, h * 0.015)), oEll(cx, h / 2, h * 0.06, h * 0.06)], [cx - cw / 2, y0, cx + cw / 2, y0 + ch])); }
      return { extra: ex, parts: parts }; }],
    ["threeCircles", 2, 4, 3, [3.2, 3], function (n, w, h) {
      var S = Math.min(w, h), r = S * (n === 2 ? 0.3 : 0.29), cx = w / 2, cy = h / 2, d = n === 2 ? r * 0.62 : r * 0.68, parts = [];
      for (var i = 0; i < n; i++) { var a = n === 2 ? (i ? 0 : PI) : (-90 + i * 360 / n) * PI / 180, x = cx + d * Math.cos(a), y = cy + d * Math.sin(a), wx = x + r * 0.32 * Math.cos(a), wy = y + r * 0.32 * Math.sin(a);
        parts.push(oPart([oEll(x, y, r, r)], [wx - r * 0.5, wy - r * 0.3, wx + r * 0.5, wy + r * 0.3])); }
      return { extra: [], parts: parts }; }, { look: { fill: "brand", fa: 20 } }],
    ["treeChart", 2, 6, 3, [4.4, 2.6], function (n, w, h) {
      var t = Math.max(1.5, Math.min(w, h) * 0.018), g = w * 0.03, cw = (w - (n - 1) * g) / n, rw = Math.min(w * 0.34, Math.max(cw, w * 0.24)), rh = h * 0.3, yb = h * 0.5, yc = h * 0.68, parts = [], ex = [];
      parts.push(oPart([oRect(w / 2 - rw / 2, 0, w / 2 + rw / 2, rh, rh * 0.15)], [w / 2 - rw / 2, 0, w / 2 + rw / 2, rh]));
      ex.push(oRect(w / 2 - t / 2, rh, w / 2 + t / 2, yb - t / 2)); ex.push(oRect(cw / 2 - t / 2, yb - t / 2, w - cw / 2 + t / 2, yb + t / 2));
      for (var i = 0; i < n; i++) { var x0 = i * (cw + g), mx = x0 + cw / 2; ex.push(oRect(mx - t / 2, yb + t / 2, mx + t / 2, yc));
        parts.push(oPart([oRect(x0, yc, x0 + cw, h, (h - yc) * 0.15)], [x0, yc, x0 + cw, h])); }
      return { extra: ex, parts: parts }; }],
    ["processChain", 2, 8, 4, [5, 1.2], function (n, w, h) {
      var g = w * 0.012, k = Math.min(h * 0.4, (w - (n - 1) * g) / n * 0.3), cw = (w - (n - 1) * g + (n - 1) * k) / n, parts = [];
      for (var i = 0; i < n; i++) { var x = i * (cw + g - k), P = [[x, 0], [x + cw - k, 0], [x + cw, h / 2], [x + cw - k, h], [x, h]]; if (i) P.push([x + k, h / 2]);
        parts.push(oPart([oPoly(P)], [x + (i ? k : 0) + h * 0.06, h * 0.1, x + cw - k * 0.6, h * 0.9])); }
      return { extra: [], parts: parts }; }],
    ["lanes", 2, 6, 3, [5, 2.6], function (n, w, h) {
      var g = h * 0.03, lh = (h - (n - 1) * g) / n, parts = [];
      for (var i = 0; i < n; i++) { var y0 = i * (lh + g); parts.push(oPart([oRect(0, y0, w, y0 + lh, Math.min(lh, w) * 0.08)], [0, y0, w * 0.24, y0 + lh])); }
      return { extra: [], parts: parts }; }]
  ];
  OWN2.forEach(function (L) {
    var dial = { a: "adj1", n: "How many", lo: L[1], hi: L[2], d: L[3], fig: 1, w: ["parts", "steps", "items"] }, fn = L[5], o = L[6] || {};
    var rule = { dials: [dial], z: L[4], breathes: false, many: fn };
    rule.make = function (w, h, g) {
      var n = oDial(g, dial), d = fn(n, Math.max(1e-6, w), Math.max(1e-6, h)), runs = d.extra.slice();
      d.parts.forEach(function (p, i) { p.runs.forEach(function (r) { runs.push(oSh(r, TONES[i % TONES.length])); }); });
      var rooms = d.parts.map(function (p) { return [pin(0, p.room[0] / w, 1), pin(0, p.room[1] / h, 1), pin(0, p.room[2] / w, 1), pin(0, p.room[3] / h, 1)]; });
      return { runs: runs, sites: oFour(runs, w, h), box: [0.04, 0.04, 0.96, 0.96], rooms: rooms, parts: d.parts, extra: d.extra };
    };
    rule.box = [0.04, 0.04, 0.96, 0.96]; if (o.look) rule.look = o.look;
    OWN[L[0]] = rule;
  });
  function ruleHas(k) { return typeof k === "string" && Object.prototype.hasOwnProperty.call(OWN, k); }
  function ruleMake(k, w, h, av, ph) {
    if (!ruleHas(k)) return null; w = Math.max(0, +w || 0); h = Math.max(0, +h || 0); av = isObj(av) ? av : {};
    var g = function (a, d) { return typeof av[a] === "number" && isFinite(av[a]) ? av[a] : d; };
    return OWN[k].make(w, h, g, OWN[k].breathes && typeof ph === "number" && isFinite(ph) ? pin(0, ph, 1) : 0);
  }
  function ruleOf(k, w, h, av, ph) {
    var m = ruleMake(k, w, h, av, ph); if (!m) return null; w = Math.max(1e-9, +w || 0); h = Math.max(1e-9, +h || 0);
    var X = function (v) { return Math.round(v / w * 100000); }, Y = function (v) { return Math.round(v / h * 100000); }, C = function (v, hi) { return Math.max(0, Math.min(100000, v)); }, any = false;
    var fp = [], fq = [], fs = [], shaded = false;
    m.runs.forEach(function (r) {
      if (r.p && r.p.length === 2) r = oHalve(r);                     // a free form's run has three points at least: two curves are cut in half
      if (!r.p || r.p.length < 3) return; var c = [], q = [r.open ? 1 : 0], bent = !!r.open;
      r.p.forEach(function (nd) { var x = C(X(nd[0])), y = C(Y(nd[1])); c.push(x, y); var ix = X(nd[2]), iy = Y(nd[3]), ox = X(nd[4]), oy = Y(nd[5]); if (Math.abs(nd[2] - nd[0]) + Math.abs(nd[3] - nd[1]) + Math.abs(nd[4] - nd[0]) + Math.abs(nd[5] - nd[1]) < 1e-9) { ix = ox = x; iy = oy = y; } else bent = true; q.push(0, ix, iy, ox, oy); });
      fp.push(c); fq.push(bent ? q : 0); if (bent) any = true; fs.push(FTAGS.indexOf(r.sh) >= 0 && !r.open ? r.sh : ""); if (fs[fs.length - 1]) shaded = true;
    });
    return { fp: fp, fq: any ? fq : null, fs: shaded ? fs : null, sites: m.sites && m.sites.length ? m.sites : S4, box: m.box || null };
  }
  function ruleDials(k) { return ruleHas(k) ? OWN[k].dials.map(function (d) { return Object.assign({}, d); }) : []; }
  function ruleNext(k, av) {
    var out = {}; if (isObj(av)) Object.keys(av).forEach(function (a) { if (AV.test(a) && typeof av[a] === "number" && isFinite(av[a])) out[a] = Math.round(av[a]); });
    ruleDials(k).forEach(function (d) { if (!d.seed) return; var v = typeof out[d.a] === "number" ? out[d.a] : d.d; v = (v * 31 + 17) % 9973; out[d.a] = Math.max(Math.max(1, d.lo), Math.min(d.hi, v || 1)); });
    return out;
  }
  // the presets of the format a polygon or a star may land on, by its sides or points
  var OWN_POLY = { 3: "triangle", 4: "diamond", 5: "pentagon", 6: "hexagon", 7: "heptagon", 8: "octagon", 10: "decagon", 12: "dodecagon" }, OWN_STAR = [4, 5, 6, 7, 8, 10, 12, 16, 24, 32];
  function ruleSame(pts, kind, w, h, av) {                              // the preset's own outline has these corners, each within a hundredth of the box
    var d = "", tol = Math.max(w, h) * 0.01; try { geom(kind, w, h, { av: av }).forEach(function (x) { if (x[1]) d += x[0] + " "; }); } catch (e) { return false; }
    var T = []; flat(d, tol / 4).forEach(function (r) { r.forEach(function (q) { T.push(q); }); }); if (!T.length) return false;
    var near = function (A, q) { return A.some(function (t) { return Math.abs(t[0] - q[0]) <= tol && Math.abs(t[1] - q[1]) <= tol; }); };
    return pts.every(function (q) { return near(T, q); }) && T.every(function (q) { return near(pts, q); });
  }
  function ruleFile(q, free) {
    if (!isObj(q) || !ruleHas(q.p)) return null;
    var w = Math.max(0.01, +q.w || 0) * 72, h = Math.max(0.01, +q.h || 0) * 72, m = ruleMake(q.p, w, h, q.av, 0);
    if (q.p === "polyStar" && m.plain && !free) {
      if (!m.star && OWN_POLY[m.n] && ruleSame(m.pts, OWN_POLY[m.n], w, h, {})) return { p: OWN_POLY[m.n] };
      if (m.star && OWN_STAR.indexOf(m.n) >= 0) { var av = { adj: Math.round(pin(0, 1 - oDial(function (a, d) { return isObj(q.av) && typeof q.av[a] === "number" ? q.av[a] : d; }, OWN.polyStar.dials[1]) / 100, 1) * 50000) }; if (ruleSame(m.pts, "star" + m.n, w, h, av)) return { p: "star" + m.n, av: av }; }
    }
    var f = ruleOf(q.p, w, h, q.av, 0), out = { p: "free", fp: f.fp }; if (f.fq) out.fq = f.fq; if (f.fs) out.fs = f.fs; return out;
  }
  // ---- shapes that fit their words (plan step SH7; the owner's observation 172, idea 6: "Pills, tags, ribbons and badges that are always
  // as wide as what they say. Type, and they grow or shrink; their ends never stretch"). A shape whose line says `grow` ("w": across, a label;
  // "wh": both ways, a round badge) is as wide as its words need: the words' room is the form's own (its words' box) less its insets (`f.ins`,
  // moved by the words' handle, or `pad`), the same room the words are drawn in. In a file the format's own fit (`spAutoFit`, one line).
  //   own.grows(kind)       -> "w" | "wh" | ""
  //   own.fit(q, tw)        -> { w, h } the size the shape takes for words `tw` inches wide on one line, or null (it does not grow)
  function ruleGrows(k) { return ruleHas(k) && OWN[k].grow ? OWN[k].grow : ""; }
  function ruleFit(q, tw) {
    if (!isObj(q) || !ruleGrows(q.p) || !(tw >= 0)) return null;
    var f = isObj(q.f) ? q.f : {}, ins = typeof f.pad === "number" ? [f.pad, f.pad, f.pad, f.pad] : Array.isArray(f.ins) && f.ins.length === 4 ? f.ins : [0.1, 0.05, 0.1, 0.05], B = OWN[q.p].box || [0, 0, 1, 1];
    var room = Math.max(0.05, B[2] - B[0]), h0 = Math.max(0.1, +q.h || 1), w0 = Math.max(0.1, +q.w || 1), w = (tw + (+ins[0] || 0) + (+ins[2] || 0) + 0.04) / room;      // a twenty-fifth of an inch to spare: the last letter never wraps
    if (ruleGrows(q.p) === "wh") { w = Math.max(0.5, Math.min(30, w)); return { w: Math.round(w * 100) / 100, h: Math.round(h0 * w / w0 * 100) / 100 }; }
    return { w: Math.round(Math.max(h0, Math.min(60, w)) * 100) / 100, h: h0 };
  }
  // ---- a callout that keeps pointing (plan step SH7; the owner's observation 172, idea 7: "Join a callout's tail to a bar, a dot or a shape.
  // Move the bubble anywhere and the tail still points there, as a connector stays joined today"; a deleted target leaves the tail where
  // it was). The tail is the callout's own adjust values (the four wedge callouts' pointer, `adj1` and `adj2` from its middle; the twelve
  // line callouts' line end, its last pair from its corner), so nothing new is drawn or written: a file holds the format's own callout with
  // its tail's adjust values. What it is joined to is kept as `tj` (a thing's id and one of its dots, as a line's end); the editing screen's
  // one joining pass brings the tail along (`rejoin`).
  //   tail.of(kind)      -> { x, y: the adjust values of the tip, from: "mid" | "box" } or null (a form with no tail)
  //   tail.at(q)         -> the tip on the slide, in inches ({ x, y }), or null
  //   tail.to(q, pt)     -> the adjust values with the tip at `pt` (inches on the slide), or null
  var TAIL_W = ["wedgeRectCallout", "wedgeRoundRectCallout", "wedgeEllipseCallout", "cloudCallout"], TAIL_L = { 1: ["adj3", "adj4"], 2: ["adj5", "adj6"], 3: ["adj7", "adj8"] };
  function tailOf(k) {
    if (TAIL_W.indexOf(k) >= 0) return { x: "adj1", y: "adj2", from: "mid" };
    var m = /^(?:accent|border|accentBorder)?[cC]allout([123])$/.exec(typeof k === "string" ? k : ""); return m ? { x: TAIL_L[m[1]][1], y: TAIL_L[m[1]][0], from: "box" } : null;
  }
  function tailDef(k, a) { var d = defParse(k), v = 0; if (d) d.av.forEach(function (x) { if (x[0] === a) v = x[1]; }); return v; }
  function tailAt(q) {
    var t = isObj(q) ? tailOf(q.p) : null; if (!t) return null; var av = isObj(q.av) ? q.av : {}, w = +q.w || 0, h = +q.h || 0;
    var ax = typeof av[t.x] === "number" ? av[t.x] : tailDef(q.p, t.x), ay = typeof av[t.y] === "number" ? av[t.y] : tailDef(q.p, t.y);
    var lx = (t.from === "mid" ? w / 2 : 0) + ax / 100000 * w, ly = (t.from === "mid" ? h / 2 : 0) + ay / 100000 * h;
    if (q.fh) lx = w - lx; if (q.fv) ly = h - ly;
    var r = (+q.rot || 0) * PI / 180, dx = lx - w / 2, dy = ly - h / 2;
    return { x: (+q.x || 0) + w / 2 + dx * Math.cos(r) - dy * Math.sin(r), y: (+q.y || 0) + h / 2 + dx * Math.sin(r) + dy * Math.cos(r) };
  }
  function tailTo(q, pt) {
    var t = isObj(q) ? tailOf(q.p) : null; if (!t || !isObj(pt) || !isFinite(pt.x) || !isFinite(pt.y)) return null; var w = Math.max(0.01, +q.w || 0), h = Math.max(0.01, +q.h || 0);
    var r = -(+q.rot || 0) * PI / 180, dx = pt.x - ((+q.x || 0) + w / 2), dy = pt.y - ((+q.y || 0) + h / 2), lx = w / 2 + dx * Math.cos(r) - dy * Math.sin(r), ly = h / 2 + dx * Math.sin(r) + dy * Math.cos(r);
    if (q.fh) lx = w - lx; if (q.fv) ly = h - ly;
    var out = Object.assign({}, isObj(q.av) ? q.av : {}), cl = function (v) { return Math.round(Math.max(-1000000, Math.min(1000000, v))); };
    out[t.x] = cl(((t.from === "mid" ? lx - w / 2 : lx) / w) * 100000); out[t.y] = cl(((t.from === "mid" ? ly - h / 2 : ly) / h) * 100000);
    return out;
  }
  // ---- what wave 2 adds to a shape by rule (plan step SH4): the look a shape is placed in (an annotation's hand-drawn line), a frame's
  // opening, and a living shape's level, which a shape that fills to a figure takes from that figure (plan step SH7)
  //   own.look(kind)        -> the `f` it is placed with, or null (as any shape)
  //   own.hole(q)           -> { x, y, w, h } in inches (the opening of a frame as it stands), and `wn` where the opening has a form, or null
  //   own.level(kind)       -> the adjust value of its level dial, or "" (it has none)
  //   own.lived(q, k)       -> the adjust values with the level at `k` (0 to 1): what a figure draws and a file holds that day
  function ruleLook(k) { return ruleHas(k) && OWN[k].look ? JSON.parse(JSON.stringify(OWN[k].look)) : null; }
  function ruleHole(q) {
    if (!isObj(q) || !ruleHas(q.p) || !OWN[q.p].hole || q.rot || q.fh || q.fv) return null;
    var w = Math.max(0.01, +q.w || 0), h = Math.max(0.01, +q.h || 0), av = isObj(q.av) ? q.av : {}, g = function (a, d) { return typeof av[a] === "number" && isFinite(av[a]) ? av[a] : d; };
    var B = OWN[q.p].hole(OWN[q.p].dials.map(function (d) { return oDial(g, d); }), w * 72, h * 72), r2 = function (x) { return Math.round(x * 1000) / 1000; };
    var out = { x: r2((+q.x || 0) + B[0] * w), y: r2((+q.y || 0) + B[1] * h), w: r2((B[2] - B[0]) * w), h: r2((B[3] - B[1]) * h) }; if (B[4]) out.wn = { p: B[4] };
    return out;
  }
  function ruleLevel(k) { var d = ruleHas(k) ? OWN[k].dials.filter(function (x) { return x.lv; })[0] : null; return d ? d.a : ""; }
  function ruleLived(q, k) {
    var a = isObj(q) ? ruleLevel(q.p) : ""; if (!a || typeof k !== "number" || !isFinite(k)) return null;
    var out = Object.assign({}, isObj(q.av) ? q.av : {}); out[a] = Math.round(pin(0, k, 1) * 100); return out;
  }
  // ---- a shape with a count (plan steps SH9 and SH11): its parts' rooms for words, the words it is placed with, its parts as plain shapes
  //   own.many(kind)        whether the kind is a shape with a count (a ready-made diagram)
  //   own.rooms(q)          -> [[l, t, r, b]] the parts' rooms as parts of the box, in order, or null; a paragraph of its words a room
  //   own.seed(kind, n?)    -> the words it is placed with: its parts numbered, one a line ("" for any other shape)
  //   own.parts(q)          -> what a presentation file holds: a group of plain shapes, each a free form in its own box with its words
  //                            (`t`, in its room by its insets `f.ins`), what joins them first (no words); null for any other shape, or one turned or flipped (written whole)
  function ruleMany(k) { return ruleHas(k) && !!OWN[k].many; }
  function ruleN(q) { var d = OWN[q.p].dials[0], av = isObj(q.av) ? q.av : {}; return oDial(function (a, x) { return typeof av[a] === "number" && isFinite(av[a]) ? av[a] : x; }, d); }
  function ruleRooms(q) { if (!isObj(q) || !ruleMany(q.p)) return null; var m = ruleMake(q.p, Math.max(0.01, +q.w || 0) * 72, Math.max(0.01, +q.h || 0) * 72, q.av, 0); return m.rooms.map(function (b) { return b.map(function (v) { return Math.round(v * 10000) / 10000; }); }); }
  function ruleSeed(k, n) { if (!ruleMany(k)) return ""; var c = typeof n === "number" ? n : OWN[k].dials[0].d, out = []; for (var i = 1; i <= c; i++) out.push(String(i)); return out.join("\n"); }
  function ruleParts(q) {
    if (!isObj(q) || !ruleMany(q.p) || q.rot || q.fh || q.fv) return null;
    var w = Math.max(0.01, +q.w || 0) * 72, h = Math.max(0.01, +q.h || 0) * 72, m = ruleMake(q.p, w, h, q.av, 0), r2 = function (v) { return Math.round(v * 100) / 100; };
    var said = Array.isArray(q.paras) ? q.paras.map(function (p) { return isObj(p) && typeof p.t === "string" ? p.t : ""; }) : typeof q.t === "string" && q.t ? q.t.split("\n") : [];
    var n = m.parts.length; if (said.length > n && n) said = said.slice(0, n - 1).concat([said.slice(n - 1).join(" ")]);
    function one(runs, tag) {
      var B = oBounds(runs), bw = Math.max(0.5, B[2] - B[0]), bh = Math.max(0.5, B[3] - B[1]), fit = oFit(runs.map(function (r) { return { p: r.p, open: r.open, sh: tag || r.sh }; }), B, bw, bh), X = function (v) { return Math.round(pin(0, v / bw, 1) * 100000); }, Y = function (v) { return Math.round(pin(0, v / bh, 1) * 100000); };
      var fp = [], fq = [], fs = [], any = false, shaded = false;
      fit.forEach(function (r) { if (r.p && r.p.length === 2) r = oHalve(r); if (!r.p || r.p.length < 3) return; var c = [], qq = [0], bent = false;
        r.p.forEach(function (nd) { c.push(X(nd[0]), Y(nd[1])); var cur = Math.abs(nd[2] - nd[0]) + Math.abs(nd[3] - nd[1]) + Math.abs(nd[4] - nd[0]) + Math.abs(nd[5] - nd[1]) > 1e-9; if (cur) bent = true; qq.push(0, X(nd[2]), Y(nd[3]), X(nd[4]), Y(nd[5])); });
        fp.push(c); fq.push(bent ? qq : 0); if (bent) any = true; fs.push(FTAGS.indexOf(r.sh) >= 0 ? r.sh : ""); if (fs[fs.length - 1]) shaded = true; });
      var out = { k: "shape", p: "free", x: r2((+q.x || 0) + B[0] / 72), y: r2((+q.y || 0) + B[1] / 72), w: r2(bw / 72), h: r2(bh / 72), fp: fp }; if (any) out.fq = fq; if (shaded) out.fs = fs; if (isObj(q.f)) out.f = JSON.parse(JSON.stringify(q.f));
      return out;
    }
    var out = []; if (m.extra.length) out.push(one(m.extra, ""));
    m.parts.forEach(function (p, i) { var s = one(p.runs, TONES[i % TONES.length]), B = oBounds(p.runs), rm = p.room, t = said[i] || "";
      if (t) { s.t = t; s.f = Object.assign({}, s.f || {}); delete s.f.pad; s.f.ins = [r2(Math.max(0, rm[0] - B[0]) / 72 + 0.05), r2(Math.max(0, rm[1] - B[1]) / 72 + 0.03), r2(Math.max(0, B[2] - rm[2]) / 72 + 0.05), r2(Math.max(0, B[3] - rm[3]) / 72 + 0.03)]; }      // the words in the part's room: its four insets
      out.push(s); });
    return out;
  }
  G.PORTAL.canvas.tail = { of: tailOf, at: tailAt, to: tailTo };
  G.PORTAL.canvas.SHADED = SHADED;
  G.PORTAL.canvas.own = { has: ruleHas, of: ruleOf, dials: ruleDials, breathes: function (k) { return ruleHas(k) && !!OWN[k].breathes; }, size: function (k) { return ruleHas(k) && OWN[k].z ? OWN[k].z.slice() : null; }, next: ruleNext, file: ruleFile, kinds: function () { return Object.keys(OWN); }, grows: ruleGrows, fit: ruleFit,
    look: ruleLook, hole: ruleHole, level: ruleLevel, lived: ruleLived, many: ruleMany, rooms: ruleRooms, seed: ruleSeed, parts: ruleParts };

  // ---- the hand-drawn look (plan step SH6; the owner's observation 172, idea 3: "Any shape can wear a sketched outline, as if drawn with
  // a pen on a whiteboard"). A value of the format: `hw` (how rough, 1 to 40; none: not hand-drawn) and `hs` (which hand, 0 to 99).
  // ONE RULE WITH THE LIVING BLOCKS' Hand-drawn style (plan step LO1, decision 1854: "a fixed unsteadiness of the shapes, never the
  // words"): `handFx` makes the one filter, the same each time, for a block's drawing and a shape's alike; at the roughness 16 a shape is
  // as unsteady as a block.
  //   handFx(svg, id, w, h, o?)     -> the filter's address ("url(#id)"), the filter made in `svg` for a drawing of w by h inches;
  //                                 o.unit: how many of the drawing's own units make an inch (none said: a block's hundred),
  //                                 o.amount: how rough (none said: a block's), o.seed: which hand
  //   hand({ paths: [path data], w, h, amount, seed }) -> { fp } the outline (in points) as a free form with every point moved by the
  //                                 same amounts (a presentation file's editable freeform: the same unsteadiness, not line for line the screen's)
  var HAND = { freq: 0.035, oct: 2, seed: 7, own: 16 };
  // how far a line strays, in hundredths of an inch: a block's own rule, and for a shape in proportion to its roughness
  function handScale(w, h, amount) { var base = Math.max(2, Math.round(Math.min(w, h) * 1.6)); return amount == null ? base : Math.max(0.5, Math.round(base * pin(1, +amount || HAND.own, 40) / HAND.own * 10) / 10); }
  function handFx(svg, id, w, h, o) {
    var D = svg && svg.ownerDocument; if (!D) return ""; o = isObj(o) ? o : {};
    var SV = "http://www.w3.org/2000/svg", f = D.createElementNS(SV, "filter"), tu = D.createElementNS(SV, "feTurbulence"), dm = D.createElementNS(SV, "feDisplacementMap"), u = +o.unit > 0 ? +o.unit : 100, sc = handScale(w, h, o.amount) * u / 100;
    f.setAttribute("id", id); f.setAttribute("filterUnits", "userSpaceOnUse"); f.setAttribute("x", -10); f.setAttribute("y", -10); f.setAttribute("width", Math.round(w * u) + 20); f.setAttribute("height", Math.round(h * u) + 20);
    tu.setAttribute("type", "fractalNoise"); tu.setAttribute("baseFrequency", String(Math.round(HAND.freq * 100 / u * 100000) / 100000)); tu.setAttribute("numOctaves", String(HAND.oct)); tu.setAttribute("seed", String(HAND.seed + (Math.round(+o.seed) || 0))); tu.setAttribute("result", "n");
    dm.setAttribute("in", "SourceGraphic"); dm.setAttribute("in2", "n"); dm.setAttribute("scale", String(u === 100 && o.amount == null ? sc : Math.round(sc * 100) / 100));
    f.appendChild(tu); f.appendChild(dm); svg.insertBefore(f, svg.firstChild);
    return "url(#" + id + ")";
  }
  function hand(d) {
    d = isObj(d) ? d : {}; var w = Math.max(1e-9, +d.w || 0), h = Math.max(1e-9, +d.h || 0), sc = handScale(w / 72, h / 72, d.amount == null ? HAND.own : d.amount) * 72 / 100 / 2, seed = Math.round(+d.seed) || 0;
    // a soft wandering by place: three waves a way, their lengths near the filter's own (about a quarter of an inch), their phases the hand's
    var R = rnd(977 + seed * 131), W = [0, 1, 2].map(function (i) { return [(0.6 + i * 0.55) * 2 * PI * HAND.freq * 100 / 72, R() * 2 * PI, R() * 2 * PI, R() * 2 * PI, R() * 2 * PI]; });
    var off = function (x, y) { var dx = 0, dy = 0; W.forEach(function (k, i) { var a = 1 / (i + 1); dx += a * Math.sin(k[0] * y + k[1]) * Math.cos(k[0] * 0.7 * x + k[2]); dy += a * Math.sin(k[0] * x + k[3]) * Math.cos(k[0] * 0.7 * y + k[4]); }); return [dx * sc * 0.6, dy * sc * 0.6]; };
    var step = Math.max(2, Math.min(w, h) / 14), fp = [], left = 3600, M = sc * 1.1;      // the outline drawn a little smaller, so no point strays past the box
    (Array.isArray(d.paths) ? d.paths : []).forEach(function (ds) {
      flat(String(ds || ""), 0.2).forEach(function (r) {
        if (r.length > 1 && Math.abs(r[0][0] - r[r.length - 1][0]) + Math.abs(r[0][1] - r[r.length - 1][1]) < 1e-6) r = r.slice(0, -1);
        if (r.length < 3 || fp.length >= 250) return; var c = [];
        r.forEach(function (a, i) { var b = r[(i + 1) % r.length], L = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)), m = Math.max(1, Math.min(24, Math.round(L / step))); for (var j = 0; j < m; j++) { var x = a[0] + (b[0] - a[0]) * j / m, y = a[1] + (b[1] - a[1]) * j / m, o = off(x, y); c.push(Math.round(pin(0, (x + o[0] + M) / (w + 2 * M), 1) * 100000), Math.round(pin(0, (y + o[1] + M) / (h + 2 * M), 1) * 100000)); } });
        if (c.length / 2 > left) return; left -= c.length / 2; fp.push(c);
      });
    });
    return fp.length ? { fp: fp } : null;
  }
  G.PORTAL.canvas.handFx = handFx; G.PORTAL.canvas.hand = hand; G.PORTAL.canvas.HAND = HAND;
})();
