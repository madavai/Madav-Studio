# The house audit (HT1): where the app is not yet the Madav House theme

Written 13 December 2026 for observation 106 ("The entire application should align with [the Madav house] theme design
principles. Wherever it is not aligned, it has to be realigned"). The yardstick is `docs/reference/house-principles.md` (on
the branch `claude/charming-clarke-hi2dzl`). This step changes nothing of the app: it lists where the app differs and proposes
the steps that realign it.

**How it was measured.** The page built from `main` at 7623577 (`python3 -m engine build`, `site/` unchanged), opened in the
browser on 20 screens: the bar, the home, a page of slides (the show), a dashboard (Chargeback) and its table, the Add a KPI
window, a tile's menu, Settings, the Actions menu, the Templates screen, the Design themes list, the editing screen in theme
and in slide mode, the Colours window, the icon picker, the Present and Download windows, Bring your figures, Sources, a new
folder. Each in light and dark at 1440 px and at 390 px with touch. On each, every element that shows was read by its computed
style (shadow roots too): text size, weight, font, capitals; corner; height of buttons, fields and tabs; shadow; the gap of
rows and grids. A window was counted apart from the page under it. Up to 45 things a screen were put under the pointer and
what changed was read. Eight menu families were opened and measured one by one. The stylesheets (`templates/shell.css`,
`templates/styles/*.css`) were counted by their steps (`tools/tokens.py`). Left out: a slide's content, a design theme's
colours, typefaces and shapes, the company's logo, a chart's colours.

## 1. Summary by rule

