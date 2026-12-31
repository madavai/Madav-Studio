// Made by tools/bridge.mjs from apps/bridge/src/carried/names-value-named-ordered.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/names.ts
  function namesRules(ask) {
    var DIGITS = /^-?\d*\.?\d+(?:e[-+]?\d+)?$/i, MONEY = /^(-?)([^\d\s.,:%-]{1,4}) ?(\d[\d,]*(?:\.\d+)?|\.\d+)$/, HOURS = /^(-?)(\d+):([0-5]\d)(?::([0-5]\d))?$/, SIGNS = null, READ = /* @__PURE__ */ new Map();
    function has(o, k) {
      return Object.prototype.hasOwnProperty.call(o, k);
    }
    function known(t) {
      if (!SIGNS) {
        SIGNS = {};
        var S = ask.signs() || {};
        Object.keys(S).forEach(function(k) {
          SIGNS[k] = 1;
          SIGNS[String(S[k]).trim().toUpperCase()] = 1;
        });
      }
      return has(SIGNS, t.toUpperCase());
    }
    function read0(s) {
      var m;
      if (DIGITS.test(s)) return { v: +s, s: "" };
      if (/%$/.test(s)) return DIGITS.test(s.slice(0, -1)) ? { v: full(+s.slice(0, -1) / 100), s: "%" } : null;
      if ((m = MONEY.exec(s)) && known(m[2]) && (m[3].indexOf(",") < 0 || /^\d{1,3}(,\d{3})+(\.\d+)?$/.test(m[3]))) return { v: +(m[1] + m[3].replace(/,/g, "")), s: m[2].toUpperCase() };
      m = HOURS.exec(s);
      if (!m) return null;
      s = (m[1] ? -1 : 1) * (+m[2] * 3600 + m[3] * 60 + (+m[4] || 0)) / 86400;
      return { v: full(s), x: s, s: ":" };
    }
    function read(t) {
      t = String(t == null ? "" : t);
      if (t.length > 40 || !/\d/.test(t)) return null;
      var r = READ.get(t);
      if (r === void 0) {
        if (READ.size > 2e4) READ.clear();
        READ.set(t, r = read0(t));
      }
      return r;
    }
    function fig(t) {
      var r = read(t);
      return r ? r.v : null;
    }
    function sign(t) {
      var r = read(t);
      return r ? r.s : null;
    }
    function full(v) {
      return +v.toPrecision(15);
    }
    function id(v) {
      var s = v * 86400, n = Math.round(s);
      return n && Math.abs(n) < 1e9 && Math.abs(s - n) <= 1e-14 * Math.abs(n) ? "s" + n : String(full(v));
    }
    function show(t, f) {
      var x, w;
      t = String(t == null ? "" : t);
      if (/%$/.test(t)) return DIGITS.test(t.slice(0, -1)) ? t : null;
      if (!f || !/^(cur|dur|pct)$/.test(f.k) || !DIGITS.test(t)) return null;
      x = full(+t);
      if (f.k === "pct") return String(full(x * 100)) + "%";
      w = ask.figWords(x, f);
      if (w && f.k === "cur" && f.th !== 0) w = w.replace(/\d+/, function(n) {
        return n.replace(/\B(?=(\d{3})+$)/g, ",");
      });
      return w && fig(w) !== null && id(fig(w)) === id(x) && sign(w) ? w : null;
    }
    function bare(t) {
      var r = read(t);
      return r ? r.s === ":" ? String(r.x) : String(full(r.v)) : String(t);
    }
    function look(names2, d, th) {
      var s = null, two = false, least = 9;
      (names2 || []).forEach(function(t) {
        var r = read(t), at;
        if (!r || !r.s) return;
        if (s === null) s = r.s;
        else if (s !== r.s) two = true;
        at = String(t).indexOf(".");
        least = Math.min(least, at < 0 ? 0 : String(t).length - at - 1);
      });
      if (s === null || two) return null;
      var L = { s: s };
      if (s !== "%" && s !== ":") {
        L.d = d == null ? least : d;
        if (th === 0) L.th = 0;
      }
      return L;
    }
    function worn(v, L) {
      if (!L || !L.s) return null;
      if (L.s === "%") return String(full(v * 100)) + "%";
      var S = ask.signs() || {}, cur = Object.keys(S).filter(function(k) {
        return String(S[k]).trim().toUpperCase() === L.s;
      })[0] || L.s;
      return show(String(v), L.s === ":" ? { k: "dur" } : L.th === 0 ? { k: "cur", cur: cur, d: L.d, th: 0 } : { k: "cur", cur: cur, d: L.d });
    }
    var CODE = /^0\d+$/;
    var MOST = 5e3;
    function kept(stood, now, M, L, bare2) {
      var on = {}, x = [], seen = {}, had = {}, anew = {};
      M = M || {};
      (stood || []).concat(M.x || []).forEach(function(t) {
        had["$" + t] = 1;
      });
      L = M.s ? M : L || {};
      (now || []).forEach(function(t) {
        var r;
        on["$" + t] = 1;
        if (!has(had, "$" + t) && (r = read(t))) anew[id(r.v)] = 1;
      });
      (M.x || []).concat(stood || []).forEach(function(t) {
        var r;
        if (has(on, "$" + t) || has(seen, "$" + t)) return;
        seen["$" + t] = 1;
        r = read(t);
        if (r && now === null) x.push(t);
        else if (r && !has(anew, id(r.v)) && worn(r.x === void 0 ? r.v : r.x, L) !== t && !(bare2 && !r.s && String(+t) === t)) x.push(t);
      });
      var o = {};
      if (L.s) {
        o.s = L.s;
        if (L.d != null) o.d = L.d;
        if (L.th === 0) o.th = 0;
      }
      if (x.length) o.x = x.slice(-MOST);
      return o.s || o.x ? o : null;
    }
    function one(names2, stood, how, M) {
      var is = {}, was = {}, by2 = {}, wasBy = {}, figs = {}, wasFig = {}, plain = {}, wasPlain = {}, own = {};
      var put = function(l, is2, by3, figs2, plain2) {
        (l || []).forEach(function(t) {
          var r = read(t), k;
          is2["$" + t] = 1;
          if (!r) return;
          k = id(r.v);
          if (r.s) {
            if (!has(by3, r.s + "|" + k)) by3[r.s + "|" + k] = t;
          } else if (!has(plain2, k)) plain2[k] = t;
          if (!has(figs2, k)) figs2[k] = t;
          else if (figs2[k] !== t) figs2[k] = null;
        });
      };
      put(stood, is, by2, figs, plain);
      if (how && M) put(M.x, was, wasBy, wasFig, wasPlain);
      var now = {};
      names2.forEach(function(t) {
        now["$" + t] = 1;
      });
      if (how && how !== "list") names2.forEach(function(t) {
        var r = read(t), k;
        if (!r) return;
        k = id(r.v);
        own[k] = (own[k] || 0) | (r.s ? 1 : 2);
      });
      return names2.map(function(t) {
        var r = has(is, "$" + t) || CODE.test(t) ? null : read(t), f, k, two;
        if (!r) return t;
        f = id(r.v);
        k = r.s + "|" + f;
        if (how === "again" && r.s && figs[f]) return figs[f];
        if (has(was, "$" + t)) return t;
        if (how === "again" && figs[f]) return figs[f];
        if (how === "typed" && figs[f] && !has(now, "$" + figs[f])) return t;
        two = !how || own[f] === 3;
        if (r.s) return has(by2, k) ? by2[k] : by2[k] = has(wasBy, k) ? wasBy[k] : !two && has(plain, f) ? plain[f] : !two && has(wasPlain, f) ? wasPlain[f] : how && M && M.s === r.s && worn(r.x === void 0 ? r.v : r.x, M) || t;
        return two || figs[f] === null ? t : figs[f] || wasFig[f] || (wasFig[f] === null ? t : worn(r.v, M) || t);
      });
    }
    function by(d) {
      return d && (Array.isArray(d.mine) && d.mine.length ? d.mine : d.sheet) || void 0;
    }
    function places(hand, names2) {
      var M = /* @__PURE__ */ new Map(), C = typeof Intl === "object" && Intl.Collator ? new Intl.Collator().compare : function(a, b) {
        return a.localeCompare(b);
      }, n = 0;
      (hand || []).forEach(function(t) {
        t = String(t);
        if (!M.has(t)) M.set(t, n++);
      });
      Array.from(new Set(names2)).filter(function(t) {
        return !M.has(t);
      }).sort(C).forEach(function(t) {
        M.set(t, n++);
      });
      return M;
    }
    function sorter(names2, on) {
      if (Array.isArray(on)) {
        var M = places(on, (names2 || []).map(String)), last = function(t) {
          return t === "\uFFFF" ? Infinity : ask.empty(t) ? 1e12 : M.has(t) ? M.get(t) : 1e11;
        };
        return function(a, b) {
          var x = last(String(a)), y = last(String(b));
          return x === y ? 0 : x < y ? -1 : 1;
        };
      }
      if (!on || !(names2 || []).some(function(t) {
        return !!sign(t);
      })) return null;
      return function(a, b) {
        var x = fig(a), y = fig(b);
        if (x === null || y === null) return x === null ? y === null ? String(a).localeCompare(String(b)) : 1 : -1;
        return x - y || String(a).localeCompare(String(b));
      };
    }
    function several(names2, sep, ons) {
      if (!ons.some(Array.isArray)) return null;
      var P = /* @__PURE__ */ new Map(), part = function(t) {
        var x = P.get(t);
        if (!x) P.set(t, x = String(t).split(sep));
        return x;
      }, S = ons.map(function(on, j) {
        return sorter(names2.map(function(t) {
          return part(t)[j];
        }), on);
      });
      return function(a, b) {
        var x = part(a), y = part(b), j, c = 0;
        for (j = 0; j < ons.length && !c; j++) c = S[j] ? S[j](x[j], y[j]) : String(x[j]).localeCompare(String(y[j]));
        return c;
      };
    }
    function ordered(keys, nm, on) {
      var N = {}, l = keys.filter(function(k) {
        return k !== "~";
      }), byN;
      l.forEach(function(k) {
        N[k] = nm(k);
      });
      byN = typeof on === "function" ? on(l.map(function(k) {
        return N[k];
      })) : sorter(l.map(function(k) {
        return N[k];
      }), on);
      l.sort(function(a, b) {
        return byN ? byN(N[a], N[b]) : N[a].localeCompare(N[b]);
      });
      return l.length < keys.length ? l.concat("~") : l;
    }
    var FOUND = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    function key(t, on) {
      var r = read(t);
      return r && (r.s ? on : String(+t) === t) ? "#" + id(r.v) : "=" + t;
    }
    function meet(names2, nm, a, b) {
      if (!Array.isArray(names2)) return [];
      nm = String(nm);
      a = a === 1;
      b = b === 1;
      if (!a && !b) {
        var i = names2.indexOf(nm);
        return i < 0 ? [] : [i];
      }
      var F = FOUND && FOUND.get(names2);
      if (!F || F.n !== names2.length || F.a !== a) {
        F = { n: names2.length, a: a, by: /* @__PURE__ */ new Map() };
        names2.forEach(function(t, j) {
          t = String(t);
          [key(t, a), "=" + t].forEach(function(k, x, l2) {
            if (x && k === l2[0]) return;
            if (F.by.has(k)) F.by.get(k).push(j);
            else F.by.set(k, [j]);
          });
        });
        if (FOUND) FOUND.set(names2, F);
      }
      var l = F.by.get(key(nm, b)) || [], m = F.by.get("=" + nm) || [];
      return m.length && l.indexOf(m[0]) < 0 ? l.concat(m).sort(function(x, y) {
        return x - y;
      }) : l;
    }
    return { fig: fig, sign: sign, show: show, bare: bare, look: look, kept: kept, one: one, by: by, places: places, sorter: sorter, several: several, ordered: ordered, meet: meet };
  }

  // apps/bridge/src/carried/names-value-named-ordered.ts
  var names = { cutNamesValueNamedOrdered: { namesRules: namesRules } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/names-value-named-ordered.ts", "carried": ["cutNamesValueNamedOrdered"], "dropped": [], "where": [] });
})();
