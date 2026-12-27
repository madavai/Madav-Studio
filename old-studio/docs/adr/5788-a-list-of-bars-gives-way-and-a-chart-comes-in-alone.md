# 5788. A list of bars gives way in order, a slide's chart comes in alone, its kept filters with it

## Date

23 December 2026

## Status

Proposed

## The owner's words

"Scrolling is annoying" (observation 479); "that fix should be applicable across the application" (observation 476).

## The decision

- 5788: in a narrow tile a list of bars drops its per cent first, then sets each name on a line of its own over its bar and its figure. The other way, dropping
  the bar as a scorecard does, leaves a list of bars without bars; dropping the name leaves figures of nobody.
- 5789: a slide's chart is drawn alone when its page's rows arrive, only where nothing else on the slide reads that page or every chart; else the whole slide
  is drawn, as before. The other way, teaching every kind of thing to be drawn again alone, is more code for slides few people make.
- 5790: a slide's kept page filter is put into its charts once a page, as that page's rows are in; a choice the reader made meanwhile in the same grouping
  wins. The other way, holding the slide back until every row is in, makes a person wait for what they may not read.

5791 to 5794: not used.

## What follows

A new kind of thing on a slide that reads every chart, without naming its page, is named in `chartAlone` (`templates/views/lib/slide.js`) in the same step.
