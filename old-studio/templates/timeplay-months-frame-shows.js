// Made by tools/bridge.mjs from apps/bridge/src/carried/timeplay-months-frame-shows.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/timeplay-months-frame-shows.ts
  var PLAY_SPEEDS = [0.5, 1, 2, 3];
  var PLAY_USUAL = 1;
  var MK = /^\d{4}-\d{2}$/;
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var PLAY_KEYS = { k: "play", r: "replay", ",": "back", ".": "fwd", j: "jump", t: "bar" };
  function isObj(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }
  function playClean(tp) {
    if (tp === 1 || tp === true) return {};
    if (!isObj(tp)) return null;
    var s = +tp.s;
    return PLAY_SPEEDS.indexOf(s) >= 0 && s !== PLAY_USUAL ? { s } : {};
  }
  function playSecs(tp) {
    var c = playClean(tp);
    return c && c.s ? c.s : PLAY_USUAL;
  }
  function playMonths(list) {
    return (Array.isArray(list) ? list : []).map(String).filter(function(m) {
      return MK.test(m);
    }).sort().filter(function(m, i, a) {
      return a.indexOf(m) === i;
    });
  }
  function playName(given) {
    var m = String(given || "");
    return MK.test(m) ? (MON[+m.slice(5) - 1] || m.slice(5)) + " " + m.slice(0, 4) : m;
  }
  function playFrame(M, i, w) {
    if (!Array.isArray(M) || !M.length || i == null || !isFinite(+i)) return null;
    var j = Math.max(0, Math.min(M.length - 1, Math.round(+i)));
    return w === "one" ? [M[j]] : M.slice(0, j + 1);
  }
  function playPlace(M, m) {
    if (!Array.isArray(M) || !M.length || typeof m !== "string" || !MK.test(m)) return null;
    var at = 0;
    for (var i = 0; i < M.length; i++) if (M[i] <= m) at = i;
    return at;
  }
  function playNext(given, act, months, v) {
    var st = isObj(given) ? given : {}, n = Math.max(0, Math.round(+months || 0));
    if (n < 1) return { i: null, on: false };
    var last = n - 1, i = st.i == null || !isFinite(+st.i) ? null : Math.max(0, Math.min(last, Math.round(+st.i))), on = !!st.on;
    if (act === "play") {
      if (on) return { i, on: false };
      return { i: i == null || i >= last ? 0 : i, on: n > 1 };
    }
    if (act === "pause") return { i, on: false };
    if (act === "replay") return { i: 0, on: n > 1 };
    if (act === "back") return { i: Math.max(0, (i == null ? last : i) - 1), on: false };
    if (act === "fwd") return { i: i == null ? last : Math.min(last, i + 1), on: false };
    if (act === "jump") return { i: isFinite(+v) && v !== null && v !== "" ? Math.max(0, Math.min(last, Math.round(+v))) : i, on: false };
    if (act === "all") return { i: null, on: false };
    if (act === "tick") {
      if (!on) return { i, on: false };
      if (i == null) return { i: 0, on: n > 1 };
      if (i >= last) return { i: last, on: false };
      return { i: i + 1, on: i + 1 < last };
    }
    return { i, on };
  }
  function playKeyOf(key) {
    var k = typeof key === "string" && key.length === 1 ? key.toLowerCase() : "";
    return PLAY_KEYS[k] || "";
  }

  // apps/bridge/src/carried/timeplay-months-frame-shows.ts
  var names = {
    cutTimeplayMonthsFrameShows: { PLAY_SPEEDS, PLAY_USUAL, PLAY_KEYS, playClean, playSecs, playMonths, playName, playFrame, playPlace, playNext, playKeyOf }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/timeplay-months-frame-shows.ts", "carried": ["cutTimeplayMonthsFrameShows"], "dropped": [], "where": [] });
})();
