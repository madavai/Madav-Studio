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

  // apps/bridge/src/carried/keeping-app-alone.ts
  var names = { cutKeepingAppAlone: { talkKept: talkKept, basketKept: basketKept, ownIcons: ownIcons, ideasLookedAt: ideasLookedAt } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/keeping-app-alone.ts", "carried": ["cutKeepingAppAlone"], "dropped": [], "where": [] });
})();
