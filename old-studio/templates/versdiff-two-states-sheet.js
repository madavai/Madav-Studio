// Made by tools/bridge.mjs from apps/bridge/src/carried/versdiff-two-states-sheet.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) {
    return (typeof x === "object" || typeof x === "function") && x !== null;
  };
  function carry(shared, offered, list2) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list2.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name = offers[i];
      if (!list2.carried.includes(name) && !list2.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list2.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order2 = list2.carried.slice().sort(function(a, b) {
      return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0);
    });
    for (var i3 = 0; i3 < order2.length; i3 += 1) hang(shared, offered, list2, order2[i3]);
  }
  function hang(shared, offered, list2, name) {
    if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
      throw new Error("The bridge (".concat(list2.from, '): "').concat(name, '" is still asked for by an old script, and the moved part does not offer it.'));
    }
    var steps = name.split(".");
    var last = steps.pop();
    var holder = shared;
    for (var i = 0; i < steps.length; i += 1) {
      var next = holder[steps[i]];
      if (!isHolder(next) && list2.where.includes(name)) return;
      if (!isHolder(next)) {
        throw new Error("The bridge (".concat(list2.from, '): "').concat(name, '" cannot be hung, because "').concat(steps.slice(0, i + 1).join("."), '" is not there yet. What offers it must stand earlier in the page.'));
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

  // packages/ground-counting/src/versdiff-two-states-sheet.ts
  var NAMES = { b: "Bold", i: "Italic", u: "Underline", s: "Strikethrough", font: "Font", pt: "Text size", fw: "Weight", c: "Text colour", hl: "Highlight", "case": "Case", al: "Align", an: "Align", lh: "Line height", fill: "Fill colour", fill2: "Fill colour", ga: "Fill colour", dir: "Direction", list: "Bullets", wrap: "Wrap", ind: "Indent" };
  var TABLE = { total: "Total row", head: "Header row", band: "Banded rows", bcol: "Banded columns", fcol: "First column", lcol: "Last column", st: "Table style", cv: "Colour by value", fl: "Filters", dv: "In cells", gb: "Groups", og: "Groups", fzr: "Freeze", fzc: "Freeze" };
  var QUIET = { hc: 1, hr: 1, fr: 1, ln: 1 };
  function low(t) {
    return String(t == null ? "" : t).replace(/\s+/g, " ").trim().toLowerCase();
  }
  function list(v) {
    return Array.isArray(v) ? v : [];
  }
  function js(v) {
    return v && typeof v === "object" && !Array.isArray(v) ? "{" + Object.keys(v).sort().map(function(k) {
      return k + ":" + js(v[k]);
    }).join() + "}" : JSON.stringify(v === void 0 ? null : v);
  }
  function none(v) {
    return v == null || v === 0 || v === "" || v === false || v === "none" || typeof v === "object" && !Object.keys(v).length;
  }
  function own(c, P) {
    return P.sources.ownKey(c);
  }
  function frame(d, P) {
    var S = P.sources, k = d.sheet && typeof d.sheet === "object" ? d.sheet : {}, T = Array.isArray(d.typed) && d.typed.length ? d.typed : null, L = d.labels || {}, by = {}, had = {}, f = { d: d, k: k, T: T, n: T ? T.length : S.rowsOf(d) + 1, h: T ? S.headAt(d) : 0, look: d.look || {} };
    f.at = T ? S.rowsAt(d) : null;
    f.head = T ? list(T[f.h]).map(String) : d.cols.map(function(c) {
      return String(L[c] == null ? c : L[c]);
    });
    d.cols.forEach(function(c) {
      by[low(L[c] == null ? c : L[c]).slice(0, 60)] = c;
    });
    f.file = T ? S.labelled(f.head).map(function(t, i) {
      var c = by[low(t)];
      if (c === void 0 || had[c]) return "#" + i;
      had[c] = 1;
      return c;
    }) : d.cols.slice();
    f.keys = f.file.concat(list(d.calc).map(function(z) {
      return own(z, P);
    }));
    f.place = {};
    f.file.forEach(function(c, i) {
      f.place[c] = i;
    });
    f.row = function(i) {
      return f.at ? f.at[i] : i;
    };
    f.order = (S.look.clean({ order: f.look.order }, f.keys).order || f.keys).slice();
    f.shown = {};
    f.order.forEach(function(c, i) {
      f.shown[c] = i;
    });
    var R = S.renamed(d).labels || {};
    f.name = function(c) {
      var i = f.place[c], q;
      if (R[c] != null && d.cols.indexOf(c) >= 0) return String(R[c]);
      q = list(d.calc).filter(function(x) {
        return own(x, P) === c;
      })[0];
      return q ? String(q.name) : (i === void 0 ? "" : String(f.head[i] || "").trim()) || "Column " + ((i || 0) + 1);
    };
    f.words = function(a, b) {
      return T ? T.slice(a, b) : S.cells(d, { from: Math.max(0, a - 1), to: b - 1, head: a === 0 });
    };
    f.over = S.laidOver(k);
    f.fills = !!list(k.ov).length;
    f.fm = {};
    list(k.fm).forEach(function(x) {
      (f.fm[x[0]] = f.fm[x[0]] || {})[x[1]] = x[2];
    });
    f.rows = Math.max(+k.n || 0, f.n ? f.row(f.n - 1) + 1 : 0);
    f.total = !!(k.tb && k.tb.total) || !!(f.look.tb && f.look.tb.total);
    return f;
  }
  function rowsTo(A, B, from) {
    var to = {};
    from.forEach(function(i, j) {
      if (i >= 0) to[A.row(i)] = B.row(j);
    });
    to[A.row(A.h)] = B.row(B.h);
    return function(r) {
      if (to[r] !== void 0) return to[r];
      if (A.total && B.total && r === A.rows - 1) return B.rows - 1;
      for (var q = r - 1, n = 1; q >= 0 && n < 200; q--, n++) if (to[q] !== void 0) {
        r = to[q] + n;
        return r < B.rows ? r : -1;
      }
      return -1;
    };
  }
  function worn(f) {
    var o = { W: {}, C: /* @__PURE__ */ new Map(), runs: {} }, l = f.look, put = function(r, c, k, v) {
      var id = r + "|" + f.file[c], x;
      if (f.file[c] === void 0) return;
      x = o.C.get(id);
      if (!x) o.C.set(id, x = { r: r, c: f.file[c] });
      x[k] = v;
    };
    list(f.k.wr).forEach(function(q) {
      if (f.file[q[0]] !== void 0) o.W[f.file[q[0]]] = Object.assign({}, q[1]);
    });
    ["f", "nf", "bd", "runs"].forEach(function(k) {
      list(f.k[k]).forEach(function(q) {
        put(q[0], q[1], k, q[2]);
      });
    });
    Object.keys(l.wear || {}).forEach(function(c) {
      var nf = (o.W[c] || {}).nf, w = o.W[c] = Object.assign({}, l.wear[c]);
      if (nf && !w.nf) w.nf = nf;
    });
    [["top", 0], ["end", f.rows - 1]].forEach(function(q) {
      var at = l[q[0]] || {};
      if (q[1] < 0) return;
      Object.keys(at).forEach(function(c) {
        var id = q[1] + "|" + c;
        o.C.set(id, Object.assign(o.C.get(id) || {}, { r: q[1], c: c, f: at[c].f || 0, nf: at[c].nf || (o.W[c] || {}).nf || 0, bd: at[c].bd || 0 }));
      });
    });
    o.eff = function(r, c) {
      var w = o.W[c] || {}, x = o.C.get(r + "|" + c) || {}, y = {};
      ["f", "nf", "bd", "runs"].forEach(function(k) {
        y[k] = x[k] !== void 0 ? x[k] || null : w[k] || null;
      });
      return y;
    };
    return o;
  }
  function apart(a, b) {
    var o = {}, x = a.f || {}, y = b.f || {}, put = function(n, p, q) {
      if (js(none(p) ? null : p) !== js(none(q) ? null : q)) o[n] = [none(q), js(q)];
    };
    Object.keys(Object.assign({}, x, y)).forEach(function(k) {
      put(NAMES[k] || "Style", x[k], y[k]);
    });
    put("Number format", a.nf, b.nf);
    put("Borders", a.bd, b.bd);
    put("Words in a cell", a.runs, b.runs);
    return o;
  }
  function boxes(cells) {
    var L = [], up = {}, l = cells.slice().sort(function(a, b) {
      return a[0] - b[0] || a[1] - b[1];
    }), i, q, k, z = [];
    for (i = 0; i < l.length; i++) {
      q = L[L.length - 1];
      if (q && q.r0 === l[i][0] && q.c1 === l[i][1] - 1) q.c1++;
      else L.push({ r0: l[i][0], r1: l[i][0], c0: l[i][1], c1: l[i][1] });
    }
    L.forEach(function(b) {
      k = b.c0 + ":" + b.c1;
      q = up[k];
      if (q && q.r1 === b.r0 - 1) q.r1 = b.r1;
      else {
        up[k] = b;
        z.push(b);
      }
    });
    return z;
  }
  function span(b, P) {
    var A = P.formula.addr;
    return b.r0 === b.r1 && b.c0 === b.c1 ? A(b.r0, b.c0) : A(b.r0, b.c0) + ":" + A(b.r1, b.c1);
  }
  function short(l) {
    return l.slice(0, 3).join(", ") + (l.length > 3 ? "\u2026" : "");
  }
  function diffLooks(was, now, M, from, P) {
    if (!was || !now || !Array.isArray(was.cols) || !Array.isArray(now.cols)) return [];
    var S = P.sources, A = frame(was, P), B = frame(now, P), a = worn(A), b = worn(B), to, pair = {}, items = {}, by = {}, out = [];
    M = M || matchHeads(A.head, B.head, P.sources.labelled);
    if (!from) {
      from = [];
      if (A.n === B.n) for (var i = 0; i < A.n; i++) from.push(i);
    }
    to = rowsTo(A, B, from);
    var back = {};
    M.heads.forEach(function(q) {
      pair[A.file[q[0]]] = B.file[q[1]];
    });
    list(was.calc).forEach(function(c) {
      if (B.keys.indexOf(own(c, P)) >= 0) pair[own(c, P)] = own(c, P);
    });
    Object.keys(pair).forEach(function(c) {
      back[pair[c]] = c;
    });
    var add = function(name, off, kind, v) {
      var k = (off ? 1 : 0) + name, x = items[k] = items[k] || { name: name, off: !!off, cols: [], cells: [], rows: [], more: [] };
      if (kind) x[kind].push(v);
    };
    var C = {};
    B.keys.forEach(function(c) {
      var o = back[c];
      if (o === void 0) return;
      C[c] = apart(a.W[o] || {}, b.W[c] || {});
      Object.keys(C[c]).forEach(function(n) {
        add(n, C[c][n][0], "cols", c);
      });
    });
    var seen = /* @__PURE__ */ new Set(), cell = function(r0, c0, r, c) {
      var id = r + "|" + c, d;
      if (seen.has(id)) return;
      seen.add(id);
      d = apart(a.eff(r0, c0), b.eff(r, c));
      Object.keys(d).forEach(function(n) {
        if (C[c][n] && C[c][n][1] === d[n][1]) return;
        add(n, d[n][0], "cells", [r, B.shown[c]]);
      });
    }, rowOf = /* @__PURE__ */ new Map();
    a.C.forEach(function(x) {
      var r = to(x.r), c = pair[x.c];
      rowOf.set(r, x.r);
      if (r >= 0 && c !== void 0) cell(x.r, x.c, r, c);
    });
    if (b.C.size) {
      from.forEach(function(i2, j) {
        if (i2 >= 0) rowOf.set(B.row(j), A.row(i2));
      });
      rowOf.set(B.row(B.h), A.row(A.h));
      if (A.total && B.total) rowOf.set(B.rows - 1, A.rows - 1);
    }
    b.C.forEach(function(x) {
      var r0 = rowOf.get(x.r), c0 = back[x.c];
      if (r0 !== void 0 && c0 !== void 0) cell(r0, c0, x.r, x.c);
    });
    var wide = function(f, c) {
      return (f.look.cw || {})[c] || f.place[c] !== void 0 && list(f.k.cw)[f.place[c]] || 0;
    }, high = function(f) {
      var o = Object.assign({}, f.k.rh);
      if (list(f.look.high)[0]) o[0] = f.look.high[0];
      return o;
    }, hid = function(f) {
      var o = {};
      list(f.look.hide).forEach(function(c) {
        o[c] = 1;
      });
      list(f.k.tb && f.k.tb.hc).forEach(function(c) {
        o[f.file[c]] = 1;
      });
      return o;
    };
    var h0 = hid(A), h1 = hid(B), t0 = high(A), t1 = high(B), T1 = {}, s0 = {}, s1 = {};
    B.keys.forEach(function(c) {
      var o = back[c];
      if (o === void 0) return;
      if (Math.abs(wide(A, o) - wide(B, c)) > 5e-3) add("Column width", false, "cols", c);
      if (!h0[o] !== !h1[c]) add(h1[c] ? "Hidden now" : "Shown again", false, "cols", c);
    });
    Object.keys(t0).forEach(function(r) {
      var q = to(+r);
      if (q >= 0) T1[q] = t0[r];
    });
    Object.keys(Object.assign({}, T1, t1)).forEach(function(r) {
      if ((T1[r] || 0) !== (t1[r] || 0)) add("Row height", false, "rows", +r);
    });
    if ((A.look.rows || "") !== (B.look.rows || "") || (list(A.look.high)[1] || 0) !== (list(B.look.high)[1] || 0)) add("Row height", false);
    list(A.k.hr).forEach(function(r) {
      r = to(r);
      if (r >= 0) s0[r] = 1;
    });
    list(B.k.hr).forEach(function(r) {
      s1[r] = 1;
      if (!s0[r]) add("Hidden now", false, "rows", r);
    });
    Object.keys(s0).forEach(function(r) {
      if (!s1[r]) add("Shown again", false, "rows", +r);
    });
    var o0 = A.order.map(function(c) {
      return pair[c];
    }).filter(function(c) {
      return c !== void 0;
    }), place = {};
    o0.forEach(function(c, i2) {
      place[c] = i2;
    });
    var o1 = B.order.filter(function(c) {
      return place[c] !== void 0;
    }), still = {};
    inOrder(o1.map(function(c) {
      return place[c];
    })).forEach(function(i2) {
      still[i2] = 1;
    });
    o1.forEach(function(c, i2) {
      if (!still[i2]) add("Column moved", false, "cols", c);
    });
    if ((A.look.hold || 0) !== (B.look.hold || 0)) add("Freeze", !B.look.hold);
    var g = function(f, r) {
      return list(f.k.mg).map(function(q) {
        return [r ? r(q[0]) : q[0], f.file[q[1]], q[2], q[3]];
      });
    }, g0 = {}, g1 = {};
    g(A, to).forEach(function(q) {
      if (q[0] >= 0 && pair[q[1]] !== void 0) {
        q[1] = pair[q[1]];
        g0[q.join("|")] = q;
      }
    });
    g(B).forEach(function(q) {
      g1[q.join("|")] = q;
    });
    [[g1, g0, false], [g0, g1, true]].forEach(function(x) {
      Object.keys(x[0]).forEach(function(k) {
        if (x[1][k]) return;
        var q = x[0][k], c = B.shown[q[1]], i2, j;
        if (c === void 0) return;
        for (i2 = 0; i2 < Math.min(q[2], 50); i2++) for (j = 0; j < Math.min(q[3], 50); j++) add("Merged cells", x[2], "cells", [q[0] + i2, c + j]);
      });
    });
    var tb = function(f) {
      var o = {}, x = f.k.tb || {}, y = f.look.tb || {};
      Object.keys(x).forEach(function(k) {
        o[k] = ["cv", "fl", "dv"].indexOf(k) >= 0 ? list(x[k]).map(function(r) {
          return Object.assign({}, r, { c: f.file[r.c] });
        }) : x[k];
      });
      return Object.assign(o, y);
    }, b0 = tb(A), b1 = tb(B);
    Object.keys(Object.assign({}, b0, b1)).forEach(function(k) {
      if (QUIET[k]) return;
      var n = TABLE[k] || "Table style", x = b0[k], y = b1[k];
      if (["cv", "fl", "dv"].indexOf(k) < 0) {
        if (js(none(x) ? null : x) !== js(none(y) ? null : y)) add(n, none(y));
        return;
      }
      var on = function(l, p2) {
        var o = {};
        list(l).forEach(function(r) {
          var c = p2 ? pair[r.c] : r.c, q2;
          if (c === void 0) return;
          q2 = Object.assign({}, r);
          delete q2.c;
          (o[c] = o[c] || []).push(js(q2));
        });
        return o;
      }, p = on(x, true), q = on(y);
      B.keys.forEach(function(c) {
        if (js(p[c]) !== js(q[c])) add(n, !q[c], "cols", c);
      });
    });
    var foot = function(f) {
      return f.total ? js(f.fm[f.rows - 1] || null).replace(/(\$?[A-Za-z]{1,3})\$?\d+/g, "$1") : "";
    };
    if (A.total && B.total && foot(A) !== foot(B)) add("Total row", false);
    var kinds = function(d, c) {
      return d.kinds && d.kinds[c];
    };
    B.keys.forEach(function(c) {
      if (back[c] !== void 0 && js(kinds(was, back[c])) !== js(kinds(now, c))) add("Column kinds", false, "cols", c);
    });
    if (js(was.checks) !== js(now.checks)) add("Checks", false);
    Object.keys(items).forEach(function(k) {
      var x = items[k], y, bx = boxes(x.cells), where = x.cols.map(B.name).concat(bx.map(function(z) {
        return span(z, P);
      }), x.rows.map(function(r) {
        return String(r + 1);
      })), id = (x.off ? 1 : 0) + js([x.cols, bx, x.rows]);
      y = by[id];
      if (y) {
        if (y.names.indexOf(x.name) < 0) y.names.push(x.name);
        return;
      }
      y = by[id] = { names: [x.name], off: x.off, cols: x.cols, boxes: bx, rows: x.rows, where: short(where) };
      out.push(y);
    });
    return out;
  }
  function diffCompare(was, now, slices, P) {
    var A = frame(was, P), B = frame(now, P), M = matchHeads(A.head, B.head, P.sources.labelled), whole2 = !M.cols.in && !M.cols.out, kw = [], kn = [];
    var keys = function(f, side, to) {
      return slices(f.n, 4e3, function(a, b) {
        f.words(a, b).forEach(function(row, x) {
          if (a + x === f.h) return;
          var r = f.row(a + x), o = f.fm[r];
          to.push(rowKey(row.map(function(t) {
            return t == null ? "" : String(t).replace(/\s+/g, " ").trim();
          }), side, M, o || f.fills ? function(c) {
            return o && o[c] ? ownFormula(o[c], r, whole2) : f.over(r, c) ? null : "";
          } : null));
        });
      });
    };
    return keys(A, 0, kw).then(function() {
      return keys(B, 1, kn);
    }).then(function() {
      var split = function(t) {
        return t.split("");
      }, e = changedRows(kw, kn, function(i2, j2) {
        var a = split(kw[i2]), b = split(kn[j2]), n = 0;
        for (var c = 0; c < a.length; c++) if (a[c] !== b[c]) n++;
        return n;
      }, M), D = e.rows;
      delete e.rows;
      if (e.moved) e.sorted = M.heads.some(function(q, x) {
        var z = sortedWay(kn.length, function(i2) {
          return split(kn[i2])[x];
        });
        return z && z !== sortedWay(kw.length, function(i2) {
          return split(kw[i2])[x];
        });
      });
      var ra = function(i2) {
        return i2 >= A.h ? i2 + 1 : i2;
      }, rb = function(j2) {
        return j2 >= B.h ? j2 + 1 : j2;
      }, R = {}, C = {}, steps = [], at = function(r) {
        return R[r] || (R[r] = {});
      }, col = function(c) {
        return C[c] || (C[c] = {});
      }, from = new Array(B.n), old = {}, i, j;
      for (j = 0; j < B.n; j++) from[j] = j === B.h ? A.h : D.from[j > B.h ? j - 1 : j] < 0 ? -1 : ra(D.from[j > B.h ? j - 1 : j]);
      D.near.forEach(function(j2) {
        var a = split(kw[D.from[j2]]), b = split(kn[j2]), r = B.row(rb(j2)), q = at(r);
        M.heads.forEach(function(h, x) {
          if (a[x] === b[x]) return;
          q.cells = q.cells || {};
          q.cells[B.file[h[1]]] = 1;
        });
        old[r] = ra(D.from[j2]);
      });
      M.heads.forEach(function(h) {
        var c02 = A.file[h[0]], c = B.file[h[1]], n0 = A.name(c02), n1 = B.name(c);
        if (n0 === n1) return;
        var q = at(B.row(B.h));
        q.cells = q.cells || {};
        q.cells[c] = 1;
        q.names = q.names || {};
        q.names[c] = n0;
        if (low(A.head[h[0]]) === low(B.head[h[1]])) e.cells++;
      });
      if (!e.sorted) D.moved.forEach(function(j2) {
        at(B.row(rb(j2))).moved = A.row(ra(D.from[j2])) + 1;
      });
      for (j = 0; j < kn.length; j++) if (D.from[j] < 0) at(B.row(rb(j))).in = 1;
      if (D.gone.length) {
        var to = new Int32Array(kw.length + 1).fill(-1), dead = {}, off = {};
        D.moved.forEach(function(j2) {
          off[j2] = 1;
        });
        for (j = 0; j < kn.length; j++) if (D.from[j] >= 0 && !off[j]) to[D.from[j]] = j;
        D.gone.forEach(function(i2) {
          dead[i2] = 1;
        });
        for (i = kw.length - 1, j = -1; i >= 0; i--) {
          if (to[i] >= 0) j = to[i];
          else if (dead[i]) to[i] = -2 - j;
        }
        D.gone.slice().sort(function(a, b) {
          return a - b;
        }).forEach(function(i2) {
          var j2 = -2 - to[i2], q;
          q = at(j2 >= 0 ? B.row(rb(j2)) : B.n ? B.row(B.n - 1) : 0);
          if (j2 < 0) q.end = 1;
          (q.out = q.out || []).push(ra(i2));
        });
      }
      var kept = {}, stays = {};
      M.heads.forEach(function(h) {
        kept[B.file[h[1]]] = A.file[h[0]];
        stays[A.file[h[0]]] = B.file[h[1]];
      });
      var c0 = list(was.calc), c1 = list(now.calc), find = function(l, k) {
        return l.filter(function(c) {
          return own(c, P) === k;
        })[0];
      }, def = function(c) {
        var o = Object.assign({}, c);
        delete o.name;
        return js(o);
      };
      c1.forEach(function(c) {
        var k = own(c, P), o = find(c0, k);
        if (!o) {
          e.in.cols++;
          return;
        }
        kept[k] = stays[k] = k;
        if (o.name !== c.name) {
          var q = at(B.row(B.h));
          q.cells = q.cells || {};
          q.cells[k] = 1;
          (q.names = q.names || {})[k] = String(o.name);
          e.cells++;
        }
        if (def(o) !== def(c)) {
          var s = P.sources.formula(was, k);
          col(k).was = s && s.say ? s.say : [{ n: String(o.name) }];
          e.calc = (e.calc || 0) + 1;
        }
      });
      c0.forEach(function(c) {
        if (!find(c1, own(c, P))) e.out.cols++;
      });
      B.order.forEach(function(c) {
        if (kept[c] === void 0) col(c).in = 1;
      });
      A.order.forEach(function(c, i2) {
        if (stays[c] !== void 0) return;
        var z = null, x, q;
        for (x = i2 + 1; x < A.order.length && !z; x++) z = stays[A.order[x]] || null;
        q = col(z || B.order[B.order.length - 1]);
        if (!z) q.end = 1;
        (q.out = q.out || []).push(A.name(c));
      });
      var L = diffLooks(was, now, M, from, P), top = B.row(B.h);
      L.forEach(function(l) {
        l.boxes.forEach(function(b) {
          if ((b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1) > 5e4) return;
          for (var r = b.r0; r <= b.r1; r++) for (var c = b.c0; c <= b.c1; c++) {
            var q = at(r), k = B.order[c];
            q.look = q.look || {};
            (q.look[k] = q.look[k] || []).push(l);
          }
        });
        l.cols.forEach(function(c) {
          (col(c).look = col(c).look || []).push(l);
        });
        l.rows.forEach(function(r) {
          (at(r).looks = at(r).looks || []).push(l);
        });
      });
      B.order.forEach(function(c) {
        var q = C[c];
        if (!q) return;
        if (q.in) steps.push({ k: "colin", r: top, key: c });
        if (q.out) steps.push({ k: "colout", r: top, key: c });
        if (q.was) steps.push({ k: "calc", r: top, key: c });
      });
      Object.keys(R).map(Number).sort(function(a, b) {
        return a - b;
      }).forEach(function(r) {
        var q = R[r], z = steps[steps.length - 1];
        if (q.out && !q.end) steps.push({ k: "out", r: r, n: q.out.length });
        if (q.in) {
          if (z && !q.out && z.k === "in" && z.r + z.n === r) z.n++;
          else steps.push({ k: "in", r: r, n: 1 });
        }
        if (q.moved) steps.push({ k: "moved", r: r });
        if (q.cells) B.order.forEach(function(c) {
          if (q.cells[c]) steps.push({ k: "cell", r: r, key: c });
        });
        if (q.out && q.end) steps.push({ k: "out", r: r, n: q.out.length });
      });
      L.forEach(function(l) {
        var b = l.boxes[0];
        steps.push({ k: "look", look: l, r: b ? b.r0 : l.rows.length ? l.rows[0] : l.cols.length ? top : -1, key: b ? B.order[b.c0] : l.cols[0] });
      });
      return {
        counts: e,
        looks: L,
        steps: steps,
        row: function(r) {
          return R[r] || null;
        },
        col: function(c) {
          return C[c] || null;
        },
        name: B.name,
        gone: function(i2) {
          return A.words(i2, i2 + 1)[0].map(function(t) {
            return t == null ? "" : String(t);
          });
        },
        before: function(r, c) {
          var q = R[r];
          if (q && q.names && q.names[c] !== void 0) return q.names[c];
          if (old[r] === void 0 || kept[c] === void 0) return "";
          var i2 = old[r], p = A.place[kept[c]], t = A.words(i2, i2 + 1)[0][p], f = (A.fm[A.row(i2)] || {})[p];
          t = t == null ? "" : String(t);
          return f ? P.formula.spoken(f) + (t ? "  (" + t + ")" : "") : t;
        }
      };
    });
  }

  // apps/bridge/src/carried/versdiff-two-states-sheet.ts
  var names = { cutVersdiffTwoStatesSheet: { diffCompare: diffCompare, diffLooks: diffLooks } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/versdiff-two-states-sheet.ts", "carried": ["cutVersdiffTwoStatesSheet"], "dropped": [], "where": [] });
})();