| Rule | State | What was counted |
|---|---|---|
| 1. Two fonts | Partly | Headings and window titles are in the title font; card and row names are not (Templates' 23 cards, the themes' rows); a figure alone on the home is in the reading font; Settings offers more fonts for the app's text (section 4) |
| 2. Four sizes, three weights, no capitals | **Not** | 956 text sizes written in the stylesheets, 555 of them (35 values) not 30, 16, 14 or 12.5; on screen 1 012 of 1 898 texts off the four. 51 weights written as 300, 450, 640 or 700. Capitals: none (aligned) |
| 3. Two corners, one pill | **Not** | 199 of 736 corners written in 17 other values (2 to 14 px); 108 places on screen; 83 rules draw a circle, about 20 of them where the yardstick has none |
| 4. One button shape | **Not** | At 1440 px 155 controls are 32 high, 468 are not (24 to 34); at 390 px none is 44 (the theme's touch is 36). Menu rows 30 to 42, none 28 |
| 5. One page layout | Partly | The page title is 30 but regular (400) on Chargeback, 28.4 on the home; the page's view controls sit in the bar, not at the title's right |
| 6. One section layout | Partly | Section headings at 15, 16, 17.6 and 20.7, weight 500 or 600 |
| 7. One card and one row | Partly | Three card shapes for a list of things (the home's documents, the Templates cards, the Design themes rows) |
| 8. One menu format | **Not** | Eight menu families, two corners (9, 12), three row sizes (12.5, 13, 14), five row corners, one menu without a floating shadow |
| A box rests; only floating things float | Partly | The editing screen's bar and panel carry the floating shadow at rest; 132 table cells and 28 segment buttons carry an inset sheen; `themes/house.json` holds 128 shadows |
| Under the pointer: tint, nothing moves | **Not** | 379 hover rules: 104 put the accent edge on hover, 57 add a shadow, 6 brighten, 41 move or grow a thing (about 12 of them a chart's part, section 4); 58 more still write a lift of zero |
| The chosen thing: the accent edge | Aligned where seen | A chosen field, segment or card takes the accent edge with the tint |
| Two faces, no screen knows its face | Partly | All colours come from the faces, but 30 rules in the stylesheets are written for the dark face alone |
| The accent only for main button, chosen, focus, links | Partly | Every window title is written in the accent (`.pz-card h2`); figures in the brand colour (section 4) |
| Motion: 120 and 200 ms, one ease | **Not** | 358 of 756 durations in 22 other values; 304 plain `ease` and 41 of another curve beside 164 uses of the house ease |
| Gaps from 4, 8, 12, 16, 24, 32 | **Not** | 1 562 of 2 669 gaps, paddings and margins in the stylesheets off the scale (47 values); on screen 2 to 14 px gaps in 193 places |
| No local design | **Not** | 218 heights of 24 to 44 px written as numbers in the stylesheets beside 106 uses of `--ctl-h`; the bar's buttons are 34 by a rule of their own |

## 2. The findings

Each: the screen, the rule, what was measured against what, how many places, and the one place a fix lives.

1. **Every screen, sizes (rule 2).** 35 text sizes besides the four: 12 (358 texts on screen), 11.5 (235), 13 (126), 13.5 (89),
   11 (70), 10.5 (47), 37 (36), 17 (27), 15 (11), 18.5 (8). Examples: the icon picker's names 11.5, the Templates card names
   13, Settings' labels 13.5, the home's small captions 10.5, the dashboard tile headings 15. *Fix:* `tools/tokens.py`, which
   already turns every written size into a step: it maps each to one of the four and `--check` refuses any other.
2. **Every window, the title (rules 1, 2; accent).** Templates, Design themes, Colours, the icon picker, Present, Download,
   Bring your figures, Sources: 18.5 px, weight 600, in the accent, against 16 (or 30), 500, in the text colour. 8 windows,
   one rule. *Fix:* `.pz-card h2` in `templates/shell.css` (line 109), which the Colours and icon windows should use too.
   Picture 02.
3. **The bar (rule 4).** Its icon buttons are 34 × 34 against 32, by its own rule. About ten buttons on every screen.
   *Fix:* `.ib` in `templates/shell.css` (line 26) reads `--ctl-h`. Picture 01.
4. **Every screen, control heights (rule 4).** At 1440 px: 28 (126 controls: Present's and Download's row buttons, a
   document's "more"), 26 (73: the Add a KPI segments), 30 (71: the panel's steps, Sources' buttons), 34 (64: the bar's
   buttons, a tile's menu rows), 24 (52: the dashboard's segments), 27 (38). At 390 px nothing is 44: 36 (126),
   28, 34, 30. *Fix:* `--ctl-h` in the "one control everywhere" block of `templates/shell.css` and
   `templates/styles/portal.css`, and `control.touch` in `themes/house.json` (section 3). Pictures 07, 08.
5. **Menus (rule 8).** Measured: Settings (rows 30 and 32, no row corner), a document's menu (32, corner 9), a tile's menu
   (34, corner 8.25, no floating shadow), a filter's list (31, corner 7.5), the Design themes list (34 and 42, menu corner 12),
   the editing screen's insert menu (32, corner 8, menu corner 12), the Templates menu (37 and 42). Row text 12.5, 13 or 14.
   Against: one format, rows 28, corner 6, the floating shadow. *Fix:* one menu rule in `templates/shell.css` (`.menu`) that
   `.doc-menu`, `.so-menu`, `.wg-mmenu`, `.wg-menu`, `.pl-menu`, `.tp-mmenu`, `.thd-l` and the dropdown's list take, and a row
   height `control.row` in `themes/house.json`. Picture 03.
6. **Corners (rule 3).** On screen: 5 (the Colours window's 86 tone cells), 12 and 12.857 (Templates, Design themes, Present,
   Download, Add a KPI's box, two menus), 10.286 (Add a KPI's gallery), 7, 7.5, 8.25 (a tile's icon buttons, segments, menu
   rows), 4, 3, 2 (small bars and the mini slides). In the stylesheets 17 values beside 9 and 6. *Fix:* `tools/tokens.py`
   maps a corner to 9 or 6. Circles where the yardstick has none: numbered badges (`.pz-drawer .n`, `.op-num`, `.sm-n`,
   `.wp-n`), round icon discs (`.wg-ic`, `.wg-q`, `.wg-bell`, `.tp-sti`), colour swatches (section 4). Pictures 02, 06.
7. **Under the pointer (manners).** Measured: the Colours window's tone cells grow to 1.14 and rise 1.7 px (picture 06); a
   pager's arrow fills with the full accent (picture 10); a Design themes row takes the resting shadow; Settings' dropdowns
   take a 3 px accent halo; the editing screen's things take an accent edge. In the stylesheets: menu rows that slide sideways
   (`.alm-it`, `.ac-row`, `.ca-item`, `.ex-alerts a`, `.wg-sc`), arrows that slide (`.door .go`, `.doc .go`, `.wp-go`,
   `.ov-point` by 6 px), things that grow (`.ac-tick`, `.sh-tick`, `.th-star`, `.cpk-sw`, `.wg-sw`, `.wg-chartb`, `.wg-hd`,
   `.pz-col`, slider knobs), things that lift (`.pz-tr`, `.pz-o-sw`). 104 rules put the accent edge on hover where the
   yardstick keeps the edge for the chosen thing. *Fix:* one hover rule (the accent's tint) in `templates/shell.css`, and
   `tools/tokens.py --check` refusing `transform`, `translate`, `scale`, `filter` and a new shadow under `:hover` (it refuses
   only an upward lift today).
8. **Resting shadows (manners).** The editing screen's bar and panel stand still yet cast the floating shadow (both modes).
   The dashboard's table cells (132 on Chargeback) carry an inset highlight, the segment buttons (28) and the main buttons of
   five windows a glassy inset line. *Fix:* `themes/house.json`: three shadows (resting, floating, focus) in place of the 128
   kept under `shadowSteps`, and `tools/tokens.py` mapping each written shadow to one of them. Picture 05.
9. **Names (rule 1).** The Templates screen's card names (13 px, 600) and the Design themes rows (14, 500) are in the reading
   font; the home's figure that stands alone is 37 px, 600, reading font, against the title font at 30, 500. The
   zoom button of the editing screen is in the title font. *Fix:* the card's name rule of the one card (rule 7), in
   `templates/shell.css`. Picture 04.
10. **Weights (rule 2).** 450 on the dashboard's table headers and figures (232 texts, most in Add a KPI's previews), 640 on
    the home's figures and Present's page numbers (83), 300 (3 texts) and 700 (1). *Fix:* `weights` in `themes/house.json`
    (three) and `tools/tokens.py`.
11. **Headings and titles (rules 5, 6).** Page title: Chargeback 30 at 400, the home 28.4 at 500. Section headings: 15
    (dashboard tiles), 16 (home cards), 17.6 ("Know your organization"), 20.7 ("Your documents"), at 500 or 600.
    *Fix:* one page head and one section head in `templates/shell.css`, used by `views/home.js` and the KPI engine's tile.
12. **Gaps (manners).** In the stylesheets: 10 px (316 times), 6 (351), 2 (221), 14 (154), 3, 5, 7, 9, 18, 22, 26 beside the
    scale; on screen the commonest gaps are 10, 2, 6, 3 and 5. *Fix:* a `space` scale in `themes/house.json` and
    `tools/tokens.py` turning each written gap into its nearest step.
13. **Motion (manners).** 22 durations besides 120 and 200 (96, 108, 90, 146.7, 320, 400, 600 ms …); 304 plain `ease` and
    41 `cubic-bezier(.2,.7,.2,1)` besides the house ease. *Fix:* `tools/tokens.py` (durations to the two, every curve to
    `var(--ease)`).
14. **Faces.** 30 rules in the stylesheets are written for the dark face (8 in `shell.css`, 17 in `portal.css`, 5 in
    `leadership.css`), and `canvas.js`, `present.js` and `shell.js` read which face shows. *Fix:* each becomes a token's
    second value in `themes/house.json`.

What is aligned: no text is in capitals anywhere; the typefaces are the house's own; a chosen thing takes the accent edge with
the tint; every colour of the chrome comes from the faces; reduced motion is honoured (102 blocks).

## 3. Values of `themes/house.json` that differ from the yardstick

| Value | Yardstick | `themes/house.json` today |
|---|---|---|
| Touch height | 44 | `control.touch` 36 |
| List and menu row | 28 | no value |
| Weights | 400, 500, 600 | 300, 400, 500, 600, 640 |
| Gap scale | 4, 8, 12, 16, 24, 32 (seven named steps in Madav's file) | none |
| Floating shadow, light | Madav's light value (not in the yardstick) | `0 12px 32px rgba(62,55,42,.16)`; dark is the same as Madav's |
| Fourth part colour | amber rgb(201,133,0) | violet rgb(130,80,223) light, rgb(163,113,247) dark |
| The pill | the switch alone | `corners.pill` is 9, so no pill exists; the switch's track (20 high) is 1 px short of round |
| Shadows | resting, floating | 128 shadows under `shadowSteps` |
| Durations | 120, 200 | `motion` right, but the stylesheets write 22 more (finding 13) |

## 4. For the owner's ruling: the owner's earlier words that differ from the yardstick

Listed, not judged. Nothing here is changed until the owner rules.

1. **A chart's part answers the pointer**: "a part lifts under the pointer" (`docs/reference/ui.md`, "Charts have depth");
   every bar "brightens under the pointer" and grows in. Today a column brightens (picture 09). Yardstick: nothing lifts,
   glows or moves.
2. **Charts with a sheen and a 3D look**: "every bar, column, slice and line on every page has a sheen, rounded ends"; "3D is
   a choice per KPI" (`docs/reference/kpi.md`, `ui.md`). Picture 09.
3. **A pager's arrows that fill with green and lift** (`docs/reference/kpi.md`, "Tables, pagers and search fields"); today
   the arrow fills with the full accent under the pointer. Picture 10.
4. **A row of short choices as buttons with icons**: "A short choice is never a dropdown" (`docs/reference/ui.md`); the
   yardstick's menus and dropdowns are one format. Picture 11 (left).
5. **The round figure and less-and-more on a number field** (`docs/reference/kpi.md`: "less and more on every figure",
   `stepped`). The words "round figure" were not found in `docs/reference/`. Picture 11 (right).
6. **Every control "with 12px text"** and **"a phone or a touch screen keeps 36px"** (`docs/reference/ui.md`, observations
   of 4 December); the yardstick has 14 for buttons and fields and 44 for touch. Picture 08.
7. **Controls with round ends, "a pill"** (`docs/reference/kpi.md`, "one control everywhere"); the yardstick keeps the pill
   for the switch. Today `corners.pill` is 9, so the app already follows the yardstick here.
8. **Settings' font and text weight**: Poppins, Segoe UI, Madav Display and the device's fonts for the app's text, and Lighter
   to Heaviest on 300, 400, 600, 700 (`docs/reference/ui.md`, `pages.md`); the yardstick has two fonts and three weights.
   Picture 12.
9. **A colour is its circle alone** (observation 51, "confirmed as drawn", `templates/shell.js`); the yardstick keeps a circle
   for a colour picker's knob, a face and a status dot. Picture 11 (right).
10. **"A figure is in the brand's strong colour"** (`docs/reference/pages.md`); the yardstick keeps the accent for the main
    button, the chosen thing, focus and links.
11. **"Smooth: a lift or a glow in the brand colour where the theme has them"** (`docs/reference/ui.md`); the house has
    neither, so no conflict today, but the rule's words still allow one.

## 5. The realigning, proposed as steps

Each step is one area, each fix in its one place, with before and after pictures from the same screens as this audit. A step
changes how the app looks, never what it does. Steps HT2 to HT5 touch only `themes/house.json`, `engine/theme.py`,
`tools/tokens.py` and the stylesheets, so they can run between any two of the editor's sections; HT6 to HT9 touch shared
components in `templates/shell.js` and the views too, so they go at a boundary where no section has those files open.

| Step | What the owner will see | Files | How it is checked |
|---|---|---|---|
| HT2 The values | Nothing yet, except touch controls of 44 at phone width | `themes/house.json` (touch 44, row 28, three weights, the gap scale, amber fourth, three shadows), `engine/theme.py` | unit tests; `tools/tokens.py --check`; the block "One control" at 390 px |
| HT3 Sizes and weights | Text in four sizes everywhere; window titles 16, medium, in the text colour; no 450 or 640 | `tools/tokens.py` (sizes and weights snap), `templates/shell.css` (`.pz-card h2`), the stylesheets rewritten by the tool | this audit's text count again: 0 off the four; screenshots of the 20 screens, light and dark |
| HT4 Corners and shadows | Every box 9, small things 6; menus and windows one corner; the editing screen's bar and panel rest; no sheen in table cells or segments | `tools/tokens.py`, `templates/shell.css`, `templates/styles/portal.css` | corner and shadow counts again; pictures 02, 03, 05 before and after |
| HT5 Gaps and motion | Even spacing; every movement at 120 or 200 ms with one ease | `tools/tokens.py`, the stylesheets | gap and duration counts again; the walkthrough blocks of the home and of Chargeback |
| HT6 One control height | Every button, field, dropdown and tab 32 (44 by touch); the bar's buttons 32 | `templates/shell.css` (`.ib`, the "one control everywhere" block), `templates/styles/portal.css`, `templates/panel.js` | control count again; block "One control"; the panel checks (`PANEL`) |
| HT7 One menu | Every menu and dropdown alike: rows 28, icon, label, note or tick, the bad colour for delete | `templates/shell.css`, the menus in `shell.js`, `views/home.js`, `views/lib/widgets.js`, `editor.js`, `gallery.js` | the eight menus measured again; the walkthrough blocks that open them |
| HT8 Pointer and chosen | Under the pointer the accent's tint only; nothing slides, grows or lifts (charts as the owner rules) | `templates/shell.css`, `templates/styles/portal.css`, `tools/tokens.py --check` | the hover probe of this audit again: no movement, no new shadow |
| HT9 Heads and cards | One page head, one section head, one card for the home, Templates and Design themes; names in the title font | `templates/shell.css`, `views/home.js`, `gallery.js`, `shell.js` (the themes list), the KPI engine's tile head | screenshots; the blocks of the home, Templates and Design themes |
| HT10 The owner's rulings | What the owner rules on section 4 | as ruled | as ruled |

## Known limits

- The yardstick, not Madav's book itself, was the measure (this repository cannot read Madav's); its light floating shadow is
  not in the yardstick, so it was not compared.
- Counts are of elements that showed in one state of each screen (no dragging, no error states, no open dropdown on
  every field); things under the pointer were sampled, up to 45 a screen. The stylesheet counts cover every rule.
- Rules 5, 6 and 7 (layouts, cards) were judged from the screenshots and the heading measures, not counted rule by rule.
- The Organization pages shown as slides were treated as a slide's content and left out; only the show's bar was measured.
- Dark and light give the same sizes, corners and heights; they differ only in colours and shadows, which were read in both.
