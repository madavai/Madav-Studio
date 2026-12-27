# 9000. A third surface, Data Factory, in the core engine

## Date

20 December 2026

## Status

Accepted

## The owner's words

"Third column, but not all capabilities may be relevant for data" (20 December 2026, the data build's plan, `docs/plan-data.md` A6;
which rows have a place there, chosen: "The five proposed").

"I would like to call this Data Factory. This capability, like we call slide presentation and dashboards, this one will be called Data Factory." (20 December 2026; chosen: "Data Factory; a data source").

"These are data core capabilities. We don't need to have them as part of the admin control. The thumb rule to have an admin control is: if something we develop can be reused in other capabilities, then it should be developed as one single engine rather than a dedicated engine for each capability. If it's a single engine, then we will have it in admin control, but some of the topics are very, very core to data capabilities, which may not be of any usage to slides or dashboards. No need to add them in admin control." (20 December 2026).

## The decision

The core engine's one table gains a third surface, `data`, beside `slides` and `dashboards`, in that order. Settings > Admin Control
shows it as a third column, named Data Factory on screen (French "Fabrique de données", Spanish "Fábrica de datos"); one thing
inside it stays "a data source". The surface's id in code, the kept switches and `templates/register.json` stay `data`.

- A row that does not belong to data shows a dash there (the state `none`), never a switch.
- Only the rows that belong to data carry a `data` state in `templates/register.json`. A row that names none has none there, by the
  cleaner; nothing is written for the others. So a row another round adds without the key is right by itself, and the shared file
  takes five small additions instead of a change on every row.
- A row whose switch on data comes with a later step says "Later" (`later:<step>`). From step DA0: Chart, Upload a file, Connect a
  folder, Connect a drive and Collect while reading, `later:DA3`.
- The filter "Not on both" reads "Not on all". Data counts only for a row that has a place in the Data column, so a dash never lists
  a row; a row whose Data says "Later" is listed while it stands on the other two.
- Of the data build only what also shows on dashboards or slides gets a row of Admin Control: the mark on a chart where data is
  short (DA5: Dashboard on, Slides a switch that starts off, a dash on Data Factory) and "Where this comes from" on a chart (DA9).
  Profile, the cleaning steps, checks, business rules, hand-kept tables, master lists and links get no row and no switch; About
  this data stays always there.
- The kept switches may name `data`. Their three cleaners (`PORTAL.core.clean`, `admin` in `engine/company.py`, the store's in
  `functions/api/store.js`) are changed together; a kept value of before reads the same.

## What follows

- `PORTAL.core.surface("data")` answers `data`; `PORTAL.core.PAGES` holds `data`, a data source's own page (step DA3).
- The guard "every row a working switch on both surfaces" (observation 275) stays the rule of Dashboard and Slides, and no entry
  of its allow-list is made for the Data column. The third surface has its own rule, (g) of `tests/test_core_engine.py`: a row is
  `none`, `later:DA<n>` or `on` there, starts off there only where it is `on`, and is asked there once it is `on`; with
  `tools/check-core.mjs`, block "the third surface, Data".
- Nothing is built on data yet: no switch is offered there until step DA3.
- It replaces nothing: every switch of before works as before.
