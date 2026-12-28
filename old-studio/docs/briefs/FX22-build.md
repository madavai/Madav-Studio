# FX22, the record: one question for "is it presented?", and the words still in English

Built from `docs/briefs/FX22.md` on `claude/s17-FX22`. Decisions 5810 to 5812: `docs/adr/5810-one-question-for-is-it-presented.md`.

## 1. One question
`PORTAL.presenting()` (`templates/presenting.js`), in the app and, as the first part of the playing slice, in a downloaded file. Who sets the marks: the app's show the class `presenting` (`present/show.js`, taken off in
`present/shapes.js`), a downloaded file's own show the attribute `data-presenting` (`templates/viewer.js`, `stageOpen` and `stageShut`). FX20's record is right that `viewer.js` sets it.

**A dashboard is not drawn again as the show begins or ends** (measured: the same grid stands before and after). So a guard that leaves something undrawn keeps it in a show that begins on the page, and loses it after a show in which a
tab or a filter was pressed. What only goes out of sight is therefore hidden by the style (`:host([data-present])`), and what a hand does asks as it is pressed.

### The sixteen
| Place | In the show before | After | By which words |
|---|---|---|---|
| `kpihost.js` `filters` | a + and an × beside the filters | the filters alone; the guard is the style's, the phone's sheet asks as it opens | "Filter live while presenting" (OL-3c); filters stay (FX14) |
| `kpi.js`, the steps that play by themselves | the page and the show could each start them | the show alone starts them; asks | "not while presented: the show starts it" (U6, ST4) |
| `kpi.js` `lookRow` | the looks' names twice: on the page and on the show's bar | once, on the show's bar; the style | "never while presented" (OL-3d); the show's own row (AF-F) |
| `kpi.js` `tabEd` | tabs pressed, not changed (FX20's `tabHeld`) | the same; `tabHeld` asks, `tabEd` has no guard, so the tools are there after | FX20 |
| `kpi.js` `can` (the pencil) | the pencil on the show's bar, opening the editing screen under the show, the stage empty | the pencil stays, the show steps aside; no guard | S11b; "the same on a dashboard and a slide" (91) |
| `heads.js` `quickTools` | the icons of the tiles' heads | the same; no guard | NF3, observation 150 |
| `heads.js` `toolsUp` and `lineRow` (two places) | out of sight with the title's row | the same, by the style wherever the row stands; no guard, so it is there after | "not while presenting" (the reading tools) |
| `heads.js` `barState` | nothing of it seen: the show's bar has no Saved views | the same; no guard, so the icon is right after | U9 |
| `hand.js` `canHand` | **a tile could be dragged by its title and the dashboard was changed** | not dragged, and no "Drag to move this KPI"; the drag asks; Ideas stay | "nothing that changes the dashboard shows in the show" (FX20); Ideas are icons of the head (342, NF3) |
| `reading.js` `lateFrom` | every tile drawn (by `data-present`) | the same; asks | SP1: never in a show |
| `window.js` `blockPaint` | a living block did not play as the show began | it plays from its start as the show begins, once; a filter pressed keeps its time | "or the presentation starts" (LD1) |
| `sheet.js`, the note "Built at once from your figures" | out of sight or not, by where it stood | out of sight; the style | read by who builds, never the room |
| `bar.js`, About this data | not on the show's bar | the same; no guard, so the icon is right after | U7 |
| `basket.js` `bkCan` | out of sight by the style | the same; no guard, so the pill is there after | 286: "while reading" |
| `documents.js` `srcHere` (the data build's; its yes) | out of sight with the title's row | the same; no guard, so Open in Data Factory is there after | DA3a |

Asking both marks before, now the one question: `slide.js`, `model.js`, `themes.js`, `scrolly.js`, `spotbox.js`. Asking the class alone, now the one question: `dive.js`, `chapters.js`, `sorter.js`, `helpview.js`, `slide.js` (four more),
`editor/steps.js` (two), `present/pages.js`, `shell/bar.js`, `shell/templates.js`, `shell/archive.js` (two), `shell/views.js` (two).

## 2. The words
- "Type a title", "Type a title first."; every sentence of In words (twenty kinds) and of What changed; the quality lines, their second lines and the note under them.
- The quality lines had frames already: they gave way because the column's name is no word of the app's list. A name now stays as it is written.
- The legend of What changed says "A rise" and "A fall", **in English too** (it said "Up" and "Down"), on the page and in a downloaded file.

## 3. The Help
- A slide's pencil is "above the slide" (136 steps); Done, Preview and Copy the look are "at the top of the editing screen" (11). "The top bar" stays only in the phone's entry, where it is true. `docs/guide/how-to.md` is written again.

## 4. Two dead lines
Both are out, with their words. Every caller hands a name that `PORTAL.inplace` has let through, which refuses an empty one first:
- `dashRename`: a dashboard's title (`titleRen` in `widgets/kpi.js`, `PORTAL.inplace.edit`), `docName` and `pgTitled`.
- `docName` (`documents.name`): the home's Rename (`docRen` in `views/home.js`, `homeName`, which is `PORTAL.inplace.edit`) and that rename's Undo, with the name it had.
- `pgTitled` (`pages.title`): a data source's title (`views/data.js`, `PORTAL.inplace.edit`); it keeps its own test.
- `docRename` is the window for a section's texts and calls none of the three. The Templates screen, New dashboard and the assistant call none of them.
- A presentation that is gone meanwhile now says "This name cannot be changed in this copy."

## 5. Beside the brief, on the coordinator's yes: a tile's Width is back
FX21 took `el` out of `widgets/headdraw.js` with the title row's ⋯; the row Width of a tile's three dots was drawn by it, so on main the row stood without its sizes, on a computer and on a phone. It is put back as it was.
All that FX21 took out of `templates/` and `engine/` was then compared before and after by a script (functions, options handed and read, style classes, words): nothing else that left is still asked for.

## 6. Limits, and what was seen beside the step
- About this data: the tab Dictionary still says its headings and how a measure is counted in English in French and Spanish; only the quality lines were named.
- By touch, "+ Sticker" stands on the tiles of a presented dashboard, as before: a sticker put on in the show is for the moment.
- A dashboard's downloaded file, presented on a phone, is drawn very small (its own show fits the whole page into the width), as before.
- The show's pictures were taken with the notice "Reading the figures…" of the first reading standing over the bar for a moment, as before.

## Checks
The page before the first screen (`beforeAppKB`, ceiling 6,430): 6,250.7 KB before, 6,257.5 KB with the step. The walk's headers: main's and this step's one.

| Check | Result |
|---|---|
| The step's block "FX22", on the test page and on the app's page, with main (PV1b, CC1, ER1) in | 20 checks each, pass; on main's page 17 fail (the icons of the heads and "no error" pass there; where the Help says the pencil stands is read from its own file) |
| The neighbours, each alone, on the test page: 73 blocks (the show, DP1, NF3, OL-3c, OL-3d, AF-F, FR-B, FR-G, FR-O, FX11 to FX21, the Help, the languages, a tile's head and the menus among them) | 879 checks, pass |
| "Copy to and Show on for every tile" (NF5) | one of its 5 checks fails, the same way on main's page before this step: not this step's |
| The whole unit suite and every component check, once, before ER1 and the row Width came in | 728 tests (1 skipped) and 105 component checks, none failed |
| Again on the last head: `test_split`, `test_slice`, `test_site`, `test_help`, `test_presenting`, `test_menu`, `test_chead`, `test_headdraw`, `test_rules`, `test_adr`, `tokens.py --check`, a fresh build | pass, clean |
