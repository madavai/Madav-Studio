# EN3, the build record: one small card, one panel Saved views, one gallery of transitions (observation 459, rows 2, 3 and 11)

Section 17, part 11. Branch `claude/s17-EN3`, 23 December 2026, decisions 5662 to 5669 (`docs/adr/5662-one-small-card.md`). The rules:
`docs/reference/ui.md`, "One small card, one panel Saved views, one gallery of transitions". The brief: `docs/briefs/EN3.md`.

## What a person sees
- **Every small card behaves the same.** It opens by its own button, inside the screen and never on the button, as wide as what it holds. A press
  elsewhere shuts it and keeps what was typed: a note is kept on its tile, a tab is added by the name typed; Undo takes it back. With nothing
  typed it only shuts. Cancel and Escape drop what was typed.
- **A colour of a chart's legend** is one round swatch in the colour that is worn, as in the right panel, with Standard colour under it. Any colour
  and the app colour stand in its Colours window.
- **In the show** Options, Transitions, Time, Read it to me, Follow one thing, A lens and Dive in stand over their own button, no longer in the
  middle of the bar, one at a time. Escape shuts the card and the show goes on (before, Escape over Options or Transitions left the show).
- **Saved views** looks as it did, on a dashboard and on a slide; a slide has no star.
- **The transitions** are one gallery while editing and while presenting: the same pictures at one size, whole names ("Ferris wheel", "Conveyor",
  "Fly through"), the first line "As the presentation has it" in both. The show's two buttons at the foot wear the app's font and shape.

