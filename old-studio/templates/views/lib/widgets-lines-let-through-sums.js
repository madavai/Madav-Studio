// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-lines-let-through-sums.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    for (var i2 = 0; i2 < order2.length; i2 += 1) hang(shared, offered, list, order2[i2]);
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

  // packages/ground-counting/src/lines-let-through-sums.ts
  function linesRules(ask) {
    var C = ask.C, D = ask.D, DIM = ask.DIM, MEAS = ask.MEAS, MI = ask.MI, X = ask.X, env = ask.env, ONCE = ask.ONCE, NODIM = ask.NODIM, SEP = ask.SEP, eff = ask.eff, has = ask.has, XA = ask.XA;
    function ruleSays(v) {
      return ask.says(v, { month: X.monYear, day: function(t) {
        return ask.dayWords(ask.dayNo(t));
      }, old: ask.daily(v) && newest2() < ask.today(), num: function(n) {
        return n.toLocaleString("en-US", { maximumFractionDigits: 6 });
      }, by: function(k) {
        return MEAS[k] ? MEAS[k].label : "";
      } });
    }
    function ruleBy(k) {
      return MEAS[k] ? k : Object.keys(MEAS).filter(function(x) {
        return MEAS[x].sum && x !== "rows";
      })[0];
    }
    function ruleIo(rows) {
      var of = function(r, k) {
        return r[C[k]];
      }, amount = function(r, k) {
        var M = MEAS[k], v = M ? typeof M.of === "function" ? M.of(r) : M.col !== void 0 ? r[M.col] : null : null;
        return Array.isArray(v) ? v[1] ? v[0] / v[1] : null : typeof v === "number" ? v : null;
      };
      return {
        F: {},
        months: function() {
          return Object.keys(MI).sort();
        },
        now: ask.present(),
        names: function(k) {
          return (D.dims[k] || []).map(function(n) {
            return n == null ? "" : String(n);
          });
        },
        rows: rows,
        of: of,
        val: function(r, k, x) {
          return k === "month" ? ask.dayIn(dayOf2(r), r[C.month], x) : amount(r, k);
        },
        top: newest2(),
        today: ask.today(),
        by: function(k) {
          var m = ruleBy(k);
          return function(r) {
            return m ? amount(r, m) || 0 : 1;
          };
        }
      };
    }
    function dayOf2(r) {
      var f = env.day && env.day("month");
      return f ? f(r) : null;
    }
    function newest2() {
      var c = env.cur() || {}, l = c.every || c.rows || [];
      return C.month !== void 0 && env.day && env.day("month") ? ask.newest(l, dayOf2, "month") : "";
    }
    function daysOnly(rows, x) {
      return !x ? rows : ask.once(rows, "days|" + x.lo + "|" + x.hi, function() {
        return rows.filter(function(r) {
          var v = ask.dayIn(dayOf2(r), r[C.month], x);
          return v !== null && v >= x.lo && v <= x.hi;
        });
      });
    }
    var OWNIO = {
      rules: function(rows) {
        return ruleIo(rows);
      },
      once: function(rows, key, work) {
        return ask.once(rows, key, work);
      },
      // the same lines and filter: the same list
      has: function(k) {
        return DIM[k] ? C[k] !== void 0 : !!MEAS[k];
      },
      col: function(k) {
        return C[k];
      },
      label: function(k) {
        return (DIM[k] || MEAS[k]).label;
      },
      many: function(k) {
        return DIM[k].many;
      },
      find: function(k, nm) {
        if (k === "month") return has(MI, nm) ? nm : null;
        var i = D.dims[k] ? D.dims[k].indexOf(nm) : -1;
        return i < 0 ? null : i;
      },
      called: function(k, nm) {
        return k === "month" ? X.monYear(nm) : nm;
      },
      words: function(k, v) {
        return ruleSays(v);
      }
    };
    function ruled(rows, fs) {
      return ask.filterOwn(rows, fs, null, OWNIO).rows;
    }
    function apart2(def) {
      return !!def.ap && Object.keys(def.f || {}).length > 0 && !def._top;
    }
    function own(def, past0, list, each) {
      var LENS = ask.lens(), OVER = ask.over();
      if (past0 && def.f && def.f[past0]) {
        var f0 = {};
        Object.keys(def.f).forEach(function(k) {
          if (k !== past0) f0[k] = def.f[k];
        });
        def = Object.assign({}, def, { f: f0 }, def.ap && !Object.keys(f0).length ? { _ap: 1 } : null);
      }
      var c0 = OVER && OVER.bare ? ask.bareCur() : env.cur(), mine = apart2(def) || !!def._ap, alone = mine && !!c0.every, but = (def._top ? [] : Object.keys(def.f || {})).concat(past0 || []).concat(past0 && !(def.f && def.f.month) ? "~days" : []), past = c0.loose || c0.without, rows = alone ? c0.every : def._top && c0.free && !past0 ? c0.free("month") : but.length && past ? past(but) : c0.rows;
      if (!alone && (def.form === "slicer" || def.form === "timeline") && c0.without && def.dims[0]) rows = c0.without(but.concat(def.dims[0]));
      if (LENS) {
        alone = true;
        var all0 = c0.every || c0.rows || [];
        rows = mine ? all0 : LENS.rows(all0, def.form === "slicer" || def.form === "timeline" ? but.concat(def.dims[0] || []) : def._top ? "month" : but);
      } else if (OVER && !mine) rows = OVER.rows(rows, def.form === "slicer" || def.form === "timeline" ? but.concat(def.dims[0] || []) : but);
      var st9 = mine || but.indexOf("month") >= 0 ? null : ask.steered(def, rows);
      if (st9) rows = st9;
      var all9 = rows;
      if (list) rows = ask.once(rows, "months|" + list.join(","), function() {
        return all9.filter(function(r) {
          return list.indexOf(r[C.month]) >= 0;
        });
      });
      var o9 = ask.filterOwn(rows, def.f, def.xf, OWNIO, list ? void 0 : each && (each.of || each.plain) ? each : past0 || each ? C.month : void 0);
      return { rows: o9.rows, run: o9.run, dead: o9.dead, said: o9.said, miss: o9.miss, gone: o9.gone, alone: alone, apart: mine, foot: !def._top, steer: st9 ? ["Month: " + X.monYear(ask.steer().k) + ", steered by the pointer"] : [] };
    }
    function yearBack(def, o) {
      var LENS = ask.lens();
      if (!def._yb || !LENS || C.month === void 0) return null;
      var d0 = {}, c = C.month, L0 = null, was = [];
      Object.keys(def).forEach(function(k) {
        d0[k] = def[k];
      });
      if (apart2(def) || def.f && def.f.month) {
        d0.f = {};
        Object.keys(def.f).forEach(function(k) {
          d0.f[k] = def.f[k];
        });
        d0.f.month = def._yb;
        was = own(d0).rows;
      } else {
        L0 = LENS.get();
        LENS.put({ months: def._yb, F: L0 && L0.F || {} });
        try {
          was = own(d0).rows;
        } finally {
          LENS.put(L0 || {});
        }
      }
      var on = {};
      def._yb.forEach(function(k) {
        on[k] = 1;
      });
      return { was: was, rows: ask.once(o.rows, "yb|" + def._yb.join(","), function() {
        var out = [];
        o.rows.forEach(function(r) {
          var k = String(r[c]), n = +k.slice(0, 4) + 1 + k.slice(4), r2;
          if (!on[n]) return;
          r2 = r.slice();
          r2[c] = n;
          out.push(r2);
        });
        return out;
      }) };
    }
    function yearPut(def, q, was) {
      var a = cube(was, def, 0, 0), raw = q.v1, i = def.dims.some(ask.isT) ? 0 : -1, g1 = {}, g2 = {}, on = {};
      if (i >= 0) q.keys1 = a.keys1;
      ask.derive(def, q);
      ask.derive(def, a);
      if (i >= 0) q.keys1 = a.keys1;
      q.keys1.forEach(function(k) {
        if (raw[k] == null || q.v1[k] == null) {
          g1[k] = 1;
          if (!Object.isFrozen(q.v1)) q.v1[k] = null;
        }
      });
      if (i >= 0 && q.keys1.every(function(k) {
        return g1[k];
      })) q.keys1 = [];
      if (def.split && ask.isT(def.split)) {
        q.keys2 = a.keys2;
        Object.keys(q.cell).forEach(function(k) {
          on[k.slice(k.lastIndexOf("|") + 1)] = 1;
        });
        q.keys2.forEach(function(b) {
          if (!on[b]) g2[b] = 1;
        });
      }
      q.gap = g1;
      q.gap2 = g2;
    }
    function blanks(def, q) {
      if (!q || q.gap) return;
      var g = {}, gc = {}, any = false;
      if (q.keys2 && q.keys2.length) q.keys1.forEach(function(a) {
        q.keys2.forEach(function(b) {
          var v = q.cell[a + "|" + b];
          if (v === null || q.ms && v === void 0) {
            gc[a + "|" + b] = 1;
            any = true;
          }
        });
      });
      q.keys1.forEach(function(k) {
        if (k !== "~" && (q.ms ? q.keys2.every(function(b) {
          return gc[k + "|" + b];
        }) : q.v1[k] == null)) {
          g[k] = 1;
          any = true;
        }
      });
      if (any) {
        q.gap = g;
        q.gapc = gc;
      }
    }
    function home(rows, dim) {
      var best = {}, col = C[dim], out = {};
      rows.forEach(function(r) {
        var p = r[C.person];
        if (!D.personIds[p]) return;
        var mi = MI[r[C.month]], b = best[p] || (best[p] = { mi: -1, by: {}, order: [] });
        if (mi > b.mi) {
          b.mi = mi;
          b.by = {};
          b.order = [];
        }
        if (mi === b.mi) {
          if (!has(b.by, r[col])) {
            b.by[r[col]] = 0;
            b.order.push(r[col]);
          }
          b.by[r[col]] = XA(b.by[r[col]], r[C.hours]);
        }
      });
      Object.keys(best).forEach(function(p) {
        var b = best[p], top = b.order[0];
        b.order.forEach(function(k) {
          if (b.by[k] > b.by[top]) top = k;
        });
        out[p] = top;
      });
      return out;
    }
    function keyFn(rows, dim, m) {
      if (!dim) return null;
      if (DIM[dim] && DIM[dim].tm) return ask.tmFn(dim);
      var VDIMS = ask.VDIMS();
      if (VDIMS[dim]) return VDIMS[dim](rows, m);
      var col = C[dim];
      if (m.people && ONCE[dim]) {
        var at = home(rows, dim), pc = C.person;
        return function(r) {
          return has(at, r[pc]) ? at[r[pc]] : null;
        };
      }
      return function(r) {
        return r[col];
      };
    }
    function cube(rows, def, keep1, keep2) {
      ask.did("cube");
      var m = eff(def);
      if (!m || m.join || !Array.isArray(rows)) return cube0(rows, def, keep1, keep2);
      var q = {};
      Object.keys(def || {}).forEach(function(k) {
        if (k !== "id") q[k] = def[k];
      });
      var out = ask.CUBES.ask(rows, ask.sig(["cube", q, keep1 || 0, keep2 || 0]), function() {
        var c = cube0(rows, def, keep1, keep2), o = {};
        Object.keys(c).forEach(function(k) {
          if (k !== "m") o[k] = c[k];
        });
        return o;
      });
      out.m = m;
      return out;
    }
    function colsOf(rows, m, dims, by2, t1want, t2want) {
      var K = ask.columns, every = D && D.rows || ask.bookData();
      if (!K || !K.on || !Array.isArray(every) || !rows.length) return null;
      if (!(typeof m.colsum === "number" || m.one) || m.people) return null;
      var XS = !m.one ? ask.exactOn() : 0;
      var v = m.one ? null : XS ? K.units(every, m.colsum) : K.figure(every, m.colsum);
      if (!m.one && !v) return null;
      function g(dim) {
        if (DIM[dim] && DIM[dim].tm) return ask.tmGroup(every, dim);
        var c = C[dim];
        if (typeof c !== "number") return null;
        var x = K.group(every, c);
        return x && x.keys.every(function(k) {
          return k.indexOf("|") < 0;
        }) ? x : null;
      }
      var G1 = null, G2 = null, i;
      if (dims.length === 1) {
        G1 = g(dims[0]);
        if (!G1) return null;
      } else if (dims.length > 1) {
        var gs = dims.map(g);
        if (gs.some(function(x) {
          return !x;
        })) return null;
        G1 = ask.once(every, "cols*" + dims.join(","), function() {
          var at = new Int32Array(every.length), keys = [], seen = /* @__PURE__ */ new Map(), j, k, c, nm;
          for (i = 0; i < every.length; i++) {
            k = 0;
            nm = "";
            for (j = 0; j < gs.length; j++) {
              c = gs[j].at[i];
              if (c < 0) {
                k = -1;
                break;
              }
              k = k * (gs[j].n + 1) + c;
              nm += (j ? SEP : "") + gs[j].keys[c];
            }
            if (k < 0) {
              at[i] = -1;
              continue;
            }
            c = seen.get(k);
            if (c === void 0) {
              c = keys.length;
              seen.set(k, c);
              keys.push(nm);
            }
            at[i] = c;
          }
          return { at: at, keys: keys, n: keys.length };
        });
      }
      if (by2) {
        G2 = g(by2);
        if (!G2) return null;
      }
      var ln = K.lines(every, rows);
      if (!ln) return null;
      function name(G, R, x) {
        return x === R ? "~" : G.keys[x];
      }
      function topOf(G, want) {
        if (!G || !want) return null;
        var t = K.sums({ ln: ln, v: v, unit: XS, a1: G.at, n1: G.n }), acc = {};
        t.o1.forEach(function(x) {
          acc[G.keys[x]] = t.s1[x];
        });
        var keep = want(acc);
        if (!keep) return null;
        var set = new Uint8Array(G.n + 1);
        G.keys.forEach(function(k, x) {
          if (keep[k]) set[x] = 1;
        });
        return set;
      }
      var rest1 = topOf(G1, t1want), rest2 = topOf(G2, t2want);
      var S = K.sums({ ln: ln, v: v, unit: XS, a1: G1 ? G1.at : null, n1: G1 ? G1.n : 0, a2: G2 ? G2.at : null, n2: G2 ? G2.n : 0, rest1: rest1, rest2: rest2 });
      var r1 = {}, r2 = {}, cell = {}, n1 = {};
      if (G1) {
        S.o1.forEach(function(x) {
          r1[name(G1, S.R1, x)] = S.s1[x];
        });
        for (i = 0; i < G1.n; i++) if (S.n1seen[i]) n1[G1.keys[i]] = 1;
      }
      if (G2) {
        S.o2.forEach(function(x) {
          r2[name(G2, S.R2, x)] = S.s2[x];
        });
        S.co.forEach(function(ck) {
          var a = Math.floor(ck / S.n2), b = ck - a * S.n2;
          cell[(G1 ? name(G1, S.R1, a) : "") + "|" + name(G2, S.R2, b)] = S.cell.get(ck);
        });
      }
      return { all: S.seen ? S.all : void 0, r1: r1, r2: r2, cell: cell, n1: n1 };
    }
    function ordName(ds, k) {
      return String(k).split(SEP).map(function(p, j) {
        return ask.isT(ds[j]) || k === "~" ? p : String(((D.dims || {})[ds[j]] || [])[p] == null ? p : D.dims[ds[j]][p]);
      }).join(" \xB7 ");
    }
    function ordered(rows, def, d2, dim, ds, keys, vals) {
      var by = null, one = ds.length === 1;
      if (d2.sort === "by" && MEAS[d2.sb]) by = cube(rows, ask.inner(def, { form: "bars", m: d2.sb, ag: void 0, per: "", op: "", mb: "", uname: "", unit: "", dims: ds }), 0, 0).v1;
      var nm = function(k) {
        return d2.sort === "hand" ? ordName(ds, k) : one ? String(X.name(dim, k)) : k.split(SEP).map(function(p, j) {
          return ask.isT(ds[j]) ? p : X.name(ds[j], p);
        }).join(SEP);
      };
      var l = ask.sort(keys, d2, { val: function(k) {
        return vals[k];
      }, by: by && function(k) {
        return by[k];
      }, name: nm, sorter: one ? ask.sorter(keys.map(nm), ask.by(DIM[dim])) : d2.sort === "name" ? ask.several(keys.map(nm), SEP, ds.map(function(d) {
        return ask.isT(d) ? 0 : ask.by(DIM[d]);
      })) : null, hand: (d2.hand || {})[dim] });
      if (!one && ask.isT(ds[0]) && d2.sort !== "hand" && d2.sort !== "name") {
        var at = {};
        l.forEach(function(k, i) {
          at[k] = i;
        });
        l.sort(function(x, y) {
          var a = x.split(SEP)[0], b = y.split(SEP)[0];
          return x === "~" ? 1 : y === "~" ? -1 : a < b ? -1 : a > b ? 1 : at[x] - at[y];
        });
      }
      return l;
    }
    function cube0(rows, def, keep1, keep2) {
      ask.did("cube0");
      var m = eff(def), dims = NODIM[def.form] ? [] : def.dims, by = dims.length === 1 ? dims[0] : dims.length ? "*" : "", by2 = dims.length ? def.split : "";
      var mk = def.twice && m.people ? { people: false } : m;
      var fns = dims.map(function(k) {
        return keyFn(rows, k, mk);
      }), k2 = keyFn(rows, by2, mk), i, r, a, b;
      var k1 = !fns.length ? null : fns.length === 1 ? fns[0] : function(r4) {
        var out = "", v;
        for (var j = 0; j < fns.length; j++) {
          v = fns[j](r4);
          if (v == null) return null;
          out += (j ? SEP : "") + v;
        }
        return out;
      };
      function pick(acc, keep) {
        var low = def.tl && def.top === keep, list = Object.keys(acc).map(function(k) {
          return [k, m.val(acc[k])];
        }).sort(function(x, y) {
          return low ? (x[1] == null ? Infinity : x[1]) - (y[1] == null ? Infinity : y[1]) : ask.num(y[1]) - ask.num(x[1]);
        });
        if (list.length <= keep + 1) return null;
        var set = {};
        list.slice(0, keep).forEach(function(x) {
          set[x[0]] = 1;
        });
        return set;
      }
      function top(kf, dim, keep) {
        if (!kf || !keep || ask.isT(dim)) return null;
        var acc = {}, k;
        for (i = 0; i < rows.length; i++) {
          k = kf(rows[i]);
          if (k != null) acc[k] = m.add(acc[k], rows[i]);
        }
        return pick(acc, keep);
      }
      var want1 = k1 && keep1 && !ask.isT(by) ? function(acc) {
        return pick(acc, keep1);
      } : null, want2 = k2 && keep2 && !ask.isT(by2) ? function(acc) {
        return pick(acc, keep2);
      } : null;
      var CL = colsOf(rows, m, dims, by2, want1, want2), all, r1 = {}, r2 = {}, cell = {}, n1 = {};
      if (CL) {
        ask.did("cubeCols");
        all = CL.all;
        r1 = CL.r1;
        r2 = CL.r2;
        cell = CL.cell;
        n1 = CL.n1;
      } else {
        var t1 = top(k1, by, keep1), t2 = top(k2, by2, keep2);
        for (i = 0; i < rows.length; i++) {
          r = rows[i];
          a = k1 ? k1(r) : "";
          b = k2 ? k2(r) : "";
          if (a == null || b == null) continue;
          if (k1) n1[a] = 1;
          if (t1 && !t1[a]) a = "~";
          if (t2 && !t2[b]) b = "~";
          all = m.add(all, r);
          if (k1) r1[a] = m.add(r1[a], r);
          if (k2) {
            r2[b] = m.add(r2[b], r);
            cell[a + "|" + b] = m.add(cell[a + "|" + b], r);
          }
        }
      }
      var v1 = {}, v2 = {}, vc = {};
      Object.keys(r1).forEach(function(k) {
        v1[k] = m.val(r1[k]);
      });
      Object.keys(r2).forEach(function(k) {
        v2[k] = m.val(r2[k]);
      });
      Object.keys(cell).forEach(function(k) {
        vc[k] = m.val(cell[k]);
      });
      var of = def.op ? null : ask.pvFig(MEAS[def.m]), none = function(M) {
        return Object.keys(M).some(function(k) {
          return M[k] === 0;
        });
      }, sum0 = all === void 0 ? null : m.val(all);
      if (of && (sum0 === 0 || none(v1) || none(v2) || none(vc)) && ask.once(rows, "empty|" + def.m, function() {
        return rows.some(function(r4) {
          return ask.value(of(r4)) === null;
        });
      })) {
        var h1 = {}, h2 = {}, hc = {}, h0 = false;
        rows.forEach(function(r4) {
          if (ask.value(of(r4)) === null) return;
          var a2 = k1 ? k1(r4) : "", b2 = k2 ? k2(r4) : "";
          if (a2 == null || b2 == null) return;
          if (!has(v1, a2)) a2 = "~";
          if (!has(v2, b2)) b2 = "~";
          h0 = true;
          h1[a2] = 1;
          h2[b2] = 1;
          hc[a2 + "|" + b2] = 1;
        });
        [[v1, h1], [v2, h2], [vc, hc]].forEach(function(x) {
          Object.keys(x[0]).forEach(function(k) {
            if (x[0][k] === 0 && !x[1][k]) x[0][k] = null;
          });
        });
        if (sum0 === 0 && !h0) sum0 = null;
      }
      if (def.op && (def.form === "map" || def.form === "fmap") && none(v1)) {
        var ha = ask.had(rows, k1, ask.pvFig(MEAS[def.m])), hb = ask.had(rows, k1, ask.pvFig(MEAS[def.mb]));
        Object.keys(v1).forEach(function(k) {
          if (ask.hollow(def.op, v1[k], ha && !ha[k] ? null : 1, hb && !hb[k] ? null : 1)) v1[k] = null;
        });
      }
      function order2(vals, dim, d2) {
        var sort = d2.sort, keys = Object.keys(vals).filter(function(k) {
          return k !== "~";
        });
        if (!ask.isT(dim) && !ask.plain(d2)) return ordered(rows, def, d2, dim, dim === "*" ? dims : [dim], Object.keys(vals), vals);
        if (ask.isT(dim)) keys.sort();
        else if (sort === "data") keys.sort(ask.inData);
        else if (dim === "*" && ask.isT(dims[0]) && sort !== "name") keys.sort(function(x, y) {
          var a2 = x.split(SEP)[0], b2 = y.split(SEP)[0];
          return a2 < b2 ? -1 : a2 > b2 ? 1 : ask.num(vals[y]) - ask.num(vals[x]);
        });
        else if (sort === "name") keys = ask.ordered(keys, function(k) {
          return dim === "*" ? k.split(SEP).map(function(p, j) {
            return ask.isT(dims[j]) ? p : X.name(dims[j], p);
          }).join(SEP) : String(X.name(dim, k));
        }, dim === "*" ? function(l) {
          return ask.several(l, SEP, dims.map(function(d) {
            return ask.isT(d) ? 0 : ask.by(DIM[d]);
          }));
        } : ask.by(DIM[dim]));
        else keys.sort(function(x, y) {
          return (vals[y] == null ? -Infinity : vals[y]) - (vals[x] == null ? -Infinity : vals[x]);
        });
        if (has(vals, "~")) keys.push("~");
        return keys;
      }
      return {
        m: m,
        by: by,
        by2: by2,
        keys1: k1 ? order2(v1, by, def) : [],
        keys2: k2 ? order2(v2, by2, ask.for2(def)) : [],
        v1: v1,
        v2: v2,
        cell: vc,
        total: sum0,
        count: ask.size(n1)
      };
    }
    return { ruleSays: ruleSays, ruleBy: ruleBy, ruleIo: ruleIo, daysOnly: daysOnly, OWNIO: OWNIO, ruled: ruled, apart: apart2, own: own, yearBack: yearBack, yearPut: yearPut, blanks: blanks, keyFn: keyFn, cube: cube, ordName: ordName };
  }

  // apps/bridge/src/carried/views/lib/widgets-lines-let-through-sums.ts
  var names = { cutWidgetsLinesLetThroughSums: { linesRules: linesRules } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-lines-let-through-sums.ts", "carried": ["cutWidgetsLinesLetThroughSums"], "dropped": [], "where": [] });
})();
