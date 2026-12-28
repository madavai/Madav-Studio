# 4500. What the first screen does not need stands after the shell

## Date

19 December 2026

## Status

Accepted

## The owner's words

"PF2 to PF10, Security leftovers - Lets do this as 17.1 before 19" (part 7), for the deep review's D5, second half: the page arrives in
the order it is needed (`docs/history/performance-deep-review.md`, part 5), PF6's open point (`docs/briefs/PF6-build.md`, its first and last risks).

## The decision

Three things the shell does not need to draw its frame move after `shell-app` in `templates/shell.html`, in the one file and so at the web
address too: the chargeback lines (`cb-data`), the leadership block (`lt-data`) and the Help's book (`shell-help`, which at the address
then waits like the scripts after the shell, `defer`). One function says when the blocks have arrived: `PORTAL.late()` in `boot`, a
promise kept once the element after the last of them stands, or the page is read. The shell's first route (`begin`) and a file kept in
the browser that takes the chargeback's place (`dataIn`) wait for it. The Help is offered from the start (`CAN.help`, its button and its
icon, while the page is still arriving), settled by its script's tag once the blocks have come; F1, "?" and the button asked before its
file has run open the manual as soon as it stands (`helpComing`, at DOMContentLoaded). Decisions 4501 to 4504 are its parts in
`docs/reference/build.md`; 4505 to 4519 stay free.

## What follows

On the phone profile over HTTP/2 the first paint comes at about 3.1 s instead of 4.3 s and the home is usable at about 4.8 s instead of
5.4 s (`docs/briefs/PF6b-build.md`). The home still reads the chargeback lines and the leadership block to draw its tiles, so it waits
for them: a block read by the shell before its first route (`fp-data`, `ic-data`, `sx-data`, `ro-data` and the small ones) stays before
it. A block moved after the shell later must be added to `PORTAL.late`'s list (`tests/test_split.py` holds them equal), and nothing may
read it before `PORTAL.late()` is kept. No figure changes.
