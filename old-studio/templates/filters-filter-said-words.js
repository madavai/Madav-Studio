// Made by tools/bridge.mjs from apps/bridge/src/carried/filters-filter-said-words.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    var order2 = list.carried.slice().sort(function(a, b) { return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0) });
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

  // packages/ground-counting/src/filters.ts
  var isObj = function(v) { return !!v && typeof v === "object" && !Array.isArray(v) };
  function filterRules(ask) {
    var FILTER_OLD2 = ask.words.FILTER_OLD, FILTER_READY2 = ask.words.FILTER_READY, FILTER_TIMES2 = ask.words.FILTER_TIMES;
    var OF = { month: 1, quarter: 3, year: 12 }, DAYS2 = { day: 1, week: 7 }, DAY = /^(\d{4})-(\d\d)-(\d\d)$/, NONE = "~", MON2 = /^\d{4}-(0[1-9]|1[0-2])$/;
    function no(m) {
      return +m.slice(0, 4) * 12 + +m.slice(5) - 1;
    }
    function key(n2) {
      var m = n2 % 12 + 1;
      return Math.floor(n2 / 12) + "-" + (m < 10 ? "0" : "") + m;
    }
    function span(v, all, now) {
      var ms = (all || []).filter(function(m) {
        return MON2.test(m);
      }), n2 = OF[v.of], b;
      if (!ms.length || !n2) return null;
      var top = ms.reduce(function(a, m) {
        return m > a ? m : a;
      });
      if (now && now < top) top = now;
      b = Math.floor(no(top) / n2) - (v.back || 0);
      return [key((b - v.last + 1) * n2), v.back ? key((b + 1) * n2 - 1) : top];
    }
    function months(v, all, now) {
      var s = span(v, all, now);
      return !s ? [] : all.filter(function(m) {
        return m >= s[0] && m <= s[1] && (!v.in || v.in.indexOf(m) >= 0);
      });
    }
    function dayAt(y, m, d) {
      y -= m <= 2 ? 1 : 0;
      var e = Math.floor(y / 400), k = y - e * 400;
      return e * 146097 + k * 365 + Math.floor(k / 4) - Math.floor(k / 100) + Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 693900;
    }
    function long(y, m) {
      return dayAt(m > 11 ? y + 1 : y, m % 12 + 1, 1) - dayAt(y, m, 1);
    }
    function dayNo(t) {
      var x = DAY.exec(t), y = x && +x[1], m = x && +x[2], d = x && +x[3];
      return x && m > 0 && m < 13 && d > 0 && d <= long(y, m) ? dayAt(y, m, d) : null;
    }
    function ends(t) {
      var n2, y, m;
      if (typeof t !== "string") return null;
      if (MON2.test(t)) {
        y = +t.slice(0, 4);
        m = +t.slice(5);
        n2 = dayAt(y, m, 1);
        return [n2, n2 + long(y, m) - 1];
      }
      n2 = dayNo(t);
      return n2 === null ? null : [n2, n2];
    }
    function daysOf(x) {
      if (typeof x === "number") return [Math.floor(x), Math.floor(x)];
      var q = /^(\d{4})-Q([1-4])$/.exec(x || ""), m = q && 3 * q[2];
      return q ? [dayAt(+q[1], m - 2, 1), dayAt(+q[1], m, 1) + long(+q[1], m) - 1] : ends(x);
    }
    function stretch(v, top, now) {
      if (v.from || v.to) return [v.from ? ends(v.from)[0] : -Infinity, v.to ? ends(v.to)[1] : Infinity];
      var t = now && now < top ? now : top, n2 = DAYS2[v.of], a = ends(t), s;
      if (!a) return null;
      if (n2) {
        a = a[0];
        if (n2 === 7) a += 6 - ((a - 2) % 7 + 7) % 7;
        a -= (v.back || 0) * n2;
        return [a - v.last * n2 + 1, a];
      }
      s = span(v, [t.slice(0, 7)]);
      return s && [ends(s[0])[0], ends(s[1])[1]];
    }
    function timed(v) {
      return isObj(v) && !!(v.last || v.from || v.to);
    }
    function daily(v) {
      return timed(v) && !(v.last && OF[v.of]);
    }
    function touched(s, all, whole1) {
      return !s ? [] : all.filter(function(m) {
        var e = ends(m);
        return e && (whole1 ? e[0] >= s[0] && e[1] <= s[1] : e[1] >= s[0] && e[0] <= s[1]);
      });
    }
    function sieve(v, o) {
      if (Array.isArray(v)) v = { in: v };
      if (ask.figure(v)) return function(x) {
        x = o.val(x);
        return x != null && isFinite(x) && (v.min === void 0 || x >= v.min) && (v.max === void 0 || x <= v.max);
      };
      if (timed(v)) {
        var s = stretch(v, o.top, o.now);
        return function(x) {
          x = s && daysOf(o.day(x));
          return !!x && x[0] >= s[0] && x[0] <= s[1] && (x[1] <= s[1] || OF[v.of] > 1 && !v.back);
        };
      }
      return function(x) {
        return fits(v, o.name(x), "");
      };
    }
    function rank(v, rows, o) {
      var W = {}, ids = /* @__PURE__ */ new Map(), io = { F: {}, rows: rows, months: function() {
        return [];
      }, val: function(r) {
        return o.val(o.at(r));
      } }, s, id = function(r) {
        var n2 = bare(o.name(o.at(r))), i = ids.get(n2);
        if (i === void 0) ids.set(n2, i = ids.size);
        return i;
      };
      W.x = ask.figure(v) ? v : { top: v.top };
      io.of = id;
      io.by = function() {
        return o.by || function() {
          return 1;
        };
      };
      s = settle(W, io);
      return { kept: s.T.x, ok: ask.figure(v) ? function(r) {
        return inside(s.X, function() {
          return io.val(r);
        });
      } : function(r) {
        return !!s.F.x[id(r)];
      } };
    }
    function bare(t) {
      return t == null || t === "Not given" ? "" : String(t);
    }
    var TYPED = "Not given\u200B", BOTH = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    function both(all) {
      var b;
      if (!Array.isArray(all) || !BOTH) return false;
      b = BOTH.get(all);
      if (!b || b.n !== all.length) BOTH.set(all, b = { n: all.length, is: all.indexOf(TYPED) >= 0 });
      return b.is;
    }
    function called(t, all) {
      return bare(t) === "" ? both(all) ? "Not given (empty)" : "Not given" : t === TYPED ? "Not given" : String(t);
    }
    var AWAY = "~+";
    function away(k) {
      return typeof k === "string" && k.slice(0, 2) === AWAY ? k.slice(2) : null;
    }
    function low(t) {
      t = String(t == null ? "" : t).toLowerCase();
      return t.normalize ? t.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : t;
    }
    function fits(v, name, none) {
      name = bare(name);
      var t = low(name || (none === void 0 ? "Not given" : none)).trim();
      if (v.in && v.in.some(function(x) {
        return bare(x) === name;
      }) === !!v.not) return false;
      if (v.end && (t.length < low(v.end).length || t.slice(-low(v.end).length) !== low(v.end))) return false;
      return !(v.begin && t.indexOf(low(v.begin)) !== 0) && !(v.hold && t.indexOf(low(v.hold)) < 0) && !(v.lack && t.indexOf(low(v.lack)) >= 0);
    }
    function inside(X, val) {
      for (var k in X) {
        var x = X[k], v = val(k, x);
        if (v == null || !isFinite(v) || v < x.lo || v > x.hi || x.gt !== void 0 && !(v > x.gt)) return false;
      }
      return true;
    }
    function some(set) {
      if (!Object.keys(set).length) set[NONE] = 1;
      return set;
    }
    function settle(W, io) {
      var F = {}, X = {}, late = [], ks = Object.keys(W || {}), exact2 = ask.exact(), add = exact2 && exact2.add ? exact2.add : function(a, b) {
        return a + b;
      };
      Object.keys(io.F || {}).forEach(function(k) {
        if (!ks.some(function(w) {
          return w === k;
        })) F[k] = io.F[k];
      });
      ks.forEach(function(k) {
        var v = W[k], set = {};
        if (daily(v)) {
          var s = stretch(v, io.top || (v.last ? "" : "x"), io.today);
          touched(s, io.months(), !io.top).forEach(function(m) {
            if (!v.in || v.in.indexOf(m) >= 0) set[m] = 1;
          });
          F[k] = some(set);
          if (io.top && s) X[k] = { lo: s[0], hi: s[1] + 0.999999 };
          return;
        }
        if (v.last) {
          months(v, io.months(), io.now).forEach(function(m) {
            set[m] = 1;
          });
          F[k] = some(set);
          return;
        }
        if (ask.figure(v)) {
          if (v.most || v.over) late.push(k);
          else X[k] = { lo: v.min === void 0 ? -Infinity : v.min, hi: v.max === void 0 ? Infinity : v.max };
          return;
        }
        if (v.top) late.push(k);
        if (v.in || v.begin || v.end || v.hold || v.lack) {
          io.names(k).forEach(function(nm, i) {
            if (fits(v, nm)) set[i] = 1;
          });
          F[k] = some(set);
        }
      });
      var F0 = {}, X0 = {}, T = {};
      Object.keys(F).forEach(function(k) {
        F0[k] = F[k];
      });
      Object.keys(X).forEach(function(k) {
        X0[k] = X[k];
      });
      if (!late.length) return { F: F, X: X, F0: F0, X0: X0, T: T };
      var left = io.rows.filter(function(r) {
        for (var k in F) if (!F[k][io.of(r, k)]) return false;
        return inside(X, function(m, x) {
          return io.val(r, m, x);
        });
      }), put = [];
      late.forEach(function(k) {
        var v = W[k];
        if (ask.figure(v)) {
          var l = left.map(function(r) {
            return io.val(r, k);
          }).filter(function(x2) {
            return x2 != null && isFinite(x2);
          }), x = { lo: -Infinity, hi: Infinity };
          if (!l.length) x.lo = Infinity;
          else if (v.over) x.gt = l.reduce(function(a, b) {
            return add(a, b);
          }, 0) / l.length;
          else {
            l.sort(function(a, b) {
              return b - a;
            });
            x.lo = l[Math.min(v.most, l.length) - 1];
            T[k] = l.filter(function(n2) {
              return n2 >= x.lo;
            }).length;
          }
          put.push(function() {
            X[k] = x;
          });
          return;
        }
        var tot = {}, by = io.by(v.by || ""), set = {};
        left.forEach(function(r) {
          var m = io.of(r, k);
          tot[m] = add(tot[m] || 0, +by(r) || 0);
        });
        var ord = Object.keys(tot).sort(function(a, b) {
          return tot[b] - tot[a] || +a - +b;
        }), last = tot[ord[Math.min(v.top, ord.length) - 1]];
        ord.forEach(function(m) {
          if (tot[m] >= last) set[m] = 1;
        });
        T[k] = Object.keys(set).length;
        put.push(function() {
          F[k] = some(set);
        });
      });
      put.forEach(function(f) {
        f();
      });
      return { F: F, X: X, F0: F0, X0: X0, T: T };
    }
    function passes(W, io) {
      var s = settle(W, io), ks = Object.keys(s.F), xs = Object.keys(s.X).length;
      return { T: s.T, ok: function(r) {
        for (var i = 0; i < ks.length; i++) if (!s.F[ks[i]][io.of(r, ks[i])]) return false;
        return !xs || inside(s.X, function(m, x) {
          return io.val(r, m, x);
        });
      } };
    }
    function through(W, io) {
      var s = passes(W, io);
      return { T: s.T, rows: io.rows.filter(s.ok) };
    }
    function ranking(v) {
      return isObj(v) && !!(v.top || v.most || v.over);
    }
    function ranks(f) {
      return Object.keys(f || {}).some(function(k) {
        return ranking(f[k]);
      });
    }
    function unranked(v) {
      if (!ranking(v)) return v;
      var o = {};
      Object.keys(v).forEach(function(k) {
        if (!{ top: 1, by: 1, most: 1, over: 1 }[k]) o[k] = v[k];
      });
      return Object.keys(o).length ? o : null;
    }
    function apiece(f, groups) {
      return ranks(f) && !Object.keys(f).some(function(k) {
        return ranking(f[k]) && f[k].top && groups.indexOf(k) >= 0;
      });
    }
    function asks(p) {
      return p.tn || p.mt && p.mt.k === "walk" ? "every" : ranks(p.f || p.only) ? "before" : "own";
    }
    var FEW = 1e4;
    function running(rows, W, io, of, keys, V) {
      var R = io.rules([]), s0 = settle(W, R), F = s0.F0, X = s0.X0, E = ask.exact(), late = Object.keys(W).filter(function(k) {
        return ranking(W[k]);
      }), day = keys.map(function() {
        return [];
      }), at2 = /* @__PURE__ */ new Map(), out = {}, l = [], n2, i, fine = true, fk = Object.keys(F), xs = Object.keys(X).length;
      keys.forEach(function(k, i2) {
        at2.set(k, i2);
      });
      rows.forEach(function(r) {
        var d = at2.get(of(r)), a;
        if (d === void 0) return;
        for (a = 0; a < fk.length; a++) if (!F[fk[a]][R.of(r, fk[a])]) return;
        if (!xs || inside(X, function(m, x) {
          return R.val(r, m, x);
        })) {
          day[d].push(l.length);
          l.push(r);
        }
      });
      n2 = l.length;
      function fill(fn) {
        var a = new Float64Array(n2), t = 0, j, v, u;
        for (j = 0; j < n2; j++) {
          a[j] = v = +fn(l[j]) || 0;
          u = Math.round(v * E.S);
          if (u / E.S !== v) fine = false;
          t += Math.abs(u);
        }
        if (!(t <= 9007199254740991)) fine = false;
        return a;
      }
      function marks(fn) {
        var a = new Uint8Array(n2), j;
        if (!fn) return a.fill(1);
        for (j = 0; j < n2; j++) if (fn(l[j])) a[j] = 1;
        return a;
      }
      var add = fill(V.one), on = marks(V.on), had = marks(V.has), tops = [], figs = [];
      late.forEach(function(k) {
        if (W[k].top) {
          var ids = /* @__PURE__ */ new Map(), m = new Int32Array(n2), by = R.by(W[k].by || ""), x, id;
          for (i = 0; i < n2; i++) {
            x = R.of(l[i], k);
            id = ids.get(x);
            if (id === void 0) ids.set(x, id = ids.size);
            m[i] = id;
          }
          tops.push({ n: W[k].top, m: m, by: fill(by), tot: new Float64Array(ids.size), seen: new Uint8Array(ids.size) });
          return;
        }
        var x9 = fill(function(r) {
          var v = R.val(r, k);
          return v != null && isFinite(v) ? v : 0;
        }), some9 = marks(function(r) {
          var v = R.val(r, k);
          return v != null && isFinite(v);
        }), all = x9.filter(function(v, j) {
          return some9[j];
        }).sort().filter(function(v, j, a) {
          return !j || v !== a[j - 1];
        }), ix = /* @__PURE__ */ new Map(), g = new Int32Array(n2);
        all.forEach(function(v, j) {
          ix.set(v, j);
        });
        for (i = 0; i < n2; i++) g[i] = some9[i] ? ix.get(x9[i]) : -1;
        figs.push({ v: W[k], all: all, g: g, x: x9, here: [] });
      });
      if (!fine && n2 <= FEW) {
        var so = [], y0 = "";
        keys.forEach(function(k, d) {
          if (k.slice(0, 4) !== y0) {
            y0 = k.slice(0, 4);
            so = [];
          }
          so = so.concat(day[d]).sort(function(a, b) {
            return a - b;
          });
          var rs = through(W, io.rules(so.map(function(j) {
            return l[j];
          }))).rows;
          if (V.on) rs = rs.filter(V.on);
          out[k] = rs.length ? V.all(rs) : null;
        });
        return out;
      }
      if (fine) {
        var whole9 = function(a) {
          for (i = 0; i < n2; i++) a[i] = Math.round(a[i] * E.S);
        };
        whole9(add);
        tops.forEach(function(t) {
          whole9(t.by);
        });
        figs.forEach(function(f) {
          whole9(f.x);
        });
      }
      var tu = tops.length === 1 ? tops[0].m : new Int32Array(n2), of9 = [0];
      tops.forEach(function(t) {
        if (tops.length < 2) return;
        var ids9 = /* @__PURE__ */ new Map(), size9 = t.tot.length, i9;
        of9 = [];
        for (i = 0; i < n2; i++) {
          i9 = tu[i] * size9 + t.m[i];
          if (!ids9.has(i9)) {
            ids9.set(i9, of9.length);
            of9.push(i);
          }
          tu[i] = ids9.get(i9);
        }
      });
      if (tops.length > 1) tops.forEach(function(t) {
        t.of = Int32Array.from(of9, function(j) {
          return t.m[j];
        });
      });
      var K = tops.length === 1 ? tops[0].tot.length : tops.length ? of9.length : 1, sum = new Float64Array(K), num = new Int32Array(K), figd = new Int32Array(K), bad = new Uint8Array(n2), yr = null;
      function count2(j, w) {
        if (!on[j]) return;
        var t = tu[j];
        sum[t] += w * add[j];
        num[t] += w;
        if (had[j]) figd[t] += w;
      }
      function begin() {
        sum.fill(0);
        num.fill(0);
        figd.fill(0);
        bad.fill(0);
        tops.forEach(function(t) {
          t.tot.fill(0);
          t.seen.fill(0);
        });
        figs.forEach(function(f) {
          f.here = [];
          f.q = f.c = f.n = f.s = 0;
        });
      }
      function enter(j) {
        var a, t, f, g;
        for (a = 0; a < tops.length; a++) {
          t = tops[a];
          t.tot[t.m[j]] += t.by[j];
          t.seen[t.m[j]] = 1;
        }
        for (a = 0; a < figs.length; a++) {
          f = figs[a];
          g = f.g[j];
          if (g < 0) {
            bad[j]++;
            continue;
          }
          (f.here[g] = f.here[g] || []).push(j);
          f.n++;
          f.s += f.x[j];
          if (g >= f.q) f.c++;
          else bad[j]++;
        }
        if (!bad[j]) count2(j, 1);
      }
      function size(f, g) {
        return f.here[g] ? f.here[g].length : 0;
      }
      function limit(f) {
        if (!f.n) return;
        var q = f.q, a, b, m, k;
        if (f.v.over) {
          m = (fine ? f.s / E.S : f.s) / f.n;
          a = 0;
          b = f.all.length;
          while (a < b) {
            k = a + b >> 1;
            if (f.all[k] > m) b = k;
            else a = k + 1;
          }
          q = a;
        } else {
          m = Math.min(f.v.most, f.n);
          k = f.c;
          while (k < m) k += size(f, --q);
          while (k - size(f, q) >= m) k -= size(f, q++);
        }
        while (f.q < q) {
          for (a = f.here[f.q] || [], b = 0; b < a.length; b++) if (!bad[a[b]]++) count2(a[b], -1);
          f.c -= size(f, f.q++);
        }
        while (f.q > q) {
          for (a = f.here[--f.q] || [], b = 0; b < a.length; b++) if (!--bad[a[b]]) count2(a[b], 1);
          f.c += size(f, f.q);
        }
      }
      function lastOf(t) {
        var l9 = [], m = t.tot.length, j, v, p;
        for (j = 0; j < m; j++) {
          if (!t.seen[j]) continue;
          v = t.tot[j];
          if (l9.length === t.n && v <= l9[l9.length - 1]) continue;
          for (p = l9.length; p > 0 && l9[p - 1] < v; p--) l9[p] = l9[p - 1];
          l9[p] = v;
          if (l9.length > t.n) l9.pop();
        }
        t.last = l9.length ? l9[l9.length - 1] : Infinity;
      }
      keys.forEach(function(k, d) {
        if (k.slice(0, 4) !== yr) {
          yr = k.slice(0, 4);
          begin();
        }
        for (i = 0; i < day[d].length; i++) enter(day[d][i]);
        figs.forEach(limit);
        tops.forEach(lastOf);
        var s = 0, c = 0, h = 0, t, a;
        for (t = 0; t < K; t++) {
          if (!num[t]) continue;
          for (a = 0; a < tops.length; a++) if (tops[a].tot[tops[a].of ? tops[a].of[t] : t] < tops[a].last) break;
          if (a === tops.length) {
            s += sum[t];
            c += num[t];
            h += figd[t];
          }
        }
        out[k] = !c || V.has && !h && !s ? null : fine ? s / E.S : s;
      });
      return out;
    }
    function own(rows, f, xf, io, per) {
      var fr = {}, said2 = [], dead = [], miss = 0, gone = 0;
      Object.keys(f || {}).forEach(function(k) {
        if (ask.rule(f[k])) {
          fr[k] = f[k];
          said2.push(io.label(k) + ": " + io.words(k, f[k]));
          return;
        }
        var set = {}, names2 = [], c = io.col(k), r0 = rows;
        f[k].forEach(function(nm) {
          var m = io.find(k, nm);
          if (m === null) miss++;
          else {
            set[m] = 1;
            names2.push(io.called(k, nm));
          }
        });
        if (!names2.length) {
          dead.push(io.label(k));
          return;
        }
        rows = io.once(r0, "own|" + c + ":" + Object.keys(set).sort().join(","), function() {
          return r0.filter(function(r) {
            return set[r[c]];
          });
        });
        said2.push(io.label(k) + ": " + (names2.length <= 2 ? names2.join(", ") : names2.length + " " + io.many(k)));
      });
      var ks = Object.keys(fr).filter(io.has).sort(), r1 = rows;
      if (per && per.run) return { rows: r1, said: said2, dead: dead, miss: miss, gone: gone, run: function(keys, V) {
        var W = {}, gone9 = [];
        ks.forEach(function(k) {
          W[k] = fr[k];
        });
        Object.keys(xf || {}).forEach(function(k) {
          var c = io.col(k), o = {};
          if (k === "month" || !io.has(k)) return;
          xf[k].forEach(function(nm) {
            var m = io.find(k, nm);
            if (m !== null) o[m] = 1;
          });
          gone9.push(function(r) {
            return !o[r[c]];
          });
        });
        if (V.on) gone9.push(V.on);
        return running(r1, W, io, per.of, keys, Object.assign({}, V, { on: gone9.length ? function(r) {
          for (var i = 0; i < gone9.length; i++) if (!gone9[i](r)) return false;
          return true;
        } : null }));
      } };
      if (ks.length) rows = io.once(r1, "rule|" + ks.map(function(k) {
        return k + ":" + sig(fr[k]);
      }).join(";") + (per === void 0 ? "" : "|" + (per.key || per)), function() {
        var W = {}, by = {}, on, at2 = per && per.of ? function(r) {
          return per.of(r);
        } : function(r) {
          return r[per];
        };
        ks.forEach(function(k) {
          var v = per && per.plain ? unranked(fr[k]) : fr[k];
          if (v) W[k] = v;
        });
        if (per === void 0 || per.plain || !ranks(W)) return through(W, io.rules(r1)).rows;
        on = r1.map(at2);
        r1.forEach(function(r, i) {
          (by[on[i]] = by[on[i]] || []).push(r);
        });
        Object.keys(by).forEach(function(m) {
          by[m] = passes(W, io.rules(by[m])).ok;
        });
        return r1.filter(function(r, i) {
          return by[on[i]](r);
        });
      });
      Object.keys(xf || {}).forEach(function(k) {
        var out = {}, c = io.col(k), r2 = rows;
        if (k === "month" || !io.has(k)) return;
        xf[k].forEach(function(nm) {
          var m = io.find(k, nm);
          if (m !== null) out[m] = 1;
          else gone++;
        });
        if (Object.keys(out).length) rows = io.once(r2, "xf|" + c + ":" + Object.keys(out).sort().join(","), function() {
          return r2.filter(function(r) {
            return !out[r[c]];
          });
        });
      });
      return { rows: rows, said: said2, dead: dead, miss: miss, gone: gone };
    }
    function times(all, now) {
      return FILTER_TIMES2.map(function(t) {
        return [t[0], t[1], ask.clean(t[2]), months(t[2], all || [], now).length];
      });
    }
    function ready(top, now) {
      var is = !now || now <= top;
      return FILTER_READY2.map(function(t) {
        return [t[0], !is && FILTER_OLD2[t[0]] || t[1], ask.clean(t[2]), stretch(t[2], top, now)];
      });
    }
    function sig(v) {
      v = ask.clean(v);
      if (!v) return "";
      if (Array.isArray(v)) return JSON.stringify(v.slice().sort());
      return JSON.stringify(Object.keys(v).sort().map(function(k) {
        return [k, k === "in" ? v[k].slice().sort() : v[k]];
      }));
    }
    function same(a, b) {
      return sig(a) === sig(b);
    }
    return { ends: ends, filters: { TYPED: TYPED, called: called, AWAY: AWAY, away: away, months: months, span: span, period: ask.words.period, fits: fits, bare: bare, settle: settle, through: through, ranks: ranks, apiece: apiece, asks: asks, own: own, goneSaid: ask.words.filterGone, inside: inside, says: ask.words.filterSays, times: times, dayNo: dayNo, daysOf: daysOf, stretch: stretch, ready: ready, timed: timed, daily: daily, sieve: sieve, rank: rank, sig: sig, same: same, NONE: NONE } };
  }

  // packages/ground-values/src/filters-filter-cleaned.ts
  function filterCleaner(ask) {
    var OF = { month: 1, quarter: 3, year: 12 }, DAYS2 = { day: 1, week: 7 }, MON2 = /^\d{4}-(0[1-9]|1[0-2])$/, KEY = /^[\w~-]{1,40}$/;
    function obj(v) {
      return !!v && typeof v === "object" && !Array.isArray(v);
    }
    function list(v) {
      var seen = {};
      return (Array.isArray(v) ? v : []).filter(function(x) {
        return x != null && typeof x !== "object";
      }).map(String).filter(function(x) {
        if (seen["$" + x]) return false;
        return seen["$" + x] = 1;
      });
    }
    function whole2(v, lo, hi) {
      v = typeof v === "number" ? Math.round(v) : NaN;
      return v >= lo ? Math.min(v, hi) : 0;
    }
    function word(v) {
      return typeof v === "string" ? v.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) : "";
    }
    function fig(v) {
      return typeof v === "number" && isFinite(v);
    }
    function clean(v) {
      if (Array.isArray(v)) {
        v = list(v);
        return v.length ? v : null;
      }
      if (!obj(v)) return null;
      var out = {}, l = list(v.in);
      if (OF[v.of] && whole2(v.last, 1, 60)) {
        out = { last: whole2(v.last, 1, 60), of: v.of };
        if (whole2(v.back, 1, 60)) out.back = whole2(v.back, 1, 60);
        l = l.filter(function(m) {
          return MON2.test(m);
        });
        if (l.length) out.in = l;
        return out;
      }
      if (DAYS2[v.of] && whole2(v.last, 1, 400)) {
        out = { last: whole2(v.last, 1, 400), of: v.of };
        if (whole2(v.back, 1, 400)) out.back = whole2(v.back, 1, 400);
        return monthsIn(out, l);
      }
      if (ask.ends(v.from) || ask.ends(v.to)) {
        var a = ask.ends(v.from), z = ask.ends(v.to);
        if (a && z && a[0] > z[0]) {
          out.from = v.to;
          out.to = v.from;
        } else {
          if (a) out.from = v.from;
          if (z) out.to = v.to;
        }
        return monthsIn(out, l);
      }
      if (v.over) return { over: 1 };
      if (whole2(v.most, 1, 1e3)) return { most: whole2(v.most, 1, 1e3) };
      if (fig(v.min) || fig(v.max)) {
        if (fig(v.min)) out.min = v.min;
        if (fig(v.max)) out.max = v.max;
        if (out.min > out.max) out = { min: v.max, max: v.min };
        return out;
      }
      if (l.length) out.in = l;
      if (l.length && v.not) out.not = 1;
      ["begin", "end", "hold", "lack"].forEach(function(k) {
        var w = word(v[k]);
        if (w) out[k] = w;
      });
      if (whole2(v.top, 1, 100)) {
        out.top = whole2(v.top, 1, 100);
        if (typeof v.by === "string" && KEY.test(v.by)) out.by = v.by;
      }
      var ks = Object.keys(out);
      return !ks.length ? null : ks.length === 1 && out.in ? out.in : out;
    }
    function monthsIn(o, l) {
      l = l.filter(function(m) {
        return MON2.test(m);
      });
      if (l.length) o.in = l;
      return o;
    }
    function rule(v) {
      return obj(v);
    }
    function figure2(v) {
      return obj(v) && (v.min !== void 0 || v.max !== void 0 || !!v.most || !!v.over);
    }
    return { clean: clean, rule: rule, figure: figure2 };
  }

  // packages/ground-words/src/filters-filter-said-words.ts
  var MON = /^\d{4}-(0[1-9]|1[0-2])$/;
  var figure = function(v) { return v.min !== void 0 || v.max !== void 0 || !!v.most || !!v.over };
  var filterGone = function(n2) { return n2 + (n2 === 1 ? " value it leaves out is" : " values it leaves out are") + " not in this data" };
  var FILTER_TIMES = [["m0", "This month", { last: 1, of: "month" }], ["m1", "Last month", { last: 1, of: "month", back: 1 }], ["m3", "Last 3 months", { last: 3, of: "month" }], ["q0", "This quarter", { last: 1, of: "quarter" }], ["y0", "This year so far", { last: 1, of: "year" }], ["y1", "Last year", { last: 1, of: "year", back: 1 }]];
  var DAYS = [["d0", "Today", { last: 1, of: "day" }], ["d1", "Yesterday", { last: 1, of: "day", back: 1 }], ["w0", "This week", { last: 1, of: "week" }], ["w1", "Last week", { last: 1, of: "week", back: 1 }], ["d7", "Last 7 days", { last: 7, of: "day" }]];
  var withDays = function() { return DAYS.concat(FILTER_TIMES.slice(0, 4), [["q1", "Last quarter", { last: 1, of: "quarter", back: 1 }]], FILTER_TIMES.slice(4)) };
  var FILTER_READY = /* @__PURE__ */ withDays();
  var FILTER_OLD = { d0: "Newest day", d1: "The day before" };
  function period(all, on, say2) {
    var ms = all.filter(function(m) { return on && on[m] });
    if (!ms.length) ms = all;
    if (!ms.length) return "";
    var a = all.indexOf(ms[0]), b = all.indexOf(ms[ms.length - 1]);
    if (ms.length === b - a + 1) return say2(ms[0]) + (b > a ? " to " + say2(ms[ms.length - 1]) : "");
    return ms.length <= 4 ? ms.map(say2).join(", ") : ms.length + " months";
  }
  function named(l, o) {
    var n2 = l.map(function(x) { return x === "" ? "Not given" : o.name ? o.name(x) : x });
    return n2.length > 2 ? n2.length + " chosen" : n2.join(", ");
  }
  function timeOf(v, old) {
    var t = FILTER_READY.filter(function(x) { return x[2].last === v.last && x[2].of === v.of && (x[2].back || 0) === (v.back || 0) })[0];
    return t ? old && FILTER_OLD[t[0]] || t[1] : "Last " + v.last + " " + v.of + "s";
  }
  var ties = function(n2, o) { return o.kept > n2 ? ", " + o.kept + " with ties" : "" };
  function filterSays(v, o) {
    var num = o.num || String, out = [];
    if (Array.isArray(v)) return named(v, o);
    if (v.last) return timeOf(v, o.old) + (v.in ? ", " + named(v.in, { name: o.month }) : "");
    if (v.from || v.to) {
      var say2 = function(t) { return MON.test(t) ? (o.month || String)(t) : (o.day || String)(t) };
      var a = v.from && say2(v.from);
      var z = v.to && say2(v.to);
      a = !z ? "from " + a : !a ? "up to " + z : a === z ? a : a + " to " + z;
      return a + (v.in ? ", " + named(v.in, { name: o.month }) : "");
    }
    if (v.over) return "above average";
    if (v.most) return "the " + v.most + " largest" + ties(v.most, o);
    if (figure(v)) return v.max === void 0 ? "at least " + num(v.min) : v.min === void 0 ? "at most " + num(v.max) : num(v.min) + " to " + num(v.max);
    if (v.top) out.push("the " + v.top + " largest" + (v.by && o.by && o.by(v.by) ? " by " + o.by(v.by) : "") + ties(v.top, o));
    if (v.begin) out.push("begins with \u201C" + v.begin + "\u201D");
    if (v.end) out.push("ends with \u201C" + v.end + "\u201D");
    if (v.hold) out.push("contains \u201C" + v.hold + "\u201D");
    if (v.lack) out.push("does not contain \u201C" + v.lack + "\u201D");
    if (v.in) out.push((v.not ? "all but " : "") + named(v.in, o));
    return out.join(", ");
  }

  // apps/bridge/src/carried/filters-filter-said-words.ts
  var names = {
    cutFiltersFilterSaidWords: { filterCleaner: filterCleaner, filterRules: filterRules, filterGone: filterGone, period: period, filterSays: filterSays, FILTER_TIMES: FILTER_TIMES, FILTER_READY: FILTER_READY, FILTER_OLD: FILTER_OLD }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/filters-filter-said-words.ts", "carried": ["cutFiltersFilterSaidWords"], "dropped": [], "where": [] });
})();
