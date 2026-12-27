# 5261. A pop-up stands out from the page in the dark face

## Date

21 December 2026

## Status

Accepted

## The owner's words

Observation 456: "Also, can you make a little variation in the color of the pop-up and the backend? Both look the same dark black. It's
very difficult to visualize and work on it." Chosen "Lighter panel, dim page", across the application.

## The decision

Three values of the house theme's faces (`themes/house.json`, `engine/theme.py` `FACE`, `tools/tokens.py` `FACE`): `pop` and `popLine`
(dark rgb(46,44,40) and rgba(233,228,220,.30); light `initial`, so each keeps its own ground and edge there) and `veil` (dark
rgba(0,0,0,.62), light rgba(0,0,0,.45)). Every window card, `.ac-box`, Settings, menu (`.mn` in both stylesheets), side panel and sheet
reads `var(--pop, <its own>)` and `var(--pop-line, <its own>)`. The page is dimmed by one rule on both faces: every veil is `var(--veil)`,
and Settings, `.ac-box` and a pop-up in the middle dim the page through `body::after` (under them and the bar, a press going through).
In the light face this changes only the dimming (a phone's sheet's veil, Settings and Actions and decisions dimmed behind, the Colours
window's backdrop .32 to .45).

## What follows

A new pop-up, panel or window reads the two values with its own as the fallback; a new dim is `var(--veil)`.
