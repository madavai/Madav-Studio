# 5180. The example in every browser, every version; a deleted piece gone there for good

## Date

21 December 2026

## Status

Accepted

## The owner's words

"Brenvo used case is like [the first company's] data, appears for all users wherever they access their browser from. Can you get that
fixed?" (observation 436); on deleting, "Allow complete delete if user doesn't want it"; how far a delete reaches, "This browser, for
good".

## The decision

The example (Brenvo's twelve dashboards and its presentation) is part of the app in every browser, not given once. The build writes its
version beside it (`site/example/brenvo.v`: the first sixteen characters of the file's SHA-256, `engine/build/portal.py` `example`).
Each time the app opens, `templates/shell/example.js` asks that version; `portal.example` (carried by a backup) remembers, piece by piece
(a dashboard `page-<id>`, a presentation `deck-<id>` with its slides), the piece's mark as it was given (`PORTAL.workspace.mark`: its parts
in the names the example holds them in, its records' names and dates, read in a steady order; the alerts and when a dashboard was last
opened are left out) and the pieces deleted. The example is fetched again only when its version is new or a piece it gave is missing;
then, piece by piece (`PORTAL.workspace.give`): a piece missing is given; a piece as it was given (opened, never changed) is replaced by
the newer one; **a piece the person changed is kept as they made it, and the newer version of that piece is not given** (nothing is
added beside it); a piece deleted is left out. A browser that had the example before (`portal.example` "1") keeps every piece it holds
that differs from the current example as its own.

A piece moved to Recently deleted, or removed for good by a source's or a presentation's own Remove, is remembered by its id as gone
in that browser and never given back, by a reload or by a newer example; other browsers keep it. Put back from Recently deleted, it is
no longer remembered as gone. Where no version stands beside the file (an older host), the example is given once, as before.

## What follows

It replaces decision 4911's "once per browser". A piece only lost (not deleted by the person, as observation 432's) comes back the next
time the app opens. A piece deleted before this decision, past Recently deleted's seven days, is given back once (nothing remembered
it); one still in Recently deleted is remembered as deleted. The publish skill serves `example/brenvo.v` with the page. The walk's
block "Observation 436" holds it on the app's page; NV1 and BX7 read `portal.example` as the new memory.
