  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: colAZ, colNo, curSign, CVS, flOf, FLS, fmLex, fmSay, fmShift, FORMULA, formula, laid, NF_FR, NFS, numSay, refSay, roundUp, SIDES, table,
    tbody, tcalc, tcols, tcover, tdate, tdays, tdfmt, tdOf, tfig, tfmt, thid, tkey, tnum, TPAD, tput, tres, TRULES, tsay, TSTYLE, TSTYLES, ttick
  uses model.js: CELLS, colour, fmt, G, isObj, LIMITS, num, runs, whole, words
  uses tabletools.js: tshow
  uses guides.js: orderOf, RUNS_ON
  */
  // ---- a table (a slide's own: plan step S13a), its look (S13b), its cells, figures and dates (S13c, N15b), its filters' and tools' kept
  // values (N15a, N15d) and what a cell says: their rules stand in templates/cells.js (PORTAL.cells.rules, step TE1a of the one table
  // engine: the owner, 23 December 2026, "one table engine"), the canvas's part right after the formula rules. The canvas hands in
  // what they ask of it, once, and keeps every name, read from there (never a second definition), so nothing that asks the canvas
  // changes
  var TRULES = G.PORTAL.cells.rules;
  TRULES.reads(function () { return { LIMITS: LIMITS, CELLS: CELLS, RUNS_ON: RUNS_ON, isObj: isObj, num: num, whole: whole, words: words, colour: colour, fmt: fmt, runs: runs, orderOf: orderOf, tres: tres }; });
  var TMIN = TRULES.TMIN, TPAD = TRULES.TPAD, HAIR = TRULES.HAIR, FIRM = TRULES.FIRM, RULE = TRULES.RULE, TSTYLES = TRULES.TSTYLES, TSTYLE = TRULES.TSTYLE, TPARTS = TRULES.TPARTS, CELL_F = TRULES.CELL_F, SIDES = TRULES.SIDES, NFS = TRULES.NFS, CVS = TRULES.CVS, NF_P = TRULES.NF_P, NF_NG = TRULES.NF_NG, NF_FR = TRULES.NF_FR, CV_OP = TRULES.CV_OP, FLS = TRULES.FLS, nfOf = TRULES.nfOf, cvOf = TRULES.cvOf, edgeOf = TRULES.edgeOf, cellOf = TRULES.cellOf, table = TRULES.table, dvOf = TRULES.dvOf, flOf = TRULES.flOf;
  // a table's columns as they are drawn, in inches: a width of its own where it has one, else an equal share of what is left (never less
  // than a sliver); together always the table's own width (widths that say more or less are brought to it in proportion). One rule for
  // the renderer, the editing screen and the presentation file
  // Since step N15d a hidden column is drawn nought wide, and the columns that show share the table's width as they would without it
  function tcols(q) {
    var n = q.rows && q.rows[0] ? q.rows[0].length : 1, cw = Array.isArray(q.cw) ? q.cw : [], own = 0, autos = 0, i, out = [], H = thid(q).c;
    for (i = 0; i < n; i++) { if (H[i]) continue; if (cw[i] > 0) own += cw[i]; else autos++; }
    var auto = autos ? Math.max(TMIN, (q.w - own) / autos) : 0, all = own + autos * auto, k = all > 0 ? q.w / all : 1;
    for (i = 0; i < n; i++) out.push(H[i] ? 0 : (cw[i] > 0 ? cw[i] : auto) * k);
    return out;
  }
  var MON = TRULES.MON, DAY0 = TRULES.DAY0, thid = TRULES.thid, tcover = TRULES.tcover, moneySigns = TRULES.moneySigns, tnum = TRULES.tnum, tdays = TRULES.tdays, tfig = TRULES.tfig, tkey = TRULES.tkey, slant = TRULES.slant, roundUp = TRULES.roundUp, apartBy3 = TRULES.apartBy3, curSign = TRULES.curSign, tfmt = TRULES.tfmt, monthOf = TRULES.monthOf, dayNo = TRULES.dayNo, tdate = TRULES.tdate, tdfmt = TRULES.tdfmt, tdOf = TRULES.tdOf, tbody = TRULES.tbody, ttick = TRULES.ttick, tsay = TRULES.tsay;

  // a cell's words where they are more than a run of text on a line (step TE3b), for the renderer and the sheet alike: `lr` accounting's two pieces (`tacc`), the
  // sign at the left and the figure at the right (`less`: room left before them for an arrow); `dir` what `box` holds turned up or down by half a
  // right angle, in the room the one rule says (`slant`), leaning over the next cell where its own is narrow
  function laid(box, lr, dir, less) {
    var D = box.ownerDocument, sp = function (into, t) { var e = into.appendChild(D.createElement("span")); if (t) e.textContent = t; return e; }, h = slant(box.textContent) + "em", b = D.createElement("span"), a, c;
    if (lr) {
      box.textContent = ""; a = sp(box); a.style.cssText = "display:inline-flex;justify-content:space-between;gap:.4em;white-space:nowrap;font-variant-numeric:tabular-nums;width:" + (less ? "calc(100% - 1.2em)" : "100%"); a.setAttribute("data-acc", "");
      sp(a, lr[0]); c = sp(a, lr[1]); if (lr[2]) { b = sp(c, lr[2]); b.style.visibility = "hidden"; b.setAttribute("aria-hidden", "true"); } return;
    }
    while (box.firstChild) b.appendChild(box.firstChild); a = sp(box); a.appendChild(b); a.style.cssText = "display:inline-block;position:relative;vertical-align:top;height:" + h + ";width:min(100%," + h + ")"; box.style.overflow = "visible"; a.setAttribute("data-turn", dir);
    b.style.cssText = "position:absolute;left:.9em;white-space:nowrap;" + (dir === "u45" ? "bottom:0;transform-origin:0 100%;transform:rotate(-45deg)" : "top:0;transform-origin:0 0;transform:rotate(45deg)");
  }

  // ---- a table's formulas (plan step N15c): their rules stand in templates/formula.js (PORTAL.formula, step DA4a1: the owner's "Allow
  // this one move"), the canvas's first part. The table hands in how it reads a figure and a date, and keeps its names as thin calls
  G.PORTAL.formula.reads(function () { return { LIMITS: LIMITS, MON: MON, DAY0: DAY0, RUNS_ON: RUNS_ON, tnum: tnum, tfig: tfig, tdate: tdate, tdOf: tdOf, dayNo: dayNo, roundUp: roundUp, apartBy3: apartBy3, thid: thid, tshow: tshow }; });
  var FORMULA = G.PORTAL.formula;
  function colNo(s) { return FORMULA.colNo(s); }
  function colAZ(c) { return FORMULA.colAZ(c); }
  function refSay(r) { return FORMULA.ref(r); }
  function fmLex(s) { return FORMULA.lex(s); }
  function numSay(v) { return FORMULA.numSay(v); }
  function tcalc(q) { return FORMULA.tcalc(q); }
  function tres(q) { return FORMULA.tres(q); }
  function tput(q) { return FORMULA.tput(q); }
  function fmSay(text, one, two) { return FORMULA.say(text, one, two); }
  function fmShift(text, dr, dc) { return FORMULA.shift(text, dr, dc); }
  function fmKnown(text) { return FORMULA.known(text); }
  var formula = { known: FORMULA.known, shift: FORMULA.shift, snap: FORMULA.snap, follow: FORMULA.follow, dated: FORMULA.dated, names: FORMULA.names, errors: FORMULA.errors, addr: FORMULA.addr, at: FORMULA.at };

