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

  // packages/ground-links/src/sources-who-reads-joins.ts
  var FIGURE = String.fromCharCode(1);
  var END = String.fromCharCode(2);
  function sourceLinks(ask) {
    var MON = ask.MON, holds = ask.holds, text = ask.text, ownKey = ask.ownKey, fmKeys = ask.fmKeys, perKept = ask.perKept, filed = ask.filed, saidAt = ask.saidAt, figWords = ask.figWords, dayWords = ask.dayWords;
    var USE_WORDS = { id: 1, tab: 1, title: 1, name: 1, memo: 1, uname: 1, unit: 1, lead: 1, alt: 1, src: 1, t: 1, lt: 1, words: 1, text: 1 }, USE_MONTHS = { spark: 1, fcast: 1, bridge: 1 };
    function useIn(x, keys, as, got, n) {
      if (typeof x === "string") {
        if (holds(keys, x)) got[as] = 1;
        return;
      }
      if (!x || typeof x !== "object" || n > 16) return;
      if (Array.isArray(x)) {
        x.forEach(function(v) {
          useIn(v, keys, as, got, n + 1);
        });
        return;
      }
      if (n && typeof x.from === "string") return;
      if (keys.month && (holds(USE_MONTHS, x.form) || x.chg)) got[as] = 1;
      Object.keys(x).forEach(function(k) {
        if (holds(USE_WORDS, k)) return;
        var v = x[k];
        if ((k === "f" || k === "F" || k === "only") && v && typeof v === "object" && !Array.isArray(v)) {
          Object.keys(v).forEach(function(j) {
            if (holds(keys, j) && v[j]) got.filter = 1;
          });
          if (k === "f" && v.F) useIn({ F: v.F }, keys, as, got, n + 1);
          if (keys.month && Array.isArray(v.months) && v.months.length) got.filter = 1;
          return;
        }
        if (holds(keys, k) && v) got[as] = 1;
        useIn(v, keys, as, got, n + 1);
      });
    }
    function useAs(got) {
      return ["measure", "grouping", "filter"].filter(function(k) {
        return got[k];
      });
    }
    function shown(v, fn, n) {
      var F;
      if (!v || typeof v !== "object" || n > 16) return;
      if (Array.isArray(v)) {
        v.forEach(function(x) {
          shown(x, fn, n + 1);
        });
        return;
      }
      if (Array.isArray(v.rows) && (F = ask.formula())) {
        var fr = {};
        v.rows.forEach(function(r) {
          (Array.isArray(r) ? r : []).forEach(function(c) {
            if (c && c.fm) F.fars(c.fm).forEach(function(f) {
              (fr[f[0]] = fr[f[0]] || {})[f[1]] = 1;
            });
          });
        });
        Object.keys(fr).forEach(function(id) {
          fn({ is: "table", page: "page-" + id, x: v, keys: fr[id] });
        });
      }
      if (typeof v.from === "string") fn({ is: "chart", page: v.from, x: v });
      if (v.ln && typeof v.ln === "object") fn({ is: "table", page: "page-" + v.ln.s, x: v });
      Object.keys(v).forEach(function(k) {
        shown(v[k], fn, n + 1);
      });
    }
    function elsewhere(vals, cells) {
      var out = {};
      shown(vals, function(h) {
        if (cells && !(h.keys && h.keys["!"])) return;
        var m = /^page-([a-z0-9]{4,12})$/.exec(h.page);
        if (m) out[m[1]] = (out[m[1]] || 0) + 1;
      }, 0);
      return out;
    }
    function uses(rec, key, o) {
      key = String(key);
      o = o || {};
      var col = (rec && Array.isArray(rec.cols) ? rec.cols : []).filter(function(c) {
        return c && c.key === key;
      })[0];
      if (!col) return null;
      var recs = o.recs || {}, me = needs(rec.id, recs)[0], out = { dashboards: [], places: [], joins: [], columns: [], formulas: [], none: true }, as = col.kind === "sum" || col.kind === "avg" ? "measure" : "grouping", named;
      if (me == null) return out;
      var base = function(id) {
        var r = recs[id];
        return r && r.of && recs[r.of] ? String(r.of) : String(id);
      }, src = recs[me], nameOf = {}, KEYS = {};
      var pages = (Array.isArray(o.pages) ? o.pages : []).filter(function(p) {
        return p && recs[p.id];
      });
      pages.forEach(function(p) {
        nameOf[p.id] = text(p.name, 120);
      });
      readers(me, recs).forEach(function(id) {
        var ks = {}, b = base(id);
        if (b === me) ks[key] = 1;
        (recs[b] && Array.isArray(recs[b].links) ? recs[b].links : []).forEach(function(l) {
          if (l && base(l.to) === me) ks["j" + l.id + "_" + key] = 1;
        });
        KEYS["page-" + id] = ks;
      });
      var opened = function(id) {
        return o.open && Array.isArray(o.open[id]) ? o.open[id] : [];
      };
      var chart = function(page, x, got) {
        if (x && x.std) x = opened(page.replace(/^page-/, "")).filter(function(t) {
          return t && t.id === x.std;
        })[0];
        if (x && x.kpi && KEYS[page]) useIn(x.kpi, KEYS[page], as, got, 0);
      };
      var far = function(v, fn) {
        shown(v, function(h) {
          var ks = KEYS[h.page];
          if (ks && (h.keys ? h.keys[key] : h.is === "chart" || ks[key])) fn(h);
        }, 0);
      };
      pages.forEach(function(p) {
        if (p.alone) return;
        var pk = "page-" + p.id, ks = KEYS[pk] || {}, k = o.kept && o.kept[pk] || {}, tabs = [], byTab = {}, charts = [], views = Array.isArray(k.views) ? k.views : Array.isArray(k.items) ? [{ items: k.items }] : [];
        var first = views.filter(function(v) {
          return v && (k.v >= 3 ? !!v.id && v.id === k.star : v.name === k.cur);
        })[0] || (Array.isArray(k.views) ? null : views[0]) || null;
        var tile = function(it) {
          var got = {};
          if (!it || typeof it !== "object") return got;
          if (it.type !== "far") {
            var s = it.type ? null : opened(p.id).filter(function(t) {
              return t.id === it.id;
            })[0];
            useIn(s ? s.kpi : it, ks, as, got, 0);
          }
          far(it, function(h) {
            if (h.is === "table") got[as] = 1;
            else chart(h.page, h.x, got);
          });
          return got;
        };
        (first ? first.items || [] : opened(p.id).map(function(t) {
          return Object.assign({ type: "kpi", name: t.name }, t.kpi, { id: t.id });
        })).concat(Array.isArray(k.inbox) ? k.inbox : []).forEach(function(it) {
          var got = tile(it), tb = text(it && it.tab, 60);
          if (!useAs(got).length) return;
          if (it.type !== "kpi" && !it.kpi) it = Object.assign({}, opened(p.id).filter(function(t) {
            return t.id === it.id;
          })[0], it);
          charts.push(text(it.title || it.name || it.kpi && it.kpi.title, 120));
          if (!holds(byTab, tb)) {
            byTab[tb] = {};
            tabs.push(tb);
          }
          Object.keys(got).forEach(function(g) {
            byTab[tb][g] = 1;
          });
        });
        var own = ks[key] && as === "grouping", list = null, r = recs[p.id].of ? recs[p.id] : src, on = false;
        if (own) {
          list = first && Array.isArray(first.shown) ? first.shown : Array.isArray(r.filters) ? r.filters.concat(holds(col, "own") ? [key] : []) : null;
          on = !list || list.indexOf(key) >= 0 || key === "month" && !(first && Array.isArray(first.shown));
        }
        if (first && first.f) {
          var fg = {};
          useIn({ f: first.f }, ks, as, fg, 0);
          if (fg.filter) on = true;
        }
        var rest = views.filter(function(v) {
          if (!v || v === first) return false;
          if ((v.items || []).some(function(it) {
            return useAs(tile(it)).length;
          })) return true;
          var g = {};
          useIn({ f: v.f || null, shown: v.shown || null }, ks, as, g, 0);
          return useAs(g).length > 0;
        }).map(function(v) {
          return text(v.name, 80);
        });
        if (tabs.length || on || rest.length) out.dashboards.push({ key: pk, name: nameOf[p.id], tabs: tabs.map(function(t) {
          return { tab: t, as: useAs(byTab[t]) };
        }), filter: on, views: rest, charts: charts });
      });
      (Array.isArray(o.places) ? o.places : []).forEach(function(pl) {
        var what = [], seen = {};
        if (!pl) return;
        far(pl.v, function(h) {
          var got = {};
          if (h.is === "table") got[as] = 1;
          else chart(h.page, h.x, got);
          if (!useAs(got).length) return;
          var w = { is: h.is, name: text(h.x.name || h.x.kpi && ((named = ask.farTitle()) ? named(h.x) : h.x.kpi.title), 120) }, s = w.is + w.name;
          if (!seen[s]) {
            seen[s] = 1;
            what.push(w);
          }
        });
        if (what.length) out.places.push({ href: String(pl.href), name: text(pl.name, 120), doc: text(pl.doc, 120), what: what });
      });
      var joined = {}, join = function(id) {
        id = base(id);
        if (recs[id] && id !== me && !joined[id]) {
          joined[id] = 1;
          out.joins.push({ id: id, name: nameOf[id] || text(recs[id].title, 120) });
        }
      };
      (Array.isArray(src.links) ? src.links : []).forEach(function(l) {
        if (l && l.a === key) join(l.to);
      });
      Object.keys(recs).forEach(function(id) {
        if (recs[id] && !recs[id].of) (Array.isArray(recs[id].links) ? recs[id].links : []).forEach(function(l) {
          if (l && l.b === key && base(l.to) === me) join(id);
        });
      });
      (Array.isArray(src.calc) ? src.calc : []).forEach(function(c) {
        if (c && c.id && c.name && (c.of === key || c.a === key || c.b === key || c.kind === "fm" && fmKeys(c.fm).some(function(k) {
          return k === key || keyNow(src, k) === key;
        })) && rec.cols.some(function(x) {
          return x.key === ownKey(c);
        })) out.columns.push({ key: ownKey(c), name: text(c.name, 120) });
      });
      readBy(me, recs, key).forEach(function(x) {
        out.formulas.push({ id: x.id, name: nameOf[x.id] || x.name, cols: x.cols });
      });
      if (o.unread) out.unread = 1;
      out.none = !(out.formulas.length || out.dashboards.length || out.places.length || out.joins.length || out.columns.length);
      return out;
    }
    function needed(u) {
      var ds = u ? u.dashboards : [], d = ds.filter(function(x) {
        return x.charts.length;
      })[0] || ds[0], p = u && u.places[0], t = "";
      if (d && d.charts.length) t = (d.charts[0] ? "The chart \u201C" + d.charts[0] + "\u201D on " : "A chart on ") + d.name;
      else if (p) t = (p.what[0].name ? "The chart \u201C" + p.what[0].name + "\u201D on " : "A chart or a table on ") + p.name;
      else if (d) t = d.filter ? "A filter of " + d.name : "The saved view \u201C" + d.views[0] + "\u201D of " + d.name;
      return t ? t + " would lose this column." : u && u.unread ? ask.unread() : "";
    }
    function lost(a, b) {
      var head = function(d) {
        return ask.derive(Object.assign({}, d, { rows: { n: 0, parts: 0 } })).cols;
      }, now = head(b);
      return head(a).filter(function(k) {
        return now.indexOf(k) < 0;
      });
    }
    function changes(rec, key) {
      var c = (rec && Array.isArray(rec.cols) ? rec.cols : []).filter(function(x) {
        return x && x.key === String(key);
      })[0], out = [];
      if (!c) return out;
      if (c.edits) out.push({ k: "cells", n: c.edits });
      if (c.was) out.push({ k: "was", name: c.was });
      if (c.fresh) out.push({ k: "fresh" });
      if (c.missing) out.push({ k: "missing" });
      return out;
    }
    function rekey(v, keys) {
      var pre = Object.keys(keys || {}).filter(function(k) {
        return /_$/.test(k);
      });
      function one(t) {
        if (Object.prototype.hasOwnProperty.call(keys, t)) return keys[t];
        for (var i = 0; i < pre.length; i++) if (t.indexOf(pre[i]) === 0) return keys[pre[i]] + t.slice(pre[i].length);
        return t;
      }
      function walk(x) {
        if (typeof x === "string") return one(x);
        if (Array.isArray(x)) return x.map(walk);
        if (!x || typeof x !== "object") return x;
        var o = {};
        Object.keys(x).forEach(function(k) {
          o[one(k)] = walk(x[k]);
        });
        return o;
      }
      return pre.length || Object.keys(keys || {}).length ? walk(v) : v;
    }
    function adopt(base, own) {
      base = base || {};
      own = own || {};
      var mine = (Array.isArray(own.calc) ? own.calc : []).filter(function(c) {
        return c && c.id && c.name;
      }), theirs = (Array.isArray(own.links) ? own.links : []).filter(function(l) {
        return l && l.id;
      });
      if (!mine.length && !theirs.length && own.calc == null && own.calcN == null && own.links == null) return { base: base, own: own, keys: {}, moved: false };
      var copy = function(x) {
        return JSON.parse(JSON.stringify(x));
      }, has = function(l, id) {
        return l.some(function(x) {
          return x && x.id === id;
        });
      };
      var def = function(c) {
        var o = {};
        Object.keys(c).sort().forEach(function(k2) {
          if (k2 !== "id" && k2 !== "name") o[k2] = c[k2];
        });
        return JSON.stringify(o);
      }, key = ownKey;
      var calc = copy(Array.isArray(base.calc) ? base.calc : []), links = copy(Array.isArray(base.links) ? base.links : []), keys = {}, title = text(own.title, 60);
      var n = Math.max(0, Math.floor(+base.calcN || 0), Math.floor(+own.calcN || 0));
      calc.concat(mine).forEach(function(c) {
        var m = /^c(\d+)$/.exec(String(c && c.id));
        if (m) n = Math.max(n, +m[1]);
      });
      var named = function(c) {
        return text(c.name + (title ? " (" + title + ")" : " (2)"), 100);
      };
      mine.forEach(function(c) {
        var twin = calc.filter(function(b) {
          return b && def(b) === def(c) && (b.name === c.name || b.name === named(c));
        })[0], was = key(c);
        c = copy(c);
        if (twin) c = twin;
        else {
          if (calc.some(function(b) {
            return b && String(b.name).toLowerCase() === String(c.name).toLowerCase();
          })) c.name = named(c);
          if (has(calc, c.id)) c.id = "c" + ++n;
          calc.push(c);
        }
        if (key(c) !== was) keys[was] = key(c);
      });
      theirs.forEach(function(l) {
        var twin = links.filter(function(b) {
          return b && b.to === l.to && b.a === l.a && b.b === l.b;
        })[0], was = l.id;
        l = copy(l);
        if (twin) l = twin;
        else {
          while (has(links, l.id)) l.id += "b";
          links.push(l);
        }
        if (l.id !== was) keys["j" + was + "_"] = "j" + l.id + "_";
      });
      var b2 = {}, o2 = {}, k;
      for (k in base) if (Object.prototype.hasOwnProperty.call(base, k)) b2[k] = base[k];
      for (k in own) if (Object.prototype.hasOwnProperty.call(own, k) && k !== "calc" && k !== "calcN" && k !== "links") o2[k] = own[k];
      if (calc.length || base.calc) b2.calc = calc;
      if (n || base.calcN != null) b2.calcN = n;
      if (links.length || base.links) b2.links = links;
      ["filters", "charts", "tpl"].forEach(function(x) {
        if (o2[x] != null) o2[x] = rekey(o2[x], keys);
      });
      return { base: b2, own: o2, keys: keys, moved: true };
    }
    function tidy(v) {
      return String(v == null ? "" : v).replace(/[\u00ad\u200b-\u200f\u2060-\u2064\ufeff]/g, "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
    }
    function header(v) {
      return String(v == null ? "" : v).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, "");
    }
    function names2(d) {
      var out = {}, v = d && d.names, k, n = 0;
      if (!v || typeof v !== "object") return out;
      for (k in v) if (Object.prototype.hasOwnProperty.call(v, k) && /^(month|[dm]\d{1,4})$/.test(k) && v[k] && n < 200) {
        var f = tidy(v[k].from), t = tidy(v[k].to);
        if (f && t) {
          out[k] = { from: f, to: t };
          n++;
        }
      }
      return out;
    }
    function naming(cols, key, raw) {
      var t = tidy(raw), h = header(t), hit = t && cols.filter(function(c) {
        return c.key !== key && header(c.label) === h;
      })[0];
      return { t: t, why: !t || /^=/.test(t) ? "Give the column a name." : hit ? "This data source already has a column " + hit.label + "." : "" };
    }
    function nameHolds(d, n, k) {
      return Object.prototype.hasOwnProperty.call(d.labels || {}, k) && (!Array.isArray(d.cols) || d.cols.indexOf(k) >= 0) && header(tidy(d.labels[k])) === header(n[k].from);
    }
    function renamed(d) {
      if (!d || !d.labels) return d;
      var n = names2(d), ks = Object.keys(n).filter(function(k2) {
        return nameHolds(d, n, k2);
      }), out = {}, k;
      if (!ks.length) return d;
      for (k in d) if (Object.prototype.hasOwnProperty.call(d, k)) out[k] = d[k];
      out.labels = {};
      for (k in d.labels) out.labels[k] = d.labels[k];
      out.filed = {};
      ks.forEach(function(x) {
        out.filed[x] = String(d.labels[x]);
        out.labels[x] = n[x].to;
      });
      return out;
    }
    function heads(id, title, d) {
      d = renamed(d) || {};
      var sums = Array.isArray(d.sums) ? d.sums : [], dims = d.dims || {}, labels = d.labels || {};
      return { id: String(id), title: text(title, 120), cols: (Array.isArray(d.cols) ? d.cols : []).map(function(k) {
        return { key: String(k), label: labels[k] == null ? String(k) : String(labels[k]), kind: d.month && k === d.month ? "month" : sums.indexOf(k) >= 0 ? "sum" : dims[k] ? "dim" : "off" };
      }) };
    }
    function linkable(mine, others) {
      var prep = function(x) {
        return (x && Array.isArray(x.cols) ? x.cols : []).map(function(c) {
          c = c || {};
          return { key: String(c.key), label: tidy(c.label), kind: c.kind, h: header(c.label) };
        }).filter(function(c) {
          return c.h;
        });
      };
      var me = prep(mine), offers = [];
      (Array.isArray(others) ? others : []).forEach(function(o) {
        if (!o || mine && o.id === mine.id) return;
        var by = /* @__PURE__ */ Object.create(null), on = [];
        prep(o).forEach(function(c) {
          if (!by[c.h]) by[c.h] = c;
        });
        me.forEach(function(a) {
          var b = by[a.h];
          if (b && a.kind === "dim" && b.kind === "dim") on.push({ a: a.key, b: b.key, label: a.label, as: [a.label, b.label] });
        });
        if (on.length) offers.push({ id: String(o.id), title: text(o.title, 120), on: on });
      });
      return { offers: offers };
    }
    function needs(id, recs, own) {
      recs = recs || {};
      var has = function(k) {
        return Object.prototype.hasOwnProperty.call(recs, k) && !!recs[k] && typeof recs[k] === "object";
      };
      id = String(id == null ? "" : id);
      if (!has(id)) return [];
      var base = function(k) {
        var r = recs[k];
        return r.of && has(String(r.of)) ? String(r.of) : k;
      }, out = [], seen = {};
      var put = function(k) {
        if (has(k) && !seen[k]) {
          seen[k] = 1;
          out.push(k);
        }
      };
      var me = base(id);
      put(me);
      [recs[me], recs[id]].forEach(function(r) {
        (Array.isArray(r.links) ? r.links : []).concat(!own && Array.isArray(r.reads) ? r.reads : []).forEach(function(l) {
          if (l && l.to != null && has(String(l.to))) put(base(String(l.to)));
        });
      });
      return out;
    }
    function readers(id, recs) {
      var me = needs(id, recs)[0];
      if (me == null) return [];
      return [me].concat(Object.keys(recs).filter(function(k) {
        return k !== me && needs(k, recs).indexOf(me) >= 0;
      }));
    }
    function light(d) {
      var o = {}, k;
      for (k in d) if (Object.prototype.hasOwnProperty.call(d, k)) o[k] = k === "rows" ? { n: ask.rowsOf(d), parts: 0 } : d[k];
      return o;
    }
    function offered(id, title, d) {
      var h = d && Array.isArray(d.cols) && Array.isArray(d.sums) && d.dims && d.labels ? heads(id, title, ask.derive(light(d))) : { id: String(id), cols: [] };
      return { id: h.id, name: text(title, 120), cols: h.cols };
    }
    function keyNow(d, key) {
      var n = 0, k = String(key), on = function(k2) {
        return (d.cols || []).indexOf(k2) >= 0 || (d.calc || []).some(function(c) {
          return c && c.id && c.name && ownKey(c) === k2;
        });
      };
      while (!on(k) && d.keys && holds(d.keys, k) && n++ < 20) k = String(d.keys[k]);
      return on(k) ? k : "";
    }
    var CALLED = 20;
    function namesNow(d) {
      var o = {};
      if (d && Array.isArray(d.cols) && Array.isArray(d.sums) && d.dims && d.labels) heads("", "", ask.derive(light(d))).cols.forEach(function(c) {
        o[c.key] = c.label;
      });
      return o;
    }
    function calledOf(d) {
      return (d && Array.isArray(d.called) ? d.called : []).filter(function(x) {
        return x && typeof x === "object" && !Array.isArray(x);
      });
    }
    function calledNext(was, now, a) {
      if (!was || !now || was === now && !a || was.of || now.of) return now;
      a = a || namesNow(was);
      var b = namesNow(now), o = {}, l = calledOf(was);
      Object.keys(b).forEach(function(k) {
        if (holds(a, k) && a[k] !== b[k]) o[k] = a[k];
      });
      if (Object.keys(o).length) l = [o].concat(l).slice(0, CALLED);
      if (l.length) now.called = l;
      else delete now.called;
      return now;
    }
    function calledBy(d) {
      var at = namesNow(d);
      return calledOf(d).map(function(x) {
        at = Object.assign({}, at);
        Object.keys(x).forEach(function(k) {
          if (holds(at, k)) at[k] = text(x[k], 120);
        });
        return at;
      });
    }
    function columnOf(d, key) {
      var t = d.typed, i, names3, vals, own = d.cols.indexOf(key) < 0, x = own ? ask.derive(Object.assign({}, d, { calc: d.calc.filter(function(c) {
        return c && (c.kind === "fm" || ownKey(c) === key);
      }) })) : d;
      i = !own && Array.isArray(t) && t.length === d.rows.length + 1 ? ask.labelled(t[0]).indexOf(d.labels[key]) : -1;
      var fig = i >= 0 && (d.sums || []).indexOf(key) >= 0 && ask.powered();
      if (i >= 0) return { vals: t.slice(1).map(function(r) {
        return r[i] === "" || r[i] == null ? null : fig ? fig(r[i]) : r[i];
      }) };
      i = x.cols.indexOf(key);
      if (i < 0) return { vals: [] };
      names3 = x.dims[key];
      var bare = ask.names(), look = bare && (x.face || {})[key] === 1;
      var nf = (x.sums || []).indexOf(key) >= 0 && perKept(d, key) ? filed(d, key) : null;
      var day = saidAt(x, key), far = x.month === key ? function(r) {
        return /^\d{4}-\d{2}$/.test(String(r[i])) ? MON[+String(r[i]).slice(5, 7) - 1] + " " + String(r[i]).slice(0, 4) : null;
      } : names3 ? function(r) {
        var w = names3[r[i]];
        return w == null || w === "Not given" ? null : look ? bare.bare(w) : String(w);
      } : function(r) {
        return r[i] == null ? null : nf ? figWords(r[i], nf) : r[i];
      };
      vals = x.rows.map(day < 0 ? far : function(r) {
        return r[day] == null ? far(r) : dayWords(r[day]);
      });
      var un = !own ? ask.under(d, key) : null;
      if (un) un.forEach(function(o, i2) {
        vals[i2] = null;
      });
      return { vals: vals };
    }
    function loops(own, id, recs) {
      var todo = [String(id)], seen = {}, x;
      own = String(own);
      while (todo.length) {
        x = todo.pop();
        if (x === own) return true;
        if (seen[x]) continue;
        seen[x] = 1;
        ((recs[x] || {}).reads || []).forEach(function(r) {
          if (r) todo.push(String(r.to));
        });
      }
      return false;
    }
    function readBy(id, recs, key) {
      var me = recs[id] || {};
      return Object.keys(recs).map(function(k) {
        var r = recs[k], l = r && !r.of && Array.isArray(r.reads) ? r.reads.filter(function(x) {
          return x && x.to === id && (key == null || x.key === key || keyNow(me, x.key) === key);
        }) : [], L = l.length ? (renamed(r) || {}).labels || {} : {};
        return l.length ? { id: k, name: text(r.title, 120), cols: l.map(function(x) {
          return text(L[x.at], 120);
        }).filter(function(t, i, a) {
          return t && a.indexOf(t) === i;
        }), cells: l.some(function(x) {
          return x.key === "!";
        }) } : null;
      }).filter(Boolean);
    }
    function follows(id, recs) {
      recs = recs || {};
      var seen = {}, tabs = [], todo = [String(id)], x;
      seen[String(id)] = 1;
      var take = function(k) {
        var r = recs[k];
        if (seen[k] || !r || r.of || !Array.isArray(r.reads) || !r.reads.some(function(q) {
          return q && String(q.to) === x;
        })) return;
        seen[k] = 1;
        tabs.push(k);
        todo.push(k);
      };
      while (todo.length) {
        x = todo.shift();
        Object.keys(recs).forEach(take);
      }
      return { tabs: tabs, pages: Object.keys(recs).filter(function(k) {
        return !!recs[k] && !!recs[k].of && tabs.indexOf(String(recs[k].of)) >= 0;
      }) };
    }
    function listed3(l) {
      return l.length < 2 ? l.join("") : l.length <= 3 ? l.slice(0, -1).join(", ") + " and " + l[l.length - 1] : l.slice(0, 2).join(", ") + " and " + (l.length - 2) + " more";
    }
    function followsSaid(tabs, pages, far, other) {
      var out = [], one = other ? "data source" : "tab";
      if (!tabs || !tabs.length) return "";
      out.push("When you save, the " + (tabs.length === 1 ? one + " " + tabs[0] + " follows." : one + "s " + listed3(tabs) + " follow."));
      if (pages && pages.length) out.push(pages.length === 1 ? "So does the dashboard " + pages[0] + "." : "So do the dashboards " + listed3(pages) + ".");
      if (far > 0) out.push(far === 1 ? "So does 1 chart on a slide or another page." : "So do " + far + " charts on slides or other pages.");
      return out.join(" ");
    }
    function known(reads, recs, tabOf) {
      return (reads || []).map(function(x) {
        var d = recs[x.to], k = d && !d.of ? keyNow(d, x.key) : "", t;
        if (x && x.key === "!") {
          if (!d || d.of) return x;
          t = tabOf ? tabOf(String(x.to)) || {} : x;
          return Object.assign({}, x, { name: text(d.title, 120), head: "!" }, t.tab && t.book ? { tab: text(t.tab, 120), book: text(t.book, 12) } : null);
        }
        var h = k ? offered(x.to, d.title, d).cols.filter(function(c) {
          return c.key === k;
        })[0] : null;
        return h ? Object.assign({}, x, { name: text(d.title, 120), head: text(h.label, 120) }) : x;
      });
    }
    function shapeOf(d) {
      var s = d && d.source ? d.source.shape : "";
      return typeof s === "string" ? s.slice(0, 12) : "";
    }
    function shapeNext(was, went, r) {
      was = String(was || "");
      if (!went) return was;
      var a = (was || "0000000000").slice(0, 5), x = (String(r || "") + "0000000000").replace(/[^a-z0-9]/g, "0");
      return (went & 2 ? x.slice(5, 10) : a) + x.slice(0, 5);
    }
    function placed(d) {
      var t = d && d.typed;
      if (Array.isArray(t) && t.length && (t.length > 1 || d.source && d.source.whole)) {
        var a = ask.rowsAt(d), fig = /^[-+(]?[^\p{L}\d]{0,3}\d[\d\s.,'\u2019]*[^\p{L}\d]{0,3}\)?$/u;
        return { n: t.length, h: d.cols && d.cols.length ? ask.headAt(d) : -1, m: t.reduce(function(m, r) {
          return Math.max(m, r.length);
        }, 0), at: function(i) {
          return a ? a[i] : i;
        }, cell: function(i, j) {
          var x = t[i][j];
          x = x == null ? "" : String(x).trim();
          return fig.test(x) ? FIGURE + x : x;
        } };
      }
      if (!d || !Array.isArray(d.cols) || !Array.isArray(d.rows)) return null;
      var L = d.labels || {}, S = {};
      (d.sums || []).forEach(function(c) {
        S[c] = 1;
      });
      return { n: d.rows.length + 1, h: 0, m: d.cols.length, at: function(i) {
        return i;
      }, cell: function(i, j) {
        var c = d.cols[j], v;
        if (!i) return String(L[c] == null ? c : L[c]).trim();
        v = d.rows[i - 1][j];
        if (v == null) return "";
        if (S[c] || c !== "month" && !(d.dims || {})[c]) return FIGURE + v;
        return c === "month" ? String(v) : String(d.dims[c][v] == null ? "" : d.dims[c][v]);
      } };
    }
    var yearly = (function() {
      var Y4 = "(?:19|2[01])\\d\\d", FY = "(?:(?:FY|CY|AY|GJ|EF|AF)[ '\u2019.-]?(?:" + Y4 + "|\\d\\d)|['\u2019]\\d\\d)", TWO = new RegExp("^(?:(?:FY|CY|AY|GJ|EF|AF)[ .-]?)?(" + Y4 + "|\\d\\d) ?[/\u2013-] ?(" + Y4 + "|\\d\\d)$", "i"), WITH = "(?:Q|H|T|S|W|KW|CW|P|M)\\d{1,2}", MON2 = "(?:jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec|janv|f\xE9vr?|mars|avr|mai|juin|juil|ao\xFBt|d\xE9c|ene|abr|ago|dic|m\xE4rz?|okt|dez)\\.?";
      var YEAR = new RegExp("^(?:" + Y4 + "|" + FY + "|" + WITH + "[ /-]?(?:" + Y4 + "|" + FY + ")|(?:" + Y4 + "|" + FY + ")[ /-]?" + WITH + "|(?:" + Y4 + "|" + FY + ") ?[AEBFP]|" + WITH + "[ /'\u2019-]{1,2}\\d\\d ?[AEBFP]?|" + MON2 + "[ /'\u2019-]{1,2}\\d\\d)$", "i"), SAYS = new RegExp("^(?=.*(?:^|[ (])(?:" + Y4 + "|" + FY + ")(?:$|[ ),:]))(?:[\\p{L}.&(),:'\u2019-]+|\\(?(?:" + Y4 + "|" + FY + ")[),:]*)(?: (?:[\\p{L}.&(),:'\u2019-]+|\\(?(?:" + Y4 + "|" + FY + ")[),:]*))+$", "iu");
      var YHEAD = /^(?:(?:fiscal|financial|calendar|business|school|budget) )?(?:year|yr|fy|cy)$|^(?:ann\u00e9e|exercice)(?: (?:fiscale?|comptable|civile|budg\u00e9taire))?$|^(?:a\u00f1o|ejercicio)(?: (?:fiscal|natural|contable))?$/i;
      var DAY = /^(?:\d{1,4}([.\/-])\d{1,2}\1\d{1,4}|(?:19|2[01])\d\d[-\/]\d{1,2}|\d{1,2}[-\/](?:19|2[01])\d\d|(?:\d{1,2}\.?\s+)?\p{L}{3,}\.?,?\s+(?:\d{1,2},?\s+)?(?:19|2[01])\d\d)(?:[T\s]+\d{1,2}:\d\d(?::\d\d)?)?$/u;
      return function(x, head) {
        var bare = x.replace(FIGURE, "").replace(/\s+/g, " "), q;
        if (YEAR.test(bare) || DAY.test(bare) || /^\d\d$/.test(bare) && YHEAD.test(head)) return true;
        if (x.charAt(0) === FIGURE) return false;
        q = TWO.exec(bare);
        return q ? +q[2] % 100 === (+q[1] + 1) % 100 : SAYS.test(bare);
      };
    })();
    var PERIOD = /^(?:(?:Q|H|T|S|W|KW|CW|P|M)[ .-]?\d{1,2}|\d{1,2}|\d{1,2}(?:st|nd|rd|th|er|e|\.|\u00ba|\u00aa)? ?(?:quarter|quartal|trimestre|trim\.?|half|halbjahr|semestre|semester)|(?:jan(?:uary|uar|vier|v)?|ene(?:ro)?|feb(?:ruary|ruar|rero)?|f\u00e9v(?:rier|r)?|mar(?:ch|s|zo)?|m\u00e4rz?|apr(?:il)?|avr(?:il)?|abr(?:il)?|may(?:o)?|mai|june?|juni?|juin|junio|july?|juli|juillet|juil|julio|aug(?:ust)?|ao\u00fbt|ago(?:sto)?|sept?(?:ember|embre|tembre|tiembre)?|oct(?:ober|obre|ubre)?|okt(?:ober)?|nov(?:ember|embre|iembre)?|dec(?:ember)?|d\u00e9c(?:embre)?|dic(?:iembre)?|dez(?:ember)?)\.?)$/i;
    function filled(X) {
      var l = [], i, j;
      for (i = X.h + 1; i < X.n; i++) for (j = 0; j < X.m; j++) if (X.cell(i, j)) {
        l.push(i);
        break;
      }
      return l;
    }
    function rowNames(A, B, a, b) {
      var m = A.m, at = function(X, i, j2) {
        return j2 < X.m ? X.cell(i, j2) : "";
      }, fig = function(x) {
        return x.charAt(0) === FIGURE || /^[-+]?\d/.test(x);
      }, no = function(x) {
        var q = /^[^\p{L}\d]*0*(\d+)[^\p{L}\d]*$/u.exec(x.replace(FIGURE, ""));
        return q ? +q[1] : NaN;
      };
      var counts = function(j2) {
        var n = null, k, x;
        for (k = 0; k < a.length; k++) {
          x = at(A, a[k], j2);
          if (!x || !fig(x)) continue;
          if (n === null ? no(x) !== 1 : no(x) !== n + 1) return false;
          n = no(x);
        }
        return n !== null;
      };
      var was = [], dated = function(j2) {
        if (was[j2] === void 0) was[j2] = dated0(j2);
        return was[j2];
      }, dated0 = function(j2) {
        var hit = false, k, x, h = A.h >= 0 ? A.cell(A.h, j2).replace(FIGURE, "") : "";
        for (k = 0; k < a.length; k++) {
          x = at(A, a[k], j2);
          if (!x) continue;
          if (yearly(x, h)) hit = true;
          else if (fig(x) || k < a.length - 1) return false;
        }
        return hit;
      };
      var words = function() {
        var j2, k, x, had;
        for (j2 = 0; j2 < m; j2++) {
          for (k = 0; k < a.length; k++) {
            x = at(A, a[k], j2);
            if (x && !fig(x)) break;
          }
          if (k === a.length || dated(j2)) continue;
          had = /* @__PURE__ */ new Set();
          for (k = 0; k < a.length; k++) {
            x = at(A, a[k], j2);
            if (!x || fig(x) || had.has(x)) return -1;
            had.add(x);
          }
          return j2;
        }
        return -1;
      };
      var skip = [], cols = [], more = [], j, w = words(), key = function(X, i) {
        for (var s = "", c = 0, x; c < cols.length; c++) {
          x = at(X, i, cols[c]);
          s += (skip[cols[c]] && fig(x) ? "" : x) + END;
        }
        return s;
      };
      var twice = function(X, l) {
        var had = /* @__PURE__ */ new Set(), k, t;
        for (k = 0; k < l.length; k++) {
          t = key(X, l[k]);
          if (had.has(t)) return l[k];
          had.add(t);
        }
        return -1;
      }, first = "", ia, ib;
      for (j = 0; j < m; j++) if (dated(j) || j === w) more.push(j);
      if (a.length === 1) {
        for (j = 0, ia = -1; j < m; j++) if (at(A, a[0], j)) {
          if (ia >= 0 && more.indexOf(ia) < 0) more.push(ia);
          ia = j;
        }
      }
      for (j = 0; j < m; j++) {
        skip[j] = more.indexOf(j) < 0 && !(j && dated(j - 1)) && counts(j);
        cols.push(j);
        ia = twice(A, a);
        ib = ia < 0 ? twice(B, b) : -1;
        if (ia < 0 && ib < 0 && cols.some(function(c) {
          return !skip[c];
        })) {
          more.forEach(function(c) {
            if (cols.indexOf(c) < 0) cols.push(c);
          });
          return { cols: cols.filter(function(c) {
            return !skip[c];
          }), key: key, twice: first };
        }
        if (!first && !skip[j] && (ia >= 0 || ib >= 0)) first = String(ia >= 0 ? at(A, ia, j) : at(B, ib, j)).replace(FIGURE, "");
      }
      return { cols: null, key: null, twice: first };
    }
    function stoodBy(old, nw) {
      var A = placed(old), B = placed(nw), i, j, k;
      if (!A || !B) return { went: A || B ? 3 : 0 };
      if (A.h < 0 !== B.h < 0) return { went: 3 };
      if (A.h >= 0) {
        for (j = 0; j < A.m; j++) if (j >= B.m ? A.cell(A.h, j) : A.cell(A.h, j) !== B.cell(B.h, j)) return { went: 3 };
        if (A.at(A.h) !== B.at(B.h)) return { went: 1 };
      }
      var a = filled(A), b = filled(B), N = a.length ? rowNames(A, B, a, b) : null, by = /* @__PURE__ */ new Map(), at = /* @__PURE__ */ new Set(), out = N ? { went: 0, by: N.cols ? N.cols.map(function(c) {
        return A.h >= 0 ? A.cell(A.h, c).replace(FIGURE, "") : "";
      }) : null, twice: N.twice } : { went: 0 };
      b.forEach(function(i2) {
        by.set(B.at(i2), i2);
      });
      var same = function(i2, x) {
        if (N.key) return N.key(A, i2) === N.key(B, x);
        for (var c = 0; c < A.m; c++) if (A.cell(i2, c) !== (c < B.m ? B.cell(x, c) : "")) return false;
        return true;
      };
      var alike = function() {
        var c = N.cols[0];
        return a.every(function(i2) {
          var x = by.get(A.at(i2));
          return x !== void 0 && A.cell(i2, c) === (c < B.m ? B.cell(x, c) : "");
        });
      };
      var onward = function(c) {
        var step = null, nums = function(x) {
          return x.charAt(0) === FIGURE ? null : x.match(/\d+/g);
        }, l, p, q, d;
        for (l = 0; l < a.length; l++) {
          p = nums(A.cell(a[l], c));
          q = nums(B.cell(by.get(A.at(a[l])), c));
          if (!p && !q) continue;
          if (!p || !q || p.length !== q.length) return false;
          d = p.map(function(x, n) {
            return +q[n] - +x;
          }).join();
          if (step === null) step = d;
          if (d !== step || !/[1-9]/.test(d)) return false;
        }
        return step !== null;
      };
      for (k = 0; k < a.length; k++) {
        i = by.get(A.at(a[k]));
        if (i === void 0 || !same(a[k], i)) {
          out.went = 1;
          if (N.cols && !alike()) out.twice = "";
          return out;
        }
        at.add(A.at(a[k]));
      }
      if (N && N.cols && a.every(function(r) {
        return N.cols.every(function(c) {
          return PERIOD.test(A.cell(r, c).replace(FIGURE, ""));
        });
      })) {
        for (j = 0; j < Math.min(A.m, B.m); j++) if (N.cols.indexOf(j) < 0 && onward(j)) {
          out.went = 1;
          out.by.push(A.h >= 0 ? A.cell(A.h, j).replace(FIGURE, "") : "");
          return out;
        }
      }
      if (a.length) {
        j = A.at(a[a.length - 1]);
        for (k = 0; k < b.length; k++) if (B.at(b[k]) < j && !at.has(B.at(b[k]))) {
          out.went = 1;
          break;
        }
      }
      return out;
    }
    function stood(old, nw) {
      return stoodBy(old, nw).went;
    }
    function apartRows(old, nw) {
      var A = placed(old), B = placed(nw), out = [], a, b, by = /* @__PURE__ */ new Map(), na = /* @__PURE__ */ new Map(), nb = /* @__PURE__ */ new Map(), last, on = /* @__PURE__ */ new Map(), i, any = false, fig = function(x2) {
        return x2.charAt(0) === FIGURE || /^[-+]?\d/.test(x2);
      };
      if (!A || !B || A.h < 0 || B.h < 0) return null;
      a = filled(A);
      b = filled(B);
      var name = function(X, r) {
        var s = "", w = false;
        for (var c = 0; c < A.m; c++) {
          var x2 = c < X.m ? X.cell(r, c) : "", y = !!x2 && yearly(x2, A.cell(A.h, c).replace(FIGURE, ""));
          if (x2 && !fig(x2) && !y) w = true;
          s += (x2 && (!fig(x2) || y) ? x2 : "") + END;
        }
        return w ? s : "";
      }, count = function(m, k2) {
        m.set(k2, (m.get(k2) || 0) + 1);
      };
      a.forEach(function(r) {
        count(na, name(A, r));
      });
      b.forEach(function(r) {
        count(nb, name(B, r));
        by.set(B.at(r), r);
      });
      if (!a.length || na.has("") || nb.has("")) return null;
      for (i = 0; i < a.length; i++) {
        var k = name(A, a[i]), x = by.get(A.at(a[i]));
        on.set(A.at(a[i]), 1);
        if (na.get(k) > 1 || nb.get(k) > 1) {
          out.push(A.at(a[i]));
          continue;
        }
        if (x === void 0 || name(B, x) !== k) return null;
        any = true;
        if (PERIOD.test(k.split(END).filter(Boolean)[0] || "")) return null;
      }
      last = A.at(a[a.length - 1]);
      return any && out.length && !b.some(function(r) {
        return B.at(r) < last && !on.has(B.at(r));
      }) ? out : null;
    }
    function pastNext(past, was, out) {
      return (Array.isArray(past) ? past : []).concat([{ w: String(was || ""), out: [] }]).slice(-8).map(function(x) {
        return { w: x.w, out: x.out.concat(out).filter(function(r, i, l) {
          return l.indexOf(r) === i;
        }).sort(function(p, q) {
          return p - q;
        }) };
      });
    }
    function pastFits(past, w, B) {
      return (Array.isArray(past) ? past : []).some(function(x) {
        return x && x.w === String(w || "") && Array.isArray(x.out) && !x.out.some(function(r) {
          return r >= B[0] && r <= B[1];
        });
      });
    }
    function stoodSaid(q) {
      var say = function(t) {
        return text(t, 40).replace(/[\u201c\u201d]/g, "'");
      }, by = q.by && q.by.length && q.by.every(function(t) {
        return t;
      }) ? q.by.slice(0, 4).map(say).join(", ") : "", two = q.twice ? ", because \u201C" + say(q.twice) + "\u201D stands more than once. Give each row a name of its own, and a newer file is followed" : "";
      if (q.went !== 1 || !by && !(two && q.by === null)) return "";
      return "In the newer file not every row stands where it stood. " + (by ? "Its rows are named by \u201C" + by + "\u201D" : "Nothing names its rows") + two + ". Write the formula again.";
    }
    function gone(recs) {
      var out = [], had = {};
      Object.keys(recs).forEach(function(k) {
        ((recs[k] || {}).reads || []).forEach(function(x) {
          var d = x && recs[x.to], id = x && x.to + "|" + x.key;
          if (!x || !x.name || !x.head || had[id] || d && !d.of && (x.key === "!" || keyNow(d, x.key))) return;
          had[id] = 1;
          out.push(Object.assign({ id: String(x.to), key: String(x.key), name: d && !d.of ? text(d.title, 120) : x.name, head: x.head }, x.key === "!" && x.tab && x.book ? { tab: String(x.tab), book: String(x.book) } : null));
        });
      });
      return out;
    }
    function readsOf(got, head, d, own, recs, was) {
      var H = ask.labelled(head || []), out = [];
      got.forEach(function(x) {
        if (loops(own, x.to, recs)) return;
        var at = d.cols.filter(function(k) {
          return d.labels[k] === H[x.c];
        })[0] || "";
        if (!out.some(function(y) {
          return y.at === at && y.to === x.to && y.key === x.key;
        })) out.push(Object.assign({}, (was || []).filter(function(y) {
          return y.to === x.to && y.key === x.key;
        })[0], { at: at, to: x.to, key: x.key }));
      });
      return known(out, recs);
    }
    return { rekey: rekey, adopt: adopt, tidy: tidy, header: header, names: names2, naming: naming, nameHolds: nameHolds, renamed: renamed, heads: heads, linkable: linkable, uses: uses, elsewhere: elsewhere, needed: needed, lost: lost, changes: changes, needs: needs, readers: readers, offered: offered, keyNow: keyNow, namesNow: namesNow, calledNext: calledNext, calledBy: calledBy, columnOf: columnOf, loops: loops, readBy: readBy, follows: follows, followsSaid: followsSaid, known: known, shapeOf: shapeOf, shapeNext: shapeNext, stoodBy: stoodBy, stood: stood, apartRows: apartRows, pastNext: pastNext, pastFits: pastFits, stoodSaid: stoodSaid, gone: gone, readsOf: readsOf };
  }

  // apps/bridge/src/carried/sources-columns-changes-headings.ts
  var names = { cutSourcesColumnsChangesHeadings: { sourcesRules: sourcesRules, workbookFormulas: workbookFormulas, sourceParts: sourceParts, sourceLinks: sourceLinks } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sources-columns-changes-headings.ts", "carried": ["cutSourcesColumnsChangesHeadings"], "dropped": [], "where": [] });
})();
