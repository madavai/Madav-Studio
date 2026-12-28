---
paths:
  - "templates/sources.js"
  - "templates/views/data.js"
  - "templates/tidy.js"
  - "templates/cells.js"
  - "templates/views/sheet.js"
  - "templates/views/home.js"
  - "templates/shell/documents.js"
  - "templates/shell/watched.js"
  - "tools/check-sources.mjs"
  - "tests/test_sources.py"
  - "tests/test_dashreads.py"
  - "docs/plan-data.md"
  - "docs/briefs/DA*.md"
  - "docs/handoff-data.md"
---

# Data Factory: a column's card

The binding rules, each by its owner's words in short, of a column's card on a data source's page (DA3e, DH2, DC1, DC2, CC1). DA3e's and DH2's lines stood in `.claude/rules/data-page.md` until step DC1 moved them here word for word (that file had reached its length). The full text is `docs/reference/data-column.md`: read the part you change there before changing it. A step writes its rules into the reference in full and here in one line each.

## A column's card, compact (step CC1, decisions 9592 to 9599)
- **The owner (23 December 2026)**: "Follow the same design that we are building it for the right panel in edit cells, so it looks consistent. Tile size and everything"; "Let's avoid unnecessary, too many things, which is kind of duplication."
- **The card is the panel's form `top` with its tiles (9592)**: About this column, Most common, Look, Checks, Rows (`secsOf`); never a tile, a heading or a size of its own; a usual column's card fits a laptop's screen without scrolling.
- **What says most is one rule, `PORTAL.sources.leads(kind, facts)` (9593)**: four tiles (Kind, then three facts by the kind's one order), two more on one line; never chosen in a screen. A tile that only says a value is no button (the panel's `still`).
- **Nothing is taken away, it stands behind Show all (9594)**: the other facts, the deeper profile, where it is used, its formula, where it comes from, the changes; in place, shut again as another column's card opens.
- **Most common (9595)**: five values, a line each with its bar and count; "Show all n" opens the rest in place with the field that finds one; a press shows a value's rows, as before. The column that names its rows has it folded at first.
- **Look is the column's (9596)**: Hide, Fit width, Hold here (Let go), Sort, which is the heading's own (`api.sort`, `api.sorted`); on a phone Move left and Move right. **Rows is the whole table's**: its size, Undo, Redo, the last card, folded at first, because nothing else in the view offers them.
- **No chart of one column (9597)**: Make a chart, its small chart, Place on… and Collect are out of the code; Chart and Collect while reading have no place on data (a dash). Charts are made by Make a dashboard and the chart tools; never brought back here.
- **Checks stand in a column's card alone (9598)**: the head's button `#ds-health` and its panel of every column are out of the code; "In Checks" leads to the card's own Checks (`toCheck`); a source's health stays on its tile, the thin line at a heading's foot stays (`band`), no new mark.

