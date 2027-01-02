// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/sheet-joined-source.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/sheet-joined-source.ts
  function asSaid(t) {
    return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim();
  }
  function sheetJoined(d, measures, ask) {
    var C = {};
    d.cols.forEach(function(n, i) {
      C[n] = i;
    });
    (d.links || []).forEach(function(l) {
      var o = ask.other(l.to);
      if (!o || C[l.a] == null || !d.dims[l.a] || !o.dims[l.b]) return;
      var bi = o.cols.indexOf(l.b), pl = function(v) {
        return Array.isArray(v) ? v[0] : v;
      }, wi = o.cols.indexOf("~n"), theirs = o.dims[l.b].map(asSaid), fa = (d.face || {})[l.a], fb = (o.face || {})[l.b], ai = C[l.a], tot = {};
      var names2 = d.dims[l.a].map(function(n) {
        var w = [asSaid(n)];
        if (fa === 1 || fb === 1) ask.meet(o.dims[l.b], n, fb, fa).forEach(function(i) {
          if (w.indexOf(theirs[i]) < 0) w.push(theirs[i]);
        });
        return w;
      });
      o.sums.concat(["rows"]).forEach(function(mk) {
        var mi = o.cols.indexOf(mk), w = tot[mk] = {}, mean = mk !== "rows" && (o.avg || []).indexOf(mk) >= 0, x = mean ? ask.hundred(o, mk) : 1;
        if (mean) o.rows.forEach(function(r) {
          var id = asSaid(o.dims[l.b][r[bi]]), v = r[mi];
          w[id] = ask.mean(w[id], Array.isArray(v) ? [v[0] * x, v[1]] : ask.value(v) === null ? null : v * x);
        });
        else o.rows.forEach(function(r) {
          var id = asSaid(o.dims[l.b][r[bi]]);
          w[id] = (w[id] || 0) + (mk === "rows" ? wi < 0 ? 1 : r[wi] : pl(r[mi]));
        });
        var label = (mk === "rows" ? "Rows" : o.labels[mk]) + " (" + o.title + ")";
        measures["j" + l.id + "_" + mk] = {
          label: label,
          ids: function(r) {
            return names2[r[ai]] || [void 0];
          },
          worth: function(id) {
            return w[id] || (mean ? null : 0);
          },
          avg: mean || void 0,
          pct: mean && ask.percent(o, mk) || void 0,
          one: ask.word(label),
          many: ask.word(label),
          span: "all of " + o.title,
          note: "Joined on " + d.labels[l.a],
          seen: function(id) {
            return Object.prototype.hasOwnProperty.call(tot.rows, id) ? tot.rows[id] : 0;
          },
          whole: function() {
            var n = 0;
            Object.keys(tot.rows).forEach(function(id) {
              n += tot.rows[id];
            });
            return n;
          },
          of: o.title
        };
      });
    });
  }

  // packages/ground-keeping/src/sheet-name-page-answers.ts
  function pageAnswersNamed(ask) {
    function markOf(b) {
      var r = b && b.rows, m = Array.isArray(r) ? ask.mark(r) : r && typeof r.v === "string" ? r.v : "";
      return /^[a-z0-9]{6,30}$/.test(m) ? m : "";
    }
    function linesOf(id, base, d, P) {
      var L = ask.ledger(), mark = markOf(base);
      if (!mark || !L || !L.print || !d || !Array.isArray(d.cols)) return null;
      var most = ask.part() || 1e5, dims = d.dims && typeof d.dims === "object" ? d.dims : {};
      var names2 = Object.keys(dims).sort().map(function(k) {
        var v = dims[k];
        return k + ":" + (Array.isArray(v) && v.length <= most ? L.once(v, "names", function() {
          return L.print([v]);
        }) : "");
      });
      var joins = (Array.isArray(base.links) ? base.links : []).map(function(l) {
        return [l, l && P && P.data ? markOf(P.data(l.to)) : ""];
      });
      return { id: "page-" + (base.of && base.of.id ? base.of.id : id), made: mark + "." + L.print(JSON.stringify([d.cols, d.sums || [], d.avg || [], d.month || "", base.kinds || null, base.calc || [], base.names || null, joins, names2].concat(base.look && base.look.mine ? [base.look.mine] : [], d.over ? [d.over] : []))) };
    }
    function ahead(id, P) {
      var K = ask.kept(), b = id && P ? P.data(id) : null, n = null;
      try {
        n = b && K && K.lines ? linesOf(id, b, ask.derive(b), P) : null;
      } catch (e) {
        n = null;
      }
      if (n) K.lines(n.id, n.made);
      return n ? n.id : "";
    }
    return { linesOf: linesOf, ahead: ahead };
  }

  // apps/bridge/src/carried/views/lib/sheet-joined-source.ts
  var names = { cutSheetJoinedSource: { sheetJoined: sheetJoined, pageAnswersNamed: pageAnswersNamed } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/sheet-joined-source.ts", "carried": ["cutSheetJoinedSource"], "dropped": [], "where": [] });
})();
