# 5190. Three walk blocks brought to what the app now does; nothing in the app changed

## Date

21 December 2026

## Status

Accepted

## The owner's words

"A fault of the app is fixed in the app, never by loosening a check" (`.claude/rules/checks.md`, S17); "a check out of date is brought to
what the app does and names the step that changed it" (WK1).

## The decision

Three blocks of `tools/check-served.js` failed on main (6e10c61 and later). Each held an expectation an earlier, chosen step had
changed; the app was right each time, so the block is brought to the step and names it:

1. **U7 "The top bar the same on every page", on a phone**: the bar's keys are measured on one row; since step S19b (decision 5161,
   the owner's choice "Wrap under the bar") a note of the bar stands under it on a phone, the whole width, for its four seconds. The
   note is text said for a moment, not a key of the bar: it is left out of the one-row measure. The bar's ids (Add, Filters, the
   three-line button), the sheet's icons and nothing wider than the screen are held as before.
2. **PT1, on a phone**: a dashboard made from a file holds two page tools (Save as and Remove this page) since step DA3c4b deleted
   Data sources from it; the block's computer half already read two, its phone half still three. Both now read two, each a key of the
   three-line sheet. Not from 443, 445 or 449: the phone's sheet holds every tool the page has.
3. **H2 "The Help covers every capability of section 17"**: no entry is missing. The chapter Data and sources is in parts since step
   DA3h (a chapter past eight entries gives each a part, HW); Choose from my drive stands in its part "data-in" and a column of one's own
   in "data-columns". The block reads the chapter and the part.

## What follows

The three blocks pass on the test page; the blocks of 436, 442 to 447, 449 and S19b, `tools/check-barplan.mjs` and
`tools/check-help.mjs` pass with them. A step that changes what a block reads mends that block in the same step, on every size it
checks (the phone's half too).
