// A data source before and after a newer file compared (PORTAL.newer), put together for the page. What is kept of a comparison, cleaned, has moved (`packages/ground-values/src/newer-kept-comparison-cleaned.ts`), and the comparing itself too (`packages/ground-counting/src/newer.ts`). Pure: values in, values
// out; no page, no element, no store, no clock, no model. RULES BUILT, SCREEN TO COME: not yet read by the page (no line of templates/shell.html). Checked by tools/check-newer.mjs (tests/test_newer.py)
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {}), MADE = P.cutNewerSentencesThreeLanguages;
  // how two tables are compared, and the words of it, stand in newer-sentences-three-languages.js (steps 41 and 33), reached through the bridge
  var R = MADE.newerRules({ 
    versions: function () { var V = P.versions; return { match: V.match, rowKey: V.rowKey, changed: V.changed }; }, sources: function () { var S = P.sources; return { cells: S.cells, labelled: S.labelled }; },
    profile: function () { var F = P.profile; return { one: F.one, id: F.id, alike: F.alike, more: F.more, rows: F.rows }; }, twice: function () { return P.ledger && P.ledger.twice; }
  });
  // what is kept of a comparison, cleaned (step 59), stands there too: it asks for the kinds of the finds, in their order
  var KINDS = R.KINDS, WORDS = MADE.NEWER_WORDS, C = MADE.keptComparison({ KINDS: KINDS });
  P.newer = { KINDS: KINDS, ACTS: R.ACTS, WORDS: WORDS, MOVED: R.MOVED, compare: R.compare, acts: R.acts, say: MADE.newerSay, line: MADE.newerLine, keep: C.keep, clean: C.clean };
  if (P.shell && P.shell.lang && P.shell.lang.more) P.shell.lang.more(WORDS);
})();
