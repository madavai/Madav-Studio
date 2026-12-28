# 4420. The downloaded file shrunk, not scrambled, no eval

## Date

19 December 2026

## Status

Accepted

## The owner's words

"Shrink, no eval" (part 7, question Q3 of `docs/history/performance-deep-review.md`: keep the scrambling of a downloaded file's
scripts, or let it go). The brief of step PF10 (17.1): the build strips comments and spaces and shortens inner names by a fixed rule
(the same file every time), the scrambling and `eval` deleted, so the file is smaller, opens sooner, works with the browser's script
rule and is still hard for a person to read; plus a line in the file's foot: "Made with Madav Studio; all rights reserved".

## The decision

- 4421. One shrinker, `engine/build/shrink.py`, standard library only, run by the build on every script after `lean.js`: the spaces
  between tokens that need none go; a line break that may end a statement stays; a name a function declares inside itself (a `var`, a
  parameter, a function, a `catch`) is written shorter, in a fixed order (the most used first, `a`, `b`, …).
- 4422. Never renamed: a script's top names (the page's globals), properties, keys, the words of the language, `PORTAL` and `VW` (the
  name a dashboard's file writes in its place), and any name a function uses from outside it (a new name never hides it).
- 4423. Syntax the reader does not follow (an arrow, `let`, a template with a place, a label, an object written short) leaves that
  script unrenamed, its spaces alone taken out, or as it came; `shrink.why` says why; today every script of the page is renamed.
- 4424. The page itself carries the shrunk scripts, so every downloaded file (the portal as one file, a page as HTML, a dashboard's
  file with its playing slice and viewer) carries them as the page has them: nothing is done at download but leaving out what
  stands between the marks `/*app<*/` and `/*>app*/` and the scripts of pages a file does not hold.
- 4425. `PORTAL.run` (the file's runner in `templates/shell.html`) and the scrambling in `pack` (`templates/shell/views.js`) are
  deleted from the codebase; no script of the app or of a file runs text through `eval` (`tests/test_sec.py`).
- 4426. A file downloaded before this step keeps its own runner and opens as it did; a downloaded portal file still hands no
  scripts to a dashboard file of its own (`sliceSrc` asks `data-file`).
- 4427 (replaced by decision 5550: that line is deleted). The foot of a page downloaded as HTML says "Made with <product>; all rights reserved" beside the copyright
  (`PORTAL.filelook.foot` `own`, `footHtml`), the product's name read from the company's settings, never typed.
- 4428. The checks: `tests/test_shrink.py` (a sample of the language's corners runs alike before and after, every part renamed,
  every script parses, the same text twice), `tools/check-split.mjs` (the portal downloaded has no runner and no `eval`),
  `tools/check-filelook.mjs` (the foot's line). 4429 to 4439 stay free.

## What follows

The scripts are about a sixth smaller in the page and the downloaded portal about a third smaller (no base64, no scramble), and a
file opens without decoding its program first. What protects the app stays what is left out (DF1's playing slice, the marks); a file
that reacts to a click still carries the program that does it, shrunk: hard to read, never impossible.
