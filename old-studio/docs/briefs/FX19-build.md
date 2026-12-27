# FX19, the build record: a deleted design theme taken back; after the star, back in the list (observation 482)

Section 17, part 12. Branch `claude/s17-FX19`, 23 December 2026, decisions 5795 to 5798
(`docs/adr/5795-a-deleted-theme-taken-back.md`; 5799 not used). The rules: `docs/reference/themes.md`, "A deleted theme taken back", and
`docs/reference/ui.md` (a press on the message is no press outside a window).

## What a delete does today
- It takes a theme's line of the list `portal.themes` (name, values, sections) and its files, the record `theme:<id>` (logos and pictures,
  the files of its cover and closing, its band). Nothing else.
- **What wears it** (a slide, a page laid out as a slide, a presentation's cover and closing, a dashboard) keeps the theme's key. It is drawn in the default
  theme's look, a dashboard in the house's, while no theme of that key stands.
- **The app and the front page** wear the default theme alone, and the default cannot be deleted, so a delete never changes them. The
  brief's "its star" and "the app wears it" therefore cannot be lost by a delete.
- **The shared store** holds the default theme alone: a delete sends it nothing, and neither does the Undo.

## What a person sees
- Settings > Design themes: Delete says at the foot "Theme deleted: <name>" with **Undo**, eight seconds, over the window. Undo gives the
  theme back whole, at its place, its tile in view; the window stays open. By the keyboard the focus goes to the Undo and back to the tile.
- A theme's star where the colours differ: the page opens afresh and the list stands there again, at the same place, the star with the
  focus. A reload by hand later opens the page as always.
- A theme's own page has no Delete, so nothing was added there.

## Where the code is
- `templates/shell/themes.js`: `thRemove` (answers with what gives the theme back), `thAgain` and the listener for another tab, `gone` in
  `thOpen`, `thSeat`, the star's `thFresh("star:<theme>:<scroll>")`, `thCame`.
- **Shared by every window**: one line of `templates/away.js`. Without it a press on the Undo shut the list under it.
- `templates/shell/languages.js`: one frame in French and Spanish.

## Checks
- **Its own block "FX19"** (`tools/check-served.js`, named in `tools/walk-app.json`): 83 checks on `.test/index.html` and on `site/index.html`, at 1440, 1024
  (touch) and 390, light and dark: two, three and twelve themes; the message in the middle and pressable over the window; the theme back to
  the letter; the keyboard; an Undo while a copy is being kept; a theme made the default in another tab; a slide and a dashboard that wear
  it, in a tab opened in between too; the shared store (`functions/api/store.js` itself); the star; French and Spanish.
- **Each mend taken out makes its checks fail** (three test copies): the line of `away.js`; the other tab's reading, the star's way back,
  the wait for a copy, the keyboard's focus; the files, the place, the scroll.
- **Neighbours on `.test/index.html`, each alone**: TH-C 89, Design themes 11, A theme worn by the slides 7, DT1 71, DT2 99, DT3 137, DT4 66, TH-A 60,
  TH-B 175, TH-D 19, TH-G 77, EN9 41, Observation 451 14, Observation 457 21, Settings compact 10, the settings shared through the store 12.
  On `site/index.html`: TH-C 88, Design themes 11, DT1 71, DT2 99.
- **DT5: 66 pass, 6 fail, on main too** (run there): "said on the top line" looks for the words inside the editing screen, and they stand at the foot
  since step EN9. Not this step's; one selector in that check mends it.
- **Brought to the step**: the walk's head shuts the list after a star's fresh page, as it does after Done, for every block but those that check it.
- **A check mended on the way**: opening the second tab on a busy machine took longer than the message's eight seconds, so its Undo was never pressed.
  The check now holds the message, asks that the Undo was pressed, and draws the first page again while the theme is gone.
- **The whole unit suite once**, on 9b41754a: 724 tests (1 skipped) and 105 component checks, none failed. Main (#920, #899) was merged after it; then the
  targeted checks and the blocks FX19, TH-C, Design themes, EN9 and Observation 457 again.
- The page before the first screen: 6,244.7 KB on main, 6,246.6 here (ceiling 6,430).

## Limits
- An Undo not pressed goes with its message: after eight seconds, when another page shows, or when a star opens the page afresh.
- Two themes deleted one after the other: the message speaks of the last one alone, as on the home. The first stays deleted.
- After a delete the next theme's tile moves under the pointer, as before this step, so a double click on Delete deletes two.
- In another tab whose list of themes is open, the list is drawn afresh only when it is opened again, as before.
