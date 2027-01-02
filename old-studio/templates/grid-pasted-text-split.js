// Made by tools/bridge.mjs from apps/bridge/src/carried/grid-pasted-text-split.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    var order = list.carried.slice().sort(function(a, b) { return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0) });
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

  // packages/ground-values/src/grid-pasted-text-split.ts
  function typedCells() {
    function list(v) {
      return Array.isArray(v) ? v : [];
    }
    function table(cells, lim) {
      var g = (list(cells).length ? cells : [["", "", ""], ["", "", ""], ["", "", ""]]).map(function(r) {
        return list(r).slice(0, lim.cols);
      }).slice(0, lim.rows), w = 1;
      g.forEach(function(r) {
        w = Math.max(w, r.length);
      });
      g.forEach(function(r) {
        while (r.length < w) r.push("");
      });
      return g;
    }
    var PASTED = null;
    function line1(t) {
      return t.replace(/\s+/g, " ").trim();
    }
    function plain(v) {
      var t = String(v == null ? "" : v);
      return (/[\r\n]/.test(t) ? t.replace(/\r\n?/g, "\n").split("\n").map(line1).join("\n").trim() : line1(t)).slice(0, 32767);
    }
    function split(t) {
      t = t.replace(/\r\n?/g, "\n").replace(/\n+$/, "");
      if (t.indexOf('"') < 0) return t.split("\n").map(function(l) {
        return l.split("	");
      });
      var rows = [], row = [], at = 0, q = /"((?:[^"]|"")*)"(?=[\t\n]|$)/y, p = /[^\t\n]*/y, m;
      for (; ; ) {
        q.lastIndex = p.lastIndex = at;
        m = q.exec(t);
        if (m) {
          row.push(m[1].replace(/""/g, '"'));
          at = q.lastIndex;
        } else {
          row.push(p.exec(t)[0]);
          at = p.lastIndex;
        }
        if (at >= t.length) {
          rows.push(row);
          return rows;
        }
        if (t.charAt(at) === "\n") {
          rows.push(row);
          row = [];
        }
        at++;
      }
    }
    function paste(cells, r, c, text, lim) {
      var t = text == null ? "" : String(text);
      if (!t || !/\t|\n[\r\n]*[^\r\n]/.test(t)) return null;
      var fresh = !cells.length && !r && !c;
      if (fresh && PASTED && PASTED.t === t && PASTED.rows === lim.rows && PASTED.cols === lim.cols) return PASTED.got;
      var g = cells.map(function(x) {
        return x.slice();
      }), lines = split(t), cut = false;
      lines.forEach(function(ln, i) {
        var rr = r + i;
        if (rr >= lim.rows) {
          cut = true;
          return;
        }
        while (g.length <= rr) g.push([]);
        ln.forEach(function(v, j) {
          var cc = c + j;
          if (cc >= lim.cols) {
            cut = true;
            return;
          }
          while (g[rr].length <= cc) g[rr].push("");
          g[rr][cc] = plain(v);
        });
      });
      var got = { cells: table(g, lim), at: [Math.min(g.length - 1, r + lines.length - 1), c], rows: lines.length, cut: cut };
      if (fresh) PASTED = { t: t, rows: lim.rows, cols: lim.cols, got: got };
      return got;
    }
    function more(cells, what, lim) {
      var g = table(cells, lim);
      if (what === "col") {
        if (g[0].length >= lim.cols) return null;
        g.forEach(function(r) {
          r.push("");
        });
        return g;
      }
      if (g.length >= lim.rows) return null;
      g.push(g[0].map(function() {
        return "";
      }));
      return g;
    }
    function less(cells, what, i) {
      var g = cells.map(function(x) {
        return x.slice();
      });
      if (what === "col") {
        if (g[0].length <= 1) return null;
        g.forEach(function(r) {
          r.splice(i, 1);
        });
        return g;
      }
      if (g.length <= 1) return null;
      g.splice(i, 1);
      return g;
    }
    return { table: table, line1: line1, plain: plain, paste: paste, more: more, less: less, pasted: function() {
      PASTED = null;
    } };
  }

  // apps/bridge/src/carried/grid-pasted-text-split.ts
  var names = { cutGridPastedTextSplit: { typedCells: typedCells } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/grid-pasted-text-split.ts", "carried": ["cutGridPastedTextSplit"], "dropped": [], "where": [] });
})();
