// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-fillmap-name-matched-country.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    var order2 = list.carried.slice().sort(function(a, b) {
      return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0);
    });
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

  // packages/ground-counting/src/fillmap-name-matched-country.ts
  var FILL_COUNT = 5;
  var FILL_ALSO = {
    CN: "chine|mainland china|pr china|p r china|prc",
    VA: "vatican|holy see|cite du vatican|ciudad del vaticano|vaticano|saint siege|santa sede",
    HK: "hong kong sar",
    BA: "bosnia|bosnie",
    TT: "trinidad",
    PS: "state of palestine",
    IE: "republic of ireland|eire",
    ZA: "rsa",
    SA: "ksa|arabia saudi",
    NZ: "nueva zelandia",
    GR: "el",
    GB: "uk|u k|britain|great britain|grande bretagne|gran bretana",
    KR: "korea|coree|corea|republic of korea",
    CZ: "republique tcheque",
    NL: "holland|hollande|holanda",
    TR: "turkiye",
    AE: "uae|eau|emirates",
    US: "ee uu|eeuu|e e u u|etats unis d amerique|u s a|u s",
    CD: "dr congo|drc|dem rep congo|rd congo|congo kinshasa",
    CG: "congo brazzaville",
    MM: "burma|birmanie|birmania",
    SZ: "swaziland",
    MK: "macedonia",
    CV: "cape verde|cabo verde",
    CI: "ivory coast",
    VN: "viet nam",
    IR: "iran|islamic republic of iran",
    SY: "syria",
    RU: "russia",
    TW: "taiwan"
  };
  function plainName(t) {
    t = String(t == null ? "" : t).toLowerCase();
    try {
      t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    } catch (e) {
    }
    return t.replace(/&/g, " and ").replace(/[\u2000-\u206f\u3000]/g, " ").replace(/[^a-z0-9\u00df-\uffff]+/g, " ").trim();
  }
  function fillReady(d) {
    var at = {}, two = {}, list = d.countries.map(function(c, i) {
      return { i: i, a2: c[0], a3: c[1], part: c[2], names: c.slice(3, 6), d: c[6], box: c[7].map(function(v) {
        return v / 10;
      }) };
    });
    function say(name, i, sure) {
      var k = plainName(name);
      if (!k) return;
      if (at[k] === void 0 || sure) {
        at[k] = i;
        if (sure) delete two[k];
      } else if (at[k] !== i) two[k] = 1;
    }
    d.countries.forEach(function(c, i) {
      c.slice(3, 6).concat(c[8] || []).forEach(function(n) {
        say(n, i);
      });
    });
    list.forEach(function(c) {
      if (c.a2) (FILL_ALSO[c.a2] || "").split("|").forEach(function(n) {
        say(n, c.i, true);
      });
    });
    list.forEach(function(c) {
      say(c.a3, c.i, true);
      say(c.a2, c.i, true);
    });
    return { list: list, parts: d.continents, find: function(name) {
      function one(k2) {
        return Object.prototype.hasOwnProperty.call(at, k2) && !two[k2] ? at[k2] : -1;
      }
      var k = plainName(name), i = one(k), s = String(name == null ? "" : name), c = s.lastIndexOf(",");
      if (i >= 0 || two[k]) return i;
      if (c > 0) i = one(plainName(s.slice(c + 1) + " " + s.slice(0, c)));
      return i >= 0 ? i : one(k.replace(/^(the|la|le|les|l|el|los|las) /, "").replace(/^st /, "saint "));
    } };
  }
  function fillOf(v) {
    v = v && typeof v === "object" ? v : {};
    return { at: v.at === "world" || /^[0-5]$/.test(String(v.at)) ? String(v.at) : "figs", st: v.st === "even" ? "even" : "" };
  }
  function fillClean(v) {
    var o = fillOf(v), out = {};
    if (o.at !== "figs") out.at = o.at;
    if (o.st) out.st = o.st;
    return Object.keys(out).length ? out : null;
  }
  function fillAsked(v) {
    return JSON.stringify(v || 0).indexOf('"form":"fmap"') >= 0;
  }
  function fillPlaced(rows, find, add, over) {
    var by = {}, on = [], lost = [];
    rows.forEach(function(r) {
      var i = find(r[1]), c;
      if (i < 0) {
        lost.push(r);
        return;
      }
      if (r[2] == null) return;
      c = by[i];
      if (!c) on.push(c = by[i] = { i: i, v: null, ks: [], names: [] });
      c.v = c.v === null ? r[2] : over ? null : add(c.v, r[2]);
      c.ks.push(r[0]);
      c.names.push(r[1]);
    });
    if (over) on.forEach(function(c) {
      if (c.ks.length > 1) c.v = add(c.ks);
    });
    return { on: on, lost: lost };
  }
  function fillSteps(values, even) {
    var s = values.slice().sort(function(a2, b2) {
      return a2 - b2;
    }), own = s.filter(function(v, i2) {
      return !i2 || v !== s[i2 - 1];
    }), out = [], i;
    if (!s.length) return out;
    if (own.length <= FILL_COUNT) return own.map(function(v) {
      return [v, v];
    });
    if (even) {
      var lo = s[0], w = (s[s.length - 1] - lo) / FILL_COUNT;
      for (i = 0; i < FILL_COUNT; i++) out.push([lo + w * i, i === FILL_COUNT - 1 ? s[s.length - 1] : lo + w * (i + 1)]);
      return out;
    }
    for (i = 0; i < FILL_COUNT; i++) {
      var a = own[Math.floor(own.length * i / FILL_COUNT)], b = own[Math.floor(own.length * (i + 1) / FILL_COUNT) - 1];
      out.push([a, b]);
    }
    return out;
  }
  function fillAt(st, v) {
    for (var i = st.length - 1; i > 0; i--) if (v >= st[i][0]) return i;
    return 0;
  }

  // apps/bridge/src/carried/views/lib/widgets-fillmap-name-matched-country.ts
  var names = {
    cutWidgetsFillmapNameMatchedCountry: { FILL_COUNT: FILL_COUNT, fillReady: fillReady, fillOf: fillOf, fillClean: fillClean, fillAsked: fillAsked, fillPlaced: fillPlaced, fillSteps: fillSteps, fillAt: fillAt }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-fillmap-name-matched-country.ts", "carried": ["cutWidgetsFillmapNameMatchedCountry"], "dropped": [], "where": [] });
})();
