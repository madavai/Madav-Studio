# 5700. What moves without an end moves only while it is in view, and without laying the page out

## Date

23 December 2026

## Status

Accepted

## The owner's words

Observation 476: "This dashboard how-to has more than 10 tabs, and each tab has multiple sections. When I open this dashboard, it is buggy.
It gets stuck. The user experience is not fluid and smooth ... that fix should be applicable across the application." Chosen: "Capture the
whole series". This page holds the series' fourth step (SP4), decisions 5700 to 5704. The rule it builds is the analysis'
(`docs/briefs/OB476-analysis.md`, part 4, row 4): "Animations without end run only for what is in view, and move without laying the page
out."

## The decision

- **5700**: one watcher, `PORTAL.endless` (`templates/endless.js`), for the page and every shadow root in it, in the app and in a
  dashboard's downloaded file. An animation of a stylesheet that has no end is found as it begins; nothing is asked of whoever writes the
  rule. It runs while its thing is in view and the page shows, stands still otherwise, and goes on where it stood. In view is the place it
  moves in (the frame that cuts it off; without one the thing itself, with as much room as its own movement carries it), never where its
  own movement has it at this moment. What has an end is left alone. Whoever moves things frame by frame asks it: `sees(n, tell)` or
  `loop(n, draw)`. It names no surface, no page and no animation.
- **5701**: what stops a motion for another reason wins: reduced motion, the presenter's hold (K), a slide's Play, a script's own pause.
  The watcher lets go on only what it paused itself.
- **5702**: the canvas's mover keeps one clock; how long each thing without an end has stood still is taken off it (`drive.stood`), so a
  loop, dashes that flow and a living block that loops go on where they stood. While all of them are out of view it asks for no frame and
  no timer: the watcher tells it when one comes back.
- **5703**: what moves, moves by `transform` (a drawing's part), `translate`, `scale`, `rotate` or `opacity`. A part of an SVG is moved by
  `transform` alone: the browser lays it out every frame for `translate`, `scale` or `rotate` written on their own. A slide's thing that
  goes to and fro moves by `translate` from where it is drawn, as a dashboard's tile does; its style element is not moved with a moving
  icon.
- **5704**: a dashboard's connectors are laid again only when a tile stands elsewhere than they were laid for (its cell, or where a hand, a
  driver or a look moved it), and follow it until it has settled. A size told once more by their own watcher lays nothing. A tile's breath
  or tremble moves no line: it ends where the cell is.

## What follows

`docs/reference/pages.md` ("What has no end moves only while it is in view") holds the rule in full; `tools/check-endless.mjs` and the walk's
block "SP4: what has no end moves only in view" hold it; `docs/briefs/SP4-build.md` holds the measurements. It leaves the measured case to
the series' last step (SP5).
