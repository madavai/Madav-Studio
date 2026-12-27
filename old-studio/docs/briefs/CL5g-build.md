# CL5g: the six chart blocks that waited for EN7 (section 17, 23 December 2026)

Asked by section 17's coordinator (23 December, 14:32 UTC), after `docs/briefs/CL5e-build.md`; built on EN7's branch, whose cards they check. No product code changed: a
person sees nothing of this step. No decision number used. Only these blocks and their names in `tools/walk-app.json` changed.

| Block | Checks before | Now, the test page | Now, the app's page |
|---|---|---|---|
| The chart gallery and chart icons Set 2 | 7 | 7 | 7 |
| A chart on a slide: full options and its head | 7 | 7 | 7 |
| A new chart from any source | 11 | 11 | 11 |
| One tile and its controls, one chart window | 14 | 14 | 14 |
| D5's two leftovers deleted from the code | 20 | 20 | 20 |
| AM1: Add a chart takes one or many | 10 | 10 | 10 |
| **In all** | **69** | **69** | **69** |

- **Nothing is kept for an old page**: every check of the six holds on the walk's own dashboards, so none has a part under `OLDPG`, and all six are on the app page's list.
- **Two sources** where a block goes from one to another ("The chart gallery", "A new chart from any source", "AM1"): the walk's second dashboard, "Walk hours".
- **The source switched** ("A new chart from any source"): to a small file of the block's own with other columns, "Sites", so that a measure, a grouping and a filter are really dropped
  and named. "Walk hours" would drop nothing: it is the same file.
- **The columns**: CoE is the shop (12), Type the way of buying (2), Amount the sales, Hours the hours. "Three largest and the rest" draws four columns as before.

## The joined head (#889)
The branch then took in, on the coordinator's word, EN7 (with FX14, FX15 and CL5f), FX16, CL6 and `main`. Mended on the way, checks only:
- **Three checks wanted the French Undo as it read before FX11** ("Annuler la dernière action"): "A table's look", "A table's cells", "DH2". Every Undo button reads "Annuler"; the app was right.
- **`tests/test_rails.py`** looked for the chart window's own rail in `widgets/options.js`; since EN7 its rows are the right panel's (`widgets/optrows.js`).

## What still opens an old page, for CL8
Counted on the joined head: 68 of the walk's 471 blocks name an old page or its data. This list takes the place of the one in `CL5b-build.md`, part 4.

- **Leave whole with the old pages, already apart, 25**: the blocks whose name begins "leaves with the old pages:" (CL5d).
- **Leave whole, still under their own names, 13**: the Organization pages always open as slides; the support team's KPIs on the Operations KPIs page; Chargeback downloaded by
  itself; Projects and People: their KPIs; the blocks of Operations KPIs: each one's KPIs; a downloaded HTML file of chosen pages; uploading a chargeback export; An Organization page
  in the editing screen; Organization is a presentation; What R8 left of Organization; The Organization pages' tiles are ordinary charts; AF-C; TD4: stickers.
- **Stay; only their part under `OLDPG(` leaves, 15**: the page's KPIs arranged by the reader; one head on Projects and People too; a link on a slide; A theme worn by the slides; TH-C;
  Tables on a slide; One experience for every presentation; Deleting slides and presentations; Your data sources, a place to act on data; A budget file keeps its own columns; OL-6; The
  portal's own sources in the Data Factory; The page of a source of the portal's own; The file acts stand in the Data Factory alone; The last data controls off the built-in pages.
  With the last of them `OLDPG` itself goes.
- **Stay; a part that opens Operations KPIs asks in words of its own, so a search for `OLDPG` does not find it, 3**: "EN7" (`if (BUILTIN)`: a standard tile's chart button), "SP2" (its last
  look at the old blocks: `ob`, `ob2`) and "TH-F" (`routes["operational-kpis"]`; `CL5b-build.md` called it only a word: that was wrong).
- **With CL7, but for what stays of each, 3**: FR-S F32; 441; FR-N. (CL6 took "Tell it as a story" out and moved "Chapters".)
- **The data build's (TE2d), 2**: One grid, read mode; A data source's own page.
- **Only a word there, or the Budget, which stays: nothing to do, 7**: combined charts, trends, small charts; matching the columns of a budget file by hand; a page from a file, kept up;
  reading in parts; Folders as a row of cards; Link by header; FX11.
