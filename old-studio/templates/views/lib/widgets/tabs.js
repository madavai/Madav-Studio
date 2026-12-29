/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: tabs
*/
// The tabs of a dashboard as values (plan step U1; the owner's observations 91 and 92: "Its own tabs, like a slide strip"; rules
// first, observation 108). Nothing here names a screen or touches the page: values in, values out, so the tabs on the page as it is
// read, the strip of the editing screen and Undo all ask the same rules.
//
// An arrangement is { items, tabs }: `items` the dashboard's KPIs in their order, each standing in a tab by its `tab` (none: Main);
// `tabs` the order of the named tabs, an empty one included (a view kept before this step has none: its tabs are then the names its
// KPIs carry, in the order they first come, as they always were).
//
//   name(t)                 a tab's name as it is kept: one line, 24 letters
//   clean(list)             a kept order made safe: names, each once, never "Main", twelve at most -> a list, or null
//   list(items, tabs)       the tabs as they show, Main first: [{ tab, name, n, ids }]; no named tab, no tabs
//   show(tabs, want)        the tab that shows: the one wanted where it exists, else the first ("" is Main)
//   add(arr, name)          each -> the arrangement after it, a new value (what came in is not changed); refused (an empty name,
//   rename(arr, was, name)     "Main", a name in use, a tab that does not exist, a thirteenth tab), it gives back what came in
//   remove(arr, name)       its KPIs go back to Main: nothing is lost
//   order(arr, names)       the named tabs in this order (Main stays first; one not named keeps its place after them)
//   step(before, after)     what one step of Undo keeps of a change: the arrangement before it, or null where nothing changed
//   strip(o)                a dashboard's tabs for the editing screen (since plan step DT1 it reads which tab shows; the tabs stand
//                           beside the title): { kind: "dash", key, title, can, items: [{ key, kind: "tab", tab, name, n, on }] }
//                           from { key, title, can, items, tabs, now }
PORTAL.tabs = (function () {
  var MAX = 12;
  function name(t) { return String(t == null ? "" : t).replace(/\s+/g, " ").trim().slice(0, 24); }
  function isMain(t) { return name(t).toLowerCase() === "main"; }
  function clean(list) {
    var out = [], seen = {};
    (Array.isArray(list) ? list : []).forEach(function (t) { if (typeof t !== "string") return; var n = name(t), k = n.toLowerCase(); if (!n || k === "main" || seen[k] || out.length >= MAX) return; seen[k] = 1; out.push(n); });
    return out.length ? out : null;
  }
  // the named tabs in their order: the kept order first, then the names the KPIs carry that it does not hold, as they first come
  function named(items, tabs) {
    var out = (clean(tabs) || []).slice(), seen = {}; out.forEach(function (t) { seen[t] = 1; });
    (items || []).forEach(function (it) { var t = it && it.tab ? String(it.tab) : ""; if (t && !seen[t]) { seen[t] = 1; out.push(t); } });
    return out;
  }
  function list(items, tabs) {
    var ns = named(items, tabs), by = {}, loose = [];
    if (!ns.length) return [];
    ns.forEach(function (t) { by[t] = []; });
    (items || []).forEach(function (it) { if (!it) return; var t = it.tab ? String(it.tab) : ""; if (t && by[t]) by[t].push(it.id); else loose.push(it.id); });
    var out = ns.map(function (t) { return { tab: t, name: t, n: by[t].length, ids: by[t] }; });
    if (loose.length) out.unshift({ tab: "", name: "Main", n: loose.length, ids: loose });
    return out;
  }
  function show(tabs, want) { var ts = (tabs || []).map(function (t) { return typeof t === "string" ? t : t.tab; }); return ts.indexOf(want) >= 0 ? want : ts.length ? ts[0] : ""; }
  function has(ns, n) { var k = n.toLowerCase(); return ns.some(function (t) { return t.toLowerCase() === k; }); }
  function out(arr, items, ns) { var o = { items: items }; if (ns.length) o.tabs = ns; return o; }
  function copyItems(arr) { return (arr.items || []).map(function (it) { var c = {}; Object.keys(it).forEach(function (k) { c[k] = it[k]; }); return c; }); }
  function add(arr, t) {
    var n = name(t), ns = named(arr.items, arr.tabs);
    if (!n || isMain(n) || has(ns, n) || ns.length >= MAX) return arr;
    return out(arr, copyItems(arr), ns.concat([n]));
  }
  function rename(arr, was, t) {
    var n = name(t), ns = named(arr.items, arr.tabs), i = ns.indexOf(was);
    if (i < 0 || !n || isMain(n) || n === was || (has(ns, n) && n.toLowerCase() !== String(was).toLowerCase())) return arr;
    var items = copyItems(arr); items.forEach(function (it) { if (it.tab === was) it.tab = n; });
    ns = ns.slice(); ns[i] = n; return out(arr, items, ns);
  }
  function remove(arr, t) {
    var ns = named(arr.items, arr.tabs), i = ns.indexOf(t);
    if (i < 0) return arr;
    var items = copyItems(arr); items.forEach(function (it) { if (it.tab === t) delete it.tab; });
    ns = ns.slice(); ns.splice(i, 1); return out(arr, items, ns);
  }
  function order(arr, names) {
    var ns = named(arr.items, arr.tabs), seen = {}, next = [];
    (Array.isArray(names) ? names : []).forEach(function (t) { if (typeof t === "string" && t && ns.indexOf(t) >= 0 && !seen[t]) { seen[t] = 1; next.push(t); } });
    ns.forEach(function (t) { if (!seen[t]) next.push(t); });
    if (next.join("\n") === ns.join("\n")) return arr;
    return out(arr, copyItems(arr), next);
  }
  function sig(arr) { return JSON.stringify([arr && arr.items || [], clean(arr && arr.tabs) || []]); }
  function step(before, after) { return before === after || sig(before) === sig(after) ? null : { items: copyItems(before), tabs: clean(before.tabs) }; }
  function strip(o) {
    o = o || {};
    var ts = list(o.items, o.tabs);
    if (!ts.length) ts = [{ tab: "", name: "Main", n: (o.items || []).length, ids: (o.items || []).map(function (it) { return it.id; }) }];      // a dashboard with no named tab is its Main alone
    var now = show(ts, o.now);
    return { kind: "dash", key: String(o.key || ""), title: String(o.title || ""), can: !!o.can, items: ts.map(function (t, i) {
      return { key: "tab-" + i, kind: "tab", tab: t.tab, name: t.name, n: t.n, on: t.tab === now };
    }) };
  }
  return { MAX: MAX, name: name, clean: clean, list: list, show: show, add: add, rename: rename, remove: remove, order: order, step: step, strip: strip };
})();
