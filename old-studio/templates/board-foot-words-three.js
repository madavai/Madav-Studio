// Made by tools/bridge.mjs from apps/bridge/src/carried/board-foot-words-three.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/board.ts
  function boardRules(ask) {
    var DAY = /^\d{4}-\d{2}-\d{2}$/;
    function num2(v) {
      return typeof v === "number" && isFinite(v) ? v : 0;
    }
    function after(v, p) {
      return num2(v) * (100 + p) / 100;
    }
    function figs(cards, r, bd) {
      var C = ask.cols(bd), R = ask.row(r), out = { cols: C.map(function(x) {
        return { n: x[0], p: x[1], cards: [], now: 0, after: 0 };
      }), now: 0, after: 0 };
      (Array.isArray(cards) ? cards : []).forEach(function(c) {
        if (!c) return;
        var i = ask.col(R, c.k, C.length), x = out.cols[i], v = num2(c.v);
        x.cards.push(c.k);
        x.now += v;
        x.after += after(v, x.p);
        out.now += v;
        out.after += after(v, x.p);
      });
      return out;
    }
    function decide(r, day) {
      var o = ask.row(r);
      if (typeof day === "string" && DAY.test(day)) o.at = day;
      return o;
    }
    function undecide(r) {
      var o = ask.row(r);
      o.at = "";
      return o;
    }
    function decision(cards, r, bd) {
      var C = ask.cols(bd), R = ask.row(r);
      return (Array.isArray(cards) ? cards : []).filter(Boolean).map(function(c) {
        var i = ask.col(R, c.k, C.length);
        return [String(c.n != null ? c.n : c.k), C[i][0], num2(c.v), after(c.v, C[i][1])];
      });
    }
    return { figs: figs, decide: decide, undecide: undecide, decision: decision };
  }

  // packages/ground-values/src/board-cleaning-moving-cards.ts
  function boardCards() {
    var COLS = [["Keep", 0], ["Grow", 10], ["Cut", -100]], DAY = /^\d{4}-\d{2}-\d{2}$/;
    function isObj(v) {
      return !!v && typeof v === "object" && !Array.isArray(v);
    }
    function text(t, n2) {
      return typeof t === "string" || typeof t === "number" ? String(t).replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n2) : "";
    }
    function pct(v) {
      v = Math.round(+v);
      return isFinite(v) ? Math.max(-100, Math.min(200, v)) : null;
    }
    function copy(v) {
      return JSON.parse(JSON.stringify(v));
    }
    function clean(bd) {
      if (bd === true || bd === 1 || isObj(bd) && !Array.isArray(bd.c)) return { c: copy(COLS) };
      if (!isObj(bd)) return null;
      var c = [], seen = {};
      bd.c.slice(0, 20).forEach(function(x) {
        if (!Array.isArray(x) || c.length >= 5) return;
        var n2 = text(x[0], 24), p = pct(x[1]);
        if (!n2 || p === null || seen[n2.toLowerCase()]) return;
        seen[n2.toLowerCase()] = 1;
        c.push([n2, p]);
      });
      return c.length >= 2 ? { c: c } : { c: copy(COLS) };
    }
    function cols(bd) {
      var b = clean(bd);
      return b ? b.c : copy(COLS);
    }
    function names2(bd) {
      return cols(bd).map(function(x) {
        return x[0];
      }).join(", ");
    }
    function rules(bd) {
      return cols(bd).map(function(x) {
        return String(x[1]);
      }).join(", ");
    }
    function parse(nm, rl, bd) {
      var was = cols(bd), N = nm == null ? was.map(function(x) {
        return x[0];
      }) : String(nm).split(",").map(function(s) {
        return text(s, 24);
      }).filter(Boolean);
      var P = rl == null ? was.map(function(x) {
        return x[1];
      }) : String(rl).split(",").map(function(s) {
        return s.trim();
      }).filter(function(s) {
        return s !== "";
      });
      if (N.length < 2 || N.length > 5) return { why: "A board has 2 to 5 columns, their names parted by commas." };
      if (P.some(function(s) {
        return !/^[+-]?\d+(\.\d+)?%?$/.test(s);
      })) return { why: "Each column's rule is a per cent, such as 0, 10 or -100." };
      P = P.map(function(s) {
        return pct(parseFloat(s));
      });
      var c = N.map(function(n2, i) {
        return [n2, P[i] != null ? P[i] : 0];
      });
      var low = c.map(function(x) {
        return x[0].toLowerCase();
      });
      if (low.some(function(x, i) {
        return low.indexOf(x) !== i;
      })) return { why: "Each column needs a name of its own." };
      return { bd: { c: c } };
    }
    function row(r) {
      var o = { p: {}, at: "" };
      if (!isObj(r)) return o;
      var n2 = 0;
      if (isObj(r.p)) Object.keys(r.p).forEach(function(k) {
        var nm = text(k, 120), v = Math.round(+r.p[k]);
        if (!nm || !(v >= 1 && v <= 4) || n2 >= 200) return;
        o.p[nm] = v;
        n2++;
      });
      if (typeof r.at === "string" && DAY.test(r.at)) o.at = r.at;
      return o;
    }
    function table(t) {
      var out = {}, n2 = 0;
      if (!isObj(t)) return out;
      Object.keys(t).forEach(function(k) {
        if (n2 >= 200 || typeof k !== "string" || k.length > 120 || !/^[^|]{1,60}\|[\w-]{1,40}$/.test(k)) return;
        var r = row(t[k]);
        if (!Object.keys(r.p).length && !r.at) return;
        out[k] = r;
        n2++;
      });
      return out;
    }
    function col(r, card, n2) {
      var v = row(r).p[text(card, 120)] || 0;
      return v < (n2 || COLS.length) ? v : 0;
    }
    function move(r, card, c, n2) {
      var o = row(r), k = text(card, 120);
      if (!k) return o;
      n2 = n2 || COLS.length;
      c = Math.round(+c);
      if (!(c >= 0 && c < n2)) return o;
      if (c) o.p[k] = c;
      else delete o.p[k];
      o.at = "";
      return o;
    }
    function next(r, card, n2, by) {
      n2 = n2 || COLS.length;
      var c = col(r, card, n2);
      return move(r, card, ((c + (by === -1 ? -1 : 1)) % n2 + n2) % n2, n2);
    }
    return { COLS: copy(COLS), clean: clean, cols: cols, names: names2, rules: rules, parse: parse, row: row, table: table, col: col, move: move, next: next };
  }

  // packages/ground-words/src/board-foot-words-three.ts
  var num = function(v) { return typeof v === "number" && isFinite(v) ? v : 0 };
  var W = {
    en: { now: "Now", aft: "after the board", on: "Decided on", not: "Not decided" },
    fr: { now: "Maintenant", aft: "apr\xE8s le tableau", on: "D\xE9cid\xE9 le", not: "Pas d\xE9cid\xE9" },
    es: { now: "Ahora", aft: "tras el tablero", on: "Decidido el", not: "Sin decidir" }
  };
  function boardSays(f, o) {
    o = o || {};
    var w = W[o.lang] || W.en, fmt = typeof o.fmt === "function" ? o.fmt : function(v) { return String(Math.round(v)) }, ch = num(f && f.after) - num(f && f.now);
    return w.now + " " + fmt(num(f && f.now)) + " \xB7 " + w.aft + " " + fmt(num(f && f.after)) + ", " + (ch > 0 ? "+" : ch < 0 ? "\u2212" : "") + fmt(Math.abs(ch)) + " \xB7 " + (o.at ? w.on + " " + o.at : w.not);
  }

  // apps/bridge/src/carried/board-foot-words-three.ts
  var names = { cutBoardFootWordsThree: { boardCards: boardCards, boardRules: boardRules, boardSays: boardSays } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/board-foot-words-three.ts", "carried": ["cutBoardFootWordsThree"], "dropped": [], "where": [] });
})();
