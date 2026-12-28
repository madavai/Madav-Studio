# RF1: four wrong figures on the link

The owner, 24 December 2026 (about 16:00 UTC), asked what to do with the last 8% of this account's credit, chose "Mend wrong figures": one small job, nothing else, and the rest of the credit
kept. So this is the one new worker of this account. **He says when 4% is left; then everything stops.** Work so that a stop costs nothing: push after each fault, the finished ones alone can merge.

## The four, in this order (`tests/points.json`)
| Point | Today | Good |
|---|---|---|
| F237 | Total is put on after a filter: the average (Margin %) says 200 where 20 is right | An average stays an average, whichever came first: the filter or the Total; also after Save, a reload, Undo and Redo |
| F238 | The Total row after Group by a column loses a row: 186 for 190, also after Save | Every row is counted, with one group and with several, a group folded or not, the last row of the sheet among them |
| F239 | Region was renamed Place; a newer file headed Place is taken as a new column and every chart loses its figures | The new name and the file's old one both find the column, and its charts, filters and links stay. Where a file holds both headings, the file's own old one is the column and the other a new column |
| F273 | A sort of two rows with a running total, or with one single formula in its column, is wrong and says nothing (#CYCLE!, 0; a single =C9-C8 becomes =C4-C8, 137.5 for 180) | The right answer, or a word why the sort cannot be done. From three rows on it is right and stays so |

## How
- Reproduce each by hand first, with answers worked out beforehand; then a check that fails without the mend; then the mend, where its cause lives (never in a screen).
- F237 and F238 are in the sheet and its groups (#1101, #1063), F239 in `PORTAL.sources.renamed` and the reading of a newer file (`.claude/rules/data-page.md`, "Rename a column"), F273 in the sort of `templates/cells.js`
  (#1101, decisions 9832 to 9835). `claude/da-oe1-next` has begun none of them: do not take it in.
- Nothing else: another fault you meet is named in your report, not mended. No new screen, no new option, no refactoring.
- `done.md`, point 11, for these four alone: empty cells, words among figures, below zero; Undo; Save and reload; a downloaded page beside the app.
- Decision numbers 9900 to 9904. Points of `tests/points.json` and the tracker are the coordinator's.
- Targeted checks alone (the skill `check-step`), the walk's blocks of what you touched, never the full walk. Nothing runs on GitHub's machines.

## How it ends
One pull request, a draft until its checks pass, branch `claude/da-rf1`; in its text "Where this stands" and for each fault one or two lines how the owner can check it. To the coordinator at most ten lines, and only
when it is ready, when you are blocked, or when told to stop. The coordinator presses each by hand and merges.
