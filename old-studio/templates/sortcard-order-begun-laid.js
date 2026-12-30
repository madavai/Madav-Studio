// Made by tools/bridge.mjs from apps/bridge/src/carried/sortcard-order-begun-laid.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/sortcard-order-begun-laid.ts
  var RUNS = [
    ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
    ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"],
    ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"],
    ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"],
    ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
    ["lunes", "martes", "mi\xE9rcoles", "jueves", "viernes", "s\xE1bado", "domingo"],
    ["janvier", "f\xE9vrier", "mars", "avril", "mai", "juin", "juillet", "ao\xFBt", "septembre", "octobre", "novembre", "d\xE9cembre"],
    ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
  ];
  function orderBegin(names2, P) {
    var l = Array.from(new Set((names2 || []).map(String))).filter(function(t) {
      return P.filters.bare(t) !== "";
    }), low = function(t) {
      return t.trim().toLowerCase().replace(/\.$/, "");
    }, run = RUNS.filter(function(r) {
      return l.length > 1 && l.every(function(t) {
        return r.indexOf(low(t)) >= 0;
      });
    })[0];
    if (run) return l.sort(function(a, b) {
      return run.indexOf(low(a)) - run.indexOf(low(b));
    });
    var M = P.names.places([], l);
    return l.sort(function(a, b) {
      return M.get(a) - M.get(b);
    });
  }
  function orderLaid(own, now, P) {
    var l = orderBegin(now, P), has = new Set(l), had = new Set(own || []);
    return { list: (own || []).filter(function(t) {
      return has.has(t);
    }).concat(l.filter(function(t) {
      return !had.has(t);
    })), fresh: l.filter(function(t) {
      return !had.has(t);
    }) };
  }
  function orderKept(list, own) {
    var out = list.slice(), has = new Set(list), last = "";
    (own || []).forEach(function(t) {
      if (!has.has(t)) {
        out.splice(last === "" ? 0 : out.indexOf(last) + 1, 0, t);
        has.add(t);
      }
      last = t;
    });
    return out;
  }

  // apps/bridge/src/carried/sortcard-order-begun-laid.ts
  var names = { cutSortcardOrderBegunLaid: { orderBegin, orderLaid, orderKept } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sortcard-order-begun-laid.ts", "carried": ["cutSortcardOrderBegunLaid"], "dropped": [], "where": [] });
})();
