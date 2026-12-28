# 5705. How to is a measured case, and a window open over a dashboard draws no tile again

## Date

23 December 2026

## Status

Accepted

## The owner's words

Observation 476: "This dashboard how-to has more than 10 tabs, and each tab has multiple sections. When I open this dashboard, it is buggy.
It gets stuck. The user experience is not fluid and smooth ... that fix should be applicable across the application." Chosen: "Capture the
whole series"; the ceiling for How to: "No freeze over 0.2 s". This page holds the series' last step (SP5), decisions 5705 to 5707. The rule
it builds is the analysis' (`docs/briefs/OB476-analysis.md`, part 4, row 5): "How to is a measured case: its opening, a tab click, an opening
again and its stillness have ceilings in `tools/perf/budgets.json`", so that "it cannot come back unseen".

## The decision

- **5705**: the example's largest dashboard, How to, is counted in the app people open (`site/`), by `node tools/perf/large.js hold`: the app's
  start in a new browser, the first opening, a tab not seen and one seen before, an opening again from the home, a fresh load, the browser
  opened again, and five seconds after the last act at rest. Each count is held under its ceiling (`big.*` in `tools/perf/budgets.json`) and
  the unit suite runs it. It holds counts, never seconds: `large.js` without `hold` stays the tool for the times.
- **5706**: a count that says a rule is held at 0 or 1, or as measured: nothing drawn at the start, one board an opening, none of a dashboard
  that does not show, the tiles of one tab, no pass line by line where every answer is kept, nothing moving at rest. A count of work (passes,
  figures read, tiles in a click's own task) is held with the house's room, a tenth or a little more, a few where it is small. A run
  waits until the counts themselves stand still, since work in short pieces is no long task.
- **5707**: a window open over the page is no part of what a tile is drawn from. The editing screen keeps a tile that did not change under a
  signature (`keepSig`), and that signature held every class of the page's root. The class that holds the page still behind a pop-up
  (`pop-still`, observation 455) therefore had the whole board drawn again each time something was made or changed through a window. Its two
  classes are left out of the signature; every other class stays in it.

## What follows

`docs/reference/pages.md` ("How to is a measured case") holds the rule in full; `tests/test_budgets.py` and the walk's block "SP5: a window open
over a dashboard draws no tile again" hold it; `docs/briefs/SP5-build.md` holds the whole series' measurements. A step that changes the
example's How to measures it again and says so.
