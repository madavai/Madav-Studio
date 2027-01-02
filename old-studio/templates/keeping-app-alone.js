// Made by tools/bridge.mjs from apps/bridge/src/carried/keeping-app-alone.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    for (var i3 = 0; i3 < order.length; i3 += 1) hang(shared, offered, list, order[i3]);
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

  // packages/ground-keeping/src/assist-talk-kept.ts
  function talkKept(ask) {
    var KEY = "portal.assist", MAXDOC = 30, MAXMSG = 40;
    function store() {
      try {
        var s = JSON.parse(ask.small().getItem(KEY) || "null");
        return s && typeof s === "object" && s.docs && typeof s.docs === "object" ? s : { v: 1, docs: {} };
      } catch (e) {
        return { v: 1, docs: {} };
      }
    }
    function talkOf(doc) {
      var l = store().docs[doc];
      return Array.isArray(l) ? l.filter(function(m) {
        return m && (m.who === "me" || m.who === "ai") && (typeof m.text === "string" || m.card);
      }) : [];
    }
    function keepTalk(doc, list) {
      var s = store();
      s.v = 1;
      if (list && list.length) s.docs[doc] = list.slice(-MAXMSG);
      else delete s.docs[doc];
      var ks = Object.keys(s.docs);
      if (ks.length > MAXDOC) ks.map(function(k) {
        var l = s.docs[k];
        return [k, (l[l.length - 1] || {}).at || ""];
      }).sort(function(a, b) {
        return a[1] < b[1] ? -1 : 1;
      }).slice(0, ks.length - MAXDOC).forEach(function(x) {
        delete s.docs[x[0]];
      });
      try {
        if (Object.keys(s.docs).length) ask.small().setItem(KEY, JSON.stringify(s));
        else ask.small().removeItem(KEY);
      } catch (e) {
      }
    }
    return { store: store, talkOf: talkOf, keepTalk: keepTalk };
  }

  // packages/ground-keeping/src/collect-read-kept.ts
  function basketKept(ask) {
    var KEY = "portal.basket";
    var RAW = null, HELD = null, SIGS = null;
    function read() {
      var raw = "";
      try {
        raw = ask.small().getItem(KEY) || "";
      } catch (e) {
        raw = "";
      }
      if (raw === RAW && HELD) return { list: HELD.list.slice(), keep: HELD.keep };
      try {
        HELD = ask.clean(raw ? JSON.parse(raw) : null);
      } catch (e) {
        HELD = ask.clean(null);
      }
      RAW = raw;
      SIGS = {};
      HELD.list.forEach(function(x) {
        SIGS[ask.sig(x)] = 1;
      });
      return { list: HELD.list.slice(), keep: HELD.keep };
    }
    function count() {
      var raw = "";
      try {
        raw = ask.small().getItem(KEY) || "";
      } catch (e) {
        raw = "";
      }
      if (!raw) return 0;
      if (raw !== RAW || !HELD) read();
      return HELD.list.length;
    }
    function holds(p) {
      if (!count()) return false;
      var q = ask.one(p);
      return !!q && !!SIGS[ask.sig(q)];
    }
    function keep(b) {
      var c = ask.clean(b);
      try {
        if (c.list.length || c.keep) ask.small().setItem(KEY, JSON.stringify(c));
        else ask.small().removeItem(KEY);
      } catch (e) {
        return false;
      }
      try {
        ask.told();
      } catch (e) {
      }
      return true;
    }
    return { KEY: KEY, read: read, count: count, holds: holds, keep: keep };
  }

  // packages/ground-keeping/src/icons.ts
  function ownIcons(ask) {
    var OWN = "portal.icons-own", OWN_MAX = 60, OWN_ID = /^[uy]-[a-z0-9]+(?:-[a-z0-9]+)*$/, PICT = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/, DPATH = /^[MLCZ0-9 .-]+$/;
    function oneLine(v, n) {
      return typeof v === "string" ? v.replace(/[\u0000-\u001f<>]+/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : "";
    }
    function ownClean(v) {
      if (!v || typeof v !== "object" || typeof v.n !== "string" || v.n.length > ask.longest || !OWN_ID.test(v.n)) return null;
      var o = { n: v.n, t: oneLine(v.t, 60) || "My icon" };
      if (typeof v.src === "string") {
        if (v.src.length > 3e5 || !PICT.test(v.src)) return null;
        o.src = v.src;
        return o;
      }
      if (!Array.isArray(v.s)) return null;
      var len = 0;
      o.s = v.s.slice(0, 200).filter(function(x) {
        return Array.isArray(x) && (x[0] === 0 || x[0] === 1) && typeof x[1] === "string" && x[1].length <= 6e4 && DPATH.test(x[1]) && (len += x[1].length) <= 12e4;
      }).map(function(x) {
        return [x[0], x[1]];
      });
      return o.s.length ? o : null;
    }
    function mine(x) {
      return x && x.n.charAt(0) === "u";
    }
    function ownList() {
      try {
        var v = JSON.parse(ask.small().getItem(OWN) || "{}");
        return (Array.isArray(v.list) ? v.list : []).map(ownClean).filter(mine).slice(0, OWN_MAX);
      } catch (e) {
        return [];
      }
    }
    function rule(v) {
      return { v: 1, list: (v && Array.isArray(v.list) ? v.list : []).map(ownClean).filter(mine).slice(0, OWN_MAX) };
    }
    function ownPut(list) {
      try {
        ask.small().setItem(OWN, JSON.stringify({ v: 1, list: list }));
        return true;
      } catch (e) {
        return false;
      }
    }
    function named(n, words) {
      var list = ownList(), v = list.filter(function(x) {
        return x.n === n;
      })[0], w = oneLine(words, 60);
      if (!v || !w) return false;
      v.t = w;
      ownPut(list);
      ask.again();
      return true;
    }
    function dropped(n) {
      var list = ownList(), k = list.filter(function(x) {
        return x.n !== n;
      });
      if (k.length === list.length) return false;
      ownPut(k);
      ask.again();
      return true;
    }
    return { KEY: OWN, MOST: OWN_MAX, oneLine: oneLine, clean: ownClean, list: ownList, rule: rule, put: ownPut, named: named, dropped: dropped };
  }

  // packages/ground-keeping/src/ideabox-kept-this-device.ts
  function ideasLookedAt(ask) {
    var KEY = "portal.ideas", MADE = "portal.ideas.made", kept = null, memo = {};
    function load() {
      if (kept) return kept;
      var raw = {};
      try {
        raw = JSON.parse(ask.small().getItem(KEY) || "{}");
      } catch (e) {
        raw = {};
      }
      kept = ask.rules.cleanKept(raw);
      return kept;
    }
    function save() {
      try {
        ask.small().setItem(KEY, JSON.stringify(kept));
      } catch (e) {
      }
    }
    function madeList() {
      try {
        var l = JSON.parse(ask.visit().getItem(MADE) || "[]");
        return Array.isArray(l) ? l.filter(function(x) {
          return typeof x === "string";
        }).slice(0, 40) : [];
      } catch (e) {
        return [];
      }
    }
    function made(place) {
      var l = madeList();
      if (l.indexOf(place) < 0) l.push(String(place));
      try {
        ask.visit().setItem(MADE, JSON.stringify(l));
      } catch (e) {
      }
      delete memo[place];
    }
    function meet(place, ids0) {
      var ids = (ids0 || []).map(String), sig = ids.join(","), l = madeList(), m = ids.length > 0 && l.indexOf(place) >= 0;
      if (!m && memo[place] === sig) return;
      memo[place] = sig;
      var was = JSON.stringify(kept || load()), now = ask.rules.meet(kept, place, ids, m ? "made" : "");
      if (m) {
        l.splice(l.indexOf(place), 1);
        try {
          ask.visit().setItem(MADE, JSON.stringify(l));
        } catch (e) {
        }
      }
      if (JSON.stringify(now) !== was) {
        kept = now;
        save();
      }
    }
    function state(place, id) {
      return ask.rules.stateOf(kept || load(), place, id);
    }
    function mark(place, id, st) {
      kept = ask.rules.mark(kept || load(), place, id, st);
      save();
    }
    function shown(place, ids, o) {
      return ask.rules.shown(kept || load(), place, ids, o);
    }
    return { made: made, meet: meet, state: state, mark: mark, shown: shown };
  }

  // packages/ground-keeping/src/join.ts
  function joinRules() {
    var own = Object.prototype.hasOwnProperty;
    function plain(v) {
      return !!v && typeof v === "object" && !Array.isArray(v);
    }
    function same(a, b) {
      if (a === b) return true;
      if (a === void 0 || b === void 0) return false;
      var x = JSON.stringify(a), y = JSON.stringify(b);
      return x === y || x.length === y.length && alike(a, b);
    }
    function alike(a, b) {
      if (a === b) return true;
      if (typeof a !== "object" || typeof b !== "object" || !a || !b) return JSON.stringify(a) === JSON.stringify(b);
      var k, n = 0, m = 0;
      if (Array.isArray(a)) {
        if (!Array.isArray(b) || a.length !== b.length) return false;
        for (k = 0; k < a.length; k++) if (a[k] !== b[k] && !alike(a[k], b[k])) return false;
        return true;
      }
      if (Array.isArray(b)) return false;
      for (k in a) if (a[k] !== void 0) {
        n++;
        if (a[k] !== b[k] && (b[k] === void 0 || !alike(a[k], b[k]))) return false;
      }
      for (k in b) if (b[k] !== void 0) m++;
      return n === m;
    }
    function set(l) {
      var s = {};
      l.forEach(function(x) {
        s[x] = 1;
      });
      return s;
    }
    function names2(l) {
      return Array.isArray(l) && l.every(function(x) {
        return typeof x === "string" && x !== "";
      }) && Object.keys(set(l)).length === l.length;
    }
    function records(l) {
      return !Array.isArray(l) ? "" : ["id", "key"].filter(function(w) {
        return l.every(function(x) {
          return plain(x) && typeof x[w] === "string" && x[w] !== "";
        }) && names2(l.map(function(x) {
          return x[w];
        }));
      })[0] || "";
    }
    function order(b, m, t, stays) {
      var B = set(b), M = set(m), T = set(t), all = function(x) {
        return own.call(B, x) && own.call(M, x) && own.call(T, x);
      }, was = b.filter(all).join(PART);
      var movedM = m.filter(all).join(PART) !== was, movedT = t.filter(all).join(PART) !== was;
      var stands = function(x) {
        var inM = own.call(M, x), inT = own.call(T, x);
        return inM && inT ? true : inM || inT ? !own.call(B, x) || !!(stays && stays(x, inM)) : false;
      };
      var mine = movedM !== movedT ? movedM : JSON.stringify(m) <= JSON.stringify(t), back = (mine ? m : t).filter(stands), other = mine ? t : m, at = set(back);
      other.forEach(function(x, i) {
        if (own.call(at, x) || !stands(x)) return;
        var j = i - 1, p = -1;
        while (j >= 0 && p < 0) {
          p = back.indexOf(other[j]);
          j--;
        }
        back.splice(p + 1, 0, x);
        at[x] = 1;
      });
      return back;
    }
    function three(b, m, t, said, at) {
      if (same(m, t) || same(t, b)) return m;
      if (same(m, b)) return t;
      at = at || "";
      if (m === void 0 || t === void 0) {
        if (said) said.both = (said.both || 0) + 1;
        return m === void 0 ? t : m;
      }
      var one = !!said && !!said.one && said.one(at);
      if (!one && plain(m) && plain(t)) {
        var bb = plain(b) ? b : {}, out = {};
        Object.keys(m).concat(Object.keys(t).filter(function(k) {
          return !own.call(m, k);
        })).forEach(function(k) {
          var v = three(bb[k], m[k], t[k], said, at + "/" + k);
          if (v !== void 0) out[k] = v;
        });
        return out;
      }
      if (!one && records(m) && (records(m) === records(t) || !t.length || !m.length)) {
        var kw = m.length ? records(m) : records(t), bl = records(b) === kw ? b : [], by = function(l) {
          var o = {};
          l.forEach(function(x) {
            o[x[kw]] = x;
          });
          return o;
        }, Bm = by(bl), Mm = by(m), Tm = by(t), ids = function(l) {
          return l.map(function(x) {
            return x[kw];
          });
        };
        return order(ids(bl), ids(m), ids(t), function(id, here) {
          return !same(here ? Mm[id] : Tm[id], Bm[id]);
        }).map(function(id) {
          return own.call(Mm, id) && own.call(Tm, id) ? three(Bm[id], Mm[id], Tm[id], said, at + "/" + id) : own.call(Mm, id) ? Mm[id] : Tm[id];
        });
      }
      if (!one && names2(m) && names2(t)) return order(names2(b) ? b : [], m, t, null);
      if (said) said.both = (said.both || 0) + 1;
      return m;
    }
    function pictures(b, m, t) {
      var said = { both: 0 }, p = {}, keys = {}, r, d, fixed = false, text = function(v) {
        return v === void 0 ? void 0 : JSON.stringify(v);
      }, val = function(s) {
        return s === void 0 ? void 0 : JSON.parse(s);
      };
      b = b || { p: {}, r: "" };
      [b, m, t].forEach(function(x) {
        Object.keys(x.p).forEach(function(k) {
          keys[k] = 1;
        });
      });
      if (m.r.charAt(0) === "!" || t.r.charAt(0) === "!" || b.r.charAt(0) === "!") return { pic: m, both: same(m, t) ? 0 : 1 };
      Object.keys(keys).forEach(function(k) {
        var x = b.p[k], y = m.p[k], z = t.p[k], v = y === z || z === x ? y : y === x ? z : text(three(val(x), val(y), val(z), said));
        if (v !== void 0) p[k] = v;
      });
      r = m.r === t.r || t.r === b.r ? m.r : m.r === b.r ? t.r : text(three(val(b.r || "{}"), val(m.r), val(t.r), said));
      d = JSON.parse(r);
      Object.keys(d).forEach(function(w) {
        var c = d[w];
        if (!plain(c) || !Array.isArray(c.objs)) return;
        var seen = {}, l = c.objs.filter(function(id) {
          if (!own.call(p, w + "/" + id) || seen[id]) return false;
          seen[id] = 1;
          return true;
        });
        Object.keys(p).forEach(function(k) {
          if (k.indexOf(w + "/") === 0 && !seen[k.slice(w.length + 1)]) {
            l.push(k.slice(w.length + 1));
            seen[k.slice(w.length + 1)] = 1;
          }
        });
        if (l.join(PART) !== c.objs.join(PART)) {
          c.objs = l;
          fixed = true;
        }
      });
      Object.keys(p).forEach(function(k) {
        var w = k.slice(0, k.indexOf("/"));
        if (!plain(d[w]) || !Array.isArray(d[w].objs)) delete p[k];
      });
      return { pic: { p: p, r: fixed ? JSON.stringify(d) : r }, both: said.both };
    }
    function sameFile(a, b) {
      a = a || null;
      b = b || null;
      if (a === b) return true;
      if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
      if (typeof a.src === "string" || typeof b.src === "string") return a.src === b.src && a.name === b.name;
      var x = a.raw, y = b.raw, i;
      if (x && y && typeof x.length === "number") {
        if (a.name !== b.name || x.length !== y.length) return false;
        for (i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
        return true;
      }
      return JSON.stringify(a) === JSON.stringify(b);
    }
    function sameFiles(a, b) {
      var L = function(v) {
        return Array.isArray(v) ? v : [v];
      };
      a = a || {};
      b = b || {};
      return Object.keys(a).concat(Object.keys(b)).every(function(k) {
        if (k === "when" || k === "hero" || k === "template") return true;
        var x = L(a[k]), y = L(b[k]);
        for (var i = 0; i < Math.max(x.length, y.length); i++) if (!sameFile(x[i], y[i])) return false;
        return true;
      });
    }
    function files(b, m, t, o) {
      var MOST = o && o.most || 8, out = {}, moved = {}, full = {}, both = 0, seen = {};
      b = b || {};
      m = m || {};
      t = t || {};
      Object.keys(m).concat(Object.keys(t)).forEach(function(k) {
        if (own.call(seen, k)) return;
        seen[k] = 1;
        if (k === "when") return;
        if (Array.isArray(b[k]) || Array.isArray(m[k]) || Array.isArray(t[k])) {
          var B = Array.isArray(b[k]) ? b[k] : [], M = Array.isArray(m[k]) ? m[k] : [], T = Array.isArray(t[k]) ? t[k] : [], L = [], wait = [], i, j, n = Math.max(M.length, T.length);
          for (i = 0; i < n; i++) {
            if (sameFile(M[i], T[i]) || sameFile(T[i], B[i])) L[i] = M[i] || null;
            else if (sameFile(M[i], B[i]) || !M[i]) L[i] = T[i] || null;
            else if (!T[i]) L[i] = M[i];
            else {
              L[i] = T[i];
              wait.push(i);
            }
          }
          wait.forEach(function(i2) {
            for (j = 0; j < L.length; j++) if (sameFile(L[j], M[i2])) break;
            if (j === L.length) for (j = 0; j < L.length && L[j]; j++) ;
            if (j < MOST) {
              L[j] = M[i2];
              (moved[k] = moved[k] || {})[i2] = j;
            } else (full[k] = full[k] || []).push(i2);
          });
          if (L.length) out[k] = L;
          return;
        }
        var v = sameFile(m[k], t[k]) || sameFile(t[k], b[k]) ? m[k] : sameFile(m[k], b[k]) ? t[k] : (both++, m[k] || t[k]);
        if (v) out[k] = v;
      });
      return { rec: out, moved: moved, full: full, both: both };
    }
    function eq(a, b) {
      return a === b || a !== void 0 && b !== void 0 && alike(a, b);
    }
    function change(b, n) {
      if (records(b) && records(n) && (records(b) === records(n) || !b.length || !n.length)) {
        var kw = b.length ? records(b) : records(n), by = {}, had = {}, stub = function(o) {
          return function(x2) {
            var s1 = {};
            s1[kw] = x2[kw];
            return own.call(o, x2[kw]) && eq(o[x2[kw]], x2) ? s1 : x2;
          };
        };
        b.forEach(function(x2) {
          had[x2[kw]] = x2;
        });
        n.forEach(function(x2) {
          by[x2[kw]] = x2;
        });
        return [b.map(stub(by)), n.map(stub(had))];
      }
      if (plain(b) && plain(n)) {
        var x = {}, y = {};
        Object.keys(b).forEach(function(k) {
          if (!eq(b[k], n[k])) x[k] = b[k];
        });
        Object.keys(n).forEach(function(k) {
          if (!eq(b[k], n[k])) y[k] = n[k];
        });
        return [x, y];
      }
      return [b, n];
    }
    var PART = String.fromCharCode(1), GONE = String.fromCharCode(2), LARGE = 1e3;
    function sum(t) {
      var a = 2166136261, b = 2538058380, i, c;
      for (i = 0; i < t.length; i++) {
        c = t.charCodeAt(i);
        a = Math.imul(a ^ c, 16777619);
        b = Math.imul(b ^ c, 1540483477);
        b ^= b >>> 15;
      }
      return (a >>> 0).toString(36) + (b >>> 0).toString(36) + "." + t.length.toString(36);
    }
    function sorted(v) {
      if (Array.isArray(v)) return v.map(sorted);
      if (!plain(v)) return v;
      var o = {};
      Object.keys(v).sort().forEach(function(k) {
        o[k] = sorted(v[k]);
      });
      return o;
    }
    function named(v, kw) {
      var t = JSON.stringify(v), o;
      if (!t || t.length < LARGE) return v;
      o = {};
      if (kw) o[kw] = v[kw];
      o[GONE] = sum(JSON.stringify(sorted(v)));
      return o;
    }
    function wire(d, one) {
      function pair(b, n, at, top) {
        var x, y, kw;
        if (!one(at) && plain(b) && plain(n)) {
          x = {};
          y = {};
          if (!top) x[PART] = y[PART] = 1;
          Object.keys(b).forEach(function(k) {
            if (eq(b[k], n[k])) return;
            if (!own.call(n, k)) {
              x[k] = named(b[k]);
              return;
            }
            var r2 = pair(b[k], n[k], at + "/" + k);
            x[k] = r2[0];
            y[k] = r2[1];
          });
          Object.keys(n).forEach(function(k) {
            if (!own.call(b, k)) y[k] = n[k];
          });
          return [x, y];
        }
        kw = !one(at) && records(b);
        if (kw && records(n) === kw) {
          var N = {}, B = {}, R = {};
          n.forEach(function(v) {
            N[v[kw]] = v;
          });
          b.forEach(function(v) {
            B[v[kw]] = v;
          });
          b.forEach(function(v) {
            var id = v[kw], s, r2;
            if (!own.call(N, id)) {
              R[id] = [named(v, kw)];
              return;
            }
            if (eq(v, N[id])) {
              s = {};
              s[kw] = id;
              if (!top) s[PART] = 1;
              R[id] = [s, s];
              return;
            }
            r2 = pair(v, N[id], at + "/" + id);
            if (plain(r2[0])) r2[0][kw] = id;
            if (plain(r2[1])) r2[1][kw] = id;
            R[id] = r2;
          });
          return [b.map(function(v) {
            return R[v[kw]][0];
          }), n.map(function(v) {
            return own.call(B, v[kw]) ? R[v[kw]][1] : v;
          })];
        }
        return [named(b), n];
      }
      var r = pair(d[0], d[1], "", true);
      if (d[2]) r.push(d[2]);
      return r;
    }
    function whole(d, refs) {
      var ok = true, at = function(R, k) {
        return R.map(function(r2) {
          return plain(r2) && own.call(r2, k) ? r2[k] : void 0;
        });
      }, of = function(R, kw, id) {
        return R.map(function(r2) {
          return Array.isArray(r2) ? r2.filter(function(v) {
            return plain(v) && v[kw] === id;
          })[0] : void 0;
        });
      };
      function back(v, R) {
        if (!plain(v) || !own.call(v, GONE)) return v;
        var r2 = R.filter(function(r3) {
          return r3 !== void 0 && sum(JSON.stringify(sorted(r3))) === v[GONE];
        })[0];
        return r2 === void 0 ? v : r2;
      }
      function pair(x, y, R, top) {
        if (plain(x) && plain(y) && (top || own.call(y, PART))) {
          var r2 = top ? null : R.filter(plain)[0], a = {}, b = {};
          if (!top && !r2) {
            ok = false;
            return [x, y];
          }
          Object.keys(x).forEach(function(k) {
            if (k !== PART && !own.call(y, k)) a[k] = back(x[k], at(R, k));
          });
          Object.keys(y).forEach(function(k) {
            if (k === PART) return;
            if (!own.call(x, k)) {
              b[k] = y[k];
              return;
            }
            var p = pair(x[k], y[k], at(R, k));
            a[k] = p[0];
            b[k] = p[1];
          });
          if (r2) Object.keys(r2).forEach(function(k) {
            if (!own.call(x, k) && !own.call(y, k)) a[k] = b[k] = r2[k];
          });
          return [a, b];
        }
        var kw = records(x);
        if (kw && records(y) === kw) {
          var Y = {}, Q = {}, gone = {}, bare = function(v) {
            return own.call(v, PART) && Object.keys(v).length === 2;
          };
          y.forEach(function(v) {
            Y[v[kw]] = v;
          });
          x.forEach(function(v) {
            var id = v[kw];
            if (bare(v) && own.call(Y, id) && bare(Y[id]) && !of(R, kw, id).filter(plain).length) gone[id] = 1;
          });
          x = x.filter(function(v) {
            return !own.call(gone, v[kw]);
          }).map(function(v) {
            var id = v[kw], p;
            if (!own.call(Y, id)) return back(v, of(R, kw, id));
            p = pair(v, Y[id], of(R, kw, id));
            Q[id] = p[1];
            return p[0];
          });
          return [x, y.filter(function(v) {
            return !own.call(gone, v[kw]);
          }).map(function(v) {
            return own.call(Q, v[kw]) ? Q[v[kw]] : v;
          })];
        }
        return [back(x, R), y];
      }
      var r = pair(d[0], d[1], refs, true);
      if (d[2]) r.push(d[2]);
      return ok ? r : null;
    }
    function tabs(S) {
      var L = {}, WAYS = {}, ME = S.me, SEEN = 12, POOL = [], making = false;
      function lean(v, t) {
        if (t !== void 0 && (!t || t.length < 1e5)) return v;
        if (Array.isArray(v)) v.forEach(function(x, i2) {
          v[i2] = lean(x);
        });
        else if (plain(v)) Object.keys(v).forEach(function(k) {
          v[k] = lean(v[k]);
        });
        else if (typeof v === "string" && v.length > LARGE) {
          for (var i = POOL.length - 1; i >= 0; i--) if (POOL[i].length === v.length && POOL[i] === v) return POOL[i];
          POOL.push(v);
          if (POOL.length > 60) POOL.shift();
        }
        return v;
      }
      function onlyOne(l) {
        return l.o.one || function() {
          return false;
        };
      }
      function room() {
        if (making) return false;
        making = true;
        var got = false, seen = {};
        try {
          Object.keys(L).concat(Object.keys(WAYS)).forEach(function(n) {
            if (seen[n]) return;
            seen[n] = 1;
            var k = S.mark(n), t = S.get(k), m = t && t.length > 300 ? mark(t) : null;
            if (!m || !Array.isArray(m[2])) return;
            m[2] = 1;
            try {
              S.set(k, JSON.stringify(m));
              got = true;
            } catch (e) {
            }
          });
        } finally {
          making = false;
        }
        return got;
      }
      function stood(l) {
        l.pre = { v: l.v, seen: l.seen, even: l.even, text: l.text };
        l.did = null;
      }
      function refused(n) {
        var l = own.call(L, n) ? L[n] : null, p = l && !l.busy ? l.pre : null, d;
        if (!p) return;
        d = l.did;
        l.pre = l.did = null;
        l.v = l.held = p.v;
        l.seen = p.seen;
        l.text = S.get(n);
        l.even = p.even && l.text === p.text;
        l.no = false;
        if (d) say(l, [d[1], d[0]].concat(d[2] ? [d[2]] : []), l.text == null ? "" : l.text);
      }
      function read(t) {
        try {
          return JSON.parse(t || "null");
        } catch (e) {
          return null;
        }
      }
      function mark(t) {
        var m = read(t);
        return Array.isArray(m) && m.length === 8 && plain(m[4]) ? m : null;
      }
      function line(n, text) {
        if (!own.call(L, n) && own.call(WAYS, n)) open(n, text === void 0 ? S.get(n) : text, WAYS[n]);
        return own.call(L, n) ? L[n] : null;
      }
      function put(l, v, d) {
        var A = d[2] ? Object.assign(l.as, d[2]) : l.as, b = d[0], n = d[1], K = plain(b) && plain(n) && plain(v) ? Object.keys(A).filter(function(k) {
          return own.call(b, k) || own.call(n, k);
        }) : [], as = function(o) {
          var x = Object.assign({}, o);
          K.forEach(function(k) {
            if (!own.call(x, k)) x[k] = A[k];
          });
          return x;
        }, r;
        if (!K.length) return three(b, n, v, { one: l.o.one });
        r = Object.assign({}, three(as(b), as(n), as(v), { one: l.o.one }));
        K.forEach(function(k) {
          if (same(r[k], A[k])) delete r[k];
        });
        return r;
      }
      function saw(l, tab, n) {
        if (!(l.vv[tab] >= n)) l.vv[tab] = n;
        l.vq = l.vq.filter(function(x) {
          return x !== tab;
        }).concat([tab]);
      }
      function knows(l) {
        var o = {};
        l.vq.slice(-SEEN).forEach(function(t) {
          if (!l.young || t === ME) o[t] = l.vv[t];
        });
        return o;
      }
      function log(l, tab, n, d, p) {
        l.log.push([tab, n, d, p || 0]);
        if (l.log.length > 80) l.log.shift();
      }
      function say(l, d, t) {
        var had = l.vv[ME] || 0, m;
        l.n++;
        if (d) {
          lean(d, t);
          l.mine.push([l.n, d]);
          if (l.mine.length > 40) l.c = put(l, l.c, l.mine.shift()[1]);
          saw(l, ME, l.n);
          log(l, ME, l.n, d, had);
        }
        m = [ME, l.n, d ? l.o.direct ? wire(d, onlyOne(l)) : d : 0, sum(t), knows(l), had, l.young ? 1 : 0, S.now ? S.now() : 0];
        try {
          S.set(l.mark, JSON.stringify(m));
        } catch (e) {
          m[2] = d ? 1 : 0;
          try {
            S.set(l.mark, JSON.stringify(m));
          } catch (x) {
          }
        }
      }
      function write(l, d) {
        var v = l.o.plain ? l.v : l.o.now(), t = JSON.stringify(same(v, l.v) ? v : l.v), ok = true;
        say(l, d, t);
        l.busy = true;
        try {
          S.set(l.name, t);
          l.text = t;
          l.even = true;
        } catch (e) {
          ok = false;
        }
        l.busy = false;
        l.no = !ok;
        return ok;
      }
      function over(n, text, old) {
        var l = line(n);
        if (!l || l.busy) return;
        stood(l);
        if (l.o.direct) return direct(l, text, old);
        l.away = false;
        var v = l.o.clean(read(text)), d = same(v, l.v) ? null : change(l.v, v);
        l.v = v;
        l.did = d;
        say(l, d, text == null ? "" : text);
        l.text = text;
        l.no = false;
      }
      function direct(l, text, old) {
        var there = old ? old() : S.get(l.name), sure = l.even && !l.away && there != null && there === l.text, was = sure || l.away || l.o.plain && there == null ? l.v : l.o.clean(read(l.o.plain ? there : l.seen)), v = l.o.clean(read(text)), v0 = v, first = l.first, d;
        l.first = null;
        if (l.hand && !l.away) {
          was = l.v;
          sure = false;
        }
        l.hand = false;
        if (first && plain(was) && plain(v)) Object.keys(first).forEach(function(k) {
          l.as[k] = first[k];
          if (own.call(was, k) === own.call(v, k)) return;
          sure = false;
          if (own.call(v, k)) {
            was = Object.assign({}, was);
            was[k] = first[k];
          } else {
            v = Object.assign({}, v);
            v[k] = first[k];
          }
        });
        d = (sure ? text === there : same(v, was)) ? null : change(was, v);
        var t = text;
        l.away = false;
        if (d && first) d[2] = first;
        if (!d && l.text === text && !l.no) return void 0;
        if (d && was === l.v && v === v0) l.v = v;
        else {
          if (d) l.v = put(l, l.v, d);
          if (text != null && !same(l.v, v0)) t = JSON.stringify(l.v);
        }
        l.did = d;
        l.held = l.v;
        say(l, d, t == null ? "" : t);
        l.text = t;
        l.no = false;
        l.even = true;
        l.seen = l.o.whole && t === text && text != null ? text : seenOf(l);
        return t === text ? void 0 : t;
      }
      function hand(n) {
        var l = line(n);
        if (!l || l.away || !l.o.direct) return null;
        l.hand = true;
        return l.v;
      }
      function holds(n) {
        var l = line(n);
        return l && !l.away && l.o.direct ? l.v : null;
      }
      function from(n, first) {
        var l = line(n);
        if (l) l.first = first;
      }
      function gone(n) {
        if (n != null) line(n);
        Object.keys(L).forEach(function(k) {
          if ((n == null || k === n) && !L[k].busy) L[k].away = true;
        });
      }
      function settle() {
        Object.keys(L).forEach(function(k) {
          var l = L[k], t;
          if (!l.away) return;
          l.away = false;
          if (S.get(k) != null) return;
          if (l.o.direct) {
            over(k, null);
            return;
          }
          t = JSON.stringify(l.o.clean(null));
          over(k, t);
          l.busy = true;
          try {
            S.set(k, t);
          } catch (e) {
          }
          l.busy = false;
        });
      }
      function seenOf(l) {
        return l.o.plain ? null : JSON.stringify(l.o.now());
      }
      function take(l) {
        if (l.o.plain) {
          var had = l.held;
          l.held = l.v;
          return !same(had, l.v);
        }
        var was = l.o.now(), wt = JSON.stringify(was), more = wt === l.seen ? null : change(read(l.seen), was), v = l.v, to;
        if (l.o.hold) {
          to = l.o.hold(v, was);
          if (!same(to, v)) {
            l.due = change(v, to);
            l.v = v = to;
          }
        }
        to = more ? put(l, v, more) : v;
        l.o.take(l.o.direct ? JSON.parse(JSON.stringify(to)) : to);
        l.seen = JSON.stringify(more ? l.o.held(v) : l.o.now());
        return JSON.stringify(l.o.now()) !== wt;
      }
      function due(l) {
        var d = l.due;
        l.due = null;
        if (d) write(l, d);
      }
      function fold(l) {
        l.v = l.mine.reduce(function(v, x) {
          return put(l, v, x[1]);
        }, l.c);
      }
      function keep(n) {
        var l = line(n);
        if (!l) return false;
        var v = l.o.now(), t = JSON.stringify(v);
        if (t === l.seen) return l.no ? write(l, null) : true;
        var d = change(read(l.seen), v);
        l.v = put(l, l.v, d);
        l.seen = t;
        return write(l, d);
      }
      function other(l, d) {
        l.even = false;
        l.c = put(l, l.c, d);
        fold(l);
        var ch = take(l);
        due(l);
        return ch;
      }
      function hear(name, now, was) {
        var first = Object.keys(WAYS).filter(function(k) {
          return WAYS[k].plain && !own.call(L, k) && (k === name || S.mark(k) === name);
        }).length > 0, got = heard(name, now, was);
        return first && got !== null ? true : got;
      }
      function heard(name, now, was) {
        var l = null, m, w, ch = null;
        Object.keys(WAYS).forEach(function(k) {
          if (S.mark(k) === name) line(k);
        });
        Object.keys(L).forEach(function(k) {
          if (L[k].mark === name) l = L[k];
        });
        if (l) {
          m = mark(now);
          w = mark(was);
          if (!m || m[0] === ME) return null;
          if (m[2] === 1 && l.vv[m[0]] >= m[1]) return null;
          if (l.o.direct && Array.isArray(m[2])) {
            var d9 = whole(m[2], [l.v, l.c, l.as]) || whole(m[2], [l.v, l.c, l.as, l.o.clean(read(l.text))]);
            m[2] = d9 ? lean(d9, l.text) : 1;
          }
          if (w && w[0] === ME) while (l.mine.length && l.mine[0][0] <= w[1]) l.c = put(l, l.c, l.mine.shift()[1]);
          hold(l.said, l.sq, m[3], m, 40);
          if (Array.isArray(m[2])) {
            saw(l, m[0], m[1]);
            log(l, m[0], m[1], m[2], m[5]);
            ch = other(l, m[2]);
          }
          return ch;
        }
        l = line(name, was === void 0 ? null : was);
        if (!l) return null;
        if (typeof now !== "string" || read(now) === null) return false;
        var s = sum(now), by = own.call(l.said, s) ? l.said[s] : null, nth = by ? l.sq.indexOf(s) : -1;
        if (nth >= 0) {
          l.sq.splice(nth, 1);
          if (l.sq.indexOf(s) < 0) delete l.said[s];
        }
        var theirs = l.o.clean(read(now)), knew = l.text;
        l.text = now;
        l.even = false;
        ch = false;
        if (!by && l.o.direct) return unsaid(l, change(l.o.clean(read(typeof was === "string" ? was : knew)), theirs), theirs);
        if (!by) return same(theirs, l.v) ? false : other(l, change(l.o.clean(read(typeof was === "string" ? was : knew)), theirs));
        var vv = by[4], all = knows(l), gets = function(t, n) {
          return vv[t] >= n;
        }, lacks = Object.keys(all).some(function(t) {
          return !gets(t, all[t]);
        }), more = Object.keys(vv).some(function(t) {
          return !(l.vv[t] >= vv[t]);
        }), differs = !same(theirs, l.v), first = by[0] < ME;
        if (by[6] ? l.young && differs && first : more || l.young || differs && !lacks && first) {
          var left = l.log.filter(function(x) {
            return !gets(x[0], x[1]);
          }), at = {};
          left.forEach(function(x) {
            if (!own.call(at, x[0])) at[x[0]] = x;
          });
          l.young = !!by[6] || Object.keys(at).some(function(t) {
            return t !== ME && at[t][3] > (vv[t] || 0);
          });
          l.c = left.filter(function(x) {
            return x[0] !== ME;
          }).reduce(function(v, x) {
            return put(l, v, x[2]);
          }, theirs);
          l.mine = left.filter(function(x) {
            return x[0] === ME;
          }).map(function(x) {
            return [x[1], x[2]];
          });
          fold(l);
          Object.keys(vv).forEach(function(t) {
            saw(l, t, Math.max(vv[t], l.vv[t] || 0));
          });
          ch = take(l);
          due(l);
        } else if (differs) lacks = true;
        else l.even = true;
        if (lacks) write(l, null);
        return ch;
      }
      function unsaid(l, d, theirs) {
        l.even = false;
        l.c = put(l, l.c, d);
        fold(l);
        l.v = l.log.reduce(function(v, x) {
          return three(x[2][0], v, x[2][1], { one: l.o.one });
        }, l.v);
        l.c = l.v;
        l.mine = [];
        var ch = take(l);
        if (!same(l.v, theirs) || !same(l.o.clean(read(S.get(l.name))), l.v)) write(l, null);
        return ch;
      }
      function hold(m, q, k, v, most) {
        m[k] = v;
        q.push(k);
        if (q.length > most) {
          k = q.shift();
          if (q.indexOf(k) < 0) delete m[k];
        }
      }
      function open(n, text, o) {
        o = Object.assign({ held: function(v2) {
          return o.clean(v2);
        } }, o);
        var v = o.clean(read(text)), by = S.mark(n), mt = S.get(by), m = mark(mt), sure = !m || m[3] === sum(text == null ? "" : text) || !!S.now && S.now() - m[7] > 1e4 && (m = null, true);
        var l = L[n] = { name: n, mark: by, n: 0, o: o, v: v, c: v, mine: [], seen: o.plain ? null : JSON.stringify(o.now()), text: text, held: v, vv: {}, vq: [], log: [], as: {}, said: {}, sq: [], even: true, young: !sure || !!(m && m[6]), no: false, due: null, busy: false, away: false };
        if (m && sure) Object.keys(m[4]).forEach(function(t) {
          saw(l, t, m[4][t]);
        });
        else if (m) hold(l.said, l.sq, m[3], m, 40);
      }
      function way(n, o) {
        WAYS[n] = Object.assign({ clean: function(v) {
          return v == null ? {} : v;
        } }, o, { direct: true, plain: !(o && o.now) });
        if (o && o.now) line(n);
      }
      return { open: open, way: way, value: function(n) {
        var l = line(n);
        return l ? l.v : null;
      }, keep: keep, hear: hear, over: over, gone: gone, settle: settle, room: room, refused: refused, from: from, hand: hand, holds: holds, text: function(n) {
        var l = line(n);
        return l && !l.no ? l.text : null;
      } };
    }
    return { three: three, wire: wire, whole: whole, order: order, pictures: pictures, files: files, sameFile: sameFile, sameFiles: sameFiles, same: same, change: change, tabs: tabs };
  }

  // packages/ground-keeping/src/leftas-how-dashboard-left.ts
  function leftAsKept(ask) {
    var NAME = "portal.left", MOST = 200, ROOM = 4e5;
    function all(s) {
      try {
        var v = JSON.parse(s().getItem(NAME) || "{}");
        return v && typeof v === "object" && !Array.isArray(v) ? v : {};
      } catch (e) {
        return {};
      }
    }
    var tab = ask.tab, own = ask.own;
    function put(s, key, v) {
      var a = all(s), ks, t;
      delete a[key];
      if (v) a[key] = v;
      ks = Object.keys(a);
      while (ks.length > MOST) delete a[ks.shift()];
      t = JSON.stringify(a);
      while (t.length > ROOM && ks.length > 1) {
        delete a[ks.shift()];
        t = JSON.stringify(a);
      }
      try {
        if (ks.length) s().setItem(NAME, t);
        else s().removeItem(NAME);
      } catch (e) {
      }
    }
    function flat(v, l) {
      return Object.assign({}, v, { p: l.p || v.p || "", d: l.d });
    }
    function parts(v, d) {
      var o = {};
      [["f", "f"], ["f", "l"], ["t", "t"], ["w", "w"], ["w", "n"], ["c", "c"]].forEach(function(x) {
        if (d.indexOf(x[0]) >= 0 && v[x[1]] !== void 0) o[x[1]] = v[x[1]];
      });
      return o;
    }
    function whole(x) {
      var v = ask.link().clean(x), d = x && typeof x.d === "string" && /^[ftwc]{1,4}$/.test(x.d) ? x.d : "";
      if (!v || !d) return null;
      v.p = typeof x.p === "string" ? x.p.slice(0, 80) : "";
      return { v: v, d: d };
    }
    var MINE = {};
    function mine(key) {
      return !!MINE[key] && JSON.stringify(all(own)[key]) === MINE[key];
    }
    return {
      hand: ask.hand,
      read: function(key) {
        var has = Object.prototype.hasOwnProperty, a = all(tab);
        if (has.call(a, key)) return whole(a[key]);
        a = all(own);
        return has.call(a, key) ? whole(a[key]) : null;
      },
      keep: function(key, l, hand) {
        if (!l || !l.v) return;
        put(tab, key, flat(l.v, l));
        if (hand || mine(key)) {
          put(own, key, flat(parts(l.v, l.d), l));
          MINE[key] = JSON.stringify(all(own)[key]);
        }
        ask.link().behind();
      },
      // what the link said is behind it now
      stands: function(key, l) {
        put(tab, key, l ? flat(l.v, l) : {});
      },
      drop: function(key, gone) {
        put(own, key, null);
        if (gone) put(tab, key, null);
      }
    };
  }

  // apps/bridge/src/carried/keeping-app-alone.ts
  var names = { cutKeepingAppAlone: { talkKept: talkKept, basketKept: basketKept, ownIcons: ownIcons, ideasLookedAt: ideasLookedAt, joinRules: joinRules, leftAsKept: leftAsKept } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/keeping-app-alone.ts", "carried": ["cutKeepingAppAlone"], "dropped": [], "where": [] });
})();
