# EN9: the record (section 17, part 11; brief `docs/briefs/EN9.md`; decisions 5635 to 5639)

## What a person sees
- **What was just done is said in one place**: a small box at the foot, in the middle, with Undo beside it whenever what was done can be
  undone, for eight seconds. Words too long to stand beside their button take the whole width, the button under them (a French phone). On a
  dashboard above "+ Add", while editing above the insert bar, on a phone and a tablet above the tabs,
  above a sheet or a notice that stands there. The words are the same as before.
- **"Click again" stands on the button itself, in red**, and the button is plain again after four seconds. An icon grows into its words for
  that moment. A template's Remove no longer stays ready to delete.
- **Notices at the corner** look and act as before.
- "Saved" stays in the editing screen's top bar; Undo and Redo in the bars and Ctrl+Z stay.

## Every place, and what it keeps
| Place | Before | Now |
|---|---|---|
| The app's bar (`PORTAL.shell.say`, about 90 callers: Settings, templates, the Data Factory, sharing, downloads) | words in the bar, 4 s; on a phone under the bar | the message |
| The home: Archived, Moved to Recently deleted, folders made, filed, deleted, a hidden page put back | a line under the tools, 8 s, Undo | the message, Undo |
| The home: a presentation, a dashboard, a folder renamed (step EN4) | the home's line, 8 s, Undo | the message, Undo; an empty name's sentence too |
| The home while arranging (Renamed, Shown again, The band is hidden...) | words in the arranging bar, no Undo beside them | the message, Undo; the bar keeps its own Undo |
| The page of a presentation's slides | a line above the slides, 8 s, Undo or Redo | the message, Undo or Redo; the count of chosen slides and "Let go" stay on the line |
| A dashboard read | grey words among the tools, 4.5 s (9 s with "Open the slide") | the message, Undo, "Open the slide"; the tools keep their Undo |
| The editing screen (slide, theme, dashboard, band) | words over "Saved", 3.2 to 6 s; under 900 pixels a pill with no button | the message at every width, Undo by itself after a change; its ways on ("Upload the file", "From a spreadsheet...", "Make it real", "Stop") stay, and what waits stays as long as before |
| A state that cannot be kept, under 900 pixels | the pill | the message; the icon in the top bar stays |
| A chart's head, on a slide, a dashboard and in a downloaded file; a chart's stickers (found since the audit) | a line inside the chart, 4.2 s | the message, words alone |
| "Your change is kept" (a window shut by a press outside) | a notice at the corner, 10 s, Undo, Close | the message, Undo |
| Click again: a dashboard's Remove this page | said on hover alone | on the button, 4 s |
| Click again: a data source's Remove (its tile's menu) | stayed ready | on the line, 4 s, its explanation on hover |
| Click again: a template's Remove, Remove from the company's | stayed ready | on the button, 4 s |
| Click again: a slide's Remove, "As the page was", on the top line and in More | on hover and on the top line; More opened again | on the button or the line, 4 s |
| Click again: a panel's button that asks twice ("Yes, go back") | on the button, 3.5 s | the same, 4 s |
| Notices: a watched folder, the drive, a colour not kept | the corner, until answered | the same |

Left as they are, being no message of what was just done: words that stand in a window, a card or a panel beside what they speak of (a file
refused in a card, "Reading its rows", a count), a section's "Remove section and slides" (a menu with Cancel), "Delete it now?".

Two places that speak in the same moment are both heard in the one message (a tile put on a slide: where it went, and that it lies over
what stood there). The message takes no press but its buttons', and none while something is dragged, so it is never in the way of the page.

## How a place says "what was done, and its Undo" (for EN10)
Call `PORTAL.said.say("Moved.")` right after the change. If the change was a step of a line of `PORTAL.history` made with `back`, Undo stands
beside it by itself. If the place keeps no line, hand it: `say("Moved.", { undo: fn })`. The full rule: `docs/reference/ui.md`, last section.

## Calls for the owner to confirm
1. **"Your change is kept" is the message at the foot too** (recommended, built): eight seconds in place of ten, no Close, as the home's
   message has none.
