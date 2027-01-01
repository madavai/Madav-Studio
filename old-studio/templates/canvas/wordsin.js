  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: wordsIn
  uses model.js: G, LIMITS, r2, webOf
  uses tabletools.js: cssDecl, hat
  */
  // ---- words copied in another program, as the values of a text: packages/ground-reading/src/wordsin-copied-words.ts, handed the canvas's rules and those of pasted cells.
  // No other place reads a copy's words
  var wordsIn = G.PORTAL.cutCellsTableRules.copiedWords({ LIMITS: LIMITS, r2: r2, webOf: webOf, cssDecl: cssDecl, hat: hat });
