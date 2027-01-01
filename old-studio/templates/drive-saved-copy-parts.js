// Made by tools/bridge.mjs from apps/bridge/src/carried/drive-saved-copy-parts.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-keeping/src/drive-saved-copy-parts.ts
  function savedCopy(ask) {
    var ONE = 4 * 1024 * 1024, QUIET = 3e3, SAFETY = 3e5, RETRY = 6e4, MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    function hash(v) {
      var t = String(v);
      var h = 2166136261;
      for (var i = 0; i < t.length; i++) {
        h ^= t.charCodeAt(i);
        h = Math.imul(h, 16777619) >>> 0;
      }
      return ("0000000" + h.toString(16)).slice(-8) + "-" + t.length.toString(36);
    }
    function partName(g, k) {
      return (g === "files" ? "file-" : "data-") + String(k).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) + "-" + hash(g + ":" + k).slice(0, 8) + ".json";
    }
    var GROUPS = ["datasets", "files"];
    function split(w) {
      if (!w || typeof w !== "object" || Array.isArray(w)) return null;
      var main = {}, parts = [];
      Object.keys(w).forEach(function(k) {
        main[k] = w[k];
      });
      GROUPS.forEach(function(g) {
        var src = w[g] && typeof w[g] === "object" && !Array.isArray(w[g]) ? w[g] : {}, refs = {};
        Object.keys(src).forEach(function(k) {
          var body = JSON.stringify(src[k]);
          if (body === void 0) return;
          var name = partName(g, k), h = hash(body);
          refs[k] = { part: name, hash: h };
          parts.push({ name: name, hash: h, body: body });
        });
        main[g] = refs;
      });
      return { main: main, parts: parts };
    }
    function join(main, bodies) {
      if (!main || typeof main !== "object" || Array.isArray(main)) return null;
      bodies = bodies && typeof bodies === "object" ? bodies : {};
      var w = {}, whole = true;
      Object.keys(main).forEach(function(k) {
        w[k] = main[k];
      });
      GROUPS.forEach(function(g) {
        var refs = main[g] && typeof main[g] === "object" && !Array.isArray(main[g]) ? main[g] : {}, out = {};
        Object.keys(refs).forEach(function(k) {
          var r = refs[k], t = r && typeof r.part === "string" ? bodies[r.part] : void 0;
          if (typeof t !== "string") {
            whole = false;
            return;
          }
          try {
            out[k] = JSON.parse(t);
          } catch (e) {
            whole = false;
          }
        });
        w[g] = out;
      });
      return whole ? w : null;
    }
    function plan(sp, sent) {
      sent = sent && typeof sent === "object" ? sent : {};
      var have = {}, put = ["main"], hashes = {};
      (sp && sp.parts || []).forEach(function(p) {
        have[p.name] = 1;
        hashes[p.name] = p.hash;
        if (sent[p.name] !== p.hash) put.push(p.name);
      });
      return { put: put, gone: Object.keys(sent).filter(function(n) {
        return n !== "main" && !have[n];
      }).sort(), hashes: hashes };
    }
    function due(o) {
      o = o || {};
      var now = +o.now || 0, first = +o.first || 0, last = +o.last || first;
      if (!first) return -1;
      var at2 = Math.min(last + QUIET, first + SAFETY);
      if (o.failed) at2 = Math.max(at2, +o.failed + RETRY);
      return Math.max(0, at2 - now);
    }
    function way(bytes) {
      var n = +bytes;
      return isFinite(n) && n >= 0 && n <= ONE ? "multipart" : "resumable";
    }
    function at(when, now) {
      var g = ask.given(when), t = typeof g === "number" ? g : ask.read(String(g || ""));
      if (!isFinite(t) || !t) return "";
      var d = ask.day(t), n = ask.day(now == null ? t : now), two = function(x) {
        return (x < 10 ? "0" : "") + x;
      }, hm = two(d.hour) + ":" + two(d.minute);
      return d.year === n.year && d.month === n.month && d.date === n.date ? hm : d.date + " " + MON[d.month] + ", " + hm;
    }
    function device(o) {
      o = o || {};
      var kind = o.coarse ? +o.short > 0 && +o.short < 600 ? "phone" : "tablet" : "computer";
      return { kind: kind, label: "a " + kind };
    }
    function newer(o) {
      o = o || {};
      var mine = o.mine || {}, there = o.there, seen = +ask.read(mine.seen || "") || +mine.seen || 0;
      if (!there || typeof there !== "object") return { act: "save", title: "", line: "", acts: [] };
      var when = typeof there.when === "number" ? there.when : ask.read(String(there.when || ""));
      if (!isFinite(when) || when <= seen || there.device && there.device === mine.device) return { act: "save", title: "", line: "", acts: [] };
      var who = ask.text(there.label, 40) || "another device";
      return { act: "ask", title: "A newer copy is in your drive", line: "Use the newer copy from " + who + ", saved " + at(when, o.now) + "?", acts: ["use", "keep"] };
    }
    function status(o) {
      o = o || {};
      var d = ask.text(o.drive, 40) || "your drive", t = at(o.when, o.now);
      var S = {
        off: ["", "", ""],
        saving: ["Saving\u2026", "", ""],
        saved: [t ? "Saved to " + d + ", " + t : "Saved to " + d, "ok", ""],
        waiting: [t ? "Saved to " + d + ", " + t : "Not saved yet", "", ""],
        offline: ["Not saved: offline", "bad", ""],
        again: ["Sign in to " + d + " again", "bad", "sign"],
        failed: ["Not saved: " + d + " could not be reached", "bad", "retry"],
        full: ["Not saved: " + d + " is full", "bad", ""],
        ask: ["A newer copy waits for your answer", "bad", "ask"]
      }[o.state] || ["", "", ""];
      return { text: S[0], tone: S[1], act: S[2] };
    }
    function keepOffer(o) {
      o = o || {};
      var d = (Array.isArray(o.drives) ? o.drives : []).filter(function(x) {
        return x && x.ready && x.way === "picker";
      })[0] || null;
      if (o.file || o.viewer) return { show: false, ready: false, drive: null, line: "" };
      if (!d) return { show: false, ready: false, drive: null, line: "" };
      if (o.hosted) return { show: true, ready: false, drive: d, line: "Works at the app's own web address, not inside this preview: open the app there to keep your work in " + d.name + "." };
      return { show: true, ready: true, drive: d, line: "Saved by itself into a folder of its own in your " + d.name + ", a few seconds after each change. Only the files the app makes are opened; nothing goes anywhere else." };
    }
    return { split: split, join: join, plan: plan, due: due, at: at, device: device, newer: newer, status: status, offer: keepOffer, hash: hash, quiet: QUIET, safety: SAFETY, way: way, limit: ONE };
  }

  // apps/bridge/src/carried/drive-saved-copy-parts.ts
  var names = { cutDriveSavedCopyParts: { savedCopy: savedCopy } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/drive-saved-copy-parts.ts", "carried": ["cutDriveSavedCopyParts"], "dropped": [], "where": [] });
})();
