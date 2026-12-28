# FN1: the functions people use most, and a sum in one press (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The first piece of the owner's second round ("the most used additions", `docs/handoff-data.md`, D-23, fourth part, and "The owner's answers to
D-22, D-23 and D-24"). Read `.claude/rules/data-formula.md`, `.claude/rules/data-sheet.md`, `.claude/rules/canvas.md` (N15c, DA4a1, DA4b, FC1) with the parts of `docs/reference/` they name, `docs/briefs/FS1.md`, `docs/briefs/TE.md`; then `CLAUDE.md`, `AGENTS.md`
(worker), `.claude/rules/everywhere.md`. Decisions 9522 to 9533. Branch `claude/da-fn1`. Starts now; **it merges after FS2b (#892), which moves the card's own part of `templates/formula.js` into `templates/fpicks.js`, and TE2d (#891), which moves the sheet's drawing into
`templates/gridsheet.js`**: read both branches first, write new functions as lines of `FNS` alone, and leave the parts they move until they are on `main`.

## The owner's words

"I need more [of a spreadsheet program's] capabilities: more formulas, more formatting. I want to make data sources and tables such that people may not need [a spreadsheet program] anymore, so get me the best, most used, must-use functionalities." "Make those formulas intuitive ...
where the user has to understand the formula."

## What the owner sees

- **The formula engine knows about 60 functions more**, in a data source, on a slide's and a dashboard's table alike, typed or chosen in "Every function", each with one plain sentence of what it does and one example, in English, French and Spanish:
  - *By conditions*: MAXIFS, MINIFS, SUMPRODUCT, SUBTOTAL; *order*: LARGE, SMALL, PERCENTILE, QUARTILE, MODE; *spread*: STDEV, VAR (the sample's and the whole's form of each); GEOMEAN.
  - *Deciding*: IFNA, SWITCH, CHOOSE, XOR; *asking*: ISERROR, ISNA, ISEVEN, ISODD, NA; *looking up*: HLOOKUP, LOOKUP, ROW, COLUMN, ROWS, COLUMNS.
  - *Rounding and figures*: CEILING, FLOOR, MROUND, TRUNC, SIGN, EVEN, ODD, EXP, LN, LOG, LOG10, PI.
  - *Words*: SEARCH, REPLACE, EXACT, REPT, CHAR, CODE, CLEAN, TEXTBEFORE, TEXTAFTER, NUMBERVALUE.
  - *Days and times*: NOW, TIME, HOUR, MINUTE, SECOND, WEEKNUM, ISOWEEKNUM, WORKDAY, NETWORKDAYS.
  - *Money over time*: PMT, PV, FV, NPER, RATE, NPV, IRR.
- **Three more sentences by headings** (FS1's cards): Largest where and Smallest where (MAXIFS, MINIFS), Working days between (NETWORKDAYS). Never a card for each function: the rest are found by the field over the cards.
- **A sum in one press**: with a column or a range chosen, or the empty cell under or beside figures in hand, one press (the tile Sum in the card Formula, the right click, Alt and =) puts the total where a reader would look for it: under a column, beside a row, into the cell in hand; the
  range it took is lit; Average, Count, Largest and Smallest stand in the small list beside it. One act, one Undo; what stands there is never written over: it is said.

## How

- **Each function is one line of `FNS`** in the form of those that are there (how many parts, its rule, its flags, its name in a downloaded file where the format asks for a prefix); no function reads a clock but through the one way TODAY has; none calls itself without an end: RATE and IRR
  try at most 100 times, then #NUM!.
- **What a spreadsheet program answers is the measure**: for each function at least four cases with the answer the format's published definition gives (a usual one, an empty cell, words among figures, an error in, a wrong number of parts), in a table a check reads. **Where a definition
  and what people expect part (the week's first day, CEILING of a figure below zero, PERCENTILE between two values), follow the definition and say it in the function's sentence.** What cannot be known for certain is said in the report, never guessed.
- **Days** are the engine's days as they are read today (words, `date` formats, a month); a time is the day's part, shown by the cell's own format; say what a time looks like without one.
- **SUBTOTAL** leaves out the rows a filter hides and the other SUBTOTAL cells in its range, as its definition says; it asks the one rule of what shows (`PORTAL.cells`, `tshow`), and is worked out anew when a filter changes. A reader's own filter in a data source's view changes nothing kept, so there it answers
  for what the sheet itself hides.
- **At 250,000 rows none passes over a range once a row**: what is asked of a range is kept with it, as SUMIFS, RANK and the look-ups do (9404): LARGE, SMALL, PERCENTILE and QUARTILE share one order; counted by `PORTAL.formula.looked()`.
- A downloaded spreadsheet holds the formula and its figure, and opens with the same answer; a file brought in with such a formula works it out now instead of "from the file" (`ff`): a table brought in before keeps the file's figure until it is changed, said once.
- **The page before the first screen**: 6,430 KB is the ceiling; the sentences and examples stand with the card (after the shell), only the rules in the engine; say both figures.

**Not here**: lists that fill (UNIQUE, SORT, FILTER, SEQUENCE), names, formulas across sheets (round 3), number forms (TE3b), the slide's typing (TE4b).

## Checks

`tools/check-cells.mjs` with the table of cases (every function, every surface's seam), `check-canvas`, `check-tables`, `check-help`, `check-core`, `check-late`, `check-deckfile`, all unit tests, tokens, build; a walk's block "FN1: …" (a function typed, one found by the field, the three sentences, Sum in one
press five ways, SUBTOTAL with a filter, a slide's table, French, dark, 390 px); the blocks FS1, FS2, FC1, N15c, TE2b, TE2c, "Formulas by clicking"; the budgets `sheet.*`.

## Done when

The pull request from `claude/da-fn1` is open, ready, mergeable, rules (`data-formula.md`) and Help written, reported to the coordinator with pictures and the list of functions with what each answers where the definition leaves a choice. No product name of another company in any file. Do not merge.
