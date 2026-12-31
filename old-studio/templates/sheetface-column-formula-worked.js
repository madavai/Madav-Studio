// Made by tools/bridge.mjs from apps/bridge/src/carried/sheetface-column-formula-worked.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    for (var i2 = 0; i2 < order.length; i2 += 1) hang(shared, offered, list, order[i2]);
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

  // packages/ground-formulas/src/sheetface-column-formula-worked.ts
  function digits(v) {
    if (typeof v !== "number" || !v || Math.abs(v) >= 1e-6) return String(v);
    var m = /^(-?)(\d)(?:\.(\d+))?e-(\d+)$/.exec(String(v));
    return m ? m[1] + "0." + "0".repeat(+m[4] - 1) + m[2] + (m[3] || "") : String(v);
  }
  function columnWorks(S, X, d, wait, all) {
    var out = {}, n = d.rows.length, left = (d.calc || []).filter(function(c) {
      var h = d.made && d.made[c && c.id];
      return c && c.kind === "fm" && c.id && c.name && (all || !Array.isArray(h) || h.length !== n);
    });
    var dd = Object.assign({}, d, { made: Object.assign({}, d.made) }), own = function(k) {
      return left.some(function(c) {
        return S.ownKey(c) === k;
      });
    };
    left.forEach(function(c) {
      delete dd.made[c.id];
    });
    function one(c) {
      if (!S.fmStands(dd, c)) return Promise.resolve([]);
      var keys = S.fmKeys(c.fm), form = {}, fas = {}, mo = null;
      for (var j = 0; j < keys.length; j++) {
        var o1 = (dd.calc || []).filter(function(x) {
          return x && x.id && x.name && S.ownKey(x) === keys[j];
        })[0];
        if (!o1 || !(form[j] = S.readAs(dd, o1))) continue;
        fas[j] = o1.fa;
        S.fmKeys(form[j]).forEach(function(k) {
          if (keys.indexOf(k) < 0) keys.push(k);
        });
      }
      Object.keys(form).forEach(function(j2) {
        (mo = mo || {})[j2] = { fm: form[j2], fa: fas[j2], of: [], by: X.rekeyed(form[j2], function(k) {
          return "s" + keys.indexOf(k);
        }) };
      });
      var vals = keys.map(function(k) {
        return S.columnOf(dd, S.keyNow(dd, k) || k).vals;
      }), m = Math.max(1, keys.length), way = {};
      vals.forEach(function(v, i) {
        if (v.some(function(x) {
          return typeof x === "number";
        })) way[i] = 1;
      });
      var t = X.unkeyed(c.fm, n, function(k) {
        return keys.indexOf(k);
      }), s = X.lazy({ n: n + 1, m: m + 1, way: way, tg: d.sheet && d.sheet.tg, at: function(slot, r2) {
        var v = r2 && vals[slot] ? vals[slot][r2 - 1] : null;
        return v == null ? "" : digits(v);
      } }), got = new Array(n), r = 1, text = false, z;
      s = X.act(s, { k: "edit", box: { r0: 1, r1: n, c0: m, c1: m }, t: X.guarded(t), asis: !c.fa });
      if (mo) s = X.owned(X.looks(s, "-"), mo);
      return new Promise(function(go) {
        (function on() {
          for (z = Math.min(n, r + 2e4 - 1); r <= z; r++) {
            var x = X.result(s, r, m), v = x ? x.v : null;
            if (v && typeof v === "object") v = null;
            else if (typeof v === "boolean") v = x.t;
            else if (typeof v === "number" && x.t !== "" && isNaN(+x.t)) v = x.t;
            if (v === "") v = null;
            if (typeof v === "string") text = true;
            got[r - 1] = v === void 0 ? null : v;
          }
          if (r <= n) {
            wait(on);
            return;
          }
          if (!c.is) c.is = text ? "dim" : c.avg ? "avg" : "sum";
          delete c.avg;
          if (c.is === "dim") got.forEach(function(v2, i) {
            if (typeof v2 === "number") got[i] = String(v2);
          });
          else if (text) got.forEach(function(v2, i) {
            if (typeof v2 === "string") got[i] = null;
          });
          go(got);
        })();
      });
    }
    return (function next() {
      if (!left.length) return Promise.resolve(out);
      var i = 0;
      while (i < left.length - 1 && S.fmKeys(left[i].fm).some(own)) i++;
      if (S.fmKeys(left[i].fm).some(own)) i = 0;
      var c = left.splice(i, 1)[0];
      return one(c).then(function(l) {
        out[c.id] = dd.made[c.id] = l;
        return next();
      });
    })();
  }

  // apps/bridge/src/carried/sheetface-column-formula-worked.ts
  var names = { cutSheetfaceColumnFormulaWorked: { digits: digits, columnWorks: columnWorks } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sheetface-column-formula-worked.ts", "carried": ["cutSheetfaceColumnFormulaWorked"], "dropped": [], "where": [] });
})();
