// Made by tools/bridge.mjs from apps/bridge/src/carried/sources-columns-changes-headings.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/sources-columns-changes-headings.ts
  function sourcesRules(ask) {
    function holds(o, k) {
      return !!o && Object.prototype.hasOwnProperty.call(o, k);
    }
    function text(v, n) {
      return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
    }
    function isCut(v) {
      return !!v && typeof v === "object" && !Array.isArray(v) && v.n >= 0 && v.parts >= 0;
    }
    var TOTS = { sum: 1, avg: 1 };
    var RANGES = { en: ["Below $1", "$1 to $2", "$1 and above"], fr: ["Moins de $1", "$1 \xE0 $2", "$1 et plus"], es: ["Menos de $1", "$1 a $2", "$1 y m\xE1s"] };
    function ranges(e, l) {
      var W = RANGES[l === "fr" || l === "es" ? l : "en"], f = function(i, a, b) {
        return W[i].replace("$1", e[a].toLocaleString("en-US")).replace("$2", b == null ? "" : e[b].toLocaleString("en-US"));
      }, out = [f(0, 0)];
      for (var j = 1; j < e.length; j++) out.push(f(1, j - 1, j));
      out.push(f(2, e.length - 1));
      return out;
    }
    var PLAINF = /^=\{([^{}<:^]+)\}([-+*/])(?:\{([^{}<:^]+)\}|\(?-?\d+(?:\.\d+)?%?\)?)$/, OURS = /^(From|D\u2019apr\u00e8s|A partir de|Running total of|Total cumul\u00e9 de|Total acumulado de|Share of|Part de|Parte de) /;
    function chosen(c, d) {
      var t = d && d.look && d.look.tot, k = ask.ownKey(c);
      return t && holds(t, k) && TOTS[t[k]] === 1 ? t[k] : perMade(d, k) ? "avg" : "";
    }
    function hand(c, d) {
      var t = d && d.look && d.look.tot, k = ask.ownKey(c);
      return !!t && holds(t, k) && TOTS[t[k]] === 1;
    }
    function perOf(d, k) {
      var p = d && d.look && d.look.per;
      return p && holds(p, k) ? p[k] : 0;
    }
    function perMade(d, k) {
      return (perOf(d, k) & 1) === 1;
    }
    function handKind(d, k) {
      var h = d && d.kinds, t = d && d.look && d.look.tot, l = String(((d || {}).labels || {})[k]);
      return !!(h && holds(h, l) && !(perOf(d, k) & 2)) || !!(t && holds(t, k));
    }
    function isRate(c, d, deep) {
      var IN = ask.page(), own = chosen(c, d), adds = function(k) {
        var o = (d.calc || []).filter(function(x) {
          return x && x !== c && x.id && x.name && ask.ownKey(x) === k;
        })[0];
        return !k || (o ? (deep || 0) > 20 || !isRate(o, d, (deep || 0) + 1) : (d.avg || []).indexOf(ask.keyNow(d, k) || k) < 0);
      }, m;
      if (own || c.is === "avg" || c.avg) return own !== "sum";
      if (c.kind === "fm") {
        m = PLAINF.exec(c.fm);
        if (!m && OURS.test(c.name)) return false;
        c = m ? { name: c.name, op: m[2], a: m[1], b: m[3] || "" } : { name: c.name };
      }
      return !!IN && ask.rated(String(c.name), { op: c.op, two: !!c.b, amount: adds(c.a) && adds(c.b) });
    }
    function ratio(text2) {
      var T = String(text2 == null ? "" : text2).replace(/^\s*=/, "").match(/\s*(\{[^{}<:^]+\}|\d+(?:\.\d+)?(?:[eE][-+]?\d+)?|[-+*\/()%]|\S)/g) || [], i = 0, bad = false, X;
      T = T.map(function(t) {
        return t.trim();
      });
      function times(x, y, by) {
        return { u: x.u.concat(by ? y.d : y.u), d: x.d.concat(by ? y.u : y.d), n: x.n * (by ? y.m : y.n), m: x.m * (by ? y.n : y.m) };
      }
      function one() {
        var t = T[i++], x;
        if (t === "-" || t === "+") {
          x = one();
          if (t === "-") x.n = -x.n;
          return x;
        }
        if (t === "(") {
          x = many();
          if (T[i++] !== ")") bad = true;
        } else if (t && t.charAt(0) === "{") x = { u: [t.slice(1, -1)], d: [], n: 1, m: 1 };
        else if (t && /^\d/.test(t)) x = { u: [], d: [], n: +t, m: 1 };
        else {
          bad = true;
          return { u: [], d: [], n: 1, m: 1 };
        }
        while (T[i] === "%") {
          i++;
          x.m *= 100;
        }
        return x;
      }
      function many() {
        var x = one(), t;
        while (!bad && (T[i] === "*" || T[i] === "/")) {
          t = T[i++];
          x = times(x, one(), t === "/");
        }
        return x;
      }
      X = many();
      return bad || i !== T.length || X.u.length !== 1 || X.d.length !== 1 || !X.n || !X.m || !isFinite(X.n) || !isFinite(X.m) ? null : { a: X.u[0], b: X.d[0], n: X.n, m: X.m };
    }
    function divided(c, d, deep, any) {
      if (!c || !d || c.kind !== "calc" && c.kind !== "fm" || c.is === "dim" || (deep || 0) > 20 || !any && hand(c, d)) return null;
      var q = c.kind === "fm" ? ratio(c.fm) : c.op === "/" && c.b ? { a: c.a, b: c.b, n: 1, m: 1 } : null, k = 1;
      if (!q) return null;
      var own = function(y) {
        return (d.calc || []).filter(function(x) {
          return x && x !== c && x.id && x.name && ask.ownKey(x) === y;
        })[0];
      }, sums = d.sums || [];
      var side = function(y) {
        var o = own(y), z;
        if (o) return (o.kind === "calc" || o.kind === "fm") && o.is !== "dim" && !divided(o, d, (deep || 0) + 1) && !isRate(o, d) ? y : null;
        z = ask.keyNow(d, y) || y;
        return sums.indexOf(z) >= 0 && (d.avg || []).indexOf(z) < 0 && !(d.mixed || {})[z] ? z : null;
      };
      q = { a: side(q.a), b: side(q.b), n: q.n, m: q.m, sn: q.n, sm: q.m };
      if (!q.a || !q.b) return null;
      if (!own(q.a) && ask.perKept(d, q.a)) {
        if (c.kind === "fm") q.m *= 100;
        else q.sn *= 100;
      }
      if (!own(q.b) && ask.perKept(d, q.b)) {
        if (c.kind === "fm") q.n *= 100;
        else q.sm *= 100;
      }
      return q;
    }
    function derive(d) {
      d = ask.renamed(d);
      var calc = (d.calc || []).filter(function(c) {
        return c && c.id && c.name;
      });
      if (!calc.length) return d;
      var C = {};
      d.cols.forEach(function(n, i) {
        C[n] = i;
      });
      var all = Array.isArray(d.rows), each = function(fn) {
        if (all) out.rows.forEach(fn);
      };
      var days = Array.isArray(d.said) && d.said.length ? d.said : null, w = d.cols.length;
      var out = { title: d.title, source: d.source, dims: {}, cols: d.cols.slice(), sums: d.sums.slice(), labels: {}, month: d.month, rows: all ? d.rows.map(function(r) {
        return days ? r.slice(0, w) : r.slice();
      }) : d.rows, links: d.links, own: {} }, k;
      if (d.words) out.words = d.words;
      if (d.filed) out.filed = Object.assign({}, d.filed);
      if (Array.isArray(d.avg)) out.avg = d.avg.slice();
      if (d.mixed) out.mixed = d.mixed;
      if (Array.isArray(d.filters)) out.filters = d.filters.slice();
      if (d.face) out.face = Object.assign({}, d.face);
      if (d.look && d.look.mine) out.mine = d.look.mine;
      for (k in d.dims) out.dims[k] = d.dims[k];
      for (k in d.labels) out.labels[k] = d.labels[k];
      var rate = function(c, key) {
        var q = divided(c, d);
        if (q || divided(c, d, 0, true)) (out.divs = out.divs || {})[key] = 1;
        if (q) {
          (out.over = out.over || {})[key] = q;
          if (!isRate(c, d)) q.each = 1;
        }
        if (q || isRate(c, d)) out.avg = (out.avg || []).concat([key]);
      };
      calc.forEach(function(c) {
        var key = ask.ownKey(c), i, j, names2, at;
        if (c.kind === "group" && d.dims[c.of]) {
          i = C[c.of];
          names2 = [];
          at = {};
          var to = (Array.isArray(d.dims[c.of]) ? d.dims[c.of] : []).map(function(v) {
            var n = c.map && Object.prototype.hasOwnProperty.call(c.map, v) ? c.map[v] : c.rest || v;
            if (!Object.prototype.hasOwnProperty.call(at, n)) {
              at[n] = names2.length;
              names2.push(n);
            }
            return at[n];
          });
          if ((d.face || {})[c.of] === 1 && !c.rest && !Object.keys(c.map || {}).some(function(v) {
            return ask.signed(c.map[v]);
          })) out.face[key] = 1;
          out.dims[key] = names2;
          each(function(r) {
            r.push(to[r[i]]);
          });
        } else if (c.kind === "band" && C[c.of] != null && d.sums.indexOf(c.of) >= 0 && c.edges && c.edges.length) {
          i = C[c.of];
          var e = c.edges, none = -1;
          names2 = ranges(e, c.nl);
          out.dims[key] = names2;
          each(function(r) {
            var x = r[i], b = 0;
            if (x == null) {
              if (none < 0) none = names2.push("Not given") - 1;
              r.push(none);
              return;
            }
            while (b < e.length && x >= e[b]) b++;
            r.push(b);
          });
        } else if (c.kind === "calc" && C[c.a] != null && (c.b ? C[c.b] != null : typeof c.num === "number")) {
          i = C[c.a];
          j = c.b ? C[c.b] : -1;
          each(function(r) {
            var a = r[i], b = j < 0 ? c.num : r[j], v = c.op === "+" ? a + b : c.op === "-" ? a - b : c.op === "*" ? a * b : b ? a / b : null;
            r.push(a == null || b == null || v === null ? null : Math.round(v * 1e4) / 1e4);
          });
          out.sums.push(key);
          rate(c, key);
        } else if (c.kind === "fm" && ask.fmStands(d, c)) {
          var l = d.made && Array.isArray(d.made[c.id]) ? d.made[c.id] : [];
          i = 0;
          if (c.is === "dim") {
            names2 = [];
            at = /* @__PURE__ */ new Map();
            each(function(r) {
              var v = l[i++];
              v = v == null || v === "" ? "Not given" : String(v);
              j = at.get(v);
              if (j === void 0) {
                at.set(v, j = names2.length);
                names2.push(v);
              }
              r.push(j);
            });
            out.dims[key] = names2;
          } else {
            each(function(r) {
              var v = l[i++];
              r.push(typeof v === "number" ? v : null);
            });
            out.sums.push(key);
            rate(c, key);
            if (c.is === "avg") (out.filed = out.filed || {})[key] = c.name + " %";
          }
        } else return;
        out.cols.push(key);
        out.labels[key] = c.name;
        out.own[key] = c.id;
        if (out.filters && out.dims[key]) out.filters.push(key);
      });
      Object.keys(out.over || {}).forEach(function(k2) {
        if (out.sums.indexOf(out.over[k2].a) < 0 || out.sums.indexOf(out.over[k2].b) < 0) delete out.over[k2];
      });
      if (out.over && !Object.keys(out.over).length) delete out.over;
      if (days) {
        out.said = days;
        if (d.told) out.told = d.told;
        if (all) d.rows.forEach(function(r, i) {
          for (var j = 0; j < days.length; j++) out.rows[i].push(r[w + j]);
        });
      }
      return out;
    }
    function links(d, at) {
      var C = {}, said2 = [];
      d = d || {};
      (d.cols || []).forEach(function(n, i) {
        C[n] = i;
      });
      (d.links || []).forEach(function(l) {
        var o = l && typeof at === "function" ? at(l.to) : null;
        if (!o || C[l.a] == null || !d.dims[l.a] || !o.dims || !o.dims[l.b]) return;
        said2.push({ id: l.id, text: text((d.labels || {})[l.a], 120) + " \u2192 " + text(o.title, 120) });
      });
      return said2;
    }
    function beside(a, b) {
      var n = a.length, m = b.length, i = 0, j = 0, pairs = [], res = { pairs: pairs, out: 0, in: 0 }, d, t, hit;
      while (i < n && j < m) {
        if (a[i] === b[j]) {
          pairs.push([i++, j++]);
          continue;
        }
        hit = 0;
        for (d = 1; !hit && (i + d < n || j + d < m); d++) {
          if (i + d < n && a[i + d] === b[j]) hit = 1;
          else if (j + d < m && a[i] === b[j + d]) hit = 2;
          else if (i + d < n && j + d < m && a[i + d] === b[j + d]) hit = 3;
          if (hit) break;
        }
        if (hit === 1) {
          res.out += d;
          i += d;
        } else if (hit === 2) {
          res.in += d;
          j += d;
        } else {
          if (!hit) d = Math.min(n - i, m - j);
          for (t = 0; t < d; t++) pairs.push([i + t, j + t]);
          i += d;
          j += d;
        }
      }
      res.out += n - i;
      res.in += m - j;
      return res;
    }
    function alike(before, after) {
      var B = Array.isArray(before) ? before : [], A = Array.isArray(after) ? after : [], cp = beside((B[0] || []).map(String), (A[0] || []).map(String)).pairs;
      var ci = cp.map(function(q) {
        return q[0];
      }), cj = cp.map(function(q) {
        return q[1];
      }), s = function(v) {
        return v == null ? "" : String(v);
      };
      return function(i, j) {
        var rb = B[i + 1] || [], ra = A[j + 1] || [];
        for (var c = 0; c < ci.length; c++) {
          var x = rb[ci[c]], y = ra[cj[c]];
          if (x !== y && s(x) !== s(y)) return false;
        }
        return true;
      };
    }
    function edits(before, after, o) {
      var B = Array.isArray(before) ? before : [], A = Array.isArray(after) ? after : [], w = function(r, i) {
        var v = r ? r[i] : "";
        return v == null ? "" : String(v);
      };
      var hb = (B[0] || []).map(String), ha = (A[0] || []).map(String), cm = beside(hb, ha), cp = cm.pairs, cells = 0, per = cp.map(function() {
        return 0;
      });
      var key = function(r, side) {
        var o2 = "";
        for (var c = 0; c < cp.length; c++) o2 += w(r, cp[c][side]) + "";
        return o2;
      };
      var same = alike(B, A), nb = Math.max(0, B.length - 1), na = Math.max(0, A.length - 1), most = Math.min(nb, na), top = 0, end = 0;
      if (o && o.top >= 0 && o.end >= 0 && o.top + o.end <= most) {
        top = Math.floor(o.top);
        end = Math.floor(o.end);
      } else {
        while (top < most && same(top, top)) top++;
        while (end < most - top && same(nb - 1 - end, na - 1 - end)) end++;
      }
      var Bm = B.slice(1 + top, 1 + nb - end), Am = A.slice(1 + top, 1 + na - end);
      var kb = Bm.map(function(r) {
        return key(r, 0);
      }), ka = Am.map(function(r) {
        return key(r, 1);
      }), rm = beside(kb, ka);
      cp.forEach(function(c, i) {
        if (hb[c[0]] !== ha[c[1]]) {
          cells++;
          per[i]++;
        }
      });
      rm.pairs.forEach(function(q) {
        if (kb[q[0]] === ka[q[1]]) return;
        var rb = Bm[q[0]], ra = Am[q[1]];
        for (var c = 0; c < cp.length; c++) if (w(rb, cp[c][0]) !== w(ra, cp[c][1]) && !(o && o.follows && o.follows(1 + top + q[0], cp[c][0], 1 + top + q[1], cp[c][1]))) {
          cells++;
          per[c]++;
        }
      });
      var out = { cells: cells, rows: rm.out + rm.in, cols: cm.out + cm.in, out: { rows: rm.out, cols: cm.out }, in: { rows: rm.in, cols: cm.in } };
      if (cells) {
        hb = labelled(hb);
        ha = labelled(ha);
        out.at = [];
        cp.forEach(function(c, i) {
          if (per[i]) out.at.push([hb[c[0]], ha[c[1]], per[i]]);
        });
      }
      return out;
    }
    function labelled(head) {
      var used = /* @__PURE__ */ Object.create(null);
      return head.map(function(t, i) {
        var b = String(t).replace(/\s+/g, " ").trim().slice(0, 60) || "Column " + (i + 1), l = b, n = 1;
        while (used[l.toLowerCase()]) l = b + " " + ++n;
        used[l.toLowerCase()] = 1;
        return l;
      });
    }
    function piled(d) {
      var t = d && d.typed, at = d && d.sheet && d.sheet.at, n = Array.isArray(at) ? at.length : 0, i, seen;
      if (!Array.isArray(t) || !n || n !== t.length) return null;
      for (i = 1; i < n; i++) if (!(at[i] > at[i - 1])) break;
      if (i >= n) return null;
      seen = new Set(at);
      return seen.size < n ? { shown: seen.size, of: n } : null;
    }
    function piledSaid(p, d, edit) {
      var held = d && Array.isArray(d.rows) && d.rows.length && d.rows.length <= p.of ? d.rows.length : p.of, n = function(v) {
        return { own: " " + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ". " };
      };
      return ["Rows this sheet shows:", n(Math.max(0, held - (p.of - p.shown))), "Rows this data source holds:", n(held), edit ? "Its file was not read whole when it came in, so nothing typed here can be saved. Press Cancel, then Upload, choose the file again, then Replace the existing data." : "Its file was not read whole when it came in. Press Upload, choose the file again, then Replace the existing data: then every row is here."];
    }
    var PILED = "Nothing was saved: this sheet does not show every row this data source holds, and a save would take the others out. Press Cancel, then Upload, choose the file again, then Replace the existing data.";
    var PILED_ADD = "Add is not offered: this data source was not read whole when it came in. Replace its data with the file first; a file can be added after that.";
    var PILED_DOWN = ": every row this data source holds, one under the other; its sheet shows fewer";
    function twins(d) {
      if (!d || !Array.isArray(d.cols) || !Array.isArray(d.rows) || !d.rows.length) return [];
      var kind = function(k) {
        return k === "month" ? "month" : (d.sums || []).indexOf(k) >= 0 ? "sum" : "dim";
      }, low = function(t) {
        return String(t == null ? "" : t).toLowerCase();
      };
      return d.cols.filter(function(a, i) {
        return d.cols.some(function(b, j) {
          if (a === b || kind(a) === kind(b)) return false;
          var x = low((d.labels || {})[a]), y = low((d.labels || {})[b]), one = 0, two = 0;
          if (!x || !(x === y && i < j) && y !== x + " 2") return false;
          var has = function(r, k, at) {
            return kind(k) === "dim" ? ask.written(((d.dims || {})[k] || [])[r[at]]) !== "" : r[at] !== null && r[at] !== void 0 && r[at] !== "";
          };
          return d.rows.every(function(r) {
            var p = has(r, a, i), q = has(r, b, j);
            if (p) one++;
            if (q) two++;
            return !(p && q);
          }) && one > 0 && two > 0;
        });
      }).map(function(k) {
        return d.labels[k];
      });
    }
    function anewHolds(old, d, k, by, heads) {
      var name = function(r2, q) {
        return String((r2.labels || {})[q]);
      }, L = function(r2) {
        return r2.cols.map(function(q) {
          return name(r2, q);
        });
      }, word = function(x2) {
        return x2 == null || x2 === "Not given" ? "" : String(x2);
      };
      if (k === void 0) return old.rows.length === d.rows.length && !old.counted === !d.counted && String(L(old)) === String(L(d)) && (old.month ? name(old, old.month) : "") === (d.month ? name(d, d.month) : "");
      if (old.rows.length !== d.rows.length) return false;
      var j = d.cols.indexOf(k), i = L(old).indexOf(name(d, k)), H = labelled(heads || []), c = H.indexOf(name(d, k)), most = 0, n = 0, a, b, r, x, y;
      if (i < 0) return false;
      H.forEach(function(t, z) {
        if (z === c || c < 0) most += by[z] || 0;
      });
      a = (old.dims || {})[old.cols[i]];
      b = (d.dims || {})[k];
      for (r = 0; r < d.rows.length && n <= most; r++) {
        x = old.rows[r][i];
        y = d.rows[r][j];
        if (a) x = a[x];
        if (b) y = b[y];
        if (x !== y && word(x) !== word(y)) n++;
      }
      return n <= most;
    }
    function twinsSaid(l) {
      return ["The column " + l[0] + " stands here twice: rows added earlier hold it as another kind, so a chart by it counts only a part of the rows.", " ", "To put it right: Earlier versions, Bring back the one from before those rows, then add their file again."];
    }
    function headLow(d) {
      if (!d || !d.source || !d.source.whole) return false;
      var h = headAt(d), at = rowsAt(d);
      return !(d.cols && d.cols.length) || (at ? at[h] : h) > 0;
    }
    function rowsAt(d) {
      var t = d && d.typed, a = d && d.sheet && d.sheet.at;
      return Array.isArray(t) && Array.isArray(a) && a.length === t.length ? a : null;
    }
    function headAt(d) {
      var n = d && d.source ? d.source.head : null, t = d && d.typed;
      if (!Array.isArray(t) || !t.length) return 0;
      if (typeof n === "number" && n >= 0 && n < t.length) return n;
      return ask.namesAt(t.slice(0, 25));
    }
    function laidOver(k) {
      var one = /* @__PURE__ */ new Map(), tall = [], l = k && Array.isArray(k.ov) ? k.ov : [];
      l.forEach(function(q) {
        if (!Array.isArray(q)) return;
        if (q[2] === 1) {
          var x = one.get(q[0]);
          if (x) x.push(q);
          else one.set(q[0], [q]);
        } else tall.push(q);
      });
      var on = function(q, r, c) {
        return r >= q[0] && r < q[0] + q[2] && c >= q[1] && c < q[1] + q[3] && (r !== q[0] || c !== q[1]);
      };
      return function(r, c) {
        if (!l.length) return false;
        var x = one.get(r);
        var is = function(q) {
          return on(q, r, c);
        };
        return x && x.filter(is)[0] || tall.filter(is)[0] || false;
      };
    }
    function fillSum(q, word) {
      var h = 7, r, c, t, i;
      for (r = 0; r < q[2]; r++) for (c = 0; c < q[3]; c++) {
        if (!r && !c) continue;
        t = String(word(q[0] + r, q[1] + c));
        for (i = 0; i < t.length; i++) h = Math.imul(h, 31) + t.charCodeAt(i) | 0;
        h = Math.imul(h, 31) + 1 | 0;
      }
      return h >>> 0;
    }
    function wordAt(k, g) {
      var at = k && Array.isArray(k.at) && k.at.length === g.length ? /* @__PURE__ */ new Map() : null;
      if (at) k.at.forEach(function(r, i) {
        at.set(r, i);
      });
      return function(r, c) {
        var i = at ? at.get(r) : r, t = i === void 0 || !g[i] ? "" : g[i][c];
        return t == null ? "" : t;
      };
    }
    function fillsKept(d) {
      var k = d && d.sheet, l = k && Array.isArray(k.ov) ? k.ov : [], w, had = {}, out = [];
      if (!l.length || !Array.isArray(d.typed)) return null;
      w = wordAt(k, d.typed);
      l.forEach(function(q) {
        var x = [q[2], q[3], fillSum(q, w)], s = x.join();
        if (!had[s] && out.length < 5e3) {
          had[s] = 1;
          out.push(x);
        }
      });
      return out;
    }
    function refilled(k, g, built) {
      var B = built && Array.isArray(built.fills) ? built.fills : null, w, out = [], fa = [];
      if (!B || !k || k.ov || !Array.isArray(k.fm) || !ask.wides()) return null;
      w = wordAt(k, g);
      k.fm.forEach(function(q) {
        if (q[3] || !ask.wide(q[2])) return;
        for (var i = 0; i < B.length; i++) {
          var b = [q[0], q[1], B[i][0], B[i][1]];
          if (fillSum(b, w) === B[i][2]) {
            out.push(b);
            if (ask.before(q[2])) fa.push([q[0], q[1]]);
            return;
          }
        }
      });
      return out.length ? { ov: out.sort(function(a, b) {
        return a[0] - b[0] || a[1] - b[1];
      }), fa: fa } : null;
    }
    function sameFormula(a, b) {
      var f = function(t) {
        return String(t).replace(/(\$?[A-Za-z]{1,3})\$?\d+/g, "$1#");
      };
      return !!a && !!b && f(a) === f(b);
    }
    function headFirst(rows) {
      var full = function(r) {
        return r.filter(function(t) {
          return String(t == null ? "" : t).trim();
        }).length;
      };
      return full(rows[0] || []) < 2 && rows.some(function(r, i) {
        return i && full(r) > 1;
      }) ? -1 : 0;
    }
    function headRow(was, at, rows) {
      var low = function(t) {
        return String(t == null ? "" : t).replace(/\s+/g, " ").trim().toLowerCase();
      }, full = function(r) {
        return r.filter(function(t) {
          return low(t);
        }).length;
      }, L = /* @__PURE__ */ Object.create(null), n = 0, i, k, best, most, top;
      at = Math.min(Math.max(0, at | 0), Math.max(0, rows.length - 1));
      (was || []).forEach(function(x) {
        var t = low(x);
        if (t && !L[t]) {
          L[t] = 1;
          n++;
        }
      });
      if (!n || !rows.length) return at;
      var same = function(r) {
        var had = /* @__PURE__ */ Object.create(null), k2 = 0;
        r.forEach(function(x) {
          var t = low(x);
          if (L[t] && !had[t]) {
            had[t] = 1;
            k2++;
          }
        });
        return k2;
      };
      best = at;
      most = same(rows[at]);
      for (i = 0, k = Math.min(rows.length, at + 25); i < k; i++) {
        var q = i === at ? 0 : same(rows[i]);
        if (q > most && q * 2 >= n) {
          best = i;
          most = q;
        }
      }
      if (best > at) {
        for (top = full(rows[best]), i = at; i < best; i++) if (full(rows[i]) >= top) return i;
      }
      return best;
    }
    function headless(rows, h, o) {
      var used = /* @__PURE__ */ Object.create(null), out = [], H = rows[h] || [], word = o.word || "Column", w = H.length;
      var bare = function(c2) {
        return !String(H[c2] == null ? "" : H[c2]).trim();
      }, c, k, n;
      for (c = 0; c < w; c++) if (!bare(c)) used[String(H[c]).trim().toLowerCase()] = 1;
      for (c = 0; c < w; c++) {
        k = bare(c) && o.known ? o.known(c) : "";
        if (k) used[k.toLowerCase()] = 1;
      }
      for (c = 0; c < w; c++) {
        if (!bare(c) || o.known && o.known(c)) continue;
        if (!o.holds(c)) {
          out.push({ c: c, out: true });
          continue;
        }
        n = c;
        do {
          k = word + " " + ask.colAZ(n++);
        } while (used[k.toLowerCase()]);
        used[k.toLowerCase()] = 1;
        out.push({ c: c, name: k });
      }
      return out;
    }
    function editsKept(old, now, e) {
      var src = old && old.source || {}, had = src.edits || {}, n = function(v) {
        return +v || 0;
      }, out = { cells: n(had.cells) + n(e.cells), rows: n(had.rows) + n(e.rows), cols: n(had.cols) + n(e.cols) }, by = {}, was = {}, L = now.labels || {}, at = {};
      if (n(had.cells) && !had.by) return out;
      Object.keys(old && old.labels || {}).forEach(function(k) {
        was[old.labels[k]] = k;
      });
      (e.at || []).forEach(function(x) {
        at[x[1]] = x;
      });
      now.cols.forEach(function(k) {
        var x = at[L[k]] || [L[k], L[k], 0], v = n((had.by || {})[was[x[0]]]) + x[2];
        if (v) by[k] = v;
      });
      if (out.cells) out.by = by;
      return out;
    }
    function editsSaid(e) {
      var bits = [], n = function(v) {
        return v.toLocaleString("en-US");
      }, put = function(v, one, many) {
        if (v > 0) bits.push(v === 1 ? one : n(v) + many);
      };
      e = e || {};
      var o = e.out || {}, i = e.in || {};
      put(+e.cells || 0, "1 cell changed", " cells changed");
      put(+o.rows || 0, "1 row deleted", " rows deleted");
      put(+i.rows || 0, "1 row added", " rows added");
      put(+o.cols || 0, "1 column deleted", " columns deleted");
      put(+i.cols || 0, "1 column added", " columns added");
      if (!bits.length) return ["Nothing was changed."];
      var out = [];
      bits.forEach(function(b, k) {
        if (k) out.push(", ");
        out.push(b);
      });
      out.push(".");
      return out;
    }
    function edited(d) {
      var e = d && d.source && d.source.edits;
      return e ? Math.max(0, Math.floor((+e.cells || 0) + (+e.rows || 0) + (+e.cols || 0))) : 0;
    }
    var KEEP_MINE = "Keep mine: the new file is set aside";
    function replaceSaid(n) {
      return n === 1 ? "Replace: your 1 change stays in Earlier versions" : "Replace: your " + Math.max(0, n).toLocaleString("en-US") + " changes stay in Earlier versions";
    }
    function editedSaid(n) {
      return n > 0 ? "Edited by hand: " + (n === 1 ? "1 change" : n.toLocaleString("en-US") + " changes") + " since the file was loaded." : "";
    }
    function brief(d) {
      if (!d || !Array.isArray(d.rows) || !Array.isArray(d.cols) || !d.cols.length) return null;
      var C = {};
      d.cols.forEach(function(n, i2) {
        C[n] = i2;
      });
      var dims = d.dims && typeof d.dims === "object" ? d.dims : {}, avg = Array.isArray(d.avg) ? d.avg : [], labels = d.labels || {};
      var ms = (Array.isArray(d.sums) ? d.sums : []).filter(function(m) {
        return avg.indexOf(m) < 0 && C[m] != null;
      }).slice(0, 40).concat(["rows"]);
      var g = ask.first(Object.keys(dims).map(function(k2) {
        return { k: k2, n: Array.isArray(dims[k2]) ? dims[k2].length : 0 };
      }), d.rows.length), by = g || (C.month != null ? "month" : ""), at = C[by];
      var tot = ms.map(function() {
        return 0;
      }), of = {}, i, s, r, k, v, sums;
      for (i = 0; i < d.rows.length; i++) {
        r = d.rows[i];
        k = by ? r[at] : null;
        sums = k == null || k === "" ? null : of[k] || (of[k] = tot.map(function() {
          return 0;
        }));
        for (s = 0; s < ms.length; s++) {
          v = ms[s] === "rows" ? 1 : +r[C[ms[s]]] || 0;
          tot[s] += v;
          if (sums) sums[s] += v;
        }
      }
      var keys = Object.keys(of), figs = {};
      if (!g) keys = keys.sort().slice(-12);
      else keys = keys.filter(function(k2) {
        return dims[g][k2] != null && dims[g][k2] !== "";
      });
      ms.forEach(function(m, s2) {
        var top = keys.map(function(k2) {
          return [g ? text(dims[g][k2], 120) : k2, of[k2][s2]];
        });
        figs[m] = { label: m === "rows" ? "Rows" : text(labels[m], 120) || "Total", total: tot[s2], top: g ? top.sort(function(a, b) {
          return b[1] - a[1];
        }).slice(0, 3) : top };
      });
      return { rows: d.rows.length, by: by, figs: figs };
    }
    function briefOf(v) {
      if (!v || typeof v !== "object" || !v.figs || typeof v.figs !== "object" || !(v.rows >= 0)) return null;
      var figs = {};
      Object.keys(v.figs).slice(0, 41).forEach(function(m) {
        var f = v.figs[m];
        if (!/^\w{1,40}$/.test(m) || !f || typeof f !== "object" || typeof f.total !== "number" || !isFinite(f.total)) return;
        figs[m] = { label: text(f.label, 120) || "Total", total: f.total, top: (Array.isArray(f.top) ? f.top : []).slice(0, 12).filter(function(x) {
          return Array.isArray(x) && typeof x[1] === "number" && isFinite(x[1]);
        }).map(function(x) {
          return [text(x[0], 120), x[1]];
        }) };
      });
      return figs.rows ? { rows: Math.floor(v.rows), by: text(v.by, 40), figs: figs } : null;
    }
    function rowsOf(d) {
      var r = d && d.rows;
      return Array.isArray(r) ? r.length : isCut(r) ? r.n : 0;
    }
    function issuesOf(d, table, checks) {
      var DR = ask.datarules();
      if (!DR || !d || !Array.isArray(d.rows)) return null;
      var f = function() {
        return { issues: DR.check(table || derive(d), checks) };
      };
      return ask.once(d.rows, "checks:" + JSON.stringify([checks, d.calc || 0]), f).issues;
    }
    function health(d) {
      var DR = ask.datarules();
      if (!DR || !d || !Array.isArray(d.rows) || !Array.isArray(d.cols) || !d.cols.length) return null;
      var cs = DR.clean(d.checks);
      if (!cs.length) return null;
      var x = issuesOf(d, null, cs);
      return x ? DR.health(x) : null;
    }
    function healthOf(v) {
      var n = function(x) {
        return typeof x === "number" && isFinite(x) && x >= 0 ? Math.floor(x) : -1;
      };
      if (!v || typeof v !== "object") return null;
      var a = n(v.pass), b = n(v.found);
      return a < 0 || b < 0 || !(a + b) ? null : { pass: a, found: b };
    }
    return { ranges: ranges, chosen: chosen, hand: hand, perOf: perOf, perMade: perMade, handKind: handKind, isRate: isRate, ratio: ratio, divided: divided, derive: derive, links: links, beside: beside, alike: alike, edits: edits, labelled: labelled, piled: piled, piledSaid: piledSaid, PILED: PILED, PILED_ADD: PILED_ADD, PILED_DOWN: PILED_DOWN, twins: twins, anewHolds: anewHolds, twinsSaid: twinsSaid, headLow: headLow, rowsAt: rowsAt, headAt: headAt, laidOver: laidOver, fillsKept: fillsKept, refilled: refilled, sameFormula: sameFormula, headFirst: headFirst, headRow: headRow, headless: headless, editsKept: editsKept, editsSaid: editsSaid, edited: edited, KEEP_MINE: KEEP_MINE, replaceSaid: replaceSaid, editedSaid: editedSaid, brief: brief, briefOf: briefOf, rowsOf: rowsOf, issuesOf: issuesOf, health: health, healthOf: healthOf };
  }

  // packages/ground-formulas/src/sources-workbook-formulas.ts
  function workbookFormulas(ask) {
    function holds(o, k) {
      return !!o && Object.prototype.hasOwnProperty.call(o, k);
    }
    function sheets(name, file, map) {
      return ask.sheets(name, file, map).then(function(all) {
        var F = ask.formula();
        return F && F.ready && !F.born() && all.some(function(o) {
          var fm = o.notes && o.notes.fm;
          return !!fm && F.later(JSON.stringify(fm.list));
        }) ? F.ready(true).then(function() {
          return all;
        }) : all;
      }).then(function(all) {
        var F = ask.formula(), l = all.filter(function(o) {
          return o.notes && o.notes.grid;
        });
        if (!F || !F.tongues) return all;
        var by = {}, names2 = l.map(function(o, i) {
          by[String(o.sheet).toLowerCase()] = { id: "sheet" + i };
          return o.sheet;
        });
        F.tongues(l.map(function(o, i) {
          var g = o.notes.grid;
          return { list: o.notes.fm ? o.notes.fm.list : [], rows: g.rows, at: g.at, n: g.n, m: g.m, id: "sheet" + i, round: round({ id: "sheet" + i, sheet: o.sheet, book: o.notes.book }, by, names2, {}) };
        })).forEach(function(x, i) {
          var t = l[i].notes;
          t.tg = x;
          if (t.fm) t.fm.tg = x;
        });
        return all;
      });
    }
    function tongued(sheet, tg) {
      if (tg && tg.id && tg.id !== "en" && tg.id !== "?") sheet.tg = tg.id;
      return sheet;
    }
    function formulas(d, fm, whole2, bk) {
      var F = ask.formula();
      if (!F || !F.come || !d || !fm || !Array.isArray(fm.list) || !fm.list.length || !Array.isArray(fm.rows) || !Array.isArray(fm.cols)) return null;
      var tg = fm.tg || (whole2 && F.tongues ? F.tongues([Object.assign({ list: fm.list }, whole2)])[0] : { id: "en" }), rowAt = /* @__PURE__ */ new Map(), colAt = /* @__PURE__ */ new Map(), first = {}, out = [], kept = 0, why = {}, by = {}, mon = d.cols.indexOf("month"), reads = [];
      if (!whole2) fm.rows.forEach(function(r, i) {
        rowAt.set(r, i);
      });
      fm.cols.forEach(function(c, j) {
        colAt.set(c, j);
      });
      var own = whole2 ? function(c) {
        return colAt.has(c) ? colAt.get(c) : -1;
      } : function(c) {
        return c;
      }, day = function(c) {
        return !!days[own(c)];
      };
      var o = whole2 ? { row: function(r) {
        return r >= 0 && r < whole2.n ? r : -1;
      }, col: function(c) {
        return c >= 0 && c < whole2.m ? c : -1;
      }, days: day } : { row: function(r) {
        return rowAt.has(r) ? rowAt.get(r) : -1;
      }, col: function(c) {
        return colAt.has(c) ? colAt.get(c) : -1;
      }, days: day };
      var days = {};
      if (mon >= 0 && ask.saidAt(d, "month") < 0) days[mon] = 1;
      d.cols.forEach(function(k, j) {
        if (ask.saidAt(d, k) >= 0) return;
        var n = (d.dims || {})[k];
        if (Array.isArray(n) && n.length && n.every(function(w) {
          return w == null || w === "Not given" || /^\d{4}-\d{2}(-\d{2})?$/.test(String(w));
        }) && n.some(function(w) {
          return /^\d{4}-\d{2}/.test(String(w));
        })) days[j] = 1;
      });
      var typed2 = whole2 ? null : ask.words(d), line = whole2 ? new Map(whole2.at.map(function(r, i) {
        return [r, whole2.rows[i]];
      })) : null;
      o.text = function(r, c) {
        var w = whole2 ? line.get(r) : typed2[r];
        return w && w[c] || "";
      };
      if (bk && whole2) {
        o.name = bk.name;
        o.table = bk.table;
        o.sheet = bk.sheet;
        o.run = bk.run;
        o.all = bk.all;
        o.named = bk.named;
      }
      o.stands = !!whole2 || fm.rows.every(function(r, i) {
        return r === i;
      }) && fm.cols.every(function(c, i) {
        return c === i;
      });
      o.asks = [];
      var take = function(q) {
        if (!Array.isArray(q)) return;
        var t = q[2], si = q[3], m;
        if (si != null) {
          if (typeof t === "string") first[si] = { r: q[0], c: q[1], t: t };
          else {
            m = first[si];
            t = m ? F.shift("=" + m.t.replace(/^=/, ""), q[0] - m.r, q[1] - m.c) : null;
          }
        }
        var r = o.row(q[0]), c = o.col(q[1]);
        if (r < (whole2 ? 0 : 1) || c < 0 || typeof t !== "string" || !t) return;
        o.at = [q[0], q[1], r, c];
        o.names = false;
        o.asks = [];
        var big = Array.isArray(q[4]) ? q[4] : null;
        o.arr = q[4] ? 1 : 0;
        var x = q[4] === 1 || q[4] === true ? { fm: ("=" + t.replace(/^=/, "")).slice(0, 2e3), ff: 1, why: "array" } : F.come(t, o);
        if (!x.ff && day(c)) x = { fm: x.fm, ff: 1, why: "day" };
        if (!x.ff && F.later(x.fm) && Math.abs(Number(o.text(r, c))) > 1e15) x = { fm: x.fm, ff: 1, why: "big" };
        if (!x.ff && o.names && (tg.id === "?" || (tg.still || []).indexOf(q[1]) >= 0)) x = { fm: x.fm, ff: 1, why: tg.why || "tongue" };
        if ((q[4] === 2 || big) && !x.ff && x.fm.indexOf("'#") >= 0) x = { fm: ("=" + t.replace(/^=/, "")).slice(0, 2e3), ff: 1, why: "array1" };
        if (x.ff) {
          kept++;
          why[x.why] = (why[x.why] || 0) + 1;
          var k = d.cols[own(c)];
          if (k && !/^(fn|name|sheet):|^sheet$/.test(x.why) && !by[k]) by[k] = x.why;
        } else if (x.fm.indexOf("'#") >= 0) F.fars(x.fm).forEach(function(q2) {
          if (reads.indexOf(q2[0]) < 0) reads.push(q2[0]);
        });
        if (!x.ff) o.asks.forEach(function(id) {
          if (reads.indexOf(id) < 0) reads.push(id);
        });
        if (x.ff && q[5] && typed2 && typed2[r] && !typed2[r][c]) typed2[r][c] = String(q[5]);
        out.push(x.ff ? [r, c, x.fm, 1] : [r, c, x.fm]);
        if (x.ff) return;
        if (q[4] && F.before(x.fm)) fa.push([r, c]);
        if (big) {
          var in1 = r + big[0] <= (whole2 ? whole2.n : typed2.length) && c + big[1] <= Math.max(whole2 ? whole2.m : 0, d.cols.length);
          for (var i1 = 1; in1 && i1 < big[0]; i1++) in1 = o.row(q[0] + i1) === r + i1;
          for (i1 = 1; in1 && i1 < big[1]; i1++) in1 = o.col(q[1] + i1) === c + i1;
          (in1 ? ov : lone).push([r, c, big[0], big[1]]);
        }
      }, fa = [], ov = [], lone = [];
      fm.list.forEach(take);
      if (!out.length) return null;
      if (ov.length || lone.length) {
        var X = ask.cells(), sh1 = X && X.sheet ? X.sheet(tongued(Object.assign({ v: 2, plain: 1, own: "~" }, whole2 ? { rows: whole2.rows, at: whole2.at, n: whole2.n, m: whole2.m } : { rows: typed2 }, { fm: out, fa: fa, ov: ov }), tg)) : null;
        lone = lone.concat(ov.filter(function(q) {
          var x = sh1 ? X.result(sh1, q[0], q[1]) : null;
          return !x || !x.box || x.box[0] !== q[2] || x.box[1] !== q[3];
        }));
        ov = ov.filter(function(q) {
          return lone.indexOf(q) < 0;
        });
        lone.forEach(function(q) {
          fa = fa.filter(function(y) {
            return y[0] !== q[0] || y[1] !== q[1];
          });
          out.forEach(function(y) {
            if (y[0] === q[0] && y[1] === q[1] && !y[3]) {
              y[3] = 1;
              kept++;
              why.array = (why.array || 0) + 1;
              var k = d.cols[own(q[1])];
              if (k && !by[k]) by[k] = "array";
            }
          });
        });
      }
      out.sort(function(a, b) {
        return a[0] - b[0] || a[1] - b[1];
      });
      var said2 = { n: out.length, kept: kept, why: why, at: 1, tg: tg.id };
      if (Object.keys(by).length) said2.by = by;
      return { typed: typed2, sheet: tongued(Object.assign({ v: 2, fm: out }, ov.length ? { ov: ov.sort(function(a, b) {
        return a[0] - b[0] || a[1] - b[1];
      }) } : null, fa.length ? { fa: fa } : null), tg), said: said2, reads: reads };
    }
    function sameSaid(x, y, nf) {
      var one = function(q) {
        var v = q ? q.v : null;
        return v === null || v === void 0 ? "" : typeof v === "object" ? v.e ? v.e : v.w !== void 0 ? v.w : v : typeof v === "number" && nf && nf.k === "text" ? ask.numSay(v) : v;
      }, a = one(x), b = one(y), d, w;
      if (a === b) return true;
      if (typeof a !== "number" || typeof b !== "number") return false;
      d = Math.abs(a - b);
      if (d <= 1e-12 * (a && b ? Math.max(Math.abs(a), Math.abs(b)) : 1)) return true;
      if (x.t !== y.t || ask.tnum(x.t)) return false;
      w = ask.tdate(x.t);
      return !!w && Math.abs(w.v - a) > 1e-12 * Math.abs(a);
    }
    function stoodFm(k, L) {
      var F = ask.formula(), X = ask.cells(), l = Array.isArray(k.fm) ? k.fm : [], ov = k.ov || [], fa = k.fa || [], n = L.at.length, R = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ new Map(), i, plain, s, out = { fm: [], ov: [], fa: [], by: {} }, dead = {}, doubt = [], live, is = function(q) {
        return q[0] + "," + q[1];
      };
      if (!L.head && L.n <= n + 1 && L.at.every(function(r, j) {
        return r === j + 1;
      }) && L.cols.every(function(c, j) {
        return c === j;
      })) return { fm: l, ov: ov, fa: fa, by: {}, same: true };
      R.set(L.head, 0);
      L.at.forEach(function(r, j) {
        R.set(r, j + 1);
      });
      L.cols.forEach(function(c, j) {
        if (c >= 0) C.set(c, j);
      });
      var runs = function(M, end, far, to) {
        var o = [];
        for (i = 0; i < end; i++) {
          var b = M.has(i) ? M.get(i) - i : null, e = o[o.length - 1];
          if (e && e[2] === b) e[1] = i;
          else o.push([i, i, b]);
        }
        o.push([end, far, to]);
        o.still = 1;
        return o;
      }, up = function(M) {
        var a = -1;
        return Array.from(M.keys()).sort(function(x, y) {
          return x - y;
        }).every(function(x) {
          var y = M.get(x), ok = y > a;
          a = y;
          return ok;
        });
      };
      var PR = runs(R, L.n, 9999999, n + 1 - L.n), PC = runs(C, L.m, 99999, null);
      if (!up(R) || !up(C)) return out;
      var word = function(r, c) {
        var a = r ? L.at[r - 1] : L.head, b = L.cols[c];
        return b < 0 ? "" : String(L.words(a, b));
      }, had = function(r, c) {
        return L.was(L.at[r - 1], L.cols[c]);
      }, form = function(q) {
        return L.nf ? L.nf(q[0], q[1]) : null;
      };
      var big = {};
      ov.forEach(function(q) {
        big[is(q)] = q;
      });
      l.forEach(function(q) {
        var r = R.get(q[0]), c = C.get(q[1]), t, x, b;
        if (!r || c === void 0) return;
        if (q[3]) {
          out.fm.push([r, c, q[2], 1]);
          return;
        }
        t = F.moved(q[2], PR, PC, 1e7, 1e5);
        x = t.split("#REF!").length > q[2].split("#REF!").length ? null : t;
        b = big[is(q)];
        if (x && b) {
          for (i = 1; i < b[2]; i++) if (R.get(q[0] + i) !== r + i) x = null;
          for (i = 1; i < b[3]; i++) if (C.get(q[1] + i) !== c + i) x = null;
        }
        if (x && !/\bRAND(BETWEEN|ARRAY)?\(/i.test(x) && !(F.lex(x) || []).some(function(t2) {
          return t2.k === "ref" && t2.all === "col";
        })) {
          if (!s) {
            plain = [];
            for (i = 0; i <= n; i++) plain.push(L.cols.map(function(z, j) {
              return word(i, j);
            }));
            s = X.sheet({ rows: plain, plain: 1, own: L.own, tg: k.tg });
          }
          var says = function(t2) {
            var z0, y = X.trial(s, t2, r, c, form(q));
            z0 = had(r, c);
            return !!y && (!!y.aw || !!(z0 && z0.aw) || sameSaid(z0, y, form(q)));
          };
          if (!says(x)) {
            if (/\b(ROW|COLUMN)\(/i.test(x) && (b = F.here(q[2], x, [q[0], q[1], r, c])) && says(b)) x = b;
            else doubt.push([r, c, q]);
          }
        }
        if (x) out.fm.push([r, c, x]);
        else {
          out.fm.push([r, c, q[2], 1]);
          out.by[c] = "cell";
          dead[is(q)] = 1;
        }
      });
      if (doubt.length) {
        live = X.sheet({ v: 2, rows: plain, plain: 1, own: L.own, tg: k.tg, fm: out.fm });
        doubt = doubt.filter(function(y) {
          return !sameSaid(had(y[0], y[1]), X.result(live, y[0], y[1]), form(y[2]));
        });
        l = {};
        doubt.forEach(function(y) {
          l[is(y)] = y[2];
        });
        out.fm = out.fm.map(function(y) {
          var q = l[is(y)];
          if (!q) return y;
          out.by[y[1]] = "cell";
          dead[is(q)] = 1;
          return [y[0], y[1], q[2], 1];
        });
      }
      ov.forEach(function(q) {
        if (!dead[is(q)] && R.get(q[0]) && C.has(q[1])) out.ov.push([R.get(q[0]), C.get(q[1]), q[2], q[3]]);
      });
      fa.forEach(function(q) {
        if (!dead[is(q)] && R.get(q[0]) && C.has(q[1])) out.fa.push([R.get(q[0]), C.get(q[1])]);
      });
      return out;
    }
    function round(me, by, names2, no) {
      var low = function(t) {
        return String(t == null ? "" : t).toLowerCase();
      }, B = me.book || {}, T = B.tables || [], order2 = B.sheets || names2;
      return {
        all: order2.every(function(n) {
          return !!by[low(n)];
        }),
        named: !!B.names && Object.keys(B.names).length > 0,
        name: function(w) {
          var n = B.names;
          return n && holds(n, w) ? n[w] : null;
        },
        table: function(w, at) {
          return (w ? T.filter(function(t) {
            return String(t.name).toUpperCase() === w;
          })[0] : T.filter(function(t) {
            return low(t.sheet) === low(me.sheet) && !!at && at[0] >= t.r0 && at[0] <= t.r1 && at[1] >= t.c0 && at[1] < t.c0 + t.cols.length;
          })[0]) || null;
        },
        // ("": the table the formula stands in)
        sheet: function(n) {
          if (low(n) === low(me.sheet)) return { own: true };
          var t = by[low(n)];
          if (!t) return null;
          return (no[me.id] || {})[t.id] ? { circle: true } : { id: t.id, mark: ask.shapeOf(t.d) };
        },
        run: function(a, b) {
          var L = order2.map(low), i = L.indexOf(low(a)), j = L.indexOf(low(b));
          return i < 0 || j < 0 ? null : order2.slice(Math.min(i, j), Math.max(i, j) + 1);
        }
      };
    }
    function formulasAll(tabs) {
      var by = {}, no = {}, live = {}, got = [], names2 = tabs.map(function(t) {
        return t.sheet;
      });
      tabs.forEach(function(t) {
        if (t && t.d && t.whole && t.id) by[String(t.sheet == null ? "" : t.sheet).toLowerCase()] = t;
      });
      var reach = function(a, b, seen) {
        if (a === b) return true;
        if (seen[a]) return false;
        seen[a] = 1;
        return (live[a] || []).some(function(x) {
          return reach(x, b, seen);
        });
      };
      tabs.forEach(function(t, i) {
        if (!t || !t.fm) {
          got[i] = null;
          return;
        }
        var g = formulas(t.d, t.fm, t.whole, round(t, by, names2, no)), again = false;
        (g ? g.reads : []).forEach(function(to) {
          if (to !== t.id && reach(to, t.id, {})) {
            (no[t.id] || (no[t.id] = {}))[to] = 1;
            again = true;
          }
        });
        if (again) g = formulas(t.d, t.fm, t.whole, round(t, by, names2, no));
        live[t.id] = g ? g.reads.slice() : [];
        got[i] = g;
      });
      return got;
    }
    function formulasWhy(x) {
      var W = x && x.why || {}, of = function(re) {
        return Object.keys(W).filter(function(k) {
          return re.test(k);
        }).map(function(k) {
          return k.replace(re, "");
        }).sort();
      }, few = function(l) {
        return l.slice(0, 12).join(", ") + (l.length > 12 ? " and " + (l.length - 12) + " more" : "");
      };
      var fn = of(/^fn:/), sh = of(/^sheet:/), out = [];
      if (fn.length) out.push("Not known here: " + few(fn) + ".");
      if (sh.length) out.push("Not read, no tab here: " + few(sh) + ".");
      if (W.sheet) out.push("Another file is not read.");
      if (W.circle) out.push("Sheets that read each other in a circle keep the file's figures.");
      if (x && x.other) out.unshift(formulasOther(x.other));
      return out.join(" ");
    }
    function rowsOld(d) {
      var f = d && d.source && d.source.fm, l = d && d.sheet && d.sheet.fm;
      return !!f && !f.at && !d.source.whole && Array.isArray(l) && l.some(function(q) {
        return !q[3] && /(^|[^A-Z0-9_.])(ROW|COLUMN)\s*\(/i.test(q[2]);
      });
    }
    var OLDS = /* @__PURE__ */ new WeakMap(), WRITES = { fr: "This file writes its months and days in French.", es: "This file writes its months and days in Spanish.", de: "This file writes its months and days in German.", en: "This file writes its months and days in English.", "?": "This file writes its months and days in a language the app does not know." };
    function tongueSaid(old, d) {
      var a = old && old.source && old.source.fm && old.source.fm.tg, b = d && d.source && d.source.fm && d.source.fm.tg, F = ask.formula(), l = d && d.sheet && d.sheet.fm;
      if (!a || !b || a.slice(0, 2) === b.slice(0, 2)) return "";
      return b === "en" && !(F && F.dayNames && Array.isArray(l) && l.some(function(q) {
        return F.dayNames(q[2]);
      })) ? "" : WRITES[b.slice(0, 2)] || "";
    }
    function namesOld(d) {
      var f = d && d.source && d.source.fm, k = d && d.sheet, F = ask.formula(), x;
      if (!f || f.tg || !d.source.whole || !k || !Array.isArray(k.fm) || !Array.isArray(d.typed) || !F || !F.tongues) return false;
      if (OLDS.has(d)) return OLDS.get(d);
      x = k.fm.some(function(q) {
        return !q[3] && F.dayNames(q[2]);
      });
      if (x && !ask.edited(d)) x = F.tongues([{ list: k.fm.filter(function(q) {
        return !q[3];
      }), rows: d.typed, at: Array.isArray(k.at) ? k.at : d.typed.map(function(r, i) {
        return i;
      }), n: k.n || d.typed.length, m: d.typed.reduce(function(a, r) {
        return Math.max(a, r.length);
      }, 1) }])[0].id !== "en";
      OLDS.set(d, x);
      return x;
    }
    function macros(name) {
      return /\.xlsm$/i.test(String(name || "")) ? "Its macros did not come along." : "";
    }
    function formulasSaid(x) {
      var n = x ? Math.floor(+x.n || 0) : 0, k = x ? Math.floor(+x.kept || 0) : 0;
      if (n < 1) return "";
      return (n === 1 ? "1 formula came in" : n.toLocaleString("en-US") + " formulas came in") + (k ? "; " + (k === n && n === 1 ? "it keeps" : k === 1 ? "1 keeps" : k.toLocaleString("en-US") + " keep") + " the file's figure." : ".");
    }
    function formulasOther(n, of) {
      n = Math.floor(+n || 0);
      return n < 1 ? "" : (n === 1 ? "1 figure" : n.toLocaleString("en-US") + " figures") + (of ? " of " + of : "") + (n === 1 ? " differs" : " differ") + " from the file: the app\u2019s own " + (n === 1 ? "stands" : "stand") + ", in the cells, the totals and the charts.";
    }
    return { sheets: sheets, tongued: tongued, formulas: formulas, stoodFm: stoodFm, formulasAll: formulasAll, formulasWhy: formulasWhy, rowsOld: rowsOld, tongueSaid: tongueSaid, namesOld: namesOld, macros: macros, formulasSaid: formulasSaid, formulasOther: formulasOther };
  }

  // packages/ground-keeping/src/sources-parts.ts
  function sourceParts() {
    var PART = 1e5, PART_CELLS = 125e4;
    function slices(list, per) {
      var out = [], i;
      for (i = 0; i < list.length; i += per) out.push(list.slice(i, i + per));
      return out;
    }
    function isCut(v) {
      return !!v && typeof v === "object" && !Array.isArray(v) && v.n >= 0 && v.parts >= 0;
    }
    var SHEET_LISTS = ["fm", "f", "at", "nf", "bd", "runs", "r", "mg", "hr", "wr", "ov", "fa"], MAPS = ["words", "made"], SHEET_LONG = 25e3;
    function wide(list) {
      var w = 1, i;
      for (i = 0; i < list.length && i < 50; i++) if (Array.isArray(list[i]) && list[i].length > w) w = list[i].length;
      return w;
    }
    function lists(d) {
      var out = [];
      if (d.dims && typeof d.dims === "object" && !Array.isArray(d.dims)) Object.keys(d.dims).forEach(function(g) {
        var v = d.dims[g];
        if (Array.isArray(v) && v.length > PART) out.push({ at: "dims", g: g, list: v, per: PART });
      });
      if (Array.isArray(d.typed) && d.typed.length) out.push({ at: "typed", list: d.typed, per: Math.max(1, Math.floor(PART_CELLS / wide(d.typed))) });
      if (d.sheet && typeof d.sheet === "object" && Array.isArray(d.sheet.rows) && d.sheet.rows.length) out.push({ at: "sheet", list: d.sheet.rows, per: Math.max(1, Math.floor(PART_CELLS / 4 / wide(d.sheet.rows))) });
      if (d.sheet && typeof d.sheet === "object") SHEET_LISTS.forEach(function(j) {
        var v = d.sheet[j];
        if (Array.isArray(v) && v.length > SHEET_LONG) out.push({ at: "sheet", g: j, list: v, per: PART });
      });
      MAPS.forEach(function(m) {
        if (d[m] && typeof d[m] === "object") Object.keys(d[m]).forEach(function(g) {
          var v = d[m][g];
          if (Array.isArray(v) && v.length > SHEET_LONG) out.push({ at: m, g: g, list: v, per: PART });
        });
      });
      return out;
    }
    function bulk(rec) {
      var d = rec && typeof rec === "object" ? rec.data : null, rows = d && typeof d === "object" && Array.isArray(d.rows) ? d.rows : null;
      return rows && rows.length ? [rows].concat(lists(d).map(function(x) {
        return x.list;
      })) : [];
    }
    function cut(rec) {
      var d = rec && typeof rec === "object" ? rec.data : null, rows = d && typeof d === "object" && Array.isArray(d.rows) ? d.rows : null;
      if (!rows || !rows.length) return { head: rec, parts: [] };
      var per = Math.max(1, Math.min(PART, Math.floor(PART_CELLS / Math.max(1, Array.isArray(d.cols) ? d.cols.length : (rows[0] || []).length)))), parts = slices(rows, per);
      var head = {}, data = {}, n = parts.length, mark = {};
      lists(d).forEach(function(x) {
        var sl = slices(x.list, x.per);
        mark[x.at + (x.g == null ? "" : ":" + x.g)] = { n: x.list.length, parts: sl.length };
        parts = parts.concat(sl);
      });
      Object.keys(d).forEach(function(k) {
        if (k === "rows") {
          data.rows = { n: rows.length, parts: n };
          return;
        }
        if (k === "typed" && mark.typed) {
          data.typed = mark.typed;
          return;
        }
        if (k === "sheet" && d.sheet && typeof d.sheet === "object" && (mark.sheet || SHEET_LISTS.some(function(j) {
          return mark["sheet:" + j];
        }))) {
          data.sheet = {};
          Object.keys(d.sheet).forEach(function(j) {
            data.sheet[j] = j === "rows" && mark.sheet ? mark.sheet : mark["sheet:" + j] || d.sheet[j];
          });
          return;
        }
        if (MAPS.indexOf(k) >= 0 && d[k] && typeof d[k] === "object") {
          data[k] = {};
          Object.keys(d[k]).forEach(function(g) {
            data[k][g] = mark[k + ":" + g] || d[k][g];
          });
          return;
        }
        if (k !== "dims" || !d.dims || typeof d.dims !== "object" || Array.isArray(d.dims)) {
          data[k] = d[k];
          return;
        }
        data.dims = {};
        Object.keys(d.dims).forEach(function(g) {
          data.dims[g] = mark["dims:" + g] || d.dims[g];
        });
      });
      Object.keys(rec).forEach(function(k) {
        head[k] = k === "data" ? data : rec[k];
      });
      return { head: head, parts: parts };
    }
    function pieces(head) {
      var d = head && typeof head === "object" ? head.data : null, n = 0;
      if (!d || typeof d !== "object" || !isCut(d.rows)) return 0;
      n = d.rows.parts;
      if (d.dims && typeof d.dims === "object") Object.keys(d.dims).forEach(function(g) {
        if (isCut(d.dims[g])) n += d.dims[g].parts;
      });
      if (isCut(d.typed)) n += d.typed.parts;
      if (d.sheet && typeof d.sheet === "object" && isCut(d.sheet.rows)) n += d.sheet.rows.parts;
      if (d.sheet && typeof d.sheet === "object") SHEET_LISTS.forEach(function(j) {
        if (isCut(d.sheet[j])) n += d.sheet[j].parts;
      });
      MAPS.forEach(function(m) {
        if (d[m] && typeof d[m] === "object") Object.keys(d[m]).forEach(function(g) {
          if (isCut(d[m][g])) n += d[m][g].parts;
        });
      });
      return n;
    }
    function whole2(head, parts) {
      if (!pieces(head)) return head;
      var d = head.data, at = 0, rec = {}, data = {};
      var join = function(c) {
        var out = new Array(c.n), o = 0, i, j, p;
        for (i = 0; i < c.parts; i++) {
          p = parts[at++] || [];
          for (j = 0; j < p.length; j++) out[o++] = p[j];
        }
        out.length = o;
        return out;
      };
      var rows = join(d.rows), dims = null, typed2 = null, sheet = null, maps = {};
      if (d.dims && typeof d.dims === "object" && !Array.isArray(d.dims)) {
        dims = {};
        Object.keys(d.dims).forEach(function(g) {
          dims[g] = isCut(d.dims[g]) ? join(d.dims[g]) : d.dims[g];
        });
      }
      if (isCut(d.typed)) typed2 = join(d.typed);
      if (d.sheet && typeof d.sheet === "object" && (isCut(d.sheet.rows) || SHEET_LISTS.some(function(j) {
        return isCut(d.sheet[j]);
      }))) {
        var got = {};
        if (isCut(d.sheet.rows)) got.rows = join(d.sheet.rows);
        SHEET_LISTS.forEach(function(j) {
          if (isCut(d.sheet[j])) got[j] = join(d.sheet[j]);
        });
        sheet = {};
        Object.keys(d.sheet).forEach(function(j) {
          sheet[j] = got[j] || d.sheet[j];
        });
      }
      MAPS.forEach(function(m) {
        if (d[m] && typeof d[m] === "object") {
          maps[m] = {};
          Object.keys(d[m]).forEach(function(g) {
            maps[m][g] = isCut(d[m][g]) ? join(d[m][g]) : d[m][g];
          });
        }
      });
      Object.keys(d).forEach(function(k) {
        data[k] = k === "rows" ? rows : maps[k] ? maps[k] : k === "dims" && dims ? dims : k === "typed" && typed2 ? typed2 : k === "sheet" && sheet ? sheet : d[k];
      });
      Object.keys(head).forEach(function(k) {
        rec[k] = k === "data" ? data : head[k];
      });
      return rec;
    }
    return { PART: PART, SHEET_LISTS: SHEET_LISTS, MAPS: MAPS, isCut: isCut, bulk: bulk, cut: cut, pieces: pieces, whole: whole2 };
  }

  // apps/bridge/src/carried/sources-columns-changes-headings.ts
  var names = { cutSourcesColumnsChangesHeadings: { sourcesRules: sourcesRules, workbookFormulas: workbookFormulas, sourceParts: sourceParts } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sources-columns-changes-headings.ts", "carried": ["cutSourcesColumnsChangesHeadings"], "dropped": [], "where": [] });
})();
