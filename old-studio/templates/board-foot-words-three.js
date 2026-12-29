// Made by tools/bridge.mjs from apps/bridge/src/carried/board-foot-words-three.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/board-foot-words-three.ts
  var num = (v) => typeof v === "number" && isFinite(v) ? v : 0;
  var W = {
    en: { now: "Now", aft: "after the board", on: "Decided on", not: "Not decided" },
    fr: { now: "Maintenant", aft: "apr\xE8s le tableau", on: "D\xE9cid\xE9 le", not: "Pas d\xE9cid\xE9" },
    es: { now: "Ahora", aft: "tras el tablero", on: "Decidido el", not: "Sin decidir" }
  };
  function boardSays(f, o) {
    o = o || {};
    const w = W[o.lang] || W.en, fmt = typeof o.fmt === "function" ? o.fmt : (v) => String(Math.round(v)), ch = num(f && f.after) - num(f && f.now);
    return w.now + " " + fmt(num(f && f.now)) + " \xB7 " + w.aft + " " + fmt(num(f && f.after)) + ", " + (ch > 0 ? "+" : ch < 0 ? "\u2212" : "") + fmt(Math.abs(ch)) + " \xB7 " + (o.at ? w.on + " " + o.at : w.not);
  }

  // apps/bridge/src/carried/board-foot-words-three.ts
  var names = { cutBoardFootWordsThree: { boardSays } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/board-foot-words-three.ts", "carried": ["cutBoardFootWordsThree"], "dropped": [], "where": [] });
})();
