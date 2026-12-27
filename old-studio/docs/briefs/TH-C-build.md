# TH-C, the build record: a theme's tiles, one order, the way back (observations 466, 467 and 475)

Section 17, part 11. Branch `claude/s17-TH-C`, 22 December 2026, decisions 5577 to 5584
(`docs/adr/5577-a-themes-tile-one-order-and-the-way-back.md`; 5576 is another step's on main, 5585 was not used). The rules:
`docs/reference/themes.md`, "A theme's tile, one order, the way back".

## What a person sees
- **Settings > Design themes is small tiles** at the design system's card (about 301 by 166 in the window; three in a row on a computer and a
  tablet, one on a phone; twelve themes in four rows): the theme's logo, its name, and star, change, copy and delete always in sight. The
  window is a little wider (968, it was 880) so three of them stand at the mock's width.
- **The logo** is the one the theme's Basics names, else its main logo; Standard shows the house's. A click on it opens the theme. A theme with no
  logo shows a dashed box "Logo" that opens its Basics. A white or very pale logo stands on its theme's own dark colour.
- **A double click on a name renames it** in place (a double tap on a phone; Enter or F2 by the keyboard); there is no Rename button.
- **Basics, Hero, Dashboards, Slides, Data, Downloaded file** in the rail at the left (a row on a phone); Hero, Dashboards, Slides, Data in Basics'
  samples and in Preview.
- **Done and the arrow of a theme lead back to where it was opened from**: Settings > Design themes, or the slide whose card "Change the theme"
  opened it; also through the section Hero, and where a change of the default theme opens the page afresh.

## The owner's answer
- **Renaming: "Double click the name"** (22 December 2026, ~18:15 UTC, asked and passed on by section 17's coordinator): no Rename button on the tile. So
  it is built: `ren` in `thOpen`, through `PORTAL.inplace`; Enter, Space and F2 by the keyboard, a double tap by touch.

## Calls made, for the owner to confirm
1. **A single click on a name opens nothing any more** (it opened the theme): with one click opening, a second could never come. The logo and the pencil
   open the theme.
2. **What the line under the name said is now the star's**, on hover and to a screen reader: "The default theme: the slides, the front page and the app
   wear it"; for a default the app does not wear yet "The default theme. Choose it again: …", as step TH-B wrote it. The default's tile keeps
   the accent edge. "The build's own look" is said on Standard's name.
3. **The words are the owner's**: Change, Copy, Delete (Edit, Duplicate, Remove before). Delete is a bin in the house's delete colour, a cross before.
4. **Standard has its Delete too, greyed**, saying why, so every tile holds the same four buttons.
5. **A logo's room is white in the dark face too**, as in the mock, since a logo is made for a light ground.
6. **The window's lead sentence is kept**: it is still true. The hint under the list says how to rename.

## Where the code is
- `templates/shell/themes.js`: `thOpen` (the tiles), `thLogo`; `thBand`, `thThumb` and `bandMini`'s "as wide as what holds it" deleted (Basics' overview,
  the one other user of the small band, says its width); `thFresh`, `thCame`, `TH_WAY` (the way back); `bandOpen` carries `back` and `way`.
- `templates/shell/shared.js`: `begin0` calls `thCame` once the first page is drawn. `templates/shell.css`: the block "Design themes (Settings)", and
  the tile's hover in TH1's block (word for word in `templates/styles/portal.css`).
- `templates/present/mode.js`, `export.js`: a picture's mean colour also says whether it has a see-through part (`tintIn`), handed out as
  `PORTAL.shell.present.tint`.
- `templates/register.json`: only the order of `sects` and their `at`. `templates/editor/sections.js`: `themeOrder()` asks the table, `ovPieces` asks it.
- `templates/editor/screen.js` (`leave`, one for Done and the arrow), `head.js`, `ends.js`.
- **What is kept, and where**: one value in this tab's session storage, `portal.theme-way`: `"themes"` or `"edit:<address>"`, written just before the
  page opens afresh, read once and removed as the first page is drawn, answered only in those two forms (the second only at that address).

## Checks
- **Its own block "TH-C"** (`tools/check-served.js`, named in `tools/walk-app.json`), at 1440, 1024 (touch) and 390, light and dark: 89 checks on
  `.test/index.html`, 88 on `site/index.html` (the page of the portal is the test company's alone). The way back from a slide and over a fresh page is
  walked in one face a width.
- **Neighbours on `.test/index.html`**: Design themes 11, DT1 71, DT2 99, DT3 137, DT4 66, DT5 72, TH-A 60, TH-B 175, TH-D 17, TH-E 14, TH-F 43, TH-G 77,
  Settings compact 10, the front page's band 12, the slide create screen 22, and every other block that opens a theme's editing screen (a theme worn by
  the slides, the colour picker, the panel, Look and Main, objects, cover and closing, uploaded slides, the icon picker, dividers, 457, logos on a
  slide): all pass but two that fail on main too: "The editing screen's frame" (the Hand folds into More) and "The rulers" (one check of the
  corner's switch, run on main as well to be sure).
- **On `site/index.html`**: Design themes 11, DT1 71, DT2 99, DT5 72, TH-B 175, TH-G 77.
- `python3 tools/tokens.py --check`; every `tools/check-*.mjs` but `check-split.mjs`, which is unsteady on main too (below).
- **The whole unit suite**: 668 tests, two failures, both known on main: `tests.test_budgets` (`dash.addBlock` 18 over 16) and
  `tests.test_split` (its browser walk is unsteady: run three times each afterwards, it failed twice on main and once on this branch). Main was
  merged once more after it (DA4e1); then the targeted checks and TH-C, DT1, DT2, DT5 and Design themes again.
- **Brought to the step**: "Design themes", DT1, DT2, DT3, DT4, DT5, TH-B and `tools/check-core.mjs` (the tile, the order, the star's words). The walk's
  head shuts the list after Done for every block but this one.

## Not done, and found on the way
- **A check fails on main since TH-B**: "Shared company settings: Done on the editing screen puts …" lists what the store holds and does not know
  TH-B's mark `app` (decision 5512's `app: 1`, sent with the settings on purpose). Not this step's; one word in the check mends it.
- **The mock's Undo after a delete** is not built: the brief does not name it; a theme deleted is gone at once, as before this step.
- **The star's own fresh page** (another theme made the default in the list, where the colours differ) still ends on the page under the window, as before:
  observation 475 is about Done. The same one line (`thFresh("themes")`) would keep the person in the list. The same is so for "The build's settings:
  Go back" on the default theme's page. Proposed, not built.
- Twelve themes are four rows; at 900 pixels high the window shows about two and a half of them and scrolls inside itself, as it did.
