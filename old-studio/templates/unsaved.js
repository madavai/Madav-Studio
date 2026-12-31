// What was typed and not saved yet, kept on this device (PORTAL.unsaved; step SV1, docs/briefs/SV1.md: "What is typed is lost without a word on Back, another address, a reload or a closed tab").
// `keeper` is the one keeping for whatever is changed and saved later, a data source's sheet first, a dashboard and a presentation after it: when it is written, brought back and let go is said here once,
// what is written is the place's. It knows no page and no sheet; its store is PORTAL.ingest.unsaved.
//
//   keeper(o) -> K            `o`: { id: what it is kept under;  base: what the thing as it was opened is known by, so that nothing is brought back onto another one;
//                             take(parts) -> null: nothing changed since `parts`, else { keep: how many of them stay, acts: one part more (a list of plain values; empty: none), and what the place needs to know the part by };
//                             redo(parts) -> { more(ms) -> done?, parts: the parts as they stand then }: the kept parts done again, a while at a time;  more() -> values that go with the head (a name);  held() -> true while nothing may be written;
//                             full(on) -> told once as the browser has no room to keep it (true), and as it has again (false) }
//     K.soon()                something changed: written once nothing was changed for half a second, never at a key;  K.now() at once (the page is left; heard by itself as the browser hides or closes it)
//     K.back(going)           -> a promise of what was found: "" nothing, "other" it was kept of another one than this (put aside whole, never written over), "back" it is done again; `going(true)` as it begins, `going(false)` as it ends
//     K.over(drop)            the end of it: `drop` where it was saved or let go, else it stays kept
//   leaving(fn) -> off()     `fn(going)` is told as the browser hides the page (false) or the page goes away (true), after the keepers wrote: the one hearing of it (step HF6)
//   typed(parts, n)          the words typed in kept parts of acts, the last ones first, `n` at the most, each cell's last alone -> { words: [...], more: how many others }
//   since(head)               from when it is, in words: "14:20", another day "22 Dec 2026, 14:20"
//
// The rest are pure rules of a sheet: values in, values out. A sheet of PORTAL.cells that is followed notes each act it was made by
// (PORTAL.cells.follow, steps); here the acts since the sheet was opened are written as plain values, in parts: what is kept already stands, what came since is one more part, and an
// Undo takes the parts it took back away. So a word typed in a sheet of 250,000 rows keeps that word. Checked by tools/check-unsaved.mjs (tests/test_unsaved.py).
//
//   mark(sheet)               what the opened sheet is known by, so that acts are never done again on another one: its size, its headings and its first and last rows
//   part(parts, nodes)        parts  what is kept, in its order: [{ end: the node it ends at, n: how many acts stand up to there }];  nodes  the steps of the sheet as it stands now
//     -> null: nothing changed; else { keep: how many parts stay, acts: the acts of the one part more (none: an Undo alone), end, n, whole: false where an act could not be written }
//   replay(parts, sheet)      the kept parts of acts ([[act, ...], ...]) done again on the opened sheet -> { more(ms): done? , sheet(), ends: [{ end, n }], trail: [{ s: the sheet before an act, at: its cell }], the last
//                             fifty: the steps Undo takes back one by one, as before }, a while at a time
PORTAL.unsaved = (function () {
  "use strict";
  var P = PORTAL;
  var REST = 500, LIVE = [], EARS = [];
  function store() { return P.ingest && P.ingest.unsaved; }
  function keeper(o) {
    var K = { id: o.id }, parts = [], t = 0, off = false, busy = false, last = "", full = false, was = "", by = Math.random().toString(36).slice(2, 10), more = function () { return o.more ? o.more() : {}; }, headOf = function (m) { return Object.assign({ when: new Date().toISOString(), base: o.base, by: by }, m); };
    function tell(no) { if (off || no === full) return; full = no; if (o.full) o.full(no); }      // no room in the store, or none beside it for the last words as the page goes away
    K.soon = function () { if (off) return; clearTimeout(t); t = setTimeout(K.now, REST); };
    K.now = function (going) {
      clearTimeout(t); var I = store(), q, m, n = 0, l; if (off || !I || (o.held && o.held())) return;
      if (busy) { q = going === true && o.take([]); m = more(); if ((q && q.acts.length) || (going === true && m.bar)) I.put(K.id, headOf(m), -1, q ? q.acts : [], true); return; }      // the page goes away while the store is still asked what was kept: what is typed goes after it, whatever that is
      if (going === true) {      // and what was sent to the store and not confirmed yet goes along, or the browser drops it half written
        q = o.take(parts); if (q) { parts = parts.slice(0, q.keep); if (q.acts.length) parts.push(q); } while (n < parts.length && !parts[n].acts.length) n++; m = more(); l = parts.slice(n).reduce(function (a, p) { return a.concat(p.acts); }, []);
        if (!parts.length && !m.bar) { if (q) I.drop(K.id); return; } if (q || l.length || JSON.stringify(m) !== last) { last = JSON.stringify(m); I.put(K.id, headOf(m), n, l, true, was || undefined).then(null, function () {}); } return;
      }
      m = more(); q = o.take(parts) || ((parts.length || m.bar) && JSON.stringify(m) !== last ? { keep: parts.length, acts: [] } : null); if (!q) return;
      parts = parts.slice(0, q.keep); if (q.acts.length) parts.push(q); last = JSON.stringify(m); if (!parts.length && !m.bar) { I.drop(K.id); return; }
      I.put(K.id, headOf(m), q.keep, q.acts, false).then(function (on) { if (on !== false) q.acts = []; if (on === false && !off) { parts = []; K.now(); } else tell(!!I.room && !I.room()); }, function () { parts = []; last = ""; tell(true); });      // another window wrote its own there since: all of this one's is written, never one's parts after the other's
      // what is written is not held here a second time: it is let go as the store says it is in
    };
    K.over = function (drop) { clearTimeout(t); off = true; LIVE = LIVE.filter(function (x) { return x !== K; }); if (drop && store()) store().drop(K.id); };
    K.back = function (going) {
      var I = store(); if (!I) return Promise.resolve(""); busy = true;
      return I.get(K.id, o.base).then(function (k) {
        if (off || !k || !(k.parts.length || k.head.bar)) { busy = false; K.soon(); return ""; } if (k.head.base !== o.base) return I.aside(K.id).then(function () { busy = false; K.soon(); return "other"; }); if (going) going(true, k.head);
        return new Promise(function (ok) { var R = o.redo(k.parts); (function on() { if (off) { ok(""); return; } if (!R.more(24)) { setTimeout(on, 0); return; } parts = R.parts.map(function (x) { return Object.assign({}, x, { acts: [] }); }); last = JSON.stringify(more()); was = k.head.by || "-"; I.put(K.id, Object.assign({}, k.head, { by: by, lost: undefined }), k.parts.length, [], false, was).then(function (on) { was = ""; if (on === false && !off) { parts = []; K.now(); } }, function () { parts = []; was = ""; }); busy = false; if (going) going(false); ok("back"); K.soon(); })(); });      // whose they are now is written meanwhile (`was`: whose they were until then): the reader never waits for it
     
      });
    };
    K.busy = function () { return busy; };      // the store is still asked, or what it had is done again
    LIVE.push(K); if (store() && store().room && !store().room()) setTimeout(function () { tell(true); }, 0); return K;
  }
  function since(head) { var d = new Date(head.when), two = function (n) { return (n < 10 ? "0" : "") + n; }; return (d.toDateString() === new Date().toDateString() ? "" : P.sources.when(head.when) + ", ") + two(d.getHours()) + ":" + two(d.getMinutes()); }
  // the one hearing of "the browser hides this page, or it goes away" (step HF6, point F343): the keepers above write then, and whatever else keeps a moment after a change
  // (a slide's editing screen) asks here to be told, never the browser itself. `fn(going)`: true as the page goes away for good -> a function that ends the asking
  function leaving(fn) { EARS.push(fn); return function () { EARS = EARS.filter(function (x) { return x !== fn; }); }; }
  function left(going) { LIVE.forEach(function (K) { K.now(going || undefined); }); EARS.slice().forEach(function (fn) { try { fn(going); } catch (e) {} }); }
  if (typeof addEventListener === "function") { addEventListener("pagehide", function () { left(true); }); if (typeof document !== "undefined") document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") left(false); }); }
  // the words typed, and a sheet's typed changes written as values and done again: unsaved-sheet-typed-changes.js (step 44), reached through the bridge; what they ask of a sheet is handed to them, and the clock
  var CHANGES = P.cutUnsavedSheetTypedChanges.typedChanges({
    rows: function (s) { return P.cells.rows(s); }, cols: function (s) { return P.cells.cols(s); }, raw: function (s, r, c) { return P.cells.raw(s, r, c); }, steps: function (s) { return P.cells.steps(s); },
    act: function (s, a) { return P.cells.act(s, a); }, sheet: function (t) { return P.cells.sheet(t); }, table: function (s) { return P.cells.table(s); }, now: function () { return Date.now(); }
  });
  var typed = P.cutUnsavedSheetTypedChanges.typed, mark = CHANGES.mark, part = CHANGES.part, replay = CHANGES.replay;
  if (store() && store().settle) store().settle();      // what a page that went away wrote beside the store goes into it as the app opens, whatever is opened next
  return { keeper: keeper, leaving: leaving, since: since, typed: typed, mark: mark, part: part, replay: replay };
})();
