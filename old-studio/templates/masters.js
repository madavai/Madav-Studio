// Names written differently, matched to one list (plan step DA8 of docs/briefs/DA.md, its rules first: step DA8r; decisions 9992 to
// 9995; the owner's rule of 20 December 2026: a data core capability, no row of Admin Control, no switch). PORTAL.masters: a list
// marked as the right one, and for every other name the name of that list it most likely is, why, and how sure. Values in, values
// out: no page, no element, no clock, no store, no model. RULES BUILT, SCREEN TO COME: no page reads this part yet.
//
// ONE RULE OF LOOK-ALIKES, GROWN, NEVER A SECOND (decision 9992). Whether two names are one is asked of PORTAL.profile.alike alone
// (the same letters and digits by PORTAL.sources.header; a name with no letter is never one; a sign that says something keeps two
// apart). This part only changes what is handed to that rule, a step at a time, and stops at the first step that finds a name:
//   same      the name stands in the list exactly as it is written
//   case      the one rule, as it is: only capitals differ
//   spaces    the one rule, as it is: only spaces differ
//   marks     the one rule, as it is: punctuation differs
//   accents   the one rule on both names without their accents (é as e, ß as ss, ø as o; the combining accents of Latin, Greek and
//             Cyrillic letters alone: no other script loses a sign)
//   form      the one rule on both names without the company form they end with (FORMS: GmbH, Ltd, S.A., SARL, S.L., ...)
//   short     the same, where the form is two letters written without their points (KG, AB, SA, AG, Co) and what is left is one word
//             or ends in a figure ("Rice 5 KG", "Type AB", "Region SA"): such an ending may be a unit or a word, so never sure
//   forms     the same, where both end with a company form and the two differ
//   order     the one rule on both names with their words in one order
//   swap      two neighbouring letters swapped, on the letters and digits PORTAL.sources.header gives (accents and a company form
//             aside): the commonest slip of typing; never where a digit is one of the two, never a name of 3 letters and digits or
//             fewer, never a name that carries a sign that says something (asked of the one rule: such a name is not a look-alike
//             of its own letters)
//   letter    one letter apart, on the same letters and digits: one letter another, one too many or one missing; never a digit,
//             never a name of fewer than 5 letters and digits, never a name that carries a sign that says something
// SURE, LIKELY, NONE (decision 9993): `sure` where exactly one name of the list is found by case, spaces, marks, accents or form;
// `likely` where it is found by short, forms, order, swap or letter, or where two names of the list are found (the first in the list's order is
// proposed, the others named); `none` where no step finds one. Nothing is ever taken by itself: a person accepts.
//
// A name is text as its source writes it. `values` and `list` are [{ name, n, ix }, ...] as PORTAL.profile gives a grouping's values
// (`names` below), or plain texts. A name that says nothing (PORTAL.profile.empty) is no name: counted, never matched. A name
// that comes twice among the values asked at once stands once, with its rows together.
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
// A GROUPING READS THE RIGHT NAME, THE SOURCE'S OWN WORDS STAY (decision 9995): `group` gives what was accepted as today's "Group
// values" ({ kind: "group", of, map, rest: "" }), which PORTAL.sources' own rule reads into a column of its own beside the source's;
// never a second rule of grouping, and no cell of the source is written.
//
// is(record) -> whether a data source is marked as a list (the record's `list: 1`);  mark(record, on) -> the record with the mark set
//   or taken away (a copy of its head; its rows are not copied)
// column(table, profile) -> the key of the column a list's names stand in: the first grouping that names its rows
//   (PORTAL.profile.id), else the first grouping; "" for a table with no grouping. `profile`: PORTAL.profile.of(table), when it is
//   already worked out
// names(table, key) -> [{ name, n, ix }, ...] the values of a grouping that say something, the commonest first: the one profile's own
//   list (PORTAL.profile.one), never read here; null for a column that is no grouping (a figure, a month) or is not there
// can(table, key, o) -> "" or why a column cannot be matched or be a list, in words; o: { lang }
// how(a, b) -> "same" | "case" | "spaces" | "marks" | "accents" | "form" | "short" | "forms" | "order" | "swap" | "letter" | "" for two names
// ready(list, kept) -> what `some` asks: the list (with the names kept under `add`) made ready once, for one pass over a column's
//   values: it remembers the names it has answered, so a name that comes again in a later run stands once (its rows are added to the
//   row given before, and no second row is given)
// some(ready, values, from, to) -> [row, ...] for values[from..to): what a screen asks in runs, so that a long column is never one task
//   row: { name, n, ix, state: "same" | "took" | "left" | "sure" | "likely" | "none", to (the right name; "" for none and left),
//          how (above; "" for none, took and left), others: [name, ...] (the other names of the list found), was (the right name of a
//          kept pair that left the list) }
// propose(values, list, kept) -> { rows, n, empty, same, took, left, sure, likely, none }: every value at once, and the counts
// again(values, list, kept) -> { proposal, holds: [[name, right]], waits: [[name, right]], gone: [[name, right]], anew: [row, ...]
//   (the names of this file whose right name left the list: asked again, each with `was`), fresh: [row, ...] (the new names alone) }
// take(kept, name, to) -> kept with the pair (to "": the pair taken away, the name asked again);  accept(kept, rows) -> kept with every
//   row handed in that names a right name;  leave(kept, name, on) -> kept with the name left as it is (on false: asked again)
// add(kept, name) -> kept with a new name of the list;  addable(name, list, kept, o) -> "" or why it cannot be added, in words; o: { lang }
// listed(list, kept) -> [name, ...] the list's names with those added
// group(kept, list) -> { kind: "group", of, map: { name: right name }, rest: "" } (`list` handed in: a pair whose right name left it is
//   left out, so the name reads as its source writes it)
// A COMPANY FORM IS ONE ONLY AT A NAME'S END; at its start ("SARL Brenoux") or inside it, it is not set aside (as built; to review).
// say(what, v, o) -> the one place the words are made; o: { lang, count(n), list (the list's name) }
//   "why" (a row or a `how`), "state" (a row), "head" (a proposal), "again" (what `again` gives), "none" (a row)
// THE WORDS stand here in three languages (WORDS: English, French, Spanish; `o.lang`: "en" | "fr" | "es", else English) until the
// screen's step moves them to the app's words; a person's own words (a name, the list's name) are never translated.
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  var SURE = { "case": 1, spaces: 1, marks: 1, accents: 1, form: 1 }, SHORT = 5, TURN = 4, LONG = 200;
  // a company form a name ends with, as PORTAL.sources.header writes it; DOTTED: a word of its own too, so a form only where it is
  // written with its points ("S.p.A.", "A.S.", "S.E.")
  var FORMS = ("gmbh mbh ag kg kgaa ohg gbr ug ltd limited plc llp llc inc incorporated corp corporation co company cia cie sa sas sasu sarl eurl snc " +
    "sl slu sll sau srl bv nv vof ab asa aps oy oyj sro doo kft zrt pty pvt").split(" "), DOTTED = "as se spa ev ek sc lp".split(" ");
  var JOINS = { and: 1, und: 1, et: 1, y: 1, e: 1 }, JOINED = { co: 1, cie: 1, cia: 1 };
  var IS = {}, ONE = { limited: "ltd", incorporated: "inc", corporation: "corp", company: "co" };      // ONE: two ways to write one form
  FORMS.forEach(function (f) { IS[f] = 1; }); DOTTED.forEach(function (f) { IS[f] = 2; });
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function name(v) { return typeof v === "string" ? v : typeof v === "number" && isFinite(v) ? String(v) : v && typeof v === "object" && !Array.isArray(v) ? name(v.name) : ""; }
  function text(v, n) { return name(v).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || LONG); }      // what a person types, and a key
  function said(v) { var s = name(v); return s && !nothing(s) ? s : ""; }      // a name as its source writes it: never cut, never tidied, or it would no longer be found
  function key(s) { return P.sources.header(s); }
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

  // ---- the list's mark, its column and a column's names: the one profile's facts, never read here
  function is(d) { return !!d && typeof d === "object" && d.list === 1; }
  function mark(d, on) { var out = Object.assign({}, d && typeof d === "object" ? d : {}); if (on === false) delete out.list; else out.list = 1; return out; }
  function column(T, pr) {
    pr = pr && Array.isArray(pr.cols) ? pr : P.profile.of(T); var dims = pr.cols.filter(function (c) { return c.kind === "dim"; });
    var id = dims.filter(function (c) { return P.profile.id(c); })[0] || dims[0]; return id ? id.key : "";
  }
  function names(T, k) { var c = T && typeof T === "object" ? P.profile.one(T, k) : null; return c && c.kind === "dim" ? c.all : null; }
  function can(T, k, o) {
    var c = T && typeof T === "object" ? P.profile.one(T, k) : null, W = WORDS[lang(o)];
    return !c ? W.colGone : c.kind !== "dim" ? W.notNames : !c.all.length ? W.noNamesYet : "";
  }

  // ---- what is handed to the one rule, a step at a time
  var ASCII = /^[\u0000-\u007f]*$/;
  function plainer(s) {
    if (ASCII.test(s)) return s;
    return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u00df\u00e6\u00c6\u0153\u0152\u00f8\u00d8\u0111\u0110\u0142\u0141\u0131]/g, function (c) {
      return c === "\u00df" ? "ss" : c === "\u00e6" ? "ae" : c === "\u00c6" ? "Ae" : c === "\u0153" ? "oe" : c === "\u0152" ? "Oe" : c === "\u00f8" ? "o" : c === "\u00d8" ? "O" : c === "\u0111" ? "d" : c === "\u0110" ? "D" : c === "\u0142" ? "l" : c === "\u0141" ? "L" : "i";
    }).normalize("NFC");
  }
  var POINTED = /^(?:\p{L}{1,2}\.)+\p{L}{0,2}\.?,?$/u, LETTER = /^\p{L}\.,?$/u;
  // a name without the company form it ends with: { t (what is left), f (the form, as the header rule writes it; "" for none) }
  function formless(s, w) {
    var f = [], k, kk, j, n, last, cut, co = false, pointless = false; w = w.slice();
    while (w.length > 1) {
      last = w[w.length - 1]; k = key(last);
      if (!k) { if (!f.length) break; w.pop(); continue; }      // a sign alone that joined the form goes with it ("& Co. KG")
      if (IS[k] === 1 || (IS[k] === 2 && POINTED.test(last))) { pointless = !POINTED.test(last); k = ONE[k] || k; f.unshift(k); w.pop(); co = has(JOINED, k); continue; }
      for (cut = false, n = 4; n > 1 && !cut; n--) {      // "S. A.", "S. A. R. L.": letters set apart, each with its point
        if (w.length <= n) continue; kk = "";
        for (j = w.length - n; j < w.length; j++) { if (!LETTER.test(w[j])) { kk = ""; break; } kk += key(w[j]); }
        if (kk && IS[kk]) { f.unshift(ONE[kk] || kk); w.length -= n; cut = true; co = false; pointless = false; }
      }
      if (cut) continue;
      if (co && has(JOINS, k)) { w.pop(); co = false; continue; }      // and the word before Co, Cie or Cia ("und Co", "et Cie", "y Cia")
      break;
    }
    if (!f.length) return { t: s, f: "", s: false };
    // two letters without their points after one word or a figure may be a unit or a word ("Rice 5 KG", "Type AB"): never sure
    last = w[w.length - 1];
    return { t: w.join(" "), f: f.join(" "), s: f.length === 1 && f[0].length === 2 && pointless && (w.length === 1 || last.toLowerCase() === last.toUpperCase()) };
  }
  // one name as a step hands it over (`t`) and its letters and digits there (`h`); worked out as the step is reached, once a name
  function reach(e, s) {
    var t = e.t, h = e.h, n = t.length, w, fl, ks;
    if (n > s) return e;
    if (!n) { t.push(e.name); h.push(key(e.name)); n = 1; }
    if (n === 1 && s >= 1) { t.push(plainer(t[0])); h.push(t[1] === t[0] ? h[0] : key(t[1])); n = 2; }
    if (n === 2 && s >= 2) {
      w = t[1].split(/\s+/).filter(Boolean); fl = w.length > 1 ? formless(t[1], w) : { t: t[1], f: "", s: false };
      t.push(fl.t); h.push(fl.t === t[1] ? h[1] : key(fl.t)); e.f = fl.f; e.s = fl.s; e.k = h[2]; n = 3;
    }
    if (n === 3 && s >= 3) {      // its words in one order; a sign alone keeps its place after them
      w = t[2].split(/\s+/).filter(Boolean);
      if (w.length < 2) { t.push(t[2]); h.push(h[2]); return e; }
      ks = w.map(function (x) { return [key(x), x]; }); var signs = ks.filter(function (x) { return !x[0]; });
      ks = ks.filter(function (x) { return x[0]; }).sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0; });
      t.push(ks.concat(signs).map(function (x) { return x[1]; }).join(" ")); h.push(ks.map(function (x) { return x[0]; }).join(""));
    }
    return e;
  }
  function near(a, b) { return a.toLowerCase() === b.toLowerCase() ? "case" : a.replace(/\s+/g, "").toLowerCase() === b.replace(/\s+/g, "").toLowerCase() ? "spaces" : "marks"; }
  // the names of the list that can be one with a name at a step: those with its letters and digits there (the header rule, the one
  // rule's first half, so a long column asks the list by a key and never walks it)
  function by(R, s) {
    if (R.by[s]) return R.by[s]; var m = (R.by[s] = new Map());
    R.list.forEach(function (e) { var k = reach(e, s).h[s], g; if (!k) return; g = m.get(k); if (g) g.push(e); else m.set(k, [e]); });
    return m;
  }
  // the one rule has the say: [[those of the list, those asked], ...] for every group of look-alikes that holds both
  function meet(ls, vs, s) {
    var items = [], i;
    for (i = 0; i < ls.length; i++) items.push({ name: ls[i].t[s], n: 0, ix: i, l: ls[i] });
    for (i = 0; i < vs.length; i++) items.push({ name: vs[i].t[s], n: 0, ix: ls.length + i, v: vs[i] });
    return P.profile.alike(items).map(function (g) { return [g.filter(function (x) { return x.l; }).map(function (x) { return x.l; }), g.filter(function (x) { return x.v; }).map(function (x) { return x.v; })]; })
      .filter(function (g) { return g[0].length && g[1].length; });
  }
  // a name that carries no sign that says something: by the one rule it is a look-alike of its own letters and digits
  function signless(es) {
    var items = [], i; es = es.filter(function (e) { return e.plain == null; });
    for (i = 0; i < es.length; i++) { es[i].plain = false; items.push({ name: es[i].t[2], n: 0, ix: 2 * i, e: es[i], a: 1 }); items.push({ name: es[i].k, n: 0, ix: 2 * i + 1, e: es[i] }); }
    if (items.length) P.profile.alike(items).forEach(function (g) { var own = new Set(); g.forEach(function (x) { if (x.a) own.add(x.e); }); g.forEach(function (x) { if (!x.a && own.has(x.e)) x.e.plain = true; }); });
  }

  // ---- one letter apart: every name of the list under itself and under itself with one letter left out, found by a number
  var B = 0x01000193, POW = [1], ALPHA = /\p{L}/u;
  function pow(n) { while (POW.length <= n) POW.push(Math.imul(POW[POW.length - 1], B)); return POW; }
  function letter(c) { var u = c ? c.charCodeAt(0) : 0; return u < 128 ? (u > 96 && u < 123) || (u > 64 && u < 91) : ALPHA.test(c); }
  // fn(number, -1) for the whole; fn(number, i) for it without its letter at i (one of a run of the same letter once), where `less`;
  // turn(number) for it with two neighbouring letters swapped, where `turn` is handed in
  function codes(k, fn, less, turn) {
    var n = k.length, pw = pow(n), pre = new Int32Array(n + 1), suf = new Int32Array(n + 1), i;
    for (i = 0; i < n; i++) pre[i + 1] = (Math.imul(pre[i], B) + k.charCodeAt(i)) | 0;
    for (i = n - 1; i >= 0; i--) suf[i] = (Math.imul(k.charCodeAt(i), pw[n - 1 - i]) + suf[i + 1]) | 0;
    fn(pre[n] >>> 0, -1);
    if (less) for (i = 0; i < n; i++) if ((!i || k[i] !== k[i - 1]) && letter(k[i])) fn((Math.imul(pre[i], pw[n - 1 - i]) + suf[i + 1]) >>> 0, i);
    if (turn) for (i = 0; i + 1 < n; i++) if (k[i] !== k[i + 1] && letter(k[i]) && letter(k[i + 1])) turn((Math.imul(pre[i], pw[n - i]) + Math.imul(k.charCodeAt(i + 1), pw[n - 1 - i]) + Math.imul(k.charCodeAt(i), pw[n - 2 - i]) + suf[i + 2]) >>> 0);
  }
  function table(n) {
    var cap = 16; while (cap < n * 2) cap *= 2;
    var hs = new Uint32Array(n), is = new Uint32Array(n), slots = new Int32Array(cap), mask = cap - 1, m = 0;
    var slot = function (h) { h = Math.imul(h ^ (h >>> 16), 0x45d9f3b); return (h ^ (h >>> 16)) & mask; };
    return {
      put: function (h, i) { var p = slot(h); while (slots[p]) p = (p + 1) & mask; hs[m] = h; is[m] = i; slots[p] = ++m; },
      each: function (h, fn) { for (var p = slot(h), e; (e = slots[p]); p = (p + 1) & mask) if (hs[e - 1] === h) fn(is[e - 1]); }
    };
  }
  function apart(a, b) {      // exactly one letter another, too many or missing
    var t, i = 0; if (a.length < b.length) { t = a; a = b; b = t; }
    if (a === b || a.length - b.length > 1) return false;
    while (i < b.length && a[i] === b[i]) i++;
    return a.length === b.length ? letter(a[i]) && letter(b[i]) && a.slice(i + 1) === b.slice(i + 1) : letter(a[i]) && a.slice(i + 1) === b.slice(i);
  }
  function turned(a, b) {      // exactly two neighbouring letters swapped
    var i = 0; if (a.length !== b.length || a === b) return false;
    while (a[i] === b[i]) i++;
    return a[i] === b[i + 1] && a[i + 1] === b[i] && letter(a[i]) && letter(a[i + 1]) && a.slice(i + 2) === b.slice(i + 2);
  }
  function letters(R) {
    if (R.near) return R.near; var whole = 0, less = 0;
    var ok = R.list.filter(function (e) { return reach(e, 2).k.length >= TURN; });
    ok.forEach(function (e) { codes(e.k, function (h, at) { if (at < 0) whole++; else less++; }, e.k.length >= SHORT); });
    var W = table(whole), D = table(less);
    ok.forEach(function (e) { codes(e.k, function (h, at) { (at < 0 ? W : D).put(h, e.i); }, e.k.length >= SHORT); });
    return (R.near = { whole: W, less: D });
  }
  // the names of the list two swapped letters (`swap`) or one letter (`letter`) away from a name, by their letters and digits alone
  function nearest(R, v) {
    var N = letters(R), L = R.list, long = v.k.length >= SHORT, got = { swap: [], letter: [] }, seen = new Set();
    var see = function (i) { if (long && L[i].k.length >= SHORT && !seen.has(i) && apart(v.k, L[i].k)) { seen.add(i); got.letter.push(L[i]); } };
    var seeTurn = function (i) { if (!seen.has(i) && turned(v.k, L[i].k)) { seen.add(i); got.swap.push(L[i]); } };
    codes(v.k, function (h, at) { if (at < 0) N.less.each(h, see); else { N.whole.each(h, see); N.less.each(h, see); } }, long, function (h) { N.whole.each(h, seeTurn); });
    return got;
  }

  // ---- the proposal
  function ready(list, kept) {
    kept = clean(kept); var L = listed(list, kept).map(function (nm, i) { return { name: nm, i: i, t: [], h: [], f: "", s: false, k: "", plain: null }; }), at = new Map(), took = new Map();
    L.forEach(function (e) { at.set(e.name, e); }); kept.took.forEach(function (p) { took.set(p[0], p[1]); });
    return { list: L, at: at, took: took, left: new Set(kept.left), kept: kept, by: [], near: null, seen: new Map() };
  }
  function row(v, state, to, how, others, was) { var r = { name: v.name, n: v.n, ix: v.ix, state: state, to: to || "", how: how || "", others: others || [] }; if (was) r.was = was; return r; }
  function inOrder(a, b) { return a.i - b.i; }
  function some(R, values, from, to) {
    R = R && R.list && R.at && R.seen ? R : ready([], null); values = arr(values);
    from = Math.max(0, from | 0); to = to == null ? values.length : Math.min(values.length, to | 0);
    var out = [], wait = [], seen = new Map(), i, v, nm, t, s, was;
    var undone = function (x) { return !x.done; }, called = function (l) { return l.name; };
    for (i = from; i < to; i++) {
      nm = name(values[i]); if (!nm || nothing(nm)) continue; t = values[i]; was = R.seen.get(nm);
      if (was) { was.n += t && typeof t.n === "number" ? t.n : 1; continue; }      // a name answered in an earlier run: once, its rows added to the row given then
      v = seen.get(nm);
      if (v) { v.n += t && typeof t.n === "number" ? t.n : 1; if (out[v.at]) out[v.at].n = v.n; continue; }      // a name twice in a run: once, its rows together
      v = { name: nm, n: t && typeof t.n === "number" ? t.n : 1, ix: t && typeof t.ix === "number" ? t.ix : i, at: out.length, was: "", t: [], h: [], f: "", k: "", s: false, plain: null, c: null, done: false }; seen.set(nm, v);
      if (R.took.has(nm)) { if (R.at.has(R.took.get(nm))) { out.push(row(v, "took", R.took.get(nm))); continue; } v.was = R.took.get(nm); }
      if (R.at.has(nm)) out.push(row(v, "same", nm, "same", [], v.was));
      else if (R.left.has(nm)) out.push(row(v, "left"));
      else { out.push(null); wait.push(v); }
    }
    for (s = 0; s < 4 && wait.length && R.list.length; s++) {
      var m = by(R, s), hits = [], cands = new Set();
      wait.forEach(function (x) { var g = m.get(reach(x, s).h[s]); if (g) { hits.push(x); g.forEach(function (l) { cands.add(l); }); } });
      if (!hits.length) continue;
      meet(Array.from(cands), hits, s).forEach(function (g) {
        var ls = g[0].sort(inOrder);
        g[1].forEach(function (x) {
          var c = ls, how = s === 0 ? near(x.name, ls[0].name) : s === 1 ? "accents" : s === 2 ? "form" : "order";
          if (s === 2) {      // those whose company form is the same, or who have none, come before those of another form
            var fit = ls.filter(function (l) { return !x.f || !l.f || x.f === l.f; }); c = fit.concat(ls.filter(function (l) { return fit.indexOf(l) < 0; }));
            how = !fit.length ? "forms" : x.s || c[0].s ? "short" : "form";
          }
          x.done = true; out[x.at] = row(x, c.length === 1 && SURE[how] ? "sure" : "likely", c[0].name, how, c.slice(1).map(called), x.was);
        });
      });
      wait = wait.filter(undone);
    }
    if (wait.length && R.list.length) {
      var close = wait.filter(function (x) { if (reach(x, 2).k.length < TURN) return false; x.c = nearest(R, x); return x.c.swap.length + x.c.letter.length > 0; }), all = close.slice();
      var unsigned = function (l) { return l.plain; };
      close.forEach(function (x) { x.c.swap.forEach(function (l) { all.push(l); }); x.c.letter.forEach(function (l) { all.push(l); }); }); signless(all);
      close.forEach(function (x) {      // two letters swapped comes before one letter apart
        if (!x.plain) return; var c = x.c.swap.filter(unsigned).sort(inOrder), h = "swap";
        if (!c.length) { c = x.c.letter.filter(unsigned).sort(inOrder); h = "letter"; } if (!c.length) return;
        x.done = true; out[x.at] = row(x, "likely", c[0].name, h, c.slice(1).map(called), x.was);
      });
      wait = wait.filter(undone);
    }
    wait.forEach(function (x) { out[x.at] = row(x, "none", "", "", [], x.was); });
    out.forEach(function (r) { R.seen.set(r.name, r); });
    return out;
  }
  function tally(rows, values) {
    var out = { rows: rows, n: rows.length, empty: 0, same: 0, took: 0, left: 0, sure: 0, likely: 0, none: 0 };
    rows.forEach(function (r) { out[r.state]++; }); arr(values).forEach(function (t) { var nm = name(t); if (!nm || nothing(nm)) out.empty++; });
    return out;
  }
  function propose(values, list, kept) { return tally(some(ready(list, kept), values), values); }
  function again(values, list, kept) {
    kept = clean(kept); var p = propose(values, list, kept), there = new Set(entries(values).map(function (t) { return t.name; })), inList = new Set(listed(list, kept));
    var open = p.rows.filter(function (r) { return r.state === "sure" || r.state === "likely" || r.state === "none"; });
    var out = { proposal: p, holds: [], waits: [], gone: [], anew: open.filter(function (r) { return !!r.was; }), fresh: open.filter(function (r) { return !r.was; }) };
    kept.took.forEach(function (pr) { (!inList.has(pr[1]) ? out.gone : there.has(pr[0]) ? out.holds : out.waits).push([pr[0], pr[1]]); });
    return out;
  }
  function how(a, b) { var r = some(ready([name(b)], null), [name(a)])[0]; return r ? r.how : ""; }
  function addable(nm, list, kept, o) {
    var W = WORDS[lang(o)]; nm = text(nm); if (!nm || nothing(nm) || !key(nm)) return W.needs;
    var r = some(ready(list, kept), [nm])[0];
    return !r ? W.needs : r.state === "same" ? W.has : r.state === "sure" ? fill(W.hasAs, { to: r.to }) : "";
  }
  function group(kept, list) {
    kept = clean(kept); var inList = list == null ? null : new Set(listed(list, kept)), map = {};
    kept.took.forEach(function (p) { if (!inList || inList.has(p[1])) Object.defineProperty(map, p[0], { value: p[1], enumerable: true, writable: true, configurable: true }); });
    return { kind: "group", of: kept.of, map: map, rest: "" };
  }

  // ---- the words, made here alone, in three languages until the screen's step moves them to the app's words
  var LANGS = ["en", "fr", "es"], WORDS = {
    en: {
      why: { same: "the same", "case": "the same, capitals aside", spaces: "the same, spaces aside", marks: "the same, punctuation aside", accents: "the same, without accents",
        form: "the same words, a company form", short: "the same words, a short ending that may be a company form", forms: "the same words, another company form", order: "the same words, another order", swap: "two letters swapped", letter: "one letter apart" },
      state: { same: "In the list", took: "Accepted", left: "Left as it is", sure: "Sure", likely: "Likely", none: "No match" },
      list: "the list", none: "No match. Add it to {list}, or leave it.", gone: "{was} is no longer in {list}. Add it to {list}, or leave it.", noNames: "No names found.",
      found: ["{n} name found", "{n} names found"], theSame: ["{n} the same", "{n} the same"], accepted: ["{n} accepted", "{n} accepted"], leftN: ["{n} left as it is", "{n} left as they are"], proposed: ["{n} proposed", "{n} proposed"], noMatch: ["{n} with no match", "{n} with no match"],
      holds: ["{n} accepted name holds", "{n} accepted names hold"], goneN: ["{n} right name is no longer in {list}", "{n} right names are no longer in {list}"], anew: ["{n} name to match again", "{n} names to match again"], fresh: ["{n} new name to look at", "{n} new names to look at"],
      colGone: "This column is no longer there.", notNames: "Only a column of names can be matched to a list.", noNamesYet: "This column has no names yet.",
      needs: "A name needs a letter or a digit.", has: "The list already has this name.", hasAs: "The list already has this name, written as {to}."
    },
    fr: {
      why: { same: "identique", "case": "identique, aux majuscules pr\u00e8s", spaces: "identique, aux espaces pr\u00e8s", marks: "identique, \u00e0 la ponctuation pr\u00e8s", accents: "identique, sans les accents",
        form: "les m\u00eames mots, une forme de soci\u00e9t\u00e9", short: "les m\u00eames mots, une terminaison courte qui peut \u00eatre une forme de soci\u00e9t\u00e9", forms: "les m\u00eames mots, une autre forme de soci\u00e9t\u00e9", order: "les m\u00eames mots, dans un autre ordre", swap: "deux lettres invers\u00e9es", letter: "une lettre de diff\u00e9rence" },
      state: { same: "Dans la liste", took: "Accept\u00e9", left: "Laiss\u00e9 tel quel", sure: "S\u00fbr", likely: "Probable", none: "Aucune correspondance" },
      list: "la liste", none: "Aucune correspondance. Ajoutez-le \u00e0 {list}, ou laissez-le.", gone: "{was} n\u2019est plus dans {list}. Ajoutez-le \u00e0 {list}, ou laissez-le.", noNames: "Aucun nom trouv\u00e9.",
      found: ["{n} nom trouv\u00e9", "{n} noms trouv\u00e9s"], theSame: ["{n} identique", "{n} identiques"], accepted: ["{n} accept\u00e9", "{n} accept\u00e9s"], leftN: ["{n} laiss\u00e9 tel quel", "{n} laiss\u00e9s tels quels"], proposed: ["{n} propos\u00e9", "{n} propos\u00e9s"], noMatch: ["{n} sans correspondance", "{n} sans correspondance"],
      holds: ["{n} nom accept\u00e9 tient toujours", "{n} noms accept\u00e9s tiennent toujours"], goneN: ["{n} bon nom n\u2019est plus dans {list}", "{n} bons noms ne sont plus dans {list}"], anew: ["{n} nom \u00e0 rapprocher de nouveau", "{n} noms \u00e0 rapprocher de nouveau"], fresh: ["{n} nouveau nom \u00e0 regarder", "{n} nouveaux noms \u00e0 regarder"],
      colGone: "Cette colonne n\u2019existe plus.", notNames: "Seule une colonne de noms peut \u00eatre rapproch\u00e9e d\u2019une liste.", noNamesYet: "Cette colonne n\u2019a pas encore de noms.",
      needs: "Un nom doit contenir une lettre ou un chiffre.", has: "La liste contient d\u00e9j\u00e0 ce nom.", hasAs: "La liste contient d\u00e9j\u00e0 ce nom, \u00e9crit {to}."
    },
    es: {
      why: { same: "igual", "case": "igual, salvo las may\u00fasculas", spaces: "igual, salvo los espacios", marks: "igual, salvo la puntuaci\u00f3n", accents: "igual, sin los acentos",
        form: "las mismas palabras, una forma societaria", short: "las mismas palabras, una terminaci\u00f3n corta que puede ser una forma societaria", forms: "las mismas palabras, otra forma societaria", order: "las mismas palabras, en otro orden", swap: "dos letras intercambiadas", letter: "una letra de diferencia" },
      state: { same: "En la lista", took: "Aceptado", left: "Se deja como est\u00e1", sure: "Seguro", likely: "Probable", none: "Sin coincidencia" },
      list: "la lista", none: "Sin coincidencia. A\u00f1\u00e1dalo a {list}, o d\u00e9jelo.", gone: "{was} ya no est\u00e1 en {list}. A\u00f1\u00e1dalo a {list}, o d\u00e9jelo.", noNames: "No se encontraron nombres.",
      found: ["{n} nombre encontrado", "{n} nombres encontrados"], theSame: ["{n} igual", "{n} iguales"], accepted: ["{n} aceptado", "{n} aceptados"], leftN: ["{n} se deja como est\u00e1", "{n} se dejan como est\u00e1n"], proposed: ["{n} propuesto", "{n} propuestos"], noMatch: ["{n} sin coincidencia", "{n} sin coincidencia"],
      holds: ["{n} nombre aceptado sigue valiendo", "{n} nombres aceptados siguen valiendo"], goneN: ["{n} nombre correcto ya no est\u00e1 en {list}", "{n} nombres correctos ya no est\u00e1n en {list}"], anew: ["{n} nombre por emparejar de nuevo", "{n} nombres por emparejar de nuevo"], fresh: ["{n} nombre nuevo por revisar", "{n} nombres nuevos por revisar"],
      colGone: "Esta columna ya no existe.", notNames: "Solo una columna de nombres puede emparejarse con una lista.", noNamesYet: "Esta columna a\u00fan no tiene nombres.",
      needs: "Un nombre necesita una letra o una cifra.", has: "La lista ya tiene este nombre.", hasAs: "La lista ya tiene este nombre, escrito {to}."
    }
  };
  function lang(o) { return o && LANGS.indexOf(o.lang) >= 0 ? o.lang : "en"; }
  function fill(t, v) { return t.replace(/\{(\w+)\}/g, function (m, k) { return has(v, k) ? String(v[k]) : m; }); }
  function say(what, v, o) {
    o = o || {}; var la = lang(o), W = WORDS[la], count = typeof o.count === "function" ? o.count : function (n) { return String(n); }, li = text(o.list, 80) || W.list;
    var s = function (n, forms) { return fill(forms[n === 1 || (la === "fr" && n === 0) ? 0 : 1], { n: count(n), list: li }); };      // French counts none as one
    if (what === "why") { var h = typeof v === "string" ? v : v && v.how; return has(W.why, h) ? W.why[h] : ""; }
    if (what === "state") return v && has(W.state, v.state) ? W.state[v.state] : "";
    if (what === "none") return v && v.was ? fill(W.gone, { was: v.was, list: li }) : fill(W.none, { list: li });
    if (what === "head") {
      v = v || {}; var n = v.n | 0; if (!n) return W.noNames;
      // each name counted once, under what it is: accepted before and left as it is are said apart, where there are any
      var line = [s(n, W.found), s(v.same | 0, W.theSame)]; if (v.took | 0) line.push(s(v.took | 0, W.accepted)); if (v.left | 0) line.push(s(v.left | 0, W.leftN));
      return line.concat([s((v.sure | 0) + (v.likely | 0), W.proposed), s(v.none | 0, W.noMatch)]).join(" \u00b7 ");
    }
    if (what === "again") {
      v = v || {}; var parts = [s(arr(v.holds).length, W.holds)];
      var rights = new Set(arr(v.gone).map(function (p) { return Array.isArray(p) ? p[1] : p; })).size;      // the right names that left, each once, however many names pointed to it
      if (rights) parts.push(s(rights, W.goneN));
      if (arr(v.anew).length) parts.push(s(v.anew.length, W.anew));
      if (arr(v.fresh).length) parts.push(s(v.fresh.length, W.fresh));
      return parts.join(" \u00b7 ");
    }
    return "";
  }
  P.masters = { FORMS: FORMS.concat(DOTTED), LANGS: LANGS, clean: clean, is: is, mark: mark, column: column, names: names, can: can, how: how, ready: ready, some: some, propose: propose, again: again,
    take: take, accept: accept, leave: leave, add: add, addable: addable, listed: listed, group: group, say: say };
})();
