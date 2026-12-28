# 5686. A window's rows are the panel's, and a card to start from is the chooser's

## Date

23 December 2026

## Status

Accepted

## The owner's words

Observation 459: "I don't want separate engines... I want one engine for similar objects that is used across." Row 10 of the audit EN1, after a
mock: "Make rows one" (offered and not taken: the show's options keep their own); row 13: "Small tiles", "I want more compact tiles for this
starting card." 22 December 2026: "Put workers to work and complete everything." This page holds step EN8, decisions 5686 to 5695.

## The decision

- **5686**: one builder of a row of a name and its choice in a window, `PORTAL.panel.rows` (`templates/panel.js`): the right panel's rows with no
  card round them. A row may hold its own `get` and `set`, so a window needs no `ctx`.
- **5687**: an explanation is a small quiet line under the name (`line`), or under the control where it follows the choice (`under`). The names'
  column is as wide as the longest name; a bar with no room (a phone) stands under its name, whole, rather than being cut.
- **5688**: a switch's row is its label: a press anywhere on it flips it once. That is how the panel's smaller switch stays as easy to hit as the
  show's larger one was.
- **5689**: the gallery's side (`PORTAL.chooser`, `side()`) takes the panel's rows; its own six kinds of row are deleted.
- **5690**: the Templates screen's cards are the chooser's small tiles; what a card's line and marks said stands in the side of the card chosen.
- **5691**: a double click on a dashboard's template with one data source opens Make a dashboard on it; with none or several, its own page. Where a
  slide is added, a double click on a template adds all its slides (one Undo).
- **5692**: a template's own page has its main button at the window's foot, as every window (decision 5628).
- **5693**: the kinds `tiles`, `samples` and `line` are built for the data build's panel of cells; no part of the app uses them until its step TE3.
- **5694**: what is no row: Settings' list (the owner), a table (Admin Control, the columns of New data source, Column kinds), a window's ways at its top.
- **5695**: the guard names the files whose switches are not rows in the guard itself, not in the allow-list: they are other kinds of thing.

## What follows

The builders of rows and of cards the record names (`docs/briefs/EN8-build.md`) are gone from the code. A second one fails the checks (`tests/test_core_engine.py`, with planted cases). It
replaces N7's tiles with a line (decisions 1048 to 1058) for the Templates screen, and the kinds of a side's row of decision SH1's window. The data
build builds its panel of cells (TE3) from the three new kinds.
