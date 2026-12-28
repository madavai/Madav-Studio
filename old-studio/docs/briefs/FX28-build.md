# FX28, the record: a logo keeps its own colours

Built from `docs/briefs/FX28.md` on `claude/s17-FX28`, on HO1's head. Decisions 5900 to 5904: `docs/adr/5900-a-logo-keeps-its-own-colours.md`. The rule in full: `docs/reference/present.md`, its last section.

## Which places recoloured it
Measured on main (8867ffae) with a logo of three colours, given as the default theme's, by the walk's block "FX28": white everywhere but on the theme's tile and on a slide of a light ground.

| Place | Before | How |
|---|---|---|
| The home's band, in a row, on a computer and a phone | white | `.brand-logo` in `portal.css`, but for `as-is` |
| The home's band, arranged | white on a dark ground | `hero-white` in `views/home.js` |
| The band's editing screen | white on a dark ground | a rule of its own in `editor/hero.js` |
| The band drawn small: Basics' overview, the theme's Preview | white on a dark ground | `bandMini` in `shell/themes.js` |
| A dashboard's downloaded file | white | `.fb-logo` in `shell.css`, but for `as-is` |
| A slide, the cover and the closing presented on a dark ground, the theme's own dark cover and closing too | a dark logo or picture white | `whiteImgs`, `dressDraw` in `present/pages.js` |
| The presentation file on a dark ground | a dark logo written again as a white picture | `whiten` in `present/export.js`, asked by `deckfile.js` |
| The theme's tile in Settings | its own colours | nothing to mend; the room behind a pale logo is the theme's dark colour |
| The PDF | not measured on main; its own colours now | nothing of its own recolours a logo there |

An animated logo goes through the same places: the filter lay on whatever picture stood there.

## What stands now
- Nothing in `templates/` changes a logo's or a picture's colours by itself; the names that did are out.
- `PORTAL.colour.hard`, `hardRow`, `hardNow`, `hardGround` (`editor/panel.js`), `heroHard` (`editor/hero.js`), `basicsHard` (`editor/sections.js`), four sentences in three languages.
- **An animated logo went still on the front page** once Basics had been open: a browser keeps one picture for every place that draws the same data, and its movement sleeps as another of them goes. The white filter had hidden
  it. The band's moving logo is a picture of its own now (`heroOwn` in `views/home.js`: the same data under another name). The walk's block "TH-E" holds it.

## Limits
- A file downloaded before keeps its own code and its white logo; download it again.
- A theme's own uploaded closing slide drawn from its file: a logo made of the file's shapes, not of a picture, is still turned white on a dark ground where it could not be read. Nothing in the file says that those shapes are a logo.
- The line is not said for a slide's logo box or over a band with a picture.
