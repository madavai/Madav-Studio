# FX27: faults the deep dive found on presentations (section 17, 24 December 2026)

The brief: `docs/briefs/FX27.md`; the faults: `docs/briefs/dive/presentations.md`, "Faults met on the way". Decisions 5885 to 5893
(`docs/adr/5885-a-title-is-never-cut.md`). Each fault was made to happen first, on a copy of main.

## What was built
| Fault | Its cause | Now | Where |
|---|---|---|---|
| (4) A title cut at the top and bottom | Three rules for one thing: the show had its own (`heads`), a page of the portal another (`fitHeads`), and a slide of one's own, read, edited or small, none: its box hid what stood over its edge. A title raised to 34 is taller than its box on one line already | One rule, `PORTAL.canvas.headFit`, asked in every place; nothing of a title is hidden by its box | `canvas/headfit.js`, `canvas/renderer.js`, `present/mode.js`, `present/pages.js`, `deckfile.js`, `editor/typing.js` |
| (6) Ctrl+Z while typing took the new text box | A typing was one step of the document's line, so Undo ended it and took the box with it | The words in hand have a line of their own; the box goes only when no word is left | `editor/typing.js`, `editor/head.js`, `editor/tables.js` |
| (5) Ctrl+A marked the whole app's words | No key of the screen answered it, so the browser did | The slide's own things; in words typed the words; on a dashboard and a theme's overview nothing | `editor/steps.js`, `editor/gestures.js` |
| (7) A paste said nothing | A paste that was no table asked for the things copied here, and none is no answer | It says what can be pasted and how, by the data build's one rule, its line "slide" | `pasteany.js`, `editor/files.js`, `editor/steps.js` |
| (3) The code covered the theme's logo | It stood at one place, whatever was there | The first free corner; none: the slide goes without, and the cover and the closing carry it | `livecode.js`, `present/export.js` |
| (12) A white slide presented cream | A white main page gave the show no ground, and the stage then stood on the app's own, warm since the house theme | White, the screen round it too; the reader's dark face as before | `present/show.js`, `present/shapes.js` |
| (10) The insert bar past its room | "Insert a figure" came onto the bar after it was folded, and it was not folded again | It folds again and stands in the middle | `editor/screen.js`, `editor/figin.js` |
| (17) The pager on the bar's edge | The bar's top was a fixed 52 pixels, the pager by touch is taller | The bar starts 8 pixels under the pager | `editor/screen.js` |
| (16) Two keys with the same words | Theme and parts, one under the other | "Apply theme to all slides", "Apply parts to all slides", "Apply background to all slides", "Apply transition to all slides" | `editor/ends.js` |
| (14) A word for builders | The line under a theme's rail | Out: the screen, the style, the words in three languages, a sentence of the Help | `editor/sections.js`, `shell.css`, `languages.js`, `help/manual.json` |
| (asked later) A slide titled "Open" shown as "Ouvrir" in French | The words themselves stay since step FX26; the name on hover of a slide in the two strips and of the show's count was still put through the list | Those three say whose name it is, by FX26's one way (`PORTAL.shell.lang.named`); the files keep the words as they are | `views/lib/slide.js`, `editor/screen.js`, `present/mode.js` |
| (15) Slides brought in named after a word of their panel | A slide was named by its largest text | By its own title; none: "Slide N" by its place | `brand.js`, `canvas/files.js`, `editor/files.js` |

**Out of the code**: `fitHeads` (the renderer's option and the small drawing's `heads`), `wide` and the canvas it measured with in `present/mode.js`, `#ed-rnote`. Every caller was looked for by name.

**A thing met on the way**: the house's title face runs wider the smaller it is written (its optical size): measured at 100 pixels and scaled, a title of 80 letters read 17 hundredths too
narrow. `headFit` measures at the size drawn.

## Limits, and what was seen beside the step
- A title still keeps 80 letters at the most (a slide's own limit); it is not longer by this step.
- A presentation file read in a program without the theme's font may break a long title elsewhere than the slide does; it is given a fifth more room for it.
- In a designed theme with a logo at one foot corner, the page's number at the other and a title across the top, no corner is free: such a file carries the code on its cover
  and its closing alone, as the brief says.
- In the dark app the show stands on the reader's dark face (asked of the coordinator and answered so); a slide edited and read is white there.
- The words of a cover or a closing that is a file's own slide are left as the file shows them.
- Seen, not touched: on a dashboard's editing screen the key Ctrl+V is answered as "a tile copied" before the browser's paste comes, so copied cells pasted there by the keys bring nothing and
  nothing is said (read in `editor/steps.js` and `editor/dash.js`; step 6 of the ten). In French "Upload a slide file" runs past its panel's edge.
- The page before the first screen, with step PW1 joined: 5,901.3 KB on main (1940c5bd), 5,912.5 KB here at that main; 5,928.5 KB with the data build's SV1 in it too (ceiling 6,430).
- Joined with step CL8: the presenter's window no longer draws a built-in page small (there is none), keeps its small drawings in a line of its own (the show's `shotQ` left) and lays a dashboard's figures over its slide's frame (the small drawing's hook for a page's block left).

## Checks
| Check | Result |
|---|---|
| The step's block "FX27", on the test page and on the app's page (named in `tools/walk-app.json`) | 23 checks each, pass; since then one more: a word typed with a pause of 1.3 seconds in it goes whole at one Undo, in a text and in a table's cell (it held already: a step follows the letters, never the clock) |
| The same block on main's page without the step | every point fails; what passes is the show in the dark app, left as it was. Its run was cut before the paste, which was pressed there by itself: nothing is said |
| Neighbours, each alone, on the test page, before NW1 came in | 61 blocks: 58 pass. "slides from before the canvas, presented" said a white slide has no ground in the show: the check was brought to this step and passes on the merged tree. "The panel as cards" (1 check, French "À gauche") and "Tables on a slide" (3 checks) fail on main with the same values |
| NW1's five blocks on the merged tree | pass |
| The whole unit suite, three copies side by side, on 5196551f (main with NW1 in it) | 745 tests (1 skipped) and 107 component checks, a fresh build clean. Two failed, both this step's: a font family typed in `headfit.js` (`test_canvas`) and the guide not written again after the Help's sentence went (`test_help`). Mended |
| After the mending and main's documents | `test_canvas`, `test_help`, `test_rules`, `test_adr`, `test_split`, `test_site`, `check-canvas`, `check-split`, `tokens.py --check` and the step's block pass; the whole suite was not run again |
| On the tree with CL8 and FX26 in it (main 1940c5bd) | "FX27" 25 checks (one more: a person's title that is a word of the app, in French, read, in the strips, small, on hover, presented and in both files; it fails without the step), PW1 27, SF2 15, FX28 10, FX26 23, FX24 15, FX15 10, CL8 12, NW1 19, DT5 72: all pass; every name used in the joined scripts is defined (a linter, by hand) |
| Its neighbours again on that tree (a few after SV1 came in), on the test page | 44 blocks: 43 pass; "Tables on a slide" fails its 3 checks as on main (FX29's). "FX27" and "PW1" again with SV1 in it, on the test page and on the app's: pass |
| The walk's headers | main's, this step's one and PW1's one |
