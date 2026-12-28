# 6137. Going back in a show, and an empty presentation

## Date

26 December 2026

## Status

Proposed

## The owner's words

"it should work like what we want it to work, not just that the UI looks like the feature, but that in the backend it fails." The points F637, F707, F431 and F429 of `tests/points.json`, step SW2 (`docs/briefs/SW2.md`).

## The decision

- 6137: gone back to over a step that laid a view of its own, a step shows its charts as it was left: a filter the presenter pressed there is there again. Chosen over the state in which the step was entered, which would lose that press. Where no step in between laid a view and the step has none of its own, a press made later stays, as before. A slide come back to at its last step stands under what all its steps lay, as on the way there.
- 6138: a presentation without a slide says so by the button pressed, and opens nothing. Its cover and closing alone are not presented.
- 6139: the show's words in French and Spanish stand in a file of the show's own, so they come with it and not with the first screen, and are checked by opening every part of the show in two languages side by side.
- 6140: a downloaded page shows on each step what the app shows, a dashboard's and a presentation's. The columns a step filters by go into the page, the rows its own filter left out do not: such a step keeps the page's figures and says so, and so do the steps after it that keep no view. What a step ranks (above average, the largest) is answered by the app as the page is made and goes along as its answer, never worked out again among the rows of the page: two wrong figures came of that. Chosen over taking those rows along, which would hand on what the person had filtered away. Of a column that goes along for a step alone, only the names the step says go in; the others are unnamed marks.

## What follows

No option is added and nothing kept is changed. A downloaded presentation stays in English, as every downloaded file.
