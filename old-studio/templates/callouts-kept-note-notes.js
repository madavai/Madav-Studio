// Made by tools/bridge.mjs from apps/bridge/src/carried/callouts-kept-note-notes.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-values/src/callouts-kept-note-notes.ts
  function notesKept(ask) {
    var LIM = { n: 6, t: 80, w: 168, gap: 8 };
    function words(t) {
      if (typeof t !== "string") return "";
      var lines = t.replace(/\r\n?/g, "\n").split("\n").map(function(l) {
        return l.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim();
      }).filter(Boolean).slice(0, 2);
      return lines.join("\n").slice(0, LIM.t);
    }
    function clean(co) {
      if (!Array.isArray(co)) return null;
      var out = [], seen = {};
      co.forEach(function(c) {
        if (out.length >= LIM.n || !c || typeof c !== "object") return;
        var p = ask.name(c.p), t = words(c.t);
        if (!p || !t || seen[p]) return;
        seen[p] = 1;
        out.push({ p: p, t: t });
      });
      return out.length ? out : null;
    }
    function ways(co, have) {
      var H = {};
      (Array.isArray(have) ? have : []).forEach(function(h) {
        var n = ask.name(h);
        if (n) H[n] = 1;
      });
      var on = [], hid = 0;
      (clean(co) || []).forEach(function(c, i) {
        if (H[c.p]) on.push({ p: c.p, t: c.t, i: i });
        else hid++;
      });
      return { on: on, hid: hid };
    }
    return { LIM: LIM, clean: clean, ways: ways };
  }

  // apps/bridge/src/carried/callouts-kept-note-notes.ts
  var names = { cutCalloutsKeptNoteNotes: { notesKept: notesKept } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/callouts-kept-note-notes.ts", "carried": ["cutCalloutsKeptNoteNotes"], "dropped": [], "where": [] });
})();
