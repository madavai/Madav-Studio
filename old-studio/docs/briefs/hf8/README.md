# HF8: the measuring scripts, saved with the step (25 December 2026)

Run from the repository, with `NODE_PATH=$(npm root -g)`; the large files are made first (`makefile.js`, `tools/perf/sales-file.js`). None is run by a test.
The step's own kept checks are `tools/perf/bigsave.js` (`tests/test_budgets.py`), the walk's block "HF8" and the presses of F455 and F456.

| File | What it does |
|---|---|
| `makefile.js <out.xlsx or .csv> <rows>` | the made-up Sales, 20 columns: words, days, figures, per cents and (as a workbook) three columns of formulas. The text form is also `tools/perf/sales-file.js` |
| `measure.js <repo> <file> <laptop or slow> <acts>` | brings the file in as a person does, then times `sheet` (Copy, A free sheet), `file` (Another file source), `save` (one cell changed), `copynow` (a typed source's copy), `savesheet`: seconds, the longest task, spans of the engine's own functions, what the page said. `SITE=<folder>` reads a built page kept aside (main's) |
| `same.js <reader A> <reader B> [big or 0/3, 1/3, 2/3]` | every answer of one `templates/ingest.js` against another on `tests/messy.py`, the twelve workbooks, the sample's files, `tests/days.json` and awkward cells as columns; `big`: the 93,781-row sources (`s93.csv`, `s93.xlsx` in the folder `S`); a third of the others each, to run side by side |
| `kinds.js <reader A> <reader B>` | what the sheet itself asks of a column (`page.kindOf`, RF2's `typed` too, `units`), one reader against another |
| `bench.js`, `ruled.js`, `top.js` | the reader alone in Node: its seconds, how often a rule is worked out a cell, a profile by function name (`node --cpu-prof`) |
| `rec.js <site> <file>`, `recall.sh <main's built folder> <the head's> <out> <files>` | what the app keeps after bringing in, Copy and Save of one cell, as prints: run on main's built page and on the head's, the lines must be the same |
| `half.js <site> <file> <ms>` | Save, then the page loaded again after so many milliseconds: the record of before must stand whole |
| `shut.js <site> <file> <esc, cancel, type or two>` | a copy whose window is put away or stopped, then a Save; a second large file brought in while a Save works |
| `speed.js <reader A> <reader B>`, `shapefile.js <out.xlsx> <rows>` | the time of thirteen made shapes of column; the same as one workbook, for `bench.js` |
| `kept.js <main's built folder> <the head's>` | what main kept opens in the head as it was, takes a change and a copy; two browser tabs |
| `ten.py` | the ten things of `done.md`, point 11, as presses for `tools/points.js --list` |
| `table.py <folder>` | the timed runs as a table |
| `blocks.py <names>` | runs the walk's blocks named, three side by side |
| `results/` | what they printed: `main-*` on `main` ef01be2, `head-*` on the head before the last two small changes (a column's records by place; a save's line in sight on a phone) and before `main` 6515ff6 was taken in; `25-december/`: main and the head again, one after another on one machine (2.4 times as quick as the one before), the reader and the kept records compared on the joined head |
