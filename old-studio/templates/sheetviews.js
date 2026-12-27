// The filter and the order a person looks at a data source with, kept on this device, and named views of them (PORTAL.sheetviews; step FL2, the point D41). Values alone, by the columns' keys and the names of their
// values, so they are found again in a newer file: `portal.sheet-views`, { source's id: { now: state, views: [{ id, name, st: state }] } }. No dashboard reads it, and it changes no row, no figure and no look.
// A state: { key, dir, how, then: [[key, 1 | -1, how]], filters: [[key, filter]], kinds: { key: kind }, kept } as the page of a data source writes it (keepAs of templates/views/data.js).
//   get(id) -> { now, views };  keep(id, state | null): how it stands now (null: as the source opens by itself);  same(a, b): do two show the same?
//   save(id, name, state, o) -> { name } or { why }: o.fresh (never over another), o.into (the name written over);  rename(id, i, name);  drop(id, i)
//   said(state, name(key) -> words) -> what a view holds, in words      (a source removed takes its own along: `pgRemove`)
PORTAL.sheetviews = (function () {
  "use strict";
  var P = PORTAL, KEY = "portal.sheet-views", N = 24;
  function obj(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
  function word(x) { return typeof x === "string" && x.length < 400; }
  function lev(l) { return Array.isArray(l) && word(l[0]) && l[0] ? [l[0], l[1] < 0 ? -1 : 1, word(l[2]) ? l[2] : ""] : null; }
  function state(s) {
    if (!obj(s)) return null; var out = { key: "", dir: 1, how: "", then: [], filters: [], kinds: {}, kept: {} }, a = lev([s.key, s.dir, s.how]);
    if (a) { out.key = a[0]; out.dir = a[1]; out.how = a[2]; out.then = (Array.isArray(s.then) ? s.then : []).map(lev).filter(Boolean); }
    (Array.isArray(s.filters) ? s.filters : []).forEach(function (f) { if (Array.isArray(f) && word(f[0]) && obj(f[1])) out.filters.push([f[0], JSON.parse(JSON.stringify(f[1]))]); });
    Object.keys(obj(s.kinds) ? s.kinds : {}).forEach(function (k) { if (word(s.kinds[k])) out.kinds[k] = s.kinds[k]; }); Object.keys(obj(s.kept) ? s.kept : {}).forEach(function (k) { if (typeof s.kept[k] === "string") out.kept[k] = s.kept[k]; }); return out;
  }
  function sig(s) { s = state(s) || state({}); return JSON.stringify([s.key ? [[s.key, s.dir, s.how]].concat(s.then) : [], s.filters.slice().sort(function (a, b) { return a[0] < b[0] ? -1 : 1; })]); }
  function same(a, b) { return sig(a) === sig(b); }
  function clean(o) {
    var out = { views: [] }, used = {}; if (!obj(o)) return out; var now = state(o.now); if (now) out.now = now;
    (Array.isArray(o.views) ? o.views : []).forEach(function (v) { var s = obj(v) && state(v.st), id; if (!s || out.views.length >= N) return; id = /^[a-z0-9]{4,12}$/.test(String(v.id)) && !used[v.id] ? String(v.id) : fresh(used); used[id] = 1; out.views.push({ id: id, name: P.sviews.named(out.views.map(name), v.name), st: s }); }); return out;
  }
  function name(v) { return v.name; }
  function fresh(used) { var s; do { s = "v" + Math.random().toString(36).slice(2, 9).replace(/[^a-z0-9]/g, "a"); } while (used[s] || s.length < 5); return s; }
  function all() { try { var o = JSON.parse(localStorage.getItem(KEY) || "{}"); return obj(o) ? o : {}; } catch (e) { return {}; } }
  // what another tab of the browser wrote stands: the list is read again at each change, and one source's part of it written
  function put(id, o) { var A = all(); if (o.now || o.views.length) A[id] = o; else delete A[id]; try { if (Object.keys(A).length) localStorage.setItem(KEY, JSON.stringify(A)); else localStorage.removeItem(KEY); return true; } catch (e) { return false; } }
  function get(id) { return clean(all()[id]); }
  function keep(id, s) { var o = get(id), was = JSON.stringify(o.now || null); if (s) o.now = state(s); else delete o.now; if (JSON.stringify(o.now || null) !== was) put(id, o); }
  function save(id, n, s, q) {
    var o = get(id), i = -1; q = q || {}; n = String(n == null ? "" : n).replace(/\s+/g, " ").trim().slice(0, 40); if (!n) return { why: "Give the view a name first." };
    if (!q.fresh) o.views.forEach(function (v, x) { if (v.name.toLowerCase() === String(q.into || n).toLowerCase()) i = x; });
    if (i < 0) { if (o.views.length >= N) return { why: "A data source keeps up to 24 views. Remove one first." }; o.views.push({ id: "", name: n, st: s }); i = o.views.length - 1; } o.views[i].name = P.sviews.named(o.views.map(name), n, i); o.views[i].st = state(s); n = o.views[i].name;
    return put(id, clean(o)) ? { name: n } : { why: "This browser has no room left to keep it." };
  }
  function rename(id, i, n) { var o = get(id); if (!o.views[i]) return; o.views[i].name = P.sviews.named(o.views.map(name), n, i); put(id, o); }
  function drop(id, i) { var o = get(id); o.views.splice(i, 1); put(id, o); }
  function said(s, called) { s = state(s) || state({}); var f = s.filters.map(function (x) { return called(x[0]); }).filter(Boolean), l = (s.key ? [[s.key]].concat(s.then) : []).map(function (x) { return called(x[0]); }).filter(Boolean); return { filters: f, order: l }; }
  return { get: get, keep: keep, same: same, state: state, clean: clean, save: save, rename: rename, drop: drop, said: said };
})();
