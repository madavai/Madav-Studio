// Made by tools/bridge.mjs from apps/bridge/src/carried/pivot-said-sentences.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/pivot-said-sentences.ts
  function pivotNotes(pv, W) {
    const out = [];
    if (pv.cut && W.folded(false, pv.r.length - 1)) out.push("the " + pv.cut + " largest of " + W.was(false, pv.r.length - 1) + ", the rest together");
    pv.r.forEach((e, d) => {
      if (e.top && W.folded(false, d)) out.push((d ? "the " + e.top + " largest of each group" : "the " + e.top + " largest of " + W.was(false, d)) + (e.rest === 0 ? ", the rest not shown" : ", the rest together"));
    });
    return out;
  }
  function pivotValue(x, label, low, as) {
    if (x.uname) return x.uname;
    const ag = x.k ? x.ag || "count" : x.ag || "";
    const base = ag === "avg" ? "Average " + low(label) : ag === "count" ? "Count of " + low(label) : ag === "diff" ? "Different " + low(label) : ag === "min" ? "Smallest " + low(label) : ag === "max" ? "Largest " + low(label) : ag === "med" ? "Middle " + low(label) : ag === "sd" ? "Spread of " + low(label) : label;
    return x.as ? base + ", " + low(as) : base;
  }
  function pivotField(e, label, step, low) {
    return label + (step && step.toLowerCase() !== String(label).toLowerCase() ? ", " + low(step) : "") + (e.w ? ", in steps of " + e.w : "");
  }
  function pivotSays(pv, N) {
    let out = [];
    const put = (t, b) => {
      out.push(b ? [t, 1] : [t]);
    };
    const join = (list, name, sep) => {
      list.forEach((e, i) => {
        if (i) put(sep);
        put(name(e), true);
      });
    };
    if (!pv.v.length) put("Nothing to work out yet");
    else {
      put("Shows ");
      join(pv.v, N.value, " and ");
    }
    if (pv.r.length) {
      put(" for each ");
      join(pv.r, N.field, ", then ");
    }
    if (pv.c.length) {
      put(", across ");
      join(pv.c, N.field, ", then ");
    }
    out = out.concat(pivotNarrows(pv, N));
    put(".");
    return out;
  }
  function pivotNarrows(pv, N) {
    const out = [], put = (t, b) => {
      out.push(b ? [t, 1] : [t]);
    };
    const only = pv.f.concat(pv.r, pv.c).map((e) => N.only ? N.only(e) : "").filter(Boolean);
    if (only.length) {
      put(", only ");
      only.forEach((t, i) => {
        if (i) put(" and ");
        put(t, true);
      });
    }
    pv.r.concat(pv.c).forEach((e) => {
      if (e.top && (!N.cuts || N.cuts(e))) {
        put(", keeping ");
        put(N.words ? N.words("the " + e.top + " largest") : "the " + e.top + " largest", true);
        put(" of ");
        put(N.field(e), true);
      }
      if (e.min != null) {
        put(", keeping ");
        put(N.field(e), true);
        put(" of at least ");
        put(N.num ? N.num(e.min) : String(e.min), true);
      }
    });
    (N.own ? N.own() : []).forEach((t) => {
      put(", where ");
      put(t, true);
    });
    return out;
  }

  // apps/bridge/src/carried/pivot-said-sentences.ts
  var names = { cutPivotSaidSentences: { pivotNotes, pivotValue, pivotField, pivotSays, pivotNarrows } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/pivot-said-sentences.ts", "carried": ["cutPivotSaidSentences"], "dropped": [], "where": [] });
})();
