# TH-G: a design theme's Preview shows the whole theme

Observation 474 of the design theme walkthrough (the owner, 22 December 2026: "The preview in themes should show a theme preview only";
"The whole theme"; released by "complete"). Branch `claude/s17-TH-G`, decisions 5565 to 5570
(`docs/adr/5565-a-themes-preview-shows-the-theme.md`; 5571 to 5574 not used). Coordinator: section 17, part 10.

## 1. What a person sees

- **Preview in a design theme** opens one view over the whole window: on its line the word Preview, the theme's name, four keys (Hero,
  Dashboards, Slides, Data) and a cross. Under it, in that order: the band; a dashboard (three figures and a chart); the cover, the main
  page and the closing, each at the size the window shows whole; a table with its ranked list. All with sample content.
- It is read, never edited: scrolled, or stepped with the left and right arrows; a key leads to its part, and the part in hand is lit.
- **A page the theme gives a transition, or a file with animations, plays** once as it comes into view, and again with its key Play.
- **Escape or the cross shuts it.** The editing screen is as it stood: section, page, panel, what was chosen, every scroll; the focus is
  back on the button. The address never changes and nothing is saved by opening it.
- The Preview of a presentation, a dashboard or a single slide is what it was.

## 2. What was built

- `templates/editor/preview.js` (a new part): `themeView` and its helpers (`tvDraw`, `tvSlides`, `tvPlay`, `tvStops`, `tvTop`, `tvNow`,
  `tvGo`, `tvStep`, `tvLit`), a modal dialog `#ed-tv`. It draws nothing itself.
- `templates/editor/sections.js`: **the order is written once, `themeOrder()`** (observation 467 can read it for Basics' samples and the
  rail); `pageIn` and `pageName` taken out of `ovSlides` so both use them; `ovData` can be asked for the section's whole sample.
- `templates/present/`: `specialBox` (a cover's or closing's drawing) taken out of `drawSpecial`; `trEnd` (what the page itself brings)
  out of `trOf`; `moveLay` out of `moveSet`; `S.present.sheet` new; **the show's `preview` of step S9 is deleted**, with what only it used.
- **What was deleted**: only what a theme's Preview alone used: `S.present.preview` (`present/export.js`), the show's list of pages for it
  (`PV.ids` in `slides0`), its way back (`PV.back` in `stop`) and two tests of it in `show.js`. The show's Preview of a presentation, a
  dashboard and a single slide is untouched. Nothing a person could do is gone except seeing one of their own slides in a theme's Preview,
  which is the fault observation 474 names.
- `templates/editor/head.js`, `steps.js`, `screen.js`: the button's way in, its hint, the keys while it is open. `templates/shell.css`: the
  block "a design theme's Preview". `templates/shell/languages.js`: five lines in French and Spanish. The manual's entry "Design a theme
  in one place" gains a step.

## 3. Calls the worker made, for the owner to confirm or change

1. **The form** (5565): one page to scroll, not a slide show. For: every part at its real size, on a phone too. Against: it does not feel
   like presenting.
2. **The part Data shows the ranked list beside the table** (5569): the Bar colour is seen nowhere else.
3. **The section Downloaded file is not in it** (5569): the owner's four parts do not name it.
4. **Only what the theme itself sets plays** (5568): a page left at "As the presentation has it" stands still and has no Play.
5. **The cover's sample presenter** is "Your name" with today's date (5570).

## 4. Limits

- **The section Hero has no Preview button**, as before this step: it is the band's own screen, which does not hold the rest of the theme.
  The coordinator's answer: leave it in this step; it can follow once TH-B is merged.
- With reduced motion nothing plays and no Play key shows.

## 5. What was checked

The walk block "TH-G" on the test company's page and on the app's page, at 1440, 1024 (touch) and 390, light and dark; its neighbours; the
unit tests of the files touched. The counts stand in the pull request.
