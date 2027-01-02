// Made by tools/bridge.mjs from apps/bridge/src/carried/masters-sentences-three-languages.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) { return (typeof x === "object" || typeof x === "function") && x !== null };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name2 = offers[i];
      if (!list.carried.includes(name2) && !list.dropped.includes(name2)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name2, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order2 = list.carried.slice().sort(function(a, b) { return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0) });
    for (var i2 = 0; i2 < order2.length; i2 += 1) hang(shared, offered, list, order2[i2]);
  }
  function hang(shared, offered, list, name2) {
    if (!Object.prototype.hasOwnProperty.call(offered, name2) || offered[name2] === void 0) {
      throw new Error("The bridge (".concat(list.from, '): "').concat(name2, '" is still asked for by an old script, and the moved part does not offer it.'));
    }
    var steps = name2.split(".");
    var last = steps.pop();
    var holder = shared;
    for (var i = 0; i < steps.length; i += 1) {
      var next = holder[steps[i]];
      if (!isHolder(next) && list.where.includes(name2)) return;
      if (!isHolder(next)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name2, '" cannot be hung, because "').concat(steps.slice(0, i + 1).join("."), '" is not there yet. What offers it must stand earlier in the page.'));
      }
      holder = next;
    }
    holder[last] = offered[name2];
  }

  // packages/ground-counting/src/masters.ts
  function mastersRules(ask) {
    var MASTER_WORDS2 = ask.words.MASTER_WORDS, masterFill2 = ask.words.masterFill, masterLang2 = ask.words.masterLang;
    var SURE = { "case": 1, spaces: 1, marks: 1, accents: 1, form: 1 }, SHORT = 5, TURN = 4, LONG = 200;
    var FORMS = "gmbh mbh ag kg kgaa ohg gbr ug ltd limited plc llp llc inc incorporated corp corporation co company cia cie sa sas sasu sarl eurl snc sl slu sll sau srl bv nv vof ab asa aps oy oyj sro doo kft zrt pty pvt".split(" "), DOTTED = "as se spa ev ek sc lp".split(" ");
    var JOINS = { and: 1, und: 1, et: 1, y: 1, e: 1 }, JOINED = { co: 1, cie: 1, cia: 1 };
    var IS = {}, ONE = { limited: "ltd", incorporated: "inc", corporation: "corp", company: "co" };
    FORMS.forEach(function(f) {
      IS[f] = 1;
    });
    DOTTED.forEach(function(f) {
      IS[f] = 2;
    });
    function has2(o, k) {
      return Object.prototype.hasOwnProperty.call(o, k);
    }
    function arr2(v) {
      return Array.isArray(v) ? v : [];
    }
    function name2(v) {
      return typeof v === "string" ? v : typeof v === "number" && isFinite(v) ? String(v) : v && typeof v === "object" && !Array.isArray(v) ? name2(v.name) : "";
    }
    function text2(v, n2) {
      return name2(v).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n2 || LONG);
    }
    function is(d) {
      return !!d && typeof d === "object" && d.list === 1;
    }
    function mark(d, on) {
      var out = Object.assign({}, d && typeof d === "object" ? d : {});
      if (on === false) delete out.list;
      else out.list = 1;
      return out;
    }
    function column(T, pr) {
      pr = pr && Array.isArray(pr.cols) ? pr : ask.of(T);
      var dims = pr.cols.filter(function(c) {
        return c.kind === "dim";
      });
      var id = dims.filter(function(c) {
        return ask.id(c);
      })[0] || dims[0];
      return id ? id.key : "";
    }
    function names2(T, k) {
      var c = T && typeof T === "object" ? ask.one(T, k) : null;
      return c && c.kind === "dim" ? c.all : null;
    }
    function can(T, k, o) {
      var c = T && typeof T === "object" ? ask.one(T, k) : null, W = MASTER_WORDS2[masterLang2(o)];
      return !c ? W.colGone : c.kind !== "dim" ? W.notNames : !c.all.length ? W.noNamesYet : "";
    }
    var ASCII = /^[\u0000-\u007f]*$/;
    function plainer(s) {
      if (ASCII.test(s)) return s;
      return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u00df\u00e6\u00c6\u0153\u0152\u00f8\u00d8\u0111\u0110\u0142\u0141\u0131]/g, function(c) {
        return c === "\xDF" ? "ss" : c === "\xE6" ? "ae" : c === "\xC6" ? "Ae" : c === "\u0153" ? "oe" : c === "\u0152" ? "Oe" : c === "\xF8" ? "o" : c === "\xD8" ? "O" : c === "\u0111" ? "d" : c === "\u0110" ? "D" : c === "\u0142" ? "l" : c === "\u0141" ? "L" : "i";
      }).normalize("NFC");
    }
    var POINTED = /^(?:\p{L}{1,2}\.)+\p{L}{0,2}\.?,?$/u, LETTER = /^\p{L}\.,?$/u;
    function formless(s, w) {
      var f = [], k, kk, j, n2, last, cut, co = false, pointless = false;
      w = w.slice();
      while (w.length > 1) {
        last = w[w.length - 1];
        k = ask.header(last);
        if (!k) {
          if (!f.length) break;
          w.pop();
          continue;
        }
        if (IS[k] === 1 || IS[k] === 2 && POINTED.test(last)) {
          pointless = !POINTED.test(last);
          k = ONE[k] || k;
          f.unshift(k);
          w.pop();
          co = has2(JOINED, k);
          continue;
        }
        for (cut = false, n2 = 4; n2 > 1 && !cut; n2--) {
          if (w.length <= n2) continue;
          kk = "";
          for (j = w.length - n2; j < w.length; j++) {
            if (!LETTER.test(w[j])) {
              kk = "";
              break;
            }
            kk += ask.header(w[j]);
          }
          if (kk && IS[kk]) {
            f.unshift(ONE[kk] || kk);
            w.length -= n2;
            cut = true;
            co = false;
            pointless = false;
          }
        }
        if (cut) continue;
        if (co && has2(JOINS, k)) {
          w.pop();
          co = false;
          continue;
        }
        break;
      }
      if (!f.length) return { t: s, f: "", s: false };
      last = w[w.length - 1];
      return { t: w.join(" "), f: f.join(" "), s: f.length === 1 && f[0].length === 2 && pointless && (w.length === 1 || last.toLowerCase() === last.toUpperCase()) };
    }
    function reach(e, s) {
      var t = e.t, h = e.h, n2 = t.length, w, fl, ks;
      if (n2 > s) return e;
      if (!n2) {
        t.push(e.name);
        h.push(ask.header(e.name));
        n2 = 1;
      }
      if (n2 === 1 && s >= 1) {
        t.push(plainer(t[0]));
        h.push(t[1] === t[0] ? h[0] : ask.header(t[1]));
        n2 = 2;
      }
      if (n2 === 2 && s >= 2) {
        w = t[1].split(/\s+/).filter(Boolean);
        fl = w.length > 1 ? formless(t[1], w) : { t: t[1], f: "", s: false };
        t.push(fl.t);
        h.push(fl.t === t[1] ? h[1] : ask.header(fl.t));
        e.f = fl.f;
        e.s = fl.s;
        e.k = h[2];
        n2 = 3;
      }
      if (n2 === 3 && s >= 3) {
        w = t[2].split(/\s+/).filter(Boolean);
        if (w.length < 2) {
          t.push(t[2]);
          h.push(h[2]);
          return e;
        }
        ks = w.map(function(x) {
          return [ask.header(x), x];
        });
        var signs = ks.filter(function(x) {
          return !x[0];
        });
        ks = ks.filter(function(x) {
          return x[0];
        }).sort(function(a, b) {
          return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0;
        });
        t.push(ks.concat(signs).map(function(x) {
          return x[1];
        }).join(" "));
        h.push(ks.map(function(x) {
          return x[0];
        }).join(""));
      }
      return e;
    }
    function near(a, b) {
      return a.toLowerCase() === b.toLowerCase() ? "case" : a.replace(/\s+/g, "").toLowerCase() === b.replace(/\s+/g, "").toLowerCase() ? "spaces" : "marks";
    }
    function by(R, s) {
      if (R.by[s]) return R.by[s];
      var m = R.by[s] = /* @__PURE__ */ new Map();
      R.list.forEach(function(e) {
        var k = reach(e, s).h[s], g;
        if (!k) return;
        g = m.get(k);
        if (g) g.push(e);
        else m.set(k, [e]);
      });
      return m;
    }
    function meet(ls, vs, s) {
      var items = [], i;
      for (i = 0; i < ls.length; i++) items.push({ name: ls[i].t[s], n: 0, ix: i, l: ls[i] });
      for (i = 0; i < vs.length; i++) items.push({ name: vs[i].t[s], n: 0, ix: ls.length + i, v: vs[i] });
      return ask.alike(items).map(function(g) {
        return [g.filter(function(x) {
          return x.l;
        }).map(function(x) {
          return x.l;
        }), g.filter(function(x) {
          return x.v;
        }).map(function(x) {
          return x.v;
        })];
      }).filter(function(g) {
        return g[0].length && g[1].length;
      });
    }
    function signless(es) {
      var items = [], i;
      es = es.filter(function(e) {
        return e.plain == null;
      });
      for (i = 0; i < es.length; i++) {
        es[i].plain = false;
        items.push({ name: es[i].t[2], n: 0, ix: 2 * i, e: es[i], a: 1 });
        items.push({ name: es[i].k, n: 0, ix: 2 * i + 1, e: es[i] });
      }
      if (items.length) ask.alike(items).forEach(function(g) {
        var own = /* @__PURE__ */ new Set();
        g.forEach(function(x) {
          if (x.a) own.add(x.e);
        });
        g.forEach(function(x) {
          if (!x.a && own.has(x.e)) x.e.plain = true;
        });
      });
    }
    var B = 16777619, POW = [1], ALPHA = /\p{L}/u;
    function pow(n2) {
      while (POW.length <= n2) POW.push(Math.imul(POW[POW.length - 1], B));
      return POW;
    }
    function letter(c) {
      var u = c ? c.charCodeAt(0) : 0;
      return u < 128 ? u > 96 && u < 123 || u > 64 && u < 91 : ALPHA.test(c);
    }
    function codes(k, fn, less, turn) {
      var n2 = k.length, pw = pow(n2), pre = new Int32Array(n2 + 1), suf = new Int32Array(n2 + 1), i;
      for (i = 0; i < n2; i++) pre[i + 1] = Math.imul(pre[i], B) + k.charCodeAt(i) | 0;
      for (i = n2 - 1; i >= 0; i--) suf[i] = Math.imul(k.charCodeAt(i), pw[n2 - 1 - i]) + suf[i + 1] | 0;
      fn(pre[n2] >>> 0, -1);
      if (less) {
        for (i = 0; i < n2; i++) if ((!i || k[i] !== k[i - 1]) && letter(k[i])) fn(Math.imul(pre[i], pw[n2 - 1 - i]) + suf[i + 1] >>> 0, i);
      }
      if (turn) {
        for (i = 0; i + 1 < n2; i++) if (k[i] !== k[i + 1] && letter(k[i]) && letter(k[i + 1])) turn(Math.imul(pre[i], pw[n2 - i]) + Math.imul(k.charCodeAt(i + 1), pw[n2 - 1 - i]) + Math.imul(k.charCodeAt(i), pw[n2 - 2 - i]) + suf[i + 2] >>> 0);
      }
    }
    function table(n2) {
      var cap = 16;
      while (cap < n2 * 2) cap *= 2;
      var hs = new Uint32Array(n2), is2 = new Uint32Array(n2), slots = new Int32Array(cap), mask = cap - 1, m = 0;
      var slot = function(h) {
        h = Math.imul(h ^ h >>> 16, 73244475);
        return (h ^ h >>> 16) & mask;
      };
      return {
        put: function(h, i) {
          var p = slot(h);
          while (slots[p]) p = p + 1 & mask;
          hs[m] = h;
          is2[m] = i;
          slots[p] = ++m;
        },
        each: function(h, fn) {
          for (var p = slot(h), e; e = slots[p]; p = p + 1 & mask) if (hs[e - 1] === h) fn(is2[e - 1]);
        }
      };
    }
    function apart2(a, b) {
      var t, i = 0;
      if (a.length < b.length) {
        t = a;
        a = b;
        b = t;
      }
      if (a === b || a.length - b.length > 1) return false;
      while (i < b.length && a[i] === b[i]) i++;
      return a.length === b.length ? letter(a[i]) && letter(b[i]) && a.slice(i + 1) === b.slice(i + 1) : letter(a[i]) && a.slice(i + 1) === b.slice(i);
    }
    function turned(a, b) {
      var i = 0;
      if (a.length !== b.length || a === b) return false;
      while (a[i] === b[i]) i++;
      return a[i] === b[i + 1] && a[i + 1] === b[i] && letter(a[i]) && letter(a[i + 1]) && a.slice(i + 2) === b.slice(i + 2);
    }
    function letters(R) {
      if (R.near) return R.near;
      var whole2 = 0, less = 0;
      var ok = R.list.filter(function(e) {
        return reach(e, 2).k.length >= TURN;
      });
      ok.forEach(function(e) {
        codes(e.k, function(h, at2) {
          if (at2 < 0) whole2++;
          else less++;
        }, e.k.length >= SHORT);
      });
      var W = table(whole2), D = table(less);
      ok.forEach(function(e) {
        codes(e.k, function(h, at2) {
          (at2 < 0 ? W : D).put(h, e.i);
        }, e.k.length >= SHORT);
      });
      return R.near = { whole: W, less: D };
    }
    function nearest(R, v) {
      var N = letters(R), L = R.list, long = v.k.length >= SHORT, got = { swap: [], letter: [] }, seen = /* @__PURE__ */ new Set();
      var see = function(i) {
        if (long && L[i].k.length >= SHORT && !seen.has(i) && apart2(v.k, L[i].k)) {
          seen.add(i);
          got.letter.push(L[i]);
        }
      };
      var seeTurn = function(i) {
        if (!seen.has(i) && turned(v.k, L[i].k)) {
          seen.add(i);
          got.swap.push(L[i]);
        }
      };
      codes(v.k, function(h, at2) {
        if (at2 < 0) N.less.each(h, see);
        else {
          N.whole.each(h, see);
          N.less.each(h, see);
        }
      }, long, function(h) {
        N.whole.each(h, seeTurn);
      });
      return got;
    }
    function ready(list, kept) {
      kept = ask.clean(kept);
      var L = ask.listed(list, kept).map(function(nm, i) {
        return { name: nm, i: i, t: [], h: [], f: "", s: false, k: "", plain: null };
      }), at2 = /* @__PURE__ */ new Map(), took = /* @__PURE__ */ new Map();
      L.forEach(function(e) {
        at2.set(e.name, e);
      });
      kept.took.forEach(function(p) {
        took.set(p[0], p[1]);
      });
      return { list: L, at: at2, took: took, left: new Set(kept.left), kept: kept, by: [], near: null, seen: /* @__PURE__ */ new Map() };
    }
    function row(v, state, to, how2, others, was) {
      var r = { name: v.name, n: v.n, ix: v.ix, state: state, to: to || "", how: how2 || "", others: others || [] };
      if (was) r.was = was;
      return r;
    }
    function inOrder2(a, b) {
      return a.i - b.i;
    }
    function some(R, values, from, to) {
      R = R && R.list && R.at && R.seen ? R : ready([], null);
      values = arr2(values);
      from = Math.max(0, from | 0);
      to = to == null ? values.length : Math.min(values.length, to | 0);
      var out = [], wait = [], seen = /* @__PURE__ */ new Map(), i, v, nm, t, s, was;
      var undone = function(x) {
        return !x.done;
      }, called = function(l) {
        return l.name;
      };
      for (i = from; i < to; i++) {
        nm = name2(values[i]);
        if (!nm || ask.nothing(nm)) continue;
        t = values[i];
        was = R.seen.get(nm);
        if (was) {
          was.n += t && typeof t.n === "number" ? t.n : 1;
          continue;
        }
        v = seen.get(nm);
        if (v) {
          v.n += t && typeof t.n === "number" ? t.n : 1;
          if (out[v.at]) out[v.at].n = v.n;
          continue;
        }
        v = { name: nm, n: t && typeof t.n === "number" ? t.n : 1, ix: t && typeof t.ix === "number" ? t.ix : i, at: out.length, was: "", t: [], h: [], f: "", k: "", s: false, plain: null, c: null, done: false };
        seen.set(nm, v);
        if (R.took.has(nm)) {
          if (R.at.has(R.took.get(nm))) {
            out.push(row(v, "took", R.took.get(nm)));
            continue;
          }
          v.was = R.took.get(nm);
        }
        if (R.at.has(nm)) out.push(row(v, "same", nm, "same", [], v.was));
        else if (R.left.has(nm)) out.push(row(v, "left"));
        else {
          out.push(null);
          wait.push(v);
        }
      }
      for (s = 0; s < 4 && wait.length && R.list.length; s++) {
        var m = by(R, s), hits = [], cands = /* @__PURE__ */ new Set();
        wait.forEach(function(x) {
          var g = m.get(reach(x, s).h[s]);
          if (g) {
            hits.push(x);
            g.forEach(function(l) {
              cands.add(l);
            });
          }
        });
        if (!hits.length) continue;
        meet(Array.from(cands), hits, s).forEach(function(g) {
          var ls = g[0].sort(inOrder2);
          g[1].forEach(function(x) {
            var c = ls, how2 = s === 0 ? near(x.name, ls[0].name) : s === 1 ? "accents" : s === 2 ? "form" : "order";
            if (s === 2) {
              var fit = ls.filter(function(l) {
                return !x.f || !l.f || x.f === l.f;
              });
              c = fit.concat(ls.filter(function(l) {
                return fit.indexOf(l) < 0;
              }));
              how2 = !fit.length ? "forms" : x.s || c[0].s ? "short" : "form";
            }
            x.done = true;
            out[x.at] = row(x, c.length === 1 && SURE[how2] ? "sure" : "likely", c[0].name, how2, c.slice(1).map(called), x.was);
          });
        });
        wait = wait.filter(undone);
      }
      if (wait.length && R.list.length) {
        var close = wait.filter(function(x) {
          if (reach(x, 2).k.length < TURN) return false;
          x.c = nearest(R, x);
          return x.c.swap.length + x.c.letter.length > 0;
        }), all = close.slice();
        var unsigned = function(l) {
          return l.plain;
        };
        close.forEach(function(x) {
          x.c.swap.forEach(function(l) {
            all.push(l);
          });
          x.c.letter.forEach(function(l) {
            all.push(l);
          });
        });
        signless(all);
        close.forEach(function(x) {
          if (!x.plain) return;
          var c = x.c.swap.filter(unsigned).sort(inOrder2), h = "swap";
          if (!c.length) {
            c = x.c.letter.filter(unsigned).sort(inOrder2);
            h = "letter";
          }
          if (!c.length) return;
          x.done = true;
          out[x.at] = row(x, "likely", c[0].name, h, c.slice(1).map(called), x.was);
        });
        wait = wait.filter(undone);
      }
      wait.forEach(function(x) {
        out[x.at] = row(x, "none", "", "", [], x.was);
      });
      out.forEach(function(r) {
        R.seen.set(r.name, r);
      });
      return out;
    }
    function tally(rows, values) {
      var out = { rows: rows, n: rows.length, empty: 0, same: 0, took: 0, left: 0, sure: 0, likely: 0, none: 0 };
      rows.forEach(function(r) {
        out[r.state]++;
      });
      arr2(values).forEach(function(t) {
        var nm = name2(t);
        if (!nm || ask.nothing(nm)) out.empty++;
      });
      return out;
    }
    function propose(values, list, kept) {
      return tally(some(ready(list, kept), values), values);
    }
    function again(values, list, kept) {
      kept = ask.clean(kept);
      var p = propose(values, list, kept), there = new Set(ask.entries(values).map(function(t) {
        return t.name;
      })), inList = new Set(ask.listed(list, kept));
      var open = p.rows.filter(function(r) {
        return r.state === "sure" || r.state === "likely" || r.state === "none";
      });
      var out = { proposal: p, holds: [], waits: [], gone: [], anew: open.filter(function(r) {
        return !!r.was;
      }), fresh: open.filter(function(r) {
        return !r.was;
      }) };
      kept.took.forEach(function(pr) {
        (!inList.has(pr[1]) ? out.gone : there.has(pr[0]) ? out.holds : out.waits).push([pr[0], pr[1]]);
      });
      return out;
    }
    function how(a, b) {
      var r = some(ready([name2(b)], null), [name2(a)])[0];
      return r ? r.how : "";
    }
    function addable(nm, list, kept, o) {
      var W = MASTER_WORDS2[masterLang2(o)];
      nm = text2(nm);
      if (!nm || ask.nothing(nm) || !ask.header(nm)) return W.needs;
      var r = some(ready(list, kept), [nm])[0];
      return !r ? W.needs : r.state === "same" ? W.has : r.state === "sure" ? masterFill2(W.hasAs, { to: r.to }) : "";
    }
    function group(kept, list) {
      kept = ask.clean(kept);
      var inList = list == null ? null : new Set(ask.listed(list, kept)), map = {};
      kept.took.forEach(function(p) {
        if (!inList || inList.has(p[1])) Object.defineProperty(map, p[0], { value: p[1], enumerable: true, writable: true, configurable: true });
      });
      return { kind: "group", of: kept.of, map: map, rest: "" };
    }
    return {
      FORMS: FORMS.concat(DOTTED),
      LANGS: ask.words.MASTER_LANGS,
      is: is,
      mark: mark,
      column: column,
      names: names2,
      can: can,
      how: how,
      ready: ready,
      some: some,
      propose: propose,
      again: again,
      addable: addable,
      group: group,
      say: ask.words.masterSay
    };
  }

  // packages/ground-values/src/masters-was-accepted-cleaned.ts
  function acceptedNames(ask) {
    var LONG = 200;
    function arr2(v) {
      return Array.isArray(v) ? v : [];
    }
    function name2(v) {
      return typeof v === "string" ? v : typeof v === "number" && isFinite(v) ? String(v) : v && typeof v === "object" && !Array.isArray(v) ? name2(v.name) : "";
    }
    function text2(v, n2) {
      return name2(v).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n2 || LONG);
    }
    function said2(v) {
      var s = name2(v);
      return s && !ask.nothing(s) ? s : "";
    }
    function clean(k) {
      k = k && typeof k === "object" && !Array.isArray(k) ? k : {};
      var out = { of: text2(k.of, 80), list: text2(k.list, 80), col: text2(k.col, 80), took: [], left: [], add: [] }, at2 = /* @__PURE__ */ new Map(), seen = /* @__PURE__ */ new Set();
      arr2(k.took).forEach(function(p) {
        var a = Array.isArray(p) ? said2(p[0]) : "", b = Array.isArray(p) ? said2(p[1]) : "";
        if (!a || !b || a === b) return;
        if (at2.has(a)) out.took[at2.get(a)] = [a, b];
        else {
          at2.set(a, out.took.length);
          out.took.push([a, b]);
        }
      });
      arr2(k.left).forEach(function(v) {
        v = said2(v);
        if (v && !at2.has(v) && !seen.has(v)) {
          seen.add(v);
          out.left.push(v);
        }
      });
      seen = /* @__PURE__ */ new Set();
      arr2(k.add).forEach(function(v) {
        v = said2(v);
        if (v && !seen.has(v)) {
          seen.add(v);
          out.add.push(v);
        }
      });
      return out;
    }
    function take(k, a, b) {
      k = clean(k);
      a = said2(a);
      b = said2(b);
      if (!a) return k;
      k.took = k.took.filter(function(p) {
        return p[0] !== a;
      });
      if (b) k.took.push([a, b]);
      return clean(k);
    }
    function accept(k, rows) {
      k = clean(k);
      arr2(rows).forEach(function(r) {
        if (r && typeof r === "object" && !Array.isArray(r)) k.took.push([r.name, r.to]);
      });
      return clean(k);
    }
    function leave(k, a, on) {
      k = clean(k);
      a = said2(a);
      if (!a) return k;
      k.left = k.left.filter(function(v) {
        return v !== a;
      });
      if (on !== false) {
        k.took = k.took.filter(function(p) {
          return p[0] !== a;
        });
        k.left.push(a);
      }
      return clean(k);
    }
    function add(k, a) {
      k = clean(k);
      a = text2(a);
      if (a && !ask.nothing(a)) {
        k.add.push(a);
        k.left = k.left.filter(function(v) {
          return v !== a;
        });
        k.took = k.took.filter(function(p) {
          return p[0] !== a;
        });
      }
      return clean(k);
    }
    function entries(v) {
      var out = [], seen = /* @__PURE__ */ new Set();
      arr2(v).forEach(function(t, i) {
        var nm = name2(t);
        if (!nm || ask.nothing(nm) || seen.has(nm)) return;
        seen.add(nm);
        out.push({ name: nm, n: t && typeof t.n === "number" ? t.n : 1, ix: t && typeof t.ix === "number" ? t.ix : i });
      });
      return out;
    }
    function listed(list, k) {
      k = clean(k);
      var out = entries(list).map(function(t) {
        return t.name;
      }), seen = new Set(out);
      k.add.forEach(function(v) {
        if (!seen.has(v)) {
          seen.add(v);
          out.push(v);
        }
      });
      return out;
    }
    return { clean: clean, take: take, accept: accept, leave: leave, add: add, entries: entries, listed: listed };
  }

  // packages/ground-words/src/masters-sentences-three-languages.ts
  var MASTER_LANGS = ["en", "fr", "es"];
  var MASTER_WORDS = {
    en: {
      why: {
        same: "the same",
        "case": "the same, capitals aside",
        spaces: "the same, spaces aside",
        marks: "the same, punctuation aside",
        accents: "the same, without accents",
        form: "the same words, a company form",
        short: "the same words, a short ending that may be a company form",
        forms: "the same words, another company form",
        order: "the same words, another order",
        swap: "two letters swapped",
        letter: "one letter apart"
      },
      state: { same: "In the list", took: "Accepted", left: "Left as it is", sure: "Sure", likely: "Likely", none: "No match" },
      list: "the list",
      none: "No match. Add it to {list}, or leave it.",
      gone: "{was} is no longer in {list}. Add it to {list}, or leave it.",
      noNames: "No names found.",
      found: ["{n} name found", "{n} names found"],
      theSame: ["{n} the same", "{n} the same"],
      accepted: ["{n} accepted", "{n} accepted"],
      leftN: ["{n} left as it is", "{n} left as they are"],
      proposed: ["{n} proposed", "{n} proposed"],
      noMatch: ["{n} with no match", "{n} with no match"],
      holds: ["{n} accepted name holds", "{n} accepted names hold"],
      goneN: ["{n} right name is no longer in {list}", "{n} right names are no longer in {list}"],
      anew: ["{n} name to match again", "{n} names to match again"],
      fresh: ["{n} new name to look at", "{n} new names to look at"],
      colGone: "This column is no longer there.",
      notNames: "Only a column of names can be matched to a list.",
      noNamesYet: "This column has no names yet.",
      needs: "A name needs a letter or a digit.",
      has: "The list already has this name.",
      hasAs: "The list already has this name, written as {to}."
    },
    fr: {
      why: {
        same: "identique",
        "case": "identique, aux majuscules pr\xE8s",
        spaces: "identique, aux espaces pr\xE8s",
        marks: "identique, \xE0 la ponctuation pr\xE8s",
        accents: "identique, sans les accents",
        form: "les m\xEAmes mots, une forme de soci\xE9t\xE9",
        short: "les m\xEAmes mots, une terminaison courte qui peut \xEAtre une forme de soci\xE9t\xE9",
        forms: "les m\xEAmes mots, une autre forme de soci\xE9t\xE9",
        order: "les m\xEAmes mots, dans un autre ordre",
        swap: "deux lettres invers\xE9es",
        letter: "une lettre de diff\xE9rence"
      },
      state: { same: "Dans la liste", took: "Accept\xE9", left: "Laiss\xE9 tel quel", sure: "S\xFBr", likely: "Probable", none: "Aucune correspondance" },
      list: "la liste",
      none: "Aucune correspondance. Ajoutez-le \xE0 {list}, ou laissez-le.",
      gone: "{was} n\u2019est plus dans {list}. Ajoutez-le \xE0 {list}, ou laissez-le.",
      noNames: "Aucun nom trouv\xE9.",
      found: ["{n} nom trouv\xE9", "{n} noms trouv\xE9s"],
      theSame: ["{n} identique", "{n} identiques"],
      accepted: ["{n} accept\xE9", "{n} accept\xE9s"],
      leftN: ["{n} laiss\xE9 tel quel", "{n} laiss\xE9s tels quels"],
      proposed: ["{n} propos\xE9", "{n} propos\xE9s"],
      noMatch: ["{n} sans correspondance", "{n} sans correspondance"],
      holds: ["{n} nom accept\xE9 tient toujours", "{n} noms accept\xE9s tiennent toujours"],
      goneN: ["{n} bon nom n\u2019est plus dans {list}", "{n} bons noms ne sont plus dans {list}"],
      anew: ["{n} nom \xE0 rapprocher de nouveau", "{n} noms \xE0 rapprocher de nouveau"],
      fresh: ["{n} nouveau nom \xE0 regarder", "{n} nouveaux noms \xE0 regarder"],
      colGone: "Cette colonne n\u2019existe plus.",
      notNames: "Seule une colonne de noms peut \xEAtre rapproch\xE9e d\u2019une liste.",
      noNamesYet: "Cette colonne n\u2019a pas encore de noms.",
      needs: "Un nom doit contenir une lettre ou un chiffre.",
      has: "La liste contient d\xE9j\xE0 ce nom.",
      hasAs: "La liste contient d\xE9j\xE0 ce nom, \xE9crit {to}."
    },
    es: {
      why: {
        same: "igual",
        "case": "igual, salvo las may\xFAsculas",
        spaces: "igual, salvo los espacios",
        marks: "igual, salvo la puntuaci\xF3n",
        accents: "igual, sin los acentos",
        form: "las mismas palabras, una forma societaria",
        short: "las mismas palabras, una terminaci\xF3n corta que puede ser una forma societaria",
        forms: "las mismas palabras, otra forma societaria",
        order: "las mismas palabras, en otro orden",
        swap: "dos letras intercambiadas",
        letter: "una letra de diferencia"
      },
      state: { same: "En la lista", took: "Aceptado", left: "Se deja como est\xE1", sure: "Seguro", likely: "Probable", none: "Sin coincidencia" },
      list: "la lista",
      none: "Sin coincidencia. A\xF1\xE1dalo a {list}, o d\xE9jelo.",
      gone: "{was} ya no est\xE1 en {list}. A\xF1\xE1dalo a {list}, o d\xE9jelo.",
      noNames: "No se encontraron nombres.",
      found: ["{n} nombre encontrado", "{n} nombres encontrados"],
      theSame: ["{n} igual", "{n} iguales"],
      accepted: ["{n} aceptado", "{n} aceptados"],
      leftN: ["{n} se deja como est\xE1", "{n} se dejan como est\xE1n"],
      proposed: ["{n} propuesto", "{n} propuestos"],
      noMatch: ["{n} sin coincidencia", "{n} sin coincidencia"],
      holds: ["{n} nombre aceptado sigue valiendo", "{n} nombres aceptados siguen valiendo"],
      goneN: ["{n} nombre correcto ya no est\xE1 en {list}", "{n} nombres correctos ya no est\xE1n en {list}"],
      anew: ["{n} nombre por emparejar de nuevo", "{n} nombres por emparejar de nuevo"],
      fresh: ["{n} nombre nuevo por revisar", "{n} nombres nuevos por revisar"],
      colGone: "Esta columna ya no existe.",
      notNames: "Solo una columna de nombres puede emparejarse con una lista.",
      noNamesYet: "Esta columna a\xFAn no tiene nombres.",
      needs: "Un nombre necesita una letra o una cifra.",
      has: "La lista ya tiene este nombre.",
      hasAs: "La lista ya tiene este nombre, escrito {to}."
    }
  };
  var has = function(o, k) { return Object.prototype.hasOwnProperty.call(o, k) };
  var arr = function(v) { return Array.isArray(v) ? v : [] };
  var name = function(v) { return typeof v === "string" ? v : typeof v === "number" && isFinite(v) ? String(v) : v && typeof v === "object" && !Array.isArray(v) ? name(v.name) : "" };
  var text = function(v, n2) { return name(v).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n2) };
  function masterLang(o) {
    return o && MASTER_LANGS.indexOf(o.lang) >= 0 ? o.lang : "en";
  }
  function masterFill(t, v) {
    return t.replace(/\{(\w+)\}/g, function(m, k) { return has(v, k) ? String(v[k]) : m });
  }
  function masterSay(what, v, o) {
    o = o || {};
    var la = masterLang(o), W = MASTER_WORDS[la], count2 = typeof o.count === "function" ? o.count : function(n2) { return String(n2) }, li = text(o.list, 80) || W.list;
    var s = function(n2, forms) { return masterFill(forms[n2 === 1 || la === "fr" && n2 === 0 ? 0 : 1], { n: count2(n2), list: li }) };
    if (what === "why") {
      var h = typeof v === "string" ? v : v && v.how;
      return has(W.why, h) ? W.why[h] : "";
    }
    if (what === "state") return v && has(W.state, v.state) ? W.state[v.state] : "";
    if (what === "none") return v && v.was ? masterFill(W.gone, { was: v.was, list: li }) : masterFill(W.none, { list: li });
    if (what === "head") {
      v = v || {};
      var n2 = v.n | 0;
      if (!n2) return W.noNames;
      var line2 = [s(n2, W.found), s(v.same | 0, W.theSame)];
      if (v.took | 0) line2.push(s(v.took | 0, W.accepted));
      if (v.left | 0) line2.push(s(v.left | 0, W.leftN));
      return line2.concat([s((v.sure | 0) + (v.likely | 0), W.proposed), s(v.none | 0, W.noMatch)]).join(" \xB7 ");
    }
    if (what === "again") {
      v = v || {};
      var parts = [s(arr(v.holds).length, W.holds)];
      var rights = new Set(arr(v.gone).map(function(p) { return Array.isArray(p) ? p[1] : p })).size;
      if (rights) parts.push(s(rights, W.goneN));
      if (arr(v.anew).length) parts.push(s(v.anew.length, W.anew));
      if (arr(v.fresh).length) parts.push(s(v.fresh.length, W.fresh));
      return parts.join(" \xB7 ");
    }
    return "";
  }

  // apps/bridge/src/carried/masters-sentences-three-languages.ts
  var names = {
    cutMastersSentencesThreeLanguages: { acceptedNames: acceptedNames, mastersRules: mastersRules, MASTER_LANGS: MASTER_LANGS, MASTER_WORDS: MASTER_WORDS, masterLang: masterLang, masterFill: masterFill, masterSay: masterSay }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/masters-sentences-three-languages.ts", "carried": ["cutMastersSentencesThreeLanguages"], "dropped": [], "where": [] });
})();
