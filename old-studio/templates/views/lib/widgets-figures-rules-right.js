// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-figures-rules-right.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/figures.ts
  function figuresRules(ask) {
    function value(v) {
      if (v === null || v === void 0 || v === "") return null;
      var x = typeof v === "number" ? v : typeof v === "string" && /^\s*[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?\s*$/.test(v) ? +v : NaN;
      return isFinite(x) ? x : null;
    }
    function each(m) {
      return !!m && !!(m.sum || m.each);
    }
    function over(a, p) {
      a = a || [0, 0];
      if (!p) return a;
      var add = ask.exact ? ask.exact.add : function(x, y) {
        return x + y;
      };
      a[0] = add(a[0], p[0]);
      a[1] = add(a[1], p[1]);
      return a;
    }
    function overOf(a, k) {
      return a && a[1] ? a[0] * (k === void 0 ? 1 : k) / a[1] : null;
    }
    function mean(a, v) {
      a = a || [0, 0];
      if (Array.isArray(v)) {
        a[0] += v[0];
        a[1] += v[1];
        return a;
      }
      var x = value(v);
      if (x !== null) {
        a[0] += x;
        a[1]++;
      }
      return a;
    }
    var WAYS = {
      avg: { name: "Average of ", add: function(a, v) {
        a = a || [void 0, 0];
        var x = value(v);
        if (x !== null) {
          a[0] = ask.exact ? ask.exact.add(a[0], x) : (a[0] || 0) + x;
          a[1]++;
        }
        return a;
      }, val: function(a) {
        return a && a[1] ? a[0] / a[1] : null;
      } },
      count: { name: "Count of ", add: function(a, v) {
        return (a || 0) + (value(v) === null ? 0 : 1);
      }, val: function(a) {
        return a || 0;
      } },
      diff: { name: "Different ", word: function(v) {
        return "" + v;
      }, add: function(a, v) {
        a = a || /* @__PURE__ */ new Map();
        var x = typeof v === "string" && v.charAt(0) === "" ? v : value(v);
        if (x !== null) a.set(x, 1);
        return a;
      }, val: function(a) {
        return a ? a.size : 0;
      } },
      min: { name: "Smallest ", add: function(a, v) {
        var x = value(v);
        return x === null ? a === void 0 ? null : a : a == null || x < a ? x : a;
      }, val: function(a) {
        return a == null ? null : a;
      } },
      max: { name: "Largest ", add: function(a, v) {
        var x = value(v);
        return x === null ? a === void 0 ? null : a : a == null || x > a ? x : a;
      }, val: function(a) {
        return a == null ? null : a;
      } }
    };
    function mid(v, far) {
      return typeof v === "number" && Math.abs(v) < 100 && v % 1 ? far ? v.toFixed(2).replace(/0$/, "") : v.toFixed(1) : null;
    }
    function way(g) {
      return WAYS[g] || null;
    }
    function meanOf(a) {
      return a && a[1] ? a[0] / a[1] : null;
    }
    function had(rows, key, of) {
      if (!of) return null;
      var has = {};
      rows.forEach(function(r) {
        if (value(of(r)) !== null) has[key(r)] = 1;
      });
      return has;
    }
    function said2(v, whole2) {
      var a = Math.abs(v);
      return a >= 100 || a < 1 ? whole2(v) : v.toFixed(a >= 10 ? 1 : 2).replace(/\.?0+$/, "");
    }
    function worked(op, a, b) {
      a = a || 0;
      b = b || 0;
      return op === "sub" ? ask.exact.add(a, -b) : op === "mul" ? a * b : b ? op === "pct" ? a / b * 100 : a / b : null;
    }
    function hollow(op, v, a, b) {
      return v === 0 && (a == null || op === "mul" && b == null);
    }
    function nice2(v, whole2) {
      var a = Math.abs(v);
      return a >= 1e4 ? whole2(a) : a >= 100 ? a.toFixed(0) : a >= 10 ? a.toFixed(1) : a && a < 1 ? whole2(a) : a.toFixed(2);
    }
    function last(k) {
      return +k.slice(0, 4) - 1 + k.slice(4);
    }
    function pairs(how, keys) {
      return how === "lasty" ? keys.length > 0 && keys.indexOf(last(keys[keys.length - 1])) >= 0 : how === "yoy" ? keys.some(function(k) {
        return keys.indexOf(last(k)) >= 0;
      }) : how === "far" ? keys.indexOf("a") >= 0 && keys.indexOf("b") >= 0 : keys.length > 1;
    }
    function derive(c, q, K) {
      var keys = q.keys1, v = q.v1, out = {}, m = q.m, add = ask.exact.add, num = function(a) {
        return a || 0;
      };
      if (!c) return q;
      var into = Object.isFrozen(q) ? {} : q;
      if (c === "run") {
        var s = 0;
        keys.forEach(function(k) {
          s = add(s, num(v[k]));
          out[k] = s;
        });
      } else if (c === "share") {
        keys.forEach(function(k) {
          out[k] = q.total && v[k] != null ? v[k] / q.total * 100 : null;
        });
        into.m = K.pct;
        into.total = q.total ? 100 : null;
      } else if (c === "ma3" || c === "ma6") {
        var w = c === "ma3" ? 3 : 6;
        keys.forEach(function(k, i) {
          out[k] = null;
          if (i < w - 1) return;
          var t = 0, cnt = 0;
          for (var j = i - w + 1; j <= i; j++) if (v[keys[j]] != null) {
            t = add(t, v[keys[j]]);
            cnt++;
          }
          if (cnt) out[k] = t / cnt;
        });
        into.total = null;
        into.keys1 = keys.filter(function(k) {
          return out[k] != null;
        });
      } else if (c === "ytd" || c === "ytdy") {
        var run = {}, yr = "", acc = 0, so = c === "ytdy" && K.so ? K.so(keys) : null;
        keys.forEach(function(k) {
          if (k.slice(0, 4) !== yr) {
            yr = k.slice(0, 4);
            acc = 0;
          }
          acc = add(acc, num(v[k]));
          run[k] = so ? so[k] : acc;
        });
        if (c === "ytd") out = run;
        else {
          keys.forEach(function(k) {
            var was = run[last(k)];
            out[k] = was == null || run[k] == null ? null : add(run[k], -was);
          });
          into.m = K.signed(m);
          into.keys1 = keys.filter(function(k) {
            return out[k] != null;
          });
        }
        into.total = null;
      } else {
        var pct = c === "prevp" || c === "yoyp";
        keys.forEach(function(k, i) {
          var was = c === "prev" || c === "prevp" ? i ? v[keys[i - 1]] : null : v[last(k)];
          out[k] = was == null || v[k] == null ? null : pct ? was ? (v[k] / was - 1) * 100 : null : add(v[k], -was);
        });
        into.m = pct ? K.spct : K.signed(m);
        into.total = null;
        if (c === "yoy" || c === "yoyp") into.keys1 = keys.filter(function(k) {
          return out[k] != null || v[last(k)] === null || v[k] === null && v[last(k)] !== void 0;
        });
      }
      into.v1 = out;
      return q;
    }
    function one(c, q, all, K) {
      var m = q.m, ks = q.keys1, end = ks[ks.length - 1];
      function change(a2, b2, pct) {
        return a2 == null || b2 == null ? null : pct ? a2 ? (b2 / a2 - 1) * 100 : null : b2 - a2;
      }
      if (c === "avg") return { v: ks.length && all != null ? all / ks.length : null, m: m, sub: "average of " + ks.length + (ks.length === 1 ? " month" : " months") };
      if (c === "prev" || c === "prevp") {
        if (ks.length < 2) return { v: null, m: m, sub: "needs two months under these filters" };
        return { v: change(q.v1[ks[ks.length - 2]], q.v1[end], c === "prevp"), m: c === "prevp" ? K.spct : K.signed(m), sub: K.year(end) + " on " + K.mon(ks[ks.length - 2]) };
      }
      if (!end) return { v: null, m: m, sub: "" };
      var year = end.slice(0, 4), now = {}, was = {}, before = String(+year - 1);
      ks.forEach(function(k) {
        if (k.slice(0, 4) === year) {
          now[k] = 1;
          was[before + k.slice(4)] = 1;
        }
      });
      var a = K.at(was), b = K.at(now);
      if (a == null) return { v: null, m: m, sub: "no lines from " + before + " under these filters" };
      return { v: change(a, b, c === "yoyp"), m: c === "yoyp" ? K.spct : K.signed(m), sub: year + " to date on the same months of " + before };
    }
    function none(c, by) {
      return c === "yoy" || c === "yoyp" || c === "ytdy" ? "No lines from a year before under these filters, so there is no change to show." : c === "ma3" || c === "ma6" ? "A moving average of " + (c === "ma3" ? 3 : 6) + (by ? " needs that many of them under these filters." : " months needs that many months under these filters.") : "";
    }
    return { worked: worked, hollow: hollow, nice: nice2, derive: derive, pairs: pairs, one: one, none: none, value: value, way: way, mid: mid, mean: mean, meanOf: meanOf, each: each, over: over, overOf: overOf, had: had, said: said2 };
  }

  // apps/bridge/src/carried/views/lib/widgets-figures-rules-right.ts
  var names = { cutWidgetsFiguresRulesRight: { figuresRules: figuresRules } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-figures-rules-right.ts", "carried": ["cutWidgetsFiguresRulesRight"], "dropped": [], "where": [] });
})();
