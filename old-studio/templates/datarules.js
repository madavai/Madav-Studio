// Checks on a data source (PORTAL.datarules): what a column of a table should hold, said as values, and the rows where it does not. Their rules stand in datarules-check-result-said.js (step 41), beside the words they
// are said in (step 32), reached through the bridge: `packages/ground-counting/src/datarules.ts`. What they ask of what has not moved is handed in here. Checked by tools/check-datarules.mjs (tests/test_datarules.py).
// Not in a downloaded file
/*app<*/
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  var SAID = P.cutDatarulesCheckResultSaid;
  P.datarules = SAID.dataRules({
    words: SAID,
    form: function () { return P.profile && P.profile.form; }, empty: function () { return P.profile && P.profile.empty; }, did: function (k) { if (P.ledger && P.ledger.did) P.ledger.did(k); }
  });
})();
/*>app*/
