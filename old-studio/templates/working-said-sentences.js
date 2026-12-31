// Made by tools/bridge.mjs from apps/bridge/src/carried/working-said-sentences.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/working-said-sentences.ts
  var WORK_HOW = ["sum", "avg", "count", "ratio", "is"];
  function isObj(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }
  function clean(s, n2) {
    return String(s == null ? "" : s).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n2 || 120);
  }
  function fill(fr, vals) {
    return String(fr || "").replace(/\{(\w+)\}/g, (_, k) => vals[k] != null ? String(vals[k]) : "");
  }
  function workRows(count2, lang) {
    const n2 = Math.max(0, Math.round(+count2 || 0)), sep = lang === "fr" ? "\u202F" : lang === "es" ? "." : ",";
    return String(n2).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  }
  function workSay(working, ways) {
    const w = isObj(working) ? working : {}, o = ways || {};
    const F = isObj(o.frames) ? o.frames : {}, lang = o.lang || "en";
    const how = WORK_HOW.indexOf(w.how) >= 0 ? w.how : "sum", n2 = Math.max(0, Math.round(+w.n || 0));
    const vals = {
      v: clean(w.v, 40),
      m: clean(w.m, 80),
      rows: n2 === 1 ? fill(F.workRow, {}) : fill(F.workRows, { n: workRows(n2, lang) }),
      file: clean(w.file, 80),
      when: clean(w.when, 60)
    };
    let lines = [fill(F["work" + how.charAt(0).toUpperCase() + how.slice(1)], vals)];
    if (vals.file) lines.push(fill(vals.when ? F.workFrom : F.workFrom0, vals));
    const fs = (Array.isArray(w.f) ? w.f : []).map((x) => clean(x, 80)).filter(Boolean).slice(0, 6);
    lines.push(fs.length ? fill(w.own ? F.workOwn : F.workF, { f: fs.join(" \xB7 ") }) : fill(F.workF0, {}));
    lines = lines.filter(Boolean);
    return { head: vals.m || vals.v, lines, text: lines.join(" ") };
  }

  // apps/bridge/src/carried/working-said-sentences.ts
  var names = { cutWorkingSaidSentences: { WORK_HOW, workRows, workSay } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/working-said-sentences.ts", "carried": ["cutWorkingSaidSentences"], "dropped": [], "where": [] });
})();
