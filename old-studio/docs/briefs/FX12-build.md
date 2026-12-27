# FX12: three faults of a dashboard made from a file, as built (section 17, 23 December 2026)

Brief: the coordinator's message to the worker. Decisions 5730 to 5734 (`docs/adr/5730-a-dashboards-file-is-the-dashboard-on-the-screen.md`,
proposed: taken with the recommended option). The rules: `docs/reference/viewer.md`, "A dashboard's file is the dashboard on the screen";
one line each in `docs/reference/ui.md` (observation 440) and `docs/reference/kpi.md` (plan step CT1).

## 1. The HTML file is the dashboard on the screen
The cause, as read by CL4's worker, held: `kpihost.js` pushed a short list of panels of its own whatever stood on the screen, and skipped every
tile still as its file made it. Now each tile that stands is a panel, in its order. What a person sees in a file:

| On the screen | The file before | Now |
|---|---|---|
| Just made: 10 tiles | 7 other panels | the same 10, titles, widths, order, figures |
| A tile removed or hidden | still there | gone |
| The table by two groupings | one grouping, by month | the same columns, sorting and paging alive |
| A chart of another dashboard, a calculation, a table typed by hand, a controller | missing or an empty tile | there, as the app draws it, still |
| A free canvas | rows | the same places; one column on a phone |
| A tile's fill, border, corner, title look, note | only its chart colour | there |
| The dashboard's looks | missing | the row of their names; a click shows the look |
| The filters | every grouping | those the page shows; months chosen stay chosen |
| "Every record" as a tile | always | behind the count of records, in a window |

Measured on the example's twelve (the tab that opens; tiles on the screen and in the file): 21/21 (How to), 11/11 (Sales), 11/11, 9/9, 8/8, 7/7
(Executive overview, all from other dashboards), 6/6, 5/5, 5/5, 4/4, 1/1, 1/1. The PDF report and the presentation file draw from the app's own
engine: they already held the dashboard's tiles (checked, unchanged).

## 2. One ⋯ on the title's row
Each drawing makes the title's row anew round the same box of tools, and each new row's fitter made a ⋯ of its own beside the last one's, then
folded that one as a tool. The fitter takes away every ⋯ that is not its own. (Measured before: 1, 2, 3 after two tabs; now 1.)

## 3. Chips on a phone
Seven chips or more on a dashboard's tile keep their words and wrap, the tile as high as they need (`.cv-xtile`, both stylesheets). Before, at 390
with twelve: the page 616 wide. On a slide the box is fixed: as before.

## The three blocks moved, and the checks that changed
- "A downloaded dashboard plays like the app" 20 before, 20 now; "The looks' row…" 20 and 20; "440: …" 8 and 8. On the page before this step the
  same three fail 7, 2 and 1.
- The new block "FX12: a dashboard's file is the dashboard on the screen", also on the app page's short list.
- Three older checks read the old file: OT1 (a tile as its file made it was to be absent: now present), FD3 (the figure tile's markup), OL1b (it
  pressed a bar of a panel the file no longer adds). Each says what the file holds now.

## Limits, each a step of its own if wanted
- **What the viewer cannot count stands still**: a calculation (year on year, share, running, moving average), a figure divided by another, an
  average, figures in a row, a list of members. Once the file is filtered such a tile says so. Teaching the viewer each is the next step.
- **A controller on a dashboard stands still in its file**; the Help says "A downloaded HTML file keeps the controller alive", which holds for slides.
- A tile with filters of its own that reach past the page's filters: the file holds only the lines the page's filters let through (the owner's
  rule), so it counts those.
- A tile's click ("On click") does nothing in a file, as before.
- What the dashboard notices reads the same figures in the file, but writes a large one in full where the tile writes it in millions ("13,284,642" for
  "13.28M"); on a tile that stands still it does not say "Stands still" for a month with no figure.

## Found, not mended
- **The line of KPIs out of range** (the band over the tiles) is not in a dashboard's file: open Finance in the example, download as HTML.
- **A presentation file of a dashboard writes "+ Tab" and the filters' names on the slide**: any dashboard, Download, Presentation.
- A free canvas in a window made narrow keeps its places until the page is drawn again (the example's Marketing, 1440 to 390); opened narrow it is one column.
- An empty text tile ("Write a text.") is an empty tile in the file.
- The walk's "DT4: a dashboard's downloaded file wears its theme's band" fails 6 of 66 and "Spotlight while presenting" 1 of 19 on this step's
  starting point too (`claude/s17-CL4` at db9e8cb), the same checks: not this step's.

## Checks (on the joined head: `claude/s17-FX11` with SP3, EN3 and EN8, `claude/s17-CL4`, main)
- A fresh build equals `site/`; `tokens.py --check`; every `tools/check-*.mjs`, `check-late` and `check-split` among them.
- The unit suite once, 712 tests in three parts: one failure is left, the known one (`tests.test_budgets`: `dash.addBlock` cube0 and sums 18 > 16). Two it
  found were mended and run again: the canvas's styles stay one block in both stylesheets, and `test_cards` reads the look's rule where it stands now.
- The new block on the app's page and on the test page (16); the three moved ones on both (20, 20, 8).
- Thirty blocks in all on the test page, each alone, all green: downloads (the page's file, FD3, OT1, OL1b, AF-E1, TH-F, FX6, words and pictures), and a
  dashboard's budget, controllers, looks, shapes, placing, tools, tablet head, SP1 to SP3, CL4. Two blocks CL5a moved ("The foot of a page…", TH-F) from its
  branch on this page: 4 and 42.
- Looked at: the walk's dashboard and the example's twelve, screen and file side by side, light; Finance and the walk's free canvas dark; Marketing at 390.
  That look found the notice of a tile with filters of its own counted from the page's lines in the file: mended, with its check in the block.
