# FX25: Add cover slide and Add closing slide (section 17, 23 December 2026)

The brief: `docs/briefs/FX25.md`; observation 492. Decisions 5865 to 5869 (`docs/adr/5865-the-themes-cover-added-as-it-is-now.md`).

## What was built
| Point | Before | Now | Where |
|---|---|---|---|
| 1. The strip's foot | New slide, Add section (not on the cover or the closing) and, once one was deleted, "Put the cover back" or "Put the closing back", taller | New slide, Add section, Add cover slide, Add closing slide, always, of one height, ending at the strip's edge; on the cover and the closing Add section is greyed and says why | `paintDeck` (`editor/screen.js`), `.ed-sf` (`shell.css`) |
| 2. What a key brings | the page that was deleted | the theme's page as the theme is now, its files read again; another theme chosen since gives its own | `opEndAdd` (`shell/decks.js`) |
| 3. One stands already | no key | a slide of one's own beside it: right after the first cover, right before the last closing; chosen, in view (a folded section opens), said once | `opEndBeside`, `dkEndSlide` |
| 4. Undo and the places | one step; two codes of words | one step, taken back whole and given again; the strip and the presentation's page draw the same list and press the same code | `DK_ADD`, `ends.add`; `views/home.js` |
| 5. Files, the show, Back up | | nothing changed in them: it is a slide as any other. Checked: the presentation file, a downloaded page, the show, a backup | |
| The Help | | an entry, "Add a cover or a closing slide", with its demonstration | `help/manual.json`, `helpview.js` |

**The two questions observation 492 left to the builder.** How it is kept: a copy at that moment, its logos and pictures inside the slide, so a later change of the theme's cover moves nothing on it;
it wears the presentation's theme, so its colours and fonts are that theme's, as every slide's. The show's first page where two covers stand: the first cover, as before; the second is page 2.

**Out of the code**: `ends.back` (`opEndBack`), `off` of `slides.ops.ctx`, the ids `ed-de-back-*`, `cover-back`, `closing-back`, their words in three languages. Every caller was looked for by name: the strip
and the page of slides alone asked them. The rule that gives a thing brought in an id of its own was inside `slBring`; it is `tpApart` now, for both.

**Every theme file of the tests** (ten slide files as cover and as closing, twenty pages) was laid beside its slide and looked at: the same drawing.

## Limits, and what was seen beside the step
- A cover that is a slide of a file with animations: the second cover stands still (as every slide of a file brought in, round step R7).
- The presenter's line of a second cover is typed by hand; the download fills the first cover's alone.
- In French the four keys take two lines at the strip's first width, as "Nouvelle diapositive" did before; all four are then equally high.
- A tablet and a phone have no strip, so no New slide and no Add section there either, as before; the page of slides has the tiles.
- Seen, not touched: on a phone "1 slide chosen, Let go" lies over the tab bar whenever a tile of the page of slides is chosen (Duplicate does the same). The slide's own "Apply to all slides" beside "Its parts"
  on a second cover would take the theme's parts off every slide, as from any slide that hides them.
- The page before the first screen: 6,268.8 KB on main, 6,273.2 KB here (ceiling 6,430).

## Checks
| Check | Result |
|---|---|
| The step's block "FX25", on the test page and on the app's page (named in `tools/walk-app.json`) | 10 checks each, pass |
| Three builds broken on purpose (the page that stands copied instead of the theme's; the heights free, a folded section left folded, nothing brought into view; the main page's parts left on, a file's things as the file has them) | each fails the checks of its own points, seven of the ten between them. Not shown to fail by them: the presentation file, 1024, and "no page error" |
| The neighbours, each alone, on the test page: S11, S11b, S12b (both), S12d, N6, N12, N13, R2, R5, R20, NF4, RN1, U15d, EN4, EN9, OL-3h, OL-SD, TH-G, FX15, FX20, FX22, the Help (H1, H2, HW1, HW2), a slide of one's own | pass; on the last head again: FX22, N6, N12, S11, S11b, S12b, S12d, RN1, OL-SD, H1, H2 |
| The whole unit suite, three copies side by side, on 3b6fc41b | 728 tests (1 skipped) and 105 component checks, none failed, a fresh build clean |
| After it one sentence of the Help changed and main came in (#965, #969): `test_help`, `test_split`, `test_adr`, `test_walk`, `test_rules`, `test_core_engine`, `check-help`, `check-canvas`, `check-workspace`, `check-deckfile`, `check-core`, `check-register`, `check-split`, `tokens.py --check` | pass; the whole suite was not run again |
| The walk's headers | 489: main's 488 and this step's one |
