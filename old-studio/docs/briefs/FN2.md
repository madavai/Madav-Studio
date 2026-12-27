# FN2 and FN3: every function but the specialist ones (two workers' brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Read `docs/briefs/FN1.md`, `docs/briefs/FS1.md`, `docs/briefs/FV1.md`, the rules `data-formula.md` (FN1's part whole), `data-sheet.md`, `everywhere.md`, `docs/briefs/DA.md` ("How a worker works with the coordinator").

## The owner's words (23 December 2026, about 21:10 to 21:20 UTC)

"How big is the worker complexity to include every formula option [a spreadsheet program] provides today in our Studio?" Answered: about 500 there, 132 here; the specialist ones left out. Then: "Can you add all of those formulas so that, except for very, very specialized users, the rest of the users should not feel there are some formulas missing in this studio? I want all of those formulas. Except for really, really specialist ones, which may be rare usage, you can ignore them, but the rest, I want it to be added into our studio."

## FN2: an answer that fills several cells (`claude/da-fn2`, decisions 9656 to 9667; the stronger model: the engine learns something new)

- **The sheet learns that one formula may answer with several cells**: the formula stands in its first cell, its answer lies over the empty cells beside and under it; those cells show it and cannot be typed into singly (the reason in kind words, a press leads to the first cell); one of them already full: the first cell says "There is something in the way", which cell, and does nothing else; the answer grows and shrinks with its data; it is read by other formulas whole (`D2#`) and by its cells; sorting, filtering, a row put in or taken out, copying, Undo, a chart, a dashboard's table, a slide's table, a workbook both ways and CSV each have one rule, written first. At 250,000 rows by slices and counts.
- **Its functions**: FILTER, SORT, SORTBY, UNIQUE, SEQUENCE, TRANSPOSE, TAKE, DROP, CHOOSECOLS, CHOOSEROWS, VSTACK, HSTACK, TOCOL, TOROW, WRAPROWS, WRAPCOLS, EXPAND, TEXTSPLIT, RANDARRAY, FREQUENCY, MODE.MULT, MMULT, TREND, GROWTH, LINEST, GROUPBY, PIVOTBY; whole ranges worked out cell by cell in every function there is (`=A2:A9*B2:B9`), XLOOKUP and INDEX giving a whole row; LET, and LAMBDA with MAP, REDUCE, SCAN, BYROW, BYCOL, MAKEARRAY.
- Send the rules (a page of cases as values, each with what the reader is told) to the coordinator before the drawing.

## FN3: the single answers still missing (`claude/da-fn3`, decisions 9668 to 9679; the standard model at high effort)

Lines of the one table (`FNS`), each with its plain sentence, its example, its words to be found by, and what the formula panel asks of it (FV1), in three languages; its rule by the published definition, its cases in `tests/formula_cases.json`; known by its name in a workbook both ways.
- **Finding**: XMATCH, OFFSET, INDIRECT (this source's cells and named tabs alone, never an address outside), ADDRESS, AREAS, FORMULATEXT, HYPERLINK (as the app's one link rule allows).
- **Figures**: RAND, RANDBETWEEN (worked out again only when the sheet is, said so), SUMSQ, SUMXMY2, SUMX2MY2, SUMX2PY2, SERIESSUM, QUOTIENT, GCD, LCM, FACT, COMBIN, COMBINA, PERMUT, AGGREGATE, CEILING.MATH, FLOOR.MATH, ROMAN, ARABIC, BASE, DECIMAL, CONVERT, SIN, COS, TAN, ASIN, ACOS, ATAN, ATAN2, SINH, COSH, TANH, RADIANS, DEGREES, SQRTPI.
- **Many figures**: AVERAGEA, MAXA, MINA, STDEVA, VARA, MODE.SNGL, RANK.EQ, RANK.AVG, PERCENTILE.INC, PERCENTILE.EXC, QUARTILE.INC, QUARTILE.EXC, PERCENTRANK, PERCENTRANK.INC, PERCENTRANK.EXC, CORREL, PEARSON, RSQ, SLOPE, INTERCEPT, STEYX, FORECAST, FORECAST.LINEAR, COVARIANCE.P, COVARIANCE.S, TRIMMEAN, HARMEAN, AVEDEV, DEVSQ, SKEW, KURT, STANDARDIZE, NORM.DIST, NORM.INV, NORM.S.DIST, NORM.S.INV, CONFIDENCE.NORM, BINOM.DIST, POISSON.DIST, with their older names.
- **Days**: DATEVALUE, TIMEVALUE, DAYS360, YEARFRAC, NETWORKDAYS.INTL, WORKDAY.INTL.
- **Money**: IPMT, PPMT, CUMIPMT, CUMPRINC, SLN, SYD, DB, DDB, VDB, EFFECT, NOMINAL, XNPV, XIRR, MIRR, RRI, PDURATION, FVSCHEDULE, DOLLARDE, DOLLARFR.
- **Words**: CONCATENATE, FIXED, DOLLAR, T, N, UNICHAR, UNICODE, VALUETOTEXT, ARRAYTOTEXT, REGEXTEST, REGEXEXTRACT, REGEXREPLACE (a pattern that could run for ever is refused in words), ENCODEURL.
- **Yes and no**: TRUE, FALSE, ISERR, ISLOGICAL, ISNONTEXT, ISFORMULA, ISREF, TYPE, ERROR.TYPE, SHEET, SHEETS, CELL (what is of use here), the older sums over a list with its conditions (DSUM, DCOUNT, DCOUNTA, DAVERAGE, DMAX, DMIN, DGET).

**Left out, named to the owner**: engineering (BESSEL…, complex numbers IM…, bits BIT…, HEX2DEC and its like), bonds and bills (ACCRINT, COUP…, PRICE…, YIELD…, DURATION, TBILL…, ODD…, DISC, INTRATE, RECEIVED), the rarer distributions and tests (BETA…, GAMMA…, WEIBULL, HYPGEOM, F., T., CHISQ., Z.TEST), cubes (CUBE…), what fetches from the web (WEBSERVICE, STOCKHISTORY and the like), two-byte letters (ASC, DBCS, PHONETIC), GETPIVOTDATA. A brought file that uses one keeps the file's last result and says so, as today.

## Both

- The two meet in `templates/formula.js`: FN3 adds its lines in a table of its own, as FN1 did (`MOST`); FN2 owns the reading and the working out. FV1's words stand beside the cards: a check holds that every function has them.
- The list of functions opens by what they do, the most used first; what a beginner sees first does not grow.
- Everything after the first screen; the start's ceiling is 6,430 KB: say both figures.
- Checks: each function by its cases (the definition's own examples), wrong values, empty cells, whole columns, 250,000 rows by counts; a workbook out and in; `check-cells`, `check-help`, `check-canvas`, `check-tables`, `check-deckfile`, tokens, build, all unit tests; the blocks FN1, FS1, FS2, N15c, N15f and one of its own. By hand with a real mouse.
- Rules and Help written. No product name of another company in any file. A draft pull request, ready when the checks pass; report to the coordinator. Do not merge.

**Also in this step** (added 25 December 2026, from FN3's review, comment 8073663430 on #1306): F634, a range that ends in OFFSET; F635, four answers at their edges; F636, three sentences of the reference and a case for every unit of CONVERT.
