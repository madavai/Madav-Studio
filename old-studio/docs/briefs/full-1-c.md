# FULL1, part C: the parts together, second half

The walkthrough session's report on `docs/briefs/FULL1.md`, 27 December 2026. Nothing was mended and no check was changed.

## The head
`main` at f39ba8b (its code is 010c35e0). A fresh build equals the committed `site/`; `python3 tools/tokens.py --check` is clean.

## The counts
Of the 519 points of `tests/points.json` with a `press`, the 259 at the even places, from D2 to F738.

| Run | Green | Load | Known | Older | Today | Not finished |
|---|---|---|---|---|---|---|
| 259 | 257 | 0 | 0 | 0 | 0 | 2 (D10, F254) |

Both red ones are unfinished points that section 7 of the status page names, so they are counted once, as "not finished". One find outside the points was made by hand on the way (C1 below): the app's, older than today.

**How it was run.** 13 runs of 20 (the last of 19), two runs at once, not four: `tools/points.js` opens six browsers a run by itself, and two runs already held a load of 8 to 14 on this machine's four cores. No press was red under load. The two red ones ran once more alone, then on d4bbdfdc, built in a worktree of its own: red there too, with the same lines word for word.

## The red ones
| Point | Which | The check or the app | What a person sees, with its steps | How bad, how often | File |
|---|---|---|---|---|---|
| **D10** A workbook's look | not finished (`state` open, step W-Work of the plan); the same on d4bbdfdc | **The app**: not built | New data source, Upload, a workbook with a coloured heading, a yellow cell, a bold column, a wide column and a frozen first column: none of the five comes in, and no line says so (it says only "6 formulas came in; 3 keep the file's figure."). The dollar form, the percent and the figures do come in | Looks wrong; weekly (the list's own word) | the reader and the sheet: `docs/briefs/WB1.md` |
| **F254** Things left over when a layout is changed, slide 9 | not finished (section 5 of the status page); the same on d4bbdfdc | **The app** | Drop a presentation file with a slide of six pictures on the home, Open it as it is, that slide, Edit, Change the layout, the layout with three figures: the first picture, 1.95 x 1.5 in, becomes a strip of 9 x 0.63 in that shows sky and two bits of hill. **One change is enough**, not the eleven of the press. The line says "Layout changed. Set at the foot: 5 pictures." and nothing of the sixth. It offers Undo (not pressed on this slide) | Looks wrong; rarely | `templates/layouts.js` (`roomy`, as the status page says; not traced) |
| **F254**, slide 6 (three of its five red looks) | the same | **The check is behind** | The same file, the slide "Words on shapes", the layout with a chart: all six shapes stand clear and can be read; "One look" is 1.43 x 0.67 in where the press wants the smaller 1.19 x 0.56. The turned shape stands upright, which is decided (6028) and said: "Set straight". Undo, Done and a reload bring the slide back as it was, its turn too | None | the press of F254 in `tests/points.json` |

## Found by hand beside the points
| Name | Which | The check or the app | What a person sees, with its steps | How bad, how often | File |
|---|---|---|---|---|---|
| **C1** The list of slides beside a slide that is read starts at the top on every slide | older (the same on d4bbdfdc); not in the list of points, in no document searched | **The app**; no check looks at it | A presentation of 30 slides at 1440 x 900, read. **Twelve times the right arrow**: slide 13 shows, the list still stands at slide 1 and its lit slide is out of sight. **The list rolled down, slide 22 pressed**: slide 22 shows and the list jumps back to slide 1, so slide 23 has to be looked for again. The editing screen's list follows as it should. In the picture slide 4 looks lit: that is only the mouse resting on it | Looks wrong, and in the way; every week, for whoever reads a presentation of more than eight slides | `templates/views/lib/slide.js` (`PORTAL.deckStrip`: the list is made anew for each slide and nothing brings the lit one into view) |

Nothing here is lost work or a wrong figure.

## What was not checked
- **The presses ran as the list writes them**: in light, at 1440 x 900, in English. Three of the 259 are a phone's own (F104, F513, F581). None was run again with `--dark`, `--phone` or `--lang`.
- **A green point is green by its press alone**; the pictures of the 257 green ones were not looked at one by one.
- **F481 says it holds the end c (what draws on it), but no look of its press is named c**: green, that end not shown by it.
- **D10 past its first look**: the point's end d (the download) is right; what could not come along is the point D11, which is part B's.
- C1 was pressed at 1440 x 900 with a mouse and keys; not on a phone, not in a downloaded presentation.
- The built page alone was pressed (`.test/index.html`), not the Studio link nor the web address.

## The points pressed
D2 D4 D6 D10 D12 D19 D21 D27 D30 D36 D39 D41 D55 D67 D70 D77 D79 D81 D83 D88 D90 D94 D96 D98 D100 D102 D127 B9 B13 B16 B18 B25 B27 B30 B33 B35 B44 B55 B60 B76 B78 B80 P5 P8 P10 P13 P19 P28 P33 P36 P39 P44 P57 P69 P71 P79 P81 P89 P91 P102 P104 P106 C2 C4 C20 C36 C39 C41 C43 C45 F12 F25 F27 F29 F31 F33 F35 F37 F40 F42 F44 F65 F67 F74 F86 F88 F94 F96 F98 F100 F102 F104 F106 F116 F118 F120 F123 F125 F136 F145 F147 F149 F154 F156 F158 F169 F172 F175 F186 F189 F194 F197 F218 F220 F222 F228 F233 F241 F248 F250 F254 F261 F263 F265 F267 F269 F286 F295 F313 F317 F319 F321 F323 F326 F333 F335 F338 F340 F343 F346 F348 F350 F352 F354 F356 F358 F360 F362 F364 F366 F368 F370 F372 F374 F376 F378 F380 F382 F384 F386 F388 F392 F398 F407 F409 F414 F417 F419 F423 F426 F429 F431 F435 F437 F440 F443 F449 F451 F455 F458 F460 F469 F473 F481 F491 F493 F496 F498 F502 F504 F506 F510 F513 F520 F527 F530 F534 F537 F539 F544 F549 F552 F555 F558 F560 F562 F565 F568 F572 F574 F576 F579 F581 F584 F586 F588 F590 F598 F600 F610 F615 F619 F626 F628 F631 F633 F635 F637 F639 F641 F643 F650 F659 F665 F670 F678 F686 F690 F692 F703 F706 V1 V3 V5 V7 V9 V11 V13 V15 V17 V19 V21 V23 F713 F717 F719 F721 F732 F738
