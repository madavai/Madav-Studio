# 5480. No section's values reach another

## Date

22 December 2026

## Status

Accepted

## The owner's words

Observation 463: "Slides' color should be applicable for slides, and dashboard for dashboard"; "slides sections' color changes should not
change dashboards, and dashboards' color changes should not change slides. That's the only careful logic we need to respect." On the
slides' tile corners, lines and shadows, chosen: "Keep separate". Observation 472: "Data should be controlled on the right panel of the
data section. As I mentioned previously, slides, hero, dashboards, and data are controlled by what is defined in the right panel of that
section"; on the Total, chosen: "Own Total colour". Step TH-A, released by the owner's "complete" (22 December 2026).

## The decision

- 5480: what is drawn in a section of a design theme is controlled by that section's right panel alone, else by Basics, never by another
  section. What Basics say is one rule, `PORTAL.dlook.basics`: the Brand colour with the shades the build works out from it, and the two
  fonts. A shade set by hand among the slides' Colours stays the slides'. (It changes 5323: "to the letter what the slides wear".) A theme
  that gives no colour of its own keeps the build's colours as they are, so it looks as it did.
- 5481: a dashboard that follows has the app's tile corner, line and shadow; the slides' never reach it, and "Set its own" copies nothing
  of the slides along.
- 5482: Dashboards' row Titles and figures shows the colour the figures are drawn in. In the dark they take the chart colour, as before;
  the row says so on hover.
- 5483: Data has four more values, each kept only where it is set: `tot` (the Total's colour), `bar` (a ranked list's bars), `heading` and
  `body` (its fonts). Not set: the Total takes the figures' colour, the bars Basics' Brand colour, the fonts Basics'.
- 5484: with Figures "As the text" there is no figure colour to follow; the Total then stands in Basics' colour, as the house draws every
  Total. So a theme marked "plain table" by step DT3 looks as it did.
- 5485: the values reach a tile through one stylesheet rule on a tile that holds a table, a pivot, the data grid or a ranked list: its
  accent, its ink and its two typefaces are Data's. A colour or a font given to that one tile still wins. The tile's corner, line and
  shadow stay Dashboards', on every tile.
- 5486: the ranked list leaves the sample of Dashboards (figures and a chart stay); it stands in Data's sample, which controls it.

## What follows

- No kept value is rewritten. What looks different for an existing theme: `docs/briefs/TH-A-build.md`.
- `templates/views/lib/widgets/dlook.js` (`basics`, `wear`, `data`, `of`, `vars`), `templates/editor/sections.js` (`basicsLook`, `dataTot`,
  `dashInk`, Data's rows), `templates/styles/portal.css` (`--wd-…`), `functions/api/store.js` (`data`), `templates/shell/languages.js`.
- Checks: the walkthrough block "TH-A: no section's values reach another" (in `tools/walk-app.json` too), the block DT3 brought to Data's
  nine rows and the sample without the list; `tools/check-dlook.mjs`, `tools/check-store.mjs`.
- Numbers 5487 to 5489 are not used.
