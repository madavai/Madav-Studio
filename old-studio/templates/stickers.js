// Stickers (plan step TD4 of docs/plan-editor.md, section 17; the owner's observation 176, T3: "A sticker is an operation you can hold.
// ... "last year" lays last year behind; peel it off again"). A sticker is an
// operation of the KPI engine's own sums, never a sum of its own: it sets values of a chart's description the engine already counts
// (`calc`, `top` and `rank`) and a peel sets them back. ("Per person" left with the built-in pages, step CL8: it needs a count of
// people, which only their lines had; a chart that wore it keeps its "Divided by" and loses the sticker's mark.) Each is a line of the register (templates/register.json, kind
// `sticker`) saying what data it needs. Values in, values out: no page, no screen, no store, no clock. The KPI engine asks it on a
// dashboard's tile and on a slide's chart alike (observation 274); a change goes through the page's own rule `put` (the one that
// checks every change of a description), so what the engine refuses does not stick and its words are said.
// tools/check-stickers.mjs runs it in Node, tests/test_stickers.py runs that.
//
//   IDS                          the stickers, in the tray's order
//   CALC                         the stickers that are one calculation (one of them at a time: a second takes the first's place)
//   sets(id)                     [[key, value]] what it sets on a description
//   offs(id)                     [[key, value]] what its peel sets
//   holds(d, id)                 does the description still hold what the sticker set
//   keep(sk, d)                  the ids a description wears, cleaned: known, once each, in their order, only while each still holds
//   own(d, id, x)                the sticker's own reason it does not stick here, or "" (then the engine's rule says the rest):
//                                x { month (the data has months), have (the months the chart counts where it stands; none: not said) }
//   before(have, one)            is a month of them there with the same month a year before (`one`: of the latest year, what one figure compares)
//   drop(d, id, x, put)          -> { d } (the description with the sticker on, `took`: the sticker whose place it took) | { why }
//                                put(d, key, value) -> { d } | { why }: the page's own rule
//   peel(d, id, x, put)          -> { d } | { why }
//   name(id, lang, reg)          its name, from its line of the register (PORTAL.register.words)
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var IDS = ["ly", "top", "share", "run"], CALC = { ly: "yoy", share: "share", run: "run" };
  var NAMES = { ly: "Against last year", top: "Top 3", share: "Share of the total", run: "Running total" };
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function known(id) { return IDS.indexOf(id) >= 0; }
  function sets(id) {
    if (CALC[id]) return [["calc", CALC[id]]];
    if (id === "top") return [["top", 3], ["rank", true]];
    return [];
  }
  function offs(id) {
    if (CALC[id]) return [["calc", ""]];
    if (id === "top") return [["top", 0], ["rank", false]];
    return [];
  }
  function holds(d, id) {
    if (!isObj(d)) return false;
    if (CALC[id]) return d.calc === CALC[id];
    if (id === "top") return +d.top === 3;
    return false;
  }
  function keep(sk, d) {
    var out = []; (Array.isArray(sk) ? sk : []).forEach(function (id) { id = String(id); if (known(id) && out.indexOf(id) < 0 && holds(d, id)) out.push(id); });
    return out;
  }
  function dims(d) { return Array.isArray(d.dims) ? d.dims : []; }
  function before(have, one) {
    var at = {}, y = ""; have.forEach(function (k) { k = String(k); at[k] = 1; if (k.slice(0, 4) > y) y = k.slice(0, 4); });
    return have.some(function (k) { k = String(k); return (!one || k.slice(0, 4) === y) && at[(+k.slice(0, 4) - 1) + k.slice(4)] === 1; });
  }
  function own(d, id, x) {
    x = x || {}; if (!known(id)) return "This sticker is not known here."; if (!isObj(d)) return "This chart cannot wear a sticker.";
    var D = dims(d), one = !D.length, byMonth = D.length === 1 && D[0] === "month";
    if (d.form === "text" || d.kind) return "A sticker goes on a chart.";
    if (id === "ly") { if (!x.month) return "This data has no months, so there is no last year."; if (!byMonth && !one) return "Against last year needs a chart by month, or one figure."; if (Array.isArray(x.have) && !before(x.have, one)) return "Against last year needs a month and the same month a year before: there is none here."; }
    if (id === "run" && !byMonth) return "A running total needs a chart by month.";
    if (id === "share" && (one || byMonth)) return "Share of the total needs a grouping other than the month.";
    if (id === "top" && (one || byMonth)) return "Top 3 needs a grouping other than the month.";
    return "";
  }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function run(d, list, put) {
    var cur = d;
    for (var i = 0; i < list.length; i++) { var r = null; try { r = put(cur, list[i][0], list[i][1]); } catch (e) { r = null; } if (!r || r.why || !r.d) return { why: (r && r.why) || "This chart cannot be shown that way." }; cur = r.d; }
    return { d: cur };
  }
  function drop(d, id, x, put) {
    if (typeof put !== "function") return { why: "This chart cannot be changed here." };
    var why = own(d, id, x); if (why) return { why: why };
    var was = keep(d.sk, d); if (was.indexOf(id) >= 0) return { d: copy(d), same: true };
    var took = CALC[id] ? was.filter(function (k) { return CALC[k]; })[0] || "" : "";
    var r = run(d, sets(id), put); if (r.why) return r;
    var now = was.filter(function (k) { return k !== took; }).concat([id]);
    var r2 = run(r.d, [["sk", now]], put); if (r2.why) return r2;
    var o = { d: r2.d }; if (took) o.took = took; return o;
  }
  function peel(d, id, x, put) {
    if (typeof put !== "function") return { why: "This chart cannot be changed here." };
    if (!known(id) || !isObj(d)) return { why: "This sticker is not on this chart." };
    var r = run(d, offs(id), put); if (r.why) return r;
    return run(r.d, [["sk", keep(d.sk, d).filter(function (k) { return k !== id; })]], put);
  }
  function name(id, lang, reg) {
    var R = G.PORTAL.register, w = R && R.words ? R.words("sticker:" + id, lang || "en", reg) : null;
    return w && w.name ? w.name : NAMES[id] || id;
  }
  G.PORTAL.stickers = { IDS: IDS.slice(), CALC: CALC, sets: sets, offs: offs, holds: holds, keep: keep, before: before, own: own, drop: drop, peel: peel, name: name };
})();
