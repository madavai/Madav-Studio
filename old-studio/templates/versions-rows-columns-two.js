// Made by tools/bridge.mjs from apps/bridge/src/carried/versions-rows-columns-two.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // apps/bridge/src/carried/versions-rows-columns-two.ts
  var names = {
    cutVersionsRowsColumnsTwo: { matchHeads: matchHeads, rowKey: rowKey, inOrder: inOrder, ownFormula: ownFormula, sortedWay: sortedWay, changedRows: changedRows, alikeFaces: alikeFaces }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/versions-rows-columns-two.ts", "carried": ["cutVersionsRowsColumnsTwo"], "dropped": [], "where": [] });
})();
