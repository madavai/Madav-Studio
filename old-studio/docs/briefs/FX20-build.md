# FX20: small faults seen while the choices were listed (section 17, 23 December 2026)

The brief: `docs/briefs/FX20.md`. Decisions 5800 to 5803 (`docs/adr/5800-a-name-stays-as-it-is-written.md`); 5804 not used.

## What was built
| Point | Before | Now | Where |
|---|---|---|---|
| 1. The button of "A new chart" | "Add to the slide" everywhere | "Add to the dashboard" on a dashboard, "Add to the slide" on a slide, "Put it in its place" where the chart takes the place of a thing, in three languages; on a phone the foot is one row, Cancel and the button, to the edge (the button's words stood on two lines, or alone under Cancel) | `ok` handed to `PORTAL.farNew` (`editor/drawing.js`, `blocks.js`, `shapes.js`); `.wg-box>.pz-foot`, `portal.css` |
| 1. The Help | told a dashboard's reader to press "Add to the slide" | names the button that stands there ("Use these figures", "Add to the dashboard") | `help/manual.json`, `docs/guide/how-to.md` |
| 2. A dashboard's tabs in the show | the pencil and the × stood beside them; a right click, a double click, F2, Delete and a drag changed them | none of it; all back as the show ends. The pencil and the × leave the PDF report and the presentation file too | `tabHeld` (`widgets/kpi.js`), `portal.css` |
| 3. Names in French and Spanish | "Discount as a share of revenue, month par mois en 2026", in the notice and in the chart's head | the name as it was written; the sentence in the reader's language. A name the app gave is still translated | `ownName`, `notice.js`, `tOne` (`shell/languages.js`) |
| 4. An empty name | ten sayings; on the home while arranged "A name cannot be empty." | one: "A name cannot be empty: “Sales” stays.", or how the first name comes back | `templates/inplace.js` |
| 5. A controller in a downloaded file | dark on dark; white on white where the file was made in dark | the file's own colours, light or dark | `portal.css` |
| 6. How to at 390 | the figure over the first or last column of four charts past its tile (3 to 5 pixels, up to 22 past the chart's edge) | inside the tile, at the chart's edge | `.v-key`, `portal.css` |
| 7. Dead | `wg-hdin` | gone; nothing in the templates, the tools or the tests asked for it | `portal.css` |
| Added: a double click on a theme's Delete | two themes gone, Undo gave back the second alone | one press, one theme; Undo gives it back. The keys, and a second press after a moment, delete as before | `delAt`, `shell/themes.js` |
| Added: the walk's block DT5 | six checks red since EN9: the message was looked for inside the editing screen | read at the foot, where it is said | `tools/check-served.js` |

**Point 8, looked at, nothing changed.** In the dark look every slide of the example stays white, not this one alone: the example's design theme names the main page's background by hand (the theme's
Panel, a fixed light colour), and a slide opened, edited or presented is drawn in its own colours whatever look the app is in. Only the small pictures ask the app's look (`mini`,
`canvas/renderer.js`). Left as it is, by the coordinator: what is shown, presented and downloaded is what was designed; the small pictures follow the app's look.

## Limits, and what was seen beside the step
- "A dashboard keeps a name." and "A presentation keeps a name." stay in `dashRename` and `docName` (`shell/documents.js`, the data build's; `shell/decks.js`): the one rule refuses an empty name before
  they are asked, so nobody reads them.
- In a sentence a name that is word for word a word of the app's list is given that word ("Main", a template of the app). In a chart's head and in its notice it never is.
- "Type a title" and "Type a title first." in the window A new chart have no French or Spanish: seen, not touched.
- In French the legend of What changed says "Hauteur" for "Up", and "Alto" in Spanish (the word of a height); the sentences of "In words" on a tile stand in English. Seen, not touched.
- **Guards that never act in the app.** `data-presenting` is set by a downloaded file's own show alone (`templates/viewer.js`); the app's show sets the class `presenting`. Sixteen places in the scripts ask
  the attribute and not the class. Read in the code; only the first was seen on a screen. No build of it now (the coordinator).
  - `views/lib/kpihost.js` 645: the row of filters may be added to (a "+" stands beside the filters of the example's Sales while it is presented).
  - `views/lib/widgets/kpi.js` 702 (the steps play by themselves), 841 `lookRow` (the looks' row), 1042 `tabEd` (this step's `tabHeld` asks the class for the tabs), 1441 `can` (the bar may add).
  - `views/lib/widgets/heads.js` 361 `quickTools`, 534 and 552 `lineRow` (the dashboard's tools on the title's row), 657 `barState` (what the bar shows of the page).
  - `views/lib/widgets/hand.js` 13 `canHand` (things changed by hand on a tile); `reading.js` 583 `lateFrom` (tiles drawn late); `window.js` 122 `blockPaint` (when a block is painted again).
  - `views/sheet.js` 132 (why a made dashboard looks as it does); `shell/bar.js` 363 (About), `shell/basket.js` 10 (Collect), `shell/documents.js` 1392 `srcHere` (the source of the page; the data build's).
  Five more places ask both and work: `views/lib/slide.js` 300, `widgets/model.js` 366, `shell/themes.js` 551, `scrolly.js` 42, `spotbox.js` 15.
- A presented dashboard's tiles keep the icons of their heads, as decided with step NF3.

## Checks
| Check | Result |
|---|---|
| The step's block "FX20", on the test page and on the app's page (named in `tools/walk-app.json`) | 13 checks each, pass; without the mends twelve of the 13 fail, each point's own among them |
| The neighbours, each alone, on the test page: 39 blocks (EN4, EN6, EN7, EN8, EN10, RN1, N14, U6, FR-N, L4, L5, LD1, DT3, TH-C, CT1, OL-3c, DP1, DF1, SP1, SP2, FX11 to FX18, the Help, the languages and more) | 867 checks, pass |
| Again on the last build, with #897 in: EN6 25, EN7 86, EN8 55, N14 11, a new chart's window 4, FX20 11 on both pages | pass |
| With #935 (FX19) in: TH-C 89, EN4 15; after the two added points: FX19 83, TH-C 89, DT5 72, Design themes 11, FX20 13 | pass |
| The whole unit suite, three copies side by side, before #935 came in | 725 tests in 137 modules (1 skipped), none failed; on the heads after it the coordinator runs it; here after it `test_core_engine`, `test_rules`, `test_adr`, `test_site`, `test_split`, `test_inplace`, `test_help`, `test_notice`, `test_walk` again |
| `tokens.py --check`, `node --check tools/check-served.js`, `check-split`, `check-inplace` (22), `check-notice`, `tests.test_rules`, `test_adr`, `test_help` | pass |
| The page before the first screen (`beforeAppKB`, ceiling 6,430) | 6,256.7 KB on `main`, 6,257.3 KB here |
| The walk's headers | 479: `main`'s 478 (with #897, #935 and #940) and this step's one |
