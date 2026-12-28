// An old script that has not moved: it asks the shared name for what another script offers, in the old Studio's ways.
(function () {
  var P = window.PORTAL, S = P.sums;
  P.total = function (list) { return (list || []).reduce(function (sum, n) { return S.add(sum, n); }, 0); };
  P.report = function (n) { return "twice " + PORTAL.sums.twice(n) + ", half " + P.half(n) + ", total " + P.total([n, n, 1]); };
})();
