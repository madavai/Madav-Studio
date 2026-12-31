// How a formula works, in plain words (PORTAL.formula.how): the rules stand in packages/ground-formulas/src/fhow.ts, the sentences in packages/ground-words. Made here once, and the
// sentences handed to the app's one list of words as they are read. Read after the first screen, with the card (templates/fcard.js), in `shell-tcards`; never in a downloaded file.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, F = G.PORTAL.formula, SPOKEN = G.PORTAL.cutFhowSentencesPartsRemedies;
  F.how = SPOKEN.howFormulasWork({ said: SPOKEN, all: function () { return F.all; } });
  if (G.PORTAL.shell && G.PORTAL.shell.lang && G.PORTAL.shell.lang.more) G.PORTAL.shell.lang.more(F.how.list.said);
})();
