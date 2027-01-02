// What a filter is (PORTAL.filters): its rules put together for the page. How it is cleaned has moved (`packages/ground-values/src/filters-filter-cleaned.ts`), and what it lets through too (`packages/ground-counting/src/filters.ts`, which says how a filter is kept).
PORTAL.filters = (function () {
  // how a filter is cleaned, what it lets through and its words stand in filters-filter-said-words.js (steps 59, 41 and 32), reached through the bridge. The cleaner asks the other for `ends`, the first and the
  // last day of a day or a month by their numbers, and is told it as soon as it is there: no filter is cleaned before
  var SAID = PORTAL.cutFiltersFilterSaidWords, ASK = {}, C = SAID.filterCleaner(ASK);
  var MADE = SAID.filterRules({ words: SAID, exact: function () { var E = PORTAL.exact; return E ? { S: E.S, add: E.add } : null; }, clean: C.clean, rule: C.rule, figure: C.figure }), R = MADE.filters; ASK.ends = MADE.ends;
  R.clean = C.clean; R.rule = C.rule; R.figure = C.figure;
  return R;
})();
