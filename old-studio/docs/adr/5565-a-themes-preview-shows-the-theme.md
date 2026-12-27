# 5565. A design theme's Preview shows the theme, the whole of it

## Date

22 December 2026

## Status

Accepted

## The owner's words

Observation 474: "preview in themes should show a preview of themes, not presentations from the presentation sections ... It's a bug. The
preview in themes should show a theme preview only." Asked whether the whole theme or its slide pages: "The whole theme".

## The decision

- 5565: Preview in a design theme is one full-screen view, read and never edited, scrolled or stepped, with the band, a sample dashboard,
  the slide pages the theme has and a sample table, in the order Hero, Dashboards, Slides, Data. No show starts and no address changes.
- 5566: nothing is drawn in it. The band, the dashboard and the table are the samples of Basics' overview and of the sections; the main
  page is the overview's; the cover and the closing are the show's own drawing, shared as `PORTAL.shell.present.sheet`. The show's
  `preview` of step S9 is deleted from the code.
- 5567: the order is written once, `themeOrder()` in `templates/editor/sections.js`, so that observation 467 (Basics' samples and the
  rail) can read it.
- 5568: a slide page plays only what the theme gives it: its own transition or its file's, and its file's animations, once as it comes
  into view and again with Play. The show's own transition is the reader's choice for a presentation, not the theme's.
- 5569: the part Data is the section Data's own sample whole, the table with its ranked list, because the Bar colour shows nowhere else.
  The section Downloaded file is not in the Preview: the owner did not name it.
- 5570: the cover says a sample presenter ("Your name") and today's date, as the file's small drawings already do; its title is the
  theme's own Title.

## What follows

The screen under the Preview is not touched: nothing is saved by opening it, and shutting it gives everything back as it stood. The
section Hero, which is the band's own screen, still has no Preview button.

The rules stand in `docs/reference/editor.md` ("A design theme's Preview"), `docs/reference/present.md`, `docs/reference/themes.md`; the walk block "TH-G".
