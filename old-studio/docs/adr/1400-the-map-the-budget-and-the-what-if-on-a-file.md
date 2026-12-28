# 1400. The map, the budget and the what-if on a dashboard made from a file

## Date

14 December 2026

## Status

Accepted

## The owner's words

"A country column should be enough." Chosen: "Only an uploaded budget file", "Any two, you pick", "Now, beside section 16"
(observation 114; step FD1, `docs/briefs/FD1.md`).

## The decision

- **The map** on a dashboard made from a file draws its column of countries, found by one rule for any company (`PORTAL.atlas.column`):
  the first grouping whose name says country, else the first whose names are countries or their two- or three-letter codes (at least
  two, nine in ten of them on the map). Where a country stands is one fixed table, `PORTAL.atlas`, by name or code, moved out of the
  map's drawing so the rule and the map read the same table.
- **The budget** comes only from an uploaded budget file, never a column of the same file; the Upload icon on top of a file's dashboard
  takes it. `kpiHost.budgetOf` says which measures stand against the budget's amount (a name of money) or hours (a name of hours), and
  which groupings meet the budget's (the budget reader's own names, `PORTAL.ingest.budgetGroup`, and the column of countries). The
  mark, the gap, the sentences and the reasons are the built-in pages'.
- **The what-if** on a file's dashboard has two sliders, each one of its measures that the reader picks (First slider, Second slider);
  the figure follows their product. The built-in pages' what-if, map and budget are unchanged.

## What follows

- A budget file's groupings are still only the seven the budget reader knows (CoE, country, employee type, work type, project, cost
  centre, vendor); a budget by a department or an account group is added up by month. Keeping any column of a budget file as a
  grouping is a change to the budget reader and its Python twin, left for the owner to ask.
- This step does not carry the budget's marks or the picked sliders into a file's dashboard downloaded as HTML.
