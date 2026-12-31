// Made by tools/bridge.mjs from apps/bridge/src/carried/unsaved-sheet-typed-changes.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-formulas/src/unsaved-sheet-typed-changes.ts
  function typed(l, n) {
    var by = /* @__PURE__ */ new Map(), all;
    l.forEach(function(p) {
      p.forEach(function(a) {
        var t = a.k === "put" || a.k === "edit" || a.k === "paste" ? String(a.t != null ? a.t : a.text || "").split(/[\t\n]/)[0].trim() : "";
        if (!t) return;
        var k = a.k + String(a.at || JSON.stringify(a.box));
        by["delete"](k);
        by.set(k, t);
      });
    });
    all = Array.from(by.values()).reverse();
    return { words: all.slice(0, n), more: Math.max(0, all.length - n) };
  }
  function sameTyping(a, b) {
    return a.k === "put" && b.k === "put" && !!a.was && a.was === b.was && a.at[0] === b.at[0] && a.at[1] === b.at[1];
  }
  function typedChanges(X) {
    var MANY = 2e4, AT = /* @__PURE__ */ new WeakMap();
    function mark(s) {
      var n = X.rows(s), t = 7, eat = function(r2) {
        r2.forEach(function(w) {
          w = String(w == null ? "" : w);
          for (var i = 0; i < w.length; i++) t = t * 31 + w.charCodeAt(i) >>> 0;
          t = t * 31 + 9 >>> 0;
        });
      };
      var m = X.cols(s), row = function(r2) {
        var l = [];
        for (var c = 0; c < m; c++) l.push(X.raw(s, r2, c));
        return l;
      }, r;
      for (r = 0; r < Math.min(200, n); r++) eat(row(r));
      for (r = Math.max(200, n - 200); r < n; r++) eat(row(r));
      return [n, m, t].join(".");
    }
    function part(parts, nodes) {
      var at = /* @__PURE__ */ new Map(), keep = 0, from = 0, n, out = [], i, a, x, whole = true;
      nodes.forEach(function(q, i2) {
        at.set(q, i2);
      });
      while (keep < parts.length && at.has(parts[keep].end) && at.get(parts[keep].end) >= from) {
        from = at.get(parts[keep].end) + 1;
        keep++;
      }
      n = keep ? parts[keep - 1].n : 0;
      if (from >= nodes.length && keep === parts.length) return null;
      for (i = from; i < nodes.length; i++) {
        a = Object.assign({}, nodes[i].a);
        delete a.was;
        if (nodes[i].j) a.j = 1;
        if (a.of) {
          x = nodes[i].of;
          delete a.of;
          if (x && x.n === 0) a.from0 = { at: 0 };
          else if (x && AT.has(x) && at.has(x)) a.from0 = { at: AT.get(x) };
          else {
            x = nodes[i].a.of;
            if (X.rows(x) * X.cols(x) > MANY) {
              whole = false;
              break;
            }
            a.from0 = { table: X.table(x) };
          }
        }
        a = JSON.parse(JSON.stringify(a));
        if (out.length && sameTyping(nodes[i - 1].a, nodes[i].a)) out[out.length - 1] = a;
        else out.push(a);
        AT.set(nodes[i], n + out.length);
      }
      return { keep: keep, acts: out, end: nodes[i - 1] || null, n: n + out.length, whole: whole };
    }
    function replay(parts, sheet) {
      var s = sheet, all = [], need = {}, held = {}, i = 0, ends = [], trail = [];
      parts.forEach(function(l, k) {
        l.forEach(function(a) {
          if (a.from0 && a.from0.at != null) need[a.from0.at] = 1;
          all.push([a, k]);
        });
      });
      if (need[0]) held[0] = s;
      var note = function(k) {
        var l = X.steps(s);
        ends[k] = { end: l[l.length - 1] || null, n: i };
      };
      return { ends: ends, parts: ends, trail: trail, sheet: function() {
        return s;
      }, more: function(ms) {
        for (var t = X.now(); i < all.length && X.now() - t < ms; ) {
          var a = all[i][0], k = all[i][1], f = a.from0, one = !a.j, bx;
          if (a.j) {
            a = Object.assign({}, a);
            delete a.j;
          }
          if (f) {
            a = Object.assign({}, a);
            delete a.from0;
            a.of = f.at != null ? held[f.at] || s : X.sheet(f.table);
          }
          var was = s;
          s = X.act(s, a);
          i++;
          bx = Array.isArray(a.box) ? a.box[0] : a.box;
          if (s !== was && (one || !trail.length)) {
            trail.push({ s: was, at: Array.isArray(a.at) && a.at.length === 2 ? a.at.slice() : bx && bx.r0 >= 0 && bx.c0 >= 0 ? [bx.r0, bx.c0] : null });
            if (trail.length > 50) trail.shift();
          }
          if (need[i]) held[i] = s;
          var l = X.steps(s), z = l[l.length - 1];
          if (z) AT.set(z, i);
          if (i === all.length || all[i][1] !== k) note(k);
        }
        return i >= all.length;
      } };
    }
    return { mark: mark, part: part, replay: replay };
  }

  // apps/bridge/src/carried/unsaved-sheet-typed-changes.ts
  var names = { cutUnsavedSheetTypedChanges: { typed: typed, typedChanges: typedChanges } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/unsaved-sheet-typed-changes.ts", "carried": ["cutUnsavedSheetTypedChanges"], "dropped": [], "where": [] });
})();
