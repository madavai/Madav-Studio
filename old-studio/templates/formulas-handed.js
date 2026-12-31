// The later functions handed to the one formula engine (PORTAL.formula.more), each set by a call of its own: some 150 rarer ones, then those whose answer fills several cells. Their rules stand in
// packages/ground-formulas (made here as morefns.js and fillfns.js, which stand right before this). Read after the shell (the script `shell-formulas`); a downloaded file carries it where a formula of it asks for one.
PORTAL.formula.more(PORTAL.cutMorefns.laterFunctions({ web: function (address) { return PORTAL.canvas && PORTAL.canvas.web ? PORTAL.canvas.web(address) : ""; } }));
PORTAL.formula.more(PORTAL.cutFillfns.fillingFunctions);