## A column's card, what it answers (step DA3e, decisions 9123 to 9126)
- **A click on a column's name or its letter opens its card, the column chosen** (since step TE2d the sheet's own choice, `colChosen`, in the view and in Edit alike; the arrow `.gd-so` beside the name sorts) in the one side panel (`PORTAL.shell.dock("ds-card")`, `PORTAL.panel.build`); the card's values are one pure rule, `PORTAL.sources.column(record, key, facts, o)` (the one profile's facts asked once), never a second reader; a second click, Escape, a click elsewhere or leaving shut it.
- **A figure of one's own is added up or averaged as a person says (step R-Total-1, 10205)**: its choice is the look's `tot` ({ key: "sum" | "avg" }, `S.look.clean`), asked first in `PORTAL.sources.isRate` alone, before the reader's `rated`; changed by `totPut` (a step of the look's line) from the card and from Column kinds; a file's column has its Kind in the record, never there. **In a typed table (10206)**: the table's `kd` ([{ c, k }], act `kd`), read by `tbAverages` after a link and before the rule. Where nobody chose, nothing moves.
- **A kind chosen by hand stays, on its column (step R-Filter-2, F492, 10239)**: through every Save, newer file (Replace, Add, a folder), copy and tab; each reading leads a choice once to the heading its column has now (at a Save by its place, `went`), and the choice of a column that is away waits, taken up only by one that comes new under its heading, never by one that was there; a column typed anew answers to its file's heading too (`alias`), until another column has that one: `pgKept`, `pgChose` of `templates/ingest.js` alone (`tools/check-kindstay.mjs`, `tools/check-kindfamily.mjs`); a Save hands the reader the record, never its kinds a second time. Said with Undo until the source changes (`pgKindsPut`, 10241).
- **A column made a per cent as a whole is averaged (step R-Total-2, 10235): the act alone** turns a Kind (its letter, its card, the bar with the whole column chosen, a form pasted over it), at that moment, said there, one step of Undo; never a Save, a newer file, a row, single cells, nor a count of how cells look. The act is noted by the sheet (`tn`, `perSet`) and by the look (`per`, `PORTAL.sources.perLaid`), never in `kinds`; every reading is made on the record without it (`IN.page.bare`, `noted`); a Kind chosen by hand is theirs and ends it (`tools/check-totalacts.mjs`).
- **Every total says how it is made (step R-Total-2, 10236 to 10238)**: `PORTAL.howmade` alone (`templates/howmade.js`: `of`, `measure`, `lay`, `fit`) for a table, a sheet, a table tile, a pivot, a file: "average" always, "sum" where the reader's rule would average; the word takes only the room the figure leaves, never a higher row, a wider column or a cut figure.
- **The total of a column that is one division is its two totals divided (step R-Total-3, F421, 10262)**: one column that adds up by one that adds up, plain numbers only multiplying or dividing (`ratio`, `divided` of `templates/sources.js`), both totals over the rows in which the column itself has a figure, everywhere the same; the table says it as `over` beside `avg`, and whoever makes a total asks it first (`PORTAL.figures.over`, `dividedIn`, a measure's `pair`); every other formula as before. A list of single rows (Every line, The records behind it, About this data) shows it with each row's own figure, by `PORTAL.figures.each` alone, never by a measure's `sum`. **A Kind chosen by hand wins; the third tile, Figure, divided, is the way back (10263)**, for such columns alone, nothing new kept; its word "divided" by `PORTAL.howmade`. **A joined column is added up or averaged as in its own source (F325, 10264)**, and follows it (`tools/check-divided.mjs`).
- **A kind changed there is Column kinds' own** (`pages.kinds(id, { key: kind })`, the reader stays): a press on the tile Kind opens its choices under the tiles.
- **A change of the look paints the card in place** (step DH2, decision 9284: `lookCard`), so its scroll and the caret stay; nothing of the look stands over the table but the search, the count and `#ds-hidden`.

## Where a column is used, its formula, where it comes from (step DC1, decisions 9288 to 9297)
- **Three groups in the card** (behind Show all since step CC1; "If this is used in a dashboard, which dashboard can we give a link to?"; "If there is a formula involved, we can show that"): Where it is used (`ds-c-used-h`), Formula (`ds-c-made-h`, a column of one's own alone), Where it comes from (`ds-c-from-h`), drawn by `cardMore` through the one panel builder; every name is a link that opens its place, a dashboard on its tab, a column's its card.
- **One rule each, pure, in `templates/sources.js`**: `PORTAL.sources.uses(record, key, o)`, `formula(d, key)`, `origin(record, key, offers, joins)`; who draws on a source stays `readers`, what can be joined `linkable`; never a second rule of either.
- **A column is found by its key** (as `rekey` changes it; joined, `j<link>_<key>`): in a tile, a chart's own filter, a page's filters, a saved view, a chart on a slide, another page or the home, a table linked to the source; never by a title, a note or a filter's value.
- **The shell hands over values once, `pages.uses(id, months)`** (`srcUses`; `pgOpens` the tiles a dashboard opens with by the engine's own `picked`, `fill`, `auto`): nothing kept, no row read, no engine woken; asked as the card is made, never at a scroll, a sort or a key (budget `data.card`).
- **Add a column's one line is `PORTAL.sources.columnLine`, with its example; the card says what this very column does** (`formula`'s `say`, since step DC2); its ranges are the names `derive` gives (`ranges`).
- **A column of one's own is changed and removed from its card** (Change it since step DC2, below): Remove the column (`pages.drop`, asked twice by the panel's `confirm`, `PORTAL.said.sure`).
- **Nothing draws on it: one sentence**, "Nothing draws on this column yet.".

## The deeper profile, the changes, and Change it (step DC2, decisions 9330 to 9340)
- **"I think we can show more details, which helps the user, than just a few"**: the facts, then what the column's kind adds: a grouping every value with its count and bar (a field past ten, only those in view elements), Shortest, Longest, Probably one value; a column that names its rows More than once; a figure Total, Middle value, Zero, Below zero, Far off, Words, no figure, How the values spread; a month Rows by month and Months with nothing.
- **The facts are the one profile's, grown for one column**: `PORTAL.profile.more(table, key, facts)`, `rows(table, key, what, more)`, `id(facts)` (the one rule of a column that names its rows, `columnStart` asks it too), its words `PORTAL.sources.deeper`; never a second reader; About this data and Bring your figures say what they said.
- **Far off, one fixed rule**: further outside the middle half of the values than three times that half's width; under eight values, or a middle half of no width, nothing is.
- **Look-alikes, one fixed rule**: the same letters and digits by `PORTAL.sources.header`; never a value with no letter, and a sign that says something (+, #, %, a decimal point) keeps two apart; named, never merged.
- **"Show them" is the grid's own state** (`only`, a value the column's own filter), a second press or the chip's cross brings every row back; the data is never changed; where a check found the same rows the line leads to it (In Checks).
- **What is dear is worked out once per list of rows, when About this column comes into view** (a table of up to 20,000 rows at once); never at a scroll, a sort or a key; counted `profileMore` (budgets `data.card`, `data.cardMore`, `data.cardAgain`).
- **Which cells of a figure held words is kept by the reader** (`words`: rows by the figure's key; Align, Add and Column kinds carry it); a source kept before says nothing.
- **Changes, only where there is something to say** (`PORTAL.sources.changes`): cells changed by hand (`source.edits.by`, by key, `editsKept`), Renamed from, brought in by the newest file or not in it (`source.fresh`, `source.missing`); what was saved before is never guessed.
- **Change it is Add a column's window filled in for groups and ranges** (`pages.column(id, <the column's id>)`): the id and so the key stay; **a column that calculates opens the source's sheet with its formula in hand (step OE1c, 9940, 9941)**, one of the older window's (`calc`) too, and keeps its key. a kind that would give it another key is greyed while something draws on it, the reason naming the chart (`PORTAL.sources.needed`); a calculation's other kinds stand behind its Change its kind.

## Tidying a sheet's columns (step TL1, decisions 9384 to 9395)
- **The owner (D-29)**: "Don't forget to add a capability to remove duplicates, things like that ... Make that easy."
- **Six acts of `PORTAL.cells` over whole columns (9384, 9386)**: `once`, `trim`, `caps`, `parts`, `gaps`, `alike`, from under the headings to the last row that holds anything; the headings stay; never a rule of tidying in a screen.
- **Said before, done once, said after (9387, 9395)**: `ahead(s, a)` counts in runs with three examples and the act takes what it worked out; one step of Undo; the count stands in the card and in the app's one message; nothing to do is one calm sentence.
- **Two rows are the same (9385)** where every ticked column shows the same words, spare spaces aside; a row that says nothing in them (`PORTAL.profile.empty`) is never one; lines are compared by `PORTAL.ledger.mix`.
- **A formula is never written over, a merged cell never cut (9388)**: the first is counted in words, the second refuses the act (`why`).
- **What a person wrote is never filled unasked (9392)**: "n/a", "unknown", "(none)", "tbd" (`PORTAL.profile.written`) stay unless the card's switch "Also n/a and unknown" is on.
- **Many rows go in one pass (9389)**: `taken`, noted once in `tr` with `P.still`; a formula finds where its line went by halves (`PORTAL.formula.went`, `stays`).
- **Look-alikes are the profile's own rule (9393)**: `PORTAL.profile.alike`, each group a tick of `PORTAL.ticks`, written as it is met most; never a second rule.
- **One card for every place that holds a sheet (9384)**: `PORTAL.tidy(host)` (`templates/tidy.js`, read after the shell, `PORTAL.late.ask("shell-tidy")`); a slide's and a dashboard's table become its hosts with TE3 and TE4.
- **The ways to it (9394)**: the sheet's panel (card Tidy), a letter's menu, and a column's card ("More than once" of an ID, "Probably one value"), greyed with Edit's own reason where the cells cannot be changed; a source in use waits for DA4d's marked steps.
