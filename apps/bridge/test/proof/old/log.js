// An old script that is the home of what another script hangs under it, as the old Studio's history is for what was said.
(function () {
  var P = window.PORTAL;
  P.log = { lines: [], moved: null, tail: function () { return "the default"; }, add: function (line) { this.lines.push(PORTAL.log.moved ? PORTAL.log.moved(line) : line); return this.lines.length; } };
  P.log.size = function () { return P.views.count(); };
  P.log.last = function () { return P.log.tail(); };
  P.log.say = function (text) { return P.notes.say(text); };
})();
