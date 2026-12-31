// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-columns-lines-added.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/columns.ts
  function columnsRules(ask) {
    var K = { on: true, counts: { sums: 0 } }, WM = typeof WeakMap === "function";
    var IDX = WM ? /* @__PURE__ */ new WeakMap() : null, LN = WM ? /* @__PURE__ */ new WeakMap() : null, COLS = WM ? /* @__PURE__ */ new WeakMap() : null;
    function index(every) {
      var m = IDX.get(every);
      if (m) return m;
      m = /* @__PURE__ */ new Map();
      for (var i = 0; i < every.length; i++) if (!m.has(every[i])) m.set(every[i], i);
      IDX.set(every, m);
      return m;
    }
    function lines(every, rows) {
      if (!K.on || !WM || !Array.isArray(every) || !Array.isArray(rows)) return null;
      var got = LN.get(rows);
      if (got && got.every === every) return got.ln;
      var ln = new Int32Array(rows.length), i;
      if (rows === every) {
        for (i = 0; i < rows.length; i++) ln[i] = i;
      } else {
        var m = index(every), j;
        for (i = 0; i < rows.length; i++) {
          j = m.get(rows[i]);
          if (j === void 0) {
            ln = null;
            break;
          }
          ln[i] = j;
        }
      }
      LN.set(rows, { every: every, ln: ln });
      return ln;
    }
    function cols(every) {
      var c = COLS.get(every);
      if (!c) {
        c = { f: {}, g: {}, u: {} };
        COLS.set(every, c);
      }
      return c;
    }
    function figure(every, c) {
      if (!K.on || !WM || !Array.isArray(every) || typeof c !== "number") return null;
      var per = cols(every).f;
      if (Object.prototype.hasOwnProperty.call(per, c)) return per[c];
      var out = new Float64Array(every.length), r, v;
      for (var i = 0; i < every.length; i++) {
        r = every[i];
        v = r ? r[c] : void 0;
        if (typeof v !== "number") {
          out = null;
          break;
        }
        out[i] = v;
      }
      per[c] = out;
      return out;
    }
    function units(every, c) {
      var E = ask.exact();
      if (!K.on || !WM || !E || !Array.isArray(every) || typeof c !== "number") return null;
      var per = cols(every).u;
      if (Object.prototype.hasOwnProperty.call(per, c)) return per[c];
      var out = new Float64Array(every.length), S = E.S, r, v, n, most = 0;
      for (var i = 0; i < every.length; i++) {
        r = every[i];
        v = r ? r[c] : void 0;
        if (typeof v !== "number") {
          out = null;
          break;
        }
        n = Math.round(v * S);
        if (n / S !== v) {
          out = null;
          break;
        }
        out[i] = n;
        most += Math.abs(n);
        if (most > 9007199254740991) {
          out = null;
          break;
        }
      }
      per[c] = out;
      return out;
    }
    function group(every, c) {
      if (!K.on || !WM || !Array.isArray(every) || typeof c !== "number") return null;
      var per = cols(every).g;
      if (Object.prototype.hasOwnProperty.call(per, c)) return per[c];
      var at = new Int32Array(every.length), keys = [], seen = /* @__PURE__ */ new Map(), small = [], r, v, k, g;
      for (var i = 0; i < every.length; i++) {
        r = every[i];
        v = r ? r[c] : void 0;
        if (v == null) {
          at[i] = -1;
          continue;
        }
        if (typeof v === "number" && v >= 0 && v < 1e6 && v === (v | 0) && !Object.is(v, -0)) {
          g = small[v];
          if (g === void 0) {
            k = String(v);
            g = seen.get(k);
            if (g === void 0) {
              g = keys.length;
              seen.set(k, g);
              keys.push(k);
            }
            small[v] = g;
          }
          at[i] = g;
          continue;
        }
        if (typeof v === "object" || typeof v === "symbol" || typeof v === "function") {
          at = null;
          break;
        }
        k = String(v);
        g = seen.get(k);
        if (g === void 0) {
          g = keys.length;
          seen.set(k, g);
          keys.push(k);
        }
        at[i] = g;
      }
      per[c] = at ? { at: at, keys: keys, n: keys.length } : null;
      return per[c];
    }
    function sums(o) {
      K.counts.sums++;
      var ln = o.ln, v = o.v, a1 = o.a1, a2 = o.a2, n1 = (o.n1 || 0) + 1, n2 = (o.n2 || 0) + 1, R1 = n1 - 1, R2 = n2 - 1, rest1 = o.rest1, rest2 = o.rest2;
      var s1 = new Float64Array(n1), t1 = new Uint8Array(n1), o1 = [], s2 = new Float64Array(n2), t2 = new Uint8Array(n2), o2 = [];
      var n1seen = new Uint8Array(n1), dense = a2 && n1 * n2 <= 4194304, cv = dense ? new Float64Array(n1 * n2) : null, ct = dense ? new Uint8Array(n1 * n2) : null;
      var cell = /* @__PURE__ */ new Map(), co = [], all = 0, seen = false, i, j, x, a, b, ck, cs;
      for (i = 0; i < ln.length; i++) {
        j = ln[i];
        a = a1 ? a1[j] : 0;
        b = a2 ? a2[j] : 0;
        if (a < 0 || b < 0) continue;
        if (a1) n1seen[a] = 1;
        if (rest1 && !rest1[a]) a = R1;
        if (rest2 && !rest2[b]) b = R2;
        x = v ? v[j] : 1;
        seen = true;
        all = (all || 0) + x;
        if (a1) {
          if (!t1[a]) {
            t1[a] = 1;
            o1.push(a);
          }
          s1[a] = (s1[a] || 0) + x;
        }
        if (a2) {
          if (!t2[b]) {
            t2[b] = 1;
            o2.push(b);
          }
          s2[b] = (s2[b] || 0) + x;
          ck = a * n2 + b;
          if (dense) {
            if (!ct[ck]) {
              ct[ck] = 1;
              co.push(ck);
            }
            cv[ck] = (cv[ck] || 0) + x;
          } else {
            cs = cell.get(ck);
            if (cs === void 0) co.push(ck);
            cell.set(ck, (cs || 0) + x);
          }
        }
      }
      if (o.unit) {
        var S = o.unit;
        all = all / S;
        for (i = 0; i < o1.length; i++) s1[o1[i]] = s1[o1[i]] / S;
        for (i = 0; i < o2.length; i++) s2[o2[i]] = s2[o2[i]] / S;
        if (dense) for (i = 0; i < co.length; i++) cv[co[i]] = cv[co[i]] / S;
        else for (i = 0; i < co.length; i++) cell.set(co[i], cell.get(co[i]) / S);
      }
      if (dense) for (i = 0; i < co.length; i++) cell.set(co[i], cv[co[i]]);
      return { all: all, seen: seen, s1: s1, t1: t1, o1: o1, s2: s2, t2: t2, o2: o2, cell: cell, co: co, n2: n2, n1seen: n1seen, R1: R1, R2: R2 };
    }
    K.lines = lines;
    K.figure = figure;
    K.units = units;
    K.group = group;
    K.sums = sums;
    return K;
  }

  // apps/bridge/src/carried/views/lib/widgets-columns-lines-added.ts
  var names = { cutWidgetsColumnsLinesAdded: { columnsRules: columnsRules } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-columns-lines-added.ts", "carried": ["cutWidgetsColumnsLinesAdded"], "dropped": [], "where": [] });
})();
