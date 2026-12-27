# TE1a2: a downloaded file of slides reads a table again (a fix of TE1a)

A small fix. Branch `claude/da-te1a2`. Decision 9298. Read `docs/briefs/DA.md`, "How a worker works with the coordinator", and
`docs/briefs/TE.md`, "Rules for every TE step".

## What is wrong (found on `main` at 5b4dafe, 23 December 2026)

A downloaded HTML file of slides stops with "… is not defined" as soon as a table's rules are asked. The walk's check
"a canvas slide in its files, the HTML file" (in the block that begins "Under the pointer (step HT8") fails with it.

The cause, checked: `RUNS_ON` (the names that follow one another) is defined in `templates/canvas/guides.js` (line 995) inside
the app-only part that opens at its line 646 (`/*app<*/`), so a downloaded file does not carry it. Since TE1a,
`templates/canvas/tables.js` hands it to the table's rules outside that part (`TRULES.reads(function () { return { …, RUNS_ON:
RUNS_ON, … } })`), and the rules ask for what is handed in as soon as a table is read; the name is not there and the script stops.
The formula engine's hand-in two lines below names it the same way (since DA4a1) and stops the same way when it is asked.

## What to build

1. **The cause, where it lives**: the list `RUNS_ON` is carried by a downloaded file too (it stands outside the app-only part; the
   rest of the series' rules stay app-only as they are). No second copy of the list, nothing else moved, no rule reworded.
2. **Every name handed in is there in a downloaded file**: go through both hand-ins of `templates/canvas/tables.js`
   (`TRULES.reads`, `PORTAL.formula.reads`) and mend any other name that a downloaded file lacks, the same way.
3. **A check that fails without the fix**, in the quick checks (not only the walk): the canvas as a downloaded file carries it
   (the app-only parts dropped by the build's own rule) reads a table and a date written with a month's full name with no fault,
   and no name of the two hand-ins is undefined there. Put it where the canvas's Node checks are (`tools/check-canvas.mjs` or
   `tests/test_cells.py`), by the guard that already holds the hand-ins.
4. One line of the rule in `.claude/rules/data.md` under TE1a's section, the full sentence in `docs/reference/data.md`.

## Checks

Build clean; `python3 tools/tokens.py --check`; `node tools/check-canvas.mjs`, `check-cells.mjs`, `check-tables.mjs`,
`check-deckfile.mjs`; the walk's block that begins "Under the pointer (step HT8" (ends at the next two-space `// ---- ` header:
"piece 9, a place for Madav.ai") with no failure; the blocks S13a and N15b; the unit tests (one known failure on `main`:
`tests.test_budgets`, `dash.addBlock`). A downloaded file grows by the list's few hundred bytes: where a budget of a downloaded
file's size must move, say the figure in the report; the app's start size (`beforeAppKB`) must not move.

## Not here

TE1b's and DC1's files and pull requests (#800, #801) are not touched; if `templates/canvas/tables.js` must change, change the
fewest lines, since TE1b changes that file too.
