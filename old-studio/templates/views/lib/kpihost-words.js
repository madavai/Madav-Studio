// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/kpihost-words.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/kpihost-words.ts
  function ownWords(o, day, word) {
    const W = /* @__PURE__ */ new Set();
    const put = (s) => {
      if (s != null && s !== "") W.add(String(s));
    };
    const lab = (l) => {
      put(l);
      put(word(l));
    };
    put(o.title);
    o.DIMS.forEach((d) => {
      lab(d.label);
      put(d.many);
      (o.names(d.key) || []).forEach((s) => put(s));
    });
    Object.keys(o.measures).forEach((k) => {
      const m = o.measures[k];
      if (k === "rows" && !m.things) return;
      lab(m.label);
      put(m.one);
      put(m.many);
    });
    if (day && !/^month$/i.test(day)) lab(day);
    return W;
  }

  // apps/bridge/src/carried/views/lib/kpihost-words.ts
  var names = { cutKpihostWords: { ownWords } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/kpihost-words.ts", "carried": ["cutKpihostWords"], "dropped": [], "where": [] });
})();
