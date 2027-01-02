// Made by tools/bridge.mjs from apps/bridge/src/carried/newer-sentences-three-languages.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/newer.ts
  function newerRules(ask) {
    var MOVED = 0.25, EX = 3, RUN = 4e3, SAYS = 4;
    var KINDS2 = ["rows-in", "rows-out", "rows-changed", "cols-in", "cols-out", "cols-renamed", "values", "far", "twice", "alike", "total"];
    var ACTS = { show: "Show them", versions: "Earlier versions", rename: "Rename a column", kinds: "Column kinds", check: "Checks", once: "Remove duplicates", alike: "Make look-alikes one" };
    var FITS = { "rows-in": ["show"], "rows-out": ["versions"], "rows-changed": ["show", "versions"], "cols-in": ["kinds"], "cols-out": ["versions"], "cols-renamed": ["rename"], values: ["show", "check"], far: ["show", "check"], twice: ["show", "once", "check"], alike: ["show", "alike"], total: ["versions"] };
    function has(o, k) {
      return Object.prototype.hasOwnProperty.call(o, k);
    }
    function list(v) {
      return Array.isArray(v) ? v : [];
    }
    function tidy(t) {
      return t == null ? "" : String(t).replace(/\s+/g, " ").trim();
    }
    function whole2(n2, size, step) {
      for (var a = 0; a < n2; a += size) step(a, Math.min(n2, a + size));
      return Promise.resolve();
    }
    function table(d) {
      var ok = !!d && typeof d === "object" && Array.isArray(d.cols) && Array.isArray(d.rows);
      d = ok ? d : { cols: [], rows: [] };
      var L = d.labels || {};
      return { d: d, cols: d.cols, n: d.rows.length, head: d.cols.map(function(k) {
        return String(L[k] == null ? k : L[k]);
      }) };
    }
    function acts(f) {
      return f && has(FITS, f.kind) ? FITS[f.kind].filter(function(a) {
        return a === "show" ? Array.isArray(f.rows) && f.rows.length > 0 : a === "check" ? !!f.check : true;
      }) : [];
    }
    function compare(was, now, slices, o) {
      o = o || {};
      var run = typeof slices === "function" ? slices : whole2, V = ask.versions(), S = ask.sources(), F = ask.profile(), B = table(was), A = table(now);
      var D = { v: 1, first: !B.cols.length, rows: { was: B.n, now: A.n, in: 0, out: 0, changed: 0 }, by: "", finds: [] };
      if (D.first) return Promise.resolve(D);
      var M = V.match(B.head, A.head), pairs = M.heads, LB = S.labelled(B.head), LA = S.labelled(A.head), inB = {}, inA = {}, fb = [], fa = [], idP = -1, F0 = {};
      pairs.forEach(function(q) {
        inB[q[0]] = 1;
        inA[q[1]] = 1;
      });
      var given = function(side, key) {
        var pr = o.facts && o.facts[side];
        return pr && !pr.lean && pr.by && has(pr.by, key) ? pr.by[key] : null;
      };
      var words = function(T, j) {
        return S.cells(T.d, { from: j, to: j + 1, head: false })[0].map(tidy);
      };
      var says = function(T, j, first) {
        var w = words(T, j), out = first >= 0 && w[first] ? [w[first]] : [];
        for (var c = 0; c < w.length && out.length < SAYS; c++) if (c !== first && w[c]) out.push(w[c].slice(0, 60));
        return out;
      };
      var put = function(f) {
        f.acts = acts(f);
        F0[f.kind] = F0[f.kind] || [];
        F0[f.kind].push(f);
      };
      var held = function(c) {
        var m = /* @__PURE__ */ new Map();
        c.all.forEach(function(t) {
          m.set(t.name, t);
        });
        c.blank.forEach(function(t) {
          if (!m.has(t.name)) m.set(t.name, t);
        });
        return m;
      };
      var kw = new Array(B.n), kn = new Array(A.n), watch = [], id = null, twiceB = 0, twiceA = 0, rowsIn = [], rowsOut = [], rowsChanged = [], fresh = null, fromRow = null, groups = /* @__PURE__ */ new Map();
      var among = function(name) {
        var g = groups.get(name);
        if (!g) groups.set(name, g = { b: [], a: [] });
        return g;
      };
      var wordy = function(T, key) {
        return !!F.rows && F.rows(T, key, "words").length > 0;
      };
      return run(pairs.length, 1, function(a, b) {
        for (var p = a; p < b; p++) {
          var kb = B.cols[pairs[p][0]], ka = A.cols[pairs[p][1]];
          fb[p] = given("before", kb) || F.one(B.d, kb);
          fa[p] = given("after", ka) || F.one(A.d, ka);
        }
      }).then(function() {
        for (var p = 0; p < pairs.length && idP < 0; p++) if (F.id && fb[p].kind === "dim" && fa[p].kind === "dim" && F.id(fb[p]) && F.id(fa[p])) idP = p;
        var jobs = [];
        pairs.forEach(function(q, p2) {
          var cb = fb[p2], ca = fa[p2], at2 = q[1], key = A.cols[at2], w = { p: p2, at: at2, key: key, label: A.head[at2], flags: null, months: null, vals: [], like: [], rv: [], rl: [], rt: [] }, never;
          if (cb.kind === "month" && ca.kind === "month") {
            jobs.push(function() {
              var hadM = {};
              cb.months.forEach(function(m) {
                hadM[m[0]] = 1;
              });
              w.vals = ca.months.filter(function(m) {
                return !hadM[m[0]];
              }).map(function(m) {
                return { name: m[0], n: m[1] };
              });
              if (w.vals.length) {
                w.months = {};
                w.vals.forEach(function(t) {
                  w.months[t.name] = 1;
                });
                watch.push(w);
              }
            });
            return;
          }
          if (cb.kind !== "dim" || ca.kind !== "dim") return;
          jobs.push(function() {
            w.hb = held(cb);
            never = ca.all.filter(function(t) {
              return !w.hb.has(t.name);
            });
            w.names = list(A.d.dims && A.d.dims[key]);
            w.flags = new Uint8Array(w.names.length);
          });
          jobs.push(function() {
            if (!never.length || !F.alike) return;
            F.alike(cb.all.map(function(t) {
              return { name: t.name, n: t.n, ix: t.ix };
            }).concat(never.map(function(t) {
              return { name: t.name, n: t.n, ix: t.ix, nw: 1 };
            }))).forEach(function(g) {
              var known = g.filter(function(t) {
                return !t.nw;
              })[0];
              if (known) g.forEach(function(t) {
                if (t.nw) {
                  w.like.push({ name: t.name, like: known.name, n: t.n, ix: t.ix });
                  w.flags[t.ix] |= 2;
                }
              });
            });
          });
          jobs.push(function() {
            if (p2 === idP) {
              var ha = held(ca), nb = list(B.d.dims && B.d.dims[B.cols[q[0]]]);
              id = w;
              w.atB = q[0];
              w.gone = new Uint8Array(nb.length);
              w.rowOf = new Int32Array(nb.length).fill(-1);
              w.many = new Uint8Array(nb.length);
              w.group = new Int32Array(w.names.length).fill(-1);
              never.forEach(function(t) {
                w.flags[t.ix] |= 1;
              });
              cb.blank.forEach(function(t) {
                w.many[t.ix] = 2;
              });
              ca.blank.forEach(function(t) {
                w.flags[t.ix] |= 8;
              });
              cb.all.forEach(function(t) {
                var a = ha.get(t.name);
                if (!a) w.gone[t.ix] = 1;
                else if (t.n > 1 || a.n > 1) {
                  w.many[t.ix] = 1;
                  w.flags[a.ix] |= 8;
                  w.group[a.ix] = t.ix;
                }
              });
              w.twice = ca.all.filter(function(t) {
                var k = w.hb.get(t.name);
                return t.n > 1 && !(k && k.n > 1);
              });
              w.twice.forEach(function(t) {
                w.flags[t.ix] |= 4;
              });
            } else {
              w.vals = never.filter(function(t) {
                return !(w.flags[t.ix] & 2);
              });
              w.vals.forEach(function(t) {
                w.flags[t.ix] |= 1;
              });
            }
            if (p2 === idP || w.vals.length || w.like.length) watch.push(w);
          });
        });
        return run(jobs.length, 1, function(a, b) {
          for (var x = a; x < b; x++) jobs[x]();
        });
      }).then(function() {
        if (!pairs.length) return null;
        return run(B.n, RUN, function(a, b) {
          var ws = S.cells(B.d, { from: a, to: b, head: false }), i, v, m;
          for (i = a; i < b; i++) {
            kw[i] = V.rowKey(ws[i - a].map(tidy), 0, M);
            if (!id) continue;
            v = B.d.rows[i][id.atB];
            m = typeof v === "number" && v >= 0 && v < id.many.length ? id.many[v] : 2;
            if (m) among(m === 2 ? -1 : v).b.push(i);
            else if (id.gone[v]) rowsOut.push(i);
            else if (id.rowOf[v] < 0) id.rowOf[v] = i;
          }
        });
      }).then(function() {
        if (!pairs.length) return null;
        if (id) {
          fresh = new Uint8Array(A.n);
          fromRow = new Int32Array(A.n).fill(-1);
        }
        return run(A.n, RUN, function(a, b) {
          var ws = S.cells(A.d, { from: a, to: b, head: false }), j, k, x, w, v, r, f, t, i;
          for (j = a; j < b; j++) {
            k = kn[j] = V.rowKey(ws[j - a].map(tidy), 1, M);
            r = A.d.rows[j];
            for (x = 0; x < watch.length; x++) {
              w = watch[x];
              v = r[w.at];
              if (w.months) {
                if (typeof v === "string" && w.months[v]) w.rv.push(j);
                continue;
              }
              f = typeof v === "number" && v >= 0 && v < w.flags.length ? w.flags[v] : -1;
              if (w === id) {
                if (f < 0) {
                  among(-1).a.push(j);
                  continue;
                }
                if (f & 8) among(w.group[v]).a.push(j);
                else if (f & 1) {
                  fresh[j] = 1;
                  rowsIn.push(j);
                } else {
                  t = w.hb.get(w.names[v]);
                  i = t ? w.rowOf[t.ix] : -1;
                  if (i < 0) {
                    fresh[j] = 1;
                    rowsIn.push(j);
                  } else {
                    fromRow[j] = i;
                    if (kw[i] !== k) {
                      fresh[j] = 2;
                      rowsChanged.push(j);
                    }
                  }
                }
                if (f & 4) w.rt.push(j);
              } else if (f > 0 && f & 1) w.rv.push(j);
              if (f > 0 && f & 2) w.rl.push(j);
            }
          }
        });
      }).then(function() {
        var up = function(x, y) {
          return x - y;
        };
        if (!pairs.length) {
          D.rows.in = A.n;
          D.rows.out = B.n;
          rowsIn = null;
          rowsOut = null;
          rowsChanged = null;
          return;
        }
        if (id) {
          groups.forEach(function(g, name) {
            var by = /* @__PURE__ */ new Map(), left = [], rest = [], x;
            g.b.forEach(function(i) {
              var q = by.get(kw[i]);
              if (q) q.l.push(i);
              else by.set(kw[i], { l: [i], at: 0 });
            });
            g.a.forEach(function(j2) {
              var q = by.get(kn[j2]);
              if (q && q.at < q.l.length) fromRow[j2] = q.l[q.at++];
              else left.push(j2);
            });
            by.forEach(function(q) {
              for (var y = q.at; y < q.l.length; y++) rest.push(q.l[y]);
            });
            rest.sort(up);
            for (x = 0; x < left.length; x++) {
              if (name >= 0 && x < rest.length) {
                fromRow[left[x]] = rest[x];
                fresh[left[x]] = 2;
                rowsChanged.push(left[x]);
              } else {
                fresh[left[x]] = 1;
                rowsIn.push(left[x]);
              }
            }
            for (x = name >= 0 ? left.length : 0; x < rest.length; x++) rowsOut.push(rest[x]);
          });
          if (groups.size) {
            rowsIn.sort(up);
            rowsOut.sort(up);
            rowsChanged.sort(up);
          }
          D.by = id.key;
          D.rows.in = rowsIn.length;
          D.rows.out = rowsOut.length;
          D.rows.changed = rowsChanged.length;
          return;
        }
        var split = function(t) {
          return t.split("");
        }, e = V.changed(kw, kn, function(i, j2) {
          var x = split(kw[i]), y = split(kn[j2]), n2 = 0;
          for (var c = 0; c < x.length; c++) if (x[c] !== y[c]) n2++;
          return n2;
        }, M), j;
        D.rows.in = e.in.rows;
        D.rows.out = e.out.rows;
        fresh = new Uint8Array(A.n);
        fromRow = new Int32Array(A.n).fill(-1);
        for (j = 0; j < kn.length; j++) {
          fromRow[j] = e.rows.from[j];
          if (fromRow[j] < 0) {
            fresh[j] = 1;
            rowsIn.push(j);
          }
        }
        rowsOut = Array.prototype.slice.call(e.rows.gone).sort(up);
        rowsChanged = Array.prototype.slice.call(e.rows.near).sort(up);
        rowsChanged.forEach(function(j2) {
          fresh[j2] = 2;
        });
        D.rows.changed = rowsChanged.length;
      }).then(function() {
        var twice = ask.twice();
        if (id || !pairs.length || !twice) return null;
        return run(2, 1, function(a, b) {
          for (var x = a; x < b; x++) {
            if (x) twiceA = twice(A.d.rows);
            else twiceB = twice(B.d.rows);
          }
        });
      }).then(function() {
        var figs = [];
        pairs.forEach(function(q, p) {
          if ((fa[p].kind === "sum" || fa[p].kind === "avg") && fb[p].kind === fa[p].kind) figs.push(p);
        });
        return run(figs.length, 1, function(a, b) {
          for (var x = a; x < b; x++) {
            var p = figs[x], at2 = pairs[p][1], atB = pairs[p][0], key = A.cols[at2], ca = fa[p], cb = fb[p], m = F.more ? F.more(A.d, key, ca) : null, news = [];
            if (m && m.far && m.far.n) {
              F.rows(A.d, key, "far", m).forEach(function(j) {
                if (fresh[j] === 1 || fromRow[j] >= 0 && B.d.rows[fromRow[j]][atB] !== A.d.rows[j][at2]) news.push(j);
              });
              if (news.length) put({
                kind: "far",
                key: key,
                label: A.head[at2],
                n: news.length,
                low: m.far.low,
                high: m.far.high,
                rows: news,
                check: "between:" + key,
                examples: news.slice(0, EX).map(function(j) {
                  return { row: j, v: A.d.rows[j][at2], says: says(A, j, id ? id.at : -1) };
                })
              });
            }
            if (ca.kind === "sum" && B.n && ca.sum !== null && cb.sum !== null && ca.sum !== cb.sum && !wordy(A.d, key) && !wordy(B.d, B.cols[atB])) {
              var share = cb.sum ? (ca.sum - cb.sum) / Math.abs(cb.sum) : null, more = (A.n - B.n) / B.n;
              if (share === null || ca.sum < 0 !== cb.sum < 0 || Math.abs(share - more) > MOVED) put({ kind: "total", key: key, label: A.head[at2], n: 1, was: cb.sum, now: ca.sum, had: B.n, has: A.n, examples: [] });
            }
          }
        });
      }).then(function() {
        var row = function(T, first) {
          return function(j) {
            return { row: j, says: says(T, j, first) };
          };
        }, top = function(l) {
          return l.slice(0, EX).map(function(t) {
            return { name: t.name, n: t.n };
          });
        }, sum = function(l) {
          return l.reduce(function(n2, t) {
            return n2 + t.n;
          }, 0);
        };
        if (D.rows.in) put({ kind: "rows-in", n: D.rows.in, rows: rowsIn, examples: rowsIn ? rowsIn.slice(0, EX).map(row(A, id ? id.at : -1)) : [] });
        if (D.rows.out) put({ kind: "rows-out", n: D.rows.out, rows: rowsOut, examples: rowsOut ? rowsOut.slice(0, EX).map(row(B, id ? id.atB : -1)) : [] });
        if (D.rows.changed) put({ kind: "rows-changed", n: D.rows.changed, rows: rowsChanged, examples: rowsChanged.slice(0, EX).map(row(A, id ? id.at : -1)) });
        var cin = [], cout = [], ren = [];
        A.cols.forEach(function(k, j) {
          if (!inA[j]) cin.push({ key: k, label: A.head[j] });
        });
        B.cols.forEach(function(k, i) {
          if (!inB[i]) cout.push({ key: k, label: B.head[i] });
        });
        pairs.forEach(function(q) {
          if (LB[q[0]] !== LA[q[1]]) ren.push({ key: A.cols[q[1]], was: B.head[q[0]], now: A.head[q[1]] });
        });
        if (cin.length) put({ kind: "cols-in", n: cin.length, cols: cin.map(function(c) {
          return c.key;
        }), examples: cin.slice(0, EX) });
        if (cout.length) put({ kind: "cols-out", n: cout.length, cols: cout.map(function(c) {
          return c.key;
        }), examples: cout.slice(0, EX) });
        if (ren.length) put({ kind: "cols-renamed", n: ren.length, examples: ren.slice(0, EX) });
        watch.forEach(function(w) {
          if (w.vals.length) {
            var f = { kind: "values", key: w.key, label: w.label, n: w.vals.length, of: sum(w.vals), rows: w.rv, examples: top(w.vals) };
            if (w.months) f.month = 1;
            else f.check = "list:" + w.key;
            put(f);
          }
          if (w === id && w.twice.length) put({ kind: "twice", key: w.key, label: w.label, n: w.twice.length, of: sum(w.twice), rows: w.rt, check: "unique:" + w.key, examples: top(w.twice) });
          if (w.like.length) put({ kind: "alike", key: w.key, label: w.label, n: w.like.length, of: sum(w.like), rows: w.rl, examples: w.like.slice(0, EX).map(function(t) {
            return { name: t.name, like: t.like, n: t.n };
          }) });
        });
        if (twiceA > twiceB) put({ kind: "twice", n: twiceA, was: twiceB, rows: null, examples: [] });
        KINDS2.forEach(function(k) {
          if (F0[k]) D.finds = D.finds.concat(F0[k]);
        });
        return D;
      });
    }
    return { KINDS: KINDS2, ACTS: ACTS, MOVED: MOVED, compare: compare, acts: acts };
  }

  // packages/ground-values/src/newer-kept-comparison-cleaned.ts
  function keptComparison(ask) {
    var EX = 3, MOST = 80, SAYS = 4;
    function list(v) {
      return Array.isArray(v) ? v : [];
    }
    function tidy(t) {
      return t == null ? "" : String(t).replace(/\s+/g, " ").trim();
    }
    function text(v, n2) {
      return typeof v === "string" || typeof v === "number" ? tidy(v).slice(0, n2).trim() : "";
    }
    function int2(v) {
      return typeof v === "number" && isFinite(v) && v > 0 ? Math.floor(v) : 0;
    }
    function num(v) {
      return typeof v === "number" && isFinite(v) ? v : null;
    }
    function example(kind, f, e) {
      if (!e || typeof e !== "object") return null;
      var o = {}, s;
      if (kind === "cols-in" || kind === "cols-out") {
        o.key = text(e.key, 40);
        o.label = text(e.label, 60);
        return o.key ? o : null;
      }
      if (kind === "cols-renamed") {
        o.key = text(e.key, 40);
        o.was = text(e.was, 60);
        o.now = text(e.now, 60);
        return o.key ? o : null;
      }
      if (kind === "values" || kind === "alike" || kind === "twice" && f.key) {
        o.name = text(e.name, 120);
        if (kind === "alike") o.like = text(e.like, 120);
        o.n = int2(e.n);
        return o.name && o.n ? o : null;
      }
      o.row = int2(e.row);
      if (kind === "far") {
        o.v = num(e.v);
        if (o.v === null) return null;
      }
      s = list(e.says).map(function(t) {
        return text(t, 60);
      }).filter(Boolean).slice(0, SAYS);
      o.says = s;
      return o;
    }
    function clean(v) {
      if (!v || typeof v !== "object" || Array.isArray(v) || v.v !== 1 || !Array.isArray(v.finds)) return null;
      var r = v.rows && typeof v.rows === "object" ? v.rows : {}, out = { v: 1, rows: { was: int2(r.was), now: int2(r.now), in: int2(r.in), out: int2(r.out), changed: int2(r.changed) }, by: text(v.by, 40), finds: [] };
      if (v.first === true) out.first = true;
      v.finds.forEach(function(f) {
        if (!f || typeof f !== "object" || ask.KINDS.indexOf(f.kind) < 0 || !int2(f.n) || out.finds.length >= MOST) return;
        var o = { kind: f.kind, n: int2(f.n) }, col = f.kind === "values" || f.kind === "far" || f.kind === "alike" || f.kind === "total" || f.kind === "twice" && text(f.key, 40);
        if (col) {
          o.key = text(f.key, 40);
          o.label = text(f.label, 60);
          if (!o.key) return;
        }
        if (f.kind === "values" || f.kind === "alike" || f.kind === "twice" && col) o.of = int2(f.of);
        if (f.kind === "values" && f.month === 1) o.month = 1;
        if (f.kind === "twice" && !col) o.was = int2(f.was);
        if (f.kind === "far") {
          o.low = num(f.low);
          o.high = num(f.high);
          if (o.low === null || o.high === null) return;
        }
        if (f.kind === "total") {
          o.was = num(f.was);
          o.now = num(f.now);
          o.had = int2(f.had);
          o.has = int2(f.has);
          if (o.was === null || o.now === null) return;
        }
        if (typeof f.check === "string" && /^(list|between|unique):/.test(f.check) && f.check.slice(f.check.indexOf(":") + 1) === o.key) o.check = f.check;
        o.examples = list(f.examples).slice(0, EX).map(function(e) {
          return example(f.kind, o, e);
        }).filter(Boolean);
        out.finds.push(o);
      });
      out.finds.sort(function(a, b) {
        return ask.KINDS.indexOf(a.kind) - ask.KINDS.indexOf(b.kind);
      });
      return out;
    }
    function keep(d) {
      return clean(d);
    }
    return { clean: clean, keep: keep };
  }

  // packages/ground-words/src/newer-sentences-three-languages.ts
  var KINDS = ["rows-in", "rows-out", "rows-changed", "cols-in", "cols-out", "cols-renamed", "values", "far", "twice", "alike", "total"];
  var NEWER_WORDS = [
    [" new row", " nouvelle ligne", " fila nueva"],
    [" new rows", " nouvelles lignes", " filas nuevas"],
    [" row is gone", " ligne a disparu", " fila ya no est\xE1"],
    [" rows are gone", " lignes ont disparu", " filas ya no est\xE1n"],
    [" row reads otherwise", " ligne se lit autrement", " fila se lee de otro modo"],
    [" rows read otherwise", " lignes se lisent autrement", " filas se leen de otro modo"],
    [" new column", " nouvelle colonne", " columna nueva"],
    [" new columns", " nouvelles colonnes", " columnas nuevas"],
    [" column is gone", " colonne a disparu", " columna ya no est\xE1"],
    [" columns are gone", " colonnes ont disparu", " columnas ya no est\xE1n"],
    [" column has a new name", " colonne a un nouveau nom", " columna tiene otro nombre"],
    [" columns have a new name", " colonnes ont un nouveau nom", " columnas tienen otro nombre"],
    [" value never seen before", " valeur jamais vue", " valor nunca visto"],
    [" values never seen before", " valeurs jamais vues", " valores nunca vistos"],
    [" figure far off", " chiffre tr\xE8s \xE9loign\xE9", " cifra muy alejada"],
    [" figures far off", " chiffres tr\xE8s \xE9loign\xE9s", " cifras muy alejadas"],
    [" value stands more than once now", " valeur figure maintenant plus d\u2019une fois", " valor aparece ahora m\xE1s de una vez"],
    [" values stand more than once now", " valeurs figurent maintenant plus d\u2019une fois", " valores aparecen ahora m\xE1s de una vez"],
    [" row stands a second time, word for word", " ligne figure une seconde fois, mot pour mot", " fila aparece una segunda vez, palabra por palabra"],
    [" rows stand a second time, word for word", " lignes figurent une seconde fois, mot pour mot", " filas aparecen una segunda vez, palabra por palabra"],
    [" new value looks like one already there", " nouvelle valeur ressemble \xE0 une valeur d\xE9j\xE0 pr\xE9sente", " valor nuevo se parece a uno que ya est\xE1"],
    [" new values look like one already there", " nouvelles valeurs ressemblent \xE0 une valeur d\xE9j\xE0 pr\xE9sente", " valores nuevos se parecen a uno que ya est\xE1"],
    ["the total moved from ", "le total est pass\xE9 de ", "el total pas\xF3 de "],
    [" to ", " \xE0 ", " a "],
    [": ", " : ", ": "],
    [", ", ", ", ", "],
    ["On ", "Sur ", "En "],
    [" row", " ligne", " fila"],
    [" rows", " lignes", " filas"],
    ["Outside ", "Hors de ", "Fuera de "],
    [" before", " avant", " antes"],
    ["The rows went from ", "Les lignes sont pass\xE9es de ", "Las filas pasaron de "],
    ["Nothing changed since the last file.", "Rien n\u2019a chang\xE9 depuis le dernier fichier.", "Nada ha cambiado desde el \xFAltimo archivo."],
    ["The first file: there is none before it to compare with.", "Le premier fichier : aucun avant lui \xE0 comparer.", "El primer archivo: no hay ninguno anterior con el que comparar."],
    ["Show them", "Les afficher", "Mostrarlos"],
    ["Earlier versions", "Versions ant\xE9rieures", "Versiones anteriores"],
    ["Rename a column", "Renommer une colonne", "Cambiar el nombre de una columna"],
    ["Column kinds", "Natures des colonnes", "Tipos de columna"],
    ["Checks", "Contr\xF4les", "Comprobaciones"],
    ["Remove duplicates", "Supprimer les doublons", "Quitar duplicados"],
    ["Make look-alikes one", "R\xE9unir les semblables", "Unir los parecidos"]
  ];
  var ONE = {
    "rows-in": [" new row", " new rows"],
    "rows-out": [" row is gone", " rows are gone"],
    "rows-changed": [" row reads otherwise", " rows read otherwise"],
    "cols-in": [" new column", " new columns"],
    "cols-out": [" column is gone", " columns are gone"],
    "cols-renamed": [" column has a new name", " columns have a new name"],
    values: [" value never seen before", " values never seen before"],
    far: [" figure far off", " figures far off"],
    twice: [" value stands more than once now", " values stand more than once now"],
    rows2: [" row stands a second time, word for word", " rows stand a second time, word for word"],
    alike: [" new value looks like one already there", " new values look like one already there"]
  };
  function ways(o) {
    o = o || {};
    var str = function(v) { return String(v) };
    return { count: typeof o.count === "function" ? o.count : str, figure: typeof o.figure === "function" ? o.figure : function(_, v) { return String(v) } };
  }
  function newerSay(f, o) {
    if (!f || KINDS.indexOf(f.kind) < 0) return null;
    var w = ways(o), own = function(t) { return ({ own: String(t) }) }, n2 = own(w.count(f.n)), many = function(k) { return ONE[k][f.n === 1 ? 0 : 1] };
    var fig = function(v) { return own(w.figure(f.key, v)) }, out = { text: [], sub: [] };
    if (f.kind === "total") {
      out.text = [own(f.label), ": ", "the total moved from ", fig(f.was), " to ", fig(f.now)];
      if (f.had !== f.has) out.sub = ["The rows went from ", own(w.count(f.had)), " to ", own(w.count(f.has))];
      return out;
    }
    if (f.kind === "twice" && !f.key) {
      out.text = [n2, many("rows2")];
      if (f.was) out.sub = [own(w.count(f.was)), " before"];
      return out;
    }
    out.text = f.key ? [own(f.label), ": ", n2, many(f.kind)] : [n2, many(f.kind)];
    if (f.kind === "far") out.sub = ["Outside ", fig(f.low), " to ", fig(f.high)];
    else if ((f.kind === "values" || f.kind === "twice" || f.kind === "alike") && f.of) out.sub = ["On ", own(w.count(f.of)), f.of === 1 ? " row" : " rows"];
    return out;
  }
  function newerLine(d, o) {
    if (!d || d.first) return ["The first file: there is none before it to compare with."];
    var out = [];
    (Array.isArray(d.finds) ? d.finds : []).forEach(function(f) {
      var s = newerSay(f, o);
      if (!s) return;
      if (out.length) out.push(", ");
      out = out.concat(s.text);
    });
    return out.length ? out : ["Nothing changed since the last file."];
  }

  // apps/bridge/src/carried/newer-sentences-three-languages.ts
  var names = {
    cutNewerSentencesThreeLanguages: { keptComparison: keptComparison, newerRules: newerRules, NEWER_WORDS: NEWER_WORDS, newerLine: newerLine, newerSay: newerSay }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/newer-sentences-three-languages.ts", "carried": ["cutNewerSentencesThreeLanguages"], "dropped": [], "where": [] });
})();
