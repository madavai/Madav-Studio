// What was accepted when names were matched to one list, cleaned and changed (PORTAL.masters; for the cleaners). How a name finds the one it most likely is has moved: `packages/ground-counting/src/masters.ts`.
// Values in, values out: no page, no element, no clock, no store, no model. RULES BUILT, SCREEN TO COME: no page reads this part yet
//
// WHAT IS KEPT (decision 9994), values alone, cleaned by `clean`, the one cleaner:
//   { of (the key of the column matched), list (the id of the data source that is the list), col (the key of its column of names),
//     took: [[name, right name], ...]   what was accepted, in the order it was, a name once
//     left: [name, ...]                 names left as they are: not asked again
//     add:  [name, ...] }               names added to the list from here
// Played again on a newer file by `propose` and `again`: a pair holds while its right name stands in the list; a pair whose name the
// file no longer has waits and is kept; a pair whose right name left the list is said and its name asked anew; a new name is
// proposed. A value kept before, or of another shape, is read calmly: what is no text is left out, nothing throws.
//
// take(kept, name, to) -> kept with the pair (to "": the pair taken away, the name asked again);  accept(kept, rows) -> kept with every
//   row handed in that names a right name;  leave(kept, name, on) -> kept with the name left as it is (on false: asked again)
// add(kept, name) -> kept with a new name of the list;  listed(list, kept) -> [name, ...] the list's names with those added
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  var LONG = 200;
  function arr(v) { return Array.isArray(v) ? v : []; }
  function name(v) { return typeof v === "string" ? v : typeof v === "number" && isFinite(v) ? String(v) : v && typeof v === "object" && !Array.isArray(v) ? name(v.name) : ""; }
  function text(v, n) { return name(v).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || LONG); }      // what a person types, and a key
  function said(v) { var s = name(v); return s && !nothing(s) ? s : ""; }      // a name as its source writes it: never cut, never tidied, or it would no longer be found
  function nothing(s) { return P.profile.empty(s); }

  // ---- what is kept
  function clean(k) {
    k = k && typeof k === "object" && !Array.isArray(k) ? k : {};
    var out = { of: text(k.of, 80), list: text(k.list, 80), col: text(k.col, 80), took: [], left: [], add: [] }, at = new Map(), seen = new Set();
    arr(k.took).forEach(function (p) {
      var a = Array.isArray(p) ? said(p[0]) : "", b = Array.isArray(p) ? said(p[1]) : ""; if (!a || !b || a === b) return;
      if (at.has(a)) out.took[at.get(a)] = [a, b]; else { at.set(a, out.took.length); out.took.push([a, b]); }
    });
    arr(k.left).forEach(function (v) { v = said(v); if (v && !at.has(v) && !seen.has(v)) { seen.add(v); out.left.push(v); } });
    seen = new Set(); arr(k.add).forEach(function (v) { v = said(v); if (v && !seen.has(v)) { seen.add(v); out.add.push(v); } });
    return out;
  }
  function take(k, a, b) {
    k = clean(k); a = said(a); b = said(b); if (!a) return k;
    k.took = k.took.filter(function (p) { return p[0] !== a; }); if (b) k.took.push([a, b]);
    return clean(k);
  }
  function accept(k, rows) {
    k = clean(k); arr(rows).forEach(function (r) { if (r && typeof r === "object" && !Array.isArray(r)) k.took.push([r.name, r.to]); });
    return clean(k);
  }
  function leave(k, a, on) {
    k = clean(k); a = said(a); if (!a) return k;
    k.left = k.left.filter(function (v) { return v !== a; }); if (on !== false) { k.took = k.took.filter(function (p) { return p[0] !== a; }); k.left.push(a); }
    return clean(k);
  }
  function add(k, a) { k = clean(k); a = text(a); if (a && !nothing(a)) { k.add.push(a); k.left = k.left.filter(function (v) { return v !== a; }); k.took = k.took.filter(function (p) { return p[0] !== a; }); } return clean(k); }
  function entries(v) {      // names in their order, each once, those that say nothing left out
    var out = [], seen = new Set();
    arr(v).forEach(function (t, i) { var nm = name(t); if (!nm || nothing(nm) || seen.has(nm)) return; seen.add(nm); out.push({ name: nm, n: t && typeof t.n === "number" ? t.n : 1, ix: t && typeof t.ix === "number" ? t.ix : i }); });
    return out;
  }
  function listed(list, k) { k = clean(k); var out = entries(list).map(function (t) { return t.name; }), seen = new Set(out); k.add.forEach(function (v) { if (!seen.has(v)) { seen.add(v); out.push(v); } }); return out; }

  // how a name finds the one it most likely is, and the words of it, stand in masters-sentences-three-languages.js (steps 41 and 33), reached through the bridge
  var SAID = P.cutMastersSentencesThreeLanguages, R = SAID.mastersRules({
    words: SAID,
    header: function (s) { return P.sources.header(s); }, nothing: nothing, of: function (T) { return P.profile.of(T); }, id: function (c) { return P.profile.id(c); }, one: function (T, k) { return P.profile.one(T, k); },
    alike: function (l) { return P.profile.alike(l); }, clean: clean, entries: entries, listed: listed
  });
  R.clean = clean; R.take = take; R.accept = accept; R.leave = leave; R.add = add; R.listed = listed;
  P.masters = R;
})();
