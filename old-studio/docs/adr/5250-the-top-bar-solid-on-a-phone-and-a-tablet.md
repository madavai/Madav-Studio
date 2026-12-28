# 5250. The top bar solid on a phone and a tablet

## Date

21 December 2026

## Status

Accepted

## The owner's words

Observation 452 (an iPad, the home's top bar ringed): "Top bar: if you see on the top, it's not clearly visible." Chosen: "Solid bar":
on a phone and a tablet the top bar is solid in the page's own colour, as on a computer, with clear room under the device's status line.

## The decision

The measured cause was observation 365 step 4's frosted glass on the top bar (`.bar{background:color-mix(in srgb,var(--bg) 72%,transparent);
backdrop-filter:saturate(180%) blur(20px)}`, `templates/shell.css`, carried to a tablet by `PORTAL.phoneNav`): the page scrolled under the
bar showed through it and its keys stood faint. That rule and its reduced-transparency fallback are removed for `.bar` only; the bar keeps
its own `background:var(--bg)`, the house's line under it, and its place under the status line (`top:env(safe-area-inset-top)`, the room
filled by `body::before` in the page's colour). The tab bar and the sheets from below keep their glass. No new value: the bar uses the house
theme's `--bg`. The walk's BX5 check now holds the top bar solid on a phone; the block "Observation 452" holds it at 1024x1366, 1366x1024,
820x1180 and 390x844 by touch, light and dark, at the top and scrolled, and a computer unchanged.

## What follows

Observation 455/456 (pop-ups and their ground) are separate and not touched here.
