# Themes

The app is always the Madav house theme (the owner, 9 December 2026: "as an application it always stays as per Madav house
theme because this will go as a product inside Madav.ai"). A theme is one set of values, never code: the colours of both
faces, the title font and the reading font, the text sizes and weights, the corners, the control height, the shadows and the
motion. `engine/theme.py` reads it and hands it to every stylesheet as tokens and to the scripts as `PORTAL.theme`.

- `house.json`: the Madav House theme (values copied from the design system's `tokens.json`), under `slides` the house's own
  Cover, Main and Closing slides and their look (a design theme's three canvases, `docs/canvas-contract.md`: places in inches,
  colours as the theme's tokens only, no words and no name; `engine/theme.py` checks them and the page reads them as
  `PORTAL.theme.slides`), and under `shadowSteps` every shadow the stylesheets ask for, by its step's name.
- `fonts/`: the font files the theme carries (Source Serif 4, the reading font, and Fraunces, carried as "Madav Display",
  the title font; both under the SIL Open Font License).

A company's settings and a design theme set in the app change the brand colour (the app's accent) and the slides, never
these values.

A new rule in a stylesheet is written with plain values, as the house theme has them, and `python3 tools/tokens.py` turns
them into steps named after those values (`border-radius:9px` -> `var(--rd-9)`; `--check` fails when a stylesheet writes a
value). `tests/test_theme.py` checks that every step is the value it is named after.
