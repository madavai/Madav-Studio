# Brenvo: the one consolidated list for section 17's coordinator (17 December 2026)

The owner (16 December 2026): "Send to the coordinator, but not as a multiple list. List everything, all your observations in
detail, and send one consolidated list to the coordinator." Sent once, at the end of the How to step, to
session_01R7sWULEtAWEnFodadF38Ni. Everything below was seen by clicks in a browser on main's build (the How to step on #305 and
the data refresh after it; the review link on #307), unless an item says it was seen earlier and not checked again. File and line
references are to `templates/views/lib/widgets/` on main #307. The per-tile evidence (the setting, the window's words, the tile)
is `sample/brenvo/not-offered.json`; the coverage is `sample/brenvo/feature-matrix.md`.

## A. Colours that say the opposite of the alert (from the number check, 16 December; not checked again on #307)
1. Finance, "Revenue, second quarter 2026, of its budget": 90.7 is drawn green although it is under its target of 95; the alert
   band and the tile's red edge say red.
2. Finance, "Revenue 2026 month by month, set against the plan of 150 million" (set to More is better): April to June, under the
   plan, are drawn green (fault 14, waiting for NF6; the colour rule is `forms.js:130`, `budBad`).

## B. What the backup keeps that no control removes
3. The arrangement of the deleted dashboard "How to, part 2" (key `page-k8d3d6ch`: two saved views, 38 tiles each) is still in
   Settings > Back up's file; no page shows it and no control removes it.
4. Fault 15 (waiting for NF6): a new browser's first open writes an activity line "Design theme given with the sample content:
   ..." naming the first company; it is carried into every backup and no control clears the activity.

## C. Seen while fixing the numbers (16 December)
5. A tile shown live on another dashboard (Send to > Show on) has no Order row in its panel, so its order cannot be set there; it
   keeps the settings of the day it was sent (to change it: remove it and send it again).

## D. The How to step: every chart type with every option, tried by clicks (17 December)
The How to now has 127 tiles; 391 of 443 type-and-option pairs are shown. Every other pair was tried in the chart window
(Edit > Chart > A new chart) on a tile of that form:

6. **Calculation is offered on seven forms only** (big figure, gauge, columns, bars, line, area, table; `calcsFor`,
   `model.js:769`). On the other 24 forms the row is off ("“calc” is off for this chart"): pie, ring, tree map, map, heat map,
   scatter, columns and line, waterfall, figure and trend, combined, pivot table, funnel, Pareto, bullet, radar, histogram, box and
   whisker, sunburst, bubble, slicer, timeline, scorecard, forecast to year end, what changed. By design, or to be added? (A
   share of the total would read well on a pie, ring, tree map, funnel or pivot; the average month on a scorecard, bullet or
   figure and trend.)
7. **A formula or a division refused as a whole** (the window's Add stays off) on six forms, each with its own message:
   forecast to year end and what changed ("needs months and a measure that adds up from month to month", `lines.js:91`),
   sunburst ("needs a measure that adds up", `lines.js:111`), funnel ("Revenue per unit has no stages that narrow", `lines.js:76`),
   Pareto ("needs parts that add up", `lines.js:118`), waterfall ("needs a measure whose parts add up", `lines.js:121`).
   For a ratio that is right; but "Revenue minus Cost of goods" (a formula of two measures that add up, which itself adds up)
   is refused too on the sunburst, Pareto, waterfall and what changed.
8. **Deeper on a funnel is off in the window** ("“drill” is off for this chart"), with two dimensions, although the form is
   listed as one that goes deeper (`DRILLF`, `model.js:488`).
9. **Order: By name on a funnel and a Pareto is offered and taken, then quietly dropped**: the window shows the A–Z button and
   takes the click, but the tile keeps Largest first, without a word (`lines.js:59`: `out.sort = "value"` for pareto and funnel).
   The window should not offer it there, or say why.
10. **Settings the window takes that the chart does not draw** (the tile keeps them; the drawing ignores them):
    - Order: By name is drawn largest first on the tree map (City, Touring, Cargo...), the sunburst (Bicycle before Accessory),
      what changed (Germany, Netherlands, Poland...) and the box and whisker (DACH before Benelux and France); a histogram, map,
      scatter and bubble have no order to see. (A–Z is drawn as asked on columns, combined, columns and line, area, ring, pivot,
      heat map, slicer, waterfall and radar.)
    - Show N at a time is not applied on the sunburst (every part drawn), slicer (all 14 countries, no pager), histogram (all ten
      bins), bubble (every country) and what changed (8 asked: six countries and "8 others" drawn); on a funnel, box and whisker
      and radar with four groups it cannot be seen. (It works on columns, line, area, table, pivot, heat map and Pareto: "1 to 8
      of 10" and the pager.)
11. **A text made in the chart window** (A new chart > Text): the window has no row for its words and the editing panel no Title
    row for it, so it can only ever show the title typed when it was added; its Text stands is kept but not drawn
    (`kpi.js:119` draws title and words only). A double click on it in the editing screen opened a window over the editing
    screen that kept Done from being clicked. Its three dots do offer Add a note. A text from the insert bar's Text has no Note
    row and no Text stands row in its panel.
12. **A calculation on the year before, under the tile's own month filter**: a table by month with "On a year before, %" and a
    filter of its own on the 2026 months says "No lines from a year before under these filters, so there is no change to show."
    The calculation could reach the year before outside the tile's own month filter, or the window could say so when the two
    are chosen together. (On the How to the tile is made without the filter.)
13. **Timeline**: Show and Order are off ("off for this chart"), as for any chart by month; by design, listed for completeness.

## E. Older items still open (from the earlier hand-overs; not checked again on #307)
14. "Largest only" offers 3, 5, 10 or 20 (`TOPS`, `model.js:485`); 15 cannot be set.
15. A colour scale (Highlight) is for a pivot table only, not a plain table.
16. "In words" is off with a calculation or small charts (`options.js:171`), so a change on last year cannot be said in words.
17. What if is off on small charts, with a split or a calculation (`whatWhy`, `model.js:730`).
18. A link tile's words cannot be typed.
19. Dragging a tile by its title did not move it (capabilities row 99).
20. A dashboard cannot be downloaded as a presentation file of its own tiles (seen on 15 December).
21. A click set on a drawn shape never acts in the show or the slide's read view (`present.js` gives drawn shapes
    `pointer-events:none`; the annual review sets its clicks on texts over the shapes instead).
22. A presentation has no sections of its own (the slide panel's "Section" files the whole deck into a home folder).
23. A live chart's tile head shows on the slide and in the show, with nothing to hide it.
24. A tile put on a slide keeps unformatted figures (+29,299,013 for 29.3 m).
25. The How to's radar tile ("Radar of four bicycles") spills out of its card (the owner chose "Not now").
