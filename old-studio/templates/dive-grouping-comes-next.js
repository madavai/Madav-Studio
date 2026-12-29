// Made by tools/bridge.mjs from apps/bridge/src/carried/dive-grouping-comes-next.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/dive-grouping-comes-next.ts
  var KEEP = { columns: 1, bars: 1, pie: 1, ring: 1, treemap: 1, funnel: 1, pareto: 1, table: 1 };
  var TIME = { line: 1, area: 1, columns: 1 };
  var TOP = 20;
  var DEEP = 8;
  var STILL = ["tn", "hd", "sl", "what", "wa", "wb", "shows", "se", "pk", "co", "mo", "rc", "on", "fx", "memo", "sk", "bd", "lit", "tab", "at", "over", "zn", "hide", "win"];
  var isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  var copy = (v) => JSON.parse(JSON.stringify(v));
  var has = (l, k) => l[k];
  function txt(v, n) {
    return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 120);
  }
  function keys(A) {
    return (isObj(A) && Array.isArray(A.dims) ? A.dims : []).map((x) => Array.isArray(x) ? String(x[0]) : "").filter((k) => k && k !== "month");
  }
  function own(d) {
    return (isObj(d) && Array.isArray(d.dims) ? d.dims : []).map(String).filter((k) => k !== "month");
  }
  function hasMonths(A) {
    return isObj(A) && Array.isArray(A.months) && A.months.length > 1;
  }
  function start(d, A) {
    const o = own(d), ks = keys(A);
    if (o.length) return ks.length && ks.indexOf(o[0]) < 0 ? ks[0] : o[0];
    if (ks.length) return ks[0];
    return hasMonths(A) ? "month" : "";
  }
  function order(d, A, given) {
    const used = Array.isArray(given) ? given : [], ks = keys(A), o = own(d).filter((k) => ks.indexOf(k) >= 0);
    const out = o.concat(ks).filter((k, i, a) => used.indexOf(k) < 0 && a.indexOf(k) === i);
    if (hasMonths(A) && used.indexOf("month") < 0) out.push("month");
    if (used.indexOf("") < 0) out.push("");
    return out;
  }
  function apart(d) {
    return isObj(d) && !!d.ap && isObj(d.f) && Object.keys(d.f).length > 0;
  }
  function level(d, by, path, view) {
    const o = copy(d), v = { months: [], F: {} }, was = d;
    STILL.forEach((k) => {
      delete o[k];
    });
    if (isObj(view)) {
      const F = view.F;
      if (Array.isArray(view.months)) v.months = view.months.map(String);
      if (isObj(F)) Object.keys(F).forEach((k) => {
        const f2 = F[k];
        if (Array.isArray(f2)) v.F[k] = f2.map(String);
        else if (isObj(f2)) v.F[k] = copy(f2);
      });
    }
    const g = typeof by === "string" ? by : "";
    o.dims = g ? [g] : [];
    o.split = "";
    o.multi = "";
    o.drill = false;
    o.slice = "";
    o.trend = "";
    o.more = [];
    o.title = "";
    o.size = "w12";
    o.mode = "";
    o.rank = false;
    o.calc = "";
    o.form = g === "month" ? has(TIME, was.form) ? was.form : "line" : g ? has(KEEP, was.form) ? was.form : "bars" : "lines";
    o.top = g && g !== "month" ? TOP : 0;
    o.sort = g === "month" ? "name" : "value";
    o.hpx = g ? 420 : 0;
    const inF = apart(d), f = isObj(was.f) ? copy(was.f) : {};
    o.f = f;
    (Array.isArray(path) ? path : []).slice(0, DEEP).forEach((p) => {
      if (!isObj(p) || typeof p.k !== "string" || !p.k || p.n == null) return;
      const n = String(p.n);
      if (inF || f[p.k]) f[p.k] = [n];
      else if (p.k === "month") {
        v.months = [n];
        delete v.F.month;
      } else v.F[p.k] = [n];
    });
    return { d: o, view: v };
  }
  function trail(name, path) {
    return [txt(name, 80) || "The chart"].concat((Array.isArray(path) ? path : []).map((p) => txt(p && (p.s || p.n), 80)));
  }
  function said(g, more) {
    return g === "" ? "The finest level: every line behind the figure." : more ? "Click a mark to dive into it." : "Nothing deeper under this: it is the finest the data has.";
  }

  // apps/bridge/src/carried/dive-grouping-comes-next.ts
  var names = { cutDiveGroupingComesNext: { level, order, said, start, trail, txt } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/dive-grouping-comes-next.ts", "carried": ["cutDiveGroupingComesNext"], "dropped": [], "where": [] });
})();
