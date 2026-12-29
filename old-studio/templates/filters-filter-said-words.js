// Made by tools/bridge.mjs from apps/bridge/src/carried/filters-filter-said-words.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/filters-filter-said-words.ts
  var MON = /^\d{4}-(0[1-9]|1[0-2])$/;
  var figure = (v) => v.min !== void 0 || v.max !== void 0 || !!v.most || !!v.over;
  var filterGone = (n2) => n2 + (n2 === 1 ? " value it leaves out is" : " values it leaves out are") + " not in this data";
  var FILTER_TIMES = [["m0", "This month", { last: 1, of: "month" }], ["m1", "Last month", { last: 1, of: "month", back: 1 }], ["m3", "Last 3 months", { last: 3, of: "month" }], ["q0", "This quarter", { last: 1, of: "quarter" }], ["y0", "This year so far", { last: 1, of: "year" }], ["y1", "Last year", { last: 1, of: "year", back: 1 }]];
  var DAYS = [["d0", "Today", { last: 1, of: "day" }], ["d1", "Yesterday", { last: 1, of: "day", back: 1 }], ["w0", "This week", { last: 1, of: "week" }], ["w1", "Last week", { last: 1, of: "week", back: 1 }], ["d7", "Last 7 days", { last: 7, of: "day" }]];
  var withDays = () => DAYS.concat(FILTER_TIMES.slice(0, 4), [["q1", "Last quarter", { last: 1, of: "quarter", back: 1 }]], FILTER_TIMES.slice(4));
  var FILTER_READY = /* @__PURE__ */ withDays();
  var FILTER_OLD = { d0: "Newest day", d1: "The day before" };
  function period(all, on, say2) {
    let ms = all.filter((m) => on && on[m]);
    if (!ms.length) ms = all;
    if (!ms.length) return "";
    const a = all.indexOf(ms[0]), b = all.indexOf(ms[ms.length - 1]);
    if (ms.length === b - a + 1) return say2(ms[0]) + (b > a ? " to " + say2(ms[ms.length - 1]) : "");
    return ms.length <= 4 ? ms.map(say2).join(", ") : ms.length + " months";
  }
  function named(l, o) {
    const n2 = l.map((x) => x === "" ? "Not given" : o.name ? o.name(x) : x);
    return n2.length > 2 ? n2.length + " chosen" : n2.join(", ");
  }
  function timeOf(v, old) {
    const t = FILTER_READY.filter((x) => x[2].last === v.last && x[2].of === v.of && (x[2].back || 0) === (v.back || 0))[0];
    return t ? old && FILTER_OLD[t[0]] || t[1] : "Last " + v.last + " " + v.of + "s";
  }
  var ties = (n2, o) => o.kept > n2 ? ", " + o.kept + " with ties" : "";
  function filterSays(v, o) {
    const num = o.num || String, out = [];
    if (Array.isArray(v)) return named(v, o);
    if (v.last) return timeOf(v, o.old) + (v.in ? ", " + named(v.in, { name: o.month }) : "");
    if (v.from || v.to) {
      const say2 = (t) => MON.test(t) ? (o.month || String)(t) : (o.day || String)(t);
      let a = v.from && say2(v.from);
      const z = v.to && say2(v.to);
      a = !z ? "from " + a : !a ? "up to " + z : a === z ? a : a + " to " + z;
      return a + (v.in ? ", " + named(v.in, { name: o.month }) : "");
    }
    if (v.over) return "above average";
    if (v.most) return "the " + v.most + " largest" + ties(v.most, o);
    if (figure(v)) return v.max === void 0 ? "at least " + num(v.min) : v.min === void 0 ? "at most " + num(v.max) : num(v.min) + " to " + num(v.max);
    if (v.top) out.push("the " + v.top + " largest" + (v.by && o.by && o.by(v.by) ? " by " + o.by(v.by) : "") + ties(v.top, o));
    if (v.begin) out.push("begins with \u201C" + v.begin + "\u201D");
    if (v.end) out.push("ends with \u201C" + v.end + "\u201D");
    if (v.hold) out.push("contains \u201C" + v.hold + "\u201D");
    if (v.lack) out.push("does not contain \u201C" + v.lack + "\u201D");
    if (v.in) out.push((v.not ? "all but " : "") + named(v.in, o));
    return out.join(", ");
  }

  // apps/bridge/src/carried/filters-filter-said-words.ts
  var names = {
    cutFiltersFilterSaidWords: { filterGone, period, filterSays, FILTER_TIMES, FILTER_READY, FILTER_OLD }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/filters-filter-said-words.ts", "carried": ["cutFiltersFilterSaidWords"], "dropped": [], "where": [] });
})();
