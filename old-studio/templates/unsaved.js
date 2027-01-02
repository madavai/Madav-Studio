// What was typed and not saved yet, kept on this device (PORTAL.unsaved; step SV1, docs/briefs/SV1.md: "What is typed is lost without a word on Back, another address, a reload or a closed tab").
// The one keeping (`keeper`), who is told as the page goes away (`leaving`) and from when it is, in words (`since`): packages/ground-keeping/src/unsaved-typed-kept.ts, a piece of unsaved-sheet-typed-changes.js,
// which stands right before this and is reached through the bridge. Here the page is handed to it, each thing asked at the moment it is needed, and the browser is heard.
//   typed(parts, n)          the words typed in kept parts of acts, the last ones first, `n` at the most, each cell's last alone -> { words: [...], more: how many others }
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
  function store() { return P.ingest && P.ingest.unsaved; }
  function dayOf(d) { return { year: d.getFullYear(), month: d.getMonth(), date: d.getDate(), hour: d.getHours(), minute: d.getMinutes() }; }
  var KEPT = P.cutUnsavedSheetTypedChanges.unsavedKept({
    store: store, later: function (run, ms) { return setTimeout(run, ms); }, forget: function (t) { clearTimeout(t); }, written: function () { return new Date().toISOString(); }, chance: function () { return Math.random(); },
    at: function (when) { return dayOf(new Date(when)); }, today: function () { return dayOf(new Date()); }, day: function (when) { return P.sources.when(when); }
  }), left = KEPT.left;
  // the one hearing of "the browser hides this page, or it goes away" (step HF6, point F343): every keeper writes then, and whoever asked is told (`left`)
  if (typeof addEventListener === "function") { addEventListener("pagehide", function () { left(true); }); if (typeof document !== "undefined") document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") left(false); }); }
  // the words typed, and a sheet's typed changes written as values and done again: unsaved-sheet-typed-changes.js (step 44), reached through the bridge; what they ask of a sheet is handed to them, and the clock
  var CHANGES = P.cutUnsavedSheetTypedChanges.typedChanges({
    rows: function (s) { return P.cells.rows(s); }, cols: function (s) { return P.cells.cols(s); }, raw: function (s, r, c) { return P.cells.raw(s, r, c); }, steps: function (s) { return P.cells.steps(s); },
    act: function (s, a) { return P.cells.act(s, a); }, sheet: function (t) { return P.cells.sheet(t); }, table: function (s) { return P.cells.table(s); }, now: function () { return Date.now(); }
  });
  var typed = P.cutUnsavedSheetTypedChanges.typed, mark = CHANGES.mark, part = CHANGES.part, replay = CHANGES.replay;
  if (store() && store().settle) store().settle();      // what a page that went away wrote beside the store goes into it as the app opens, whatever is opened next
  return { keeper: KEPT.keeper, leaving: KEPT.leaving, since: KEPT.since, typed: typed, mark: mark, part: part, replay: replay };
})();
