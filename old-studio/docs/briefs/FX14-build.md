# FX14: each dashboard keeps its own filters; two months of your choice on every dashboard; a file, a report and the show mended (section 17, 23 December 2026)

The brief: `docs/briefs/FX14.md`. Begun on `claude/s17-FX13` with SP4, SP5 and CL5b joined (8e06860). Decisions 5765 to 5772
(`docs/adr/5765-each-dashboard-its-own-filters-and-two-months-of-its-own.md`); 5773 and 5774 are not used.

## What was built, and where to try it
| Part | What a person sees | Where |
|---|---|---|
| 1. Filters | a filter kept with one dashboard's view narrows that dashboard alone, its page and its figures on the home, a slide or another dashboard | Saved views on a dashboard, the star |
| 2. Two months | "Two months of your choice" for What changed: From and To on the tile, in its panel (What it counts, Compare), in A new chart, on a slide; the file starts at them | any dashboard, a tile in the form What changed |
| 3. The file | with a controller at a choice every tile of the HTML file says what the page says | Download, HTML file |
| 4. Report and show | no "+ Tab", no three dots, no tool of the title's row in the PDF report; no "+ Tab" and the title once in the show | Download, PDF; Present |
| 5. A table without a title | its icon and its three dots, as every tile | a typed table on a dashboard |
| 6. The dark look | the example's slide "The year in five figures" can be read; every card filled with the theme's White turns with its slide | the example, dark |
| 7. The home's foot | "Créé le 2 nov.", "Creado el 2 nov" where French and Spanish read "Made 2 Nov"; "Opened" the same | the home, a document's tile |
| 8. A measure's name | "1,970,651 Sales (EUR)", never "sales (eur)", in the app, in the file, in its sentences; a plain word stays small ("56,156 hours") | a big figure |
| 9. The first return to the home | nothing to see but the wait: from How to back to the home the page stopped 182 ms on this machine, now no stretch over 50 ms | How to, then the home |
| 10. Notices | a typed table, a text, a controller or a block no longer says "This chart: Oct is a record..." of the dashboard's first measure | a dashboard with a typed table |

Found and mended on the way, in the same places: a typed table and a linked chart stood empty in a dashboard's HTML file; a tile's lists (From and To, a filter
on the tile) lost what was chosen where a file shows the app's drawing.

## How
- **Filters**: the starred view already held them under the dashboard's own key; `sheet` was a copy of whichever dashboard wrote last. The copy is gone:
  `PORTAL.saved` (`templates/shell/bar.js`) reads the view. `carry` settles what a browser still holds. No line of the data build's files was needed.
- **Two months**: `pickOf`, `pickRows`, `pickCtl` (`widgets/kpi.js`), `twoRow` (`widgets/options.js`), `two` in `clean`; `loose` beside `free` in `env.cur()`.
- **The file**: `board.rows()` in `views/lib/kpihost.js`, `alone`, `board.led`, `board.stands`.
- **A measure's name**: one rule, `PORTAL.exact.word`, asked by the engine (`low`), the file's reader and a file's dashboard, where three places wrote small letters of their own.
- **Notices**: `tileDraw` hands them the tiles that are charts (no `kind`).
- **The first return**: `pgBrief`, `pgLoad`, `pgSave` in `templates/shell/documents.js` (the data build's file; its coordinator's yes, 23 December), counted `brief`: `big.home`.
- **The dark look**: `PORTAL.canvas.reface` (`templates/canvas/slides.js`).
- **The Help**: the entry `what-months` in Charts, with its film (`templates/helpview.js`).

## Limits
- A page with one pair of months for all its tiles (the built-in pages) keeps it until they leave (CL8).
- Where a tile stands on the app's drawing in a file (its own filter, its two months while a controller narrows the file), its From and To are words until the file's filters change.
- A filter chosen but not kept with a view is the visit's, as before.

## Checks (23 December 2026; the neighbours and the unit suite with main at 553d8e6, then main at da4f662 with step FS2 taken in)
- **FX14's own block**: 20 on the test page, 20 on the app's page. The last came with FS2: a source whose formula reads another gives its kept summary up when that one changes.
- **Again with FS2 in**: FS2's own block (11), the file's acts, Edit the figures, the home, the Help, FX13; `tests.test_budgets`, the guard, the split, the site, the rules, the names, the Help.
- **The neighbours, each alone, on the test page**: 36 older blocks (FX12, FX13, SP1 to SP3, EN3, TH-F, the Help, tables, controllers, the home, a dashboard's file) and 29 of
  step CL5d's (filters, saved views, What changed, budgets, alerts, the show, files, the languages, a phone, templates), none failing at the end. On the app's page: FX12, FX13, SP1, SP2.
- **The unit suite**: 137 modules, 718 tests. One failed and was mended: From and To carried the general class `mini` that another form uses (`tests.test_formclasses`);
  they stand in a `.by` label, which has the same rules. The modules that read the drawing, the split, the guard and the budgets were run again after it.
- **Three older checks read what this step changed on purpose** and were brought to it: a typed table without a title has its row of icons ("One click adds": the check's
  form of before FX13), "Rent (Shops)" keeps its letters ("The file's acts on a data source"), and a view's filters are read from the view, with no copy under a name shared
  by all ("filters a reader adds").
- A fresh build equals `site/`; `tokens.py --check`; `check-split`; the block headers: 467 on main and FX14's: 468.
- `node tools/perf/large.js hold`: nothing over; `big.home` reads `brief` 0.
