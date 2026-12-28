# TH-E: animated logos on slides and in Basics

Observation 468 of the design theme walkthrough (the owner, 22 December 2026; released by "complete"). Branch `claude/s17-TH-E`, decisions
5541 to 5548 (`docs/adr/5541-animated-logos-on-slides-and-in-basics.md`; 5549 not used). Coordinator: section 17, part 10.

## 1. What a person sees

- **Settings > Design themes > a theme > Basics > Logo**, and **a logo box on a slide**, take a logo made as a web page (HTML), an animated
  SVG, a GIF, an animated PNG or an animated WebP, up to 3 MB: by Upload, a drop, a folder or a drive.
- One upload in Basics plays on the theme's slides, where they are read and presented, and on a band that follows Basics.
- In a presentation file it is a still picture of the finished logo. The Download window says: "An animated logo is a still picture in this
  file: it shows the finished logo." The logo rows say it on hover before. Three languages.
- One that moves and is larger than a slide keeps (about 500 KB) is refused on a single slide, in words that point to Basics.

## 2. What is under it

- `templates/filelook.js`: the logo's one rule, rewritten to read tag by tag; the same text in `functions/api/store.js`.
- `templates/logostill.js` (new): does a picture move, and its finished moment as a PNG.
- `templates/shell/themes.js`: only the logo's gates; `editor/panel.js`, `editor/sections.js`: only the logo rows; `canvas/objects.js`: a
  slide's logo box; `present/export.js`, `present/deck.js`, `deckfile.js`: the still and its words; `shell/views.js`: one line in `savePdf`;
  `shell/decks.js`, `shell/slides.js`: a downloaded page's logos read by the rule; `bringin.js`: the make `logo`.

## 3. Limits

- A logo drawn by its page's script does not come in, or stands still, as on the band.
- With no frame decoder in the browser, a GIF's, PNG's or WebP's still is its own first picture. SVG and HTML logos need none.
- The other notes under a presentation file's download stay in English when several are said at once, as before this step.

## 4. Checks

- `tools/logo-corpus.mjs` (51 logos that try something) read by `check-filelook`, `check-store` (the page's answer and the store's equal) and
  the walk; the walk block "TH-E" on both pages: six kinds in Basics and in a slide's logo box, a drop, a folder, a drive, the band, the show,
  a presentation file read back (each still whole), its words in three languages.
- The neighbouring blocks: Design themes, A theme worn, the band, The panel as cards, Look and Main, Objects on a canvas, Cover and closing,
  A cover uploaded, DT1 to DT5, TH-A, TH-D, Logos on any slide.
