# EN8: notes for its brief (kept by section 17's coordinator, part 11; 23 December 2026)

EN8 is not started (it waits for EN6). What its brief must hold beyond rows 10 and 13 of `docs/briefs/EN1-audit.md`:

## The table's parts are the data build's
The owner (23 December 2026): "Data build owns it" (the whole table engine; `docs/handoff-data.md`). EN8 changes no row of a table's
panel and enters none of the table's files. The data build's step TE3 builds the panel for cells through `PORTAL.panel`.

## Two row kinds of `PORTAL.panel` that TE3 needs (asked by the data build's coordinator; EN8 offers them, TE3 builds none of its own)
Rows of values as every other row (`{ ctl, key, id, label?, … }`), drawn by `PORTAL.panel.build`, repainted by `paint()`, no value of
its own in a stylesheet. In that coordinator's words:

1. `ctl: "tiles"`, a grid of icon tiles with one short word. `opts: [[key, word, icon]]` (icon as `PORTAL.icons` takes it), `cols` 2
   to 4 (default 4; a phone 3), each tile a button: the icon (the house's icon size) over ONE short word in the small size, centred,
   at most two lines, never clipped; the tile at least the house's touch height on a touch screen. States: rest; under the pointer the
   accent's tint; `on(ctx, key)` true wears the chosen look (accent edge and tint, `aria-pressed`), for rows that are switches or
   one-of; `off(ctx, key)` giving a reason greys it and says the reason on hover and on a tap, as the bring-in's ways do. A press
   hands back `act(ctx, key)`; `kind: "acts" | "one" | "many"` says whether pressing chooses (the row then also takes `get`/`set`
   through ctx as `seg` and `flags` do) or only acts. Keys: each tile reached by Tab, arrows move within the grid.
2. `ctl: "samples"`, a grid of sample tiles, one chosen. `opts: [[key, word]]`, `cols` 2; each tile shows `sample(ctx, key)` on its
   first line (the chosen cell's own figure written in that form: a string, or two strings for a form that sets its sign at the left
   and its figure at the right), in the Title font, tabular figures, one line, cut with the whole under the pointer; under it the word
   in the small size, faint. The chosen one (ctx `get(key)`) wears the chosen look; a press hands `set(key, optKey)`; `paint()` asks
   `sample` again, so the tiles follow the cell in hand.

Also wanted, if EN8 touches them anyway: `flags` and `seg` able to stand on ONE line together with a thin divider between groups
(bold, italic, underline | left, centre, right | wrap), icons alone with their names for a screen reader. "If any of this is more
than EN8 should carry, say so and TE3 builds the two kinds in templates/panel.js itself, after EN8, told to you first."

The mock the owner approved for the panel's look is the data build's (its content: `docs/handoff-data.md`, D-23; `docs/briefs/TE.md`).
