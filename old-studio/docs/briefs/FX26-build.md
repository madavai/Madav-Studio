# FX26, the record: faults the deep dive found on dashboards

Built from `docs/briefs/FX26.md` on `claude/s17-FX26`, with CL8's branch merged in first. Decisions 5870 to 5875: `docs/adr/5870-the-persons-own-words.md`. The numbers in brackets are the deep dive's.

| | How it was seen | Its cause | What was done |
|---|---|---|---|
| 1 (10) | Français, a file with the columns Goal, Order, Region, Status: Objectif, Ordre, Région, Statut; East is Est; "Objectif par ordre ranger" | The one list of words is asked for any text in the page: nothing told it whose words it reads | The engine says it once for every tile and page (`PORTAL.kpiHost.own`), the translator asks the nearest place (`PORTAL.shell.lang.own`); names of documents by `named`; a menu asks where it opens; quotation marks hold a person's name |
| 2 (4) | A filter set, Saved views, Save what shows: the open view was written over; no Undo | The field holds the open view's name, and a save under a view's name writes over it; the save dropped the last step of Undo | The small card with Save as new and Replace; the save is a step of the dashboard's one Undo; a slide says it too |
| 3 (7) | A tile a quarter wide, the pointer on it: the pill's lowest pixel on the icons, the pill on a long title | The pill is taller than the title's line. The rule that gave it room was written with one `:has` inside another, which no browser reads | Over the middle of the line; the title gives way; the rules rewritten |
| 4 (9) | Sales at 390, Gross profit: the first slider's box 14 pixels past its card | The slider was let shrink below its name, its track and its box | It keeps the room they need, on a line of its own where the first is full |
| 5 (11) | Sales, Download, PDF: the card on the gauge; "3 ideas" | The code was fixed to the sheet's corner; the still copy's list of tools was older than the ideas | A table's foot under every sheet; the list brought up to date |
| 6 (13) | Presented while another source's rows are still to be read: 8.0 seconds of "Reading the figures…" over the show | A message stands eight seconds at least, and nobody took this one back when the rows were in | It is taken back as the rows are in, before the press it held is given again (`pgFirst` and the held click, `shell/documents.js`). Measured from the show standing to the message gone: 7,959 ms before, 0 after |
| 7 (14) | An empty tab, an empty dashboard's editing screen | Words of controls that left | The controls that stand there today, by where it is read; an empty slide's "the bar below" (on a phone it is on top) |

## The data build's three places, on its yes, each a commit of its own
- `templates/views/lib/widgets/optrows.js`: a row that lists measures, columns or members (`DATA`), and a filter of the chart's own whose label is a column (`named`), ask the list as the person's words (`D`); the app's own rows are untouched.
- `templates/views/data.js`: one line, the sheet of a source says whose words it holds (`PORTAL.kpiHost.ownData`); the Budget's columns stay the app's.
- `templates/shell/documents.js`: the message taken back (two places); `say` of `templates/shell/bar.js` hands on its number.

## What was looked for and left
- The other empty places (the home's lists, a folder, an empty presentation, an empty data source, the Templates screen) name what stands there today, but for "Save as…" on the Templates screen, which leaves with NW1.
- The Help window of a downloaded file (`TOPICS`, `shell/archive.js`) still says "The plus adds a KPI" and "The count of lines beside the filters". It is no empty place; seen, not touched.
- The browser's own Print of a page (Ctrl+P, not Download) keeps the code in the corner of the paper, where it can lie on a tile: the app's own screen is no table to give it a foot.

## Limits
- Where a chart writes a word of the app's beside the data (Total, Other, Share) and a column or a member has that very name, both read as written in that chart.
- "4.42 on average" stays English in French and Spanish: a sentence without a frame, before this step as after it.

## Checks
See the report to the coordinator. The walk's block is "FX26", on both pages; each of its points fails on the tree without this step.
