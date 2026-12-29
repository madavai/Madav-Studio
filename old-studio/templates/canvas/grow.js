  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: nothing
  uses model.js: G, isObj
  */
  // ---- a diagram grown from a shape (plan step SH5; the owner's observation 172, idea 10: "Grow a diagram from a shape - this is
  // interesting. Make sure this shape has the capability to change the arrow and the box design based on the features available on the
  // right bar"; chosen "Next free place": the new shape lands in the nearest free place further along that side and its connector bends
  // round, nothing the user placed moves; observation 216, chosen "On every chosen shape" and "Half the shape's size"). One rule on plain
  // boxes, beside `join`: which sides of a shape are free, which of its own sites a line leaves from on a side, and where the next shape
  // stands. It keeps nothing, draws nothing and knows nothing of what the boxes are; the editing screen asks it and places ordinary
  // shapes and connectors (`join` lays the connector).
  //   grow({ op: "side", out: [ux, uy] })                     -> "t" | "l" | "b" | "r": the side a way out leaves by (the larger part wins)
  //   grow({ op: "site", sites, side })                       -> the place in `sites` of the site that leaves by that side nearest its
  //     middle, or -1 (`sites`: a form's own, [{ x, y, out }] in parts of the box, as `sites` gives them)
  //   grow({ op: "sides", sites, joins })                     -> [{ side, free, site }] for "t", "l", "b", "r": `joins`, the ends of lines
  //     joined to the shape ({ s }: one of its sites; { d }: the middle of a side, 0 top, 1 left, 2 foot, 3 right); a side where one is
  //     joined is not free. `site`: its site there (-1: none; a line then joins the side's middle)
  //   grow({ op: "place", box, side, others, page, margin })  -> { x, y, k, j } | null: the next shape, of the box's size, on that side:
  //     half the box's width away going left or right, half its height going up or down; taken (meeting one of `others`, boxes
  //     { x, y, w, h }, with `margin` round it) or off the page (`page`: { w, h }), the next place further along that side (k: how many
  //     places out, 1 first), then the places beside that line (j: 1, -1, 2, -2 … places across, each again from the nearest out); a
  //     place the connector could reach only through something is passed over too (it bends round to a place beside); none on the page:
  //     null
  var GROW_SIDES = ["t", "l", "b", "r"], GROW_DIR = { t: [0, -1], l: [-1, 0], b: [0, 1], r: [1, 0] };
  function grow(d) {
    d = isObj(d) ? d : {};
    function fin(v) { return typeof v === "number" && isFinite(v); }
    function sideOf(o) { if (!Array.isArray(o) || !fin(o[0]) || !fin(o[1]) || (!o[0] && !o[1])) return ""; return Math.abs(o[0]) > Math.abs(o[1]) ? (o[0] < 0 ? "l" : "r") : (o[1] < 0 ? "t" : "b"); }
    function siteAt(sites, side) {
      var mid = { t: [0.5, 0], l: [0, 0.5], b: [0.5, 1], r: [1, 0.5] }[side], best = -1, far = Infinity;
      if (!mid || !Array.isArray(sites)) return -1;
      sites.forEach(function (p, i) { if (!isObj(p) || sideOf(p.out) !== side || !fin(p.x) || !fin(p.y)) return; var dd = Math.pow(p.x - mid[0], 2) + Math.pow(p.y - mid[1], 2); if (dd < far - 1e-9) { far = dd; best = i; } });
      return best;
    }
    if (d.op === "side") return sideOf(d.out) || null;
    if (d.op === "site") return siteAt(d.sites, d.side);
    if (d.op === "sides") {
      var sites = Array.isArray(d.sites) ? d.sites : [], taken = {};
      (Array.isArray(d.joins) ? d.joins : []).forEach(function (j) {
        if (!isObj(j)) return;
        if (fin(j.s) && sites[j.s]) { var sd = sideOf(sites[j.s].out); if (sd) taken[sd] = 1; }
        else if (fin(j.d) && GROW_SIDES[j.d]) taken[GROW_SIDES[j.d]] = 1;
      });
      return GROW_SIDES.map(function (s) { return { side: s, free: !taken[s], site: siteAt(sites, s) }; });
    }
    if (d.op === "place") {
      var b = isObj(d.box) && fin(d.box.x) && fin(d.box.y) && fin(d.box.w) && fin(d.box.h) && d.box.w > 0 && d.box.h > 0 ? d.box : null, dir = GROW_DIR[d.side], pg = isObj(d.page) && fin(d.page.w) && fin(d.page.h) ? d.page : null;
      if (!b || !dir || !pg) return null;
      var m = fin(d.margin) ? Math.max(0, d.margin) : 0.05, gx = b.w / 2, gy = b.h / 2, sx = b.w + gx, sy = b.h + gy, others = (Array.isArray(d.others) ? d.others : []).filter(function (o) { return isObj(o) && fin(o.x) && fin(o.y) && fin(o.w) && fin(o.h); });
      function r2(v) { return Math.round(v * 100) / 100; }
      function onPage(x, y) { return x >= -1e-6 && y >= -1e-6 && x + b.w <= pg.w + 1e-6 && y + b.h <= pg.h + 1e-6; }
      function free(x, y) { return !others.some(function (o) { return x < o.x + o.w + m - 1e-6 && x + b.w > o.x - m + 1e-6 && y < o.y + o.h + m - 1e-6 && y + b.h > o.y - m + 1e-6; }); }
      // the way the connector will take, as the joining rule lays two dots that face one another: straight out of the side to half way,
      // across to the new shape's line, straight in. A place whose way runs through something is passed over, so the line never crosses
      // a thing: it bends round it to a place beside
      function seg(a0, a1) { return { x: Math.min(a0[0], a1[0]), y: Math.min(a0[1], a1[1]), w: Math.abs(a1[0] - a0[0]), h: Math.abs(a1[1] - a0[1]) }; }
      function hits(r) { return others.some(function (o) { return r.x < o.x + o.w - 1e-6 && r.x + r.w > o.x + 1e-6 && r.y < o.y + o.h - 1e-6 && r.y + r.h > o.y + 1e-6; }); }
      function clear(x, y) {
        var c0 = [b.x + b.w / 2, b.y + b.h / 2], c1 = [x + b.w / 2, y + b.h / 2], e = dir[0] ? b.w / 2 : b.h / 2;
        var S = [c0[0] + dir[0] * e, c0[1] + dir[1] * e], E2 = [c1[0] - dir[0] * e, c1[1] - dir[1] * e], half = ((E2[0] - S[0]) * dir[0] + (E2[1] - S[1]) * dir[1]) / 2;
        var M1 = [S[0] + dir[0] * half, S[1] + dir[1] * half], M2 = [M1[0] + across[0] * ((E2[0] - M1[0]) * across[0]), M1[1] + across[1] * ((E2[1] - M1[1]) * across[1])];
        return !hits(seg(S, M1)) && !hits(seg(M1, M2)) && !hits(seg(M2, E2));
      }
      var across = dir[0] ? [0, 1] : [1, 0], K = Math.ceil(Math.max(pg.w / sx, pg.h / sy)) + 1, J = Math.ceil(Math.max(pg.w / sx, pg.h / sy)) + 1, js = [0], i, k;
      for (i = 1; i <= J; i++) js.push(i, -i);
      for (i = 0; i < js.length; i++) for (k = 1; k <= K; k++) {
        var x = r2(b.x + dir[0] * k * sx + across[0] * js[i] * sx), y = r2(b.y + dir[1] * k * sy + across[1] * js[i] * sy);
        if (onPage(x, y) && free(x, y) && clear(x, y)) return { x: x, y: y, k: k, j: js[i] };
      }
      return null;
    }
    return null;
  }
  G.PORTAL.canvas.grow = grow;
