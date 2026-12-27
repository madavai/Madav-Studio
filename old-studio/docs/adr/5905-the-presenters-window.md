# 5905. The presenter's window shows the room's own slide

## Date

24 December 2026

## Status

Proposed

## The owner's words

"Build presenter view" (observation 495), as the mock `docs/briefs/mocks/presenter-view.dc.html` shows it, in place of the Presenter window.

## The decision

- 5905: this slide is a twin of the nodes that stand in the room's window, kept in step. The other way, the slide drawn a second time for this window, would have to be told of every filter, step and motion, and would be a second drawing.
- 5906: the next slide and the small ones are the app's one small drawing with their live charts, made as they come into view and once a show. The other way, every slide drawn as the window opens, takes seconds with sixty slides.
- 5907: any move takes the dark away, a step of the slide too. The other way, a step walked under the dark, leaves the room to find a slide it never saw change.
- 5908: a number is the count's own, so the cover is 1. The other way, the slides alone counted, gives a number the show's bar does not say.
- 5909: the room's window reloaded or left shuts this window. The other way, it stands there with nothing behind it. A window reloaded from a page on a disk cannot be written again by any browser rule, so it is shut and said.

## What follows

What changes in the room's window shows in this one by itself; only the small drawings have to be told of a new kind of slide (`pwSmall`).
