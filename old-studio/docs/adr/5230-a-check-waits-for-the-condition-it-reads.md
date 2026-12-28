# 5230. A check waits for the condition it reads, never a fixed time

## Date

21 December 2026

## Status

Accepted

## The owner's words

Section 17's coordinator, task HT8s: "make one check of the walk steady ... Make the check wait for the condition it means (the
off-screen delivery finished, the show put away) instead of fixed times ... never loosen what it holds".

## The decision

The check "Both slides move: quick presses leave one slide, fitted; ... leaving half way puts everything away" (block "Under the
pointer (step HT8)" of `tools/check-served.js`) failed 4 runs in 6 on main, run alone, always `{"on":false,"left":N,"shown":N+1}`
with N 1 or 3. The app is not at fault: after Escape the Organization pages left are delivered as slides and drawn small (round step
R8, `apSweep` 900 ms after the address changes, then `pageShot`, three at a time), each host laid out at `left:-30000px` with
`data-export`, shown, and given back as it stood. The check waited 700 ms, then waited for no host at `left:-30000px` (which held at
once, before the delivery had started, or in the gap between two jobs) and read in a later call, while a delivery had begun: the N
styled hosts were the delivery's. Now the wait and the read are one call: it returns the reading only at a moment when the show has
ended and no host is laid out off screen, so a host still styled then is the show's; a wait that runs out (60 s) fails the check. The
fixed 3.2 s after opening the page is the condition that the show stands on the first page with its tools and the fonts loaded. What
the check holds is unchanged. The rule is written in `docs/reference/checks.md` and `.claude/rules/checks.md`.

## What follows

Run alone 8 times after the change: 8 passed (before: 2 in 6). Other fixed waits of the walk that read what the app does by itself
are changed the same way when they are found unsteady.
