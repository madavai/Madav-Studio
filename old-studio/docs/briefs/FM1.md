# FM1: small things in the formulas (F437, F560, F556, F568, F569)

Written 25 December 2026 by the coordinator (`session_01R7sWULVF7hVF3YGAeXbYqH`). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/TEN.md`, "How every one of the ten works" (it holds for you, with the session above as the coordinator); `docs/reference/data-formula.md` and `.claude/rules/data-formula.md`; the three points in `tests/points.json`.

1. **F437**: `=SUM(A2)` over one cell that holds a word says `#VALUE!`; a sum over several cells leaves the word out. Good: a sum leaves a word out, one cell or many. Look at every function that takes a range (AVERAGE, COUNT, MIN, MAX, PRODUCT, SUMIF and the rest) with one cell that holds a word, an empty cell, true or false, a figure kept as text, an error: each answers as over several cells, and as the made-up workbooks of `tests/workbooks/` have it. A word typed into the formula itself (`=SUM("a")`) and `=A2+1` stay as they are. In a sheet, a column of one's own, a slide's and a dashboard's table, and across tabs (WB1b).
2. **F560**: `templates/formula.js` declares `WHOLE` twice (a list of functions, later a pattern): the first is lost. Each gets a name of its own. Measure SUMPRODUCT and LOOKUP over whole columns of 100,000 rows before and after; every answer stays the same, on the twelve made-up workbooks cell by cell.
3. **F556**: `tests/test_onename.py` counts functions alone, so a second `var` of one name in one script passes it. It is red for any name given twice in one script; red on today's `main` by `WHOLE`, green after 2. Other doubles it finds are named to the coordinator before you touch them.

4. **Added 25 December, 12:16 UTC: F568 and F569**, found by the builder on `main`: TEXTJOIN over cells with an error among them says that error; AND and OR over several cells answer as over the same cells named one by one. The other functions over ticks are looked at once with them.
5. **The other names given twice** (18, in shell, blocks, viewer, present, canvas, editor, widgets, panel, shapeart, home): mended here, in a last commit of its own, new names only, after PN2a is on `main` and taken in. The test then excuses nothing.
6. **Added 12:52 UTC: F577**: a TRUE or FALSE typed in a cell is a tick in a comparison, a look-up and SUMPRODUCT too; mended where a cell's TRUE is read, once.

**Done when** each of the six is to its ends (a to f), with a press kept for good for F437, light and dark, English, French and Spanish where words stand; the reader answers the same as `main` on every made-up workbook but for what F437 mends.

**Branch** `claude/step-formulas`, from `main`. Files: `templates/formula.js`, `templates/cells.js`, `tests/test_onename.py`, the formula checks. KN1 runs beside you (`filters.js`, `sources.js`, the lookups by name): keep out of those. `docs/points.md` stays as `main` has it. Decisions 10100 to 10104.

**Report**: say the step back in at most ten lines first. A draft pull request from the first push. Before "ready": the ten things of `done.md`, point 11; the walk's blocks of the files touched; the whole suite once, the budgets and the habits alone at its end. A reviewer that did not build it presses each point; your session ends at the merge.
