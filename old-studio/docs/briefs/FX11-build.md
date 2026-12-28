# FX11: the record (section 17, part 11; brief `docs/briefs/FX11.md`; decision 5696)

| # | What was found | What was done | The check that fails without it |
|---|---|---|---|
| 1 | "Undo" stood twice in `templates/shell/languages.js`; the later, long one won | the long one is out: every Undo button reads "Annuler" | the walk's FX11 block |
| 2 | the show's list kept a label beside the slide's name | the pencil renames the slide itself (`present/deck.js` `nameRow`), in the show and in the window Present, one list since EN10; a slide renamed anywhere loses the label that hid its name (`shell/slides.js` `slRename`); a page of the build keeps its label | FX11 block, at 1440 |
| 3 | `foreign` read a missing id as the word "undefined" | a missing id gets one of its own (`widgets/heads.js`) | FX11 block: two charts, a reload, both there |
| 4 | a tile's sheet stands in the page, the row Width was dressed in the views' stylesheet alone | its look in `templates/shell.css`: five keys of the touch size, the one in force marked | FX11 block, at 390, light and dark |
| 5 | **the check was wrong**: it read the kept theme half a second after a change; on the app's page the save was still "Saving…" (the place was there 0.3 s later) | it waits until the save has ended | the check itself |
| 6a | RL1b in the dark, **the check**: on a busy computer the keys' colours were read in the middle of their transition. Unloaded it passes, also on main before EN6; with the browser slowed six times a check of the same reading (the keys' colours) fails, and none fails since | `READ` waits until no transition runs | the block with a slowed browser |
| 6b | "The file acts" (stops after 8), **the check**: it said the example was given with "1", which since observation 436 no longer holds where a version stands beside the page, so the app added the example and opened again under the check. No data-build file is the cause | `EX_GIVEN` / `EX_NOW` in the walk say the version that stands there; also in "The page of a source of the portal's own"; the block counts that the page opened once | the block with the version answered 2.3 s late: 8 of 9 before, 9 of 9 now |
| 7 | see below | nothing: the table is the data build's | |
| 8 | `tests.test_split`: the same cause as 6b (2 of 6 runs failed) | mended by TE1c (#818), nothing to add: 4 of 4 runs and the unit test pass with it | its own check |
| 9 | BX2 stood three times, FX2 twice | one of each; the words of plan row FX2 stand in the line FRO, since the line FX2 must be `true` for the manual's entry `activity-clear` | `tests/test_help.py`, a step is listed once |
| 10 (asked for later) | the show's "0 of 19 pages" was mended by FX4 (5422). The window Present on the home of the app was still a fault: only the pages of a section start on, the app has had none since NV1, so every switch was off and "Start presenting" shut the window | it starts with every page on, a hidden slide off, until the reader chooses (decision 5696) | FX11 block, at 1440 on `site/index.html` |

## Item 7, for the data build
- **A tap on a cell on a phone**: a chosen table lays a strip 9 px high over every line between its rows (`.ed-tl.r`, `--hs:9px`,
  `templates/shell.css`; put by `templates/editor/tables.js`, `data-tt="rb"`). At 390 a slide is drawn so small that a row is about
  11 px high, so the strips leave about 2 px of each cell: the tap takes the strip (drag the height) and no cell. With rows 53 px high
  the same taps take their cell. A strip no higher than a part of its row, or none by touch under a certain height, would mend it.
- **N15c's race**: the block reads what was kept 420 ms after a change, and a change is written 400 ms after it, so a busy computer reads
  too early (the race of item 5). It did not fail here (2 of 2, and once with the browser slowed four times): the cause is read in the
  code and in the data build's own note, not reproduced. Waiting until the top line no longer says "Saving…" mends it.

## Found, not touched
- Other words stand twice in the languages with two meanings (the later wins everywhere), among them in French "Heading", "What it counts", "Filter",
  "New", "Split", "Tick", "Callouts", "Make it yours"; in Spanish "Other", "Yours", "Timeline", "Together", "One after another".
- A dashboard that already kept two charts with the id "undefined" still shows one of them: only new ones are mended.

## Checks
The walk's blocks, on `.test/index.html` unless said: FX11 18 (and 21 on `site/index.html`), EN10 60 (and 60 on `site/index.html`), EN4 15
(and 15), FX4 7, The top bar and the New menu 14, A slide lives in one place 7, The page of a source 23; before EN10 was taken in: A design
theme's Look and Main 51 (and 51), The bottom rail 35, The file acts 9, EN2 38, the assistant 17, One tile and its controls 14, RN1 10 of 11
(RN1c on a phone, known on main). On the page of main before the step 10 of the 16 checks FX11's block then had fail.
`check-help`, `check-core`, `check-inplace`, `check-assist`, `check-reorder`, `check-late`, `check-split`, the tokens.
The whole unit suite once (703, before WL1 was taken in): two failures, `test_budgets` (`dash.addBlock` 18 over 16, known on main) and the
headings of 5696's page, mended since. After WL1: `test_adr`, `test_core_engine`, `test_rules`, `test_win`, `test_split`, `test_help` pass.

## For the owner to confirm
- **5696**: Present on the home starts with everything on (all presentations, one after another), since the window's own words are "Switch a
  page off to leave it out" and the Download window starts so too.
