// Made by tools/bridge.mjs from apps/bridge/src/carried/datarules-check-result-said.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    const order = [...list.carried].sort((a, b) => a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0));
    hang: for (const name of order) {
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

  // packages/ground-words/src/datarules-check-result-said.ts
  function ways(o) {
    o = o || {};
    return { label: typeof o.label === "function" ? o.label : String, count: typeof o.count === "function" ? o.count : String, figure: typeof o.figure === "function" ? o.figure : (_, v) => String(v) };
  }
  function checkSaid(c, o) {
    const w = ways(o), L = w.label(c.col);
    return c.kind === "given" ? L + " is never empty" : c.kind === "unique" ? L + " has no value twice" : c.kind === "list" ? c.list.length === 1 ? L + " is always " + c.list[0] : L + " is one of " + w.count(c.list.length) + " values" : c.kind === "between" ? c.min === c.max ? L + " is " + w.figure(c.col, c.min) : L + " is between " + w.figure(c.col, c.min) + " and " + w.figure(c.col, c.max) : c.kind === "pattern" ? L + " looks like " + c.like : L + " is a date";
  }
  function checkFound(x, o) {
    const n2 = x && x.n > 0 ? x.n : 0;
    return n2 ? ways(o).count(n2) + (n2 === 1 ? " row" : " rows") : "";
  }
  function checksHead(h, o) {
    if (!h || !(h.pass + h.found)) return "";
    return h.found ? ways(o).count(h.found) + (h.found === 1 ? " check found something" : " checks found something") : "All checks pass";
  }

  // apps/bridge/src/carried/datarules-check-result-said.ts
  var names = { cutDatarulesCheckResultSaid: { checkSaid, checkFound, checksHead } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/datarules-check-result-said.ts", "carried": ["cutDatarulesCheckResultSaid"], "dropped": [], "where": [] });
})();
