// An old script with a fault made for the check: it writes to a figure it was handed. It is strict, as the old Studio's scripts are.
(function () {
  "use strict";
  var P = window.PORTAL;
  P.marks = { clear: function (figures) { figures.rows[0].v[0] = 0; return figures.rows[0].v[0]; }, first: function (figures) { return figures.rows[0].v[0]; } };
})();
