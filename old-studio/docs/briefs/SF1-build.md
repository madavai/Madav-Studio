# SF1, the record: a downloaded file holds what its own pages need, and nothing else

Built from `docs/briefs/SF1.md` on `claude/s17-SF1`, 23 December 2026. Decisions 5880 to 5884: `docs/adr/5880-a-file-holds-its-own-pages-alone.md`.

## The fault, made to happen
The walk's block "SF1" was written first. On main an HTML file of one presentation held about thirty strings of what was not chosen: the other presentation's title, slides, step, look, controller, section, notes and
captions; actions with who they are for; another dashboard's tiles and notes; the front page's arrangement and icons; **the names of the person's folders** (the workspace lays them over the block `sx-data`, which the brief
does not name); the main page and cover of themes no slide of the file wears. A file of chosen pages held the same. The presentation file, the PDF report, the spreadsheet files, a dashboard's packed page, a
data source's files, a tile's spreadsheet and the code for a website held none of it.

## The rule
`PORTAL.filecut` (`templates/filecut.js`): one table of names, each with its cut to the pages of the file; a name not in it is not in a file. `portalHtml` (`templates/shell/views.js`) gathers what is kept
(`keptAll`) and hands each kept block through it; the packed page of a dashboard takes the company's settings from it (it named the one to leave out before).

| What | In a file |
|---|---|
| Slides, their canvases, notes, captions | those of the file's slides |
| A presentation | its title, look, cover and closing, the sections its slides in the file stand in |
| Actions, notes of a whole presentation | when the file holds the whole presentation; an action with no page never |
| A dashboard's arrangement | that dashboard's |
| Themes | those a page of the file wears; the default one only where worn, its cover and closing only where played |
| Sections of the build | the pages' own, with those pages alone |
| Folders, the front page, the documents' icons, the band's record | never |
| The company | names, colours, words, switches, web address; never a drive |

A presentation's file of the walk: 5,544 KB before, 5,078 KB after (the front page's band pictures were in every file).

## What each kind does with the speaker's notes
The HTML file and the presentation file hold the notes of their own slides, and of their steps; the PDF report holds none. The Download window says nothing about it. Kept as it was.

## Left as it is, said to the coordinator
- A dashboard's packed page holds every row of its source with every column, also those no tile reads.
- `views/home.js` still reads `front` and `docicons` from a file's block (two short branches): nothing writes them any more. HO1 works in that file.
- Back up holds everything, as meant. A chart put on a website is that chart's description in the address; the shared store and the person's own store are not files for others.

## Changed in older checks
- "One icon picker": it expected a home tile's icon in the file of one slide, which was this fault.
- `tests/test_slice.py`: reads the company's names from the table.

# The second part: the live charts of a downloaded presentation

**Before**: the example's presentation, downloaded as HTML, said "This KPI belongs to , which is not part of this file or has no data" on five slides: the file held the build's pages' data, never a dashboard's of one's own.
**Now**: every chart of its nineteen slides reads in the file word for word as in the app (compared by a script: 216 things the same; the six charts differ by the app's own tools alone, "+ Sticker" and "See the detail").

| Source of the example | Its rows and columns | In the file |
|---|---|---|
| Sales | 93,781 by 24 | 8,363 by 10 |
| Service | 38,698 by 21 | 24 by 4 |
| People | 26,475 by 18 | 600 by 6 |
| Production | 16,254 by 19 | 24 by 5 |
| Finance | 5,043 by 11 | 24 by 8 |
| Executive overview, Targets | 8 by 8, 3 by 3 | 1 by 4, 3 by 3 |

**Size**: 402 KB of figures in a file of 5,562 KB. **A source of 250,000 rows** (9.5 MB of rows): two charts, by shop and by month: 60 rows, 2 KB, written in 0.15 s; one by 50,000 customers: 50,000 rows, 2.2 MB, written in 0.5 s, opened in 1.3 s.

**Limits**
- The groupings of one source's charts stand together in one table: a file tells the figures of their combinations (Sales: product, country, channel and month), which no single chart shows.
- A chart that shows its largest ten holds every member it can page to.
- By and Measure in a chart's head offer the columns the file carries.
- A dashboard of one's own is in no file of chosen pages: the Download window's list never offers one (`tidySec`); it downloads from its own page.
- A chart of a built-in page (Chargeback) on a slide says, as before, that its page is not in the file; those pages leave with CL8.
- The walk's block "OL-3c" said that a downloaded presentation has nothing to filter: it has now, and the block asks for the filters at work.

# The third part (SF2): the columns of a dashboard's file, and the switch of the notes

Decisions 5895 to 5899: `docs/adr/5895-a-dashboards-file-holds-what-it-reads.md`; the rule in full: `docs/reference/viewer.md`, its last section.

| Dashboard of the example | Rows | Columns before, now | KB of values before, now | Left out, among others |
|---|---|---|---|---|
| Sales | 93,781 | 23, 16 | 8,247, 5,131 | Order ID, Salesperson, Cost of goods, Discount |
| Suppliers | 18,153 | 28, 10 | 2,073, 715 | Buyer, Delivery ID, the joined figures of Production |
| Service | 38,698 | 19, 18 | 2,604, 2,508 | Parts cost |
| People | 26,475 | 18, 16 | 1,530, 1,279 | Salary cost |
| People roster | 1,473 | 19, 18 | 143, 134 | Yearly salary |
| Production | 16,254 | 21, 16 | 1,023, 777 | Supervisor, Labour cost |
| Marketing | 11,977 | 19, 12 | 821, 577 | Leads, Impressions |
| Finance | 5,043 | 12, 9 | 364, 271 | Forecast |

A made-up source of 250,000 rows and 15 columns, 5 of them read: 20.3 to 6.8 MB of values, the cut itself 0.1 s.

**Limits**
- The filters a dashboard shows bring their columns: a dashboard just made from a file shows every grouping as a filter, so its file holds every grouping. Crossing a filter off takes its column out; the Download window names the columns that go along for a filter's sake alone.
- A tile with a filter of its own in a further copy made inside a filtered file counts the copy's rows alone (as before this step).
- Files downloaded before are not changed.

**Changed in older checks**: SF1, ST3 and ST4 switch the notes on before they look for them.
