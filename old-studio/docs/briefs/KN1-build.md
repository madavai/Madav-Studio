# KN1, the build: every place that keeps a member by its name

Step KN1 (`docs/briefs/KN1.md`), points F503 and F539. Read from the cleaners and the contracts on `main` 1b10e9fb, 25 December 2026.
Each row gets a case in the one check; the check is red when a row has none. "Pressed": seen wrong by HF4's reviewer (comment 8057268747).
"Read": found in the code, not pressed yet.

## How a cell is named on `main` today (run through the reader)

| Cell | A workbook's | A list's |
|---|---|---|
| 25% among words, or made a grouping | `0.25` | `25%` (as written: `25.00%` stays `25.00%`) |
| $10.50 | `10.5` | `$10.50` |
| $1,234.50 | `1234.5` | `$1,234.50` as read; `$1234.50` once Column kinds made it a grouping |
| 7:45 | `0.3125` | `7:45` |

## A. In a chart's description (a tile, a slide's chart, everywhere a description stands: part D)

| # | What is kept | Shape | Cleaned in | Looked up in | An old name today |
|---|---|---|---|---|---|
| 1 | The chart's own filter | `f: { col: [names] }` | `widgets/lines.js` `clean` | `own` | works in fcb92d3e |
| 2 | The same as a rule | `f: { col: { in, not } }` | `filters.js` `clean` | `filters.fits`, `settle` | all but these: the name is back |
| 3 | A rule by words | `{ begin, hold, lack }` | `filters.js` | `fits` | "contains 0.2" finds nothing. No name: see "To decide" 2 |
| 4 | Members left out | `xf: { col: [names] }` | `lines.js` `clean` | `own` | the member is back, a wrong figure in silence |
| 5 | A member's colour | `colors: { name: colour }` | `lines.js` `clean` | `colours`, `cforms.js`, `viewer.js` `toned` | standard colour |
| 6 | Members lit | `lit: [names]` | `lines.js` `clean` | `litOn` | nothing lit |
| 7 | A pivot's names left out | `pv.r/c/f[].out` | `pivot.js` `field` | `narrow`, `pivotcards.js` and `pivotdraw.js` `kept` | pressed: wrong figure in silence |
| 8 | A pivot's groups opened or shut | `pv.op: ["0:name…"]` | `pivot.js` `clean` | `W.opens` | read: opens otherwise |
| 9 | A pivot's order by a column | `pv.so.c` (the column's members) | `pivot.js` `clean` | `W.rows` | read: another order |
| 10 | Notes pinned to a point | `co: [{ p }]` | `callouts.js` | `ways` | the note hides |
| 11 | The parts a step points at | `pk: { step: [names] }` | `canvas/guides.js` | `guides.js` | the part is not lit |
| 12 | A table's rule "holds the words" | `cv: [{ k: "hi", op: "has", w }]` on a grouping | `tablook.js`, `cells.js` `cvOf` | `cvLit` | no cell lit. As row 3 |

## B. Beside a chart

| # | What is kept | Shape | Kept in | An old name today |
|---|---|---|---|---|
| 13 | A board's cards | `{ p: { member: column } }` | `portal.boards`, and the shared store (`shell/mine.js`) | pressed: back in the first column |
| 14 | A plan's moves (a pour) | `[[from, to, amount]]`, names cut at 60 | `portal.plans`, and the shared store | read: the plan is not applied |
| 15 | A dashboard's controller | `dv: { d: "member", g, v }` | the tile | starts at the first member |
| 16 | A slide's controller and filter chips | `ctl.list: ["All", names…]` with `fl: [page, col]` | the slide | filters to a name nobody has |
| 17 | A slide's page filters | `pf.f: { page: { months, F: { col: [names] } } }` | the slide | pressed: "Nothing to show under these filters." |
| 18 | A living block | `mc`, `pic` (keys), `hi`, `sa`, `sb`, `nt[].to` | `bk` | another two members compared; colour and picture lost |
| 19 | A living block's figures as last drawn | `fg.rows[].n`, `fg.to` | `bk.fg` | a picture of its moment: must agree with row 18 where the page is not at hand |

## C. In a view, a page and a source

| # | What is kept | Shape | Kept in | An old name today |
|---|---|---|---|---|
| 20 | The filters a page opens with | `{ months, F }` | `portal.saved-filters`, `portal.widgets` view `f` | said as lost, the filter gone |
| 21 | A saved view (SV2) | `vs[id]`: `s`, `d`, `h`, `t[].v` | `portal.widgets` view `vs` | read: a colour put away is back, a drill shut |
| 22 | A slide's saved view | `{ f, d }` | `portal.slide-views` | as 1 to 20 |
| 23 | A bookmark from before | `now: { months, F }` | `portal.bookmarks` | as 20 |
| 24 | As it was built (HF9) | `items` | the browser's `BUILT` key of the page, a view with `ab` | as 1 to 12 |
| 25 | A group of one's own | `calc[].map: { name: group }` | the source's record | falls into Other |
| 26 | A check "One of a list" | `checks[].list` | the source's record | pressed: 3 rows said wrong |
| 27 | A joined source | no name kept: `linked` of `views/sheet.js` meets two columns by their names | both records | a workbook's 25% and a list's 0.25 meet on `main`; must go on |
| 28 | One filter over several sources | no name kept: `overMake`, `ownOf`, `AWAY` | the other source | the same |
| 29 | A linked table that filters | the table's `fl[].v`, by `tables.tofilt` | the slide or tile | the page is not filtered |
| 30 | A newer file, rows added | the standing names and the file's | the record (`pgAdd`, `pgAlign`) | F539: `$10.50` 100 and `10.5` 40 |
| 31 | What changed: a newer file, an earlier version | names compared | `newer.js`, `versdiff.js`, `versions.js` | every row said new |
| 32 | A formula column that is a grouping (OE1c, WB1b) | `made[id]`, words worked out | the source's record | `0.25`; its number format is not known there: see "To decide" 3 |