2. **A hint keeps no Undo; what waits stays longer than eight seconds** (built): "Reading the file", a recording's Stop, a sketch's "Make it
   real", and the ways on after a paste (14 seconds), as before.

## Where the code is
`templates/said.js`, `templates/shell.css` (the message); `templates/history.js` (`back`, `just`, `moved`); the callers: `shell/bar.js`, `settings.js`,
`watched.js`, `drive.js`, `templates.js`, `decks.js`; `views/home.js`, `sheet.js`; `sorter.js`; `panel.js`; `editor/screen.js`, `ends.js`, `head.js`,
`steps.js`, `typing.js`; `views/lib/widgets/heads.js`, `headdraw.js`, `model.js`, `reading.js`, `kpi.js`; `views/lib/kpihost.js`; `engine/build/slice.py`.

**Lines changed in the data build's files**: `templates/views/data.js` line 155 (the look's line of Undo hands its `back`); `templates/grid.js`
line 625 (a sheet's line hands its `back`). **In the table's files**: one comment line of `templates/editor/tables.js` (what was said of the step
before is taken away; the code of that line is as it was). Nothing else of theirs.

## Found on the way and mended
Words typed on a dashboard's tile were saved in the browser's idle time; when Escape came before that save, they became a second step of
Undo, and a text left empty by one Undo then took the next thing added away with it. They are now kept before the typing ends
(`editor/typing.js` `typeEnd`). It was rare on main; the message coming in made it show in the walk under load (6 of 16 runs, 0 of 16 since).

## The checks, on the branch with main merged in (up to DH2, main 191143cb)
- **The step's own block** `// ---- EN9` (1440 light and dark, 1024 by touch in dark, 390 by touch in light, and 390 in French): 41 of 41 on
  `.test/index.html` and on `site/index.html`; on main's built page it fails at its first check. The French check: a long new name is whole,
  above the tabs, in two lines at most, and its Undo gives the old name back.
- **The guard**: rule (b) fails on a second maker of the message, the "click again" or a notice; each is shown planted
  (`tests/test_core_engine.py`). No entry of the allow-list. A downloaded file is handed the page's own `said.js` (`engine/build/slice.py`
  SCRIPTS), so it needs none.
- **In Node**: `check-said` (new, 20), `check-history` (32), `check-core` (73), `check-sources` (226), `check-grid` (54), `check-bringin` (26),
  `check-datarules` (16), `check-cells` (121), `check-away` (48), `check-inplace`, all passing.
- **The neighbours' blocks**, each alone: 79 of the 80 that read what is said or a delete, earlier in the step. (One, "the page's KPIs arranged
  by the reader", belongs to the walk's own page and cannot run alone: not run.) After the last change of code, before DH2 came in, 42 of the
  nearest again on the test company: 40 pass, two fail as on main (RN1c, Spotlight). With DH2 in: the 9 of a data source's page, of EN4 and of
  this step on the test company, and 24 on the app's page, all passing. Checks brought to the step because the owner's decision changes where
  the words stand: where they read "Saved", a dashboard's tools, the home's line, the sorter's line, the bar's note, the pill, or the inside of
  a chart, they read the message; the slide's Remove is read on its button (row 18); a long note is whole at the foot (step S19b's wrap under
  the bar, replaced by row 16).
- **Failing on main as well, not of this step**: "The editing screen's frame" (the Hand chip), "Spotlight while presenting", RN1c on a phone,
  "Older sources" (two checks that do not know Copy...), and on the app's page "A design theme's Look and Main".
- **The unit suite**, once, before the merge of SP2: 670 tests, four failing; two were this step's and are mended, two are known on main
  (`tests.test_budgets`, `tests.test_split`'s race). Not run whole a second time; with DH2 in, the eight test files these touch pass
  (`tests.test_split`'s race fell once beside the browsers and passes alone).
- **The page before the first screen** (`beforeAppKB`, ceiling 6,530, not raised): 6,528.5 KB. Main's TE1a had left 0.3 KB, so the message was
  written shorter and the armed button's own stylesheet is gone.

## Not done
Rows 23 and 26 (EN7, EN11). The lists of EN10. Words said inside a window, a card or a panel stay there.
