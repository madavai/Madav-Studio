// Made by tools/bridge.mjs from apps/bridge/src/carried/working-said-sentences.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/working-said-sentences.ts
  var WORK_HOW = ["sum", "avg", "count", "ratio", "is"];
  function isObj(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }
  function clean(s, n2) {
    return String(s == null ? "" : s).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n2 || 120);
  }
  function fill(fr, vals) {
    return String(fr || "").replace(/\{(\w+)\}/g, function(_, k) {
      return vals[k] != null ? String(vals[k]) : "";
    });
  }
  function workRows(count2, lang) {
    var n2 = Math.max(0, Math.round(+count2 || 0)), sep = lang === "fr" ? "\u202F" : lang === "es" ? "." : ",";
    return String(n2).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  }
  function workSay(working, ways) {
    var w = isObj(working) ? working : {}, o = ways || {};
    var F = isObj(o.frames) ? o.frames : {}, lang = o.lang || "en";
    var how = WORK_HOW.indexOf(w.how) >= 0 ? w.how : "sum", n2 = Math.max(0, Math.round(+w.n || 0));
    var vals = {
      v: clean(w.v, 40),
      m: clean(w.m, 80),
      rows: n2 === 1 ? fill(F.workRow, {}) : fill(F.workRows, { n: workRows(n2, lang) }),
      file: clean(w.file, 80),
      when: clean(w.when, 60)
    };
    var lines = [fill(F["work" + how.charAt(0).toUpperCase() + how.slice(1)], vals)];
    if (vals.file) lines.push(fill(vals.when ? F.workFrom : F.workFrom0, vals));
    var fs = (Array.isArray(w.f) ? w.f : []).map(function(x) {
      return clean(x, 80);
    }).filter(Boolean).slice(0, 6);
    lines.push(fs.length ? fill(w.own ? F.workOwn : F.workF, { f: fs.join(" \xB7 ") }) : fill(F.workF0, {}));
    lines = lines.filter(Boolean);
    return { head: vals.m || vals.v, lines: lines, text: lines.join(" ") };
  }

  // apps/bridge/src/carried/working-said-sentences.ts
  var names = { cutWorkingSaidSentences: { WORK_HOW: WORK_HOW, workRows: workRows, workSay: workSay } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/working-said-sentences.ts", "carried": ["cutWorkingSaidSentences"], "dropped": [], "where": [] });
})();
