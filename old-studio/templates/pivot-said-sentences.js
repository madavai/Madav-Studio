// Made by tools/bridge.mjs from apps/bridge/src/carried/pivot-said-sentences.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) {
    return (typeof x === "object" || typeof x === "function") && x !== null;
  };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name = offers[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order2 = list.carried.slice().sort(function(a, b) {
      return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0);
    });
    for (var i3 = 0; i3 < order2.length; i3 += 1) hang(shared, offered, list, order2[i3]);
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

  // packages/ground-counting/src/pivot.ts
  function pivotRules(ask) {
    var SEP = "", CUT = "", REST = "~", DENSE = 1048576, PCT = { row: 1, col: 1, tot: 1, par: 1, rup: 1, pdf: 1 };
    function column(vals) {
      var n2 = vals.length, v = new Float64Array(n2), has = new Uint8Array(n2), S = ask.exact().S, unit2 = true, most = 0, held = 0, i, x, u;
      for (i = 0; i < n2; i++) {
        x = vals[i];
        if (typeof x !== "number" || !isFinite(x)) continue;
        has[i] = 1;
        held++;
        v[i] = x;
        if (unit2) {
          u = Math.round(x * S);
          most += Math.abs(u);
          if (u / S !== x || most > 9007199254740991) unit2 = false;
        }
      }
      if (unit2) for (i = 0; i < n2; i++) v[i] = Math.round(v[i] * S);
      return { v: v, has: has, unit: unit2, gaps: held < n2 };
    }
    function pairs(every, pair) {
      var a = new Array(every.length), b = new Array(every.length), i, p;
      for (i = 0; i < a.length; i++) {
        p = pair(every[i]);
        a[i] = p ? p[0] : null;
        b[i] = p ? p[1] : null;
      }
      return [column(a), column(b)];
    }
    function regroup(G, fn) {
      var to = new Int32Array(G.keys.length), keys = [], at2 = {}, i, k;
      for (i = 0; i < G.keys.length; i++) {
        k = String(fn(G.keys[i]));
        if (!Object.prototype.hasOwnProperty.call(at2, k)) {
          at2[k] = keys.length;
          keys.push(k);
        }
        to[i] = at2[k];
      }
      var out = new Int32Array(G.at.length);
      for (i = 0; i < out.length; i++) out[i] = G.at[i] < 0 ? -1 : to[G.at[i]];
      return { at: out, keys: keys };
    }
    function bins(col, w) {
      var n2 = col.v.length, at2 = new Int32Array(n2), keys = [], seen = /* @__PURE__ */ new Map(), s = col.unit ? ask.exact().S : 1, whole2 = true, i, b, g, x;
      for (i = 0; i < n2; i++) {
        if (!col.has[i]) {
          g = seen.get("");
          if (g === void 0) {
            g = keys.length;
            seen.set("", g);
            keys.push("");
          }
          at2[i] = g;
          continue;
        }
        x = col.v[i] / s;
        if (whole2 && x % 1) whole2 = false;
        b = Math.floor(x / w);
        g = seen.get(b);
        if (g === void 0) {
          g = keys.length;
          seen.set(b, g);
          keys.push(String(Math.round(b * w * 1e6) / 1e6));
        }
        at2[i] = g;
      }
      return { at: at2, keys: keys, whole: whole2 && w % 1 === 0 };
    }
    function step(lo, hi) {
      var span = hi - lo || Math.abs(hi) || 1, p = Math.pow(10, Math.floor(Math.log(span / 8) / Math.LN10)), f = span / 8 / p;
      return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p;
    }
    function narrow(ln, tests) {
      if (!tests.length) return ln;
      var out = new Int32Array(ln.length), n2 = 0, i, j, t, m, ok;
      for (i = 0; i < ln.length; i++) {
        ok = true;
        for (j = 0; j < tests.length; j++) {
          t = tests[j];
          m = t.at[ln[i]];
          if (m >= 0 && t.drop[m]) {
            ok = false;
            break;
          }
        }
        if (ok) out[n2++] = ln[i];
      }
      return out.subarray(0, n2);
    }
    function moves(x) {
      return x.as === "dif" || x.as === "pdf";
    }
    function periods(pv, timed) {
      var e = pv.c[pv.c.length - 1];
      return e && timed(e) && pv.v.some(moves) ? pv.c.filter(timed) : null;
    }
    function two(pv, ln, each, n2) {
      if (pv.v.every(moves)) return { ln: each, on: null };
      var a = new Uint8Array(n2), b = new Uint8Array(n2), out = [], i;
      for (i = 0; i < ln.length; i++) a[ln[i]] = 1;
      for (i = 0; i < each.length; i++) b[each[i]] = 1;
      for (i = 0; i < n2; i++) if (a[i] || b[i]) out.push(i);
      var on = pv.v.map(function(x) {
        return moves(x) ? b : a;
      });
      on.all = a;
      return { ln: Int32Array.from(out), on: on };
    }
    function some(v, m) {
      var n2 = m.length, o = Object.assign({}, v, { on: m }), i;
      if (v.g) {
        var no = v.none == null || v.none < 0 ? v.g.keys.length : v.none, at2 = new Int32Array(n2);
        for (i = 0; i < n2; i++) at2[i] = m[i] ? v.g.at[i] : no;
        o.g = { at: at2, keys: v.g.keys };
        o.none = no;
        return o;
      }
      o.has = new Uint8Array(n2);
      if (v.v) o.v = new Float64Array(n2);
      for (i = 0; i < n2; i++) if (m[i]) {
        o.has[i] = v.has ? v.has[i] : 1;
        if (v.v) o.v[i] = v.v[i];
      }
      o.gaps = true;
      return o;
    }
    function work(pv, S) {
      var nr = pv.r.length, nc = pv.c.length, F = S.fields, add = S.add || ask.exact().add, X = ask.exact().S, V = S.vals, ln = S.ln, N, x, f, ON = S.on || null;
      if (ON) V = V.map(function(v, i) {
        return v && some(v, ON[i]);
      });
      if (F.length) {
        var keep = new Int32Array(ln.length), kn = 0;
        for (x = 0; x < ln.length; x++) {
          for (f = 0; f < F.length; f++) if (F[f].at[ln[x]] < 0) break;
          if (f === F.length) keep[kn++] = ln[x];
        }
        ln = keep.subarray(0, kn);
      }
      N = ln.length;
      var sig = JSON.stringify([pv.r, pv.c, pv.v[0] || 0]);
      function root() {
        return { n: 1, par: [-1], key: [""], at: null, F: null, up: null, paths: [""] };
      }
      function paths(L) {
        if (!L.paths || L.paths.length < L.n) {
          var up2 = paths(L.up), a = L.paths || (L.paths = []), i;
          for (i = a.length; i < L.n; i++) a.push((L.up.up ? up2[L.par[i]] + SEP : "") + L.key[i]);
          L.find = null;
        }
        return L.paths;
      }
      function find(L, p) {
        if (!L.find) {
          var a = paths(L), m = L.find = /* @__PURE__ */ new Map(), i;
          for (i = 0; i < a.length; i++) m.set(a[i], i);
        }
        var id = L.find.get(p);
        return id === void 0 ? -1 : id;
      }
      function kids(L) {
        if (!L.kids || L.kn !== L.n) {
          var k = L.kids = [], i;
          for (i = 0; i < L.up.n; i++) k.push([]);
          for (i = 0; i < L.n; i++) k[L.par[i]].push(i);
          L.kn = L.n;
        }
        return L.kids;
      }
      function pairOf(A, B) {
        var nB = B.n, size = A.n * nB, at2 = new Int32Array(N), n2 = 0, idx = null, ka = null, kb = null, i, k, s, a, b;
        if (size <= DENSE) {
          n2 = size;
          for (i = 0; i < N; i++) at2[i] = (A.at ? A.at[i] : 0) * nB + (B.at ? B.at[i] : 0);
        } else {
          idx = /* @__PURE__ */ new Map();
          ka = [];
          kb = [];
          for (i = 0; i < N; i++) {
            a = A.at ? A.at[i] : 0;
            b = B.at ? B.at[i] : 0;
            k = a * nB + b;
            s = idx.get(k);
            if (s === void 0) {
              s = n2++;
              idx.set(k, s);
              ka.push(a);
              kb.push(b);
            }
            at2[i] = s;
          }
        }
        var lines = new Int32Array(n2);
        for (i = 0; i < N; i++) lines[at2[i]]++;
        return { at: at2, n: n2, nA: A.n, nB: nB, idx: idx, ka: ka, kb: kb, lines: lines, vals: [], A: A, B: B };
      }
      function occOf(Pr) {
        if (!Pr.occ) {
          var o = [], s;
          for (s = 0; s < Pr.n; s++) if (Pr.lines[s]) o.push(s);
          Pr.occ = Int32Array.from(o);
        }
        return Pr.occ;
      }
      function rolled(Fp, A, B, par, cols) {
        var nB = B.n, size = A.n * nB, dense = size <= DENSE, occ = occOf(Fp), m = occ.length, to = new Int32Array(m), lines = dense ? new Int32Array(size) : [], idx = dense ? null : /* @__PURE__ */ new Map(), ka = dense ? null : [], kb = dense ? null : [], mine = [], n2 = dense ? size : 0, x2, s, a, b, k, t;
        for (x2 = 0; x2 < m; x2++) {
          s = occ[x2];
          if (Fp.idx) {
            a = Fp.ka[s];
            b = Fp.kb[s];
          } else {
            a = s / Fp.nB | 0;
            b = s - a * Fp.nB;
          }
          if (cols) b = par ? par[b] : 0;
          else a = par ? par[a] : 0;
          if (dense) t = a * nB + b;
          else {
            k = a * nB + b;
            t = idx.get(k);
            if (t === void 0) {
              t = n2++;
              idx.set(k, t);
              lines.push(0);
              ka.push(a);
              kb.push(b);
            }
          }
          if (!lines[t]) mine.push(t);
          lines[t] += Fp.lines[s];
          to[x2] = t;
        }
        return { at: null, n: n2, nA: A.n, nB: nB, idx: idx, ka: ka, kb: kb, lines: dense ? lines : Int32Array.from(lines), vals: [], A: A, B: B, from: Fp, to: to, occ: Int32Array.from(mine) };
      }
      function atOf(Pr) {
        if (Pr.at) return Pr.at;
        var A = Pr.A, B = Pr.B, nB = Pr.nB, at2 = Pr.at = new Int32Array(N), i;
        if (!Pr.idx) for (i = 0; i < N; i++) at2[i] = (A.at ? A.at[i] : 0) * nB + (B.at ? B.at[i] : 0);
        else for (i = 0; i < N; i++) at2[i] = Pr.idx.get((A.at ? A.at[i] : 0) * nB + (B.at ? B.at[i] : 0));
        return at2;
      }
      function slot(Pr, a, b) {
        if (a >= Pr.nA || b >= Pr.nB) return -1;
        if (!Pr.idx) return a * Pr.nB + b;
        var s = Pr.idx.get(a * Pr.nB + b);
        return s === void 0 ? -1 : s;
      }
      function fill(Pr, v, vi2) {
        var o = fill0(Pr, v, vi2), a, i;
        if (v.on && !o.l) {
          a = atOf(Pr);
          o.l = new Int32Array(Pr.n);
          for (i = 0; i < N; i++) if (v.on[ln[i]]) o.l[a[i]]++;
        }
        return o;
      }
      function fill0(Pr, v, vi2) {
        var n2 = Pr.n, at2 = null, col = v.v, has = v.has, ag = v.ag, o = { ag: ag }, i, j, s, y, d2;
        if (v.g) {
          var none = v.none == null ? -1 : v.none;
          if (ag !== "diff") {
            o.ag = "count";
            if (none < 0) {
              o.c = Pr.lines;
              return o;
            }
            if (Pr.from && vi2 != null) return up(Pr, filled(Pr.from, vi2));
            at2 = atOf(Pr);
            o.c = new Int32Array(n2);
            for (i = 0; i < N; i++) if (v.g.at[ln[i]] !== none) o.c[at2[i]]++;
            return o;
          }
          at2 = atOf(Pr);
          o.set = new Array(n2);
          for (i = 0; i < N; i++) {
            j = v.g.at[ln[i]];
            if (j === none) continue;
            s = at2[i];
            (o.set[s] || (o.set[s] = /* @__PURE__ */ new Set())).add(j);
          }
          return o;
        }
        if ((ag === "count" || !col) && !has) {
          o.ag = "count";
          o.c = Pr.lines;
          return o;
        }
        if (Pr.from && vi2 != null && (ag === "count" || !col || ag === "min" || ag === "max" || (ag === "sum" || ag === "avg") && v.unit)) return up(Pr, filled(Pr.from, vi2));
        at2 = atOf(Pr);
        if (ag === "count" || !col) {
          o.ag = "count";
          o.c = new Int32Array(n2);
          for (i = 0; i < N; i++) if (has[ln[i]]) o.c[at2[i]]++;
          return o;
        }
        if (ag === "sum" || ag === "avg") {
          o.s = new Float64Array(n2);
          if (ag === "avg" || has && v.gaps) o.c = new Int32Array(n2);
          if (v.unit) {
            o.u = new Float64Array(n2);
            for (i = 0; i < N; i++) {
              j = ln[i];
              o.u[at2[i]] += col[j];
            }
            for (s = 0; s < n2; s++) o.s[s] = o.u[s] / X;
          } else for (i = 0; i < N; i++) {
            j = ln[i];
            if (!has || has[j]) o.s[at2[i]] = add(o.s[at2[i]], col[j]);
          }
          if (o.c) {
            for (i = 0; i < N; i++) if (!has || has[ln[i]]) o.c[at2[i]]++;
          }
          return o;
        }
        if (ag === "div") {
          o.s = new Float64Array(n2);
          o.c = new Float64Array(n2);
          o.k = v.by || 1;
          [[v.two[0], o.s], [v.two[1], o.c]].forEach(function(q) {
            var w = q[0], to = q[1], i2, j2;
            for (i2 = 0; i2 < N; i2++) {
              j2 = ln[i2];
              if (has[j2]) to[at2[i2]] = w.unit ? to[at2[i2]] + w.v[j2] : add(to[at2[i2]], w.v[j2]);
            }
            if (w.unit) for (i2 = 0; i2 < n2; i2++) to[i2] /= X;
          });
          return o;
        }
        d2 = v.unit ? X : 1;
        if (ag === "min" || ag === "max") {
          o.x = new Float64Array(n2).fill(ag === "min" ? Infinity : -Infinity);
          for (i = 0; i < N; i++) {
            j = ln[i];
            if (has && !has[j]) continue;
            y = col[j] / d2;
            s = at2[i];
            if (ag === "min" ? y < o.x[s] : y > o.x[s]) o.x[s] = y;
          }
          return o;
        }
        if (ag === "diff") {
          o.set = new Array(n2);
          for (i = 0; i < N; i++) {
            j = ln[i];
            if (has && !has[j]) continue;
            s = at2[i];
            (o.set[s] || (o.set[s] = /* @__PURE__ */ new Set())).add(col[j]);
          }
          return o;
        }
        o.list = new Array(n2);
        for (i = 0; i < N; i++) {
          j = ln[i];
          if (has && !has[j]) continue;
          s = at2[i];
          (o.list[s] || (o.list[s] = [])).push(col[j] / d2);
        }
        return o;
      }
      function filled(Pr, vi2) {
        if (Pr.vals[vi2]) return Pr.vals[vi2];
        var v = V[vi2], ag = agOf(vi2), w;
        for (w = 0; w < vi2; w++) if (V[w] && Pr.vals[w] && V[w].on === v.on && agOf(w) === ag && (v.g ? V[w].g === v.g : !V[w].g && V[w].v === v.v && V[w].has === v.has && !!V[w].unit === !!v.unit)) return Pr.vals[vi2] = Pr.vals[w];
        return Pr.vals[vi2] = fill(Pr, Object.assign({}, v, { ag: ag }), vi2);
      }
      function up(Pr, f2) {
        var n2 = Pr.n, occ = Pr.from.occ, to = Pr.to, m = occ.length, o = { ag: f2.ag }, x2, t, y;
        if (f2.c) {
          o.c = new Int32Array(n2);
          for (x2 = 0; x2 < m; x2++) o.c[to[x2]] += f2.c[occ[x2]];
        }
        if (f2.u) {
          o.u = new Float64Array(n2);
          for (x2 = 0; x2 < m; x2++) o.u[to[x2]] += f2.u[occ[x2]];
          o.s = new Float64Array(n2);
          for (t = 0; t < n2; t++) o.s[t] = o.u[t] / X;
        }
        if (f2.l) {
          o.l = new Int32Array(n2);
          for (x2 = 0; x2 < m; x2++) o.l[to[x2]] += f2.l[occ[x2]];
        }
        if (f2.x) {
          o.x = new Float64Array(n2).fill(f2.ag === "min" ? Infinity : -Infinity);
          for (x2 = 0; x2 < m; x2++) {
            y = f2.x[occ[x2]];
            t = to[x2];
            if (f2.ag === "min" ? y < o.x[t] : y > o.x[t]) o.x[t] = y;
          }
        }
        return o;
      }
      function rawOf(o, Pr, s) {
        var a, n2, h, m, t, i, L = o.l || Pr.lines;
        switch (o.ag) {
          case "count":
            return L[s] ? o.c[s] : null;
          case "sum":
            return (o.c ? o.c[s] : L[s]) ? o.s[s] : null;
          case "avg":
            return o.c[s] ? o.s[s] / o.c[s] : null;
          case "div":
            return o.c[s] ? o.s[s] * o.k / o.c[s] : null;
          case "min":
          case "max":
            return isFinite(o.x[s]) ? o.x[s] : null;
          case "diff":
            return L[s] && o.set[s] ? o.set[s].size : null;
        }
        a = o.list[s];
        if (!a || !a.length) return null;
        n2 = a.length;
        if (o.ag === "med") {
          if (!a.sorted) {
            a.sort(function(p, q) {
              return p - q;
            });
            a.sorted = 1;
          }
          h = n2 >> 1;
          return n2 % 2 ? a[h] : (a[h - 1] + a[h]) / 2;
        }
        if (n2 < 2) return null;
        for (m = 0, i = 0; i < n2; i++) m += a[i];
        m /= n2;
        for (t = 0, i = 0; i < n2; i++) t += (a[i] - m) * (a[i] - m);
        return Math.sqrt(t / (n2 - 1));
      }
      function agOf(vi2) {
        var v = V[vi2], x2 = pv.v[vi2];
        return v.g ? x2.ag === "diff" ? "diff" : "count" : x2.ag || v.own || "sum";
      }
      var ASKED = {}, PAIRS = {};
      function asked(vi2, i, j) {
        var id = vi2 + ":" + i + ":" + j;
        if (ASKED[id]) return ASKED[id];
        var m = ASKED[id] = /* @__PURE__ */ new Map(), A = S.ask ? S.ask(vi2, i, j, keptOf(W.R, i), keptOf(W.C, j), sig) : null;
        if (!A) return m;
        if (!i && !j) {
          if (A.total != null) m.set("0|0", A.total);
          return m;
        }
        Object.keys(A.v || {}).forEach(function(k) {
          var cut = i && j ? k.indexOf(CUT) : -1, a = i ? node(W.R, i, cut < 0 ? k : k.slice(0, cut)) : 0, b = j ? node(W.C, j, cut < 0 ? k : k.slice(cut + 1)) : 0;
          if (a >= 0 && b >= 0 && A.v[k] != null) m.set(a + "|" + b, A.v[k]);
        });
        return m;
      }
      function node(Ls, i, p) {
        var L = Ls[i], id = find(L, p);
        if (id >= 0 || !i) return id;
        var cut = p.lastIndexOf(SEP), up2 = node(Ls, i - 1, cut < 0 ? "" : p.slice(0, cut));
        if (up2 < 0) return -1;
        id = L.n++;
        L.par.push(up2);
        L.key.push(cut < 0 ? p : p.slice(cut + 1));
        L.paths.push(p);
        L.find.set(p, id);
        return id;
      }
      function keptOf(Ls, i) {
        var out = [], d2;
        for (d2 = 1; d2 <= i; d2++) out.push(Ls[d2].kept || null);
        return out;
      }
      function raw(vi2, i, a, j, b) {
        if (!V[vi2]) {
          var q = asked(vi2, i, j).get(a + "|" + b);
          return q === void 0 ? null : q;
        }
        var Pr = PAIRS[i + ":" + j], s = slot(Pr, a, b);
        if (s < 0) return null;
        return rawOf(filled(Pr, vi2), Pr, s);
      }
      function grow(Ls, d2, e, G, cols) {
        var prev = Ls[d2 - 1], at2 = new Int32Array(N), par = [], key = [], n1 = G.keys.length + 1, tab = prev.n * n1 <= DENSE ? new Int32Array(prev.n * n1).fill(-1) : null, idx = tab ? null : /* @__PURE__ */ new Map(), i, p, m, k, id;
        if (tab) for (i = 0; i < N; i++) {
          p = prev.at ? prev.at[i] : 0;
          m = G.at[ln[i]];
          k = p * n1 + m;
          id = tab[k];
          if (id < 0) {
            id = tab[k] = par.length;
            par.push(p);
            key.push(G.keys[m]);
          }
          at2[i] = id;
        }
        else for (i = 0; i < N; i++) {
          p = prev.at ? prev.at[i] : 0;
          m = G.at[ln[i]];
          k = p * n1 + m;
          id = idx.get(k);
          if (id === void 0) {
            id = par.length;
            idx.set(k, id);
            par.push(p);
            key.push(G.keys[m]);
          }
          at2[i] = id;
        }
        var L = Ls[d2] = { n: par.length, par: par, key: key, at: at2, F: G, up: prev, e: e };
        var cut = !cols && d2 === nr && nr > 1 && pv.cut ? pv.cut : 0;
        if (!(e.top || e.min != null || cut) || !pv.v.length || cut && L.n <= cut + 1) return;
        var val = new Array(L.n), rootL = root(), Pr, o;
        if (V[0]) {
          Pr = cols ? pairOf(rootL, L) : pairOf(L, rootL);
          o = fill(Pr, Object.assign({}, V[0], { ag: agOf(0) }));
          for (i = 0; i < L.n; i++) val[i] = rawOf(o, Pr, i);
        } else {
          var before = keptOf(Ls, d2 - 1).concat([null]), A = S.ask ? cols ? S.ask(0, 0, d2, [], before, sig + "?") : S.ask(0, d2, 0, before, [], sig + "?") : null, ps = paths(L);
          for (i = 0; i < L.n; i++) val[i] = A && A.v && A.v[ps[i]] != null ? A.v[ps[i]] : null;
        }
        var ks = kids(L), to = new Int32Array(L.n).fill(-1), np = [], nk = [], kept = /* @__PURE__ */ new Map(), ups = paths(prev), big = null, hid = [];
        if (cut) {
          big = new Uint8Array(L.n);
          Array.from({ length: L.n }, function(x2, a) {
            return a;
          }).sort(function(a, b) {
            return (val[b] || 0) - (val[a] || 0) || a - b;
          }).slice(0, cut).forEach(function(a) {
            big[a] = 1;
          });
        }
        ks.forEach(function(list, pa) {
          var s = list.slice().sort(function(a, b) {
            return (val[b] == null ? -Infinity : val[b]) - (val[a] == null ? -Infinity : val[a]);
          }), stay = s;
          if (big) stay = s.filter(function(a) {
            return big[a];
          });
          if (e.min != null) stay = stay.filter(function(a) {
            return val[a] != null && val[a] >= e.min;
          });
          if (e.top && stay.length > e.top + (stay.length === s.length ? 1 : 0)) stay = stay.slice(0, e.top);
          if (stay.length === s.length) {
            list.forEach(function(a) {
              to[a] = np.length;
              np.push(pa);
              nk.push(key[a]);
            });
            return;
          }
          var on = {};
          stay.forEach(function(a) {
            on[a] = 1;
          });
          var set = /* @__PURE__ */ new Set();
          list.forEach(function(a) {
            if (on[a]) {
              to[a] = np.length;
              np.push(pa);
              nk.push(key[a]);
              set.add(key[a]);
            }
          });
          var rest = np.length;
          np.push(pa);
          nk.push(REST);
          list.forEach(function(a) {
            if (!on[a]) to[a] = rest;
          });
          kept.set(ups[pa], set);
          if (big) hid.push(rest);
        });
        for (i = 0; i < N; i++) at2[i] = to[at2[i]];
        L.was = L.n;
        L.n = np.length;
        L.par = np;
        L.key = nk;
        L.kids = null;
        L.paths = null;
        L.find = null;
        if (kept.size) L.kept = kept;
        if (hid.length) {
          L.hid = new Uint8Array(L.n);
          hid.forEach(function(a) {
            L.hid[a] = 1;
          });
        }
      }
      var W = { pv: pv, n: N, F: F, nr: nr, nc: nc, R: [root()], C: [root()] }, d;
      for (d = 1; d <= nr; d++) grow(W.R, d, pv.r[d - 1], F[d - 1], false);
      for (d = 1; d <= nc; d++) grow(W.C, d, pv.c[d - 1], F[nr + d - 1], true);
      var vi, i0, j0;
      for (i0 = nr; i0 >= 0; i0--) for (j0 = nc; j0 >= 0; j0--) PAIRS[i0 + ":" + j0] = i0 === nr && j0 === nc ? pairOf(W.R[nr], W.C[nc]) : i0 < nr ? rolled(PAIRS[i0 + 1 + ":" + j0], W.R[i0], W.C[j0], i0 ? W.R[i0 + 1].par : null, false) : rolled(PAIRS[i0 + ":" + (j0 + 1)], W.R[i0], W.C[j0], j0 ? W.C[j0 + 1].par : null, true);
      for (vi = 0; vi < pv.v.length; vi++) for (i0 = 0; i0 <= nr; i0++) for (j0 = 0; j0 <= nc; j0++) {
        if (V[vi]) raw(vi, i0, 0, j0, 0);
        else asked(vi, i0, j0);
      }
      var vis = null, a0;
      if (nr > 1 && W.R[nr].hid) {
        vis = [];
        for (d = 1; d <= nr; d++) vis[d] = new Uint8Array(W.R[d].n);
        for (a0 = 0; a0 < W.R[nr].n; a0++) vis[nr][a0] = W.R[nr].hid[a0] ? 0 : 1;
        for (d = nr; d > 1; d--) for (a0 = 0; a0 < W.R[d].n; a0++) if (vis[d][a0]) vis[d - 1][W.R[d].par[a0]] = 1;
      }
      W.R.concat(W.C).forEach(function(L) {
        if (L.up) kids(L);
      });
      Object.keys(PAIRS).forEach(function(k) {
        var Pr = PAIRS[k];
        Pr.at = Pr.from = Pr.to = Pr.occ = Pr.ka = Pr.kb = Pr.A = Pr.B = null;
        Pr.vals.forEach(function(o) {
          if (o) o.u = null;
        });
      });
      function kind(L) {
        return L.F && L.F.kind ? L.F.kind : "word";
      }
      function label(L, id) {
        var k = L.key[id];
        if (k === REST) return "All others";
        var nm = L.F && L.F.names;
        return nm ? nm(k) : k;
      }
      var ORD = {};
      function order2(Ls, i, list, so, cols) {
        var id = (cols ? "c" : "r") + i + "|" + (list.length ? Ls[i].par[list[0]] : -1) + "|" + (so ? so.name ? "n" + so.dir : so.v + ":" + so.j + ":" + so.b + ":" + so.dir : "");
        if (!ORD[id] || ORD[id].n !== list.length) {
          ORD[id] = order0(Ls, i, list, so, cols);
          ORD[id].n = list.length;
        }
        return ORD[id];
      }
      function order0(Ls, i, list, so, cols) {
        var L = Ls[i], kd = kind(L), by = "v", dir = -1, val = null;
        if (so && !so.name) {
          dir = so.dir;
          val = function(a) {
            return raw(so.v, i, a, so.j, so.b);
          };
        } else if (kd === "day") by = "k";
        else if (kd === "fig") by = "f";
        else if (so || S.byName || !pv.v.length) by = "n";
        else val = function(a) {
          return cols ? raw(0, 0, 0, i, a) : raw(0, i, a, 0, 0);
        };
        if (by !== "v") dir = so && so.name ? so.dir : 1;
        var memo = {}, q, e;
        for (q = 0; q < list.length; q++) {
          e = list[q];
          memo[e] = by === "v" ? val(e) : by === "f" ? +L.key[e] : by === "k" ? L.key[e] : String(label(L, e));
        }
        var byN = by === "n" && ask.sorter(list.map(function(z) {
          return memo[z];
        }), L.F && L.F.sheet);
        return list.slice().sort(function(a, b) {
          var ra = L.key[a] === REST, rb = L.key[b] === REST;
          if (ra || rb) return ra === rb ? 0 : ra ? 1 : -1;
          if (by === "f" && (L.key[a] === "" || L.key[b] === "")) return L.key[a] === L.key[b] ? 0 : L.key[a] === "" ? 1 : -1;
          var x2 = memo[a], y = memo[b];
          if (by === "v" && (x2 == null || y == null)) return x2 == null ? y == null ? a - b : 1 : -1;
          if (by === "k") return (x2 < y ? -1 : x2 > y ? 1 : 0) * dir;
          if (by === "f") return (x2 - y) * dir;
          if (by === "n") return (byN ? byN(x2, y) : x2.localeCompare(y)) * dir || a - b;
          return (x2 - y) * dir || a - b;
        });
      }
      W.cols = function() {
        var out = [], C = W.C;
        var away = function(j, a) {
          return pv.c[j - 1].rest === 0 && C[j].key[a] === REST;
        };
        if (nc) order2(C, 1, kids(C[1])[0], null, true).forEach(function(a) {
          if (away(1, a)) return;
          if (nc > 1) {
            order2(C, 2, kids(C[2])[a], null, true).forEach(function(b) {
              if (!away(2, b)) out.push({ j: 2, b: b, up: a });
            });
            if (pv.sub !== 0) out.push({ j: 1, b: a, sub: true });
          } else out.push({ j: 1, b: a, up: 0 });
        });
        if (!nc || pv.tot !== 0) out.push({ j: 0, b: 0, grand: true });
        return out;
      };
      W.colId = function(c) {
        return c.grand ? "*" : c.j + ":" + paths(W.C[c.j])[c.b];
      };
      W.col = function(id) {
        if (id === "*") return { j: 0, b: 0, grand: true };
        var cut = id.indexOf(":"), j = +id.slice(0, cut), b = j >= 1 && j <= nc ? find(W.C[j], id.slice(cut + 1)) : -1;
        return b < 0 ? null : { j: j, b: b };
      };
      W.folded = function(cols, d2) {
        return !!(cols ? W.C : W.R)[d2 + 1].kept;
      };
      W.was = function(cols, d2) {
        var L = (cols ? W.C : W.R)[d2 + 1];
        return L.was || L.n;
      };
      W.rowId = function(r) {
        return r.i + ":" + paths(W.R[r.i])[r.a];
      };
      W.opens = function(id, open) {
        return open && id in open ? !!open[id] : pv.st === "shut" === (pv.op || []).indexOf(id) >= 0;
      };
      W.look = function(p) {
        pv = p;
        return W;
      };
      W.label = function(cols, i, id) {
        return label((cols ? W.C : W.R)[i], id);
      };
      W.keyOf = function(cols, i, id) {
        return (cols ? W.C : W.R)[i].key[id];
      };
      W.rows = function(view) {
        view = view || {};
        var R = W.R, out = [], side = pv.lay === "side" && nr > 1, so = null, open = view.open || {}, hit = view.hit || null, seen = null, i, a, nosub = pv.sub === 0;
        if (view.sort && view.sort.name) so = { name: 1, dir: view.sort.dir || 1 };
        else if (view.sort) {
          var c = W.col(view.sort.c);
          if (c && pv.v[view.sort.v]) so = { v: view.sort.v, j: c.j, b: c.b, dir: view.sort.dir || -1 };
        }
        if (hit) {
          seen = [];
          for (i = 1; i <= nr; i++) {
            seen[i] = new Uint8Array(R[i].n);
            for (a = 0; a < R[i].n; a++) if (hit(i, a)) seen[i][a] = 1;
          }
          for (i = nr; i > 1; i--) for (a = 0; a < R[i].n; a++) if (seen[i][a]) seen[i - 1][R[i].par[a]] |= 2;
        }
        (function walk(i2, pa, lead, under) {
          if (i2 > nr) return;
          order2(R, i2, kids(R[i2])[pa], so, false).forEach(function(a2) {
            if (vis && !vis[i2][a2] || hit && !under && !seen[i2][a2] || pv.r[i2 - 1].rest === 0 && R[i2].key[a2] === REST) return;
            var own = !!hit && !!(seen[i2][a2] & 1), grp = i2 < nr, id = i2 + ":" + paths(R[i2])[a2], op = grp && (hit ? true : W.opens(id, open));
            if (!side || !op) {
              out.push({ i: i2, a: a2, d: i2 - 1, open: grp ? op : null, lead: side ? lead : null, bare: nosub && op });
              if (op) walk(i2 + 1, a2, null, under || own);
            } else {
              walk(i2 + 1, a2, lead.concat([{ i: i2, a: a2 }]), under || own);
              if (!nosub) out.push({ i: i2, a: a2, d: i2 - 1, sub: true });
            }
            if (side) lead = [];
          });
        })(1, 0, side ? [] : null, false);
        if (!nr || pv.tot !== 0) out.push({ i: 0, a: 0, d: 0, total: true });
        return out;
      };
      W.groups = function() {
        var out = [], i, a;
        for (i = 1; i < nr; i++) for (a = 0; a < W.R[i].n; a++) out.push(i + ":" + paths(W.R[i])[a]);
        return out;
      };
      W.raw = function(vi2, r, c) {
        return raw(vi2, r.i, r.a, c.j, c.b);
      };
      var HELD = {};
      function held(vi2, b) {
        var h = HELD[vi2], x2;
        if (!h) {
          h = HELD[vi2] = {};
          for (x2 = 0; x2 < N; x2++) if (ON[vi2][ln[x2]]) h[W.C[nc].at[x2]] = 1;
        }
        return !!h[b];
      }
      W.shown = function(vi2, r, c, cols) {
        var as = pv.v[vi2].as || "", q = raw(vi2, r.i, r.a, c.j, c.b), out = { v: q, as: PCT[as] ? "pct" : as === "idx" ? "idx" : as === "rank" || as === "rnk" ? "rank" : "", signed: as === "dif" || as === "pdf" };
        if (!as || q == null && as !== "run" && as !== "rup") return out;
        var of = function(t2) {
          return t2 ? q / t2 * 100 : null;
        }, sib, at2, t, k, b, y, any;
        if (as === "row") out.v = of(raw(vi2, r.i, r.a, 0, 0));
        else if (as === "col") out.v = of(raw(vi2, 0, 0, c.j, c.b));
        else if (as === "tot") out.v = of(raw(vi2, 0, 0, 0, 0));
        else if (as === "par") out.v = of(r.i ? raw(vi2, r.i - 1, W.R[r.i].par[r.a], c.j, c.b) : q);
        else if (as === "idx") {
          var ra = raw(vi2, r.i, r.a, 0, 0), cb = raw(vi2, 0, 0, c.j, c.b), g = raw(vi2, 0, 0, 0, 0);
          out.v = ra && cb ? q * g / (ra * cb) : null;
        } else if (as === "rank" || as === "rnk") {
          if (!r.i || W.R[r.i].key[r.a] === REST) {
            out.v = null;
            return out;
          }
          sib = kids(W.R[r.i])[W.R[r.i].par[r.a]];
          for (t = 1, k = 0; k < sib.length; k++) {
            if (W.R[r.i].key[sib[k]] === REST) continue;
            y = raw(vi2, r.i, sib[k], c.j, c.b);
            if (y != null && (as === "rank" ? y > q : y < q)) t++;
          }
          out.v = t;
        } else {
          sib = (cols || []).filter(function(z) {
            return !z.sub && !z.grand && z.j === c.j && z.up === c.up && (!ON || !moves(pv.v[vi2]) || held(vi2, z.b));
          });
          at2 = -1;
          sib.forEach(function(z, n2) {
            if (z.b === c.b) at2 = n2;
          });
          if (at2 < 0 || c.sub || c.grand) {
            out.v = null;
            return out;
          }
          if (as === "dif" || as === "pdf") {
            b = at2 ? raw(vi2, r.i, r.a, c.j, sib[at2 - 1].b) : null;
            out.v = b == null ? null : as === "dif" ? q - b : b > 0 ? (q - b) / b * 100 : null;
            if (as === "pdf" && b != null && b <= 0) out.dash = true;
          } else {
            for (t = 0, any = false, k = 0; k <= at2; k++) {
              y = raw(vi2, r.i, r.a, c.j, sib[k].b);
              if (y != null) any = true;
              t += y || 0;
            }
            if (!any) {
              out.v = null;
              return out;
            }
            if (as === "run") out.v = t;
            else {
              for (y = t, k = at2 + 1; k < sib.length; k++) y += raw(vi2, r.i, r.a, c.j, sib[k].b) || 0;
              out.v = y ? t / y * 100 : null;
            }
          }
        }
        return out;
      };
      W.what = function(r, c, vi2) {
        var Pr = PAIRS[r.i + ":" + c.j], s = Pr ? slot(Pr, r.a, c.b) : -1, own = [], i, a;
        for (i = r.i, a = r.a; i >= 1; a = W.R[i].par[a], i--) own.unshift([i - 1, W.R[i].key[a]]);
        var across = [];
        for (i = c.j, a = c.b; i >= 1; a = W.C[i].par[a], i--) across.unshift([nr + i - 1, W.C[i].key[a]]);
        return { n: s < 0 ? null : ON ? vi2 == null ? null : W.lines(r, c, vi2).length : Pr.lines[s], row: own, col: across };
      };
      W.lines = function(r, c, vi2) {
        var M = ON && (ON[vi2] || ON.all), A = W.R[r.i].at, B = W.C[c.j].at, out = [], x2;
        for (x2 = 0; x2 < N; x2++) if ((!M || M[ln[x2]]) && (!A || A[x2] === r.a) && (!B || B[x2] === c.b)) out.push(ln[x2]);
        return out;
      };
      return W;
    }
    function group(every, c) {
      var at2 = new Int32Array(every.length), keys = [], seen = /* @__PURE__ */ new Map(), i, v, k, g, f = typeof c === "function" ? c : null;
      for (i = 0; i < every.length; i++) {
        v = every[i] ? f ? f(every[i]) : every[i][c] : void 0;
        if (v == null) {
          at2[i] = -1;
          continue;
        }
        k = String(v);
        g = seen.get(k);
        if (g === void 0) {
          g = keys.length;
          seen.set(k, g);
          keys.push(k);
        }
        at2[i] = g;
      }
      return { at: at2, keys: keys };
    }
    function fields(A) {
      var PE = ask.periods(), every = A.every;
      function nice2(x) {
        x = Math.round(x * 1e6) / 1e6;
        return x;
      }
      function col(k) {
        return A.once("pvc|" + k, function() {
          var of = A.fig(k), a = new Array(every.length), i;
          for (i = 0; i < a.length; i++) a[i] = of(every[i]);
          return column(a);
        });
      }
      function stepOf(e) {
        if (e.w) return e.w;
        return A.once("pvw|" + e.k, function() {
          var c = col(e.k), s = c.unit ? ask.exact().S : 1, lo = Infinity, hi = -Infinity, i;
          for (i = 0; i < c.v.length; i++) if (c.has[i]) {
            lo = Math.min(lo, c.v[i] / s);
            hi = Math.max(hi, c.v[i] / s);
          }
          return isFinite(lo) ? step(lo, hi) : 1;
        });
      }
      function member(e, v) {
        var n2 = A.name(e.k, v);
        return A.kind(e.k) === "day" ? PE.key(n2, e.g || "m") : String(n2);
      }
      function byDay(e) {
        return e.g === "w" || e.g === "d" ? A.kind(e.k) === "day" && A.day && A.day(e.k) || null : null;
      }
      function line2(e, value) {
        if (A.kind(e.k) === "fig") {
          var of = A.fig(e.k), w = stepOf(e);
          return function(r) {
            var x = of(r);
            return typeof x === "number" && isFinite(x) ? String(nice2(Math.floor(x / w) * w)) : "";
          };
        }
        var d = byDay(e), f = value || A.raw(e.k);
        return function(r) {
          var n2 = d ? d(r) : null, v;
          if (n2 != null) return PE.key(PE.day(n2), e.g);
          v = f(r);
          return v == null ? null : member(e, v);
        };
      }
      function days(e, d) {
        var at2 = new Int32Array(every.length), keys = [], ix = {}, seen = /* @__PURE__ */ new Map(), f = A.raw(e.k), i, n2, m, k, w;
        for (i = 0; i < at2.length; i++) {
          n2 = d(every[i]);
          m = n2 == null ? "m" + f(every[i]) : Math.floor(n2);
          k = seen.get(m);
          if (k === void 0) {
            w = n2 == null ? member(e, f(every[i])) : PE.key(PE.day(m), e.g);
            if (!Object.prototype.hasOwnProperty.call(ix, w)) {
              ix[w] = keys.length;
              keys.push(w);
            }
            seen.set(m, k = ix[w]);
          }
          at2[i] = k;
        }
        return { at: at2, keys: keys };
      }
      function groupOf(e) {
        return A.once("pvg|" + e.k + "|" + (e.g || "") + "|" + (e.w || ""), function() {
          var kd = A.kind(e.k), G, d;
          if (kd === "fig") {
            var w = stepOf(e), say2 = function(x) {
              x = nice2(x);
              return x % 1 ? String(x) : A.fmt(e.k, x);
            };
            G = bins(col(e.k), w);
            G.kind = "fig";
            G.names = function(k) {
              return k === "" ? "Not given" : G.whole ? w === 1 ? A.fmt(e.k, +k) : A.fmt(e.k, +k) + " to " + A.fmt(e.k, +k + w - 1) : say2(+k) + " to " + say2(+k + w);
            };
            return G;
          }
          d = byDay(e);
          G = d ? days(e, d) : regroup(A.groups && A.groups(e.k) || group(every, A.raw(e.k)), function(v) {
            return member(e, v);
          });
          G.kind = kd;
          if (kd === "word" && A.sheet) G.sheet = A.sheet(e.k);
          if (kd === "day") G.names = function(k) {
            return /^\d{4}-\d\d$/.test(k) && A.month && A.month(k) || PE.name(k);
          };
          return G;
        });
      }
      function path(fs, sets, value) {
        return function(rs, m) {
          var fns = fs.map(function(e) {
            return line2(e, value ? value(e, rs, m) : null);
          });
          return function(r) {
            var p = "", k, s, d;
            for (d = 0; d < fns.length; d++) {
              k = fns[d](r);
              if (k == null) return null;
              s = sets[d] && sets[d].get(p);
              if (s && !s.has(k)) k = REST;
              p += (d ? SEP : "") + k;
            }
            return p;
          };
        };
      }
      function own(ln, pv) {
        var tests = [];
        pv.f.concat(pv.r, pv.c).forEach(function(e) {
          if (!(e.out || []).length) return;
          var G = groupOf(e), drop = new Uint8Array(G.keys.length), any = false;
          G.keys.forEach(function(k, x) {
            if (e.out.indexOf(k) >= 0) {
              drop[x] = 1;
              any = true;
            }
          });
          if (any) tests.push({ at: G.at, drop: drop });
        });
        return narrow(ln, tests);
      }
      return { group: groupOf, line: line2, path: path, column: col, step: stepOf, narrow: own };
    }
    function listed(G) {
      var keys = G.keys.slice();
      return G.kind === "day" ? keys.sort() : keys.sort(G.kind === "fig" ? function(a, b) {
        return a === "" || b === "" ? a === b ? 0 : a === "" ? 1 : -1 : a - b;
      } : ask.sorter(keys, G.sheet) || function(a, b) {
        return a.localeCompare(b);
      });
    }
    function core(pv) {
      var f = function(e) {
        var o = Object.assign({}, e);
        delete o.rest;
        return o;
      };
      return { r: pv.r.map(f), c: pv.c.map(f), v: pv.v, f: pv.f, cut: pv.cut || 0 };
    }
    return { REST: REST, SEP: SEP, CUT: CUT, group: group, column: column, pairs: pairs, regroup: regroup, bins: bins, step: step, narrow: narrow, fields: fields, listed: listed, notes: ask.words.pivotNotes, periods: periods, two: two, work: work, says: ask.words.pivotSays, narrows: ask.words.pivotNarrows, core: core };
  }

  // packages/ground-words/src/pivot-said-sentences.ts
  function pivotNotes(pv, W) {
    var out = [];
    if (pv.cut && W.folded(false, pv.r.length - 1)) out.push("the " + pv.cut + " largest of " + W.was(false, pv.r.length - 1) + ", the rest together");
    pv.r.forEach(function(e, d) {
      if (e.top && W.folded(false, d)) out.push((d ? "the " + e.top + " largest of each group" : "the " + e.top + " largest of " + W.was(false, d)) + (e.rest === 0 ? ", the rest not shown" : ", the rest together"));
    });
    return out;
  }
  function pivotValue(x, label, low, as) {
    if (x.uname) return x.uname;
    var ag = x.k ? x.ag || "count" : x.ag || "";
    var base = ag === "avg" ? "Average " + low(label) : ag === "count" ? "Count of " + low(label) : ag === "diff" ? "Different " + low(label) : ag === "min" ? "Smallest " + low(label) : ag === "max" ? "Largest " + low(label) : ag === "med" ? "Middle " + low(label) : ag === "sd" ? "Spread of " + low(label) : label;
    return x.as ? base + ", " + low(as) : base;
  }
  function pivotField(e, label, step, low) {
    return label + (step && step.toLowerCase() !== String(label).toLowerCase() ? ", " + low(step) : "") + (e.w ? ", in steps of " + e.w : "");
  }
  function pivotSays(pv, N) {
    var out = [];
    var put = function(t, b) {
      out.push(b ? [t, 1] : [t]);
    };
    var join = function(list, name, sep) {
      list.forEach(function(e, i) {
        if (i) put(sep);
        put(name(e), true);
      });
    };
    if (!pv.v.length) put("Nothing to work out yet");
    else {
      put("Shows ");
      join(pv.v, N.value, " and ");
    }
    if (pv.r.length) {
      put(" for each ");
      join(pv.r, N.field, ", then ");
    }
    if (pv.c.length) {
      put(", across ");
      join(pv.c, N.field, ", then ");
    }
    out = out.concat(pivotNarrows(pv, N));
    put(".");
    return out;
  }
  function pivotNarrows(pv, N) {
    var out = [], put = function(t, b) {
      out.push(b ? [t, 1] : [t]);
    };
    var only = pv.f.concat(pv.r, pv.c).map(function(e) {
      return N.only ? N.only(e) : "";
    }).filter(Boolean);
    if (only.length) {
      put(", only ");
      only.forEach(function(t, i) {
        if (i) put(" and ");
        put(t, true);
      });
    }
    pv.r.concat(pv.c).forEach(function(e) {
      if (e.top && (!N.cuts || N.cuts(e))) {
        put(", keeping ");
        put(N.words ? N.words("the " + e.top + " largest") : "the " + e.top + " largest", true);
        put(" of ");
        put(N.field(e), true);
      }
      if (e.min != null) {
        put(", keeping ");
        put(N.field(e), true);
        put(" of at least ");
        put(N.num ? N.num(e.min) : String(e.min), true);
      }
    });
    (N.own ? N.own() : []).forEach(function(t) {
      put(", where ");
      put(t, true);
    });
    return out;
  }

  // apps/bridge/src/carried/pivot-said-sentences.ts
  var names = {
    cutPivotSaidSentences: { pivotRules: pivotRules, pivotNotes: pivotNotes, pivotValue: pivotValue, pivotField: pivotField, pivotSays: pivotSays, pivotNarrows: pivotNarrows }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/pivot-said-sentences.ts", "carried": ["cutPivotSaidSentences"], "dropped": [], "where": [] });
})();
