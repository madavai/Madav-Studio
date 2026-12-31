// Made by tools/bridge.mjs from apps/bridge/src/carried/profile-findings-facts-said.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/profile.ts
  var EMPTYNAME = /^(|not given|.+ not given|unknown|n\/a|\(none\)|tbd)$/i;
  function profileRules(ask) {
    function empty(nm) {
      return EMPTYNAME.test(String(nm == null ? "" : nm).trim());
    }
    function written(name) {
      return empty(name) && !/^$|(^|\s)not given$/i.test(String(name == null ? "" : name).trim());
    }
    function has(o, k) {
      return Object.prototype.hasOwnProperty.call(o, k);
    }
    function list(v) {
      return Array.isArray(v) ? v : [];
    }
    function shapeOf(t) {
      var out = "", c, i, n2 = Math.min(t.length, 40);
      for (i = 0; i < n2; i++) {
        c = t.charAt(i);
        out += c >= "0" && c <= "9" ? "0" : c.toLowerCase() !== c.toUpperCase() ? "A" : c;
      }
      return out;
    }
    function kindOf(T, k) {
      return k === T.month && k ? "month" : list(T.sums).indexOf(k) >= 0 || T.vals && has(T.vals, k) && !(T.dims && has(T.dims, k)) ? list(T.avg).indexOf(k) >= 0 ? "avg" : "sum" : "dim";
    }
    function blankCol(T, k, kind, n2) {
      return {
        key: k,
        label: String(T.labels && T.labels[k] != null ? T.labels[k] : k),
        kind: kind,
        n: n2,
        empty: 0,
        given: 0,
        distinct: 0,
        unique: false,
        min: null,
        max: null,
        mean: null,
        sum: null,
        below: 0,
        belowSum: 0,
        zero: 0,
        first: "",
        last: "",
        months: [],
        top: [],
        all: [],
        blank: [],
        pattern: ""
      };
    }
    function dimCol(T, c, rows2, at2, lean) {
      var names2 = list(T.dims && T.dims[c.key]), per = [], n2 = rows2.length, i, v, off = 0, own = T.vals && has(T.vals, c.key) ? list(T.vals[c.key]) : null;
      if (lean && !names2.some(empty)) return c;
      for (i = 0; i < n2; i++) {
        v = own ? own[i] : rows2[i][at2];
        if (typeof v === "number" && v >= 0 && v < names2.length) per[v] = (per[v] || 0) + 1;
        else off++;
      }
      var said2 = [], shapes = {}, best = "", bestN = 0;
      for (i = 0; i < names2.length; i++) {
        if (!per[i]) continue;
        var nm = String(names2[i] == null ? "" : names2[i]);
        if (empty(nm)) {
          c.blank.push({ name: nm, n: per[i], ix: i });
          c.empty += per[i];
          continue;
        }
        said2.push({ name: nm, n: per[i], share: 0, ix: i });
        c.given += per[i];
        var s = shapeOf(nm.trim());
        shapes[s] = (shapes[s] || 0) + per[i];
        if (shapes[s] > bestN) {
          bestN = shapes[s];
          best = s;
        }
      }
      c.empty += off;
      c.distinct = said2.length;
      c.unique = n2 > 0 && c.given === n2 && said2.length === n2;
      var byN = function(a, b) {
        return b.n - a.n || a.ix - b.ix;
      };
      c.blank.sort(byN);
      c.all = said2.sort(byN);
      c.top = c.all.slice(0, 5);
      c.top.forEach(function(t) {
        t.share = t.n / n2;
      });
      c.pattern = c.given && bestN >= 0.8 * c.given && /[A0]/.test(best) ? best : "";
      return c;
    }
    function sumCol(T, c, rows2, at2, lean) {
      var own = T.vals && has(T.vals, c.key) ? list(T.vals[c.key]) : null, n2 = rows2.length, i, v, sum = 0, units = false, seen = !lean && typeof Set === "function" ? /* @__PURE__ */ new Set() : null;
      for (i = 0; i < n2; i++) {
        v = own ? own[i] : rows2[i][at2];
        if (typeof v !== "number" || v !== v) {
          if (ask.worded(T, c.key, i)) {
            c.given++;
            units = true;
          } else c.empty++;
          continue;
        }
        c.given++;
        sum = ask.add(sum, v);
        if (seen) seen.add(v);
        if (c.min === null || v < c.min) c.min = v;
        if (c.max === null || v > c.max) c.max = v;
        if (v < 0) {
          c.below++;
          c.belowSum = ask.add(c.belowSum, v);
        } else if (v === 0) c.zero++;
      }
      c.sum = c.given && !units ? sum : null;
      c.mean = c.given && !units ? sum / c.given : null;
      c.distinct = seen ? seen.size : 0;
      c.unique = n2 > 0 && c.given === n2 && c.distinct === n2;
      return c;
    }
    function monthCol(T, c, rows2, at2) {
      var names2 = Array.isArray(T.months) ? T.months : null, by = {}, n2 = rows2.length, i, v;
      for (i = 0; i < n2; i++) {
        v = rows2[i][at2];
        v = typeof v === "number" ? names2 && names2[v] || "" : v || "";
        if (v) by[v] = (by[v] || 0) + 1;
        else c.empty++;
      }
      var ms = Object.keys(by).sort();
      c.given = n2 - c.empty;
      c.distinct = ms.length;
      c.months = ms.map(function(m) {
        return [m, by[m]];
      });
      c.first = ms.length ? ms[0] : "";
      c.last = ms.length ? ms[ms.length - 1] : "";
      return c;
    }
    function of(T, o) {
      T = T && typeof T === "object" ? T : {};
      var rows2 = list(T.rows), cols = list(T.cols), out = { n: rows2.length, cols: [], by: {} }, lean = !!(o && o.lean);
      if (lean) out.lean = true;
      cols.forEach(function(k, i) {
        var kind = kindOf(T, k), c = blankCol(T, k, kind, rows2.length), at2 = T.at && has(T.at, k) ? T.at[k] : i;
        out.by[k] = kind === "month" ? monthCol(T, c, rows2, at2) : kind === "dim" ? dimCol(T, c, rows2, at2, lean) : sumCol(T, c, rows2, at2, lean);
        out.cols.push(out.by[k]);
      });
      return out;
    }
    function one(T, key) {
      T = T && typeof T === "object" ? T : {};
      var rows2 = list(T.rows), i = list(T.cols).indexOf(key);
      if (i < 0) return null;
      var kind = kindOf(T, key), c = blankCol(T, key, kind, rows2.length), at2 = T.at && has(T.at, key) ? T.at[key] : i;
      return kind === "month" ? monthCol(T, c, rows2, at2) : kind === "dim" ? dimCol(T, c, rows2, at2, false) : sumCol(T, c, rows2, at2, false);
    }
    function gapsOf(c) {
      var by = {}, out = [], y = +c.first.slice(0, 4), mo = +c.first.slice(5, 7), k;
      c.months.forEach(function(m) {
        by[m[0]] = 1;
      });
      if (!c.first) return out;
      for (var guard = 0; guard < 600; guard++) {
        k = y + "-" + (mo < 10 ? "0" : "") + mo;
        if (k >= c.last) break;
        if (!by[k]) out.push(k);
        mo++;
        if (mo > 12) {
          mo = 1;
          y++;
        }
      }
      return out;
    }
    function quality(T, o) {
      o = o || {};
      var pr = o.profile || of(T, { lean: true }), n2 = pr.n, out = [];
      if (!n2) return out;
      pr.cols.forEach(function(c) {
        if (c.kind !== "dim" || !c.blank.length) return;
        var cnt = 0;
        c.blank.forEach(function(b) {
          cnt += b.n;
        });
        out.push({ kind: "empty", t: cnt / n2 > 0.2 ? "r" : "a", key: c.key, label: c.label, n: cnt, of: n2, go: [[c.key, c.blank[0].ix]] });
      });
      pr.cols.forEach(function(c) {
        if (c.kind !== "sum") return;
        if (c.below) out.push({ kind: "below", t: "a", key: c.key, label: c.label, n: c.below, sum: c.belowSum });
        if (c.zero && c.zero < n2) out.push({ kind: "zero", t: c.zero / n2 > 0.2 ? "a" : "i", key: c.key, label: c.label, n: c.zero, of: n2 });
      });
      pr.cols.forEach(function(c) {
        if (c.kind !== "month") return;
        var ms = c.months, by = {};
        ms.forEach(function(m) {
          by[m[0]] = m[1];
        });
        if (c.empty) out.push({ kind: "nomonth", t: c.empty / n2 > 0.2 ? "r" : "a", n: c.empty, of: n2 });
        if (ms.length > 1) {
          var end = c.last, gap = gapsOf(c);
          if (gap.length) out.push({ kind: "gap", t: "r", months: gap, first: c.first, last: end });
          var before = ms.slice(-4, -1), mean = 0;
          before.forEach(function(m) {
            mean += m[1];
          });
          mean = before.length ? mean / before.length : 0;
          if (before.length >= 2 && by[end] < 0.6 * mean) out.push({ kind: "thin", t: "a", month: end, n: by[end], mean: mean });
        }
      });
      if (o.twice) out.push({ kind: "twice", t: "a", n: o.twice });
      var rank = { r: 0, a: 1, i: 2 };
      out.sort(function(a, b) {
        return rank[a.t] - rank[b.t];
      });
      return out;
    }
    function shape(pr, o) {
      var out = { measures: 0, month: 0, grouping: 0 };
      o = o || {};
      list(pr && pr.cols).forEach(function(c) {
        if (!c.n || c.empty === c.n) return;
        if (c.kind === "month") out.month = 1;
        else if (c.kind === "dim") out.grouping++;
        else out.measures++;
      });
      if (o.countries) out.countries = 1;
      return out;
    }
    var STEPS = 12, SIGNS = /[+#%<>=*\u00b1\u2264\u2265]|\d[.,]\d|[-\u2212]$/g;
    function id(c) {
      return !!c && c.given > 0 && c.distinct > 1 && (!!c.unique || c.distinct * 20 >= c.given * 19);
    }
    function cellOf(T, key) {
      var rows2 = list(T.rows), own = T.vals && has(T.vals, key) ? list(T.vals[key]) : null, at2 = T.at && has(T.at, key) ? T.at[key] : list(T.cols).indexOf(key);
      return own ? function(i) {
        return own[i];
      } : function(i) {
        return rows2[i][at2];
      };
    }
    function worded(T, key, i) {
      var m = T.mixed && has(T.mixed, key) ? T.mixed[key].w : null;
      return !!m && m[i] != null;
    }
    function wordRows(T, key) {
      return T.words && has(T.words, key) ? list(T.words[key]) : null;
    }
    function alikeOf(all) {
      var first = /* @__PURE__ */ new Map(), by = /* @__PURE__ */ new Map();
      all.forEach(function(t) {
        if (t.name.toLowerCase() === t.name.toUpperCase()) return;
        var k = ask.header(t.name) + "|" + (t.name.trim().match(SIGNS) || []).join(" "), f = first.get(k);
        if (!f) first.set(k, t);
        else if (by.has(k)) by.get(k).push(t);
        else by.set(k, [f, t]);
      });
      var sum = function(g) {
        return g.reduce(function(a, t) {
          return a + t.n;
        }, 0);
      };
      return Array.from(by.values()).sort(function(a, b) {
        return sum(b) - sum(a) || a[0].ix - b[0].ix;
      });
    }
    function more(T, key, facts) {
      T = T && typeof T === "object" ? T : {};
      var c = facts || one(T, key);
      if (!c) return null;
      var out = { kind: c.kind, n: c.n, id: c.kind === "dim" && id(c), words: null }, i, v;
      if (c.kind === "month") {
        out.gaps = gapsOf(c);
        out.run = c.months.map(function(m) {
          return [m[0], m[1]];
        }).concat(out.gaps.map(function(m) {
          return [m, 0];
        })).sort(function(a2, b2) {
          return a2[0] < b2[0] ? -1 : 1;
        });
        return out;
      }
      if (c.kind === "dim") {
        out.twice = { n: 0, rows: 0 };
        out.shortest = "";
        out.longest = "";
        out.alike = alikeOf(c.all);
        c.all.forEach(function(t, j) {
          if (t.n > 1) {
            out.twice.n++;
            out.twice.rows += t.n;
          }
          if (!j || t.name.length < out.shortest.length) out.shortest = t.name;
          if (t.name.length > out.longest.length) out.longest = t.name;
        });
        return out;
      }
      var ws = wordRows(T, key);
      out.words = ws ? ws.length : null;
      out.total = c.kind === "sum" ? c.sum : null;
      out.mid = null;
      out.far = null;
      out.steps = [];
      if (!c.given) return out;
      var get = cellOf(T, key), vs = new Float64Array(c.given), k = 0;
      for (i = 0; i < c.n; i++) {
        v = get(i);
        if (typeof v === "number" && v === v) vs[k++] = v;
      }
      vs.sort();
      var at2 = function(q) {
        var x = (k - 1) * q, f = Math.floor(x);
        return f + 1 < k ? vs[f] + (vs[f + 1] - vs[f]) * (x - f) : vs[f];
      };
      var a = at2(0.25), b = at2(0.75), lo = 0, hi = k;
      out.mid = +at2(0.5).toPrecision(15);
      if (k >= 8 && b > a) {
        var low = a - 3 * (b - a), high = b + 3 * (b - a);
        while (vs[lo] < low) lo++;
        while (vs[hi - 1] > high) hi--;
        out.far = { n: lo + k - hi, low: low, high: high };
      }
      var from = vs[lo], wide = (vs[hi - 1] - from) / STEPS;
      if (!(wide > 0) || wide === Infinity) return out;
      for (i = 0; i < STEPS; i++) out.steps.push({ from: from + wide * i, to: i === STEPS - 1 ? vs[hi - 1] : from + wide * (i + 1), n: 0 });
      for (i = lo; i < hi; i++) out.steps[Math.min(STEPS - 1, Math.floor((vs[i] - from) / wide))].n++;
      return out;
    }
    function rows(T, key, what, m) {
      T = T && typeof T === "object" ? T : {};
      var n2 = list(T.rows).length, out = [], i, v, kind = list(T.cols).indexOf(key) < 0 ? "" : kindOf(T, key), get = cellOf(T, key);
      if (!kind) return out;
      if (what === "words") return (wordRows(T, key) || []).slice();
      var names2 = kind === "dim" ? list(T.dims && T.dims[key]) : null, on = null, months = Array.isArray(T.months) ? T.months : null;
      if (names2 && what === "empty") on = names2.map(function(nm) {
        return !empty(nm);
      });
      if (names2 && what === "twice") {
        var per = [];
        for (i = 0; i < n2; i++) {
          v = get(i);
          per[v] = (per[v] || 0) + 1;
        }
        on = names2.map(function(nm, ix) {
          return per[ix] > 1 && !empty(nm);
        });
      }
      for (i = 0; i < n2; i++) {
        v = get(i);
        if (what === "empty" ? names2 ? !on[v] : kind === "month" ? !(typeof v === "number" ? months && months[v] : v) : (typeof v !== "number" || v !== v) && !worded(T, key, i) : what === "twice" ? !!on && on[v] : what === "far" && !!(m && m.far) && typeof v === "number" && (v < m.far.low || v > m.far.high)) out.push(i);
      }
      return out;
    }
    return { of: of, one: one, quality: quality, say: ask.words.say, line: ask.words.line, shape: shape, empty: empty, written: written, form: shapeOf, id: id, alike: alikeOf, more: more, rows: rows, worded: worded };
  }

  // packages/ground-words/src/profile-findings-facts-said.ts
  function ways(o) {
    o = o || {};
    var str = function(v) {
      return String(v);
    }, row = Array.isArray(o.row) && o.row.length > 1 ? o.row : ["row", "rows"];
    return {
      count: typeof o.count === "function" ? o.count : str,
      share: typeof o.share === "function" ? o.share : function(p) {
        return Math.round(p) + "%";
      },
      figure: typeof o.figure === "function" ? o.figure : function(_, v) {
        return String(v);
      },
      month: typeof o.month === "function" ? o.month : str,
      low: typeof o.low === "function" ? o.low : str,
      one: row[0],
      many: row[1]
    };
  }
  function say(f, o) {
    var w = ways(o), g = w.count, W = w.many, R1 = function(n3) {
      return n3 === 1 ? w.one : W;
    };
    if (!f) return null;
    var n2 = f.n, label = f.label;
    if (f.kind === "empty") return { t: f.t, text: g(n2) + " of " + g(f.of) + " " + W + " with no " + w.low(label), sub: w.share(n2 / f.of * 100) + " of all " + W, go: f.go };
    if (f.kind === "below") return { t: f.t, text: g(n2) + " " + R1(n2) + " with " + w.low(label) + " below zero", sub: "Together " + w.figure(f.key, f.sum) };
    if (f.kind === "zero") return { t: f.t, text: g(n2) + " " + R1(n2) + " with zero " + w.low(label), sub: w.share(n2 / f.of * 100) + " of all " + W };
    if (f.kind === "nomonth") return { t: f.t, text: g(n2) + " " + R1(n2) + " with no month", sub: "Counted in no month" };
    if (f.kind === "gap") {
      var ms = f.months;
      return { t: f.t, text: "No " + W + " in " + ms.slice(0, 4).map(function(x) {
        return w.month(x);
      }).join(", ") + (ms.length > 4 ? " and " + (ms.length - 4) + " more months" : ""), sub: "Between " + w.month(f.first) + " and " + w.month(f.last) };
    }
    if (f.kind === "thin") return { t: f.t, text: "The latest month, " + w.month(f.month) + ", has " + g(n2) + " " + W + " against " + g(Math.round(f.mean)) + " on average in the months before", sub: "It may not be complete yet" };
    if (f.kind === "twice") return { t: f.t, text: g(n2) + " " + (n2 === 1 ? w.one + " stands" : W + " stand") + " a second time, word for word", sub: "Counted each time" };
    return null;
  }
  function line(c, o) {
    if (!c) return "";
    var w = ways(o), g = w.count, fig = function(v) {
      return w.figure(c.key, v);
    }, out = [];
    if (c.n && c.empty === c.n) return "empty on every row";
    if (c.unique) return "unique on every row";
    if (c.kind === "dim") {
      if (c.empty) out.push(g(c.empty) + " empty");
      out.push(g(c.distinct) + (c.distinct === 1 ? " value" : " values"));
    } else if (c.kind === "month") {
      if (c.first) out.push(c.first === c.last ? w.month(c.first) : w.month(c.first) + " to " + w.month(c.last));
    } else {
      if (c.below) out.push(g(c.below) + " below 0");
      if (c.min !== null) out.push(c.min === c.max ? fig(c.min) : fig(c.min) + " to " + fig(c.max));
    }
    return out.join(" \xB7 ");
  }

  // apps/bridge/src/carried/profile-findings-facts-said.ts
  var names = {
    cutProfileFindingsFactsSaid: { profileRules: profileRules, line: line, say: say }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/profile-findings-facts-said.ts", "carried": ["cutProfileFindingsFactsSaid"], "dropped": [], "where": [] });
})();