## Every place, and what it keeps
| Place | What it holds, as before | What is new there |
|---|---|---|
| A tile's note (three dots, Add a note) | the field, Keep the note, Cancel or Remove it | by its three dots; Cancel gives them the focus back |
| A new tab's name (+ Tab, From a layout, A new tab… in a tile's three dots) | the field, its button (Add the tab, Move it there), Cancel | by its own button |
| A colour of a legend | the colour, the app colour, Standard colour | one round swatch in place of two buttons, the colour in force shown |
| Change the chart, on a built-in page's own chart (two places) | every form as a tile, the chosen one lit | the one menu: the arrows walk the tiles |
| Stickers, a chart on a dashboard and on a slide | the stickers, "The whole page", press or drag | only its box and its placing |
| Saved views, a dashboard | the views, star, save, rename, remove, what was removed, the field, Keep this layout as a template, the note | nothing to see |
| Saved views, a slide | the views, save, rename, remove, the field, the note | nothing to see; when the browser refuses to keep a view, the small disk key says so too |
| Read it to me, Follow one thing, A lens, Dive in, Tell it as a story, Needs attention on a dashboard; Needs attention on a slide | everything | by the same box: a line or two each, as the brief allows |
| The show: Options | every switch, the seconds, the caption, the ground | over its button; still open on the next slide |
| The show: Transitions | the gallery, direction, speed, As the other slides, Apply to all slides, its cross | the one gallery and its first line; over its button; still open on the next slide |
| The show: Time (T, J) | Play, the months, the handle, Up to, Only, All months, Pause, Replay | over its button, as wide as it needs; **a press elsewhere shuts it, the month stays set** |
| The show: Read it to me, Follow one thing, A lens, Dive in | everything | over its button |
| Picture, Logo, icons and the other controls of one button: Upload, Folder and Drive | the one rail | its box is the one card; its own button pressed again shuts it |
| The texts of an Organization page (a company's own build) | the field, OK, Cancel | by its text at its own size; a press elsewhere keeps what was typed |

On a phone the show's and the bar's keys stand in a sheet: their card stands over the show's bar, or under the top bar.

**No small card, so left as it is**: the windows (EN6), a phone's sheets, the editing screen's right panel and Ask Madav (451), Actions and decisions, Review,
the band's panel, the show's list of slides and a presented slide's bar of filters; a filter's list (EN5); the filter card of a table's column
(`canvas/tabletools.js`, the data build's); a mark's card (EN11); a downloaded file's own viewer (observation 271).

## Calls made, for the owner to confirm
1. **The show's Time shuts at a press elsewhere**, as the mock shows it. Until now it stayed until its key was pressed. The month chosen stays in
   force, and T opens it again.
2. **"As the other slides" stays at the foot of the show's Transitions** beside "Apply to all slides", although the gallery's first line now does the
   same: the decision keeps both buttons.
3. **While editing, the transition that is in force is lit in the gallery** also when it is the presentation's own (the first line then has the tick), as
   the show always did.
4. **A long name goes onto a second line** where its tile is narrower than it, never cut; on a phone the gallery has three to a row.
5. **A note that exists has "Remove it" where a new one has "Cancel"**, as before; Escape is its cancel.

## Where the code is
- `templates/menu.js`: `PORTAL.menu.card`, and two options of `open` (`keys`, `stay`); a menu is measured from the window's edge before it is placed.
- `templates/views/lib/widgets/svpanel.js` (new): `PORTAL.sviews.open`. `heads.js` (`memoPick`, `formPop`, `barPop`, `viewsPop`), `kpi.js` (`askName`), `lines.js`
  (`palette`), `model.js` (`skTray`), `views/lib/slide.js` (`viewsPop`, `attnPop`), `views/lib/edit.js` (`open`).
- `templates/present/`: `show.js` (`pzCard`, `pzUp`, `pzShut`), `shapes.js` (`transGal`, `transArt`, `transOpen`, `optsOpen`), `see.js`, `follow.js`, `time.js`;
  `editor/ends.js` (`transPick`).
- Gone with their styles: `popOpen`, `popShut`, `bpBtn`, `seeOpen`, `transShut`, `optsShut`, the show's five placings, two of the three transition galleries'
  parts (`.ed-trb`, `.ed-trgrid`), the two Saved views, `_within` (the page's text box kept inside the slide by hand), Bring in's own listeners, and the
  exception of its offer in `away.js`.
- The guard: `small_cards` in `tests/test_core_engine.py`, with seven planted cases.

## The data build's files: the lines changed
- `templates/bringin.js`: `popShut` and `offer` alone (the box, its placing and its four listeners out, one `PORTAL.menu.card` in), and `pop1.el` in the
  listener that notes the control pressed. What it offers, its order, its words and its acts are the same. No other file of the data build is changed.

## The checks
- **Its own block "EN3"** (`tools/check-served.js`, named in `tools/walk-app.json`), at 1440, 1024 (touch) and 390, light and dark, French at one width: 56 checks on
  `.test/index.html`, 56 on `site/index.html`. On main's built page all six of its first checks fail and it stops. It holds the promises made to the owner:
  Cancel and Escape drop what was typed, a press elsewhere keeps it, Undo takes it back.
- **The neighbours on `.test/index.html`**, each alone: 75 blocks, 1,547 checks. Three do not pass, as on main: "The editing screen's frame" (the Hand chip),
  "RN1" (RN1c on a phone), and "The file acts stand in the Data Factory alone", which stopped after eight checks in one of two runs, as EN6 recorded.
- **On `site/index.html`**: 15 of the blocks `tools/walk-app.json` names that meet a card, 312 checks: the Hand chip alone fails.
- **In Node**: `check-menu` 37 (four new, the small card), `check-away` 48, `check-bringin` 26, `check-core` 73, `check-register` 47, `check-help` 64, `check-headdraw` 10,
  `check-sources` 261, `check-grid` 54, `check-canvas` 298, `check-said` 20, `check-sviews` 17; `check-chooser`, `check-win`, `check-inplace`, `check-presets`,
  `check-split`, `check-inserts`, `check-steps4`, `check-dive`, `check-eyes`, `check-anywhere`, `check-deckfile`, `check-fileplay`: all pass.
  `python3 tools/tokens.py --check` passes.
- **Brought to the step** (each names EN3): the legend's colour as one swatch ("filters apply to the whole page"), the gallery's tiles counted in the editing
  screen ("Cover and closing designed"), Escape over Time shuts the card before the show ("FR-B"), the show's cards read by their own class
  ("Observation 451"), Bring in's rail read inside its card ("CS1", "One Bring in window"), and the walk's file feeder, which pressed an open offer's button a
  second time (it shuts now).
- **Found by looking, not by a check**: the card of a downloaded dashboard's Read it to me took its place from the style the app no longer needs; it keeps
  its own now, held by `tests/test_menu.py`.
- **The whole unit suite** (before EN11, EN5 and EN10 were merged in): 691 tests, two failures. `tests.test_budgets` is main's own (`dash.addBlock`, `cube0` and `sums` 18 over 16;
  no ceiling was touched); `tests.test_inplace` counted where a name is typed in the two files Saved views stood in, and counts it in its one file now: it passes.
- **After the merge of EN11, EN5, EN10 and WL1**, each block alone: on `.test/index.html` EN3 56, EN2 38, EN4 15, EN5 56, EN6 25, EN9 41, EN10 60, EN11 19, "FR-B" 6, "AF-F" 11,
  "Observation 451" 15, "The same tools on both" 10, "Cover and closing designed" 17, "filters apply to the whole page" 94; on `site/index.html` EN3 56, EN2 38, EN5 56, EN10 60, EN11 19,
  AL7 7. EN10 missed one or two checks of a drag twice while two other blocks ran beside it; without them it passes, twice on this page and twice on main's.
  A legend's colour waits for the panel by `PORTAL.late.ask`, as WL1 has scripts after the shell asked for; `node tools/check-late.mjs` passes and WL1's lower
  ceiling of the page's weight holds.
- **The whole unit suite again, on the head with all of main in it**: 707 tests (one skipped), one failure, main's own in `tests.test_budgets`
  (`dash.addBlock`: `cube0` and `sums` 18 over 16).
- **Looked at**, at 1440 light and dark and at 390: the note, the tab's name, the colour, the stickers, Read it to me, Saved views on both, the show's seven
  cards, the gallery in both places, a downloaded dashboard's card.

## Not done
- **The lists to tick** (a filter's list, step EN5) and the filter card of a table's column (the data build's) are named in the guard as no small card.
- **`CLAUDE.md`** does not name `PORTAL.menu.card` among the central components: that file changes only on the owner's word.
