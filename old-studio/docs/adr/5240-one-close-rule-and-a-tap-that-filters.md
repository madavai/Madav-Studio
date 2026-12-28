# 5240. One rule shuts whatever a click opens; a tap on a chart filters at once

## Date

21 December 2026

## Status

Accepted

## The owner's words

Observation 450 (IMG_0603): "On iPad, when I click on the graph or on a tile, it should behave like a computer. Take away straight
away into the next one. No need to ask. Show only this." Observation 451 (IMG_0602): "this bug is across all three: laptop, phone, and
iPad. When a user clicks on something, if the user clicks somewhere outside of that window, somewhere on the screen, or clicks on a
different icon, the previous should go away ... It should be seamless, like any other application." Chosen "Work panels stay".

## The decision

- 5240: on a touch screen a tap on a chart's mark that filters is its click (`PORTAL.kpiHost.tapCard`): the page is filtered at once and
  no card opens; the card's "Show only this" button and its style are deleted.
- 5241: the figure is not lost: a computer's hover card is unchanged; on a touch screen the chart's own labels and the page drawn again
  under the filter say it; a mark with no click keeps its card in the tile.
- 5242: one rule, `PORTAL.away` (`templates/away.js`), for whatever a click or a tap opens: a press outside it or on another key shuts it,
  its own key toggles it, one opened from inside it stays with it, a new address shuts everything.
- 5243: a window with a veil is no press elsewhere for what it covers; the work panels (the editing screen's right panel, Ask Madav's)
  are never handed to the rule; Escape stays each place's own.
- 5244: every place that opened something moved onto the rule (the list in `docs/reference/ui.md`, observation 451).
- 5245: a filter's list goes at once and its page is told once the press ended, unless the press drew the page again, so a press on
  another filter opens it at once.
- 5246: left as they were: windows that shut at a press on their veil, the one Bring in offer (the Data Factory's file, already shut
  at a press outside it), a downloaded file's own lists, the home's empty search, the editing screen's slide filter bar's own click.

## What follows

Settings no longer stands over Needs attention; a second tile's three dots open with one press; a filter's list, a tile's menu or a
bar's panel inside a view shuts when the bar is pressed. Checks: `node tools/check-away.mjs`, the walkthrough blocks "Observation 450" and
"Observation 451". It replaces step PHN3b's "Show only this" in the card (the card stays for a mark with no click).
