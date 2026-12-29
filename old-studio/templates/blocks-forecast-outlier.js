// Made by tools/bridge.mjs from apps/bridge/src/carried/blocks-forecast-outlier.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/blocks-forecast-outlier.ts
  function zs(a) {
    const m = a.reduce((s, x) => s + x, 0) / Math.max(1, a.length), sd = Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / Math.max(1, a.length));
    return a.map((x) => sd ? (x - m) / sd : 0);
  }
  function apart(P) {
    if (!P || P.list.length < 3) return -1;
    const zx = zs(P.list.map((p) => p.x)), zy = zs(P.list.map((p) => p.y));
    let best = -1, d0 = -1;
    P.list.forEach((_, i) => {
      const d = zx[i] * zx[i] + zy[i] * zy[i];
      if (d > d0 + 1e-9) {
        d0 = d;
        best = i;
      }
    });
    return d0 > 0 ? best : -1;
  }
  function median(a) {
    const b = a.slice().sort((x, y) => x - y), n = b.length;
    return n ? n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2 : 0;
  }
  function quads(P) {
    return { x: median(P.list.map((p) => p.x)), y: median(P.list.map((p) => p.y)) };
  }
  function civil(y, m, d) {
    y += Math.floor((m - 1) / 12);
    m = ((m - 1) % 12 + 12) % 12 + 1;
    if (m <= 2) y--;
    const era = Math.floor(y / 400), yoe = y - era * 400, mp = (m + 9) % 12, doy = Math.floor((153 * mp + 2) / 5) + d - 1;
    return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  }

  // apps/bridge/src/carried/blocks-forecast-outlier.ts
  var names = { cutBlocksForecastOutlier: { apart, civil, quads } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/blocks-forecast-outlier.ts", "carried": ["cutBlocksForecastOutlier"], "dropped": [], "where": [] });
})();
