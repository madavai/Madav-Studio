# The old Studio's checks

What checks the old Studio has, how they ran on the copy in `old-studio/`, and which of them do not pass, each with its reason.
The commands and when they are run: `docs/reference/how-the-move-goes.md`, "Which checks, and when".

**Being finished in step 3**: the last blocks of the walk, the pressed points and the time of the checks without a browser are still being measured.

## What there is

| Kind | How many | How it ran on the copy, 28 December 2026 |
|---|---|---|
| **Unit checks**, `tests/test_*.py` | 214 files | All 214 pass. |
| **Check programs**, `tools/check-*` and `*-check.js` | 188 | The unit checks start nearly all of them. The two they do not start, `check-fictional.mjs` and `check-parts.mjs`, pass. |
| **The colours and sizes**, `tools/tokens.py --check` | 1 | Passes. |
| **The walk** through the app in a browser, `tools/check-served.js` | an opening, 558 blocks and an end | Being finished. |
| **The app page's short walk**, `tools/walk-app.json` | 240 of those blocks | 231 pass. The 9 red ones are in the list below. |
| **The empty start**, `tools/check-start.js` | 10 checks | Passes. |
| **The pressed points**, `tests/points.json` | 523 | Being measured. |

## The blocks of the walk that do not pass

The old Studio lists all of them itself, from its full test of 27 December 2026 (`old-studio/docs/briefs/full-1-d.md` and `full-1-e.md`).
"The check is behind" means that nothing is wrong in the app: the app was changed on purpose, and the check still expects what stood there before.
The reasons are the old Studio's own. `tools/old-walk-known.json` holds the same list for the program that runs the walk.

| Line | The block, by its first words | Red checks | Why |
|---|---|---|---|
| 1034 | `on each tile, without the pencil` | 1 | The check is behind: the row of tools has one more, Copy a link to this view, and the check does not know it. |
| 1070 | `the further forms and choices of a KPI` | 1 | The check is behind: it asks for Height on bars, and the app offers Height for other forms. |
| 1366 | `combined charts, trends, small charts` | 2 | The check is behind: an earlier part of the block leaves one month chosen. With none chosen the figures are right. |
| 3486 | `reading in parts: a large file` | 1 | The check is behind: the app's answer has one empty field more (face), and no figure differs. |
| 6104 | `A design theme's Look and Main` | 1 | The check is behind: Undo empties the box, and the file stays in the theme's record, where nothing shows it. No rule says that it must leave. |
| 8560 | `The slide create screen (plan step S11` | 1 | The check is behind: it also measures a newer button above the list, Put it. Every page stands whole on its line. |
| 13823 | `A table's formulas (plan step N15c` | 1 | The app's own fault, red by turns: a figure whose formula the app cannot work out is lost when its cell is opened within half a second of another change. |
| 14567 | `Charts on a slide stay live` | 1 | The check is behind: it wants the row Legend, which a chart of one series does not have. |
| 15212 | `The sweep (plan step D4` | 1 | The check is behind: a French sentence says montrez where it wants affichez. Both are right French. |
| 24749 | `One right-pane builder, every capability` | 1 | The check is behind: it asks for one card, A figure, which is four cards now. |
| 25562 | `CS1: the tour deleted` | 1 | The check is behind: the sentence it reads now says "on a slide" too. |
| 34389 | `FX21: a dashboard's title row holds the page's tools` | 6 | The check is behind: six lines want the title row without the newer tool Copy a link to this view. |
| 34655 | `No reload after a save (plan step DA3p2c` | 1 | The check is behind: it wants the sort gone after a reload, and it stays now. |
| 37466 | `NE1: a data source started empty` | 1 | The check is behind: the record has one entry more (alias, a heading's earlier name). Rows and figures are the same. |
| 43841 | `BU1: a step the example's notes name` | 1 | The app's own fault: notes of the example name cards by names they no longer have. |
