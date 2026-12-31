// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-dctl-does-line-pass.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/dctl-does-line-pass.ts
  function plainObj(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }
  function percent(v) {
    v = Math.round(+v);
    return isFinite(v) ? Math.max(-50, Math.min(50, v)) : 0;
  }
  function withSign(v) {
    return (v > 0 ? "+" : "") + v + "%";
  }
  function dctlPass(F, of, r, skip, has) {
    for (var k in F) {
      if (k === skip || has && !has(k)) continue;
      if (!F[k][of(r, k)]) return false;
    }
    return true;
  }
  function dctlWithin(rows, R, val) {
    if (!plainObj(R) || !Array.isArray(rows) || !Object.keys(R).length) return rows;
    return rows.filter(function(r) {
      for (var m in R) {
        var x = +val(r, m);
        if (!(x >= R[m][0] && x <= R[m][1])) return false;
      }
      return true;
    });
  }
  function dctlKeep(rows, C, F, skip, once) {
    if (Array.isArray(skip)) {
      var F9 = {};
      Object.keys(F || {}).forEach(function(k) {
        if (skip.indexOf(k) < 0) F9[k] = F[k];
      });
      F = F9;
      skip = "";
    }
    if (!plainObj(F) || !plainObj(C) || !Array.isArray(rows) || !Object.keys(F).some(function(d) {
      return d !== skip && C[d] !== void 0;
    })) return rows;
    var of = function(r, d) {
      return r[C[d]];
    }, has = function(d) {
      return C[d] !== void 0;
    }, work = function() {
      return rows.filter(function(r) {
        return dctlPass(F, of, r, skip, has);
      });
    };
    if (!once) return work();
    var key = "keep|" + (skip || "") + "|" + Object.keys(F).sort().filter(function(d) {
      return d !== skip && C[d] !== void 0 && plainObj(F[d]);
    }).map(function(d) {
      return d + "@" + C[d] + ":" + Object.keys(F[d]).filter(function(k) {
        return !!F[d][k];
      }).sort().join(",");
    }).join(";");
    return once(rows, key, work);
  }
  function dctlLevers(what, own, m, measures, word) {
    var out = { f: 1, said: [] };
    if (!plainObj(what)) return out;
    own = Array.isArray(own) ? own : [];
    Object.keys(what).sort().forEach(function(k) {
      var p = percent(what[k]);
      if (!p) return;
      var hit = own.filter(function(L) {
        return L && (L[0] === "w:" + k || L[0] === k);
      })[0] || (k === m ? ["all", ""] : null);
      if (!hit) return;
      var ms = Array.isArray(measures) ? measures.filter(function(x) {
        return x && x.key === k;
      })[0] : null, label = hit[1] || ms && ms.label || k;
      out.f *= 1 + p / 100;
      out.said.push(word(label) + " " + withSign(p));
    });
    return out;
  }

  // apps/bridge/src/carried/views/lib/widgets-dctl-does-line-pass.ts
  var names = { cutWidgetsDctlDoesLinePass: { dctlPass: dctlPass, dctlWithin: dctlWithin, dctlKeep: dctlKeep, dctlLevers: dctlLevers } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-dctl-does-line-pass.ts", "carried": ["cutWidgetsDctlDoesLinePass"], "dropped": [], "where": [] });
})();
