# CT1: the charts to choose from, drawn larger (C55)

The owner, 25 December 2026 (observation 525): "remove the background tile and show those charts a little bigger, like it was shown before. Keep it inside the big tile line now." He chose **A** of the mock `docs/briefs/mocks/chart-tiles.png`.

**What is built**
- In the card Chart of a chart's right panel, on a dashboard and on a slide: the tinted square behind each drawing goes; the drawing stands 28 px high (34 wide) in place of 16; the tile stays 64 px high, its outline, its word, its chosen and its greyed look stay; the drawing in the middle, its word under it, also where the word takes two lines; three rows whole.
- One rule of the one panel builder (a grid that says its icons are drawings), with the theme's own values, never a rule by the gallery's id and never `!important`. No other grid of any panel moves by a pixel: the fields, Do with it, Goal and all the rest keep their square.
- The same gallery where else the one card stands (Create a chart, the head's list of forms) is looked at and told, not changed.

**Checks**: C55's press in `tests/points.json` (the drawing's size, nothing behind it, inside its tile, the tile's height, three rows; on a dashboard and a slide; its ends, those left out with their reason), red without the change; `tools/check-panel.mjs`, C1, C4, F219, F220, the walk's block CP1a; every other panel dot for dot as before; light, dark, 390 px, French, Spanish (no word cut). Decision 10073. The rule in `docs/reference/ui.md` and `.claude/rules/ui.md`.

**Shared**: PN1b (#1226) works in `templates/panel.js` and `templates/shell.css` and merges first if it is ready first: keep the change to a few lines.
