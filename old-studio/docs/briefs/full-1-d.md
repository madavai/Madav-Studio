# FULL1, part D: the walk through the whole app, first half

The walkthrough session's report on `docs/briefs/FULL1.md`, part D, 27 December 2026. Nothing was mended and no check was changed. **Finished.**

## The head
`main` at `f39ba8b4`, its code 010c35e0. A fresh build equals the committed `site/`; `tools/tokens.py --check` is clean.

## How it was run
The walk's opening (lines 666 to 826 of `tools/check-served.js`, the one part that uses the walk's own page) and the 246 blocks whose header line stands before line 23744. Each in a process of its own with its own temporary folder, cut as `tools/check-block.js` cuts them but by their line, four at a time; every error of the page is heard. For about twelve minutes of the walk (blocks between lines 17010 and 21672) my own presses ran beside it.

## The counts
| | Parts (the opening and 246 blocks) | Checks |
|---|---|---|
| Run | 247 | 3,510 |
| Right | 238 | 3,500 |
| Red | 9 | 10 |

None stopped by an error, none ran out of its time, no error of the page.

| Of the 9 red | Number | Lines |
|---|---|---|
| Load (green alone) | 0 | |
| Known (section 7 of `docs/handoff.md`) | 6 | 1034, 1070, 1366, 3486, 8526, 14533 |
| Older (red on d4bbdfdc too) | 3 | 6070, 13789, 15178 |
| Today | 0 | |
| Not finished | 0 | |

**One of the nine is the app's (13789); eight are the check's.** All nine were red again alone, on the same lines.

## The red ones
"Pressed": done or read in the built page. "Read": judged from the check's source and the rule alone.

| Block (its line) | | The check or the app | What a person sees, with its steps | How bad, how often | The file a mend would touch |
|---|---|---|---|---|---|
| **A table's formulas (13789)**: "keeps the result the file saved (312.4)" | older | **The app** | Below, "The app's one fault" | Lost work; rarely | `templates/editor/tables.js` (`tbEdit`), with `templates/editor/head.js` (`keep`, `save`) |
| A design theme's Look and Main (6070): "Undo takes the file out of the box and the theme's record" | older | The check | Pressed: upload a logo into a logo box, Undo: the box is empty, Basics shows no logo, also on a fresh page; Redo gives it back. The file stays in the theme's record, where nothing shows it. Whether it should leave the record is not written in a rule I found | Nothing is seen | `tools/check-served.js`; or, if the file must go, where a theme's files are kept (`templates/editor/head.js`, `templates/shell/themes.js`) |
| The sweep (15178): "the sentences D3 left in English" | older | The check | Read from what the page wrote: the French sentence of a full tab says "ou montrez un autre onglet"; the check expects "ou affichez". Both are right French. The sentence stands twice in the dictionary since HF11 (25 December) | Nothing is wrong | `tools/check-served.js`; the double: `templates/shell/languages.js`, lines 3059 and 3527 |
| On each tile, without the pencil (1034) | known | The check | Pressed: the row of tools holds one more, "Copy a link to this view"; the check does not know it | Nothing is wrong | `tools/check-served.js` |
| The further forms and choices of a KPI (1070) | known | The check | Read (and by the reviewer, 8115414307): it asks for Height on bars; the app offers Height for other forms | Nothing is wrong | `tools/check-served.js` |
| Combined charts, trends, small charts (1366): 2 checks | known | The check | Pressed with no month chosen: the histogram counts all 36 people; the slicer and the timeline filter and let go again (1,970,651, then 1,312,943 and 213,959, each back to 1,970,651). An earlier part of the block leaves one month chosen | Nothing is wrong | `tools/check-served.js` |
| Reading in parts (3486) | known | The check | Six of the files compared (a workbook, a JSON file and four CSV files): the app's answer differs from the Python one by one empty field, `face: {}`, and in no figure. So it is red on every machine, not on one builder's alone | Nothing is wrong | `tools/check-served.js` or `tests/messy.py` |
| The slide create screen (8526): the list of pages a text can lead to | known | The check | Pressed: every page stands whole on its line, inside the window. The check also measures the new button "Put it" of the web address on top | Nothing is wrong | `tools/check-served.js` |
| Charts on a slide stay live (14533) | known | The check | Pressed: the chart is added, chosen, with its panel; the row Legend is not there, since this chart has one series and no split | Nothing is wrong | `tools/check-served.js` |

## The app's one fault: a figure "from the file" is lost on a slide's table
A table on a slide can hold a figure whose formula the app does not work out; it keeps the figure the file saved (here 312.4).

1. In Edit, type something into any cell of that table and press Enter.
2. Within about half a second, double-press the cell with the figure "from the file". It opens and shows its formula's text, as it should.
3. Press another cell, or Done, or reload.

**Seen**: after Done, or after a reload, the cell says `=ACCRINT(0.08,B2:B3)` where 312.4 stood, and that is what is kept.

- With gaps of 0, 150, 300 and 500 ms the figure was lost; with 800 and 1,500 ms it was not.
- One thing brings it back: any other change on that slide in the same visit, after the cell is left. Without one it is gone.
- Why: the cell holds the formula's text while it is open, and the keeping of the change before (it waits 400 ms) writes the slide just then. Leaving the cell sets the figure right on the screen, but keeps nothing.
- The same on d4bbdfdc, by the same presses. The block is red by turns: red in the walk, alone, and in 1 of 3 runs on d4bbdfdc; green in 2 further runs here. So a green run of it proves nothing.
- **How often**: rarely. It needs a table with such a formula and two quick presses.

## What was not checked
- The published copy: it stands behind its sign-in.
- The walk's own end (three lines that read the whole walk's lists) and the blocks from line 23744 on: part E.
- The fault above on a dashboard's table, on a data source's sheet, and on a cover or closing page: not pressed. Presses were made with a mouse at 1440 alone.
- Of the untidy files of "reading in parts" six were compared by hand, not all ten that are named.
- 8526 was not run on d4bbdfdc (it is on the list of what is known red).
