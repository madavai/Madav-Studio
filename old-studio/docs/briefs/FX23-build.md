# FX23, the record: on a dashboard the tiles close up by themselves

Built from `docs/briefs/FX23.md` (observation 490, "Always, by itself") on `claude/s17-FX23`. Decisions 5840 to 5847:
`docs/adr/5840-a-dashboards-tiles-close-up-by-themselves.md`.

## 1. Made to happen first, and the cause
On the example's Sales, at 1440 and 1024, on main (the tab The year, then Products):
| Act | What stood after it |
|---|---|
| the first wide tile sized to a third by its edge | a hole of eight columns and nine rows beside it; no tile moved |
| the gauge dragged below the wide chart | its old place empty; the tile it landed on pushed down five rows, nothing come up |
| that wide chart deleted | a hole of eight columns and eight rows where it was |
| as the page is read, a tile sized by its corner | the same |
| (the walk's own dashboard) a wide tile dragged to the foot | a band of five rows empty across the page, as in the owner's picture |

**The cause**: a dashboard starts laid in rows, where nothing can stand open for long. The first drag of a tile gives every tile a place of its own
(`freeMap`), the same thing Layout's Free canvas does, and from then on it was laid as a free canvas: `PORTAL.places.settle` pushes down what a tile
lands on and nothing ever brings a tile up; a deleted, narrowed or moved tile left its room. Nobody had chosen Free canvas. In rows the like, smaller:
a tile too wide for what is left of a row leaves that room, whatever comes after it.

## 2. What was built
- **The rule**, values alone (`widgets/places.js`): `close` and `fill`. **Where it is asked**, once (`widgets/kpi.js`): `pushUndo` keeps how the tiles stood, `saveNow`
  compares and closes, so every act that is a step of Undo goes through it: the edge and the handles, the arrows, the figures of Size and position, the
  Width of the panel and of the three dots, Delete, the insert bar's chips, Duplicate, a shape's plus, paste, a linked chart, a chart or a block placed,
  Move to a tab, the eye. Tiles sent from another dashboard (`takeIn`) ask it as they come in.
- **What stays as it is**: section "Not" of `docs/reference/kpi.md`, "The tiles close up by themselves".
- **Free canvas is a choice now** (`mv.free`): Layout lights Free canvas only where it was chosen. A tile's Position and Size and Snap to columns stand
  wherever tiles have places, as before.
- **The arrows**: one row down would be given back at once by closing up, so a step up or down goes on past the next tile (found by the walk's block).
- **A tile laid over another with Alt** goes with it, also at the moment it is laid there (found by the walk's block).

- **Three faults a trial of the dashboards met** (`docs/briefs/dive/dashboards.md`, 5, 6 and 8), taken in: a figure pulled lower than what it holds made the others
  of its row taller (the grid's rows grew for it); a table dropped into a row pushed the row down and left a band over itself; a new tile stood behind the bar
  at the foot or out of the window (a table was not brought into view at all).

- **A plain sentence is passed as a chart is** (the coordinator's word after the first report): under the first chart of Sales, The year, stands a sentence as wide
  as the page, and the hole beside the chart made a third stayed. A heading, a section and a block still hold their place.

## 3. The checks
The walk's block "FX23": 67 of 67 on the test page and on the app's own. On main's build every point of the closing up fails; what is left alone passes there too,
and each of those (Free canvas, a head as wide as the page, less motion, a phone) fails once its own exemption is taken out. `tools/check-places.mjs` with 400
made-up dashboards. The whole suite once at 53839fe: 732 tests, 106 component checks, one failure (the heading of the decision's page), mended. 31 neighbours,
each alone, at that head: 30 pass; "One panel and one formatting model" misses two points on a table's cards, as main does since TE4a. Missing on main
too: a point of D5, of U1 and of BX5. Before the first screen: 6,271.6 KB, main 6,264.8.

## 4. Limits
- The first act that changes a dashboard in rows gives its tiles places on whole rows of 56 with a gap of 16, as before: a row of 220 becomes one of 272.
- A dashboard kept before cannot say whether its places came from a drag or from Free canvas: it opens as it was and closes up at its first act.
  The example's Marketing is one. Free canvas chosen again keeps it open.
- A tile on a dashboard has no lock today; none is asked.
- A room narrower than any tile that follows stays empty: no tile changes its size.
