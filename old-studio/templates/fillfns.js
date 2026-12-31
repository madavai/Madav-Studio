// Made by tools/bridge.mjs from apps/bridge/src/carried/fillfns.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    var order = list.carried.slice().sort(function(a, b) {
      return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0);
    });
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

  // packages/ground-formulas/src/fillfns.ts
  function fillingFunctions(H) {
    var fE = H.fE, isE = H.isE, isR = H.isR, fNum = H.fNum, fStr = H.fStr, fBool = H.fBool, fOne = H.fOne, fInt = H.fInt, f15 = H.fF15, high = H.fHigh, wide = H.fWide, XL = "_xlfn.", END = 1e9, L = {};
    function none() {
      return fE("#CALC!", ["none"]);
    }
    function given(A, i) {
      return A.length > i && A[i] !== null;
    }
    function some(v) {
      return isR(v) ? v : { g: [[v]] };
    }
    function whole(A, i, d) {
      return given(A, i) ? fInt(fOne(A[i])) : d;
    }
    function yes(A, i, d) {
      return given(A, i) ? fBool(fOne(A[i])) : d;
    }
    function bad(l) {
      for (var i = 0; i < l.length; i++) if (isE(l[i])) return l[i];
      return null;
    }
    function room(h, w) {
      if (h * w > H.most) throw { over: 1 };
      H.looked(h * w);
    }
    function line(v) {
      var g = v.g;
      return g.length === 1 ? g[0].slice() : g[0].length === 1 ? g.map(function(r) {
        return r[0];
      }) : null;
    }
    function flat(v, down) {
      var out = [], g = v.g, i, j;
      if (down) for (j = 0; j < g[0].length; j++) for (i = 0; i < g.length; i++) out.push([g[i][j], i, j]);
      else for (i = 0; i < g.length; i++) for (j = 0; j < g[i].length; j++) out.push([g[i][j], i, j]);
      return out;
    }
    function made(T, g, v, at) {
      var D = T.days(v), o = { g: g };
      o.wd = D ? function(i, j) {
        var p = at(i, j);
        return p ? D(p[0], p[1]) : false;
      } : function() {
        return false;
      };
      if (v.own) o.own = 1;
      return o;
    }
    function rowsOf(T, v, ix) {
      var g = v.g;
      return ix.length ? made(T, ix.map(function(i) {
        return g[i];
      }), v, function(i, j) {
        return [ix[i], j];
      }) : none();
    }
    function colsOf(T, v, ix) {
      return ix.length ? made(T, v.g.map(function(r) {
        return ix.map(function(j) {
          return r[j];
        });
      }), v, function(i, j) {
        return [i, ix[j]];
      }) : none();
    }
    function run(n) {
      var o = [];
      for (var i = 0; i < n; i++) o.push(i);
      return o;
    }
    var WORD = new Intl.Collator("en", { sensitivity: "accent" }).compare;
    function rank(v) {
      return v === null || v === void 0 ? 5 : isE(v) ? 4 : typeof v === "number" ? 1 : typeof v === "string" ? 2 : H.isB(v) ? 3 : 2;
    }
    function key(v) {
      var k = rank(v), d = k === 2 ? H.fWhen(v) : null;
      if (d !== null) {
        k = 1;
        v = d;
      }
      return [k, k === 1 ? f15(v) : k === 2 ? v : k === 3 ? fBool(v) ? 1 : 0 : 0];
    }
    function apart(a, b, down) {
      if (a[0] === 5 || b[0] === 5) return a[0] === b[0] ? 0 : a[0] === 5 ? 1 : -1;
      var d = a[0] !== b[0] ? a[0] - b[0] : a[0] === 2 ? WORD(a[1], b[1]) : a[1] - b[1];
      return down ? -d : d;
    }
    function inOrder(n, K) {
      return run(n).sort(function(a, b) {
        for (var i = 0, d; i < K.length; i++) {
          d = apart(K[i].k[a], K[i].k[b], K[i].down);
          if (d) return d;
        }
        return a - b;
      });
    }
    function ways(v) {
      var l = line(some(v)), i, x, out = [];
      if (!l) return fE("#VALUE!");
      for (i = 0; i < l.length; i++) {
        x = l[i] === null ? 1 : fInt(l[i]);
        if (isE(x)) return x;
        if (x !== 1 && x !== -1) return fE("#VALUE!");
        out.push(x < 0);
      }
      return out;
    }
    function sort(A, ev, T) {
      var v = some(A[0]), by2 = given(A, 1) ? line(some(A[1])) : [1], way = given(A, 2) ? ways(A[2]) : [false], side = yes(A, 3, false), g = v.g, n, m, K = [], i, c;
      if (isE(A[0])) return A[0];
      if (!by2) return fE("#VALUE!");
      by2 = by2.map(fInt);
      c = bad(by2.concat([way, side]));
      if (c) return c;
      n = side ? g[0].length : g.length;
      m = side ? g.length : g[0].length;
      if (way.length > 1 && way.length !== by2.length) return fE("#VALUE!");
      for (i = 0; i < by2.length; i++) {
        c = by2[i] - 1;
        if (c < 0 || c >= m) return fE("#VALUE!");
        K.push({ k: run(n).map(function(r) {
          return key(side ? g[c][r] : g[r][c]);
        }), down: way.length > 1 ? way[i] : way[0] });
      }
      H.looked(n * K.length);
      i = inOrder(n, K);
      return side ? colsOf(T, v, i) : rowsOf(T, v, i);
    }
    L.SORT = [1, 4, sort, "raw", XL + "_xlws.SORT", 1, null, function(A, of) {
      return of(A[0]);
    }];
    L.SORTBY = [2, 99, function(A, ev, T) {
      var v = some(A[0]), n = high(v), m = wide(v), K = [], side = null, i, b, l, d, x;
      if (isE(A[0])) return A[0];
      for (i = 1; i < A.length; i += 2) {
        if (isE(A[i])) return A[i];
        b = some(A[i]);
        l = line(b);
        d = high(b) === n && wide(b) === 1 ? false : wide(b) === m && high(b) === 1 ? true : null;
        if (!l || d === null || side !== null && d !== side && n * m > 1) return fE("#VALUE!");
        side = side === null ? d : side;
        x = whole(A, i + 1, 1);
        if (isE(x)) return x;
        if (x !== 1 && x !== -1) return fE("#VALUE!");
        K.push({ k: l.map(key), down: x < 0 });
      }
      H.looked((side ? m : n) * K.length);
      i = inOrder(side ? m : n, K);
      return side ? colsOf(T, v, i) : rowsOf(T, v, i);
    }, "raw", XL + "SORTBY", 1, null, function(A, of) {
      return of(A[0]);
    }];
    L.FILTER = [2, 3, function(A, ev, T) {
      var v = some(A[0]), w = some(A[1]), n = high(v), m = wide(v), side = !(high(w) === n && wide(w) === 1), ix = [], l, i, t;
      if (isE(A[0])) return A[0];
      if (isE(A[1])) return A[1];
      if (side && !(wide(w) === m && high(w) === 1)) return fE("#VALUE!", ["sides", n, high(w)]);
      l = line(w);
      H.looked(l.length);
      for (i = 0; i < l.length; i++) {
        t = fBool(l[i]);
        if (isE(t)) return t;
        if (t) ix.push(i);
      }
      if (!ix.length) return A.length > 2 ? A[2] : fE("#CALC!", ["norow"]);
      return side ? colsOf(T, v, ix) : rowsOf(T, v, ix);
    }, "raw", XL + "_xlws.FILTER", 1, null, function(A, of) {
      var a = of(A[0]), b = A[2] ? of(A[2]) : [1, 1];
      return [Math.max(a[0], b[0]), Math.max(a[1], b[1])];
    }];
    function kin(v) {
      var d = typeof v === "string" ? H.fGrain(v) : "";
      return d ? d : v === null || v === void 0 ? "e" : isE(v) ? "x" + v.e : typeof v === "number" ? "n" + (f15(v) || 0) : typeof v === "string" ? "s" + v.toLowerCase() : "b" + fBool(v);
    }
    L.UNIQUE = [1, 3, function(A, ev, T) {
      var v = some(A[0]), side = yes(A, 1, false), once = yes(A, 2, false), g = v.g, M = /* @__PURE__ */ new Map(), n, m, i, j, k, ix = [], e = bad([A[0], side, once]);
      if (e) return e;
      n = side ? g[0].length : g.length;
      m = side ? g.length : g[0].length;
      H.looked(n * m);
      for (i = 0; i < n; i++) {
        if (m === 1) k = kin(side ? g[0][i] : g[i][0]);
        else for (k = "", j = 0; j < m; j++) {
          e = kin(side ? g[j][i] : g[i][j]);
          k += e.length + ":" + e;
        }
        e = M.get(k);
        if (e) e[1]++;
        else M.set(k, [i, 1]);
      }
      M.forEach(function(e2) {
        if (!once || e2[1] === 1) ix.push(e2[0]);
      });
      return side ? colsOf(T, v, ix) : rowsOf(T, v, ix);
    }, "raw", XL + "UNIQUE", 1, null, function(A, of) {
      return of(A[0]);
    }];
    function alike(g, w) {
      return { g: g, wd: function() {
        return w;
      } };
    }
    L.SEQUENCE = [1, 4, function(A, ev, T, x) {
      var n = whole(A, 0, 1), m = whole(A, 1, 1), a = given(A, 2) ? fNum(fOne(A[2])) : 1, by2 = given(A, 3) ? fNum(fOne(A[3])) : 1, e = bad([n, m, a, by2]), g = [], i, j;
      if (e) return e;
      if (n < 0 || m < 0) return fE("#VALUE!");
      if (!n || !m) return none();
      room(n, m);
      for (i = 0; i < n; i++) for (g.push([]), j = 0; j < m; j++) g[i].push(f15(a + (i * m + j) * by2));
      return alike(g, T.like(x.args[2]));
    }, "raw", XL + "SEQUENCE", 1, null, function(A, of, lit) {
      return [lit(A[0], 1), lit(A[1], 1)];
    }];
    function turned(T, v) {
      var g = v.g, i, j, out = [];
      H.looked(g.length * g[0].length);
      for (j = 0; j < g[0].length; j++) {
        out.push([]);
        for (i = 0; i < g.length; i++) out[j].push(g[i][j]);
      }
      return made(T, out, v, function(i2, j2) {
        return [j2, i2];
      });
    }
    L.TRANSPOSE = [1, 1, function(A, ev, T) {
      return isE(A[0]) ? A[0] : turned(T, some(A[0]));
    }, "raw", null, 1, null, function(A, of) {
      var a = of(A[0]);
      return [a[1], a[0]];
    }];
    function ends(n, k, drop) {
      return !drop ? k >= 0 ? [0, Math.min(n, k)] : [Math.max(0, n + k), n] : k >= 0 ? [Math.min(n, k), n] : [0, Math.max(0, n + k)];
    }
    function cut(drop) {
      return function(A) {
        var v = some(A[0]), n = high(v), m = wide(v), r = whole(A, 1, null), c = whole(A, 2, null), e = bad([A[0], r, c]), R, C;
        if (e) return e;
        if (!drop && (r === 0 || c === 0)) return none();
        R = r === null ? [0, n] : ends(n, r, drop);
        C = c === null ? [0, m] : ends(m, c, drop);
        return R[1] <= R[0] || C[1] <= C[0] ? none() : H.fPartOf(v, R[0], R[1] - 1, C[0], C[1] - 1);
      };
    }
    function first(A, of) {
      return of(A[0]);
    }
    L.TAKE = [2, 3, cut(false), "raw", XL + "TAKE", 1, null, function(A, of, lit) {
      var a = of(A[0]);
      return [Math.min(a[0], lit(A[1], END)), Math.min(a[1], lit(A[2], END))];
    }];
    L.DROP = [2, 3, cut(true), "raw", XL + "DROP", 1, null, first];
    function chosen(rows) {
      return function(A, ev, T) {
        var v = some(A[0]), n = rows ? high(v) : wide(v), ix = [], i, j, l, k;
        if (isE(A[0])) return A[0];
        for (i = 1; i < A.length; i++) {
          l = isR(A[i]) ? flat(A[i]).map(function(x) {
            return x[0];
          }) : [A[i]];
          for (j = 0; j < l.length; j++) {
            k = fInt(l[j]);
            if (isE(k)) return k;
            if (!k || Math.abs(k) > n) return fE("#VALUE!", [rows ? "row" : "col", Math.abs(k), n]);
            ix.push(k > 0 ? k - 1 : n + k);
          }
        }
        return rows ? rowsOf(T, v, ix) : colsOf(T, v, ix);
      };
    }
    function counted(A, of) {
      return A.slice(1).reduce(function(n, x) {
        var a = of(x);
        return Math.min(END, n + a[0] * a[1]);
      }, 0);
    }
    L.CHOOSECOLS = [2, 99, chosen(false), "raw", XL + "CHOOSECOLS", 1, null, function(A, of) {
      return [of(A[0])[0], counted(A, of)];
    }];
    L.CHOOSEROWS = [2, 99, chosen(true), "raw", XL + "CHOOSEROWS", 1, null, function(A, of) {
      return [counted(A, of), of(A[0])[1]];
    }];
    function stacked(down) {
      return function(A, ev, T) {
        var V = A.map(some), n = 0, m = 0, g = [], from = [], i, j, k, D = V.map(function(v) {
          return T.days(v);
        }), off, o;
        V.forEach(function(v) {
          if (down) {
            n += high(v);
            m = Math.max(m, wide(v));
          } else {
            m += wide(v);
            n = Math.max(n, high(v));
          }
        });
        if (!down && V.every(function(v) {
          return v.fig !== void 0;
        })) H.looked(n * m);
        else room(n, m);
        for (i = 0; i < n; i++) g.push([]);
        for (off = 0, k = 0; k < V.length; k++) {
          from.push(off);
          for (i = 0; i < (down ? high(V[k]) : n); i++) for (j = 0; j < (down ? m : wide(V[k])); j++) {
            o = V[k].g[i];
            o = o ? o[j] : void 0;
            g[down ? off + i : i].push(o === void 0 ? fE("#N/A") : o);
          }
          off += down ? high(V[k]) : wide(V[k]);
        }
        var out = { g: g };
        if (!down && V.every(function(v) {
          return v.fig !== void 0;
        })) {
          out.fig = V.some(function(v) {
            return v.fig;
          });
          out.own = V[0].own;
          out.tx = function(i2, j2) {
            var k2 = from.length - 1;
            while (k2 && from[k2] > j2) k2--;
            return !!V[k2].tx && V[k2].tx(i2, j2 - from[k2]);
          };
        }
        out.wd = function(i2, j2) {
          var x = down ? i2 : j2, k2 = from.length - 1;
          while (k2 && from[k2] > x) k2--;
          return !!D[k2] && (down ? i2 - from[k2] < high(V[k2]) && j2 < wide(V[k2]) && D[k2](i2 - from[k2], j2) : i2 < high(V[k2]) && D[k2](i2, j2 - from[k2]));
        };
        return out;
      };
    }
    L.VSTACK = [1, 99, stacked(true), "raw", XL + "VSTACK", 1, null, function(A, of) {
      return A.reduce(function(s, x) {
        var a = of(x);
        return [Math.min(END, s[0] + a[0]), Math.max(s[1], a[1])];
      }, [0, 1]);
    }];
    L.HSTACK = [1, 99, stacked(false), "raw", XL + "HSTACK", 1, null, function(A, of) {
      return A.reduce(function(s, x) {
        var a = of(x);
        return [Math.max(s[0], a[0]), Math.min(END, s[1] + a[1])];
      }, [1, 0]);
    }];
    function toLine(down) {
      return function(A, ev, T) {
        var v = some(A[0]), k = whole(A, 1, 0), side = yes(A, 2, false), e = isE(A[0]) ? A[0] : bad([k, side]), l;
        if (e) return e;
        if (k < 0 || k > 3) return fE("#VALUE!");
        H.looked(high(v) * wide(v));
        l = flat(v, side).filter(function(x) {
          return !(k & 1 && x[0] === null) && !(k & 2 && isE(x[0]));
        });
        if (!l.length) return none();
        return down ? made(T, l.map(function(x) {
          return [x[0]];
        }), v, function(i) {
          return [l[i][1], l[i][2]];
        }) : made(T, [l.map(function(x) {
          return x[0];
        })], v, function(i, j) {
          return [l[j][1], l[j][2]];
        });
      };
    }
    function area(A, of) {
      var a = of(A[0]);
      return a[0] * a[1] >= END ? END : a[0] * a[1];
    }
    L.TOCOL = [1, 3, toLine(true), "raw", XL + "TOCOL", 1, null, function(A, of) {
      return [area(A, of), 1];
    }];
    L.TOROW = [1, 3, toLine(false), "raw", XL + "TOROW", 1, null, function(A, of) {
      return [1, area(A, of)];
    }];
    function wrapped(rows) {
      return function(A, ev, T) {
        var v = some(A[0]), l = line(v), k = whole(A, 1, 1), pad = given(A, 2) ? fOne(A[2]) : A.length > 2 ? "" : fE("#N/A"), n, g = [], i, j;
        if (isE(A[0])) return A[0];
        if (isE(k)) return k;
        if (!l) return fE("#VALUE!");
        if (k < 1) return fE("#NUM!");
        k = Math.min(k, l.length);
        n = Math.ceil(l.length / k);
        room(n, k);
        for (i = 0; i < (rows ? n : k); i++) for (g.push([]), j = 0; j < (rows ? k : n); j++) {
          var x = rows ? i * k + j : j * k + i;
          g[i].push(x < l.length ? l[x] : pad);
        }
        return made(T, g, v, function(i2, j2) {
          var x2 = rows ? i2 * k + j2 : j2 * k + i2;
          return x2 < l.length ? v.g.length === 1 ? [0, x2] : [x2, 0] : null;
        });
      };
    }
    L.WRAPROWS = [2, 3, wrapped(true), "raw", XL + "WRAPROWS", 1, null, function(A, of, lit) {
      var n = area(A, of);
      return [n, Math.min(n, lit(A[1], 1))];
    }];
    L.WRAPCOLS = [2, 3, wrapped(false), "raw", XL + "WRAPCOLS", 1, null, function(A, of, lit) {
      var n = area(A, of);
      return [Math.min(n, lit(A[1], 1)), n];
    }];
    L.EXPAND = [2, 4, function(A, ev, T) {
      var v = some(A[0]), n = whole(A, 1, high(v)), m = whole(A, 2, wide(v)), pad = given(A, 3) ? fOne(A[3]) : fE("#N/A"), g = [], i, j;
      if (isE(A[0])) return A[0];
      if (isE(n)) return n;
      if (isE(m)) return m;
      if (n < high(v) || m < wide(v)) return fE("#VALUE!");
      room(n, m);
      for (i = 0; i < n; i++) for (g.push([]), j = 0; j < m; j++) g[i].push(i < high(v) && j < wide(v) ? v.g[i][j] : pad);
      return made(T, g, v, function(i2, j2) {
        return i2 < high(v) && j2 < wide(v) ? [i2, j2] : null;
      });
    }, "raw", XL + "EXPAND", 1, null, function(A, of, lit) {
      var a = of(A[0]);
      return [lit(A[1], a[0]), lit(A[2], a[1])];
    }];
    function cutter(v, same) {
      var l = (isR(v) ? flat(v).map(function(x) {
        return x[0];
      }) : [v]).map(fStr), e = bad(l);
      if (e) return e;
      if (l.some(function(t) {
        return !t;
      })) return fE("#VALUE!");
      return new RegExp(l.sort(function(a, b) {
        return b.length - a.length;
      }).map(function(t) {
        return t.replace(/[.*+?^${}()|[\]\\\/-]/g, "\\$&");
      }).join("|"), same ? "i" : "");
    }
    L.TEXTSPLIT = [2, 6, function(A) {
      var t = fStr(fOne(A[0])), skip = yes(A, 3, false), same = whole(A, 4, 0), pad = given(A, 5) ? fOne(A[5]) : fE("#N/A"), e = bad([t, skip, same]), c, r, g, m = 0;
      if (e) return e;
      if (same !== 0 && same !== 1) return fE("#VALUE!");
      if (!given(A, 1) && !given(A, 2)) return fE("#VALUE!");
      c = given(A, 1) ? cutter(A[1], same) : null;
      r = given(A, 2) ? cutter(A[2], same) : null;
      if (isE(c)) return c;
      if (isE(r)) return r;
      g = (r ? t.split(r) : [t]).filter(function(x) {
        return x || !skip;
      }).map(function(x) {
        x = (c ? x.split(c) : [x]).filter(function(y) {
          return y || !skip;
        });
        m = Math.max(m, x.length);
        return x;
      }).filter(function(x) {
        return x.length;
      });
      return g.length ? { g: g.map(function(x) {
        while (x.length < m) x.push(pad);
        return x;
      }) } : none();
    }, "raw", XL + "TEXTSPLIT", 1, null, function(A) {
      return [A[2] && A[2].k !== "nil" ? END : 1, !A[1] || A[1].k === "nil" ? 1 : END];
    }];
    L.RANDARRAY = [0, 5, function(A, ev, T, x) {
      var n = whole(A, 0, 1), m = whole(A, 1, 1), a = given(A, 2) ? fNum(fOne(A[2])) : 0, b = given(A, 3) ? fNum(fOne(A[3])) : 1, w = yes(A, 4, false), e = bad([n, m, a, b, w]), g = [], i, j;
      if (e) return e;
      if (n < 0 || m < 0 || a > b || w && (a !== Math.floor(a) || b !== Math.floor(b))) return fE("#VALUE!");
      if (!n || !m) return none();
      room(n, m);
      for (i = 0; i < n; i++) for (g.push([]), j = 0; j < m; j++) g[i].push(w ? a + Math.min(b - a, Math.floor(T.die() * (b - a + 1))) : a + T.die() * (b - a));
      return alike(g, w && T.like(x.args[2]));
    }, "raw", XL + "RANDARRAY", 1, null, function(A, of, lit) {
      return [lit(A[0], 1), lit(A[1], 1)];
    }];
    L.FREQUENCY = [2, 2, function(A) {
      var x = H.fNums([A[0]], true), b = H.fNums([A[1]], true), S, N, i, k, lo, hi, mid;
      if (isE(x)) return x;
      if (isE(b)) return b;
      S = run(b.length).sort(function(p, q) {
        return b[p] - b[q] || p - q;
      });
      N = run(b.length + 1).map(function() {
        return [0];
      });
      for (i = 0; i < x.length; i++) {
        lo = 0;
        hi = S.length;
        while (lo < hi) {
          mid = lo + hi >> 1;
          if (b[S[mid]] < x[i]) lo = mid + 1;
          else hi = mid;
        }
        k = lo < S.length ? S[lo] : b.length;
        N[k][0]++;
      }
      H.looked(x.length);
      return { g: N };
    }, "raw", null, 1, null, function(A, of) {
      return [Math.min(END, area(A.slice(1), of) + 1), 1];
    }];
    L["MODE.MULT"] = [1, 99, function(A, ev, T) {
      var x = H.fNums(A, true), M = /* @__PURE__ */ new Map(), most = 1, out = [];
      if (isE(x)) return x;
      x.forEach(function(v) {
        v = f15(v);
        var c = (M.get(v) || 0) + 1;
        M.set(v, c);
        if (c > most) most = c;
      });
      if (most < 2) return fE("#N/A");
      M.forEach(function(c, v) {
        if (c === most) out.push([v]);
      });
      return alike(out, A.map(some).map(T.dayIn).reduce(function(a, w) {
        return a && w;
      }));
    }, "raw", XL + "MODE.MULT", 1, null, function() {
      return [END, 1];
    }];
    function figs(v) {
      var g = (H.fDays(v) || some(v)).g, i, j;
      for (i = 0; i < g.length; i++) for (j = 0; j < g[i].length; j++) {
        if (isE(g[i][j])) return g[i][j];
        if (typeof g[i][j] !== "number") return null;
      }
      return g;
    }
    L.MMULT = [2, 2, function(A) {
      var a = figs(A[0]), b = figs(A[1]), g = [], i, j, k, l;
      if (isE(A[0])) return A[0];
      if (isE(A[1])) return A[1];
      if (isE(a)) return a;
      if (isE(b)) return b;
      if (!a || !b || a[0].length !== b.length) return fE("#VALUE!");
      room(a.length, b[0].length);
      H.looked(a.length * b.length * b[0].length);
      for (i = 0; i < a.length; i++) for (g.push([]), j = 0; j < b[0].length; j++) {
        for (l = [], k = 0; k < b.length; k++) l.push(a[i][k] * b[k][j]);
        g[i].push(H.fSum(l));
      }
      return { g: g };
    }, "raw", null, 1, null, function(A, of) {
      return [of(A[0])[0], A[1] ? of(A[1])[1] : 1];
    }];
    function fit(y, X, withB) {
      var n = y.length, p = X.length, my = withB ? y.reduce(function(a, b) {
        return a + b;
      }, 0) / n : 0, mx = X.map(function(x) {
        return withB ? x.reduce(function(a, b) {
          return a + b;
        }, 0) / n : 0;
      }), Q = [], R = [], i, j, k, d, z, rest = y.map(function(v) {
        return v - my;
      }), tot = rest.reduce(function(a, v) {
        return a + v * v;
      }, 0), c = [], used = [], m = [], reg, sq, I;
      for (j = 0; j < p; j++) {
        z = X[j].map(function(v) {
          return v - mx[j];
        });
        sq = z.reduce(function(a, v) {
          return a + v * v;
        }, 0);
        R[j] = [];
        for (var turn = 0; turn < 2; turn++) for (i = 0; i < j; i++) {
          if (!used[i]) {
            R[j][i] = 0;
            continue;
          }
          for (d = 0, k = 0; k < n; k++) d += Q[i][k] * z[k];
          R[j][i] = (turn ? R[j][i] : 0) + d;
          for (k = 0; k < n; k++) z[k] -= d * Q[i][k];
        }
        d = Math.sqrt(z.reduce(function(a, v) {
          return a + v * v;
        }, 0));
        used[j] = d > 1e-10 * Math.sqrt(sq) && d > 0;
        R[j][j] = d;
        Q[j] = used[j] ? z.map(function(v) {
          return v / d;
        }) : z;
        c[j] = 0;
        if (used[j]) {
          for (k = 0; k < n; k++) c[j] += Q[j][k] * rest[k];
          for (k = 0; k < n; k++) rest[k] -= c[j] * Q[j][k];
        }
      }
      for (j = p - 1; j >= 0; j--) {
        if (!used[j]) {
          m[j] = 0;
          continue;
        }
        d = c[j];
        for (k = j + 1; k < p; k++) if (used[k]) d -= R[k][j] * m[k];
        m[j] = d / R[j][j];
      }
      I = X.map(function(x, j2) {
        var u = [];
        if (!used[j2]) return null;
        for (i = 0; i < p; i++) {
          if (!used[i]) {
            u[i] = 0;
            continue;
          }
          d = i === j2 ? 1 : 0;
          for (k = 0; k < i; k++) if (used[k]) d -= R[i][k] * u[k];
          u[i] = d / R[i][i];
        }
        return u;
      });
      var S = function(a, b) {
        var s = 0, q;
        for (q = 0; q < p; q++) if (used[q]) s += inv(a, q) * inv(b, q);
        return s;
      }, inv = function(a, q) {
        return q < a ? 0 : I[a] ? invAt(a, q) : 0;
      }, cols = [], invAt = function(a, q) {
        if (!cols[q]) {
          cols[q] = [];
          for (var h = q; h >= 0; h--) {
            if (!used[h]) {
              cols[q][h] = 0;
              continue;
            }
            var e = h === q ? 1 : 0;
            for (var g = h + 1; g <= q; g++) if (used[g]) e -= R[g][h] * cols[q][g];
            cols[q][h] = e / R[h][h];
          }
        }
        return cols[q][a];
      };
      var nused = used.filter(Boolean).length, left = rest.reduce(function(a, v) {
        return a + v * v;
      }, 0), df = n - nused - (withB ? 1 : 0), s2, vb = 0;
      if (left < 1e-28 * tot) left = 0;
      reg = tot - left;
      s2 = df > 0 ? left / df : 0;
      if (withB) {
        vb = 1 / n;
        for (i = 0; i < p; i++) for (j = 0; j < p; j++) if (used[i] && used[j]) vb += mx[i] * mx[j] * S(i, j);
      }
      return { m: m, b: withB ? my - m.reduce(function(a, v, i2) {
        return a + v * mx[i2];
      }, 0) : 0, se: m.map(function(v, i2) {
        return used[i2] ? Math.sqrt(s2 * S(i2, i2)) : 0;
      }), seb: withB ? Math.sqrt(s2 * vb) : null, r2: tot ? reg / tot : 1, sey: Math.sqrt(s2), f: nused && left ? reg / nused / s2 : null, df: df, reg: reg, rest: left };
    }
    function known(Y, X, grow) {
      var y = figs(Y), x = X === null || X === void 0 ? null : figs(X), down, l, c, i;
      if (isE(Y)) return Y;
      if (isE(X)) return X;
      if (isE(y)) return y;
      if (isE(x)) return x;
      if (!y || X !== null && X !== void 0 && !x) return fE("#VALUE!");
      down = y[0].length === 1 || y.length > 1;
      l = flat({ g: y }).map(function(v) {
        return v[0];
      });
      if (grow && l.some(function(v) {
        return v <= 0;
      })) return fE("#NUM!");
      if (grow) l = l.map(Math.log);
      if (!x) c = [run(l.length).map(function(i2) {
        return i2 + 1;
      })];
      else if (x.length === y.length && x[0].length === y[0].length) c = [flat({ g: x }).map(function(v) {
        return v[0];
      })];
      else if (y[0].length === 1 && x.length === l.length) c = x[0].map(function(v, j) {
        return x.map(function(r) {
          return r[j];
        });
      });
      else if (y.length === 1 && x[0].length === l.length) {
        c = x.map(function(r) {
          return r.slice();
        });
        down = false;
      } else return fE("#REF!");
      for (i = 0; i < c.length; i++) if (c[i].length !== l.length) return fE("#REF!");
      return { y: l, X: c, down: y[0].length === 1, like: y, single: !x || x.length === y.length && x[0].length === y[0].length };
    }
    function trend(grow) {
      return function(A, ev, T) {
        var v = trend1(grow, A);
        return isR(v) && !grow ? alike(v.g, T.dayIn(some(A[0]))) : v;
      };
    }
    function trend1(grow, A) {
      var q = known(A[0], given(A, 1) ? A[1] : null, grow), withB = yes(A, 3, true), F, nx, g, one;
      if (isE(q)) return q;
      if (isE(withB)) return withB;
      F = fit(q.y, q.X, withB);
      one = function(l) {
        var v = F.b, i;
        for (i = 0; i < l.length; i++) v += F.m[i] * l[i];
        return grow ? Math.exp(v) : v;
      };
      if (!given(A, 2)) {
        nx = given(A, 1) ? figs(A[1]) : null;
        if (!nx) return { g: q.like.map(function(r, i) {
          return r.map(function(v, j) {
            return one([i * r.length + j + 1]);
          });
        }) };
      } else {
        nx = figs(A[2]);
        if (isE(A[2])) return A[2];
        if (isE(nx)) return nx;
        if (!nx) return fE("#VALUE!");
      }
      if (q.X.length === 1 && q.single) return { g: nx.map(function(r) {
        return r.map(function(v) {
          return one([v]);
        });
      }) };
      if (q.down) {
        if (nx[0].length !== q.X.length) return fE("#REF!");
        return { g: nx.map(function(r) {
          return [one(r)];
        }) };
      }
      if (nx.length !== q.X.length) return fE("#REF!");
      g = [nx[0].map(function(v, j) {
        return one(nx.map(function(r) {
          return r[j];
        }));
      })];
      return { g: g };
    }
    function widest(A, of) {
      return A.slice(0, 3).reduce(function(s, x) {
        var a = of(x);
        return [Math.max(s[0], a[0]), Math.max(s[1], a[1])];
      }, [1, 1]);
    }
    L.TREND = [1, 4, trend(false), "raw", null, 1, null, widest];
    L.GROWTH = [1, 4, trend(true), "raw", null, 1, null, widest];
    L.LINEST = [1, 4, function(A) {
      var q = known(A[0], given(A, 1) ? A[1] : null, false), withB = yes(A, 2, true), more = yes(A, 3, false), F, w, g, na = fE("#N/A"), pad = function(l) {
        while (l.length < w) l.push(na);
        return l;
      };
      if (isE(q)) return q;
      if (isE(withB)) return withB;
      if (isE(more)) return more;
      F = fit(q.y, q.X, withB);
      w = F.m.length + 1;
      g = [F.m.slice().reverse().concat(F.b)];
      if (!more) return { g: g };
      g.push(F.se.slice().reverse().concat(withB ? F.seb : na), pad([F.r2, F.sey]), pad([F.f === null ? fE("#NUM!") : F.f, F.df]), pad([F.reg, F.rest]));
      return { g: g };
    }, "raw", null, 1, null, function(A, of) {
      var a = A[1] ? of(A[1]) : [1, 1];
      return [A[3] ? 5 : 1, Math.min(END, Math.max(a[0] >= END ? 1 : a[0], a[1]) + 1)];
    }];
    function lone(v) {
      v = H.fLone(v);
      return isR(v) ? fE("#CALC!", ["nested"]) : v;
    }
    function noFn(f) {
      return f && f.lam ? null : isE(f) ? f : fE("#VALUE!", ["nofn"]);
    }
    function asker(T, f) {
      var on = null;
      return function(V, W) {
        var q = on === null || on || W && W.some(Boolean) || V.some(function(v2) {
          return typeof v2 === "string" || isR(v2);
        }) ? { w: false } : null, v = T.call(f, V, q, W);
        if (on === null) on = !!q.w;
        return [v, (typeof v === "number" || isR(v)) && !!q && q.w];
      };
    }
    function told(T, x, g, W) {
      var on = W.some(function(l) {
        return l.some(Boolean);
      });
      T.said(x, W[0][0]);
      return { g: g, wd: on ? function(i, j) {
        return W[i][j];
      } : function() {
        return false;
      } };
    }
    L.MAP = [2, 99, function(A, ev, T, x) {
      var f = A[A.length - 1], V = A.slice(0, -1), e = noFn(f) || bad(V), n = 1, m = 1, g = [], W = [], D, i, j, y, ask;
      if (e) return e;
      ask = asker(T, f);
      V = V.map(some);
      D = V.map(function(v) {
        return T.days(v);
      });
      V.forEach(function(v) {
        n = Math.max(n, high(v));
        m = Math.max(m, wide(v));
      });
      room(n, m);
      for (i = 0; i < n; i++) for (g.push([]), W.push([]), j = 0; j < m; j++) {
        y = V.some(function(v) {
          return i >= high(v) || j >= wide(v);
        }) ? [fE("#N/A")] : ask(V.map(function(v) {
          return v.g[i][j];
        }), D.map(function(d) {
          return d ? d(i, j) : false;
        }));
        g[i].push(lone(y[0]));
        W[i].push(y[1]);
      }
      return told(T, x, g, W);
    }, "raw", XL + "MAP", 1];
    function through(all) {
      return function(A, ev, T, x) {
        var f = A[2], v = some(A[1]), bare = !given(A, 0), so = A[0], w = so === null || so === void 0 ? false : T.like(x.args[0]), g = [], W = [], i, j, y, ask, D = T.days(v), e = noFn(f) || (isE(A[1]) ? A[1] : null);
        if (e) return e;
        ask = asker(T, f);
        room(high(v), wide(v));
        for (i = 0; i < high(v); i++) for (g.push([]), W.push([]), j = 0; j < wide(v); j++) {
          if (bare && !i && !j) {
            so = v.g[0][0];
            w = !!D && D(0, 0);
          } else {
            y = ask([so === void 0 ? null : so, v.g[i][j]], [w, D ? D(i, j) : false]);
            if (y[0] !== so) w = y[1];
            so = y[0];
          }
          if (all) {
            so = lone(so);
            g[i].push(so);
            W[i].push(w);
          }
        }
        if (all) return told(T, x, g, W);
        T.said(x, w);
        return so;
      };
    }
    L.REDUCE = [3, 3, through(false), "raw", XL + "REDUCE", 1];
    L.SCAN = [3, 3, through(true), "raw", XL + "SCAN", 1];
    function by(rows) {
      return function(A, ev, T, x) {
        var v = some(A[0]), f = A[1], e = noFn(f) || (isE(A[0]) ? A[0] : null), n = high(v), m = wide(v), l, w, ask;
        if (e) return e;
        ask = asker(T, f);
        H.looked(n * m);
        l = run(rows ? n : m).map(function(i) {
          return ask([rows ? H.fPartOf(v, i, i, 0, m - 1) : H.fPartOf(v, 0, n - 1, i, i)]);
        });
        w = l.map(function(y) {
          return y[1];
        });
        l = l.map(function(y) {
          return lone(y[0]);
        });
        return rows ? told(T, x, l.map(function(y) {
          return [y];
        }), w.map(function(y) {
          return [y];
        })) : told(T, x, [l], [w]);
      };
    }
    L.BYROW = [2, 2, by(true), "raw", XL + "BYROW", 1];
    L.BYCOL = [2, 2, by(false), "raw", XL + "BYCOL", 1];
    L.MAKEARRAY = [3, 3, function(A, ev, T, x) {
      var n = whole(A, 0, 1), m = whole(A, 1, 1), f = A[2], e = bad([n, m]) || noFn(f), g = [], W = [], i, j, y, ask;
      if (e) return e;
      if (n < 1 || m < 1) return fE("#VALUE!");
      ask = asker(T, f);
      room(n, m);
      for (i = 0; i < n; i++) for (g.push([]), W.push([]), j = 0; j < m; j++) {
        y = ask([i + 1, j + 1]);
        g[i].push(lone(y[0]));
        W[i].push(y[1]);
      }
      return told(T, x, g, W);
    }, "raw", XL + "MAKEARRAY", 1, null, function(A, of, lit) {
      return [lit(A[0], 1), lit(A[1], 1)];
    }];
    L.LET = [3, 255, function() {
      return fE("#VALUE!");
    }, "lazy", XL + "LET"];
    L.LAMBDA = [2, 255, function() {
      return fE("#VALUE!");
    }, "lazy", XL + "LAMBDA"];
    L.ISOMITTED = [1, 1, function(A) {
      return A[0].om === 1;
    }, "lazy", XL + "ISOMITTED"];
    L.PERCENTOF = [2, 2, function(A) {
      var a = H.fNums([A[0]]), b = H.fNums([A[1]]);
      if (isE(a)) return a;
      if (isE(b)) return b;
      b = H.fSum(b);
      return b ? H.fSum(a) / b : fE("#DIV/0!");
    }, "raw", XL + "PERCENTOF", 1];
    function levels(v, ix) {
      var top = { at: -1, rows: ix, kids: [], deep: 0 }, m = v ? wide(v) : 0;
      (function cut2(q, c) {
        if (c >= m) return;
        var M = /* @__PURE__ */ new Map();
        q.rows.forEach(function(i) {
          var k = kin(v.g[i][c]), x = M.get(k);
          if (!x) {
            M.set(k, x = { at: i, rows: [], kids: [], up: q, deep: c + 1 });
            q.kids.push(x);
          }
          x.rows.push(i);
        });
        q.kids.forEach(function(x) {
          cut2(x, c + 1);
        });
      })(top, 0);
      return top;
    }
    function ordered(q, v, by2, fig) {
      if (!q.kids.length) return;
      var c = q.deep, m = wide(v), K = by2.map(function(b) {
        var a = Math.abs(b) - 1;
        return a === c ? { k: q.kids.map(function(x) {
          return key(v.g[x.at][c]);
        }), down: b < 0 } : a >= m ? { k: q.kids.map(function(x) {
          return key(fig(x, a - m));
        }), down: b < 0 } : null;
      }).filter(Boolean);
      if (!by2.some(function(b) {
        return Math.abs(b) - 1 === c;
      })) K.push({ k: q.kids.map(function(x) {
        return key(v.g[x.at][c]);
      }), down: false });
      q.kids = inOrder(q.kids.length, K).map(function(i) {
        return q.kids[i];
      });
      q.kids.forEach(function(x) {
        ordered(x, v, by2, fig);
      });
    }
    function linesOf(top, m, deep) {
      var out = [], subs = Math.abs(deep) - 1;
      (function go(q) {
        var t = q.deep && q.deep < m && q.deep <= subs ? { q: q, sub: 1 } : q.deep === 0 && deep && m ? { q: q, all: 1 } : null;
        if (q.deep === m) {
          out.push({ q: q });
          return;
        }
        if (t && deep < 0) out.push(t);
        q.kids.forEach(go);
        if (t && deep > 0) out.push(t);
      })(top);
      return out;
    }
    function depth(A, i, m) {
      var d = whole(A, i, null);
      if (isE(d)) return d;
      if (d === null) return m > 1 ? 2 : 1;
      return Math.abs(d) > Math.max(1, m) ? fE("#VALUE!", ["depth", m]) : d;
    }
    function orders(A, i, most) {
      if (!given(A, i)) return [];
      var l = line(some(A[i])), e;
      if (!l) return fE("#VALUE!");
      l = l.map(fInt);
      e = bad(l);
      if (e) return e;
      return l.some(function(b) {
        return !b || Math.abs(b) > most;
      }) ? fE("#VALUE!", ["order", most]) : l;
    }
    function asked(A, rows, cols, vals, f, hd, filt) {
      var R = given(A, rows) ? some(A[rows]) : null, C = cols >= 0 && given(A, cols) ? some(A[cols]) : null, V = some(A[vals]), F = some(A[f]), e = bad([A[rows], cols >= 0 ? A[cols] : null, A[vals]]), n = high(V), h = whole(A, hd, null), head, l, w = null, ix = [];
      if (e) return e;
      if (isE(h)) return h;
      if (h !== null && (h < 0 || h > 3)) return fE("#VALUE!");
      if (!R && !C || R && high(R) !== n || C && high(C) !== n) return fE("#VALUE!", ["longs"]);
      if (high(F) > 1) return fE("#VALUE!", ["beside"]);
      l = F.g[0];
      for (e = 0; e < l.length; e++) if (noFn(l[e])) return noFn(l[e]);
      head = h === 1 || h === 3 || h === null && n > 1 && typeof V.g[0][0] === "string" && H.fWhen(V.g[0][0]) === null && (typeof V.g[1][0] === "number" || H.fWhen(V.g[1][0]) !== null);
      if (given(A, filt)) {
        w = line(some(A[filt]));
        if (!w || w.length !== n && w.length !== n - (head ? 1 : 0)) return fE("#VALUE!", ["longs"]);
      }
      for (e = head ? 1 : 0; e < n; e++) {
        if (w) {
          l = fBool(w[w.length === n ? e : e - 1]);
          if (isE(l)) return l;
          if (!l) continue;
        }
        ix.push(e);
      }
      if (!ix.length) return none();
      H.looked(n * (wide(V) + (R ? wide(R) : 0) + (C ? wide(C) : 0)));
      return { R: R, C: C, V: V, F: F.g[0], n: n, h: h, head: head, ix: ix, show: h === 2 || h === 3 || h === null && head && (R && wide(R) > 1 || C && wide(C) > 1) };
    }
    function named(f) {
      return f.lam.nat || "CUSTOM";
    }
    function figure(T, Q, k, c, rows, all) {
      var f = Q.F[k], D = T.days(Q.V), col = function(l) {
        return { g: l.map(function(i) {
          return [Q.V.g[i][c]];
        }), wd: function(i) {
          return !!D && D(l[i], c);
        } };
      }, q = { w: false }, v = lone(T.call(f, f.lam.nat === "PERCENTOF" || f.lam.ps && f.lam.ps.length === 2 ? [col(rows), col(all)] : [col(rows)], q));
      return [v, typeof v === "number" && !!v && q.w];
    }
    function label(v, q, c) {
      return c < q.deep ? v.g[q.at][c] : "";
    }
    L.GROUPBY = [3, 8, function(A, ev, T) {
      var Q = asked(A, 0, -1, 1, 2, 3, 6), m, k, w, d, b, top, g = [], from = [], of = [], D, flat1 = whole(A, 7, 0), figs1, fig, L1;
      if (isE(Q)) return Q;
      if (!Q.R) return fE("#VALUE!");
      m = wide(Q.R);
      w = wide(Q.V);
      k = Q.F.length;
      d = depth(A, 4, flat1 === 1 ? 1 : m);
      b = orders(A, 5, m + w * k);
      if (isE(flat1)) return flat1;
      if (isE(d)) return d;
      if (isE(b)) return b;
      if (flat1 !== 0 && flat1 !== 1) return fE("#VALUE!");
      figs1 = function(q, i) {
        var memo = q.f || (q.f = []);
        if (memo[i] === void 0) memo[i] = figure(T, Q, i % k, Math.floor(i / k), q.rows, Q.ix);
        return memo[i];
      };
      fig = function(q, i) {
        return figs1(q, i)[0];
      };
      top = levels(Q.R, Q.ix);
      ordered(top, Q.R, b, fig);
      L1 = linesOf(top, m, d);
      if (flat1 === 1) {
        var tot = L1.filter(function(x) {
          return x.all;
        }), rest = L1.filter(function(x) {
          return !x.all;
        }), O = (b.length ? b : run(m).map(function(i) {
          return i + 1;
        })).map(function(y) {
          var a = Math.abs(y) - 1;
          return { k: rest.map(function(x) {
            return key(a < m ? Q.R.g[x.q.at][a] : fig(x.q, a - m));
          }), down: y < 0 };
        });
        rest = inOrder(rest.length, O).map(function(i) {
          return rest[i];
        });
        L1 = d < 0 ? tot.concat(rest) : rest.concat(tot);
      }
      if (Q.show) {
        g.push(run(m + w * k).map(function(c) {
          return c < m ? Q.head ? Q.R.g[0][c] : "Row Field " + (c + 1) : Q.head ? Q.V.g[0][Math.floor((c - m) / k)] : "Value " + (Math.floor((c - m) / k) + 1);
        }));
        from.push(null);
      }
      if (k > 1) {
        g.push(run(m + w * k).map(function(c) {
          return c < m ? "" : named(Q.F[(c - m) % k]);
        }));
        from.push(null);
      }
      L1.forEach(function(x) {
        g.push(run(m + w * k).map(function(c) {
          return c >= m ? fig(x.q, c - m) : x.all ? c ? "" : Math.abs(d) > 1 ? "Grand Total" : "Total" : label(Q.R, x.q, c);
        }));
        from.push(x.all ? null : x.q);
        of[g.length - 1] = x.q;
      });
      room(g.length, m + w * k);
      D = T.days(Q.R);
      return { g: g, wd: function(i, j) {
        if (j >= m) return !!of[i] && figs1(of[i], j - m)[1];
        var q = from[i];
        return !!D && !!q && j < q.deep && j < m && D(q.at, j);
      } };
    }, "raw", XL + "GROUPBY", 1];
    L.PIVOTBY = [4, 11, function(A, ev, T) {
      var Q = asked(A, 0, 1, 2, 3, 4, 9), m, h, w, k, rd, cd, rb, cb, rel = whole(A, 10, 0), RT, CT, RL, CL, g = [], from = [], W = [], many, Dr, Dc, figs1, fig, i;
      if (isE(Q)) return Q;
      if (isE(rel)) return rel;
      if (rel < 0 || rel > 4) return fE("#VALUE!");
      m = Q.R ? wide(Q.R) : 0;
      h = Q.C ? wide(Q.C) : 0;
      w = wide(Q.V);
      k = Q.F.length;
      rd = depth(A, 5, m);
      rb = orders(A, 6, m + w * k);
      cd = depth(A, 7, h);
      cb = orders(A, 8, h + w * k);
      i = bad([rd, rb, cd, cb]);
      if (i) return i;
      RT = levels(Q.R, Q.ix);
      CT = levels(Q.C, Q.ix);
      figs1 = function(q, i2) {
        var memo = q.f || (q.f = []);
        if (memo[i2] === void 0) memo[i2] = figure(T, Q, i2 % k, Math.floor(i2 / k), q.rows, Q.ix);
        return memo[i2];
      };
      fig = function(q, i2) {
        return figs1(q, i2)[0];
      };
      if (Q.R) ordered(RT, Q.R, rb, fig);
      if (Q.C) ordered(CT, Q.C, cb, fig);
      RL = linesOf(RT, m, m ? rd : 1);
      CL = linesOf(CT, h, h ? cd : 1);
      many = w * k > 1 || !h;
      room(RL.length + h + 2, CL.length * w * k + m);
      CL.forEach(function(x) {
        x.set = new Set(x.q.rows);
        if (x.q.up) x.up = new Set(x.q.up.rows);
      });
      var corner = function(c, last) {
        return last && Q.show && Q.R ? Q.head ? Q.R.g[0][c] : "Row Field " + (c + 1) : "";
      }, side = m || 1, over = CL.length * w * k;
      for (i = 0; i < h; i++) {
        g.push(run(side + over).map(function(c) {
          if (c < side) return corner(c, i === h - 1 && !many);
          var x = CL[Math.floor((c - side) / (w * k))];
          return x.all ? i ? "" : Math.abs(cd) > 1 ? "Grand Total" : "Total" : label(Q.C, x.q, i);
        }));
        from.push({ head: i });
      }
      if (many) {
        g.push(run(side + over).map(function(c) {
          if (c < side) return corner(c, true);
          var y = (c - side) % (w * k), v = Math.floor(y / k);
          return k > 1 && w === 1 ? named(Q.F[y % k]) : (Q.head ? String(Q.V.g[0][v]) : "Value " + (v + 1)) + (k > 1 ? " " + named(Q.F[y % k]) : "");
        }));
        from.push(null);
      }
      RL.forEach(function(r) {
        var l = run(side).map(function(c) {
          return !m ? "Total" : r.all ? c ? "" : Math.abs(rd) > 1 ? "Grand Total" : "Total" : label(Q.R, r.q, c);
        });
        CL.forEach(function(x) {
          var rows = r.q.rows.filter(function(i2) {
            return x.set.has(i2);
          }), all = rel === 1 ? r.q.rows : rel === 2 ? Q.ix : rel === 3 ? x.up ? r.q.rows.filter(function(i2) {
            return x.up.has(i2);
          }) : r.q.rows : rel === 4 ? (r.q.up ? r.q.up.rows : r.q.rows).filter(function(i2) {
            return x.set.has(i2);
          }) : x.q.rows;
          for (var y = 0, z; y < w * k; y++) {
            z = rows.length ? figure(T, Q, y % k, Math.floor(y / k), rows, all) : [""];
            if (z[1]) (W[g.length] || (W[g.length] = []))[l.length] = z[1];
            l.push(z[0]);
          }
        });
        g.push(l);
        from.push(r.all || !m ? null : r.q);
      });
      Dr = Q.R ? T.days(Q.R) : null;
      Dc = Q.C ? T.days(Q.C) : null;
      return { g: g, wd: function(i2, j) {
        var q = from[i2], x;
        if (j >= side && !(q && q.head !== void 0)) return !!W[i2] && W[i2][j];
        if (!q) return false;
        if (q.head !== void 0) {
          if (j < side || !Dc) return false;
          x = CL[Math.floor((j - side) / (w * k))];
          return !x.all && q.head < x.q.deep && Dc(x.q.at, q.head);
        }
        return !!Dr && j < q.deep && j < m && Dr(q.at, j);
      } };
    }, "raw", XL + "PIVOTBY", 1];
    return L;
  }

  // apps/bridge/src/carried/fillfns.ts
  var names = { cutFillfns: { fillingFunctions: fillingFunctions } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/fillfns.ts", "carried": ["cutFillfns"], "dropped": [], "where": [] });
})();
