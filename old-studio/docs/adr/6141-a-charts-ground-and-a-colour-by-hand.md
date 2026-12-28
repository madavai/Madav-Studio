# 6141. A chart wears its slide's ground, and a colour chosen by hand stays

## Date

26 December 2026

## Status

Proposed

## The owner's words

"it should work like what we want it to work, not just that the UI looks like the feature, but that in the backend it fails." The points F473, F510 and F707 of `tests/points.json`, step SW2 (`docs/briefs/SW2.md`).

## The decision

- 6141: a live chart on a slide wears the face of its slide's ground, light or dark, wherever the slide is shown; the app's own face never reaches it. The two faces are written from the theme's values. Chosen over a tile with no ground of its own, which would change every slide made so far.
- 6142: on the app's dark face a colour chosen by hand is shown as chosen from 2 to 1 on, and white below that. To review: navy (#1F3864, 1.57 to 1) is white there. Chosen over every colour as chosen, which would leave words nobody can read, and over a lighter shade of it, which is not the colour that was chosen.
- 6143: a presentation file with a slide per step shows on each slide what the show shows on that step. With one slide for all steps the figures are those of all, and the download says that the steps' filters are not in it.

## What follows

No option is added and nothing kept is changed. A slide on a ground of the app's own face looks as before.
