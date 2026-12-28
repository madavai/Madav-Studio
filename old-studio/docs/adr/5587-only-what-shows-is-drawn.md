# 5587. Only what shows is drawn; the alerts, the weather and the story read figures

## Date

22 December 2026

## Status

Accepted

## The owner's words

Observation 476: "This dashboard how-to has more than 10 tabs, and each tab has multiple sections. When I open this dashboard, it is buggy.
It gets stuck. The user experience is not fluid and smooth ... that fix should be applicable across the application." and "Do not make any
assumptions." Chosen: "Capture the whole series"; for the alerts, the weather and the story as a dashboard opens "Last reading, then
refresh"; the ceiling "No freeze over 0.2 s"; "After themes, before EN". This page holds the series' first step (SP1), decisions 5587 to 5599.

## The decision

- **5587**: a tile that does not show is not drawn: a tile of another tab, a tile left for later below the fold. A tile's alert is read from
  its figures by the one drawer run dry (`DRY`, `alertRead`), stopped where the alert is known; never a second rule of an alert.
- **5588**: an alert is read after the page shows, a piece a task (24 ms of tiles a piece; one tile's figures are one piece), and only when
  the page's lines, its filters, what the visit holds on tiles or the tile's own description are other than when it was last read.
- **5589**: the last reading is, in a visit, what the tile said when last read or drawn; between visits one record for every page in this
  browser's database `portal.answers` (`PORTAL.keptAnswers.reading` and `read`): values only, cleaned by one rule, never shared or sent, in
  no backup. Taken within the owner's choice; where it is kept is for the owner to confirm (the record names the other way considered).
- **5590**: once read, the bands alone (the line of KPIs out of range, the weather) are drawn again where they differ, once, after the tiles
  left for later and what waits to be read; the bar and the editing screen are told; no tile is drawn again for it.
- **5591**: whatever must be exact reads first: a downloaded file, the list Needs attention as it opens; `PORTAL.lateTiles = false` (the
  checks' alone) reads everything at once.
- **5592**: a tile that can raise an alert waits below the fold as any other (it replaces plan step PF5's refusal); a tab clicked is a
  board read afresh; a board drawn again on the same tab keeps plan step PF12's rule.
- **5593**: tiles wait on a dashboard with steps, looks, connectors, motion or the weather too. Standing at once: what stood at once before,
  and a tile that holds a connector's end, a tile with a click of its own and what that click acts on. Every tile stands while a step is in
  hand, a strip plays by itself or is told by scrolling, the page plays or flies to a look; a step, a look, Play, Read it to me and Tell it
  as a story draw every tile first.
- **5594**: a figure, a small line, a gauge, a bullet, a scorecard, a slicer and a timeline are reckoned as low as a row of figures (140),
  so none in view is left for later.
- **5595**: the remarkable's steps show as kept and are found again after the page shows, a piece a task, only when their key differs
  (each engine's `stamp`, the tiles, the strip, the tab order, the language); the key is kept with the last reading. A strip found other
  than kept is drawn as before and, as before, not kept by a reading alone.
- **5596**: a print of lines (`PORTAL.ledger.print`): two mixes of every value, a named list's its name's, made once a list, no clock; it
  says whether what was read still stands, never what a figure is.
- **5597**: the figures the notices read are read a piece a task and handed to the laying as read.
- **5598**: a large dashboard is measured by hand with `node tools/perf/large.js` (seconds of the machine and counts); it is no budget
  (the series' step 5 makes the measured case).
- **5599**: the engine counts for the checks `kpiDraw`, `alertRead`, `remStage`, `remSame`.

## What follows

`docs/reference/pages.md` ("A dashboard draws only what shows") holds the rule in full; the walk's block "SP1: only what shows is drawn"
holds it as counts. It replaces "a KPI of another tab is worked out for its alerts, not shown" and, of plan step PF5, "never a tile that can
raise an alert" and "never on a page with steps, looks, connectors or motion". It leaves to the series' next steps: one draw a change and
borrowed figures (step 2), the columns' way and answers kept between visits (step 3), animations (step 4), the measured case (step 5).
