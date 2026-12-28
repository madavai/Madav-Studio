# 4390. Scripts as files of their own at the web address, the one file everywhere else

## Date

19 December 2026

## Status

Accepted

## The owner's words

"Separate at web address" (part 7, question Q4 of `docs/history/performance-deep-review.md`: "At the web address: scripts as files of
their own beside the page (faster repeat visits), with the one file kept for downloads and the artifact, or one file everywhere?").

## The decision

The build makes the portal as one file, as before, and takes it apart for `site/` alone: every script that runs (but `boot`) becomes
`site/js/<id>.<hash>.js`, named after its text, in the same place and order (`engine/build/split.py`); the four scripts that already ran
after the one that draws the first screen wait until the page is read (`defer`). A script's text is read through `PORTAL.code(id)`
wherever it stands. The files are kept a year by the browser (`site/_headers`) and by the offline copy, which answers them first and
keeps the page once. Decisions 4391 to 4396 are the parts of it written in `docs/reference/build.md` (one file made and put back byte for
byte; same order; `PORTAL.code`; the headers and the copy; the checks read the one file; the budgets "page"); 4397 to 4419 stay free.

## What follows

The artifact, a snapshot, another company's page and every download stay one file, unchanged. A repeat visit reads the scripts and
their compiled form from the browser instead of the whole page. The first visit still carries everything the home needs before it
can draw (the Help's book, the home's data blocks): reading those only when first used is D5's other half, left for a later step.
