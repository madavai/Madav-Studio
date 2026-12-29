// Made by tools/bridge.mjs from apps/bridge/src/carried/exact.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-figures/src/exact.ts
  var S = 1e4;
  var MAX = 9007199254740991;
  function units(x) {
    if (typeof x !== "number" || !isFinite(x)) return null;
    const n2 = Math.round(x * S);
    return n2 / S === x && Math.abs(n2) <= MAX ? n2 : null;
  }
  function whole(v) {
    const n2 = Math.round(Math.abs(v));
    return v < 0 && n2 ? -n2 : n2;
  }
  function plain(v) {
    let a = Math.abs(v), t;
    if (a >= 1 && a < 1e3) {
      t = a < 100 ? 100 : 10;
      const n2 = units(a);
      a = Math.round(n2 === null ? a * t : n2 * t / S) / t;
      if (a % 1) return (v < 0 ? "-" : "") + a;
    }
    if (!(a > 0 && a < 1)) return (v < 0 ? "-" : "") + String(Math.round(a)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    t = a.toFixed(4);
    if (!+t) t = a.toFixed(Math.min(20, Math.ceil(-Math.log(a) / Math.LN10)));
    t = t.replace(/\.?0+$/, "") || "0";
    return (v < 0 && t !== "0" ? "-" : "") + t;
  }
  function pct(v) {
    const a = Math.abs(v);
    let t = a >= 10 || !a ? String(Math.round(a)) : a.toFixed(1);
    if (a && !+t) t = plain(+a.toPrecision(1));
    return (v < 0 && +t ? "-" : "") + t + "%";
  }
  function cell(v) {
    return v == null ? "" : Math.abs(v) < 1 ? +plain(v) : Math.round(v * 100) / 100;
  }
  function parts(a, dec) {
    const t = a.toFixed(dec).split(".");
    t[0] = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return t.join(".");
  }
  function shape(v, o) {
    if (v == null || isNaN(v)) return "\u2013";
    const nf = o.nf || "", dec = o.dec === "" || o.dec == null ? null : +o.dec, a = Math.abs(v);
    if (nf === "acc" && !a) return "\u2013";
    const cur = nf === "cur" || nf === "acc" || nf !== "num" && o.money ? o.cur || "" : "", tail = nf === "cur" || nf === "acc" ? "" : o.tail || "";
    const t = nf === "k" ? parts(a / 1e3, dec == null ? 1 : dec) + "K" : nf === "mil" ? parts(a / 1e6, dec == null ? 2 : dec) + "M" : dec == null ? plain(a) : parts(a, dec);
    return nf === "acc" ? v < 0 ? "(" + cur + t + ")" : cur + t : (v < 0 ? "-" : "") + cur + t + tail;
  }
  function word(given) {
    const name = String(given == null ? "" : given);
    return /^[A-Z][^A-Z]*$/.test(name) ? name.charAt(0).toLowerCase() + name.slice(1) : name;
  }
  var exact = { shape, plain, cell, pct, word, whole };

  // apps/bridge/src/carried/exact.ts
  var names = { exact };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/exact.ts", "carried": ["exact"], "dropped": [], "where": [] });
})();
