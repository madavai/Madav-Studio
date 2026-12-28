// An old script as the old Studio writes them: it hangs what it offers on the shared name.
(function () {
  var P = (typeof window !== "undefined" ? (window.PORTAL = window.PORTAL || {}) : (globalThis.PORTAL = globalThis.PORTAL || {}));
  function add(a, b) { return a + b; }
  function twice(n) { return add(n, n); }
  P.sums = { add: add, twice: twice };
  P.half = function (n) { return n / 2; };
  P.spare = function () { return "nobody asks for this"; };
})();