A workbook's own names of months (MN2) are months by their key ("2026-03") under every filter, so no row. Then and now, stickers and a
downloaded page hold no member of a source that can change under them: the page carries its own data with its own names.

## D. Where a whole description stands, so rows 1 to 12 with it

A dashboard's tile (`portal.widgets`, its `inbox`); a tile from another dashboard (`type: "far"`); a slide's, a cover's or a closing's
chart (`portal.canvas`); a live figure in words (`fg.kpi`, `figs.js`); a step's condition (`wh.fg`, `forks.js`); the basket
(`portal.basket`); a template (`portal.template`, `tpl`); the assistant's conversation (`portal.assist`); an archived or deleted
document (`portal.shelf`); an earlier version; a backup brought back; a dashboard from the shared store.

## The rule

First built: a door that read every kept name against its source and turned an older one (0.25) into the new one (25%). It went back three times, each time in a new corner (a list's kept name taking a neighbour's place; a saved view's tile
taking the kept name of the view it was saved from; a column half known after an old tab wrote it). The coordinator cut it on 25 December 2026, 17:12 UTC: no kept name is ever turned. All of it is deleted, with what remembered names, the
unseen mark on a plain 7 and the turning of rules by words.

**A column that already holds a workbook's figures named the older way keeps that way, for itself and for every later file; every other column names them as the sheet shows them.** The full text: `docs/reference/data-page.md`, "A name is what
the sheet shows". The four answers to the holes found before the build (the coordinator, 17:14 UTC, "in doubt always the older way"):

1. A column that holds a plain figure as a name (a list's 0.25 or 7) goes the older way too: on `main` a workbook's 0.25 is the same member there, and a chart kept on it would lose rows, unsaid.
2. Every name column of an older source goes the older way, whatever it holds today, but a list's that has figures written with their sign (F539). (Asked of workbooks alone at first; a list that came last hides the workbook before it.) A column new with a later file, or made of figures for the first time, takes the sheet's look.
3. Two sources that meet by a name go on meeting by the figure, as they are drawn; nothing is written.
4. A tile or template made on an older source and used on a new one keeps 0.25: a limit.

And the fifth, after the fourth review (the coordinator, 18:22 UTC): a list's plain 10.5 added to a new workbook source stood as a second name beside $10.50. **As rows are added, one amount keeps one name, the one that stands there
already.** No standing name is changed; what one workbook itself holds as 7 beside $7.00 stays two names.

And the sixth, after the fifth review (the coordinator, 19:05 and 19:10 UTC): the same by Replace. No more door by door: **an amount has one name in a column, whatever door it comes by: the name that stands or has stood, else the column's look, else as its
file writes it.** The doors, each through the one function or with the reason it needs nothing, are the head of the rule in `docs/reference/data-page.md`; the table of door, file, look and holder is `tools/check-namesdoors.mjs`, 9,870 cases beside `main`'s own
answers: 1,845 of them wrong on 4a23774c, none now.

The table above is still true of what keeps a name, and is why the rule leaves all of it alone. It is what `tests/names_doc.json` holds, a case a place.

| The source | What it says now | After a newer file, rows, a kind and back, a save |
|---|---|---|
| Made from now on, from a workbook | 25%, $10.50, 7:45 | the same |
| Kept from before, from a workbook | 0.25, 10.5, 0.3125, as on `main` | the same as on `main`, value for value |
| A list with plain figures among its names | as written | a workbook's cells come in as 0.25, one member with the list's 0.25, as on `main`; in a new source also where the list writes 10.50 |
| A list whose column has signed names ($10.50) and words | as written | a workbook's cells come in as 25% and $10.50, one bar with the list's (F539) |

## The price of a whole figure in the name

A worked-out 1/3 is named 33.3333333333333% where its sheet draws 33% (`docs/briefs/mocks/kn1-third.png`). A short label with the whole name behind it: the engine has one function that says a member (`text` of `widgets/lines.js`),
but about 65 places of the drawings use what it says both as the label and as the name they look up, mark (`data-mb`) or keep, and a downloaded page has its own. It would take a second function (the fewest decimals at which no two
names of the column read alike) and each of those places told which of the two it wants: a step of its own, not built here.
