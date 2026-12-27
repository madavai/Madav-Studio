# PN2b: the right panel of pictures, icons, logos and what is left of a slide's own things, in the new form (P104)

Written 25 December 2026 by the coordinator (`session_01R7sWULVF7hVF3YGAeXbYqH`). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Whose word it is.** The owner, 24 December 2026: "the right panel that we developed for data source has a similar theme. That is something that we will extend to the rest of the right panels.", and on the mock of the text's panel: "Yes, the text's panel is right, go ahead". The text's panel is merged (#1226, PN1b), the shapes' and lines' after it (#1271, PN2a). This one goes ahead by the coordinator's recommendation while the owner is away (observation 527); a later word of the owner's may change the form.

## Read, in this order
`AGENTS.md`, `CLAUDE.md`; `docs/handoff.md`, sections 3 and 6 (never edit it); `docs/briefs/dive/done.md` whole; `docs/briefs/TEN.md`, "How every one of the ten works" (it holds for you, with the session above as the coordinator); `docs/briefs/PN2a.md` and the text of #1271 whole, with its reviewer's comments; `docs/adr/6040-the-right-panel-in-the-new-form.md` and `docs/adr/6070-shapes-lines-and-several-things-in-the-new-form.md`; `docs/briefs/PN1-list.md`, sections 5 to 9, and in section 10 the panels of the kinds below with their cards in section 11 (`PN1-list.json` holds the same as data); `.claude/rules/ui.md`, `.claude/rules/editor.md`, `.claude/rules/everywhere.md`, `.claude/rules/deckfile.md`, and "The right panel in the new form" in `docs/reference/ui.md`; the point P104.

## The step
1. **These kinds join the one list of panes that wear the form** (`PORTAL.panel.TOP`, `templates/panel.js`), wherever they stand (a slide, a cover, a closing, a dashboard's tile, the band, a design theme's page):
   - a picture and a layout's empty place for one, an icon, a logo box, a live object (HTML);
   - a title, a subtitle, a page number, a footer's text, a box, the main area, `live`, `page`;
   - a file's own things: `fshape`, `fpic`, `fline`, `filepic`, `fileline`, `fileshape`, `fileart`, `filewords`, `art`.
2. **The builder lays the rows**; a card says only `short`, `pics`, `sub`, `ground` and its icon. No form of a card's own, no second builder. A kind of row it cannot lay yet (a file to choose, a picture's own small view, a card's note) is taught to it there, so that P105, P106 and the charts have it too.
3. **Their own cards**: `pic`, `shwin` (both forms of it, but only where the pane wears the form: a chart's and a living block's panes stay old), `icon`, `logo`, `html`, `lookin` (the look in hand), `anim` (a file's own animations), the second forms of `typo`, `para` and `box`, and the cards that came with a file's things.
4. **The patterns' samples on an uploaded file's own shape** are mended with it: PN2a left them one plain square in the old form.
5. **Four small things PN2a's reviewer found**, in the same rows: F572 (the first circle of a colour row is a red strike and paints the theme's colour: it shows that colour and that the thing follows the theme, in every pane of the form), F573 (Dashed and Solid cannot be told apart as tiles), F575 (one Undo takes back a whole figure typed under Green from and Amber from), F576 (Stealth has two words in Spanish).
6. **The other kinds stay as they are**: living blocks, steps, controllers (P106), a slide, a cover's and a closing's own pane, the band's own, a design theme's (P105), a dashboard and the home (B87), charts and tables.

## Before you change anything
Write from `main` what a person has today, with `tools/panel-before.js` (a set of its own beside `shapes` and the text's): every card, row and choice of these panels, every item inside each `custom` row and behind each +, and what each press keeps. For a picture (PNG, drawing, moving), one with a window, cropped, with every effect; an empty place; an icon, still and animated; a logo box, on a slide, on the band, on a theme's page; an HTML object; a title, a subtitle and a page number that follow the theme, and each with a look of its own; a dashboard's picture tile and icon tile (never pressed before: section 7 of the list); each thing of an uploaded file, from the made-up files of `tests/templates/`. That file is the measure: the check is red when one thing of it is missing after the step.

## Done when (P104, F572, F573, F575, F576)
- Each of these things chosen: its panel wears the form of the text's panel, in the house theme, in light and dark, at the panel's 380 and 720 and at 390 with a finger, in English, French and Spanish. No word, heading or tile is cut, every tile is one size, rows end at the edge: measured by the check, not by eye.
- Every option of today is there and does what it did: at once on the slide, after Save and a true reload, in the show, in the downloaded page and the presentation file, after Undo and Redo, one step each. A picture, a logo or a file chosen by hand is taken, and one that is refused says why in the same words as today.
- What follows the theme still says so, and goes back to it as today.
- An uploaded slide whose things were changed is downloaded again and opened: only what was changed is changed.
- Every other panel stands dot for dot as on `main` (pictures before and after), the text's and the shapes' too. A presentation kept on `main` opens as it was.
- The short words stand in a table in the pull request, in the three languages. A choice of yours where the mock, PN1b and PN2a say nothing is under "Decided here".

## Your branch, files and numbers
Branch `claude/step-pn2b`, from `main` (PN2a is in it). Your files: `templates/panel.js`, `templates/shell.css`, `templates/editor/panel.js`, `pane.js`, `files.js`, `shapes.js`, `window.js`; the words in `templates/shell/languages.js`; the Help where a step names a place you changed. HF10 works beside you in how a slide is read and drawn, WO1 in the word list and the charts of a dashboard. Nobody else works in `templates/panel.js` while you do, but FM1 gives one name in it another name at its end: look for your names after every join. `docs/points.md` stays as `main` has it unless `tests.test_points_list` is red. Decisions 6080 to 6089. The work of a nudge stands close under its ceiling of 30,000 calls: no ceiling is raised. Nothing from outside; no other program's look, words, icons or layout.

## Report
Say the step back first, in at most ten lines, with what is unclear (`send_message` to the session above). A draft pull request from the first push, with "Where this stands". Before "ready": the ten things of `done.md`, point 11; the walk's blocks of every file touched; the unit suite with the budgets once on the last head; how the owner can check it, in the app's own button names. Never the full walk. A reviewer that did not build it presses every option; your session ends at the merge. If it proves too large, say so early: a file's own things are the part to cut off.
