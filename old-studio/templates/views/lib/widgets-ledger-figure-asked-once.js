// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-ledger-figure-asked-once.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/ledger.ts
  function ledgerBook() {
    var L = { on: true, lists: true, done: {} };
    L.did = function(k) {
      L.done[k] = (L.done[k] || 0) + 1;
    };
    function plainObj(v) {
      return v !== null && typeof v === "object" && !Array.isArray(v);
    }
    function num(v) {
      return Object.is(v, -0) ? "-0" : v !== v ? "NaN" : v === Infinity ? "Inf" : v === -Infinity ? "-Inf" : JSON.stringify(v);
    }
    function sig(v) {
      if (v === void 0) return "u";
      if (v === null) return "null";
      if (typeof v === "number") return num(v);
      if (typeof v === "string") return JSON.stringify(v);
      if (typeof v === "boolean") return v ? "true" : "false";
      if (Array.isArray(v)) return "[" + v.map(sig).join(",") + "]";
      if (plainObj(v)) return "{" + Object.keys(v).sort().filter(function(k) {
        return v[k] !== void 0;
      }).map(function(k) {
        return JSON.stringify(k) + ":" + sig(v[k]);
      }).join(",") + "}";
      return "?" + typeof v;
    }
    function deepFreeze(v) {
      if (v === null || typeof v !== "object" || Object.isFrozen(v)) return v;
      Object.freeze(v);
      var x;
      for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k)) {
        x = v[k];
        if (x !== null && typeof x === "object") deepFreeze(x);
      }
      return v;
    }
    function copy(v) {
      if (Array.isArray(v)) {
        var a = new Array(v.length);
        for (var i = 0; i < v.length; i++) a[i] = copy(v[i]);
        return a;
      }
      if (plainObj(v) && (Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null)) {
        var o = {};
        for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k)) o[k] = copy(v[k]);
        return o;
      }
      return v;
    }
    var NAMES = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    function name(list, text) {
      if (!NAMES || list === null || typeof list !== "object") return "";
      if (typeof text === "string" && text) NAMES.set(list, text);
      return NAMES.get(list) || "";
    }
    function book(o) {
      var most = o && o.most > 0 ? o.most : 400, by = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null, B = { counts: { asked: 0, made: 0, kept: 0 } };
      var share = !!(o && o.share);
      function keepOf(v) {
        if (!share || !plainObj(v)) return copy(v);
        var out = {};
        for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k)) {
          if (v[k] !== null && typeof v[k] === "object") deepFreeze(v[k]);
          out[k] = v[k];
        }
        return out;
      }
      function give(v) {
        if (!share || !plainObj(v)) return copy(v);
        var out = {};
        for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k)) out[k] = v[k];
        return out;
      }
      function keeper() {
        var k = o && typeof o.kept === "function" ? o.kept() : null;
        return k && typeof k.get === "function" && typeof k.put === "function" ? k : null;
      }
      B.ask = function(data, s, work) {
        B.counts.asked++;
        if (!L.on || !by || data === null || typeof data !== "object" || typeof s !== "string") {
          B.counts.made++;
          return work();
        }
        var m = by.get(data);
        if (!m) {
          m = /* @__PURE__ */ new Map();
          by.set(data, m);
        }
        if (m.has(s)) return give(m.get(s));
        var nm = name(data), K = nm ? keeper() : null, v = K ? K.get(nm, s) : void 0, kept;
        if (v !== void 0) {
          B.counts.kept++;
          if (m.size >= most) m.delete(m.keys().next().value);
          kept = keepOf(copy(v));
          m.set(s, kept);
          return give(kept);
        }
        B.counts.made++;
        v = work();
        if (m.size >= most) m.delete(m.keys().next().value);
        kept = keepOf(v);
        m.set(s, kept);
        if (K) K.put(nm, s, share ? kept : copy(v));
        return share ? give(kept) : v;
      };
      B.size = function(data) {
        var m = by && data && by.get(data);
        return m ? m.size : 0;
      };
      B.drop = function(data) {
        if (by && data && typeof data === "object") by.delete(data);
      };
      return B;
    }
    var ONCE = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    function once(data, key, work) {
      if (!L.lists || !ONCE || data === null || typeof data !== "object" || typeof key !== "string") return work();
      var m = ONCE.get(data);
      if (!m) {
        m = /* @__PURE__ */ new Map();
        ONCE.set(data, m);
      }
      if (m.has(key)) return m.get(key);
      var v = work();
      if (m.size >= 200) m.delete(m.keys().next().value);
      var nm = name(data);
      if (nm && v !== null && typeof v === "object" && !name(v)) name(v, nm + "|" + key);
      m.set(key, v);
      return v;
    }
    var F64 = typeof Float64Array === "function" ? new Float64Array(1) : null, U32 = F64 ? new Uint32Array(F64.buffer) : null;
    function mixOf(r) {
      if (!Array.isArray(r) || !F64) return 0;
      var h = 2166136261 ^ r.length | 0, i, j, v, t;
      for (i = 0; i < r.length; i++) {
        v = r[i];
        t = typeof v;
        if (t === "number") {
          if (v === v && v !== Infinity && v !== -Infinity) {
            F64[0] = v === 0 ? 0 : v;
            h = Math.imul(h ^ U32[0], 16777619);
            h = Math.imul(h ^ U32[1], 16777619);
          } else h = Math.imul(h ^ 7, 16777619);
        } else if (t === "string") {
          h = Math.imul(h ^ 11, 16777619);
          for (j = 0; j < v.length; j++) h = Math.imul(h ^ v.charCodeAt(j), 16777619);
        } else if (v == null || t === "function" || t === "symbol") h = Math.imul(h ^ 7, 16777619);
        else if (t === "boolean") h = Math.imul(h ^ (v ? 13 : 17), 16777619);
        else return 0;
      }
      return h;
    }
    function twice(rows) {
      if (!Array.isArray(rows)) return 0;
      try {
        if (typeof Map !== "function" || !F64) {
          var seen = {}, n0 = 0;
          rows.forEach(function(r) {
            var k2 = JSON.stringify(r);
            if (seen[k2]) n0++;
            else seen[k2] = 1;
          });
          return n0;
        }
        var by = /* @__PURE__ */ new Map(), many = [], n = 0, i, k, b;
        for (i = 0; i < rows.length; i++) {
          k = mixOf(rows[i]);
          b = by.get(k);
          if (b === void 0) by.set(k, i);
          else if (typeof b === "number") {
            b = [b, i];
            by.set(k, b);
            many.push(b);
          } else b.push(i);
        }
        for (i = 0; i < many.length; i++) {
          var s = /* @__PURE__ */ new Set();
          for (var j = 0; j < many[i].length; j++) {
            var x = JSON.stringify(rows[many[i][j]]);
            if (s.has(x)) n++;
            else s.add(x);
          }
        }
        return n;
      } catch (e) {
        return 0;
      }
    }
    function fin(h1, h2, n) {
      h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
      h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
      return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36) + "-" + n.toString(36);
    }
    function printText(t) {
      var h1 = 3735928559, h2 = 1103547991, i, c;
      for (i = 0; i < t.length; i++) {
        c = t.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 2654435761);
        h2 = Math.imul(h2 ^ c, 1597334677);
      }
      return fin(h1, h2, t.length);
    }
    function printRows(rows) {
      var h1 = 3735928559, h2 = 1103547991, i, j, k, r, v, t, x;
      for (i = 0; i < rows.length; i++) {
        r = rows[i];
        if (!Array.isArray(r)) r = [r];
        for (j = 0; j < r.length; j++) {
          v = r[j];
          t = typeof v;
          if (t === "number" && F64) {
            F64[0] = v === 0 ? 0 : v;
            h1 = Math.imul(h1 ^ U32[0], 2654435761);
            h2 = Math.imul(h2 ^ U32[1], 1597334677);
            h1 = Math.imul(h1 ^ U32[1], 2246822507);
            h2 = Math.imul(h2 ^ U32[0], 3266489909);
          } else {
            x = t === "string" ? v : v == null ? "" : t === "boolean" ? v ? "" : "" : "" + (function() {
              try {
                return JSON.stringify(v) || "";
              } catch (e) {
                return "";
              }
            })();
            h1 = Math.imul(h1 ^ 11, 2654435761);
            h2 = Math.imul(h2 ^ x.length, 1597334677);
            for (k = 0; k < x.length; k++) {
              h1 = Math.imul(h1 ^ x.charCodeAt(k), 2654435761);
              h2 = Math.imul(h2 ^ x.charCodeAt(k), 1597334677);
            }
          }
        }
        h1 = Math.imul(h1 ^ 13 ^ r.length, 2654435761);
        h2 = Math.imul(h2 ^ 17, 1597334677);
      }
      return fin(h1, h2, rows.length);
    }
    function print(v) {
      if (typeof v === "string") return printText(v);
      if (!Array.isArray(v)) return "";
      var nm = name(v);
      if (nm) return "n" + printText(nm);
      return once(v, "print", function() {
        return "r" + printRows(v);
      });
    }
    L.sig = sig;
    L.copy = copy;
    L.book = book;
    L.once = once;
    L.name = name;
    L.twice = twice;
    L.mix = mixOf;
    L.print = print;
    return L;
  }

  // apps/bridge/src/carried/views/lib/widgets-ledger-figure-asked-once.ts
  var names = { cutWidgetsLedgerFigureAskedOnce: { ledgerBook: ledgerBook } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-ledger-figure-asked-once.ts", "carried": ["cutWidgetsLedgerFigureAskedOnce"], "dropped": [], "where": [] });
})();
