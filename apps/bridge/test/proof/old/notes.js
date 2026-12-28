// An old script that hangs one name of its own, one under another script's name only where that home stands
// (a downloaded file takes this script and not the home), and one under a name that is always there.
(function () {
  var P = window.PORTAL;
  P.notes = { say: function (text) { return "said " + text; } };
  if (PORTAL.log) PORTAL.log.moved = function (line) { return line + " (moved)"; };
  P.views.count = function () { return 3; };
})();
