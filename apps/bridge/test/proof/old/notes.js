// An old script that hangs one name of its own, one under another script's name only where that home stands
// (a downloaded file takes this script and not the home), and one under a name that is always there.
// The home keeps a place for both: `moved: null` and a default `tail`. This script writes over them.
(function () {
  var P = window.PORTAL;
  P.notes = { say: function (text) { return "said " + text; } };
  if (PORTAL.log) {
    PORTAL.log.moved = function (line) { return line + " (moved)"; };
    PORTAL.log.tail = function () { return "the last line"; };
  }
  P.views.count = function () { return 3; };
})();
