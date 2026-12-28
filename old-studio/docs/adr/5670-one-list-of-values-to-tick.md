# 5670. One list of values to tick

## Date

23 December 2026

## Status

Accepted

## The owner's words

Observation 459: "I don't want separate engines... I want one engine for similar objects that is used across." On the audit EN1's row 4,
after a mock: "Make lists one". On 23 December 2026, of a table's column: "Data build owns it". This page holds step EN5, decisions 5670 to 5675.

## The decision

- **5670**: one file makes the list, `templates/ticks.js` (`PORTAL.ticks`): `box` for a place that stands it itself (a page's filter row, a
  phone's sheet, the grid), `open` for one that opens it from a key, on the one menu. It is a file by itself, not a part of the KPI engine,
  so a table drawn by the canvas and a downloaded file's slice can ask it too. `PORTAL.kpiHost.pop` is its name in the page's filters.
- **5671**: the figure beside a value is the page filter's own: how many lines the value has. A chart's list counts them under the chart's
  other filters of its own, since the chart counts under those alone; for what a chart leaves out, under the chart's filters as they stand.
- **5672**: a chart's list offers what the page filter's list offers: only values with a line under the chart's other filters, the largest
  first, the months in their order; one ticked always stays, also one the data no longer has. Before, it held every value by the alphabet.
- **5673**: every list of the right panel where several are ticked asks it: Filters of its own, Left out, Lit, Columns, Other measures. Only
  the first two have figures; a column or a measure has none.
- **5674**: "A new chart" opens the list under its field and each tick is a chip at once; Done, Escape and a press elsewhere leave the field ready for
  the next grouping, which is what "Done, add another filter" did.
- **5675**: Escape on a page filter's list is the one closing rule's alone (`PORTAL.away`), so its key has the focus again: the page's own second
  listener is deleted (`views/lib/kpihost.js`, `views/lib/explore.js`). With words in the search Escape clears them first.

## What follows

The guard (`tests/test_core_engine.py`) refuses a second list; a table's column (`tfMenu`, `templates/canvas/tabletools.js`) is named there as the
data build's until its step asks this one. How it asks: `docs/briefs/EN5-build.md`.
