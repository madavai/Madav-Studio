// Made by tools/bridge.mjs from apps/bridge/src/carried/shell-keeping-rules.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-keeping/src/settings-kept-record-counts.ts
  function countsAsChange(f, ask) {
    return function() {
      var r = f.apply(ask.home(), arguments);
      if (r && r.then) r.then(ask.told(), function() {
      });
      return r;
    };
  }

  // packages/ground-keeping/src/views-answers-kept-between.ts
  function printOf(t) {
    var h1 = 3735928559, h2 = 1103547991, i, c;
    for (i = 0; i < t.length; i++) {
      c = t.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
    h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
    return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36) + "-" + t.length.toString(36);
  }
  function answersKept(ask) {
    var CODEP = null;
    function codePrint() {
      if (CODEP == null) {
        var t = "";
        ["view-lib-kpi", "shell-exact"].forEach(function(id) {
          var e = ask.text(id);
          if (e != null) t += e + "";
        });
        CODEP = t ? printOf(t) : "0";
      }
      return CODEP;
    }
    var DBN = "portal.answers", ST = "a", recs = {}, dirty = {}, timer = null, MOST = 300;
    function db(mode, fn) {
      return ask.open(DBN, [ST]).then(function(o) {
        var d = o.d;
        return new Promise(function(ok, no) {
          var t = d.transaction(ST, mode), r = fn(t.objectStore(ST));
          t.oncomplete = function() {
            d.close();
            ok(r && r.result);
          };
          t.onerror = t.onabort = function() {
            d.close();
            no(t.error);
          };
        }).then(null, function(e) {
          try {
            d.close();
          } catch (x) {
          }
          throw e;
        });
      });
    }
    function big(v) {
      var n = 0;
      if (v && typeof v === "object") ["v1", "v2", "cell"].forEach(function(k) {
        if (v[k] && typeof v[k] === "object") n += Object.keys(v[k]).length;
      });
      return n > 6e3;
    }
    function rootOf(name) {
      var i = name.indexOf("|");
      return i < 0 ? name : name.slice(0, i);
    }
    function recOf(name) {
      var root = rootOf(name);
      for (var id in recs) if (recs[id].root === root) return recs[id];
      return null;
    }
    function save() {
      timer = null;
      Object.keys(dirty).forEach(function(id) {
        var r = recs[id];
        delete dirty[id];
        if (!r) return;
        var o = {};
        r.map.forEach(function(v, k) {
          o[k] = v;
        });
        db("readwrite", function(s) {
          return s.put({ root: r.root, a: o }, id);
        }).then(null, function() {
        });
      });
    }
    var K = {
      load: function(id, root) {
        var r = recs[id] = { root: root, map: /* @__PURE__ */ new Map(), ready: false };
        db("readonly", function(s) {
          return s.get(id);
        }).then(function(got) {
          if (recs[id] !== r) return;
          if (got && got.root === root && got.a && typeof got.a === "object") Object.keys(got.a).forEach(function(k) {
            if (!r.map.has(k)) r.map.set(k, got.a[k]);
          });
          r.ready = true;
        }, function() {
          r.ready = true;
        });
      },
      get: function(name, sig) {
        var r = recOf(name);
        if (!r || !r.ready) return void 0;
        var v = r.map.get(name + "" + sig);
        return v === void 0 ? void 0 : v;
      },
      put: function(name, sig, v) {
        var r = recOf(name);
        if (!r || r.map.size >= MOST || big(v)) return;
        var k = name + "" + sig;
        if (r.map.has(k)) return;
        r.map.set(k, v);
        for (var id in recs) if (recs[id] === r) dirty[id] = 1;
        if (!timer) timer = ask.later(save, 1500);
      },
      // for the check alone: whether the block's kept answers have been read, and how many it holds
      state: function(id) {
        var r = recs[id];
        return r ? { ready: r.ready, n: r.map.size } : null;
      },
      // ---- a file's lines named: a dashboard made from a file reads no block of the page whose text could be printed, so who makes its lines says what they were made of (`made`: the mark the store gave
      // the writing of its rows and a print of its columns and names), and its answers are kept by the rule above: one record under `id`, the name of its lines in it, replaced when the name is another
      // (a newer file, a row changed, a column added, a new version of the app). `list`: its list of every line, named; without one the record is only read ahead, while the rows themselves are still
      // being read. -> the name, or "" where there is none
      lines: function(id, made, list) {
        if (!/^[\w-]{1,60}$/.test(String(id)) || !/^[\w.-]{1,200}$/.test(String(made)) || !ask.named()) return "";
        var root = id + ":" + made + ":" + codePrint();
        if (Array.isArray(list)) ask.name(list, root);
        if (!recs[id] || recs[id].root !== root) K.load(id, root);
        if (!swept) {
          swept = true;
          ask.later(sweep, 8e3);
        }
        return root;
      }
    };
    var swept = false;
    function sweep() {
      var live = {};
      try {
        ask.pages().forEach(function(p) {
          live["page-" + p.id] = 1;
        });
      } catch (e) {
        return;
      }
      db("readwrite", function(s) {
        var q = s.getAllKeys();
        q.onsuccess = function() {
          (q.result || []).forEach(function(k) {
            if (k !== RDK && !live[k] && !recs[k]) s["delete"](k);
          });
        };
        return q;
      }).then(null, function() {
      });
    }
    var RDK = "last-readings", RD = { p: {}, ready: false, dirty: false, t: null }, RDMOST = 200;
    function rdOne(o) {
      if (!o || typeof o !== "object") return null;
      var rem = typeof o.rem === "string" && /^[\w-]{1,60}$/.test(o.rem) ? o.rem : "";
      return rem ? { rem: rem } : null;
    }
    function rdSave() {
      RD.t = null;
      if (!RD.dirty) return;
      RD.dirty = false;
      var p = RD.p;
      db("readwrite", function(s) {
        return s.put({ p: p }, RDK);
      }).then(null, function() {
      });
    }
    db("readonly", function(s) {
      return s.get(RDK);
    }).then(function(got) {
      var p = got && got.p && typeof got.p === "object" ? got.p : {};
      Object.keys(p).slice(-RDMOST).forEach(function(k) {
        var c = /^[\w-]{1,60}$/.test(k) ? rdOne(p[k]) : null;
        if (c && !RD.p[k]) RD.p[k] = c;
      });
      RD.ready = true;
      if (RD.dirty && !RD.t) RD.t = ask.later(rdSave, 1500);
    }, function() {
      RD.ready = true;
    });
    K.reading = function(view) {
      return RD.p[view] || null;
    };
    K.read = function(view, rec) {
      if (!/^[\w-]{1,60}$/.test(String(view))) return;
      var c = rdOne(rec), was = RD.p[view] || null;
      if (JSON.stringify(c) === JSON.stringify(was)) return;
      delete RD.p[view];
      if (c) RD.p[view] = c;
      var ks = Object.keys(RD.p);
      if (ks.length > RDMOST) ks.slice(0, ks.length - RDMOST).forEach(function(k) {
        delete RD.p[k];
      });
      RD.dirty = true;
      if (RD.ready && !RD.t) RD.t = ask.later(rdSave, 1500);
    };
    K.readState = function() {
      return { ready: RD.ready, n: Object.keys(RD.p).length };
    };
    return K;
  }

  // apps/bridge/src/carried/shell-keeping-rules.ts
  var names = { cutShellKeepingRules: { answersKept: answersKept, countsAsChange: countsAsChange } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/shell-keeping-rules.ts", "carried": ["cutShellKeepingRules"], "dropped": [], "where": [] });
})();
