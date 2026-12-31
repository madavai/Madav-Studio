// Made by tools/bridge.mjs from apps/bridge/src/carried/dyes-colour-name-shade.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/dyes-colour-name-shade.ts
  var BASE = /* @__PURE__ */ Object.freeze([
    /* @__PURE__ */ Object.freeze([12, "red"]),
    /* @__PURE__ */ Object.freeze([42, "orange"]),
    /* @__PURE__ */ Object.freeze([68, "yellow"]),
    /* @__PURE__ */ Object.freeze([165, "green"]),
    /* @__PURE__ */ Object.freeze([258, "blue"]),
    /* @__PURE__ */ Object.freeze([300, "purple"]),
    /* @__PURE__ */ Object.freeze([342, "pink"]),
    /* @__PURE__ */ Object.freeze([361, "red"])
  ]);
  function colourCalled(hex) {
    var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex || ""));
    if (!m) return "this colour";
    var r = parseInt(m[1], 16) / 255, g = parseInt(m[2], 16) / 255, b = parseInt(m[3], 16) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    if (l > 0.97) return "white";
    if (l < 0.07 || l < 0.15 && s < 0.5) return "black";
    if (s < 0.12) return l > 0.75 ? "light grey" : l < 0.35 ? "dark grey" : "grey";
    var h = (mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
    var n2 = BASE.filter(function(x) {
      return h < x[0];
    })[0][1];
    if (n2 === "orange" && l < 0.4) return "brown";
    return (l > 0.78 ? "light " : l < 0.28 ? "dark " : "") + n2;
  }

  // apps/bridge/src/carried/dyes-colour-name-shade.ts
  var names = { cutDyesColourNameShade: { colourCalled: colourCalled } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/dyes-colour-name-shade.ts", "carried": ["cutDyesColourNameShade"], "dropped": [], "where": [] });
})();
