// Made by tools/bridge.mjs from apps/bridge/src/carried/cells-app-alone.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) { return (typeof x === "object" || typeof x === "function") && x !== null };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name = offers[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order = list.carried.slice().sort(function(a, b) { return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0) });
    for (var i3 = 0; i3 < order.length; i3 += 1) hang(shared, offered, list, order[i3]);
  }
  function hang(shared, offered, list, name) {
    if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
      throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is still asked for by an old script, and the moved part does not offer it.'));
    }
    var steps = name.split(".");
    var last = steps.pop();
    var holder = shared;
    for (var i = 0; i < steps.length; i += 1) {
      var next = holder[steps[i]];
      if (!isHolder(next) && list.where.includes(name)) return;
      if (!isHolder(next)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" cannot be hung, because "').concat(steps.slice(0, i + 1).join("."), '" is not there yet. What offers it must stand earlier in the page.'));
      }
      holder = next;
    }
    holder[last] = offered[name];
  }

  // packages/ground-reading/src/forms-drawing-file-read.ts
  function drawingRead(ask) {
    var pt0 = ask.pt0, bez = ask.bez, segOf = ask.segOf, segs = ask.segs, kindOf = ask.kindOf, arcs = ask.arcs, points = ask.points, PI = Math.PI;
    function isObj(v) {
      return !!v && typeof v === "object" && !Array.isArray(v);
    }
    var SVG_SKIP = { defs: 1, clippath: 1, mask: 1, symbol: 1, style: 1, script: 1, pattern: 1, marker: 1, lineargradient: 1, radialgradient: 1, filter: 1, text: 1, foreignobject: 1, image: 1 };
    var SVG_MAX = 4e5;
    function svgMul(a, b) {
      return [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
    }
    function svgNums(s) {
      return (String(s || "").match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g) || []).map(Number);
    }
    function svgTf(s) {
      var m = [1, 0, 0, 1, 0, 0];
      String(s || "").replace(/(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g, function(all, f, a) {
        var n2 = svgNums(a), t;
        if (f === "matrix" && n2.length >= 6) t = n2.slice(0, 6);
        else if (f === "translate") t = [1, 0, 0, 1, n2[0] || 0, n2[1] || 0];
        else if (f === "scale") t = [n2[0] == null ? 1 : n2[0], 0, 0, n2[1] == null ? n2[0] == null ? 1 : n2[0] : n2[1], 0, 0];
        else if (f === "rotate") {
          var r = (n2[0] || 0) * PI / 180, c = Math.cos(r), si = Math.sin(r), x = n2[1] || 0, y = n2[2] || 0;
          t = svgMul(svgMul([1, 0, 0, 1, x, y], [c, si, -si, c, 0, 0]), [1, 0, 0, 1, -x, -y]);
        } else if (f === "skewX") t = [1, 0, Math.tan((n2[0] || 0) * PI / 180), 1, 0, 0];
        else if (f === "skewY") t = [1, Math.tan((n2[0] || 0) * PI / 180), 0, 1, 0, 0];
        if (t && t.every(isFinite)) m = svgMul(m, t);
        return all;
      });
      return m;
    }
    function svgPath(ds) {
      var s = String(ds || ""), i = 0, out = [], cur = null, x = 0, y = 0, sx = 0, sy = 0, cmd = "", pc = null, pq = null, guard = 0;
      function ws() {
        while (i < s.length && /[\s,]/.test(s[i])) i++;
      }
      function num() {
        ws();
        var m = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(s.slice(i, i + 40));
        if (!m) return null;
        i += m[0].length;
        return +m[0];
      }
      function flag() {
        ws();
        var c3 = s[i];
        if (c3 === "0" || c3 === "1") {
          i++;
          return c3 === "1";
        }
        return null;
      }
      function to(c12, c22, X, Y) {
        if (!cur) cur = { open: true, pts: [pt0(x, y)] };
        var L = cur.pts[cur.pts.length - 1];
        if (c12) {
          L.ox = c12[0];
          L.oy = c12[1];
        }
        var Pn = pt0(X, Y);
        if (c22) {
          Pn.ix = c22[0];
          Pn.iy = c22[1];
        }
        cur.pts.push(Pn);
        x = X;
        y = Y;
      }
      function end(closed) {
        if (!cur) return;
        var Q = cur.pts;
        if (closed) {
          var f = Q[0], l = Q[Q.length - 1];
          if (Q.length > 1 && Math.abs(f.x - l.x) < 1e-9 && Math.abs(f.y - l.y) < 1e-9) {
            f.ix = l.ix;
            f.iy = l.iy;
            Q.pop();
          }
          cur.open = false;
        }
        if (Q.length >= 2) out.push(cur);
        cur = null;
      }
      while (i < s.length && guard++ < 2e5) {
        ws();
        if (i >= s.length) break;
        var c = s[i];
        if (/[a-zA-Z]/.test(c)) {
          cmd = c;
          i++;
          if (cmd === "z" || cmd === "Z") {
            end(true);
            x = sx;
            y = sy;
            pc = pq = null;
            cmd = "";
            continue;
          }
          if (!/[MLHVCSQTA]/i.test(cmd)) break;
        } else if (!cmd) break;
        var rel = cmd === cmd.toLowerCase(), C0 = cmd.toUpperCase(), ox = rel ? x : 0, oy = rel ? y : 0, a, b, c1, c2, e;
        if (C0 === "M") {
          a = num();
          b = num();
          if (a == null || b == null) break;
          end(false);
          x = sx = ox + a;
          y = sy = oy + b;
          cur = { open: true, pts: [pt0(x, y)] };
          cmd = rel ? "l" : "L";
          pc = pq = null;
          continue;
        }
        if (C0 === "L") {
          a = num();
          b = num();
          if (a == null || b == null) break;
          to(null, null, ox + a, oy + b);
          pc = pq = null;
          continue;
        }
        if (C0 === "H") {
          a = num();
          if (a == null) break;
          to(null, null, ox + a, y);
          pc = pq = null;
          continue;
        }
        if (C0 === "V") {
          a = num();
          if (a == null) break;
          to(null, null, x, oy + a);
          pc = pq = null;
          continue;
        }
        if (C0 === "C" || C0 === "S") {
          var n2 = [];
          for (var k = 0; k < (C0 === "C" ? 6 : 4); k++) {
            var v = num();
            if (v == null) {
              n2 = null;
              break;
            }
            n2.push(v);
          }
          if (!n2) break;
          if (C0 === "C") {
            c1 = [ox + n2[0], oy + n2[1]];
            c2 = [ox + n2[2], oy + n2[3]];
            e = [ox + n2[4], oy + n2[5]];
          } else {
            c1 = pc ? [2 * x - pc[0], 2 * y - pc[1]] : [x, y];
            c2 = [ox + n2[0], oy + n2[1]];
            e = [ox + n2[2], oy + n2[3]];
          }
          to(c1, c2, e[0], e[1]);
          pc = c2;
          pq = null;
          continue;
        }
        if (C0 === "Q" || C0 === "T") {
          var qn = [];
          for (var kq = 0; kq < (C0 === "Q" ? 4 : 2); kq++) {
            var vq = num();
            if (vq == null) {
              qn = null;
              break;
            }
            qn.push(vq);
          }
          if (!qn) break;
          var q1 = C0 === "Q" ? [ox + qn[0], oy + qn[1]] : pq ? [2 * x - pq[0], 2 * y - pq[1]] : [x, y], qe = C0 === "Q" ? [ox + qn[2], oy + qn[3]] : [ox + qn[0], oy + qn[1]];
          to([x + 2 / 3 * (q1[0] - x), y + 2 / 3 * (q1[1] - y)], [qe[0] + 2 / 3 * (q1[0] - qe[0]), qe[1] + 2 / 3 * (q1[1] - qe[1])], qe[0], qe[1]);
          pq = q1;
          pc = null;
          continue;
        }
        if (C0 === "A") {
          var rx = num(), ry = num(), ph = num(), big = flag(), sw = flag(), ax = num(), ay = num();
          if (rx == null || ry == null || ph == null || big == null || sw == null || ax == null || ay == null) break;
          arcs(x, y, Math.abs(rx), Math.abs(ry), ph * PI / 180, big, sw, ox + ax, oy + ay, to);
          pc = pq = null;
          continue;
        }
        break;
      }
      end(false);
      return out;
    }
    function svgShapeD(tag, a) {
      var n2 = function(k) {
        var v = parseFloat(a[k]);
        return isFinite(v) ? v : 0;
      };
      if (tag === "path") return a.d || "";
      if (tag === "line") return "M" + n2("x1") + " " + n2("y1") + "L" + n2("x2") + " " + n2("y2");
      if (tag === "polyline" || tag === "polygon") {
        var p = svgNums(a.points), d = "";
        for (var i = 0; i + 1 < p.length; i += 2) d += (i ? "L" : "M") + p[i] + " " + p[i + 1];
        return d && tag === "polygon" ? d + "Z" : d;
      }
      if (tag === "circle" || tag === "ellipse") {
        var cx = n2("cx"), cy = n2("cy"), rx = tag === "circle" ? n2("r") : n2("rx"), ry = tag === "circle" ? n2("r") : n2("ry");
        if (!(rx > 0 && ry > 0)) return "";
        return "M" + (cx - rx) + " " + cy + "A" + rx + " " + ry + " 0 1 0 " + (cx + rx) + " " + cy + "A" + rx + " " + ry + " 0 1 0 " + (cx - rx) + " " + cy + "Z";
      }
      if (tag === "rect") {
        var x = n2("x"), y = n2("y"), w = n2("width"), h = n2("height");
        if (!(w > 0 && h > 0)) return "";
        var r1 = a.rx != null ? n2("rx") : n2("ry"), r2 = a.ry != null ? n2("ry") : r1;
        r1 = Math.min(Math.max(0, r1), w / 2);
        r2 = Math.min(Math.max(0, r2), h / 2);
        if (!r1 || !r2) return "M" + x + " " + y + "H" + (x + w) + "V" + (y + h) + "H" + x + "Z";
        return "M" + (x + r1) + " " + y + "H" + (x + w - r1) + "A" + r1 + " " + r2 + " 0 0 1 " + (x + w) + " " + (y + r2) + "V" + (y + h - r2) + "A" + r1 + " " + r2 + " 0 0 1 " + (x + w - r1) + " " + (y + h) + "H" + (x + r1) + "A" + r1 + " " + r2 + " 0 0 1 " + x + " " + (y + h - r2) + "V" + (y + r2) + "A" + r1 + " " + r2 + " 0 0 1 " + (x + r1) + " " + y + "Z";
      }
      return "";
    }
    function svgRead(text) {
      var t = String(text || "");
      if (t.length > SVG_MAX) return { why: "This drawing is larger than 400 KB: choose a simpler file." };
      t = t.replace(/<!--[\s\S]*?-->/g, "").replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, "").replace(/<\?[\s\S]*?\?>/g, "").replace(/<!DOCTYPE(?:[^>[]|\[[^\]]*\])*>/gi, "");
      var TAG = /<(\/?)([A-Za-z][\w:.-]*)((?:[^<>"']|"[^"<]*"|'[^'<]*')*?)(\/?)>/g, AT = /([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, m, stack = [], els = [], view = null, root = false, skip = 0, seen = 0;
      function attrs(s) {
        var a2 = {}, x;
        AT.lastIndex = 0;
        while (x = AT.exec(s)) a2[x[1].toLowerCase().replace(/^.*:/, "")] = x[2] != null ? x[2] : x[3];
        if (a2.style) a2.style.split(";").forEach(function(d2) {
          var kv = d2.split(":");
          if (kv.length === 2) a2[kv[0].trim().toLowerCase()] = kv[1].trim();
        });
        return a2;
      }
      function paintOf(v) {
        v = String(v == null ? "" : v).trim().toLowerCase();
        return v === "none" || v === "transparent" ? false : v ? true : null;
      }
      while (m = TAG.exec(t)) {
        if (++seen > 2e4) return { why: "This drawing is too detailed: choose a simpler file." };
        var close = !!m[1], name = m[2].toLowerCase().replace(/^.*:/, ""), self = !!m[4];
        if (close) {
          if (stack.length) {
            var top = stack.pop();
            if (top.skip) skip--;
          }
          continue;
        }
        if (skip || SVG_SKIP[name]) {
          if (!self) {
            stack.push({ skip: 1 });
            skip++;
          }
          continue;
        }
        var a = attrs(m[3]), up = stack.length ? stack[stack.length - 1] : { m: [1, 0, 0, 1, 0, 0], fill: true, stroke: false, off: false };
        var me = { m: svgMul(up.m, svgTf(a.transform)), fill: up.fill, stroke: up.stroke, off: up.off };
        if (name === "svg" && !root) {
          root = true;
          var vb = svgNums(a.viewbox);
          if (vb.length === 4 && vb.every(isFinite) && vb[2] > 0 && vb[3] > 0) view = vb;
          else {
            var vw = parseFloat(a.width), vh = parseFloat(a.height);
            if (isFinite(vw) && isFinite(vh) && vw > 0 && vh > 0) view = [0, 0, vw, vh];
          }
        } else if (name === "svg") me.m = svgMul(me.m, [1, 0, 0, 1, parseFloat(a.x) || 0, parseFloat(a.y) || 0]);
        var pf = paintOf(a.fill), ps = paintOf(a.stroke);
        if (pf != null) me.fill = pf;
        if (ps != null) me.stroke = ps;
        if (a["fill-opacity"] != null && +a["fill-opacity"] === 0) me.fill = false;
        if (a["stroke-opacity"] != null && +a["stroke-opacity"] === 0) me.stroke = false;
        if (a.display === "none" || a.visibility === "hidden" || a.opacity != null && +a.opacity === 0) me.off = true;
        var d = svgShapeD(name, a);
        if (d && !me.off && (me.fill || me.stroke) && els.length < 400) {
          var runs = svgPath(d), M = me.m, fill = me.fill && name !== "line" && name !== "polyline";
          runs.forEach(function(r) {
            r.pts.forEach(function(p) {
              [["x", "y"], ["ix", "iy"], ["ox", "oy"]].forEach(function(k) {
                var X = p[k[0]], Y = p[k[1]];
                p[k[0]] = M[0] * X + M[2] * Y + M[4];
                p[k[1]] = M[1] * X + M[3] * Y + M[5];
              });
              p.k = kindOf(p);
            });
          });
          runs = runs.filter(function(r) {
            return r.pts.every(function(p) {
              return isFinite(p.x) && isFinite(p.y) && isFinite(p.ix) && isFinite(p.iy) && isFinite(p.ox) && isFinite(p.oy);
            });
          });
          if (!fill) runs.forEach(function(r) {
            r.line = 1;
          });
          if (runs.length) els.push({ fill: fill, runs: runs });
        }
        if (!self) stack.push(me);
      }
      if (!root) return { why: "This file is not an SVG drawing." };
      if (!els.length) return { why: "No outline was found in this drawing: a drawing of lines or filled shapes is needed." };
      return { els: els, view: view };
    }
    function svgBox(els) {
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, g = function(x, y) {
        x0 = Math.min(x0, x);
        y0 = Math.min(y0, y);
        x1 = Math.max(x1, x);
        y1 = Math.max(y1, y);
      };
      els.forEach(function(e) {
        e.runs.forEach(function(r) {
          r.pts.forEach(function(p) {
            g(p.x, p.y);
          });
          for (var i = 0; i < segs(r); i++) {
            var s = segOf(r, i);
            for (var k = 1; k < 16; k++) g(bez(s[0], s[2], s[4], s[6], k / 16), bez(s[1], s[3], s[5], s[7], k / 16));
          }
        });
      });
      return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    }
    function svgOf(d) {
      d = isObj(d) ? d : {};
      var R = svgRead(d.text);
      if (R.why) return R;
      var B = svgBox(R.els);
      if (!isFinite(B.w) || !isFinite(B.h) || !(B.w > 0 || B.h > 0)) return { why: "No outline was found in this drawing: a drawing of lines or filled shapes is needed." };
      var all = [];
      R.els.forEach(function(e) {
        all = all.concat(e.runs);
      });
      var npts = 0;
      all.forEach(function(r) {
        npts += Math.max(3, r.pts.length);
      });
      if (d.as === "shape") {
        if (all.length > 256 || npts > 4e3) return { why: "This drawing is too detailed for a shape: up to 4000 points." };
        var sc = 1 / Math.max(B.w, B.h);
        all.forEach(function(r) {
          r.pts.forEach(function(p) {
            ["x", "ix", "ox"].forEach(function(k2) {
              p[k2] = (p[k2] - B.x) * sc;
            });
            ["y", "iy", "oy"].forEach(function(k2) {
              p[k2] = (p[k2] - B.y) * sc;
            });
          });
        });
        var res = points({ op: "write", runs: all, box: { x: 0, y: 0, w: 0, h: 0 }, least: 0.01 });
        if (!res) return { why: "No outline was found in this drawing: a drawing of lines or filled shapes is needed." };
        var out = { fp: res.fp, r: Math.round(Math.max(0.05, Math.min(20, res.w / res.h)) * 1e3) / 1e3 };
        if (res.fq) out.fq = res.fq;
        return out;
      }
      var F = R.view && B.x >= R.view[0] - R.view[2] * 0.05 && B.y >= R.view[1] - R.view[3] * 0.05 && B.x + B.w <= R.view[0] + R.view[2] * 1.05 && B.y + B.h <= R.view[1] + R.view[3] * 1.05 ? { x: R.view[0], y: R.view[1], w: R.view[2], h: R.view[3], pad: 0 } : { x: B.x, y: B.y, w: B.w, h: B.h, pad: 1 };
      var k = (24 - 2 * F.pad) / Math.max(F.w, F.h, 1e-9), offx = (24 - F.w * k) / 2 - F.x * k, offy = (24 - F.h * k) / 2 - F.y * k;
      var N = function(v, o) {
        return Math.round((v * k + o) * 100);
      }, X = function(v) {
        return N(v, offx);
      }, Y = function(v) {
        return N(v, offy);
      }, s = [], len = 0;
      R.els.forEach(function(e) {
        var ds = e.runs.map(function(r) {
          var P = r.pts, t = "M" + X(P[0].x) + " " + Y(P[0].y);
          for (var i = 0; i < segs(r); i++) {
            var a = P[i], b = P[(i + 1) % P.length], straight = Math.abs(a.ox - a.x) < 1e-9 && Math.abs(a.oy - a.y) < 1e-9 && Math.abs(b.ix - b.x) < 1e-9 && Math.abs(b.iy - b.y) < 1e-9;
            t += straight ? "L" + X(b.x) + " " + Y(b.y) : "C" + X(a.ox) + " " + Y(a.oy) + " " + X(b.ix) + " " + Y(b.iy) + " " + X(b.x) + " " + Y(b.y);
          }
          return r.open ? t : t + "Z";
        }).join("");
        if (ds) {
          len += ds.length;
          s.push([e.fill ? 1 : 0, ds]);
        }
      });
      if (s.length > 200 || len > 12e4) return { why: "This drawing is too detailed for an icon: choose a simpler file." };
      return { s: s };
    }
    return svgOf;
  }

  // packages/ground-sheet/src/cells-app-alone.ts
  function cellsAppAlone(SHEET, ask) {
    var see = SHEET.see,
      flat2 = SHEET.flat,
      isFm = SHEET.isFm,
      sheet = SHEET.sheet,
      more = SHEET.more,
      val = SHEET.val,
      moved = SHEET.moved,
      rows = SHEET.rows,
      cols = SHEET.cols,
      cell = SHEET.cell,
      raw = SHEET.raw,
      look = SHEET.look,
      holds = SHEET.holds,
      has = SHEET.has,
      colId = SHEET.colId,
      merges = SHEET.merges,
      values = SHEET.values,
      lies = SHEET.lies,
      lying = SHEET.lying,
      shown = SHEET.shown,
      result = SHEET.result,
      shows = SHEET.shows,
      table = SHEET.table,
      box = SHEET.box,
      body = SHEET.body,
      inOrder1 = SHEET.inOrder1,
      tells = SHEET.tells,
      tone = SHEET.tone,
      edges = SHEET.edges,
      groups = SHEET.groups,
      divSay = SHEET.divSay,
      order = SHEET.order,
      said = SHEET.said,
      text = SHEET.text,
      wide = SHEET.wide,
      act = SHEET.act,
      why = SHEET.why,
      BAND = SHEET.BAND,
      ANY = SHEET.ANY,
      ANYS = SHEET.ANYS,
      SRC = SHEET.SRC,
      whole = SHEET.whole,
      words = SHEET.words,
      kinds = SHEET.kinds,
      tally = SHEET.tally,
      counts = SHEET.counts,
      kept = SHEET.kept,
      wears = SHEET.wears,
      BARE = SHEET.BARE,
      MOST = SHEET.MOST,
      wornBy = SHEET.wornBy,
      eff = SHEET.eff,
      same = SHEET.same,
      clad = SHEET.clad,
      typed = SHEET.typed,
      plain = SHEET.plain,
      inches = SHEET.inches,
      places = SHEET.places,
      noughts = SHEET.noughts,
      isSheet = SHEET.isSheet,
      make = SHEET.make,
      next = SHEET.next,
      inOrder = SHEET.inOrder,
      spelled = SHEET.spelled,
      bandOf = SHEET.bandOf,
      runsTo = SHEET.runsTo,
      whereTo = SHEET.whereTo,
      koOf = SHEET.koOf,
      toKept = SHEET.toKept,
      fmSeen = SHEET.fmSeen,
      fmOf = SHEET.fmOf,
      powered = SHEET.powered,
      waysSaid = SHEET.waysSaid,
      through = SHEET.through,
      reach = SHEET.reach,
      hiddenGo = SHEET.hiddenGo,
      under = SHEET.under,
      CALC = SHEET.CALC,
      TWIN = SHEET.TWIN,
      fillsOf = SHEET.fillsOf,
      spill = SHEET.spill,
      source = SHEET.source,
      footOver = SHEET.footOver,
      leftOut = SHEET.leftOut,
      calc = SHEET.calc,
      thrown = SHEET.thrown,
      carry2 = SHEET.carry,
      otherwise = SHEET.otherwise,
      pIns = SHEET.pIns,
      pDel = SHEET.pDel,
      pMov = SHEET.pMov,
      went = SHEET.went,
      among = SHEET.among,
      trOf = SHEET.trOf,
      knit = SHEET.knit,
      rowsDone = SHEET.rowsDone,
      wider = SHEET.wider,
      settled = SHEET.settled,
      insert = SHEET.insert,
      span = SHEET.span,
      remove = SHEET.remove,
      move = SHEET.move,
      grown = SHEET.grown,
      open = SHEET.open,
      set = SHEET.set,
      done = SHEET.done,
      boxOf = SHEET.boxOf,
      meets = SHEET.meets,
      boxesOf = SHEET.boxesOf,
      boxes0 = SHEET.boxes0,
      runs = SHEET.runs,
      over = SHEET.over,
      places1 = SHEET.places1,
      apartBy = SHEET.apartBy,
      marked = SHEET.marked,
      partOf = SHEET.partOf,
      styleOf = SHEET.styleOf,
      inside = SHEET.inside,
      byTotal = SHEET.byTotal,
      ruleAt = SHEET.ruleAt,
      tall = SHEET.tall,
      ordered = SHEET.ordered,
      dyes = SHEET.dyes,
      dyesIn = SHEET.dyesIn,
      dyed = SHEET.dyed,
      under1 = SHEET.under1,
      says1 = SHEET.says1,
      asunder = SHEET.asunder,
      aparts = SHEET.aparts,
      TAKESAPART = SHEET.TAKESAPART,
      figured1 = SHEET.figured1,
      joins = SHEET.joins,
      whySort = SHEET.whySort,
      liesSaid = SHEET.liesSaid,
      full = SHEET.full,
      WORKS = SHEET.WORKS,
      bandOfFacts = SHEET.bandOfFacts,
      inBand = SHEET.inBand,
      CUTS = SHEET.CUTS,
      pieces = SHEET.pieces,
      wordy = SHEET.wordy,
      offer = SHEET.offer,
      readAs = SHEET.readAs,
      writes = SHEET.writes,
      stood = SHEET.stood,
      filterOf = SHEET.filterOf,
      filterAs = SHEET.filterAs,
      figd = SHEET.figd,
      sparks = SHEET.sparks,
      facts = SHEET.facts,
      columns = SHEET.columns,
      gsaid = SHEET.gsaid,
      filed = SHEET.filed,
      asFigures = SHEET.asFigures,
      figured = SHEET.figured,
      reads = SHEET.reads,
      isUnder = SHEET.isUnder,
      isGroup = SHEET.isGroup,
      dividedIn = SHEET.dividedIn,
      divAt = SHEET.divAt,
      divHeld = SHEET.divHeld,
      averaged = SHEET.averaged,
      subcell = SHEET.subcell,
      asks = SHEET.asks,
      kept9 = SHEET.kept9,
      sorts = SHEET.sorts,
      ACTS = SHEET.ACTS,
      follow = SHEET.follow,
      asOne = SHEET.asOne,
      steps = SHEET.steps,
      crosses = SHEET.crosses,
      within = SHEET.within,
      owner = SHEET.owner,
      copied = SHEET.copied,
      footRow = SHEET.footRow,
      ADDNO = SHEET.ADDNO,
      addText = SHEET.addText,
      addSums = SHEET.addSums,
      addAlone = SHEET.addAlone,
      addsUp = SHEET.addsUp,
      addsAlike = SHEET.addsAlike,
      addsHeld = SHEET.addsHeld,
      addsKnown = SHEET.addsKnown,
      addsKept = SHEET.addsKept,
      addsSaid = SHEET.addsSaid,
      addsTo = SHEET.addsTo,
      perNoted = SHEET.perNoted,
      sumsUnits = SHEET.sumsUnits,
      footTyped = SHEET.footTyped,
      looks = SHEET.looks;
    var hung = {}, SAY = ask.SAY, TIDIES = ask.TIDIES, C = ask.canvas, F = ask.formula, TR = ask.rules;
    var apartBy3 = function(_t) {
      throw new ReferenceError("apartBy3 is not defined");
    };
    function stayed(s, a) {
      var B = body(s, a.head), out = [];
      for (var c = 0; c < s.m; c++) {
        if (!inOrder1(s, c, a.head)) continue;
        var n2 = 0;
        for (var r = B[0]; r < B[1]; r++) {
          var v = val(s, r, c);
          if (!isFm(v) && /\S/.test(typeof v === "string" ? v : v.t)) n2++;
        }
        see(B[1] - B[0]);
        if (!n2) continue;
        var name = String(shows(s, 0, c)).trim() || F().colAZ(c);
        out.push(n2 === 1 ? "1 typed figure in " + name + " stayed in its place." : apartBy3(String(n2)) + " typed figures in " + name + " stayed in their places.");
      }
      return out.slice(0, 2).join(" ");
    }
    var PLANS = /* @__PURE__ */ new WeakMap(), PLANNED = null;
    function lined(a, b) {
      return a === b || !!a && !!b && a.length === b.length && a.every(function(r, i) {
        return r === b[i];
      });
    }
    function plan(s) {
      var V = values(s), fl = V.fr && V.fl;
      var shutR = s.og && s.og.r ? shutRows(s) : null;
      if (!V.hr && !V.gb && !fl && !shutR) return null;
      if (PLANS.has(s)) return PLANS.get(s);
      var cs = [].concat(V.gb || []).map(function(x) {
        return s.co[x.c];
      }), L = PLANNED, live = cs.some(function(x) {
        return s.ct[0][x] > 0;
      });
      if (L && !live && lined(L.V.hr, V.hr) && L.V.head === V.head && L.V.total === V.total && L.V.fr === V.fr && same(L.V.fl, V.fl) && same(L.V.gb, V.gb) && L.mg === s.mg && L.og === s.og && L.tr === s.tr && L.bands.length === s.bands.length && s.bands.every(function(b, k) {
        see(1);
        return b === L.bands[k] || b.n === L.bands[k].n && b.x === L.bands[k].x && cs.every(function(x) {
          return b.c[x] === L.bands[k].c[x];
        });
      })) {
        L.bands = s.bands;
        PLANS.set(s, L.p);
        return L.p;
      }
      var rows2 = order(s), B = body(s), G = groups(s, rows2), row = [], key = [], sub = {}, open2 = [], i = 0, add = function(r, k) {
        row.push(r);
        key.push(k);
      };
      if (B[0]) add(0, 0);
      G.forEach(function(g) {
        sub[row.length] = g;
        add(-1, g.a);
        for (; i < rows2.length && rows2[i] < g.b; i++) if (!g.shut) {
          add(rows2[i], rows2[i]);
          open2.push(rows2[i]);
        }
      });
      for (var z = 0; i < rows2.length; i++) {
        while (shutR && z < shutR.length && shutR[z][1] < rows2[i]) z++;
        if (!shutR || z >= shutR.length || rows2[i] < shutR[z][0]) add(rows2[i], rows2[i]);
      }
      if (B[1] < s.n) add(s.n - 1, s.n - 1);
      see(row.length);
      var at2 = function(r) {
        var lo = 0, hi = row.length, mid;
        while (lo < hi) {
          mid = lo + hi >> 1;
          if (key[mid] < r) lo = mid + 1;
          else hi = mid;
        }
        return row[lo] === -1 && row[lo + 1] === r ? lo + 1 : lo;
      };
      var p = { n: row.length, row: row, sub: sub, groups: G.length > 0, list: G, rows: rows2, open: G.length ? open2 : rows2, at: at2, has: function(r) {
        return row[at2(r)] === r;
      }, left: function(r) {
        var lo = 0, hi = rows2.length, mid;
        while (lo < hi) {
          mid = lo + hi >> 1;
          if (rows2[mid] < r) lo = mid + 1;
          else hi = mid;
        }
        return r >= B[0] && r < B[1] && rows2[lo] !== r;
      } };
      [p.rows, p.open].forEach(function(l) {
        if (!CUTS.has(l)) CUTS.set(l, { book: /* @__PURE__ */ new WeakMap(), sums: /* @__PURE__ */ new WeakMap(), l: null });
      });
      PLANS.set(s, p);
      PLANNED = { V: V, mg: s.mg, og: s.og, tr: s.tr, bands: s.bands, p: p };
      return p;
    }
    function merged(s, r, c) {
      return s.mg ? under(s, r, c) : null;
    }
    function asTable(s) {
      var V = values(s);
      return !!V.st || TR().TPARTS.some(function(k) {
        return V[k] !== void 0;
      });
    }
    function mixed(hex, under2, a) {
      if (a >= 1) return hex;
      var x = parseInt(hex.slice(1), 16), y = parseInt(under2.slice(1), 16), o = "#";
      [16, 8, 0].forEach(function(k) {
        var v = Math.round((x >> k & 255) * a + (y >> k & 255) * (1 - a));
        o += (v < 16 ? "0" : "") + v.toString(16);
      });
      return o.toUpperCase();
    }
    function inkOn(K, col, P) {
      var hx = C().ink(col, P) || K.ink;
      return K.dark && hx && !C().legible(hx, K.dark) ? ask.white : hx;
    }
    var OVER = /* @__PURE__ */ new WeakMap();
    function overDark(f) {
      var x = OVER.get(f);
      if (!x) OVER.set(f, x = C().reface([{ f: f }], true)[0].f);
      return x;
    }
    function draws(s, r, c, o) {
      var g = isGroup(r) ? r : null, w = g ? null : merged(s, r, c), V = values(s), S = styleOf(V), L = columns(s), P = o.P, I = C().ink, gr = o.ground, p0 = o.plan, i = o.line != null && !(w && w[0] !== r) ? o.line : r;
      if (w) {
        r = w[0];
        c = w[1];
      }
      var q = { rows: p0 ? p0.rows : void 0, plan: p0, late: o.late }, skip = o.heads && r === 0 && V.head === void 0, t = skip ? { part: "", bold: false, f: look(s, r, c) } : tone(s, r, c, q), j = L.indexOf(c), cell1 = g ? subcell(s, g, c, q.rows, o.late) : cell(s, r, c);
      var hue = function(x) {
        var hx = x ? I(x[0], P) : "";
        return hx ? { c: hx, a: x[1] / 100, k: x[0] } : null;
      };
      var f = t.f ? o.dark ? overDark(t.f) : t.f : {}, p = t.part, sp = S[p] || {}, cv = t.cv, on = cv && cv.on, tok = cv && cv.col || "brand", cc = cv ? I(tok, P) || P.brand || P.strong || "" : "", hand = I(f.fill, P), h2 = hand ? I(f.fill2, P) : "", fill = null;
      if (hand) fill = { c: hand, a: 1, k: f.fill };
      else if (f.fill !== "none") fill = (cc && cv.k === "scale" && cv.v !== null ? { c: cc, a: cv.hi > cv.lo ? 0.08 + 0.52 * (cv.v - cv.lo) / (cv.hi - cv.lo) : 0.34, k: tok } : null) || hue(sp.fill) || (p !== "head" && V.band && i % 2 === 1 ? hue(S.band) : null) || (p !== "head" && V.bcol && j % 2 === 1 ? hue(S.bcol) : null) || hue(S.body);
      if (cc && on === true && !hand && f.fill !== "none") fill = { c: cc, a: 0.24, k: tok };
      var g1 = fill ? mixed(fill.c, gr, fill.a) : gr, g2 = h2 || "", Y = C().lum, dk = (g2 ? (Y(g1) + Y(g2)) / 2 : Y(g1)) < 0.2 ? g2 ? { a: g1, b: g2 } : { a: g1 } : null, want = I(f.c, P) || (f.fill == null ? I(sp.c, P) : "") || P.dark || "";
      var K = { part: p, fill: fill, fill2: h2 ? { c: h2, a: 1, k: f.fill2 } : null, ink: dk && want && !C().legible(want, dk) ? ask.white : want, bold: t.bold, dark: dk };
      if (cc && cv.k === "bars" && cv.v !== null) K.bar = { c: cc, a: 0.42, v: cv.big > 0 ? Math.abs(cv.v) / cv.big : 0, k: tok };
      if (cc && on === true) K.lit = cv.k;
      else if (cc && on && (cv.k === "icons" || cv.k === "goal")) {
        var lv = on.lv === "up" ? "ok" : on.lv === "down" ? "bad" : "warn";
        K.icon = Object.assign({}, on, { c: I(lv, P) || P.strong || P.dark || "", k: lv });
      } else if (cc && on) K.spark = Object.assign({}, on, { c: cc, k: tok });
      var says2 = g ? gsaid(s, g, c, cell1, o) : tells(s, r, c, { rows: q.rows, sign: o.sign, late: o.late });
      if (skip && says2.tick != null) {
        delete says2.tick;
        says2.t = shows(s, r, c);
      }
      return { says: says2, K: K, bg: [g1, g2], f: f, runs: cell1.runs, num: cell1.r === "v" || !!says2.total || p === "head" && !o.late && standsRight(s, c, p0), line: ruled(s, r, c, w, p, S, o) };
    }
    function standsRight(s, c, p) {
      if (!holds(s, "r", { c: c }) && (!(p && p.groups) || p.open.some(function(r) {
        see(1);
        return shows(s, r, c) !== "";
      }))) return false;
      var z = values(s).total && s.n > 1 ? cell(s, s.n - 1, c) : null;
      var o = facts(s, c, p ? p.groups ? p : p.rows : void 0).role();
      return !o.no && !(z && z.t && z.r !== "v") && (o.v || !!z && z.r === "v");
    }
    function ruled(s, r, c, w, p, S, o) {
      var g = isGroup(r), L = columns(s), r1 = w ? w[0] + w[2] - 1 : r, c1 = w ? w[1] + w[3] - 1 : c, up = o.up !== void 0 && !(w && w[2] > 1) ? o.up : r > 0 ? r - 1 : null, down = o.down !== void 0 && !(w && w[2] > 1) ? o.down : r1 + 1 < s.n ? r1 + 1 : null, P = o.P;
      var no = function(x) {
        return isGroup(x) ? null : x;
      }, E = edges(s, g ? null : r, c, { up: no(up), down: no(down) }), E2 = c1 > c || r1 > r ? edges(s, r1, c, { up: null, down: no(down) }) : E, E3 = c1 > c ? edges(s, r, c1, { up: null, down: null }) : E;
      var part = function(x) {
        if (x == null) return "";
        if (isGroup(x)) return "g";
        var m = merged(s, x, c), v = m ? val(s, m[0], m[1]) : val(s, x, c);
        return partOf(s, values(s), m ? m[0] : x, m ? m[1] : c, typeof v === "string" ? "" : v.r, [L[0], L[L.length - 1]]);
      };
      var rule = function(x) {
        var hx = x ? C().ink(x[0], P) : "";
        return hx ? { c: hx, a: x[1] / 100, w: x[2], d: "solid" } : null;
      }, mine = function(e) {
        if (e === 0 || e === null) return null;
        var hx = e ? C().ink(e.c, P) : "";
        return hx ? { c: hx, a: 1, w: e.w != null ? e.w : 1, d: e.d || "solid" } : void 0;
      };
      var pick = function(e, fn) {
        var x = mine(e);
        return x !== void 0 ? x : o.hand ? void 0 : fn() || null;
      }, H = S.head || {}, Z = S.total || {};
      return {
        t: pick(E.t, function() {
          return up === null ? rule(S.top) : part(up) === "head" && rule(H.under) || p === "total" && rule(Z.over) || rule(S.h);
        }),
        b: pick(E2.b, function() {
          return down === null ? rule(S.foot) : p === "head" && rule(H.under) || part(down) === "total" && rule(Z.over) || rule(S.h);
        }),
        l: pick(E.l, function() {
          return rule(c === L[0] ? S.side : S.v);
        }),
        r: pick(E3.r, function() {
          return rule(c1 >= L[L.length - 1] ? S.side : S.v);
        })
      };
    }
    function needs(s, c, p) {
      var V = values(s), x = V.cv && ruleAt(V.cv, c), list = p ? p.rows : void 0, cv = p && p.groups ? p.open : list, out = [], L, j, F2;
      if (!(x || V.total || p && p.groups || holds(s, "r", { c: c }))) return out;
      if (x || p && p.groups || V.total && !p) out.push([c, "all", p && p.groups ? void 0 : cv]);
      if (V.total && p) out.push([c, "all", list]);
      if (x) {
        if (p && p.groups) out.push([c, "all", cv]);
        if (x.k === "top") out.push([c, "figs", cv]);
        if (x.k === "dup") out.push([c, "many", cv]);
      }
      if (V.head && holds(s, "r", { c: c })) out.push([c, "role", cv]);
      if (x && x.k === "spark" && x.f == null) for (L = columns(s), j = L.indexOf(c) - 1; j >= 0; j--) {
        out.push([L[j], "all", cv]);
        if (unread(s, out[out.length - 1])) break;
        if (!figd(s, L[j], p && p.groups ? p : list)) break;
      }
      return out;
    }
    function unread(s, q) {
      var n2 = 0;
      pieces(s, q[2]).forEach(function(p) {
        var e = bandOfFacts(s, p[0], q[0], p[1], p[2], p[3], p[4]);
        if (e && e[q[1]] === void 0) n2 += p[2] - p[1] + 1;
      });
      return n2;
    }
    function owed(s, c, p) {
      return needs(s, c, p).reduce(function(n2, q) {
        return n2 + unread(s, q);
      }, 0);
    }
    function warm(s, c, p, most) {
      var did = 0;
      for (var l = needs(s, c, p), i = 0; i < l.length; i++) for (var q = l[i], ps = pieces(s, q[2]), k = 0; k < ps.length; k++) {
        var x = ps[k], e = bandOfFacts(s, x[0], q[0], x[1], x[2], x[3], x[4]);
        if (!e || e[q[1]] !== void 0) continue;
        inBand(s, x[0], q[0], x[1], x[2], q[1], x[3], x[4]);
        did += x[2] - x[1] + 1;
        if (did >= most) return false;
      }
      return did ? !owed(s, c, p) : true;
    }
    var TIES = /* @__PURE__ */ new WeakMap(), DEEPEST = 7, TIED = { r: [], c: [], deep: [0, 0] };
    function tieTidy(l) {
      var out = [], on = [], last2, q, i;
      l = l.slice().sort(function(a, b) {
        return a[0] - b[0] || b[1] - a[1];
      });
      see(l.length);
      for (i = 0; i < l.length; i++) {
        q = [l[i][0], l[i][1], l[i][2] ? 1 : 0, 0];
        last2 = null;
        while (on.length && on[on.length - 1][1] < q[0]) last2 = on.pop();
        if (on.length && (q[1] > on[on.length - 1][1] || q[0] === on[on.length - 1][0] && q[1] === on[on.length - 1][1])) continue;
        if (last2 && last2[1] === q[0] - 1) {
          last2[1] = q[1];
          last2[2] = last2[2] && q[2] ? 1 : 0;
          on.push(last2);
          continue;
        }
        if (on.length >= DEEPEST) continue;
        q[3] = on.length + 1;
        on.push(q);
        out.push(q);
      }
      return out;
    }
    function tieGo(l, t) {
      return t.rows ? tieTidy(l.map(function(q) {
        var x = reach(t.rows, q[0], q[1]);
        return x && [x[0], x[1], q[2]];
      }).filter(Boolean)) : l;
    }
    function tieRun(at2) {
      var best = null, i, a = 0;
      at2.sort(function(x, y) {
        return x - y;
      });
      for (i = 1; i <= at2.length; i++) if (i === at2.length || at2[i] !== at2[i - 1] + 1) {
        if (!best || i - a > best[1] - best[0] + 1) best = [at2[a], at2[i - 1]];
        a = i;
      }
      return best;
    }
    function tiesOf(s) {
      if (!s.og) return TIED;
      var had = TIES.get(s);
      if (had) return had;
      var at2 = {}, r, c, deep = function(l) {
        return l.reduce(function(m, q) {
          return Math.max(m, q[3]);
        }, 0);
      }, B = [1, s.n - 1];
      r = s.og.r ? tieTidy(through(s, s.og.r, tieGo).l.map(function(q) {
        return [Math.max(q[0], B[0]), Math.min(q[1], B[1]), q[2]];
      }).filter(function(q) {
        return q[0] <= q[1];
      })) : [];
      if (s.og.c) s.co.forEach(function(x, j) {
        at2[x] = j;
      });
      c = s.og.c ? tieTidy(s.og.c.map(function(q) {
        var x = tieRun(q[0].map(function(id) {
          return at2[id];
        }).filter(function(j) {
          return j !== void 0;
        }));
        return x && [x[0], x[1], q[1]];
      }).filter(Boolean)) : [];
      had = { r: r, c: c, deep: [deep(r), deep(c)] };
      TIES.set(s, had);
      return had;
    }
    function tiePut(s, r, c) {
      var R = r && r.length ? { l: r.map(function(q) {
        return [q[0], q[1], q[2]];
      }), g: s.tr.length } : null, L = c && c.length ? c.map(function(q) {
        return [s.co.slice(q[0], q[1] + 1), q[2]];
      }) : null;
      SHEET.hit = false;
      return next(s, { og: R || L ? { r: R, c: L } : null });
    }
    function tieKeep(s) {
      var T = tiesOf(s), o = {}, cut = function(q) {
        return q[2] ? [q[0], q[1], 1] : [q[0], q[1]];
      };
      if (T.r.length) o.r = T.r.map(cut);
      if (T.c.length) o.c = s.og.c.map(function(q) {
        var l = q[0].map(function(id) {
          return s.co.indexOf(id);
        }).filter(function(j) {
          return j >= 0;
        }).sort(function(a, b) {
          return a - b;
        });
        return q[1] ? [l, 1] : [l];
      }).filter(function(q) {
        return q[0].length;
      });
      return o;
    }
    function tieRead(s, o) {
      var ok = function(q) {
        return Array.isArray(q) && q[0] % 1 === 0 && q[1] % 1 === 0 && q[0] >= 1 && q[0] <= q[1] && q[1] < s.n;
      }, r = tieTidy((Array.isArray(o.r) ? o.r : []).slice(0, 2e4).filter(ok));
      var c = (Array.isArray(o.c) ? o.c : []).slice(0, 2e3).filter(function(q) {
        return Array.isArray(q) && Array.isArray(q[0]);
      }).map(function(q) {
        return [q[0].filter(function(j) {
          return j % 1 === 0 && j >= 0 && j < s.m;
        }).map(function(j) {
          return s.co[j];
        }), q[1] ? 1 : 0];
      }).filter(function(q) {
        return q[0].length;
      });
      return r.length || c.length ? next(s, { og: { r: r.length ? { l: r, g: s.tr.length } : null, c: c.length ? c : null } }) : s;
    }
    function tieLines(s, a) {
      var col = a.what === "col", B = col ? [0, s.m] : body(s, 1), l = boxes0(s, a.box).map(function(b) {
        return col ? [b.c0, b.c1] : [Math.max(b.r0, B[0]), Math.min(b.r1, B[1] - 1)];
      }).filter(function(q) {
        return q[0] <= q[1];
      }).sort(function(x, y) {
        return x[0] - y[0];
      }), out = [];
      l.forEach(function(q) {
        var z = out[out.length - 1];
        if (z && q[0] <= z[1] + 1) z[1] = Math.max(z[1], q[1]);
        else out.push(q.slice());
      });
      return out;
    }
    function whyTie(s, a) {
      var col = a.what === "col", l = tieLines(s, a), T = tiesOf(s)[col ? "c" : "r"], i, j, q;
      if (!l.length) return SAY.tieNone;
      if (!col && values(s).gb) return SAY.tieBy;
      if (col && l[0][0] === 0 && l[0][1] === s.m - 1) return SAY.keep;
      for (i = 0; i < l.length; i++) {
        for (j = 0; j < T.length; j++) {
          q = T[j];
          if (q[0] === l[i][0] && q[1] === l[i][1]) return SAY.tieSame;
          if (q[0] <= l[i][1] && q[1] >= l[i][0] && !(q[0] <= l[i][0] && q[1] >= l[i][1]) && !(q[0] >= l[i][0] && q[1] <= l[i][1])) return SAY.tieCross;
        }
        if (merges(s).some(function(m) {
          var x = m[col ? 1 : 0], y = x + m[col ? 3 : 2] - 1;
          see(1);
          return x <= l[i][1] && y >= l[i][0] && (x < l[i][0] || y > l[i][1]);
        })) return SAY.tieMerged;
        var over1 = T.filter(function(q2) {
          return q2[0] <= l[i][0] && q2[1] >= l[i][1];
        }).length, in1 = T.reduce(function(m, q2) {
          return q2[0] >= l[i][0] && q2[1] <= l[i][1] ? Math.max(m, q2[3] - over1) : m;
        }, 0);
        if (over1 + in1 >= DEEPEST) return SAY.tieDeep;
      }
      return "";
    }
    function tie(s, a) {
      if (whyTie(s, a)) return s;
      var T = tiesOf(s), col = a.what === "col", l = tieTidy(T[col ? "c" : "r"].concat(tieLines(s, a)));
      return tiePut(s, col ? T.r : l, col ? l : T.c);
    }
    function tiesIn(s, a) {
      var T = tiesOf(s)[a.what === "col" ? "c" : "r"], out = [];
      if (a.all) return T;
      if (T.length) tieLines(s, a).forEach(function(l) {
        var round = T.filter(function(q2) {
          return q2[0] <= l[0] && q2[1] >= l[1];
        }), q = round[round.length - 1];
        if (q) {
          if (out.indexOf(q) < 0) out.push(q);
          return;
        }
        var end = -1;
        T.forEach(function(q2) {
          if (q2[0] > end && q2[0] <= l[1] && q2[1] >= l[0] && (q2[0] >= l[0] || q2[1] <= l[1])) {
            if (out.indexOf(q2) < 0) out.push(q2);
            end = q2[1];
          }
        });
      });
      return out;
    }
    function untie(s, a) {
      var T = tiesOf(s), col = a.what === "col", go = tiesIn(s, a), l = tieTidy(T[col ? "c" : "r"].filter(function(q) {
        return go.indexOf(q) < 0;
      }));
      return go.length ? tiePut(s, col ? T.r : l, col ? l : T.c) : s;
    }
    function leaves(s, q) {
      var H = values(s).hc || [];
      for (var j = 0; j < s.m; j++) if ((j < q[0] || j > q[1]) && H.indexOf(j) < 0) return true;
      return false;
    }
    function whyFold(s, a) {
      return a.shut && a.at && a.what === "col" && !leaves(s, a.at) ? SAY.tieAll : "";
    }
    function fold(s, a) {
      var T = tiesOf(s), any = false, box2 = a.box ? boxes0(s, a.box) : null, turn = function(l, col) {
        if (a.what && a.what === "col" !== col) return l;
        return l.map(function(q) {
          var on = a.at ? q[0] === a.at[0] && q[1] === a.at[1] : box2 ? box2.some(function(b) {
            return col ? b.c0 <= q[1] && b.c1 >= q[0] : b.r0 <= q[1] && b.r1 >= q[0];
          }) : true, f = !on ? q[2] : a.level ? q[3] >= a.level ? 1 : 0 : a.shut ? 1 : 0;
          if (col && f && !leaves(s, q)) f = q[2];
          if (f === q[2]) return q;
          any = true;
          return [q[0], q[1], f, q[3]];
        });
      }, r = turn(T.r, false), c = turn(T.c, true);
      return any ? tiePut(s, r, c) : s;
    }
    function tieMoved(s, to, what, a, b, at2, P) {
      var T = tiesOf(s), col = what === "col", go = function(q) {
        var x = q[0], y = q[1], i;
        if (a <= x && b >= y) return [went(P, x), went(P, y), q[2]];
        if (a >= x && b <= y && at2 >= x && at2 <= y + 1) return [x, y, q[2]];
        if (at2 > x && at2 <= y) {
          var n0 = b < x || a > y ? b - a + 1 : 0;
          return n0 ? [went(P, x), went(P, y), q[2]] : [Math.min(went(P, a < x ? b + 1 : x), went(P, a)), Math.max(went(P, b > y ? a - 1 : y), went(P, b)), q[2]];
        }
        while (x >= a && x <= b) x++;
        while (y >= a && y <= b) y--;
        return x > y ? null : [went(P, x), went(P, y), q[2]];
      }, l = tieTidy(T[col ? "c" : "r"].map(go).filter(Boolean)), h0 = SHEET.hit;
      to = tiePut(to, col ? T.r : l, col ? l : T.c);
      SHEET.hit = h0;
      return to;
    }
    function tieGrown(s, to, at2, n2) {
      var h0 = SHEET.hit, T = tiesOf(s), c = tieTidy(T.c.map(function(q) {
        return at2 > q[0] && at2 <= q[1] ? [q[0], q[1] + n2, q[2]] : at2 <= q[0] ? [q[0] + n2, q[1] + n2, q[2]] : q;
      })), r = s.og.r;
      to = tiePut(to, null, c);
      SHEET.hit = h0;
      return next(to, { og: { r: r, c: to.og && to.og.c } });
    }
    function shutRows(s) {
      var out = [], end = -1;
      tiesOf(s).r.forEach(function(q) {
        if (q[2] && q[0] > end) {
          out.push(q);
          end = q[1];
        }
      });
      return out.length ? out : null;
    }
    function shutCols(s) {
      var o = {};
      tiesOf(s).c.forEach(function(q) {
        if (q[2]) for (var c = q[0]; c <= q[1]; c++) o[c] = 1;
      });
      return o;
    }
    function tiesAt(s, col, i) {
      return tiesOf(s)[col ? "c" : "r"].filter(function(q) {
        return q[0] <= i && q[1] >= i;
      });
    }
    function unfolds(s, r, c) {
      var l = [], go = function(col, i) {
        tiesAt(s, col, i).forEach(function(q) {
          if (q[2]) l.push({ k: "fold", what: col ? "col" : "row", at: [q[0], q[1]], shut: 0 });
        });
      };
      if (s.og) {
        go(false, r);
        go(true, c);
      }
      return l;
    }
    function folded(s) {
      var T = tiesOf(s);
      return { r: T.r.map(function(q) {
        return q[2];
      }), c: (s.og && s.og.c ? s.og.c : []).map(function(q) {
        return [q[0].slice(), q[1]];
      }) };
    }
    var SHUTS = /* @__PURE__ */ new WeakMap();
    SHEET.AWAY = function(s) {
      if (!s.og || !s.og.r) return null;
      var T = tiesOf(s), l = SHUTS.get(T);
      if (l === void 0) SHUTS.set(T, l = shutRows(s) && shutRows(s).map(function(q) {
        return [q[0], q[1]];
      }));
      return l;
    };
    function stepTo(s, what, a, b, down) {
      var col = what === "col", N = col ? s.m : s.n, T = tiesOf(s)[col ? "c" : "r"].filter(function(q2) {
        return q2[2];
      }), H = {}, i = down ? b + 1 : a - 1, q, round = function(i2) {
        return T.filter(function(q2) {
          return q2[0] <= i2 && q2[1] >= i2 && !(q2[0] <= a && q2[1] >= b);
        })[0];
      };
      if (col) (values(s).hc || []).forEach(function(x) {
        H[x] = 1;
      });
      if (i < 0 || i >= N) return -1;
      if (q = round(i)) return down ? q[1] + 1 : q[0];
      while (i >= 0 && i < N && (col ? H[i] : leftOut(s, i) === 2) && !round(i)) i += down ? 1 : -1;
      if (i < 0 || i >= N) return down ? N : col ? 0 : 1;
      if (q = round(i)) return down ? q[1] + 1 : q[0];
      return down ? i + 1 : i;
    }
    function tiesLaid(s, from, c1) {
      var r = from.og && from.og.r ? tiesOf(from).r : [], c = c1 || from.og && from.og.c || null;
      return r.length || c && c.length ? next(s, { og: { r: r.length ? { l: r.map(function(q) {
        return [q[0], q[1], q[2]];
      }), g: s.tr.length } : null, c: c && c.length ? c : null } }) : s.og ? next(s, { og: null }) : s;
    }
    Object.assign(ACTS, { tie: tie, untie: untie, fold: fold });
    Object.assign(hung, { ties: tiesOf, outs: function(s) {
      var V = values(s);
      return !!(V.hr && V.hr.length) || !!SHEET.AWAY(s) || !!(V.fr && V.fl);
    }, tiesLaid: tiesLaid, stepTo: stepTo, unfolds: unfolds, folded: folded, tiesKept: function(s) {
      return s.og ? tieKeep(s) : null;
    } });
    Object.assign(hung, { plan: plan, merged: merged, framed: function(s, b) {
      return boxes0(s, b, 1);
    }, asTable: asTable, columns: columns, draws: draws, owed: owed, warm: warm, inkOn: inkOn, mixed: mixed });
    function reading(slots, make1) {
      var P = Object.create(Array.prototype), own = function(o, slot, v) {
        Object.defineProperty(o, slot, { value: v, writable: true, enumerable: true, configurable: true });
        return v;
      };
      slots.forEach(function(slot) {
        Object.defineProperty(P, slot, { enumerable: true, configurable: true, get: function() {
          return own(this, slot, make1(this, slot));
        }, set: function(v) {
          own(this, slot, v);
        } });
      });
      return P;
    }
    function bandsOf(n2, P, wide2) {
      var out = [], at2, c;
      for (at2 = 0; at2 < n2; at2 += BAND) {
        c = Object.create(P);
        Object.defineProperty(c, "length", { value: wide2, writable: true });
        c.from = at2;
        c.many = Math.min(BAND, n2 - at2);
        out.push({ n: c.many, c: c });
      }
      see(out.length);
      return out;
    }
    function plainly(R, from, n2, m, bands) {
      var at2 = function(slot, r) {
        var row = from ? from[r] < 0 ? null : R[from[r]] : R[r], v = row && slot < row.length ? row[slot] : "";
        return words(v);
      };
      bandsOf(n2, reading(places(m), function(c, slot) {
        var a = new Array(c.many), i, any = false;
        for (i = 0; i < c.many; i++) if ((a[i] = at2(slot, c.from + i)) !== "") any = true;
        see(c.many);
        return any ? a : void 0;
      }), m).forEach(function(b) {
        bands.push(b);
      });
      return at2;
    }
    function lazy(o) {
      var n2 = whole(o.n, 1, ANY), m = whole(o.m, 1, ANY), P = reading(places(m), function(c, slot) {
        var a = new Array(c.many), most = C().LIMITS.long, up = c.from ? 0 : 1, l = o.run && c.many > up ? o.run(slot, c.from + up, c.many - up) : null, i, v;
        for (i = 0; i < c.many; i++) {
          v = l && i >= up ? l[i - up] : o.at(slot, c.from + i);
          a[i] = typeof v === "string" && v.length <= most ? v : words(v);
        }
        see(c.many);
        return a;
      });
      var s = make({ m: m, bands: bandsOf(n2, P, m), co: places(m), free: m, cw: noughts(m), rh: {}, ct: counts(m), mg: null, hr: null, tv: null, wr: null, tr: [] });
      if (o.own) s.ro = o.own;
      if (o.tg) s.tg = String(o.tg);
      if (o.way) s.way = o.way;
      if (o.nf) {
        s.wr = {};
        Object.keys(o.nf).forEach(function(slot) {
          var q = TR().nfOf(o.nf[slot]);
          if (q) s.wr[slot] = { nf: q };
        });
        if (!Object.keys(s.wr).length) s.wr = null;
      }
      if (o.whose) s.own = String(o.whose);
      if (o.all) s.all = 1;
      SRC.set(s.bands, function(slot, r) {
        return words(o.at(slot, r));
      });
      return s;
    }
    function plus(s, k, at2) {
      if (!k) return s;
      var ro = Object.assign({}, s.ro), co = s.co.slice(), i, wide2 = s.free + k, was = SRC.get(s.bands), old = places(s.free);
      for (i = 0; i < k; i++) {
        co.push(s.free + i);
        ro[s.free + i] = 1;
      }
      var P = reading(places(wide2), function(c, slot) {
        if (slot < s.free) return c.was[slot];
        var a = new Array(c.many), i2;
        for (i2 = 0; i2 < c.many; i2++) a[i2] = words(at2(slot - s.free, c.from + i2));
        see(c.many);
        return a;
      });
      var bands = bandsOf0(s, P, wide2);
      see(old.length);
      var to = next(s, { m: s.m + k, co: co, free: wide2, cw: s.cw.concat(noughts(k)), ct: wider(s.ct, k), bands: bands, ro: ro });
      if (was) SRC.set(bands, function(slot, r) {
        return slot < s.free ? was(slot, r) : words(at2(slot - s.free, r));
      });
      return to;
    }
    function bandsOf0(s, P, wide2) {
      return s.bands.map(function(b, k) {
        var c = Object.create(P);
        Object.defineProperty(c, "length", { value: wide2, writable: true });
        c.from = s.at[k];
        c.many = b.n;
        c.was = b.c;
        return Object.assign({}, b, { c: c });
      });
    }
    function less(s) {
      if (!s.ro) return s;
      var c, m = s.m, to = s, own = function(x) {
        return !!s.ro[x];
      }, last1 = function(l) {
        return l.filter(function(x) {
          return !own(x);
        }).concat(l.filter(own));
      };
      if (s.ko) {
        to = settled(s, last1(s.ko));
        m -= s.co.filter(own).length;
        var co = last1(s.co).slice(0, m), ko = last1(s.ko).slice(0, m);
        c = whereTo(co, s.co);
        to = next(to, { m: m, co: co, ko: koOf(ko, co), cw: c.map(function(x) {
          return s.cw[x];
        }), tr: has(s) || s.mg ? to.tr.concat([{ look: 1, rows: null, cols: runsTo(whereTo(s.co, last1(s.co))), n: s.n, m: s.m }]) : to.tr });
        delete to.ro;
        return to;
      }
      for (c = m - 1; c >= 0; c--) if (to.ro[to.co[c]]) {
        m--;
        if (c < m) {
          var y = move(to, { what: "col", from: c, to: c, at: m + 1 });
          if (y === to) {
            to = remove(to, { what: "col", from: c, to: c });
          } else to = y;
        }
      }
      to = next(to, { m: m, co: to.co.slice(0, m), cw: to.cw.slice(0, m) });
      delete to.ro;
      return to;
    }
    function picked(s, rows2, all) {
      s = shown(s);
      var high = !!s.mg && tall(s), n2 = rows2.length + 1, src = SRC.get(s.bands), kinds1 = s.ct.map(function(x, i) {
        return i && i < 6 ? x : noughts(x.length);
      }), rich1 = s.ct.some(function(x) {
        return x.some(Boolean);
      }), k = places(s.free);
      var one = function(slot, r) {
        if (src && !rich1) return src(slot, r);
        var j = bandOf(s, r), hs1 = s.bands[j].h && s.bands[j].h[slot];
        if (src && !(hs1 && hs1.some(Boolean))) return src(slot, r);
        var a = s.bands[j].c[slot], v = a ? a[r - s.at[j]] : "";
        if (typeof v === "string" || typeof v.fm !== "string") return v;
        var c2 = at2[slot], q = full(s, r, c2), y = { t: q.t };
        if (v.f !== void 0) y.f = v.f;
        if (v.nf !== void 0) y.nf = v.nf;
        if (v.bd !== void 0) y.bd = v.bd;
        if (v.r) y.r = v.r;
        return kept(y);
      }, at2 = {};
      s.co.forEach(function(slot, c2) {
        at2[slot] = c2;
      });
      var P = reading(k, function(c2, slot) {
        if (at2[slot] === void 0) return void 0;
        var a = new Array(c2.many), i, r;
        for (i = 0; i < c2.many; i++) {
          r = c2.from + i;
          a[i] = part(slot, r ? rows2[r - 1] : 0);
        }
        see(c2.many);
        return a;
      });
      var part = !high ? one : function(slot, r) {
        var w = under(s, r, at2[slot]), v;
        if (!w || w[2] < 2 || w[0] === r && w[1] === at2[slot]) return one(slot, r);
        w = s.own ? says1(s, r, at2[slot]) : null;
        if (!w) return "";
        v = one(slot, w[0]);
        return typeof v === "string" || v.bd === void 0 ? v : kept(Object.assign({}, v, { bd: void 0 }));
      };
      var bands = bandsOf(n2, P, s.free), tv = null, rh = {}, mg = null, where = null, hs = Object.keys(s.rh), M = merges(s).filter(function(q) {
        return q[2] === 1;
      });
      if (hs.length || M.length) {
        where = /* @__PURE__ */ new Map([[0, 0]]);
        rows2.forEach(function(r, i) {
          where.set(r, i + 1);
        });
        see(rows2.length);
        hs.forEach(function(r) {
          if (where.has(+r)) rh[where.get(+r)] = s.rh[r];
        });
        M = M.filter(function(q) {
          return where.has(q[0]);
        }).map(function(q) {
          return [where.get(q[0]), q[1], 1, q[3]];
        }).sort(inOrder);
        if (M.length) mg = { l: M, g: 0 };
      }
      var foot = footRow(s) > 0 && rows2[rows2.length - 1] === s.n - 1;
      if (s.tv) {
        tv = Object.assign({}, s.tv);
        (all ? ["gb"] : ["fr", "fl", "gb", "fzr"].concat(foot ? [] : "total")).forEach(function(x) {
          delete tv[x];
        });
        if (!Object.keys(tv).length) tv = null;
      }
      var to = make({ m: s.m, bands: bands, co: s.co, free: s.free, cw: s.cw, rh: rh, ct: kinds1, mg: mg, hr: null, tv: tv, wr: s.wr, tr: [] });
      if (s.og && s.og.c) to.og = { r: null, c: s.og.c };
      if (rich1) bands.forEach(function(b) {
        b.h = [];
        kinds1[0].forEach(function(x, slot) {
          var any = kinds1.map(function(y) {
            return y[slot] ? 1 : 0;
          });
          if (any.some(Boolean)) b.h[slot] = any;
        });
      });
      if (s.own) to.own = s.own;
      if (s.all) to.all = 1;
      if (s.said) to.said = s.said;
      if (s.sums0) to.sums0 = 1;
      if (s.sums1) to.sums1 = 1;
      if (s.own && typeof addsUp === "function") addsTo(s, to, rows2);
      if (s.tg) to.tg = s.tg;
      if (s.low) to.low = s.low;
      if (s.lead) to.lead = 1;
      if (s.rd) to.rd = 1;
      if (s.mv) to.mv = s.mv;
      if (s.ro) to.ro = s.ro;
      if (s.way) to.way = s.way;
      if (s.ra) to.ra = s.ra;
      if (all) {
        to.lk = s.lk;
        to.mo = s.mo;
        to.pkd = 1;
        outsOf(s, to, rows2);
      }
      var z = footRow(to), B, c, g, f;
      if (z < 1) return to;
      B = body(s, 1);
      if (!all && z - 1 >= B[1] - B[0]) return to;
      for (g = open(to), c = 0; c < to.m; c++) if (f = footOver(s, s.n - 1, c, to.n)) set(g, z, c, typed(z > 1 ? f : /\(1,|\)\//.test(f) ? "" : "0", wears(val(to, z, c)), to));
      return done(g);
    }
    function outsOf(s, to, rows2) {
      var H = s.hr ? through(s, s.hr, hiddenGo).l : null, h = {};
      if (H) {
        H.forEach(function(r) {
          h[r] = 1;
        });
        to.hr = { l: rows2.map(function(r, i) {
          return h[r] ? i + 1 : 0;
        }).filter(Boolean), g: 0 };
      }
      if (!s.bands.some(function(b) {
        return b.x;
      })) return;
      var x = new Uint8Array(s.n);
      s.bands.forEach(function(b, k) {
        if (b.x) x.set(b.x, s.at[k]);
      });
      see(rows2.length);
      to.bands.forEach(function(b, k) {
        var y = new Uint8Array(b.n), any = 0, i, r;
        for (i = 0; i < b.n; i++) {
          r = to.at[k] + i;
          if (r && x[rows2[r - 1]]) any = y[i] = 1;
        }
        if (any) b.x = y;
      });
    }
    var GROW = ask.GROW;
    function keyed(t, r, z, name) {
      var T = F().lex(t), out = "=", at2 = 1, i, a, b, w, no = "";
      if (!T) return { why: GROW.bad };
      var one = function(x) {
        return x.r === r && !x.ar ? "" : x.r === r - 1 && !x.ar && r > 0 ? "<" : null;
      }, put = function(c2, how) {
        var k = name(c2);
        if (k == null) {
          no = no || GROW.none;
          return "";
        }
        return "{" + k + how + "}";
      };
      for (i = 0; i < T.length && !no; i++) {
        a = T[i];
        if (a.k === "far" || a.k === "sheet") return { why: GROW.far };
        if (a.k !== "ref") continue;
        out += t.slice(at2, a.a);
        b = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref" ? T[i + 2] : null;
        if (!b) {
          w = one(a);
          if (w === null) return { why: GROW.one };
          out += put(a.c, w);
          at2 = a.b;
          continue;
        }
        var lo = a.r <= b.r ? a : b, hi = lo === a ? b : a, c0 = Math.min(a.c, b.c), c1 = Math.max(a.c, b.c), l = [], c;
        w = lo.r <= 1 && hi.r === r && lo.ar && !hi.ar ? "^" : lo.r <= 1 && hi.r >= z && (z > 1 || lo.ar) ? ":" : lo.r === hi.r ? one(lo) : null;
        if (w === null || lo.r === hi.r && w !== ":" && w !== "^" && one(hi) !== w) return { why: GROW.one };
        for (c = c0; c <= c1; c++) l.push(put(c, w));
        out += l.join(",");
        at2 = b.b;
        i += 2;
      }
      return no ? { why: no } : { t: out + t.slice(at2) };
    }
    var KEYED = /"(?:[^"]|"")*"|\{([^{}<:^]+)([<:^]?)\}/g;
    function unkeyed(t, z, at2) {
      var gone = false, o = String(t).replace(KEYED, function(m, k, how) {
        if (!k) return m;
        var c = at2(k), A = F().colAZ;
        if (!(c >= 0)) {
          gone = true;
          return m;
        }
        c = A(c);
        return how === "<" ? c + "1" : how === ":" ? "$" + c + "$2:$" + c + "$" + (z + 1) : how === "^" ? "$" + c + "$2:" + c + "2" : c + "2";
      });
      return gone ? null : o;
    }
    function keysOf(t) {
      var l = [];
      String(t).replace(KEYED, function(m, k) {
        if (k && l.indexOf(k) < 0) l.push(k);
        return m;
      });
      return l;
    }
    function lastOf(s) {
      return body(s, 1)[1] - 1;
    }
    function first1(s, slot) {
      var c = s.co.indexOf(slot), v = c < 0 || s.n < 2 ? "" : val(s, 1, c);
      return isFm(v) ? fmSeen(s, v) : "";
    }
    function firstFa(s, slot) {
      var c = s.co.indexOf(slot), v = c < 0 || s.n < 2 ? "" : val(s, 1, c);
      return isFm(v) && v.fa ? 1 : void 0;
    }
    function takes(s, slot) {
      return !!(s.mk && s.mk[slot] || s.mo && s.mo[slot] && (s.mo[slot].fm || s.mo[slot].turn));
    }
    function turned(s, slot) {
      var o = Object.assign({}, s.mo);
      o[slot] = Object.assign({ fm: "", of: [] }, o[slot], { turn: 1 });
      return next(s, { mo: o });
    }
    var RECKONS = { ROUND: 1, ROUNDUP: 1, ROUNDDOWN: 1, TRUNC: 1, INT: 1, ABS: 1, SIGN: 1, SQRT: 1, POWER: 1, MOD: 1, CEILING: 1, FLOOR: 1, MROUND: 1 }, GUARDS = /* @__PURE__ */ new Map();
    var LESS = /* @__PURE__ */ new WeakMap();
    function whyless(s, r, c) {
      var slot = s.co[c], q = s.mo[slot], L, z = lastOf(s);
      if (!q || !q.by || s.pkd || s.mk && s.mk[slot] || r > z) return null;
      L = LESS.get(s);
      if (!L) LESS.set(s, L = {});
      if (L[slot] === void 0) L[slot] = guarded(unkeyed(q.by, z, function(k) {
        return (s.ko || s.co).indexOf(+k.slice(1));
      }) || "") || null;
      return L[slot] ? { t: "", fm: L[slot], sh: [r - 1, 0], fa: q.fa } : null;
    }
    function rekeyed(t, at2) {
      var gone = false, o = String(t || "").replace(KEYED, function(m, k, how) {
        if (!k) return m;
        k = at2(k);
        if (k == null) gone = true;
        return "{" + k + how + "}";
      });
      return gone ? "" : o;
    }
    function guarded(t) {
      var had = GUARDS.get(t), T, i, a, b, deep = [], shut = 0, refs = [], no = false;
      if (had !== void 0) return had;
      T = F().lex(t) || [];
      for (i = 0; i < T.length; i++) {
        a = T[i];
        b = T[i - 1];
        if (a.k === "op" && a.v === "(") {
          deep.push(b && b.k === "id" && !RECKONS[String(b.v).toUpperCase()] ? 1 : 0);
          shut += deep[deep.length - 1];
        } else if (a.k === "op" && a.v === ")") shut -= deep.pop() || 0;
        if (shut) continue;
        if (a.k === "op" && /^([<>=&]|<=|>=|<>)$/.test(a.v)) no = true;
        if (a.k === "ref" && !a.ar && !(T[i + 1] && T[i + 1].v === ":") && !(b && b.v === ":")) {
          b = t.slice(a.a, a.b) + '=""';
          if (refs.indexOf(b) < 0) refs.push(b);
        }
      }
      a = no || !refs.length ? t : "=IF(" + (refs.length > 1 ? "OR(" + refs.join(",") + ")" : refs[0]) + ',"",' + t.replace(/^\s*=/, "") + ")";
      if (GUARDS.size > 500) GUARDS.clear();
      GUARDS.set(t, a);
      return a;
    }
    function called(t) {
      var K = "\\{([^{}<:^]+)\\}", m = new RegExp("^=" + K + "([-+*/])(?:" + K + "|\\(?(-?\\d+(?:\\.\\d+)?%?)\\)?)$").exec(t), l;
      if (m) return [{ "+": "$1 plus $2", "-": "$1 minus $2", "*": "$1 times $2", "/": "$1 divided by $2" }[m[2]], { k: m[1] }, m[3] ? { k: m[3] } : { n: m[4] }];
      m = new RegExp("^=" + K + "/SUM\\(\\{([^{}<:^]+):\\}\\)$").exec(t);
      if (m && m[1] === m[2]) return ["Share of $1", { k: m[1] }];
      m = /^=SUM\(\{([^{}<:^]+)\^\}\)$/.exec(t);
      if (m) return ["Running total of $1", { k: m[1] }];
      l = keysOf(t);
      return l.length > 1 ? ["From $1 and $2", { k: l[0] }, { k: l[1] }] : l.length ? ["From $1", { k: l[0] }] : ["Calculation"];
    }
    function freeName(n0, on, most) {
      var cut = function(z) {
        if (n0.length <= z) return n0;
        var i = n0.slice(0, z + 1).lastIndexOf(" ");
        return n0.slice(0, i > z / 2 ? i : z).trim();
      }, n2 = cut(most), k = 1, x;
      while (on(n2)) {
        x = " " + ++k;
        n2 = cut(most - x.length) + x;
      }
      return n2;
    }
    function grows(s, a) {
      var own = 0, l, c, x, k, p;
      if (!s.lk) return null;
      if (a.k === "insert" && a.what === "col") {
        if (s.gn) return s.gn;
        for (k in s.ro || {}) if (s.co.indexOf(+k) >= 0) own++;
        return own + whole(a.n == null ? 1 : a.n, 1, ANY) > 12 ? GROW.full : "";
      }
      if (a.k === "delete" && a.what === "col") {
        p = span(s, a);
        for (c = p[0]; c <= p[1]; c++) if (!s.mk || s.mk[s.co[c]] !== 1) return null;
        return "";
      }
      if (a.k !== "put" && a.k !== "edit") return null;
      if (a.name) return null;
      l = a.k === "put" ? [{ r0: a.at[0], c0: a.at[1], c1: a.at[1] }] : boxes0(s, a.box);
      for (k = 0; k < l.length; k++) for (c = l[k].c0; c <= l[k].c1; c++) if (!takes(s, s.co[c])) return null;
      if (a.t == null) return "";
      x = l[0];
      if (!x.r0) return a.k === "put" ? "" : GROW.only;
      if (!/^\s*=./.test(a.t)) return GROW.only;
      var slot = s.co[x.c0], q = keyed(F().home(String(a.t).trim()), x.r0, lastOf(s), function(c2) {
        return c2 < s.m ? "s" + s.co[c2] : null;
      });
      if (q.why) return q.why;
      if (F().wide(F().home(String(a.t).trim()))) {
        p = calc(s).trial(F().home(String(a.t).trim()), x.r0, x.c0);
        if (p.box || p.no) return GROW.fills;
      }
      var todo = keysOf(q.t), had = {};
      while (todo.length) {
        k = todo.pop();
        if (k === "s" + slot) return GROW.self;
        if (had[k]) continue;
        had[k] = 1;
        k = +k.slice(1);
        todo = todo.concat(s.mk && s.mk[k] ? (function(t) {
          return t ? keysOf(keyed(t, 1, lastOf(s), function(c2) {
            return "s" + s.co[c2];
          }).t || "") : [];
        })(first1(s, k)) : s.mo && s.mo[k] ? s.mo[k].of.map(function(y) {
          return "s" + y;
        }) : []);
      }
      return "";
    }
    function gained(s, a) {
      var mk = Object.assign({}, s.mk), ro = Object.assign({}, s.ro), nm = Object.assign({}, s.nm), to, i, l, z = lastOf(s), t, b, slot = a.k === "put" && a.at[0] ? s.co[a.at[1]] : a.k === "edit" ? s.co[boxes0(s, a.box)[0].c0] : -1;
      if (slot >= 0) mk[slot] = mk[slot] || 2;
      b = next(s, { lk: "", ro: null, mk: mk });
      carry1(s, b);
      var free = function(sh, n0, c) {
        return freeName(n0, function(n2) {
          for (var j = 0; j < sh.m; j++) if (j !== c && String(shows(sh, 0, j)).trim().toLowerCase() === n2.toLowerCase()) return true;
          return false;
        }, 40);
      };
      if (a.k === "insert") {
        to = act(b, a);
        var had = {};
        b.co.forEach(function(x) {
          had[x] = 1;
        });
        l = [];
        to.co.forEach(function(x, c) {
          if (!had[x]) {
            mk[x] = ro[x] = 1;
            l.push(c);
          }
        });
        l.forEach(function(c) {
          var n2 = nm[to.co[c]] = free(to, a.word || "New column", c);
          to = act(to, { k: "put", at: [0, c], t: n2 });
        });
      } else if (a.k === "delete") {
        to = act(b, a);
        Object.keys(mk).forEach(function(x) {
          if (to.co.indexOf(+x) < 0) {
            delete mk[x];
            delete ro[x];
          }
        });
      } else {
        l = a.k === "put" ? [{ r0: a.at[0], c0: a.at[1], c1: a.at[1] }] : boxes0(s, a.box);
        if (!l[0].r0) to = act(b, a);
        else {
          t = F().shift(F().home(String(a.t).trim()), 1 - l[0].r0, 0);
          i = keyed(t, 1, z, function(c) {
            return "s" + s.co[c];
          }).t || "";
          if (/\{[^{}"]*[:^]\}/.test(i)) t = unkeyed(i, z, function(k) {
            return s.co.indexOf(+k.slice(1));
          }) || t;
          i = void 0;
          var bare2 = values(b).fl ? next(b, { tv: Object.assign({}, b.tv) }) : null;
          if (bare2) {
            delete bare2.tv.fl;
            carry1(b, bare2);
          }
          to = act(bare2 || b, { k: "edit", box: { r0: 1, r1: z, c0: l[0].c0, c1: l[0].c0 }, t: t });
          if (bare2) {
            i = next(to, { tv: b.tv });
            carry1(to, i);
            to = i;
            i = void 0;
          }
          for (var on1 = {}, more1 = !!(s.mo && s.mo[slot]), k1; more1; ) {
            on1[slot] = 1;
            more1 = false;
            for (k1 in s.mo) if (!on1[k1] && s.mo[k1].by && s.co.indexOf(+k1) >= 0 && s.mo[k1].of.some(function(y) {
              return on1[y];
            })) {
              on1[k1] = 1;
              more1 = true;
              if (mk[k1]) continue;
              mk[k1] = 2;
              i = s.co.indexOf(+k1);
              var by1 = unkeyed(s.mo[k1].by, z, function(y) {
                return s.co.indexOf(+y.slice(1));
              });
              if (!by1) continue;
              var tv1 = to.tv, bare1 = tv1 && tv1.fl ? next(to, { tv: Object.assign({}, tv1) }) : null;
              if (bare1) {
                delete bare1.tv.fl;
                carry1(to, bare1);
              }
              to = act(bare1 || to, { k: "edit", box: { r0: 1, r1: z, c0: i, c1: i }, t: by1, asis: !s.mo[k1].fa });
              if (bare1) {
                by1 = next(to, { tv: tv1 });
                carry1(to, by1);
                to = by1;
              }
            }
          }
          i = void 0;
          if (mk[slot] === 1 && nm[slot] !== void 0 && String(shows(to, 0, l[0].c0)) === nm[slot]) {
            i = called(keyed(t, 1, z, function(c) {
              return "s" + s.co[c];
            }).t || "");
            var W = i.slice(1).map(function(q) {
              return q.n || String(shows(to, 0, s.co.indexOf(+q.k.slice(1))));
            });
            i = (a.say ? a.say(i[0]) : i[0]).replace(/\$([12])/g, function(m, k) {
              return W[k - 1];
            }).replace(/\s+/g, " ").trim();
            nm[slot] = free(to, i, l[0].c0);
            i = void 0;
            to = act(to, { k: "put", at: [0, l[0].c0], t: nm[slot] });
          }
        }
      }
      for (i in mk) if (mk[i]) break;
      t = next(to, { lk: s.lk, mk: i === void 0 || !Object.keys(mk).length ? null : mk, nm: nm, ro: Object.keys(ro).length ? ro : null });
      carry1(to, t);
      return divSaid(t);
    }
    function divSaid(s) {
      var z = footRow(s), g = null, hits = [], c, t, two, was, to;
      if (z < 2) return s;
      for (c = 0; c < s.m; c++) {
        if (!(s.ro && s.ro[s.co[c]] || s.mk && s.mk[s.co[c]])) continue;
        two = dividedIn(s, c);
        was = divAt(s, z, c);
        if (!two && !was) continue;
        t = String(raw(s, z, c)).trim();
        if (two && !was && t && !TR().footOf(t, c, 1, z - 1)) continue;
        to = two ? divSay(two, z - 1) : "=SUBTOTAL(" + (averaged(s, c) ? 1 : 9) + "," + F().addr(1, c) + ":" + F().addr(z - 1, c) + ")";
        if (to === t) continue;
        g = g || open(s);
        set(g, z, c, typed(to, wears(val(s, z, c)), s));
        hits.push({ r0: z, r1: z, c0: c, c1: c });
      }
      if (!g) return s;
      to = done(g);
      SHEET.hit = hits;
      carry2(s, to);
      return to;
    }
    function carry1(s, to) {
      thrown(s, to, true);
      var K = CALC.get(s);
      if (K) {
        CALC.delete(s);
        K.src(source(to));
        CALC.set(to, K);
      }
    }
    function growing(s) {
      return Object.keys(s.mk || {}).map(Number).filter(function(x) {
        return s.co.indexOf(x) >= 0;
      }).sort(function(a, b) {
        return a - b;
      }).map(function(x) {
        return { slot: x, was: s.mk[x] === 2, name: String(shows(s, 0, s.co.indexOf(x))).replace(/\s+/g, " ").trim(), t: first1(s, x), fa: firstFa(s, x) };
      });
    }
    function owned(s, mo, gn, gt) {
      return next(s, { mo: mo, gn: gn === void 0 ? s.gn || "" : gn || "", gt: gt === void 0 ? s.gt || 0 : gt ? 1 : 0 });
    }
    function onMade(s, a) {
      var l = a.box ? boxes0(s, a.box) : a.what === "col" && a.from != null ? [{ c0: Math.min(a.from, a.to == null ? a.from : a.to), c1: Math.max(a.from, a.to == null ? a.from : a.to) }] : [], c, i;
      for (i = 0; i < l.length; i++) for (c = l[i].c0; c <= l[i].c1; c++) if (!takes(s, s.co[c])) return false;
      return l.length > 0;
    }
    function lineup(s, c, down) {
      var a = { by: Array.isArray(c) ? c : [{ c: c, down: !!down }], head: 1, look: 1 }, no = s.mk ? GROW.line : whySort(s, a);
      if (no) return no;
      var B = body(s, 1), rows2 = [], r;
      for (r = B[0]; r < B[1]; r++) rows2.push(r);
      rows2 = ordered(s, rows2, a.by);
      for (r = B[1]; r < s.n; r++) rows2.push(r);
      return rows2;
    }
    function overCols(s) {
      return fillsOf(s).length ? lying(s).filter(function(q) {
        return q[3] > 1;
      }) : [];
    }
    function together(s, co) {
      var link = {}, out = [], L = overCols(s), at2 = {};
      if (!L.length) return co;
      L.forEach(function(q) {
        for (var c = q[1] + 1; c < q[1] + q[3]; c++) link[c] = 1;
      });
      s.co.forEach(function(slot, c) {
        at2[slot] = c;
      });
      co.forEach(function(x) {
        var c = at2[x];
        if (link[c]) return;
        do
          out.push(s.co[c]);
        while (link[++c]);
      });
      return out;
    }
    function tornBy(s, a) {
      var p = a.k === "insert" ? null : span(s, a), at2 = whole(a.at, 0, s.m), k = a.k, q;
      if (k === "move" && at2 >= p[0] && at2 <= p[1] + 1) return "";
      q = overCols(s).filter(function(y) {
        var c = y[1], z = c + y[3] - 1, on = p && p[0] <= z && p[1] >= c;
        return k === "delete" ? on && p[0] > c : on ? p[0] > c || p[1] < z : at2 > c && at2 <= z;
      })[0];
      return q ? liesSaid(k === "insert" ? SAY.liesPut : k === "delete" ? SAY.lies : SAY.liesMove, q) : "";
    }
    function lookLaid(s, o) {
      o = o || {};
      var at2 = {}, had = {}, cw = o.cw || {}, hide = {}, P, tv = s.tv, n2 = 0;
      s.co.forEach(function(slot, c) {
        at2[slot] = c;
      });
      var co = (o.order || []).filter(function(x) {
        if (at2[x] === void 0 || had[x]) return false;
        had[x] = 1;
        return true;
      });
      co = co.concat(s.co.filter(function(x) {
        return !had[x];
      }));
      if (co.some(function(x, c) {
        return x !== s.co[c];
      })) co = together(s, co);
      var moved2 = co.some(function(x, c) {
        return x !== s.co[c];
      });
      if (moved2) P = co.map(function(x, c) {
        return [at2[x], at2[x], c - at2[x]];
      }).sort(inOrder);
      (o.hide || []).forEach(function(x) {
        if (at2[x] !== void 0 && !hide[x]) {
          hide[x] = 1;
          n2++;
        }
      });
      if (n2) {
        (tv && tv.hc || []).forEach(function(x) {
          hide[x] = 1;
        });
        tv = Object.assign({}, tv, { hc: co.filter(function(x) {
          return hide[x];
        }) });
      }
      see(co.length);
      return next(s, { co: co, ko: koOf(s.ko || s.co, co), cw: co.map(function(x) {
        return cw[x] > 0 ? inches(cw[x]) : s.cw[at2[x]];
      }), tv: tv, tr: moved2 ? trOf(s, null, P, true) : s.tr, mv: moved2 ? s.mv | 2 : s.mv });
    }
    function stays(s, was) {
      return s.mv & 2 && was.every(function(x, c) {
        return s.co[c] === x;
      }) ? next(s, { mv: s.mv & 1 }) : s;
    }
    var ELSE = { hr: 1, hc: 1, fzc: 1, dv: 1, kd: 1, gb: 1 };
    function byName(tb, name) {
      var o = {};
      Object.keys(tb).forEach(function(k) {
        o[k] = k === "cv" || k === "fl" ? tb[k].map(function(r) {
          var c = name(r.c), f = r.f === void 0 || k === "fl" ? void 0 : name(r.f), x = Object.assign({}, r, { c: c });
          if (r.f !== void 0 && k === "cv") {
            if (f === void 0) delete x.f;
            else x.f = f;
          }
          return c === void 0 ? null : x;
        }).filter(Boolean) : tb[k];
      });
      return o;
    }
    function worns(s, key) {
      var o = {}, V = values(s), tb = {}, of = { wear: {}, top: {}, end: {} }, put1 = function(k, c2, w) {
        of[k][key(s.co[c2])] = w;
      };
      for (var c = 0; c < s.m; c++) {
        var W = wornBy(s, s.co[c]), a = eff("", W), t = eff(val(s, 0, c), W), z = s.lk && s.n > 2 ? eff(val(s, s.n - 1, c), W) : a;
        if (W !== BARE) put1("wear", c, a);
        if (!same(t, a)) put1("top", c, t);
        if (!same(z, a)) put1("end", c, z);
      }
      Object.keys(of).forEach(function(k) {
        if (Object.keys(of[k]).length) o[k] = of[k];
      });
      Object.keys(V).forEach(function(k) {
        if (!ELSE[k]) tb[k] = V[k];
      });
      tb = byName(tb, function(c2) {
        return s.co[c2] === void 0 ? void 0 : key(s.co[c2]);
      });
      if (Object.keys(tb).length) o.tb = tb;
      if (s.rh[0] || s.ra) o.high = [s.rh[0] || 0, s.ra || 0];
      see(s.m);
      return o;
    }
    function wearing(s, l, slot, kind2) {
      l = l || {};
      var at2 = {}, was = s.lk, src, wr, g, tv, on = function(k) {
        var x = slot(k);
        return at2[x] === void 0 ? void 0 : x;
      };
      if (!(l.wear || l.top || l.end || l.tb || l.high)) return s;
      s.co.forEach(function(x, c) {
        at2[x] = c;
      });
      s = next(s, { lk: was || "-" });
      if (l.high) s = next(s, { rh: l.high[0] ? Object.assign({}, s.rh, { 0: l.high[0] }) : s.rh, ra: l.high[1] || 0 });
      if (l.tb) {
        tv = byName(l.tb, on);
        if (s.tv && s.tv.total) tv.total = 1;
        else delete tv.total;
        Object.keys(ELSE).forEach(function(k) {
          if (s.tv && s.tv[k] !== void 0) tv[k] = s.tv[k];
        });
        if (tv.fl && !tv.fl.length) {
          delete tv.fl;
          if (tv.fr === 2) delete tv.fr;
        }
        s = next(s, { tv: Object.keys(tv).length ? tv : null });
      }
      if (l.wear) {
        wr = Object.assign({}, s.wr);
        Object.keys(l.wear).forEach(function(k) {
          var x = on(k), nf;
          if (x === void 0) return;
          nf = wr[x] && wr[x].nf;
          wr[x] = eff(l.wear[k], BARE);
          if (nf && !wr[x].nf) wr[x].nf = nf;
        });
        s = next(s, { wr: Object.keys(wr).length ? wr : null });
      }
      if (s.tv && s.tv.fl) s = marked(s);
      if (l.tb && l.tb.total) s = byTotal(s, 1, s.co.map(function(x) {
        return kind2 ? kind2(x) : "";
      }));
      src = SRC.get(s.bands);
      g = open(s);
      [["top", 0], ["end", s.n - 1]].forEach(function(q) {
        Object.keys(l[q[0]] || {}).forEach(function(k) {
          var x = on(k), v;
          if (x === void 0 || q[1] === 0 && q[0] === "end") return;
          v = val(s, q[1], at2[x]);
          v = clad(v, l[q[0]][k].nf ? l[q[0]][k] : Object.assign({}, l[q[0]][k], { nf: wornBy(s, x).nf }), wornBy(s, x));
          if (!same(v, val(s, q[1], at2[x]))) set(g, q[1], at2[x], v);
        });
      });
      s = done(g);
      if (src) SRC.set(s.bands, src);
      return next(s, { lk: was });
    }
    function wornKept(l, has2) {
      var o = {}, ks = [], at2 = {}, tb = l && l.tb, ok = function(k) {
        return k.length <= 120 && (!has2 || has2(k));
      }, num = function(k) {
        k = String(k);
        if (!ok(k)) return void 0;
        if (at2["k" + k] === void 0) {
          at2["k" + k] = ks.length;
          ks.push(k);
        }
        return at2["k" + k];
      };
      ["wear", "top", "end"].forEach(function(n2) {
        var q = l && l[n2], x = {};
        if (!q || typeof q !== "object") return;
        Object.keys(q).slice(0, 2e3).forEach(function(k) {
          if (!ok(k) || !q[k] || typeof q[k] !== "object") return;
          var w = eff(TR().cellOf(Object.assign({}, q[k], { t: "" }), ANYS), BARE);
          if (n2 !== "wear" || Object.keys(w).length) x[k] = w;
        });
        if (Object.keys(x).length) o[n2] = x;
      });
      if (tb && typeof tb === "object") {
        tb = Object.assign({}, tb);
        ["cv", "fl"].forEach(function(k) {
          if (!Array.isArray(tb[k])) delete tb[k];
          else tb[k] = tb[k].filter(function(r) {
            return r && typeof r === "object" && r.c != null;
          }).slice(0, 2e3);
        });
        Object.keys(ELSE).forEach(function(k) {
          delete tb[k];
        });
        delete tb.cw;
        delete tb.rh;
        tb = byName(tb, num);
        tb = byName(TR().tkeys(tb, {}, ANY, ks.length, ANYS), function(c) {
          return ks[c];
        });
        if (Object.keys(tb).length) o.tb = tb;
      }
      if (l && Array.isArray(l.high)) {
        var h = [inches(l.high[0]), inches(l.high[1])];
        if (h[0] || h[1]) o.high = h;
      }
      return o;
    }
    function asFile(s, way) {
      return next(s, { way: way });
    }
    function sameRows(a, b) {
      return a.bands === b.bands;
    }
    function sameColumn(a, b, slot) {
      return a.bands.length === b.bands.length && a.bands.every(function(x, k) {
        see(1);
        var y = b.bands[k];
        return x === y || x.n === y.n && x.x === y.x && x.c[slot] === y.c[slot];
      });
    }
    function isOwn(s, c) {
      return !!s.ro && !!s.ro[s.co[c]];
    }
    Object.assign(hung, { rekeyed: rekeyed, waysKnown: waysSaid, powered: powered, freeName: freeName, guarded: guarded, turned: turned, grows: grows, gained: gained, growing: growing, owned: owned, takes: function(s, c) {
      return !!s.lk && takes(s, s.co[c]);
    }, keyed: keyed, unkeyed: unkeyed, keysOf: keysOf, looks: looks, worns: worns, wearing: wearing, wornKept: wornKept, lazy: lazy, plus: plus, less: less, picked: picked, lineup: lineup, laid: lookLaid, otherwise: otherwise, keptAs: function(s) {
      return s.ko || null;
    }, tornBy: tornBy, stays: stays, isOwn: isOwn, asFile: asFile, namesIn: figured1, aparts: aparts, joins: joins, saysAt: says1, sameRows: sameRows, sameColumn: sameColumn, reads: reads, figured: figured, asFigures: asFigures });
    function stands(s, r, c) {
      var v = val(s, r, c);
      return (typeof v === "string" ? v !== "" : typeof v.fm === "string" || v.t !== "") || !TWIN.has(s) && !!lies(s, r, c);
    }
    function jump(s, r, c, dr, dc) {
      var d = dr || dc, len = dr ? s.n : s.m, i = dr ? r : c, on = function(x) {
        see(1);
        return dr ? stands(s, x, c) : stands(s, r, x);
      }, room = function() {
        return i + d >= 0 && i + d < len;
      };
      if (!room()) return [r, c];
      if (on(i) && on(i + d)) {
        i += d;
        while (room() && on(i + d)) i += d;
      } else {
        i += d;
        while (room() && !on(i)) i += d;
      }
      return dr ? [i, c] : [r, i];
    }
    function block(s, r, c) {
      var b = { r0: r, r1: r, c0: c, c1: c }, grew = true;
      var any = function(r0, r1, c0, c1) {
        r0 = Math.max(0, r0);
        r1 = Math.min(s.n - 1, r1);
        c0 = Math.max(0, c0);
        c1 = Math.min(s.m - 1, c1);
        for (var i = r0; i <= r1; i++) for (var j = c0; j <= c1; j++) {
          see(1);
          if (stands(s, i, j)) return true;
        }
        return false;
      };
      while (grew) {
        grew = false;
        while (b.r1 + 1 < s.n && any(b.r1 + 1, b.r1 + 1, b.c0 - 1, b.c1 + 1)) {
          b.r1++;
          grew = true;
        }
        while (b.r0 > 0 && any(b.r0 - 1, b.r0 - 1, b.c0 - 1, b.c1 + 1)) {
          b.r0--;
          grew = true;
        }
        while (b.c1 + 1 < s.m && any(b.r0 - 1, b.r1 + 1, b.c1 + 1, b.c1 + 1)) {
          b.c1++;
          grew = true;
        }
        while (b.c0 > 0 && any(b.r0 - 1, b.r1 + 1, b.c0 - 1, b.c0 - 1)) {
          b.c0--;
          grew = true;
        }
      }
      return b;
    }
    function last(s) {
      s = shown(s);
      var r = 0, c, k, i, j;
      for (k = s.bands.length - 1; k >= 0 && !r; k--) for (j = 0; j < s.m; j++) {
        if (!s.bands[k].c[s.co[j]]) continue;
        for (i = s.at[k] + s.bands[k].n - 1; i > r && i >= s.at[k]; i--) {
          see(1);
          if (stands(s, i, j)) {
            r = i;
            break;
          }
        }
      }
      for (c = s.m - 1; c > 0; c--) for (k = 0; k < s.bands.length; k++) {
        if (!s.bands[k].c[s.co[c]]) continue;
        for (i = s.at[k]; i < s.at[k] + s.bands[k].n; i++) {
          see(1);
          if (stands(s, i, c)) return [r, c];
        }
      }
      return [r, 0];
    }
    function beside(s, b) {
      if (b.r1 + 1 >= s.n) return b.r1;
      var side = function(c, by) {
        while (c >= 0 && c < s.m && !stands(s, b.r1, c)) c += by;
        return c < 0 || c >= s.m || !stands(s, b.r1 + 1, c) ? b.r1 : jump(s, b.r1, c, 1, 0)[0];
      }, l = side(b.c0 - 1, -1);
      return l > b.r1 ? l : side(b.c1 + 1, 1);
    }
    var TOTALS = { sum: ["SUM", 9], avg: ["AVERAGE", 1], count: ["COUNT", 2], max: ["MAX", 4], min: ["MIN", 5] };
    function summed(s, q, fn) {
      var T = TOTALS[fn] || TOTALS.sum, K = runs(s), A = F().addr, acts = [], took = [], at2 = null, why2 = "", row1 = false, col1 = false, pre = [], heads = q.head || values(s).head ? 1 : 0;
      var tot = s.own && heads && !s.lk && !q.free ? [] : null;
      var fig = function(r2, c2) {
        see(1);
        if (r2 < heads || c2 < 0 || !stands(s, r2, c2)) return false;
        var q2 = cell(s, r2, c2);
        return !!TR().tfig({ t: q2.fm === void 0 ? q2.t : shows(s, r2, c2), nf: q2.nf });
      }, free = function(r2, c2) {
        return r2 >= s.n || c2 >= s.m || !stands(s, r2, c2);
      };
      var said2 = function(b, over3) {
        var t = A(b.r0, b.c0) + ":" + A(b.r1, b.c1);
        return K && !over3 ? "=SUBTOTAL(" + T[1] + "," + t + ")" : "=" + T[0] + "(" + t + ")";
      };
      var lay = function(to, b, over3) {
        if (to.c0 >= s.m) col1 = true;
        if (tot && !over3) {
          if (!tot.some(function(x) {
            return x.c === to.c0;
          })) tot.push({ c: to.c0, like: [b.r1, b.c1] });
          return;
        }
        for (var r2 = to.r0; r2 <= to.r1; r2++) if (!free(r2, to.c0)) {
          why2 = SAY.stands;
          return;
        }
        if (to.r1 >= s.n) row1 = true;
        var nf = fn === "count" ? null : cell(s, b.r1, b.c1).nf, box1 = { r0: to.r0, r1: to.r1, c0: to.c0, c1: to.c0 };
        acts.push({ k: "edit", box: box1, t: said2(b, over3) });
        if (nf && nf.k !== "date" && !(to.r0 < s.n && to.c0 < s.m && cell(s, to.r0, to.c0).nf)) acts.push({ k: "nf", box: box1, nf: nf });
        took.push(over3 ? { r0: to.r0, r1: to.r1, c0: b.c0, c1: b.c1 } : b);
        if (!at2) at2 = [to.r0, to.c0];
      };
      var own = function(r2, c2, across) {
        var v = val(s, r2, c2), L = typeof v !== "string" && typeof v.fm === "string" ? (F().lex(fmSeen(s, v)) || []).filter(function(t) {
          return t.k === "ref";
        }) : [];
        return L.length > 0 && L.every(function(t) {
          return across ? t.r === r2 : t.c === c2 && t.r < r2;
        });
      };
      var footAll = function() {
        var z = footRow(s), z0, zt, n0 = acts.length;
        if (z > 0) {
          zt = z;
          z0 = z - 1;
        } else if (footWhole(s, zt = last(s)[0])) {
          z0 = zt - 1;
          if (zt < s.n - 1) pre.push({ k: "delete", what: "row", from: zt + 1, to: s.n - 1 });
          pre.push({ k: "set", v: { total: 1 } });
        } else {
          z0 = last(s)[0];
          zt = z0 + 1;
          if (z0 === s.n - 1) pre.push({ k: "insert", what: "row", at: s.n });
          else if (z0 < s.n - 2) pre.push({ k: "delete", what: "row", from: z0 + 2, to: s.n - 1 });
          pre.push({ k: "set", v: { total: 1 } });
        }
        if (z0 < heads) {
          why2 = SAY.noFigures;
          pre = [];
          return;
        }
        tot.forEach(function(x) {
          if (why2) return;
          var j = x.c, rng = A(heads, j) + ":" + A(z0, j), nf = fn === "count" || !x.like || x.like[1] >= s.m ? null : cell(s, x.like[0], x.like[1]).nf, box1 = { r0: zt, r1: zt, c0: j, c1: j };
          if (zt < s.n && j < s.m && stands(s, zt, j)) {
            if (!own(zt, j)) why2 = SAY.stands;
            else if (!at2) at2 = [zt, j];
            return;
          }
          acts.push(Object.assign({ k: "put", at: [zt, j], t: K ? "=SUBTOTAL(" + T[1] + "," + rng + ")" : "=" + T[0] + "(" + rng + ")" }, j < s.m && isOwn(s, j) ? { own: 1 } : {}));
          if (nf && nf.k !== "date" && !(zt < s.n && j < s.m && cell(s, zt, j).nf)) acts.push({ k: "nf", box: box1, nf: nf });
          took.push({ r0: heads, r1: z0, c0: j, c1: j });
          if (!at2) at2 = [zt, j];
        });
        if (!why2 && acts.length === n0 && !pre.length) why2 = SAY.summed;
      };
      var ends = function() {
        if (tot && tot.length && !why2) footAll();
        if (why2 || !(acts.length + pre.length)) return { why: why2 || SAY.noFigures };
        if (col1) acts.unshift({ k: "insert", what: "col", at: s.m, n: 1 });
        if (row1) acts.unshift({ k: "insert", what: "row", at: s.n, n: 1 });
        return { acts: pre.concat(acts), at: at2, took: took };
      };
      var bs = boxesOf(s, q.box), b0 = bs[0], one = bs.length === 1 && (b0.r0 === b0.r1 && b0.c0 === b0.c1 || s.mg && !!merged(s, b0.r0, b0.c0) && same(merged(s, b0.r0, b0.c0), [b0.r0, b0.c0, b0.r1 - b0.r0 + 1, b0.c1 - b0.c0 + 1]));
      if (one) {
        var r = b0.r0, c = b0.c0, u = r - 1, l = c - 1;
        if (!free(r, c)) return { why: SAY.inHand };
        if (tot && r > heads && (r === footRow(s) || r > last(s)[0])) {
          for (u = r - 1; u >= heads && u > r - 5e3 && !fig(u, c); ) u--;
          if (u >= heads && u > r - 5e3) {
            tot.push({ c: c, like: [u, c] });
            return ends();
          }
          u = r - 1;
        }
        while (fig(u, c)) u--;
        while (fig(r, l)) l--;
        var over2 = r - 1 - u, left = c - 1 - l;
        if (!over2 && !left) return { why: SAY.noFigures };
        if (left && (!over2 || over2 === 1 && left > 1 || own(r - 1, c, true))) lay({ r0: r, r1: r, c0: c }, { r0: r, r1: r, c0: l + 1, c1: c - 1 }, true);
        else lay({ r0: r, r1: r, c0: c }, { r0: u + 1, r1: r - 1, c0: c, c1: c });
        return ends();
      }
      bs.forEach(function(b) {
        if (why2) return;
        var cols2 = b.r0 === 0 && b.r1 === s.n - 1 && s.n > 1, rows2 = b.c0 === 0 && b.c1 === s.m - 1 && s.m > 1, r1 = b.r1, c1 = b.c1, i, j, a, z;
        var bareRow = function(r2) {
          for (var c2 = b.c0; c2 <= b.c1; c2++) {
            see(1);
            if (stands(s, r2, c2)) return false;
          }
          return true;
        }, bareCol = function(c2) {
          for (var r2 = b.r0; r2 <= r1; r2++) {
            see(1);
            if (stands(s, r2, c2)) return false;
          }
          return true;
        };
        if (cols2) while (r1 > 0 && bareRow(r1)) r1--;
        if (rows2) while (c1 > 0 && bareCol(c1)) c1--;
        var foot = !cols2 && r1 > b.r0 && bareRow(r1), edge = !rows2 && c1 > b.c0 && bareCol(c1), tr = foot ? r1 : r1 + 1, tc = edge ? c1 : c1 + 1, side = b.r0 === tr - 1 || edge || rows2 && !cols2, down = b.r0 !== tr - 1 && !(rows2 && !cols2), top = -1, low = -1;
        if (side) for (i = b.r0; i < tr; i++) {
          for (j = b.c0; j < tc && !fig(i, j); ) j++;
          if (j >= tc) continue;
          for (a = i; i + 1 < tr && fig(i + 1, j); ) i++;
          lay({ r0: a, r1: i, c0: tc }, { r0: a, r1: a, c0: j, c1: tc - 1 }, true);
          if (top < 0) top = a;
          low = i;
        }
        if (down) for (j = b.c0; j < tc + (edge && top >= 0 ? 1 : 0); j++) {
          if (edge && j === tc) {
            a = top;
            z = low;
          } else {
            for (a = b.r0; a < tr && !fig(a, j); ) a++;
            if (a >= tr) continue;
            for (z = tr - 1; !fig(z, j); ) z--;
          }
          if (own(z, j)) {
            why2 = SAY.summed;
            return;
          }
          lay({ r0: tr, r1: tr, c0: j }, { r0: a, r1: z, c0: j, c1: j });
        }
      });
      return ends();
    }
    function totalled(s, kind2, shown2, divs) {
      if (s.lk) {
        var dv = s.co.map(function(x, c2) {
          return dividedIn(s, c2);
        }), on = { k: "set", v: { total: 1 }, sums: s.co.map(function(x, c2) {
          return kind2(c2);
        }) };
        if (dv.some(Boolean)) on.divs = dv;
        return [on];
      }
      var z = last(s)[0], l = [], c, a, T, two, K = runs(s), A = F().addr, q, there = footWhole(s, z);
      if (there) {
        if (z < s.n - 1) l.push({ k: "delete", what: "row", from: z + 1, to: s.n - 1 });
        z--;
      } else if (z === s.n - 1) l.push({ k: "insert", what: "row", at: s.n });
      else if (z < s.n - 2) l.push({ k: "delete", what: "row", from: z + 2, to: s.n - 1 });
      l.push({ k: "set", v: { total: 1 } });
      if (z < 1) return l;
      for (c = 0; c < s.m; c++) {
        q = kind2(c);
        T = TOTALS[q];
        if (!T || q !== "sum" && q !== "avg" || there && stands(s, z + 1, c) && !(q === "sum" && addText(String(raw(s, z + 1, c)), z + 1, c) === "sum" && String(raw(s, z + 1, c)).replace(/\$/g, "").toUpperCase().indexOf(A(1, c) + ":" + A(z, c)) < 0)) continue;
        a = A(1, c) + ":" + A(z, c);
        l.push(Object.assign({ k: "put", at: [z + 1, c], t: q === "avg" && (two = divs ? divs[c] : dividedIn(s, c)) ? divSay(two, z) : K || shown2 ? "=SUBTOTAL(" + T[1] + "," + a + ")" : "=" + T[0] + "(" + a + ")" }, isOwn(s, c) ? { own: 1 } : {}));
      }
      return l;
    }
    function footText(s, c) {
      var z = footRow(s), A = z > 0 ? addsUp(s) : ADDNO, t, m, a, L = [], from = 1, two = z > 1 ? divAt(s, z, c) : null, B1, r1, bare1 = false;
      if (two) {
        for (r1 = 1; r1 < z && !bare1; r1++) bare1 = A.has(r1) || !divHeld(s, two, r1);
        if (!bare1) return "";
        a = function(x) {
          return F().addr(1, x) + ":" + F().addr(z - 1, x);
        };
        B1 = "," + a(c) + ',">-999999999999999")';
        return "=" + (two.n !== 1 ? F().numSay(two.n) + "*" : "") + "SUMIFS(" + a(two.a) + B1 + "/SUMIFS(" + a(two.b) + B1 + (two.m !== 1 ? "/" + F().numSay(two.m) : "");
      }
      if (!A.rows.length || !(t = footOver(s, z, c, s.n))) return "";
      m = /^=SUBTOTAL\((\d+),/.exec(t);
      a = F().colAZ(c);
      A.rows.concat([z]).forEach(function(r) {
        if (r > from) L.push(a + (from + 1) + ":" + a + r);
        from = r + 1;
      });
      if (!L.length || L.length > 30) return null;
      t = String(raw(s, z, c)).trim();
      return /^=\s*SUBTOTAL/i.test(t) ? "=SUBTOTAL(" + m[1] + "," + L.join(",") + ")" : "=" + /^=\s*([A-Z]+)/i.exec(t)[1].toUpperCase() + "(" + L.join(",") + ")";
    }
    function addsDone(s, kind2) {
      var S = addSums(s), H = addsUp(s).held, cols2 = {}, to = s, z;
      H.forEach(function(r) {
        if (addAlone(s, r, S[r])) return;
        S[r].forEach(function(c) {
          cols2[c] = 1;
          to = act(to, { k: "put", at: [r, c], t: "" });
        });
      });
      if (Object.keys(cols2).length) {
        if (footRow(to) < 0) totalled(to, kind2).forEach(function(a) {
          to = act(to, a);
        });
        z = footRow(to);
        Object.keys(cols2).forEach(function(c) {
          c = +c;
          if (z > 1 && !stands(to, z, c)) to = act(to, { k: "put", at: [z, c], t: (runs(to) ? "=SUBTOTAL(9," : "=SUM(") + F().addr(1, c) + ":" + F().addr(z - 1, c) + ")" });
        });
      }
      if (to === s) to = next(s, {});
      to.sums0 = to.sums1 = 0;
      return to;
    }
    function footOnly(s, z) {
      var c, t, any = false;
      if (z == null) z = s.n - 1;
      if (z < 2 || z >= s.n || values(s).total) return false;
      for (c = 0; c < s.m; c++) {
        t = String(raw(s, z, c)).trim();
        see(1);
        if (!t) continue;
        any = true;
        if (t.charAt(0) !== "=") {
          if (!/^((grand|sub)[\s-]?)?(totals?|totaux|totales|sum|somme|suma)\s*:?$/i.test(t)) return false;
          continue;
        }
        if (!/^=\s*(SUM|SUBTOTAL|AVERAGE|COUNT|COUNTA|MEDIAN|MIN|MAX)\s*\(/i.test(t) || !(t.match(/\$?[A-Z]{1,3}\$?\d+/gi) || [""]).every(function(x) {
          x = +(/\d+$/.exec(x) || [0])[0];
          return x > 0 && x <= z;
        })) return false;
      }
      return any;
    }
    function footWhole(s, z) {
      for (var c = 0, t; z > 1 && c < s.m; c++) {
        t = String(raw(s, z, c));
        if (addText(t, z, c) === "sum" && !/^[^A-Z]*[A-Z]+\s*\((?:\s*\d+\s*,)?\s*\$?[A-Z]+\$?[12]\b/i.test(t)) return false;
      }
      return footOnly(s, z);
    }
    function sumRow(s) {
      return s.own && footOnly(s) ? s.n - 1 : -1;
    }
    function foots(s) {
      var z = s.n - 1, c, t, some = false, sums = false;
      if (z < 1) return false;
      for (c = 0; c < s.m; c++) {
        t = String(raw(s, z, c)).trim();
        see(1);
        if (!t) continue;
        if (t.charAt(0) === "=") {
          some = true;
          if (/^=\s*(SUM|SUBTOTAL|AVERAGE|COUNT|COUNTA|MEDIAN|MIN|MAX)\s*\(/i.test(t) && (t.match(/\$?[A-Z]{1,3}\$?\d+/gi) || [""]).every(function(x) {
            x = +(/\d+$/.exec(x) || [0])[0];
            return x > 0 && x <= z;
          })) sums = true;
          continue;
        }
        if (TR().tnum(t)) return false;
        if (!/^((grand|sub)[\s-]?)?(totals?|totaux|totales|sum|somme|suma)\s*:?$/i.test(t)) some = true;
      }
      return sums || !some;
    }
    function kind(s, q) {
      var by = [].concat(q.sel).map(function(x) {
        return x.by;
      }), bs = boxesOf(s, q.box), b = bs[0], n2 = q.n, h = q.head || values(s).head ? 1 : 0, M;
      if (by[0] !== "cells" && by.every(function(x) {
        return x === by[0];
      })) return by[0];
      if (!n2) return "";
      var at2 = function(r, c) {
        see(1);
        var q2 = cell(s, r, c);
        return { t: q2.fm === void 0 ? q2.t : shows(s, r, c), nf: q2.nf };
      }, fig = function(r, c) {
        return r >= h && c >= 0 && !!TR().tfig(at2(r, c));
      }, day = function(r, c) {
        var x = at2(r, c);
        return r >= h && !!TR().tdate(x.t) && !(x.nf && x.nf.k === "text");
      };
      if (!n2.count) {
        M = merged(s, b.r0, b.c0);
        return bs.length === 1 && (b.r0 === b.r1 && b.c0 === b.c1 || M && same(M, [b.r0, b.c0, b.r1 - b.r0 + 1, b.c1 - b.c0 + 1])) && (fig(b.r0 - 1, b.c0) || fig(b.r0, b.c0 - 1)) ? "sum" : "empty";
      }
      if (h && bs.every(function(x) {
        return x.r1 === 0;
      })) return "words";
      if (n2.n * 2 >= n2.count) return "figures";
      return day(q.cur[0], q.cur[1]) || day(b.r1, b.c1) ? "days" : "words";
    }
    function lines(s, sel, what) {
      var a = what === "col" ? "c0" : "r0", z = what === "col" ? "c1" : "r1", out = [];
      [].concat(box(s, sel)).map(function(b) {
        return [b[a], b[z]];
      }).sort(inOrder).forEach(function(p) {
        var e = out[out.length - 1];
        if (e && p[0] <= e[1] + 1) e[1] = Math.max(e[1], p[1]);
        else out.push(p);
      });
      return out;
    }
    function says(s, sel) {
      var A = F().colAZ, one = function(x) {
        var b = box(s, x), a = A(b.c0) + (b.r0 + 1), z = A(b.c1) + (b.r1 + 1);
        return x.by === "all" ? ["The whole sheet", ""] : x.by === "cols" ? b.c0 === b.c1 ? ["Column", A(b.c0)] : ["Columns", A(b.c0) + "\u2013" + A(b.c1)] : x.by === "rows" ? b.r0 === b.r1 ? ["Row", String(b.r0 + 1)] : ["Rows", b.r0 + 1 + "\u2013" + (b.r1 + 1)] : a === z ? ["Cell", a] : ["Cells", a + ":" + z];
      };
      if (!Array.isArray(sel)) return one(sel);
      if (sel.length === 1) return one(sel[0]);
      var l = sel.map(one), k = l.every(function(x) {
        return /^Col/.test(x[0]);
      }) ? "Columns" : l.every(function(x) {
        return /^Row/.test(x[0]);
      }) ? "Rows" : l.every(function(x) {
        return x[0] === "Cell";
      }) ? "Cells" : "Ranges";
      return [k, l.slice(0, 4).map(function(x) {
        return x[1];
      }).join(", ") + (l.length > 4 ? ", \u2026" : "")];
    }
    function apart(l) {
      var out = [];
      l.forEach(function(x) {
        var left = [x];
        out.forEach(function(y) {
          var to = [], put = function(r0, r1, c0, c1) {
            if (r0 <= r1 && c0 <= c1) to.push({ r0: r0, r1: r1, c0: c0, c1: c1 });
          };
          left.forEach(function(p) {
            if (p.r1 < y.r0 || p.r0 > y.r1 || p.c1 < y.c0 || p.c0 > y.c1) {
              to.push(p);
              return;
            }
            var a = Math.max(p.r0, y.r0), z = Math.min(p.r1, y.r1);
            put(p.r0, y.r0 - 1, p.c0, p.c1);
            put(y.r1 + 1, p.r1, p.c0, p.c1);
            put(a, z, p.c0, y.c0 - 1);
            put(a, z, y.c1 + 1, p.c1);
          });
          left = to;
        });
        out = out.concat(left);
      });
      return out;
    }
    var SUMS = /* @__PURE__ */ new WeakMap();
    function sum0() {
      return { by: {}, w: 0, n: 0, tot: 0, lo: Infinity, hi: -Infinity, d: 0, like: null, mix: false };
    }
    function adds(a, x) {
      var K = ask.page.exact();
      return K ? K.add(a, x) : a + x;
    }
    function unlike(a, b) {
      var p = a.nf || BARE, q = b.nf || BARE;
      return a.x.pre !== b.x.pre || a.x.suf !== b.x.suf || TR().isPer(a.x, a.nf) !== TR().isPer(b.x, b.nf) || p.k !== q.k || p.cur !== q.cur || p.pre !== q.pre || p.suf !== q.suf;
    }
    function united(by, c) {
      var U = (ask.page.ingest() || {}).units, u, x, e;
      if (!U || typeof c.t !== "string" || c.nf && c.nf.k === "text") return;
      u = U.at(c.t);
      if (!u || u === "?") return;
      x = TR().tnum(U.bare(c.t));
      if (!x) return;
      e = by[u] || (by[u] = { n: 0, tot: 0, lo: Infinity, hi: -Infinity, d: 0 });
      e.n++;
      e.tot = adds(e.tot, x.v);
      e.lo = Math.min(e.lo, x.v);
      e.hi = Math.max(e.hi, x.v);
      e.d = Math.max(e.d, x.d);
    }
    function meet(by, more2) {
      Object.keys(more2 || {}).forEach(function(u) {
        var y = more2[u], e = by[u] || (by[u] = { n: 0, tot: 0, lo: Infinity, hi: -Infinity, d: 0 });
        e.n += y.n;
        e.tot = adds(e.tot, y.tot);
        e.lo = Math.min(e.lo, y.lo);
        e.hi = Math.max(e.hi, y.hi);
        e.d = Math.max(e.d, y.d);
      });
    }
    function agreed(by, w, n2) {
      var U = (ask.page.ingest() || {}).units, m = {}, k;
      Object.keys(by).forEach(function(u) {
        m[u] = by[u].n;
      });
      k = U ? U.one(m, w, n2) : "";
      return k ? by[k] : null;
    }
    WORKS.sum = function(each) {
      var S = sum0();
      each(function(c) {
        if (c.t === "") return;
        S.w++;
        if (c.nf && c.nf.k === "date") return;
        var x = TR().tfig(c), nf = c.nf;
        if (!x) {
          united(S.by, c);
          return;
        }
        if (nf && nf.h && x.pct && nf.k !== "pct") {
          x.v = TR().hundred(x.v);
          x.pct = false;
        }
        S.n++;
        S.tot = adds(S.tot, x.v);
        if (x.v < S.lo) S.lo = x.v;
        if (x.v > S.hi) S.hi = x.v;
        var d = nf && nf.d != null ? nf.d + (nf.k === "pct" ? 2 : 0) : x.d + (x.pct ? 2 : 0);
        if (d > S.d) S.d = d;
        if (!S.like) S.like = { x: x, nf: c.nf || null };
        else if (!S.mix && (x.pre || x.suf || x.pct || c.nf || S.like.x.pre || S.like.x.suf || S.like.x.pct || S.like.nf) && unlike(S.like, { x: x, nf: c.nf })) S.mix = true;
      });
      return S;
    };
    function addsCut(s, L) {
      var A = addsUp(s), out = [];
      L.forEach(function(b) {
        var from = b.r0, part = [], r;
        if (b.r0 === b.r1) {
          out.push(b);
          return;
        }
        A.rows.forEach(function(x) {
          if (x < b.r0 || x > b.r1) return;
          if (x > from) part.push({ r0: from, r1: x - 1, c0: b.c0, c1: b.c1 });
          from = x + 1;
        });
        if (from <= b.r1) part.push({ r0: from, r1: b.r1, c0: b.c0, c1: b.c1 });
        out = out.concat(part.length ? part : [b]);
      });
      return out;
    }
    function totals(s, bx) {
      var foot = footRow(s), K = runs(s), Bd = body(s), L = apart((Array.isArray(bx) ? bx : [bx]).map(function(b) {
        b = boxOf(s, b);
        return foot > b.r0 && b.r1 >= foot ? { r0: b.r0, r1: foot - 1, c0: b.c0, c1: b.c1 } : b;
      })), Z = addsUp(s).rows.length ? L = addsCut(s, L) : null, T = sum0(), i = 0, j = 0, c = L.length ? L[0].c0 : 0, cells = L.reduce(function(n2, b) {
        return n2 + (K ? K.many(b.r0, b.r1) : b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1);
      }, 0), PS = [];
      function parts1(b) {
        var out = [], run = function(a, z) {
          for (var k = bandOf(s, a); a <= z; k++) {
            var e = Math.min(z, s.at[k] + s.bands[k].n - 1);
            out.push([k, a - s.at[k], e - s.at[k], SUMS]);
            a = e + 1;
          }
        }, at2 = function(r) {
          var lo2 = 0, hi2 = K.rows.length, mid;
          while (lo2 < hi2) {
            mid = lo2 + hi2 >> 1;
            if (K.rows[mid] < r) lo2 = mid + 1;
            else hi2 = mid;
          }
          return lo2;
        };
        if (!K) {
          run(b.r0, b.r1);
          return out;
        }
        if (b.r0 < Bd[0]) run(b.r0, Math.min(b.r1, Bd[0] - 1));
        var lo = at2(b.r0), hi = at2(b.r1 + 1) - 1;
        pieces(s, K.rows).forEach(function(p) {
          var a = Math.max(lo, p[1]), z = Math.min(hi, p[2]);
          if (a <= z) out.push([p[0], a, z, CUTS.get(K.rows).sums, K.rows]);
        });
        if (b.r1 >= Bd[1]) run(Math.max(b.r0, Bd[1]), b.r1);
        return out;
      }
      function more2(most) {
        for (var did = 0; i < L.length; ) {
          var b = L[i], ps = PS[i] || (PS[i] = parts1(b));
          if (!ps.length) {
            i++;
            j = 0;
            if (i < L.length) c = L[i].c0;
            continue;
          }
          var p = ps[j], k = p[0], arr = s.bands[k].c[s.co[c]], had = arr && p[3].get(arr), y = inBand(s, k, c, p[1], p[2], "sum", p[3], p[4]);
          did += arr && (!had || p[3].get(arr) !== had) ? p[2] - p[1] + 1 : 1;
          if (y) {
            meet(T.by, y.by);
            T.w += y.w;
            T.n += y.n;
            T.tot = adds(T.tot, y.tot);
            T.lo = Math.min(T.lo, y.lo);
            T.hi = Math.max(T.hi, y.hi);
            T.d = Math.max(T.d, y.d);
            if (!T.like) T.like = y.like;
            else if (y.like && unlike(T.like, y.like)) T.mix = true;
            T.mix = T.mix || y.mix;
          }
          if (++j >= ps.length) {
            j = 0;
            c++;
            if (c > b.c1) {
              i++;
              if (i < L.length) c = L[i].c0;
            }
          }
          if (did >= most) return i >= L.length;
        }
        return true;
      }
      function sum() {
        var o, e = s.own ? agreed(T.by, T.w, T.n) : null;
        if (e) {
          T = Object.assign({}, T, { by: {}, n: T.n + e.n, tot: adds(T.tot, e.tot), lo: Math.min(T.lo, e.lo), hi: Math.max(T.hi, e.hi), d: Math.max(T.d, e.d), like: T.like || { x: {}, nf: null } });
        }
        o = { cells: cells, count: T.w, n: T.n };
        if (!T.n) return o;
        var x = T.mix ? {} : T.like.x, nf = T.mix || !T.like.nf || T.like.nf.k === "date" ? null : T.like.nf, trim = function(v) {
          return parseFloat(v.toPrecision(15));
        }, two = (nf ? nf.k === "pct" : x.pct) ? 2 : 0;
        var say2 = function(v, d) {
          if ((!nf || nf.d == null && nf.k !== "cur") && !x.pre && !x.suf) while (d > two && +v.toFixed(d - 1) === +v.toFixed(d)) d--;
          d = Math.max(0, d - two);
          var y = { v: v, d: d, pre: x.pre || "", suf: x.suf || "", pct: !!x.pct, grp: true };
          return TR().tfmt(y, nf ? Object.assign({}, nf, { d: /^(short|sci|acc)$/.test(nf.k) ? nf.d : d }) : null);
        };
        o.sum = trim(T.tot);
        o.avg = trim(T.tot / T.n);
        o.lo = T.lo;
        o.hi = T.hi;
        var a = 0, top = Math.min(6 + two, T.d + 2), p = Math.pow(10, top), r1 = Math.round(Math.abs(o.avg) * p);
        while (top - a > T.d && r1 % 10 === 0) {
          r1 /= 10;
          a++;
        }
        o.say = { sum: say2(o.sum, T.d), avg: say2(o.avg, top - a), lo: say2(o.lo, T.d), hi: say2(o.hi, T.d) };
        return o;
      }
      return { more: more2, sum: sum };
    }
    var WORN = { f: ["font", "pt", "i", "u", "s", "c", "hl", "case", "al", "an", "lh", "fill", "fill2", "dir", "list", "wrap", "ind"], nf: ["k", "d", "p", "ng", "cur", "th", "pre", "suf"], bd: ["t", "r", "b", "l"] };
    function worn(s, bx) {
      var L = apart((Array.isArray(bx) ? bx : [bx]).map(function(b) {
        return boxOf(s, b);
      })), V = values(s), S = styleOf(V), M = merges(s), K = runs(s), W = null, had = [], i = 0, c = L.length ? L[0].c0 : 0, r = L.length ? L[0].r0 : 0;
      var bold = function(r2, c2, role) {
        return !!(S[partOf(s, V, r2, c2, role, [0, s.m - 1])] || {}).b;
      };
      function take(w, bold2) {
        if (W && had[0] === w.f && had[1] === w.nf && had[2] === w.bd && had[3] === bold2) return;
        had = [w.f, w.nf, w.bd, bold2];
        var f = w.f || BARE, fw = f.fw || (f.b === 1 ? 700 : f.b === 0 ? 400 : bold2 ? 600 : 400), o = { "f.b": fw >= 600, "f.fw": fw }, first = !W;
        if (first) W = {};
        Object.keys(WORN).forEach(function(k) {
          var x = w[k] || BARE;
          WORN[k].forEach(function(j) {
            o[k + "." + j] = x[j] === void 0 ? "" : x[j];
          });
        });
        Object.keys(o).forEach(function(k) {
          if (first) W[k] = o[k];
          else if (k in W && !same(W[k], o[k])) delete W[k];
        });
      }
      function more2(most) {
        for (var did = 0; i < L.length; ) {
          var b = L[i], k = bandOf(s, r), z = Math.min(b.r1, s.at[k] + s.bands[k].n - 1), slot = s.co[c], W0 = wornBy(s, slot), h = s.bands[k].h && s.bands[k].h[slot], x, v;
          if (K && !K.many(r, z)) see(1);
          else if (h && (h[1] || h[2] || h[3] || h[5]) || V.head && r === 0 || V.total && z === s.n - 1 || M.some(function(q) {
            return meets(q, { r0: r, r1: z, c0: c, c1: c });
          }))
            for (x = r; x <= z; x++) {
              if (K && !K.has(x)) continue;
              v = val(s, x, c);
              see(1);
              did++;
              if (!M.length || !isUnder(s, x, c)) take(eff(v, W0), bold(x, c, typeof v === "string" ? "" : v.r));
            }
          else {
            see(1);
            did++;
            take(eff("", W0), bold(-1, c, ""));
          }
          r = z + 1;
          if (r > b.r1) {
            c++;
            r = b.r0;
            if (c > b.c1) {
              i++;
              if (i < L.length) {
                c = L[i].c0;
                r = L[i].r0;
              }
            }
          }
          if (did >= most) return i >= L.length;
        }
        return true;
      }
      return { more: more2, now: function() {
        return Object.assign({}, W);
      } };
    }
    function percent(s, c) {
      for (var r = body(s)[0]; r < s.n; r++) {
        see(1);
        var q = full(s, r, c), x = q.t !== "" && TR().tfig(q);
        if (x) return TR().isPer(x, q.nf);
      }
      return false;
    }
    function seek(s, w, o, was) {
      o = o || {};
      var M = TR().tmatch(w, o), shown2 = o.in === "shown", key = JSON.stringify([w, o.whole, o.cell, o.caps, shown2]), kept2 = was && was.key === key, book = kept2 ? was.book : /* @__PURE__ */ new WeakMap(), one = kept2 ? was.one : /* @__PURE__ */ new Map();
      var L = o.box ? apart(boxesOf(s, o.box)) : [{ r0: 0, r1: s.n - 1, c0: 0, c1: s.m - 1 }], K = s.bands.length, B = new Array(K), k0 = bandOf(s, whole(o.at, 0, s.n - 1)), done2 = M ? 0 : K, total = 0, V = values(s), PL = plan(s), HC = null, hid = 0;
      if (V.hc) {
        HC = {};
        columns(s).forEach(function(c) {
          HC[c] = 1;
        });
        if (s.og && s.og.c) {
          for (var c0 in shutCols(s)) if (V.hc.indexOf(+c0) < 0) HC[c0] = 1;
        }
      }
      var sums = M && shown2 && V.total && s.n > 1 ? L.reduce(function(l, b) {
        for (var c = b.c0; b.r1 === s.n - 1 && c <= b.c1; c++) if (!/\S/.test(raw(s, b.r1, c))) l.push(c);
        return l;
      }, []) : [];
      function hits(t) {
        var y = one.get(t);
        if (y === void 0) {
          y = M.hit(t);
          if (one.size < 2e4) one.set(t, y);
        }
        return y;
      }
      function read(k, c, a, b) {
        var band2 = s.bands[k], slot = s.co[c], arr = band2.c[slot], l = [], i, v;
        if (!arr) return l;
        if (shown2 && V.dv && ruleAt(V.dv, c)) {
          see(b - a + 1);
          for (i = a; i <= b; i++) if (arr[i] !== "" && hits(!(s.at[k] + i) && V.head === void 0 ? shows(s, 0, c) : tells(s, s.at[k] + i, c, { late: 1 }).t)) l.push(i);
          return l;
        }
        var fm = band2.h && band2.h[slot] && band2.h[slot][0], nf = shown2 ? wornBy(s, slot).nf : 0, way = shown2 && !nf && filed(s, c), turn = !fm ? 0 : shown2 ? calc(s).turn(c) : s.tr, own = fm && shown2 ? calc(s) : 0, e = book.get(arr);
        if (e && e.a === a && e.b === b && e.nf === nf && e.turn === turn && e.own === own) return e.l;
        see(b - a + 1);
        for (i = a; i <= b; i++) {
          v = arr[i];
          if (v !== "" && hits(typeof v === "string" ? nf ? TR().tword({ t: v, nf: nf }).t : way && s.at[k] + i ? figured(v) : v : shown2 ? TR().tword(full(s, s.at[k] + i, c)).t : isFm(v) ? fmSeen(s, v) : v.t)) l.push(i);
        }
        book.set(arr, { a: a, b: b, nf: nf, turn: turn, own: own, l: l });
        return l;
      }
      function band(k) {
        var q = { n: 0, c: [], l: null }, did = 0, at2 = s.at[k], end = at2 + s.bands[k].n - 1;
        L.forEach(function(b) {
          var a = Math.max(b.r0, at2), z = Math.min(b.r1, end), l;
          if (a > z) return;
          for (var c = b.c0; c <= b.c1; c++) {
            l = read(k, c, a - at2, z - at2);
            did += z - a + 1;
            l = open1(l, at2, c);
            if (l.length) {
              q.c.push([c, l]);
              q.n += l.length;
            }
          }
        });
        B[k] = q;
        total += q.n;
        return did;
      }
      function open1(l, at2, c) {
        var n2 = l.length, y = HC && !HC[c] ? [] : PL ? l.filter(function(i) {
          return PL.has(at2 + i) || !PL.groups && !PL.left(at2 + i);
        }) : l;
        hid += n2 - y.length;
        return y;
      }
      function sum1(most) {
        var c = sums[0], q = B[K - 1], at2 = s.at[K - 1], l;
        if (!warm(s, c, PL, most)) return;
        sums.shift();
        if (!hits(tells(s, s.n - 1, c, { rows: PL ? PL.rows : void 0 }).t)) return;
        l = open1([s.n - 1 - at2], at2, c);
        if (l.length) {
          q.c.push([c, l]);
          q.n++;
          q.l = null;
          total++;
        }
      }
      function line2(k) {
        var q = B[k], at2 = s.at[k];
        if (!q.l) {
          q.l = [];
          q.c.forEach(function(x) {
            x[1].forEach(function(i) {
              q.l.push((at2 + i) * s.m + x[0]);
            });
          });
          q.l.sort(function(a, b) {
            return a - b;
          });
        }
        return q.l;
      }
      function under2(l, v) {
        var lo = 0, hi = l.length, mid;
        while (lo < hi) {
          mid = lo + hi >> 1;
          if (l[mid] < v) lo = mid + 1;
          else hi = mid;
        }
        return lo;
      }
      function rc(v) {
        return [Math.floor(v / s.m), v % s.m];
      }
      return {
        key: key,
        book: book,
        one: one,
        sheet: s,
        more: function(most) {
          for (var did = 0; done2 < K; ) {
            did += Math.max(1, band((k0 + done2) % K));
            done2++;
            if (did >= most) break;
          }
          return done2 >= K;
        },
        rest: function(most) {
          if (sums.length && done2 >= K) sum1(most);
          return !sums.length;
        },
        count: function() {
          return total;
        },
        hidden: function() {
          return hid;
        },
        next: function(r, c, dir, own) {
          var k = bandOf(s, r), v = r * s.m + c, j, l, i, q;
          for (j = 0; j <= K; j++) {
            q = ((k + j * dir) % K + K) % K;
            if (!B[q]) return null;
            if (!B[q].n) continue;
            l = line2(q);
            if (j) return rc(l[dir > 0 ? 0 : l.length - 1]);
            i = dir > 0 ? under2(l, own ? v : v + 1) : under2(l, own ? v + 1 : v) - 1;
            if (i >= 0 && i < l.length) return rc(l[i]);
          }
          return null;
        },
        place: function(r, c) {
          var k = bandOf(s, r), v = r * s.m + c, l, i, n2 = 0;
          if (!B[k] || !B[k].n) return 0;
          l = line2(k);
          i = under2(l, v);
          if (l[i] !== v) return 0;
          for (var j = 0; j < k; j++) n2 += B[j] ? B[j].n : 0;
          return n2 + i + 1;
        },
        within: function(b) {
          var out = [];
          for (var k = bandOf(s, b.r0); k < K && s.at[k] <= b.r1; k++) if (B[k] && B[k].n) {
            var l = line2(k);
            for (var i = under2(l, b.r0 * s.m), v; i < l.length && l[i] < (b.r1 + 1) * s.m; i++) {
              v = rc(l[i]);
              if (v[1] >= b.c0 && v[1] <= b.c1) out.push(v);
            }
          }
          return out;
        },
        bands: function() {
          return K;
        },
        cells: function(k) {
          return B[k] && B[k].n ? line2(k).map(rc) : [];
        }
      };
    }
    function replaced(s, to, cells) {
      var o = { done: 0, fm: 0, left: 0 };
      cells.forEach(function(p) {
        var v = val(s, p[0], p[1]);
        if (v !== val(to, p[0], p[1])) o.done++;
        else if (isFm(v) || !/\S/.test(typeof v === "string" ? v : v.t)) o.fm++;
        else o.left++;
      });
      return o;
    }
    function carryOf(s, a) {
      var of = isSheet(a.of) ? a.of : s, f = Array.isArray(a.from) ? a.from : [a.from];
      if (f.length !== 1) return null;
      var b = boxesOf(of, f[0])[0], t = Array.isArray(a.to) ? { r0: a.to[0], c0: a.to[1] } : a.to || {}, Kf = a.copy && !a.every ? runs(of) : null, Kt = a.copy ? runs(s) : null, S = Kf ? Kf.list(b.r0, b.r1) : null, h = S ? S.length : b.r1 - b.r0 + 1, w = b.c1 - b.c0 + 1, r = whole(t.r0, 0, s.n - 1), c = whole(t.c0, 0, s.m - 1);
      var H = t.r1 == null ? 1 : Kt ? Kt.many(t.r0, t.r1) : t.r1 - t.r0 + 1, W = t.c1 == null ? 1 : t.c1 - t.c0 + 1, fits = a.copy && H % h === 0 && W % w === 0, x = fits && H ? H / h : 1;
      return { of: of, b: b, h: h, w: w, r: r, c: c, x: x, y: fits ? W / w : 1, S: S && S.length <= b.r1 - b.r0 ? S : null, D: places1(s, Kt, r, h * x) };
    }
    function carryBox(q) {
      return { r0: q.r, r1: q.D ? q.D[q.D.length - 1] : q.r + q.h * q.x - 1, c0: q.c, c1: q.c + q.w * q.y - 1 };
    }
    function whyCarry(s, a) {
      var q = carryOf(s, a);
      if (!q) return SAY.one;
      var t = carryBox(q), M = merges(s);
      if (runs(s)) {
        if (!a.copy && (apartBy(s, q.b.r0, q.b.r1) || apartBy(s, t.r0, Math.min(s.n - 1, t.r1)))) return SAY.left;
        if (merges(q.of).some(function(m) {
          return m[2] > 1 && meets(m, q.b);
        })) return SAY.mergeLeft;
      }
      if (!a.copy && merges(q.of).some(function(m) {
        return meets(m, q.b) && !inside(m, q.b);
      })) return SAY.merged;
      return M.some(function(m) {
        see(1);
        return meets(m, t) && !(q.D && q.D.indexOf(m[0]) < 0) && !(m[0] >= t.r0 && m[0] + m[2] - 1 <= t.r1 && m[1] >= t.c0 && m[1] + m[3] - 1 <= t.c1) && (a.copy || !meets(m, q.b));
      }) ? SAY.merged : "";
    }
    ACTS.carry = function(s, a) {
      if (whyCarry(s, a)) return s;
      var q = carryOf(s, a);
      if (!q.h) return s;
      var b = q.b, t = carryBox(q), S = q.S, D = q.D, isTo = null, sy = function(i2) {
        return S ? S[i2] : b.r0 + i2;
      }, ty = function(i2) {
        return D ? D[i2] : t.r0 + i2;
      }, dr = q.r - b.r0, dc = q.c - b.c0, of = q.of, len = s.tr.length, i, j, r, c, k;
      if (of === s && !dr && !dc && q.x * q.y === 1) return s;
      var src = [], worn2 = [], M = merges(of).filter(function(m) {
        return inside(m, b);
      }), loose = a.copy ? lying(of, [b.r0, b.r1], [b.c0, b.c1]).filter(function(y2) {
        return crosses(y2, b) && !within(y2, b);
      }) : [], seenOf = function(c2) {
        return loose.some(function(y2) {
          return c2 >= y2[1] && c2 < y2[1] + y2[3];
        }) ? shown(of) : of;
      };
      for (c = b.c0; c <= b.c1; c++) {
        var col = new Array(q.h);
        if (S) for (i = 0; i < q.h; i++) col[i] = val(seenOf(c), S[i], c);
        else for (k = bandOf(of, b.r0), r = b.r0; r <= b.r1; k++) {
          var arr = seenOf(c).bands[k].c[of.co[c]], z = Math.min(b.r1, of.at[k] + of.bands[k].n - 1);
          for (; r <= z; r++) col[r - b.r0] = arr ? arr[r - of.at[k]] : "";
        }
        src.push(col);
        worn2.push(wornBy(of, of.co[c]));
      }
      see(q.h * q.w);
      var s1 = grown(s, t.r1 + 1, t.c1 + 1), g = Object.assign(open(s1), { under: 1 }), wr = Object.assign({}, s1.wr), wrs = false;
      if (!a.copy) for (c = b.c0; c <= b.c1; c++) {
        var slot = s1.co[c], W0 = wornBy(s1, slot), full2 = b.r0 === 0 && b.r1 === s.n - 1;
        if (full2 && W0 !== BARE) {
          delete wr[slot];
          wrs = true;
        }
        var none = full2 ? "" : clad("", {}, W0);
        for (r = b.r0; r <= b.r1; r++) if (src[c - b.c0][r - b.r0] !== none) set(g, r, c, none);
      }
      var at2 = function(r2, c2) {
        k = bandOf(s1, r2);
        var x = (g.bands || s1.bands)[k].c[s1.co[c2]];
        return x ? x[r2 - s1.at[k]] : "";
      };
      for (j = 0; j < q.w * q.y; j++) {
        var from = src[j % q.w], Wf = worn2[j % q.w], sl = s1.co[t.c0 + j], Wt = wr[sl] || BARE, gone = Wt, tall2 = q.h * q.x;
        c = t.c0 + j;
        if (!same(Wf, Wt) && tall2 > MOST && tall2 * 2 > s1.n) {
          Wt = Wf;
          if (Wf === BARE) delete wr[sl];
          else wr[sl] = Wf;
          wrs = true;
          if (D && !isTo) {
            isTo = new Uint8Array(s1.n);
            D.forEach(function(y2) {
              isTo[y2] = 1;
            });
          }
          for (r = 0; r < s1.n; r++) {
            if (D) {
              if (isTo[r]) continue;
            } else if (r === t.r0) r = t.r1 + 1;
            if (r >= s1.n) break;
            var o = at2(r, c), o1 = clad(o, eff(o, gone), Wt);
            if (o1 !== o) set(g, r, c, o1);
          }
        }
        for (i = 0; i < tall2; i++) {
          var v = from[i % q.h], y = v, r1 = ty(i);
          if (a.copy && isFm(v)) {
            var sh = v.sh || [0, 0], sr = r1 - sy(i % q.h), sc = t.c0 + j - b.c0 - j % q.w, plain1 = of === s && !v.so && (v.g || 0) === len && sh[0] * sr >= 0 && sh[1] * sc >= 0;
            y = Object.assign({}, v, { fm: plain1 && !(s.ko && sc) ? v.fm : fmOf(of, v) });
            delete y.so;
            delete y.sh;
            delete y.ol;
            if (len) y.g = len;
            else delete y.g;
            if (s.ko && sc || of !== s && (s.ko || of.ko)) {
              y.fm = toKept(s, F().shift(fmSeen(of, v), sr, sc));
              sr = sc = 0;
            } else if (plain1) {
              sr += sh[0];
              sc += sh[1];
            }
            if (sr || sc) y.sh = [sr, sc];
          }
          if (Wf !== BARE || Wt !== BARE) y = clad(y, eff(v, Wf), Wt);
          if (y !== at2(r1, c)) set(g, r1, c, y);
        }
      }
      s = done(g);
      if (wrs) s = next(s, { wr: Object.keys(wr).length ? wr : null });
      if (!a.copy) s = next(s, { mv: s.mv | 1 });
      if (!a.copy && (has(s) || s.rd)) s = next(s, { tr: s.tr.concat([among(s, { box: b, dr: dr, dc: dc, n: s.n, m: s.m })]) });
      if (M.length || s.mg) {
        var rest = merges(s1).filter(function(m) {
          return (!meets(m, t) || D && D.indexOf(m[0]) < 0) && (a.copy || !meets(m, b));
        });
        for (i = 0; i < q.x; i++) for (j = 0; j < q.y; j++) M.forEach(function(m) {
          var k0 = S ? S.indexOf(m[0]) : m[0] - b.r0;
          if (k0 >= 0) rest.push([ty(k0 + i * q.h), m[1] + dc + j * q.w, m[2], m[3]]);
        });
        s = next(s, { mg: rest.length ? { l: rest.sort(inOrder), g: s.tr.length } : null });
      }
      SHEET.hit = a.copy ? [t] : [b, t];
      return s;
    };
    function layOf(s, a) {
      var of = isSheet(a.of) ? a.of : s, b = boxesOf(of, a.from)[0], t = Array.isArray(a.to) ? { r0: a.to[0], c0: a.to[1] } : a.to || {}, K = runs(of), S = K ? K.list(b.r0, b.r1) : null, h = S ? S.length : b.r1 - b.r0 + 1, w = b.c1 - b.c0 + 1, r = whole(t.r0, 0, s.n - 1), c = whole(t.c0, 0, s.m - 1);
      var H = a.turn ? w : h, W = a.turn ? h : w, Hn = t.r1 == null ? H : t.r1 - t.r0 + 1, Wn = t.c1 == null ? W : t.c1 - t.c0 + 1, fits = H && W && Hn % H === 0 && Wn % W === 0 && !runs(s);
      if (!fits) {
        Hn = H;
        Wn = W;
      }
      return { of: of, b: b, S: S, h: h, w: w, r: r, c: c, H: H, W: W, D: places1(s, runs(s), r, Hn), Hn: Hn, Wn: Wn };
    }
    function layBox(q) {
      return { r0: q.r, r1: q.D ? q.D[q.D.length - 1] : q.r + q.Hn - 1, c0: q.c, c1: q.c + q.Wn - 1 };
    }
    function whyLay(s, a) {
      var q = layOf(s, a), t = layBox(q), M = function(y, b) {
        return merges(y).some(function(m) {
          see(1);
          return meets(m, b);
        });
      };
      return a.turn && runs(s) ? SAY.left : M(s, t) || a.turn && M(q.of, q.b) ? SAY.merged : "";
    }
    ACTS.lay = function(s, a) {
      if (whyLay(s, a)) return s;
      var q = layOf(s, a), t = layBox(q), of = q.of, s1 = grown(s, t.r1 + 1, t.c1 + 1), g = open(s1), i, j;
      if (!q.h) return s;
      see(q.Hn * q.Wn);
      for (j = 0; j < q.Wn; j++) for (i = 0; i < q.Hn; i++) {
        var y = a.turn ? j % q.W : i % q.H, x = a.turn ? i % q.H : j % q.W, sr = q.S ? q.S[y] : q.b.r0 + y, sc = q.b.c0 + x, r = q.D ? q.D[i] : q.r + i, c = q.c + j, v = val(of, sr, sc), o = val(s1, r, c), Wf = wornBy(of, of.co[sc]), Wt = wornBy(s1, s1.co[c]), n2;
        if (a.only === "words") n2 = plain(isFm(v) ? calc(of).at(sr, sc).t : typeof v === "string" ? v : v.t, wears(o));
        else if (a.only === "look") n2 = clad(o, eff(v, Wf), Wt);
        else {
          n2 = v;
          if (isFm(v)) {
            n2 = typed(F().turned(fmSeen(of, v), sr, sc, r, c, of === s ? q.b : null), void 0, s1, v);
          }
          n2 = clad(n2, eff(v, Wf), Wt);
        }
        set(g, r, c, n2);
      }
      SHEET.hit = a.only === "look" ? [t] : [t];
      return done(g);
    };
    function slideOf(s, a) {
      var col = a.what === "col", len = col ? s.m : s.n, wide1 = col ? s.n : s.m, x0 = whole(a.x0, 0, wide1 - 1), x1 = whole(a.x1, x0, wide1 - 1), put1 = a.n > 0, foot = !col && s.n > 1 && s.own && values(s).total ? s.n - 1 : 0, L = foot ? foot - (put1 ? +a.n : 0) : len, z = Math.min(last(s)[col ? 1 : 0], L - 1), f = whole(a.from, 0, L - 1), t = whole(a.to, f, L - 1), at2 = whole(a.at, 0, L), P, lo, hi;
      if (put1) {
        P = pIns(L, at2, +a.n);
        lo = at2;
        hi = Math.max(z, at2 - 1) + +a.n;
      } else if (a.at == null) {
        P = pDel(L, f, t);
        lo = f;
        hi = Math.max(z, t);
      } else {
        P = pMov(L, f, t, at2);
        lo = Math.min(f, at2);
        hi = Math.max(t, at2 - 1);
      }
      if (foot) {
        if (L < foot) P.push([L, foot - 1, null]);
        P.push([foot, foot, 0]);
      }
      return { col: col, len: len, x0: x0, x1: x1, P: P, lo: lo, hi: hi, box: col ? { r0: x0, r1: x1, c0: lo, c1: hi } : { r0: lo, r1: hi, c0: x0, c1: x1 } };
    }
    function whySlide(s, a) {
      var q = slideOf(s, a), c;
      if (runs(s)) return SAY.left;
      if (s.ro) {
        for (c = q.box.c0; c <= q.box.c1 && c < s.m; c++) if (s.ro[s.co[c]]) return SAY.worked;
      }
      return merges(s).some(function(m) {
        see(1);
        return meets(m, q.box);
      }) ? SAY.merged : "";
    }
    ACTS.slide = function(s, a) {
      if (whySlide(s, a)) return s;
      var q = slideOf(s, a), s1 = q.col ? grown(s, 0, q.hi + 1) : grown(s, q.hi + 1, 0), g = open(s1), from = [], i, x, k, v;
      if (q.hi < q.lo) return s;
      q.P.forEach(function(p) {
        if (p[2] === null) return;
        for (var y = Math.max(q.lo, p[0] + p[2]); y <= Math.min(q.hi, p[1] + p[2]); y++) from[y - q.lo] = y - p[2];
      });
      see((q.hi - q.lo + 1) * (q.x1 - q.x0 + 1));
      for (x = q.x0; x <= q.x1; x++) {
        var was = [];
        for (i = q.lo; i <= q.hi; i++) {
          k = from[i - q.lo];
          was.push(k === void 0 || k >= q.len ? "" : q.col ? val(s, x, k) : val(s, k, x));
        }
        for (i = q.lo; i <= q.hi; i++) {
          v = was[i - q.lo];
          k = from[i - q.lo];
          if (q.col) v = clad(v, k === void 0 || k >= q.len ? {} : eff(v, wornBy(s, s.co[k])), wornBy(s1, s1.co[i]));
          if (v !== (q.col ? val(s1, x, i) : val(s1, i, x))) set(g, q.col ? x : i, q.col ? i : x, v);
        }
      }
      var to = done(g);
      if (to !== s) to = next(to, { mv: s.mv | 1 });
      if (to !== s && (has(s) || s.rd)) to = next(to, { tr: to.tr.concat([among(s1, { band: { col: q.col, x0: q.x0, x1: q.x1, P: q.P }, n: s.n, m: s.m })]) });
      SHEET.hit = [q.box];
      return to;
    };
    function between(s, b, o) {
      b = boxOf(s, b);
      var col = o.what === "col", n2 = col ? s.m : s.n, m = col ? s.n : s.m, a0 = col ? b.c0 : b.r0, a1 = col ? b.c1 : b.r1, x0 = col ? b.r0 : b.c0, x1 = col ? b.r1 : b.c1, h = a1 - a0 + 1, w = x1 - x0 + 1, at2 = whole(o.at, 0, n2), x = whole(o.to, 0, m - w), now = s, why1 = "", same2 = x === x0;
      var bx = function(y, c) {
        return col ? { r0: c, r1: c + w - 1, c0: y, c1: y + h - 1 } : { r0: y, r1: y + h - 1, c0: c, c1: c + w - 1 };
      }, go = function(a) {
        if (why1) return;
        why1 = why(now, a);
        if (!why1) now = act(now, a);
      };
      if (!col && s.n > 1 && s.own && values(s).total) {
        if (a1 >= s.n - 1) return { why: SAY.foot };
        at2 = Math.min(at2, s.n - 1);
      }
      if (runs(s)) return { why: SAY.left };
      if (!same2 && x <= x1 && x + w > x0 || o.copy && same2 && at2 > a0 && at2 <= a1) return { why: SAY.apart };
      if (!o.copy && same2 && at2 >= a0 && at2 <= a1 + 1) return { to: s, box: b, same: 1 };
      if (same2 && !o.copy) {
        go({ k: "slide", what: o.what, x0: x0, x1: x1, from: a0, to: a1, at: at2 });
        if (at2 > a1) at2 -= h;
      } else {
        go({ k: "slide", what: o.what, x0: x, x1: x + w - 1, at: at2, n: h });
        go({ k: "carry", from: bx(a0 + (same2 && a0 >= at2 ? h : 0), x0), to: bx(at2, x), copy: o.copy ? 1 : 0 });
        if (!o.copy) go({ k: "slide", what: o.what, x0: x0, x1: x1, from: a0, to: a1 });
      }
      return why1 ? { why: why1 } : { to: now, box: bx(at2, x) };
    }
    var WORDS = 2e3;
    function wordFor(s, r, c, t) {
      var k = String(t).toLowerCase(), got = "", i, by, v;
      if (!r || !/\S/.test(k)) return "";
      for (by = -1; by < 2; by += 2) for (i = r + by; i > 0 && i < s.n && Math.abs(i - r) <= WORDS; i += by) {
        v = val(s, i, c);
        see(1);
        if (isFm(v)) continue;
        if (typeof v !== "string") v = v.t;
        if (v === "") break;
        if (v.length <= k.length || v.slice(0, k.length).toLowerCase() !== k || v.indexOf("\n") >= 0 || TR().tnum(v) || TR().tdate(v)) {
          if (v.toLowerCase() === k) return "";
          continue;
        }
        if (got && got.toLowerCase() !== v.toLowerCase()) return "";
        got = got || v;
      }
      return got;
    }
    ACTS.take = function(s, a) {
      SHEET.hit = null;
      if (!isSheet(a.of)) return s;
      var to = grown(a.of, s.n, s.m);
      return to.own === s.own ? to : next(to, { own: s.own });
    };
    function brings(s, of, b, at2, flat3) {
      var l = brought(s, of, b, at2);
      if (flat3) {
        b = boxesOf(of, b)[0];
        var t = l[0].k === "carry" ? carryBox(carryOf(s, l[0])) : null;
        l.push({ k: "split", box: { r0: at2[0], c0: at2[1], r1: t ? t.r1 : at2[0] + b.r1 - b.r0, c1: at2[1] + b.c1 - b.c0 } });
      }
      return l;
    }
    function brought(s, of, b, at2) {
      b = boxesOf(of, b)[0];
      var end = last(s), V = values(of), l, all = b.r0 === 0 && b.c0 === 0 && b.r1 === of.n - 1 && b.c1 === of.m - 1;
      if (all && !at2[0] && !at2[1] && end[0] < of.n && end[1] < of.m) return [{ k: "take", of: of }];
      var a = { k: "carry", from: b, to: at2, copy: 1, of: of, every: 1 };
      if (whyCarry(s, a)) return [a];
      l = [a];
      ["cv", "dv"].forEach(function(k) {
        (V[k] || []).forEach(function(r) {
          if (r.c < b.c0 || r.c > b.c1) return;
          var x = Object.assign({}, r), c = r.c - b.c0 + at2[1];
          delete x.c;
          if (x.f !== void 0) {
            if (x.f < b.c0 || x.f > b.c1) delete x.f;
            else x.f += at2[1] - b.c0;
          }
          l.push({ k: k, cols: [c], rule: x });
        });
      });
      if (!s.own && b.r0 === 0 && b.r1 === of.n - 1) (V.kd || []).forEach(function(r) {
        if (r.c >= b.c0 && r.c <= b.c1) l.push({ k: "kd", cols: [r.c - b.c0 + at2[1]], kind: r.k });
      });
      return l;
    }
    var SPARE = /^\s|\s$|\s\s|[^\S ]/, SAYS = /\S/, AHEAD = /* @__PURE__ */ new WeakMap(), EGS = 3, HELD = 2e4;
    function spaced(t) {
      return !SPARE.test(t) ? t : t.indexOf("\n") < 0 ? t.replace(/\s+/g, " ").trim() : t.split("\n").map(function(l) {
        return l.replace(/\s+/g, " ").trim();
      }).join("\n").trim();
    }
    var CAPS = {
      up: function(t) {
        return t.toUpperCase();
      },
      low: function(t) {
        return t.toLowerCase();
      },
      name: function(t) {
        return t.toLowerCase().replace(/(^|[^\p{L}\p{M}\p{N}'\u2019])(\p{L})(?:(['\u2019])(\p{L})(?=\p{L}{2}))?/gu, function(m, a, b, q, d) {
          return a + b.toUpperCase() + (q ? q + d.toUpperCase() : "");
        });
      },
      // O'Neil, but men's
      line: function(t) {
        return t.toLowerCase().replace(/(^[^\p{L}\p{N}]*|[.!?]\s+)(\p{L})/gu, function(m, a, b) {
          return a + b.toUpperCase();
        });
      }
    };
    function wordsAt(s, r, c, v) {
      return typeof v === "string" ? v : isFm(v) ? String(shows(s, r, c)) : v.t;
    }
    function reworded(v, to) {
      to = words(to);
      if (typeof v === "string") return to;
      var y = Object.assign({}, v, { t: to }), at2 = 0;
      if (y.runs) {
        if (spaced(v.t) === to) y.runs = spelled(v.runs, to);
        else if (v.t.length === to.length) y.runs = v.runs.map(function(q) {
          var t = String(q.t || "");
          at2 += t.length;
          return Object.assign({}, q, { t: to.slice(at2 - t.length, at2) });
        });
        else delete y.runs;
      }
      return kept(y);
    }
    function tidyCols(s, a) {
      return (Array.isArray(a.cols) ? a.cols : []).filter(function(c, i, l) {
        return c >= 0 && c < s.m && c % 1 === 0 && l.indexOf(c) === i;
      }).sort(function(x, y) {
        return x - y;
      });
    }
    function tidied(s, R) {
      var K = runs(s);
      return Math.max(0, K ? K.many(R[0], R[1] - 1) : R[1] - R[0]);
    }
    function headed(s, a) {
      return !!(a.head || values(s).head);
    }
    function tidyRows(s, a) {
      var B = body(s);
      return [Math.max(B[0], headed(s, a) ? 1 : 0), Math.min(B[1], last(s)[0] + 1)];
    }
    function strolls(s, cols2, R, o, each) {
      var i = 0, r = null, K = runs(s);
      return function(most) {
        for (; i < cols2.length && R[1] > R[0]; ) {
          if (r === null) {
            r = o.up ? R[1] - 1 : R[0];
            if (o.next) o.next(cols2[i]);
          }
          if (K) {
            r = o.up ? K.back(r) : K.next(r);
            if (r < R[0] || r >= R[1]) {
              r = null;
              i++;
              continue;
            }
          }
          if (most-- <= 0) return false;
          see(1);
          var k = bandOf(s, r), arr = s.bands[k].c[s.co[cols2[i]]];
          if (arr || o.bare) {
            var v = arr ? arr[r - s.at[k]] : "";
            if (v !== "" || !lies(s, r, cols2[i])) each(r, cols2[i], v);
            r += o.up ? -1 : 1;
          } else r = o.up ? s.at[k] - 1 : s.at[k] + s.bands[k].n;
          if (r < R[0] || r >= R[1]) {
            r = null;
            i++;
          }
        }
        return true;
      };
    }
    function rewrites(s, a, o, to) {
      var R = tidyRows(s, a), g = open(s), out = { n: 0, rows: tidied(s, R), fm: 0, eg: [] }, met = {}, by = o.of || function(was) {
        return was;
      };
      return { more: strolls(s, tidyCols(s, a), R, o, function(r, c, v) {
        if (v === "" && !o.bare) return;
        var was = wordsAt(s, r, c, v), t = to(was, r, c, v);
        if (t === null || t === was) return;
        if (isFm(v)) {
          out.fm++;
          return;
        }
        out.n++;
        if (out.eg.length < EGS && !met[by(was, t)]) {
          met[by(was, t)] = 1;
          out.eg.push({ r: r, c: c, was: was, to: t });
        }
        set(g, r, c, reworded(v, t));
      }), sum: function() {
        return out;
      }, sheet: function() {
        return done(g);
      } };
    }
    function mute(t) {
      return !SAYS.test(t) || ask.page.empty(t);
    }
    function once1(fn) {
      var had = /* @__PURE__ */ new Map();
      return function(t) {
        var y = had.get(t);
        if (y === void 0) {
          y = fn(t);
          if (had.size < HELD) had.set(t, y);
        }
        return y;
      };
    }
    TIDIES.trim = function(s, a) {
      return rewrites(s, a, {}, a.flat ? function(t) {
        return spaced(flat2(t));
      } : spaced);
    };
    TIDIES.caps = function(s, a) {
      var as = CAPS[a.as] || CAPS.name, R = TR(), to = once1(function(t) {
        var y = as(t);
        return y === t || mute(t) || R.tnum(t) || R.tdate(t) ? null : y;
      });
      return rewrites(s, a, {}, to);
    };
    TIDIES.gaps = function(s, a) {
      var hold = null, holds1 = function(r) {
        for (var c = 0; c < s.m; c++) {
          see(1);
          var v = val(s, r, c);
          if (isFm(v) || SAYS.test(typeof v === "string" ? v : v.t)) return true;
        }
        return false;
      };
      var wrote = 0, w = rewrites(s, a, { bare: true, up: a.from === "below", next: function() {
        hold = null;
      }, of: function(was, t) {
        return t;
      } }, function(was, r, c) {
        if (s.mg && isUnder(s, r, c)) return null;
        var own = ask.page.written(was);
        if (own) wrote++;
        if (!mute(was) || own && !a.also) {
          hold = was;
          return null;
        }
        return hold === null || !holds1(r) ? null : hold;
      });
      return { more: w.more, sum: function() {
        return Object.assign({ written: wrote }, w.sum());
      }, sheet: w.sheet };
    };
    function cutter(by) {
      by = String(by == null ? "" : by);
      var at2 = by === " " ? /\s+/ : by === "-" ? /[-\u2010-\u2015\u2212]/ : by;
      return once1(function(t) {
        if (by === "" || mute(t)) return null;
        var l = (by === " " ? t.trim() : t).split(at2).map(spaced);
        while (l.length && !l[l.length - 1]) l.pop();
        return l.length > 1 ? l : null;
      });
    }
    TIDIES.parts = function(s, a) {
      var cols2 = tidyCols(s, a), R = tidyRows(s, a), cut = cutter(a.by), out = { n: 0, rows: tidied(s, R), fm: 0, eg: [], cols: 0 }, wide2 = {}, met = {};
      return { more: strolls(s, cols2, R, {}, function(r, c, v) {
        if (v === "") return;
        var was = wordsAt(s, r, c, v), l = cut(was);
        if (!l) return;
        if (isFm(v)) {
          out.fm++;
          return;
        }
        out.n++;
        out.cols += Math.max(0, l.length - (wide2[c] || 0));
        wide2[c] = Math.max(wide2[c] || 0, l.length);
        if (out.eg.length < EGS && !met[was]) {
          met[was] = 1;
          out.eg.push({ r: r, c: c, was: was, to: l });
        }
      }), sum: function() {
        return out;
      }, sheet: function() {
        var to = s, names2 = {}, c, i;
        if (headed(s, a)) for (c = 0; c < s.m; c++) names2[spaced(flat2(String(shows(s, 0, c)))).toLowerCase()] = 1;
        cols2.slice().reverse().forEach(function(c2) {
          var k = wide2[c2];
          if (!k) return;
          to = insert(to, { what: "col", at: c2 + 1, n: k });
          var g = open(to), name = headed(s, a) ? spaced(flat2(String(shows(s, 0, c2)))) || "Part" : "", from = 1;
          var taken1 = function() {
            for (i = 0; i < k; i++) if (names2[(name + " " + (from + i)).toLowerCase()]) return true;
            return false;
          };
          if (name) {
            while (taken1()) from++;
            for (i = 0; i < k; i++) {
              names2[(name + " " + (from + i)).toLowerCase()] = 1;
              set(g, 0, c2 + 1 + i, words(name + " " + (from + i)));
            }
          }
          over(runs(s), R[0], R[1] - 1, function(r, z) {
            for (; r <= z; r++) {
              var v = val(s, r, c2);
              see(1);
              if (v === "" || isFm(v)) continue;
              var was = wordsAt(s, r, c2, v), l = cut(was) || (mute(was) ? [] : [spaced(was)]);
              for (i = 0; i < l.length; i++) if (l[i]) set(g, r, c2 + 1 + i, l[i]);
            }
          });
          to = done(g);
        });
        return to;
      } };
    };
    TIDIES.alike = function(s, a) {
      var cols2 = tidyCols(s, a), R = tidyRows(s, a), met = {}, L = null;
      var more1 = strolls(s, cols2, R, { next: function(c) {
        met[c] = /* @__PURE__ */ new Map();
      } }, function(r, c, v) {
        if (v === "") return;
        var t = wordsAt(s, r, c, v), q = met[c].get(t);
        if (!q) met[c].set(t, q = { name: t, n: 0, fm: 0, ix: r });
        if (isFm(v)) q.fm++;
        else q.n++;
      });
      var groups1 = function() {
        if (L) return L;
        L = [];
        cols2.forEach(function(c) {
          if (!met[c]) return;
          var all = [];
          met[c].forEach(function(q) {
            if (!ask.page.empty(q.name)) all.push({ name: q.name, n: q.n + q.fm, ix: q.ix, q: q });
          });
          ask.page.alike(all.sort(function(x, y) {
            return y.n - x.n || x.ix - y.ix;
          })).forEach(function(g) {
            var by = /* @__PURE__ */ new Map();
            g.forEach(function(x) {
              var t = spaced(x.name);
              by.set(t, (by.get(t) || 0) + x.n);
            });
            var to = "", n2 = 0;
            g.slice().sort(function(x, y) {
              return x.ix - y.ix;
            }).forEach(function(x) {
              var t = spaced(x.name);
              if (by.get(t) > n2) {
                n2 = by.get(t);
                to = t;
              }
            });
            L.push({ key: colId(s, c) + ":" + g[0].ix, c: c, to: to, of: g.map(function(x) {
              return [x.name, x.n];
            }), n: g.reduce(function(k, x) {
              return k + (x.name === to ? 0 : x.q.n);
            }, 0), fm: g.reduce(function(k, x) {
              return k + (x.name === to ? 0 : x.q.fm);
            }, 0), at: g });
          });
        });
        return L;
      };
      var on = function(a1) {
        var off = Array.isArray(a1.off) ? a1.off : [];
        return groups1().filter(function(g) {
          return off.indexOf(g.key) < 0;
        });
      };
      return { more: more1, sum: function(a1) {
        var out = { n: 0, rows: tidied(s, R), fm: 0, eg: [], groups: groups1().map(function(g) {
          return { key: g.key, c: g.c, to: g.to, of: g.of, n: g.n };
        }) };
        on(a1).forEach(function(g) {
          out.n += g.n;
          out.fm += g.fm;
          if (g.n && out.eg.length < EGS) {
            var x = g.at.filter(function(y) {
              return y.name !== g.to && y.q.n;
            })[0];
            out.eg.push({ r: x.ix, c: g.c, was: x.name, to: g.to });
          }
        });
        return out;
      }, sheet: function(a1) {
        var by = {}, g = open(s), run;
        on(a1).forEach(function(x) {
          by[x.c] = by[x.c] || /* @__PURE__ */ new Map();
          x.at.forEach(function(y) {
            if (y.name !== x.to) by[x.c].set(y.name, x.to);
          });
        });
        run = strolls(s, cols2.filter(function(c) {
          return by[c];
        }), R, {}, function(r, c, v) {
          if (v === "" || isFm(v)) return;
          var t = by[c].get(wordsAt(s, r, c, v));
          if (t !== void 0) set(g, r, c, reworded(v, t));
        });
        run(ANY);
        return done(g);
      } };
    };
    TIDIES.once = function(s, a) {
      var cols2 = tidyCols(s, a), R = tidyRows(s, a), P = ask.page, by = /* @__PURE__ */ new Map(), of = /* @__PURE__ */ new Map(), r = R[0], drops = {}, K = runs(s);
      var line2 = function(i) {
        see(cols2.length);
        return cols2.map(function(c) {
          return spaced(flat2(String(under1(s, i, c))));
        });
      }, alike1 = function(x, y) {
        for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
        return true;
      };
      var gone = function(a1) {
        var k = a1.keep === "last" ? "last" : "first";
        if (drops[k]) return drops[k];
        if (k === "first") return drops[k] = Array.from(of.keys());
        var end = /* @__PURE__ */ new Map(), l = [];
        of.forEach(function(f, i) {
          end.set(f, i);
        });
        end.forEach(function(i, f) {
          l.push(f);
        });
        of.forEach(function(f, i) {
          if (end.get(f) !== i) l.push(i);
        });
        return drops[k] = l.sort(function(x, y) {
          return x - y;
        });
      };
      return {
        more: function(most) {
          for (; cols2.length && r < R[1]; r++) {
            if (K && ((r = K.next(r)) < 0 || r >= R[1])) {
              r = R[1];
              break;
            }
            if (most <= 0) return false;
            most -= cols2.length;
            var x = line2(r);
            if (x.every(P.empty)) continue;
            var h = P.mix(x), b = by.get(h);
            if (b === void 0) {
              by.set(h, r);
              continue;
            }
            var l = typeof b === "number" ? [b] : b, f = -1;
            for (var i = 0; i < l.length && f < 0; i++) if (alike1(line2(l[i]), x)) f = l[i];
            if (f >= 0) of.set(r, f);
            else by.set(h, l.concat([r]));
          }
          return true;
        },
        sum: function() {
          var eg = [], at2 = /* @__PURE__ */ new Map();
          of.forEach(function(f, i) {
            var q = at2.get(f);
            if (!q) {
              if (eg.length >= EGS) return;
              at2.set(f, q = { words: line2(f), rows: [f], more: 0 });
              eg.push(q);
            }
            if (q.rows.length < 4) q.rows.push(i);
            else q.more++;
          });
          return { n: of.size, rows: tidied(s, R), fm: 0, eg: eg };
        },
        cuts: function(a1) {
          var l = null;
          return merges(s).some(function(q) {
            if (q[2] < 2) return false;
            l = l || new Set(gone(a1));
            for (var i = q[0]; i < q[0] + q[2]; i++) if (l.has(i)) return true;
            return false;
          });
        },
        sheet: function(a1) {
          return taken(s, gone(a1));
        }
      };
    };
    function taken(s, list) {
      if (!list.length || list.length >= s.n) return s;
      var P = [], ct = s.ct.map(function(x) {
        return x.slice();
      }), bands = [], j = 0, at2 = 0, i;
      list.forEach(function(r, k) {
        var e = P[P.length - 1];
        if (e && e[2] === null && e[1] === r - 1) {
          e[1] = r;
          at2 = r + 1;
          return;
        }
        if (r > at2) P.push([at2, r - 1, k ? -k : 0]);
        P.push([r, r, null]);
        at2 = r + 1;
      });
      if (at2 < s.n) P.push([at2, s.n - 1, -list.length]);
      P.still = 1;
      s.bands.forEach(function(b, k) {
        var z = s.at[k] + b.n, from = j;
        while (j < list.length && list[j] < z) j++;
        if (from === j) {
          bands.push(b);
          knit(bands, bands.length - 1);
          return;
        }
        if (j - from === b.n && !b.h) return;
        var out = new Uint8Array(b.n), nb = { n: b.n - (j - from), c: [] };
        for (i = from; i < j; i++) out[list[i] - s.at[k]] = 1;
        b.c.forEach(function(arr, slot) {
          if (!arr) return;
          see(b.n);
          var hs = b.h && b.h[slot] ? b.h[slot].slice() : null, to = [];
          for (var x = 0; x < arr.length; x++) if (!out[x]) to.push(arr[x]);
          else if (hs && typeof arr[x] !== "string") tally(ct, hs, slot, kinds(arr[x]), -1);
          nb.c[slot] = to;
          if (hs) (nb.h = nb.h || [])[slot] = hs;
        });
        if (b.x) {
          nb.x = new Uint8Array(nb.n);
          for (i = 0, k = 0; i < b.n; i++) if (!out[i]) nb.x[k++] = b.x[i];
        }
        if (nb.n) {
          bands.push(nb);
          knit(bands, bands.length - 1);
        }
      });
      return rowsDone(s, bands, P, ct);
    }
    function walkOf(s, a) {
      var key = JSON.stringify([a.k, a.cols, a.head ? 1 : 0, a.as, a.by, a.from, a.also ? 1 : 0, a.flat ? 1 : 0]), had = AHEAD.get(s);
      if (had && had.key === key) return had.w;
      var w = TIDIES[a.k](s, a);
      AHEAD.set(s, { key: key, w: w });
      return w;
    }
    function ahead(s, a) {
      var w = walkOf(a.apart && TAKESAPART[a.k] ? asunder(s) : s, a);
      return { more: w.more, sum: function() {
        return w.sum(a);
      } };
    }
    function whyTidy(s, a) {
      if (!tidyCols(s, a).length) return SAY.cols;
      if (a.k === "parts") {
        if (!String(a.by == null ? "" : a.by)) return SAY.sign;
        return merges(s).some(function(q) {
          return tidyCols(s, a).some(function(c) {
            return q[1] <= c && q[1] + q[3] - 1 > c;
          });
        }) ? SAY.merged : "";
      }
      if (a.k !== "once") return "";
      if (s.low) return SAY.low;
      var w = walkOf(s, a);
      w.more(ANY);
      return w.cuts(a) ? SAY.merged : "";
    }
    Object.keys(TIDIES).forEach(function(k) {
      ACTS[k] = function(s, a) {
        if (whyTidy(s, a)) return s;
        var w = walkOf(s, a), n2;
        w.more(ANY);
        n2 = w.sum(a).n;
        return n2 ? w.sheet(a) : s;
      };
    });
    var TABS = /* @__PURE__ */ new WeakMap(), BARES = /* @__PURE__ */ new WeakMap(), TOTAL = /^\s*(grand |sub-?)?(totals?|totaux|totales|sum|somme|suma)( g[e\u00e9]n[e\u00e9]ral)?\s*:?\s*$/i;
    function bareIn(s, k, c0, c1) {
      s = shown(s);
      var band = s.bands[k], slots = s.co.slice(c0, c1 + 1), key = slots.join(), had = BARES.get(band), out = [], L, i, j, v;
      if (!had) BARES.set(band, had = {});
      if (had[key]) return had[key];
      L = slots.map(function(x) {
        return band.c[x];
      }).filter(Boolean);
      if (!L.length) return had[key] = true;
      for (i = 0; i < band.n; i++) {
        for (j = 0; j < L.length; j++) {
          see(1);
          v = L[j][i];
          if (typeof v === "string" ? v !== "" : typeof v.fm === "string" || v.t !== "") break;
        }
        if (j === L.length) out.push(i);
      }
      return had[key] = out.length === band.n ? true : out;
    }
    function bare(s, c) {
      for (var k = 0, q; k < s.bands.length; k++) {
        q = bareIn(s, k, c, c);
        if (q !== true && (k || q[0] === 0 || q.length < s.bands[0].n - 1)) return false;
      }
      return true;
    }
    var MADE = /* @__PURE__ */ new WeakMap(), LOOKED = 64;
    function made(s, c) {
      var kept1 = MADE.get(s);
      if (!kept1) MADE.set(s, kept1 = {});
      if (kept1[c] !== void 0) return kept1[c];
      return kept1[c] = made1(s, c);
    }
    function made1(s, c) {
      if (c < 0 || c >= s.m) return null;
      if (s.ro && s.ro[s.co[c]] && !(s.mk && s.mk[s.co[c]])) return { own: true };
      var n2 = (s.ct[0][s.co[c]] || 0) - (isFm(val(s, 0, c)) ? 1 : 0), full2 = 0, k, q, i, r, v, r0 = -1, text2 = "", all = 0, one = 0, to = s.n - 1;
      if (n2 < 1 || n2 < 2 && to > 1) return null;
      for (k = 0; k < s.bands.length; k++) {
        q = bareIn(s, k, c, c);
        full2 += q === true ? 0 : s.bands[k].n - q.length;
      }
      if (stands(s, 0, c)) full2--;
      if (n2 * 2 <= full2) return null;
      for (k = 0; k < 2; k++) {
        for (r = r0 + 1 || 1, r0 = -1; r < s.n && r0 < 0; r++) {
          see(1);
          if (isFm(val(s, r, c))) r0 = r;
        }
        if (r0 < 0) return null;
        text2 = fmSeen(s, val(s, r0, c));
        all = one = 0;
        for (i = 0; i < Math.min(LOOKED, to); i++) {
          r = to <= LOOKED ? i + 1 : 1 + Math.floor(i * to / LOOKED);
          see(1);
          v = val(s, r, c);
          if (!isFm(v)) continue;
          all++;
          if (F().shift(text2, r - r0, 0) === fmSeen(s, v)) one++;
        }
        if (one * 2 > all || !all) return { r: r0, text: text2, n: n2, of: full2 };
      }
      return null;
    }
    function tables(s, head) {
      var key = head ? 1 : 0, had = TABS.get(s);
      if (had && had[key]) return had[key];
      if (!had) TABS.set(s, had = {});
      var out = [], V = values(s), end = body(s)[1], c, g, on = function(c2) {
        if (stands(s, 0, c2)) return true;
        if (c2 && s.n > 1 && isFm(val(s, 1, c2))) return false;
        for (var k = 0; k < s.bands.length; k++) if (bareIn(s, k, c2, c2) !== true) return true;
        return false;
      };
      if (!head && !V.head) {
        had[key] = [{ r: -1, a: 0, b: end - 1, c0: 0, c1: s.m - 1, heads: null }];
        return had[key];
      }
      var word = function(r2, c2) {
        return String(shows(s, r2, c2)).trim();
      }, same2 = function(t) {
        return ask.page.sourced() ? ask.page.header(t) : t.toLowerCase();
      };
      function part(c0, c1) {
        var from = -1, was = null, R = TR(), close = function(a, b) {
          var t = null, L = [], c2, r2, seen = {}, fine, fig = false;
          b = Math.min(b, end - 1);
          if (b < a) return;
          if (a === 0) t = { r: 0, a: 1, b: b, c0: c0, c1: c1 };
          else {
            for (c2 = c0; c2 <= c1; c2++) if (stands(s, a, c2)) L.push(c2);
            fine = b > a && L.length > (c1 > c0 ? 1 : 0) && L[L.length - 1] - L[0] === L.length - 1 && L.every(function(c3) {
              var t2 = word(a, c3), h = same2(t2), ok = !!h && !seen[h] && !R.tnum(t2) && !R.tdate(t2) && !isFm(val(s, a, c3));
              seen[h] = 1;
              fig = fig || !!(R.tnum(word(a + 1, c3)) || R.tdate(word(a + 1, c3)));
              return ok;
            });
            if (fine && (!was || fig || was.c0 !== L[0] || was.c1 !== L[L.length - 1] || was.heads.some(function(h) {
              return seen[same2(h)];
            }))) t = { r: a, a: a + 1, b: b, c0: L[0], c1: L[L.length - 1] };
          }
          if (!t) {
            if (was) was.b = b;
            return;
          }
          var idle = function(c3) {
            if (!word(t.r, c3)) return c3 > 0;
            for (var k2 = bandOf(s, t.a), i2; k2 < s.bands.length && s.at[k2] <= t.b; k2++) if (bareIn(s, k2, c3, c3) !== true) for (i2 = Math.max(t.a, s.at[k2]); i2 <= t.b && i2 < s.at[k2] + s.bands[k2].n; i2++) {
              see(1);
              if (stands(s, i2, c3)) return false;
            }
            return true;
          };
          while (t.c1 > t.c0 && idle(t.c1)) t.c1--;
          while (t.c0 < t.c1 && idle(t.c0)) t.c0++;
          t.heads = [];
          for (c2 = t.c0; c2 <= t.c1; c2++) t.heads.push(word(t.r, c2));
          was = t;
          out.push(t);
        };
        for (var k = 0, i, B, at2; k < s.bands.length; k++) {
          B = bareIn(s, k, c0, c1);
          at2 = s.at[k];
          if (B === true) {
            if (from >= 0) {
              close(from, at2 - 1);
              from = -1;
            }
            continue;
          }
          for (i = 0, r = 0; i <= B.length; i++) {
            var stop = i < B.length ? B[i] : s.bands[k].n;
            if (stop > r && from < 0) from = at2 + r;
            if (i < B.length && from >= 0) {
              close(from, at2 + stop - 1);
              from = -1;
            }
            r = stop + 1;
          }
        }
        if (from >= 0) close(from, s.n - 1);
      }
      var r = 0;
      for (c = 0; c < s.m; c = g + 1) {
        g = c;
        if (!on(c)) continue;
        while (g + 1 < s.m && on(g + 1)) g++;
        part(c, g);
      }
      out.forEach(function(t) {
        for (var c2 = t.c0; c2 <= t.c1 && t.b > t.a; c2++) if (stands(s, t.b, c2)) {
          if (TOTAL.test(word(t.b, c2))) t.b--;
          break;
        }
      });
      out = out.filter(function(t) {
        return t.b >= t.a;
      });
      return had[key] = out;
    }
    function supposed(s, over2) {
      var to = s;
      over2.forEach(function(q) {
        if (q[1] < s.m && q[2] !== shows(to, q[0], q[1])) to = act(to === s ? Object.assign({}, s) : to, { k: "put", at: [q[0], q[1]], t: q[2] });
      });
      return to;
    }
    function trial(s, text2, r, c, nf, over2) {
      if (over2) s = supposed(s, over2);
      if (s.lk && r && takes(s, s.co[c])) text2 = guarded(text2);
      var x = calc(s).trial(text2, r, c, nf);
      var y = { v: x.v, t: TR().tword({ t: x.t, nf: nf || void 0, fm: text2, calc: 1 }, void 0, null, false).t, aw: x.aw };
      if (x.box) {
        y.box = x.box;
        y.rows = x.rows;
      }
      if (x.no) y.no = x.no;
      return y;
    }
    var ANSWERS = /* @__PURE__ */ new WeakMap();
    function answer(s, r, c) {
      var v, x, y, q, k, had, out = null, b;
      if (!(r < s.n && c < s.m)) return null;
      v = val(s, r, c);
      if (!isFm(v)) {
        y = v === "" || typeof v !== "string" && !v.t ? lies(s, r, c) : null;
        b = y && spill(s, r, c);
        return b ? { by: y.at, box: b, fm: raw(s, y.at[0], y.at[1]) } : null;
      }
      if (v.ff) return null;
      b = spill(s, r, c);
      if (b) return { box: b };
      x = result(s, r, c);
      q = x && x.v && x.v.e === "#SPILL!" ? x.v.q || ["none"] : null;
      k = raw(s, r, c);
      if (!q && (v.fa || !F().before(k))) return null;
      had = ANSWERS.get(s) || {};
      ANSWERS.set(s, had);
      y = r + "," + c + "," + (x ? x.t : "") + "," + (q || []).join();
      if (y in had) return had[y];
      var T = q ? { box: x.v.size } : trial(s, k, r, c, v.nf), h = T.box ? T.box[0] : 1, w = T.box ? T.box[1] : 1;
      if (T.aw) return null;
      if (!q) out = T.box || T.t !== (x ? x.t : "") ? { old: 1, t: T.t, box: { r0: r, r1: r + h - 1, c0: c, c1: c + w - 1 } } : null;
      else {
        out = { no: x.v };
        if (q[0] === "lies") out.go = [q[3], q[4]];
        if (q[0] === "merge") out.go = [q[1], q[2]];
        if (q[0] === "cell" && T.box) {
          var z = Math.min(s.n, r + h) - 1, g = Math.min(s.m, c + w) - 1, l = [], n2 = 0, i, a, e;
          if (g > c) l.push({ r0: r, r1: r, c0: c + 1, c1: g });
          if (z > r) l.push({ r0: r + 1, r1: z, c0: c, c1: g });
          l.forEach(function(p) {
            for (i = p.c0; i <= p.c1; i++) for (e = bandOf(s, p.r0); e < s.bands.length && s.at[e] <= p.r1; e++) {
              a = s.bands[e].c[s.co[i]];
              if (!a) continue;
              for (var j = Math.max(p.r0, s.at[e]), u = Math.min(p.r1, s.at[e] + s.bands[e].n - 1); j <= u; j++) if (a[j - s.at[e]] !== "" && stood1(a[j - s.at[e]])) n2++;
            }
          });
          out.free = { n: n2, box: l };
        }
        if ((q[0] === "room" || q[0] === "foot") && !(s.most && (s.n + q[1] > s.most[0] || s.m + q[2] > s.most[1]))) out.room = [q[1], q[2]];
      }
      return had[y] = out;
    }
    function stood1(v) {
      return typeof v === "string" ? v !== "" : typeof v.fm === "string" || v.t !== "";
    }
    function tried(s, x) {
      var no = x.no && !(/^(room|foot)$/.test((x.no.q || [])[0]) && !(s.most && (s.n + x.no.q[1] > s.most[0] || s.m + x.no.q[2] > s.most[1]))) ? x.no : null, v = no || x.v;
      return { t: no ? no.e : x.t, e: v && (v.form || v.q ? v : v.e), box: x.box && !no ? x.box : null, rows: x.box && !no ? x.rows : null };
    }
    function found(s, key, look2) {
      see((look2.far ? 0 : look2.r1 - look2.r0) + key.r1 - key.r0 + 2);
      return calc(s).found(key, look2);
    }
    function listing(s, c, r0, r1) {
      var had = /* @__PURE__ */ new Map(), out = [], r, t;
      for (r = r0; r <= r1; r++) {
        t = String(shows(s, r, c));
        had.set(t, (had.get(t) || 0) + 1);
      }
      see(r1 - r0 + 1);
      had.forEach(function(n2, t2) {
        out.push([t2, n2]);
      });
      return out.sort(function(a, b) {
        return b[1] - a[1];
      });
    }
    Object.assign(hung, { asks: asks, saidOf: function(s, c, n2) {
      var A = asks(s, c);
      return { count: n2, old: !!A.now && A.top < A.now, kept: kept9(s, c) };
    }, byAsk: function(s) {
      return sorts(s, 1).by;
    }, dyes: dyes, dyesIn: dyesIn, dyed: dyed, owner: owner, spill: spill, stands: stands, copied: copied, stayed: stayed, sparks: sparks, figd: function(s, c) {
      return figd(s, c);
    }, footRow: footRow, adds: addsUp, addsAlike: addsAlike, addsKnown: addsKnown, addsHeld: addsHeld, addsSaid: addsSaid, addsKept: addsKept, addsDone: addsDone, footText: footText, sumRow: sumRow, perSet: function(s, slot) {
      return (s.tn || {})[slot];
    }, perNoted: perNoted, averaged: averaged, footTyped: function(was, s) {
      return footTyped(was, s) ? SAY.footTyped : "";
    }, tables: tables, trial: trial, tried: tried, answer: answer, found: found, listed: listing, bare: bare, made: made, runs: runs, rowsFrom: function(s, r, h) {
      return places1(s, runs(s), r, h);
    }, writes: writes, readAs: readAs, offer: offer, wordy: wordy, stood: stood, filterOf: filterOf, filterAs: filterAs, ahead: ahead, brings: brings, between: between, wordFor: wordFor, jump: jump, block: block, last: last, beside: beside, lines: lines, says: says, follow: follow, steps: steps, asOne: asOne, sumsUnits: sumsUnits, summed: summed, totalled: totalled, foots: foots, kind: kind, totals: totals, worn: worn, percent: percent, seek: seek, replaced: replaced, lands: function(s, a) {
      var q = carryOf(s, a);
      return q && carryBox(q);
    } });
    return {
      names: hung,
      theirs: {
        plainly: plainly,
        tieRead: tieRead,
        tieKeep: tieKeep,
        reading: reading,
        bandsOf0: bandsOf0,
        whyless: whyless,
        guarded: guarded,
        tieGrown: tieGrown,
        taken: taken,
        tieMoved: tieMoved,
        plan: plan,
        totalled: totalled,
        tiesOf: tiesOf,
        made: made,
        stands: stands,
        shutCols: shutCols,
        sumRow: sumRow,
        carryOf: carryOf,
        carryBox: carryBox,
        layBox: layBox,
        layOf: layOf,
        slideOf: slideOf,
        whyCarry: whyCarry,
        whyLay: whyLay,
        isOwn: isOwn,
        meet: meet,
        agreed: agreed,
        onMade: onMade,
        GROW: GROW,
        whyTie: whyTie,
        tiesIn: tiesIn,
        whyFold: whyFold,
        whySlide: whySlide,
        whyTidy: whyTidy,
        united: united
      }
    };
  }

  // packages/ground-words/src/cells-sentences.ts
  var COLUMN_WHY = {
    line: "Save the new column first: its formula reads the rows in the order of the data source.",
    full: "A data source holds up to twelve columns of your own. Remove one first.",
    only: "This column is worked out by its formula: a value is not typed in it. Change the formula, and every row follows.",
    one: "A formula here reads columns, not one cell: a newer file has another value there. Type the figure itself, or use the whole column.",
    self: "A formula cannot read its own column.",
    far: "A formula here reads the columns of this data source. To use another one, join the two by a column they both have.",
    bad: "This formula cannot be read: look at its quotes and brackets.",
    none: "This formula reads a column that is not there.",
    table: "Here a column is made: the look of the others is changed in Edit.",
    fills: "This formula fills several cells; a column needs one answer for each row."
  };

  // apps/bridge/src/carried/cells-app-alone.ts
  var names = { cutCellsAppAlone: { cellsAppAlone: cellsAppAlone, COLUMN_WHY: COLUMN_WHY, drawingRead: drawingRead } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/cells-app-alone.ts", "carried": ["cutCellsAppAlone"], "dropped": [], "where": [] });
})();
