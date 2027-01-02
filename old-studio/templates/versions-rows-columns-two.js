// Made by tools/bridge.mjs from apps/bridge/src/carried/versions-rows-columns-two.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/versions-rows-columns-two.ts
  function matchHeads(was, now, labelled) {
    var L = labelled, a = L(was.map(String)), b = L(now.map(String)), at = {}, used = {}, m = { heads: [], cols: { in: 0, out: 0 }, renamed: 0 };
    a.forEach(function(t, i) {
      at[t] = i;
    });
    var left = [];
    b.forEach(function(t, j) {
      if (at[t] !== void 0) {
        m.heads.push([at[t], j]);
        used[at[t]] = 1;
      } else left.push(j);
    });
    var gone = a.map(function(t, i) {
      return i;
    }).filter(function(i) {
      return !used[i];
    });
    left = left.filter(function(j) {
      var k = gone.indexOf(j);
      if (k < 0 || a.length !== b.length) return true;
      gone.splice(k, 1);
      m.heads.push([j, j]);
      m.renamed++;
      return false;
    });
    m.cols = { in: left.length, out: gone.length };
    m.heads.sort(function(x, y) {
      return x[1] - y[1];
    });
    return m;
  }
  function rowKey(row, side, M, fx) {
    var t = "";
    for (var i = 0; i < M.heads.length; i++) {
      var c = M.heads[i][side], f = fx ? fx(c) : "";
      t += (f === null ? "" : f ? "" + f : row[c] == null ? "" : row[c]) + "";
    }
    return t;
  }
  function inOrder(seq) {
    var top = [], back = new Array(seq.length), i, lo, hi, mid, out = [];
    for (i = 0; i < seq.length; i++) {
      lo = 0;
      hi = top.length;
      while (lo < hi) {
        mid = lo + hi >> 1;
        if (seq[top[mid]] < seq[i]) lo = mid + 1;
        else hi = mid;
      }
      back[i] = lo ? top[lo - 1] : -1;
      top[lo] = i;
    }
    for (i = top.length ? top[top.length - 1] : -1; i >= 0; i = back[i]) out.push(i);
    return out.reverse();
  }
  function ownFormula(t, r, whole2) {
    return whole2 ? String(t).replace(/(\$?[A-Za-z]{1,3})(\$?)(\d+)/g, function(m, c, d, n) {
      return c + (d ? d + n : "[" + (n - 1 - r) + "]");
    }) : "=";
  }
  function sortedWay(n, get) {
    var up = true, down = true, a = null, num = function(x2) {
      var t = String(x2).replace(/[\s,$€£%]/g, "");
      return t !== "" && isFinite(t) ? +t : null;
    };
    for (var i = 0; i < n && (up || down); i++) {
      var b = get(i);
      if (b == null || b === "") continue;
      if (a !== null) {
        var x = num(a), y = num(b), d = x !== null && y !== null ? x - y : String(a).localeCompare(String(b), void 0, { numeric: true, sensitivity: "base" });
        if (d > 0) up = false;
        if (d < 0) down = false;
      }
      a = b;
    }
    return up === down ? 0 : up ? 1 : -1;
  }
  function changedRows(kw, kn, cell, M) {
    var out = { cells: M.renamed, sorted: false, moved: 0, in: { rows: 0, cols: M.cols.in }, out: { rows: 0, cols: M.cols.out } }, n = Math.min(kw.length, kn.length), top = 0, end = 0, by = /* @__PURE__ */ new Map(), i, j;
    while (top < n && kw[top] === kn[top]) top++;
    while (end < n - top && kw[kw.length - 1 - end] === kn[kn.length - 1 - end]) end++;
    for (i = kw.length - end - 1; i >= top; i--) {
      var l = by.get(kw[i]);
      if (l) l.push(i);
      else by.set(kw[i], [i]);
    }
    var got = [], used = {};
    for (j = top; j < kn.length - end; j++) {
      var q = by.get(kn[j]);
      if (q && q.length) {
        i = q.pop();
        got.push([i, j]);
        used[i] = 1;
      } else got.push([-1, j]);
    }
    var stood = got.filter(function(x) {
      return x[0] >= 0;
    }), kept = inOrder(stood.map(function(x) {
      return x[0];
    })), U = [], V = got.filter(function(x) {
      return x[0] < 0;
    }).map(function(x) {
      return x[1];
    });
    for (i = top; i < kw.length - end; i++) if (!used[i]) U.push(i);
    out.moved = stood.length - kept.length;
    var still = {}, from = new Int32Array(kn.length).fill(-1), near = [];
    kept.forEach(function(x) {
      still[x] = 1;
    });
    for (j = 0; j < kn.length; j++) if (j < top) from[j] = j;
    else if (j >= kn.length - end) from[j] = j + kw.length - kn.length;
    stood.forEach(function(x) {
      from[x[1]] = x[0];
    });
    var few = U.length * V.length <= 4e4, all = M.heads.length, u0 = 0;
    V.forEach(function(j2) {
      if (u0 >= U.length) {
        out.in.rows++;
        return;
      }
      var best = u0, d = cell(U[u0], j2);
      if (few) for (var k = 1; k < U.length && d > 1; k++) {
        var e = cell(U[k], j2);
        if (e < d) {
          d = e;
          best = k;
        }
      }
      if (d >= all && all > 1) {
        out.in.rows++;
        return;
      }
      out.cells += d;
      near.push(j2);
      from[j2] = U[best];
      if (few) U.splice(best, 1);
      else u0++;
    });
    if (u0) U = U.slice(u0);
    out.out.rows = U.length;
    out.rows = { from: from, near: near, gone: U, moved: stood.filter(function(x, i2) {
      return !still[i2];
    }).map(function(x) {
      return x[1];
    }) };
    return out;
  }
  function face(d) {
    var s = d.sheet || {}, o = {};
    Object.keys(s).forEach(function(k) {
      var v = s[k];
      if (k === "v" || k === "n" || k === "m" || v == null || Array.isArray(v) && (!v.length || k === "cw" && !v.some(Boolean)) || typeof v === "object" && !Object.keys(v).length) return;
      o[k] = Array.isArray(v) && k !== "cw" && k !== "at" && k !== "tw" ? v.map(function(x) {
        return JSON.stringify(x);
      }).sort() : v;
    });
    if (o.at && o.at.every(function(x, i) {
      return x === i;
    })) delete o.at;
    var ks = Object.keys(o).sort(), l = d.look && Object.keys(d.look).length ? d.look : null;
    return JSON.stringify([ks.map(function(k) {
      return [k, o[k]];
    }), l, d.checks || null, d.kinds ? Object.keys(d.kinds).sort().map(function(k) {
      return [k, d.kinds[k]];
    }) : null]);
  }
  function alikeFaces(a, b) {
    return face(a) === face(b);
  }

  // packages/ground-keeping/src/versions-earlier-kept.ts
  function earlierVersions(ask) {
    var DAYS = 30, DAY = 864e5, NEAR = 2e3, WAS = "was:";
    function two(n) {
      return (n < 10 ? "0" : "") + n;
    }
    function named(d) {
      return !d ? "" : d.year + "-" + two(d.month + 1) + "-" + two(d.date);
    }
    function dayOf(t) {
      return named(ask.day(t, 0));
    }
    function before(now, n) {
      return named(ask.day(now, n));
    }
    function keep(list2, now) {
      var last = {}, near = before(now, 1), out = { keep: [], drop: [] }, t = ask.time(now);
      list2.forEach(function(v) {
        var d = dayOf(v.at);
        if (!last[d] || last[d].at <= v.at) last[d] = v;
      });
      list2.forEach(function(v) {
        var on = dayOf(v.left) >= near || last[dayOf(v.at)] === v && dayOf(v.left) > dayOf(v.at) && t - ask.read(v.left) <= DAYS * DAY;
        out[on ? "keep" : "drop"].push(v);
      });
      return out;
    }
    function oldest(all, n) {
      var l = [];
      Object.keys(all).forEach(function(k) {
        all[k].slice(0, -1).forEach(function(v) {
          l.push([k, v.id, v.left]);
        });
      });
      return l.sort(function(a, b) {
        return a[2] < b[2] ? -1 : a[2] > b[2] ? 1 : 0;
      }).slice(0, n).map(function(x) {
        return [x[0], x[1]];
      });
    }
    function marks(head) {
      var d = head && head.data, out = [], cut = function(v) {
        return !!v && typeof v === "object" && !Array.isArray(v) && v.n >= 0 && v.parts >= 0;
      }, put2 = function(k, v) {
        if (cut(v)) out.push([k, v]);
      };
      if (!d || typeof d !== "object" || !cut(d.rows)) return out;
      put2("rows", d.rows);
      if (d.dims && !Array.isArray(d.dims)) Object.keys(d.dims).forEach(function(g) {
        put2("dims/" + g, d.dims[g]);
      });
      put2("typed", d.typed);
      if (d.sheet && typeof d.sheet === "object") {
        put2("sheet", d.sheet.rows);
        ask.sources().SHEET_LISTS.forEach(function(j) {
          put2("sheet/" + j, d.sheet[j]);
        });
      }
      ask.sources().MAPS.forEach(function(m) {
        if (d[m] && typeof d[m] === "object") Object.keys(d[m]).forEach(function(g) {
          put2(m + "/" + g, d[m][g]);
        });
      });
      return out;
    }
    function same(a, b) {
      if (a === b) return true;
      if (a == null || b == null || typeof a !== "object" || typeof b !== "object") return a !== a && b !== b;
      var i, k;
      if (Array.isArray(a)) {
        if (!Array.isArray(b) || a.length !== b.length) return false;
        for (i = 0; i < a.length; i++) if (a[i] !== b[i] && !same(a[i], b[i])) return false;
        return true;
      }
      if (Array.isArray(b)) return false;
      k = Object.keys(a);
      if (k.length !== Object.keys(b).length) return false;
      for (i = 0; i < k.length; i++) if (!Object.prototype.hasOwnProperty.call(b, k[i]) || !same(a[k[i]], b[k[i]])) return false;
      return true;
    }
    function recut(old, list2, per) {
      var out = [], end = 0, from = 0, shift = 0, more = list2.length - old.reduce(function(n, p) {
        return n + p.length;
      }, 0);
      var fits = function(p, at) {
        if (at < end || at + p.length > list2.length) return false;
        for (var i2 = 0; i2 < p.length; i2++) if (p[i2] !== list2[at + i2] && !same(p[i2], list2[at + i2])) return false;
        return true;
      };
      var near = function(p, at) {
        for (var k = 1, n = 0; k <= NEAR && n < 4; k++) for (var q = -1; q < 2; q += 2) {
          var x2 = at + q * k;
          if (x2 < end || x2 + p.length > list2.length || !same(p[0], list2[x2]) || !same(p[p.length - 1], list2[x2 + p.length - 1])) continue;
          n++;
          if (fits(p, x2)) return x2;
        }
        return void 0;
      };
      var fill = function(to) {
        while (end < to) {
          var n = to - end <= per * (old.length ? 1.5 : 1) ? to - end : Math.min(per, to - end);
          out.push({ from: -1, rows: list2.slice(end, end + n) });
          end += n;
        }
      };
      old.forEach(function(p, j) {
        var s = from;
        from += p.length;
        if (!p.length) return;
        var at = [s + shift, s, s + more].filter(function(x2) {
          return fits(p, x2);
        })[0];
        if (at === void 0) at = near(p, s + shift);
        if (at === void 0) return;
        fill(at);
        shift = at - s;
        out.push({ from: j, rows: p });
        end = at + p.length;
      });
      fill(list2.length);
      for (var i = 0; i < out.length; i++) {
        var x = out[i], a = out[i - 1], b = out[i + 1], ja = a ? a.from : -1, jb = b ? b.from : old.length;
        if (x.from >= 0 || a && ja < 0 || jb < 0 || jb !== ja + 1) continue;
        var by = a || b;
        if (!by || by.rows.length + x.rows.length > per * 1.5) continue;
        x.rows = a ? a.rows.concat(x.rows) : x.rows.concat(b.rows);
        out.splice(a ? i - 1 : i + 1, 1);
        if (a) i--;
      }
      return out;
    }
    function plan(names2, from, name) {
      var stays = {}, out = { names: [], put: [], gone: [] };
      from.forEach(function(j, i) {
        if (j < 0) {
          out.names.push(name());
          out.put.push(i);
          return;
        }
        out.names.push(names2[j]);
        stays[j] = 1;
        if (j !== i) out.put.push(i);
      });
      names2.forEach(function(n, j) {
        if (!stays[j]) out.gone.push(j);
      });
      return out;
    }
    function lines(tabs, now) {
      var near = before(now, 1), all = [], had = {}, seen = {}, day = {}, many = tabs.length > 1;
      tabs.forEach(function(t) {
        t.was.map(function(v) {
          return { id: v.id, at: v.at, made: v.made, rows: v.rows };
        }).concat([{ id: "", at: t.now.at, made: t.now.made, rows: t.now.rows }]).forEach(function(v) {
          all.push({ at: v.at, made: v.made, rows: v.rows, tab: t.id, v: v.id });
        });
      });
      all.sort(function(a, b) {
        return a.at < b.at ? 1 : a.at > b.at ? -1 : 0;
      });
      var out = [];
      all.forEach(function(x) {
        if (had[x.at]) return;
        var set = x.made && x.made.set || all.some(function(y) {
          return y !== x && y.at === x.at;
        }), of = {}, on = true, miss = [];
        if (x.made && x.made.set) {
          if (seen[set]) return;
          seen[set] = 1;
        }
        had[x.at] = 1;
        tabs.forEach(function(t) {
          var got = t.id === x.tab ? { id: x.v } : null;
          if (!got) {
            if (t.now.at <= x.at) got = { id: "" };
            else t.was.forEach(function(v) {
              if (v.at <= x.at) got = { id: v.id };
            });
          }
          if (!got) {
            if (t.since && t.since <= x.at) miss.push(t.id);
            return;
          }
          of[t.id] = got.id;
          if (got.id) on = false;
        });
        if (out.length && on) return;
        if (dayOf(x.at) < near) {
          if (day[dayOf(x.at)]) return;
          day[dayOf(x.at)] = 1;
        }
        var m = x.made;
        if (m && m.set && m.k === "newer") m = Object.assign({}, m, { rows: all.reduce(function(n, y) {
          return n + (y.made && y.made.set === m.set ? y.made.rows : 0);
        }, 0) });
        var tab = many && !set ? x.tab : "", rows = x.rows;
        if (m && m.set && m.k === "read") all.some(function(y) {
          if (!y.made || y.made.set !== m.set || y.made.k === "read") return false;
          m = y.made;
          rows = y.rows;
          tab = many ? y.tab : "";
          return true;
        });
        out.push({ at: x.at, made: m, rows: rows, tab: tab, on: on, of: of, miss: miss });
      });
      return out;
    }
    function days(l) {
      var out = [];
      l.forEach(function(x) {
        var d = dayOf(x.at), z = out[out.length - 1];
        if (z && z.day === d) z.lines.push(x);
        else out.push({ day: d, lines: [x] });
      });
      return out;
    }
    var N = 0;
    function fresh() {
      return ask.now().toString(36) + (N++).toString(36) + ask.chance().toString(36).slice(2, 7);
    }
    function namesOf(head) {
      var r = head && head.data && head.data.rows;
      return r && !Array.isArray(r) && Array.isArray(r.names) ? r.names : null;
    }
    function tidy(st, T, kind, list2, going) {
      var need = {}, k = WAS + kind;
      list2.forEach(function(v) {
        v.names.forEach(function(n) {
          need[n] = 1;
        });
      });
      going.forEach(function(v) {
        st["delete"](k + "~" + v.id + T.tail);
        v.names.forEach(function(n) {
          if (!need[n]) st["delete"](k + "#" + n + T.tail);
        });
      });
      if (list2.length) st.put(list2, k + T.tail);
      else st["delete"](k + T.tail);
      return need;
    }
    function bare(head) {
      var o = Object.assign({}, head, { when: 0, made: 0, tile: 0, health: 0 }), d = o.data = Object.assign({}, head.data);
      if (d.rows && !Array.isArray(d.rows)) d.rows = d.rows.n;
      d.source = Object.assign({}, d.source, { edits: 0 });
      return JSON.stringify(o);
    }
    function put(st, T, kind, record, o, then) {
      var S = ask.sources(), c = T.cut(kind, record), of = S.bulk(record), k = WAS + kind, m1 = marks(c.head), q = st.get(T.key(kind)), qi = st.get(k + T.tail), now = ask.written();
      qi.onsuccess = function() {
        var was = q.result || null, list2 = (qi.result || []).slice(), m0 = marks(was), need = m0.reduce(function(n, x) {
          return n + x[1].parts;
        }, 0), names0 = namesOf(was), rec = o.was, hm = rec && rec.data && Array.isArray(rec.data.rows) ? T.held(rec.data.rows) : "";
        if (!names0) for (names0 = []; names0.length < need; ) names0.push(fresh());
        var sizes = need && was.data.rows.cuts, old = null, l0 = need && hm && hm === T.mark(was) ? S.bulk(rec) : null;
        if (l0 && l0.length === m0.length) {
          if (!sizes) old = T.cut(kind, rec).parts;
          else {
            old = [];
            l0.forEach(function(l, i) {
              var o2 = 0;
              sizes[i].forEach(function(n) {
                old.push(l.slice(o2, o2 + n));
                o2 += n;
              });
            });
          }
          if (old.length !== need) old = null;
        }
        if (old || !need) {
          go(old || []);
          return;
        }
        old = [];
        names0.forEach(function(x, i) {
          var g = st.get(kind + "#" + i + T.tail);
          g.onsuccess = function() {
            T.did("partGet");
            old[i] = g.result || [];
            if (!--need) go(old);
          };
        });
        function go(old2) {
          var at0 = {}, n0 = 0, n1 = 0, parts = [], from = [], cuts = [];
          m0.forEach(function(x) {
            at0[x[0]] = [n0, x[1].parts];
            n0 += x[1].parts;
          });
          m1.forEach(function(x, i) {
            var even = c.parts.slice(n1, n1 += x[1].parts), a = at0[x[0]], l = recut(a ? old2.slice(a[0], a[0] + a[1]) : [], of[i], even[0].length);
            if (l.length > even.length * 2 + 2) l = even.map(function(q2) {
              return { from: -1, rows: q2 };
            });
            x[1].parts = l.length;
            cuts.push(l.map(function(q2) {
              return q2.rows.length;
            }));
            l.forEach(function(q2) {
              parts.push(q2.rows);
              from.push(q2.from < 0 ? -1 : a[0] + q2.from);
            });
          });
          var p = plan(names0, from, fresh), touched = p.put.length > 0 || p.gone.length > 0, m = o.made && was ? o.made : null, going = [];
          if (m && !touched && bare(was) === bare(c.head)) m = null;
          if (m) {
            var v = { id: fresh(), at: was.made && was.made.at || o.since || was.when || now, left: now, made: was.made || null, rows: S.rowsOf(was.data || {}), names: names0 }, h = was;
            if (n0 && !namesOf(was)) {
              h = Object.assign({}, was, { data: Object.assign({}, was.data) });
              h.data.rows = Object.assign({}, was.data.rows, { names: names0 });
            }
            st.put(h, k + "~" + v.id + T.tail);
            T.did("versPut");
            list2.push(v);
          }
          if (m || list2.length) {
            var K = keep(list2, now);
            list2 = K.keep;
            going = K.drop;
            var used = tidy(st, T, kind, list2, going);
            p.gone.forEach(function(i) {
              if (used[names0[i]]) {
                st.put(old2[i], k + "#" + names0[i] + T.tail);
                T.did("versPart");
              }
            });
          }
          c.head.made = m ? Object.assign({ at: now }, m) : was && was.made || null;
          if (!c.head.made) delete c.head.made;
          var mark = touched || !T.mark(was) ? parts.length ? fresh() : "" : T.mark(was);
          if (parts.length) {
            c.head.data.rows.v = mark;
            c.head.data.rows.names = p.names;
            c.head.data.rows.cuts = cuts;
          }
          st.put(c.head, T.key(kind));
          if (!p.put.length) T.did("headPut");
          p.put.forEach(function(i) {
            st.put(parts[i], kind + "#" + i + T.tail);
            T.did("partPut");
          });
          if (parts.length < n0) T.drop(st, kind, parts.length);
          if (then) then(of, mark);
        }
      };
    }
    function list(kind) {
      var T = ask.store(), out = { now: null, was: [] };
      return T.tx("readwrite", function(st) {
        var q = st.get(T.key(kind)), qi = st.get(WAS + kind + T.tail);
        qi.onsuccess = function() {
          var h = q.result;
          if (h) out.now = { at: h.made && h.made.at || h.when || "", made: h.made || null, rows: ask.sources().rowsOf(h.data || {}) };
          var K = keep(qi.result || [], ask.written());
          out.was = K.keep;
          if (K.drop.length) tidy(st, T, kind, K.keep, K.drop);
        };
        return null;
      }).then(function() {
        return out;
      });
    }
    function load(kind, id) {
      var T = ask.store(), parts = [], head = null, lost = false;
      return T.tx("readonly", function(st) {
        var q = st.get(T.key(kind)), g = st.get(WAS + kind + "~" + id + T.tail);
        g.onsuccess = function() {
          head = g.result || null;
          var live = namesOf(q.result) || [], at = {};
          live.forEach(function(n, i) {
            at[n] = i;
          });
          (namesOf(head) || []).forEach(function(n, i) {
            var r = st.get(at[n] === void 0 ? WAS + kind + "#" + n + T.tail : kind + "#" + at[n] + T.tail);
            r.onsuccess = function() {
              T.did("partGet");
              parts[i] = r.result;
              if (r.result == null) lost = true;
            };
          });
        };
        return null;
      }).then(function() {
        if (!head || lost) return null;
        var w = ask.sources().whole(head, parts);
        delete w.made;
        return w;
      });
    }
    var FULL = "portal.versions";
    function room() {
      var T = ask.store(), all = {}, n = 0;
      return T.tx("readwrite", function(st) {
        var q = st.getAllKeys(ask.between(WAS, WAS + "\uFFFF"));
        q.onsuccess = function() {
          var l = (q.result || []).map(String).filter(function(k) {
            return k.slice(-T.tail.length) === T.tail && !/[~#]/.test(k.slice(0, -T.tail.length));
          }), left = l.length;
          l.forEach(function(k) {
            var g = st.get(k);
            g.onsuccess = function() {
              all[k.slice(WAS.length, -T.tail.length)] = g.result || [];
              if (--left) return;
              var sum = 0;
              Object.keys(all).forEach(function(x) {
                sum += Math.max(0, all[x].length - 1);
              });
              var go = {};
              oldest(all, Math.ceil(sum / 4)).forEach(function(x) {
                (go[x[0]] = go[x[0]] || {})[x[1]] = 1;
                n++;
              });
              Object.keys(go).forEach(function(x) {
                tidy(st, T, x, all[x].filter(function(v) {
                  return !go[x][v.id];
                }), all[x].filter(function(v) {
                  return go[x][v.id];
                }));
              });
            };
          });
        };
        return null;
      }, true).then(function() {
        if (n) try {
          ask.small().setItem(FULL, "1");
        } catch (e) {
        }
        return n;
      });
    }
    function told() {
      var on = false;
      try {
        on = !!ask.small().getItem(FULL);
        ask.small().removeItem(FULL);
      } catch (e) {
      }
      return on;
    }
    return { DAYS: DAYS, WAS: WAS, dayOf: dayOf, keep: keep, oldest: oldest, marks: marks, same: same, recut: recut, plan: plan, lines: lines, days: days, put: put, list: list, load: load, room: room, told: told };
  }

  // apps/bridge/src/carried/versions-rows-columns-two.ts
  var names = {
    cutVersionsRowsColumnsTwo: { matchHeads: matchHeads, rowKey: rowKey, inOrder: inOrder, ownFormula: ownFormula, sortedWay: sortedWay, changedRows: changedRows, alikeFaces: alikeFaces, earlierVersions: earlierVersions }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/versions-rows-columns-two.ts", "carried": ["cutVersionsRowsColumnsTwo"], "dropped": [], "where": [] });
})();
