// One profile of a table (PORTAL.profile): the facts of every column and what is off in it. Its rules stand in profile-findings-facts-said.js (step 41), beside the words they are said in (step 33), reached through
// the bridge: `packages/ground-counting/src/profile.ts`. What they ask of what has not moved is handed in here. Read by About this data (views/lib/widgets/reading.js), Bring your figures and the Data Factory; never a
// second reader of a table beside it (tests/test_core_engine.py). Checked by tools/check-profile.mjs (tests/test_profile.py)
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  var SAID = P.cutProfileFindingsFactsSaid, ASK = { words: SAID, add: function (a, x) { return P.exact && P.exact.add ? P.exact.add(a, x) : a + x; }, header: function (t) { return P.sources.header(t); } };
  var R = SAID.profileRules(ASK);
  P.profile = { of: R.of, one: R.one, quality: R.quality, say: R.say, line: R.line, shape: R.shape, empty: R.empty, written: R.written, form: R.form };
  /*app<*/
  // what a column's card says beyond the facts, and a figure of a column with two units: not in a downloaded file
  ASK.worded = R.worded; P.profile.id = R.id; P.profile.alike = R.alike; P.profile.more = R.more; P.profile.rows = R.rows;
  /*>app*/
})();
