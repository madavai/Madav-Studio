// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-beside-figures-several-measures.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(() => {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = (x) => (typeof x === "object" || typeof x === "function") && x !== null;
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error(`The bridge (${list.from}): the old shared name is not there.`);
    for (const name of Object.keys(offered)) {
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error(`The bridge (${list.from}): "${name}" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.`);
      }
    }
    const order2 = [...list.carried].sort((a, b) => a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0));
    hang: for (const name of order2) {
      if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
        throw new Error(`The bridge (${list.from}): "${name}" is still asked for by an old script, and the moved part does not offer it.`);
      }
      const steps = name.split(".");
      const last = steps.pop();
      let holder = shared;
      for (const [i, step] of steps.entries()) {
        const next = holder[step];
        if (!isHolder(next) && list.where.includes(name)) continue hang;
        if (!isHolder(next)) {
          throw new Error(`The bridge (${list.from}): "${name}" cannot be hung, because "${steps.slice(0, i + 1).join(".")}" is not there yet. What offers it must stand earlier in the page.`);
        }
        holder = next;
      }
      holder[last] = offered[name];
    }
  }

  // packages/ground-counting/src/beside-figures-several-measures.ts
  var BESIDE_FORMS = { columns: 1, bars: 1, line: 1, area: 1, radar: 1 };
  var BESIDE_MORE = 2;
  function besideOn(d) {
    return !!(d && BESIDE_FORMS[d.form] && Array.isArray(d.xm) && d.xm.length && !d.split);
  }
  function besideKeep(list, m, has) {
    return (Array.isArray(list) ? list : []).map(String).filter(function(k, i, a) {
      return k !== m && has(k) && a.indexOf(k) === i;
    }).slice(0, BESIDE_MORE);
  }
  function besideCube(q, L, named) {
    var o = {}, all = [{ m: q.m, v1: q.v1 }].concat(L);
    Object.keys(q).forEach(function(k) {
      o[k] = q[k];
    });
    o.keys2 = [];
    o.cell = {};
    o.ms = {};
    var NAMES = {};
    named(NAMES);
    all.forEach(function(x, i) {
      var k = "=" + i;
      o.keys2.push(k);
      o.ms[k] = x.m;
      NAMES[k] = x.m.label;
      q.keys1.forEach(function(a) {
        if (x.v1[a] !== void 0) o.cell[a + "|" + k] = x.v1[a];
      });
    });
    return o;
  }
  function besideYears(q, all, m) {
    var o = {};
    Object.keys(q).forEach(function(k) {
      o[k] = q[k];
    });
    if (all.length) o.keys1 = all.concat(q.keys1.filter(function(k) {
      return all.indexOf(k) < 0;
    }));
    o.ms = {};
    q.keys2.forEach(function(b) {
      o.ms[b] = m;
    });
    return o;
  }
  function besideRest(q) {
    if (q.keys1.indexOf("~") < 0) return null;
    var t = {};
    q.keys1.forEach(function(k) {
      t[k] = 1;
    });
    return function(k) {
      return t[k] ? k : "~";
    };
  }

  // apps/bridge/src/carried/views/lib/widgets-beside-figures-several-measures.ts
  var names = {
    cutWidgetsBesideFiguresSeveralMeasures: { BESIDE_FORMS, BESIDE_MORE, besideOn, besideKeep, besideCube, besideYears, besideRest }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-beside-figures-several-measures.ts", "carried": ["cutWidgetsBesideFiguresSeveralMeasures"], "dropped": [], "where": [] });
})();
