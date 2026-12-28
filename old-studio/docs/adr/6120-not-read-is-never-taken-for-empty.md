# 6120. Not read is never taken for empty

## Date

25 December 2026

## Status

Proposed

## The owner's words

"Keep stability as top priority." The points F630 and F631 of `tests/points.json`, found by the reviewer of HF10; step HF12 (`docs/briefs/HF12.md`).

## The decision

- 6120: the one question of HF10, whether the slides have been read, is asked in the same place for every record kept beside them (a cover's or a closing's own files, a design theme's, the default theme's, the front page's band). What is drawn waits for its record and fills itself when it comes, without taking anything out of a hand; whoever writes a record anew reads it first, and is refused in words, with Read again, where it has not come within fifteen seconds or cannot be read. The app begins no later than before.
- 6121: a cover or a closing whose files are still to come is drawn as a page that waits, never as one without them. Its editing screen, Present and Download wait for them; none begins, and nothing is written, on a page that has not been read.
- 6122: the browser's store itself writes over no record, and takes none away, whose last reading failed. A backup and the drive's copy are not made where the records cannot be read, where they were made without them before.

## What follows

Nothing kept is changed and no option is added. Read in full: `docs/reference/build.md`, "Not read is never taken for empty". Held by `tools/check-records.mjs`.
