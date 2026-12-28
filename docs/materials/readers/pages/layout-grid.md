# layout-grid: what it must do

## Read from
- 27 December 2026. Old Studio at commit 220bd77.
- templates/views/lib/widgets/places.js (whole: the rule of where a tile stands), tools/check-places.mjs (whole), templates/dashfit.js (whole: how a dashboard is cut into pages); parts of templates/views/lib/widgets/kpi.js and hand.js (dragging, closing up); the grid parts of templates/styles/portal.css; the start of templates/editor/dashpanel.js.
- docs/reference/kpi.md ("A tile's place as values", "The tiles close up by themselves", the free canvas), docs/reference/studio.md ("Making things by hand"), docs/reference/editor.md ("One way of placing on a dashboard"), docs/reference/pages.md (tiles that wait).
- Open points: tests/points.json. The panel's rows: docs/briefs/PN1-list.json.

## What a person can do

### Words used on this page
- A **tile** is one box on a dashboard: a chart, a figure, a table, a text, a picture, a shape.
- The page is 12 **columns** wide. A **row** of the grid has one fixed height. A **place** is: first column, first row, columns wide, rows high. "1, 1, 6, 4" is the left half at the top, four rows high.
- **Closing up** means that the other tiles move to fill an empty space.

### Read a dashboard
- Open it. The tiles stand side by side in 12 columns, each where it was put. On a narrow window they stand one under the other.

### Arrange it, on the editing screen
- Drag a tile by its body. It follows the hand. A ghost shows where it will land and says its size ("6 × 4 columns"). Thin lines show what it lines up with, arrows show equal gaps, and a small measure shows tiles of the same width or height.
- Let go. The tile stands there. The others close up round it, gliding to their new places.
- Pull one of eight handles (four corners, four sides). The tile becomes wider, narrower, higher or lower. The side that is not pulled stays where it was.
- Hold Alt while letting go. The tile is laid OVER what is there and pushes nothing. The ghost says "laid over". Moved again without Alt, it pushes aside again.
- Press Escape while dragging. Everything goes back as it was.
- Press an arrow key with a tile chosen, on a free canvas. It moves one column or one row.
- Choose its width in the panel: A quarter, A third, Half, Two thirds, Full width.
- Choose the layout of the whole dashboard in the panel: "In rows" or "Free canvas". A switch "Snap to columns" stands under it.
- Hide a tile with the eye in the list of tiles, and show it again. The others close up, or make room.
- Undo. One step takes back the whole act: the tile and all that moved with it.

## The rules

### The grid
1. 12 columns, with a gap of 16 between tiles, across and down.
2. A row of the grid is 56 high. A tile of 4 rows is 4 rows and the 3 gaps between them.
3. A tile is 2 to 12 columns wide and 1 to 40 rows high. It never stands outside the 12 columns.
4. A place that breaks this (kept wrongly, brought by a file) is no place: the tile stands after the others.
5. With "Snap to columns" on, a tile lands on whole columns and rows. With it off, on quarters of a column and of a row. The switch is kept for the device, not with the dashboard.
6. A tile up to 6 points away from a line of another tile is pulled to that line, to an equal gap, or to the same width or height.
7. A tab holds up to 40 tiles. The 41st is refused: "The tab “Main” is full: it holds 40 tiles. Remove one, or show another tab."

### A tile's height
8. A tile is never lower than what it holds. Made lower, it takes the rows it needs and says: "A tile is never lower than what it holds."
9. No other tile ever changes its size because of it. (An older version let the neighbours grow: a fault.)
10. A chart fills the height its tile has.

### Two ways to lay tiles
11. **In rows** (how a dashboard starts): tiles have an order and a width. They fill each row from the left; the next row starts when one does not fit.
12. The first drag on such a dashboard gives every tile the place it has on the screen. The dashboard still closes up by itself, and still counts as "In rows".
13. **Free canvas** is only what a person chooses in the panel. There nothing closes up by itself: a gap a person leaves stays. What a moved tile lands on moves down; tiles never lie on each other unless Alt is held.
14. Going to Free canvas keeps every tile where it stands on the screen. Going back to rows keeps the reading order (from the top, then from the left) and lets the places go.

### Closing up (everywhere but on a Free canvas)
15. It happens after every act of a person: a tile made larger or smaller, moved, added, deleted, copied, sent here from elsewhere, hidden or shown.
16. How it is worked out, in this order:
    a. The tile in hand keeps the columns it was given.
    b. If it was let go lower than the middle of a tile it lies on, it stands under that tile. If before the middle, it takes that tile's top row and stands in that row.
    c. Every other tile, in reading order (by row, then by column), takes the first free place from the top, then from the left, that it fits.
    d. Nothing passes a heading or another full-width tile that is no chart. What stands under a heading stays under it. A full-width chart or plain sentence CAN be passed by a tile that fits a hole it does not fit.
    e. Then every band that is empty across the whole page goes.
    f. A tile laid over another goes along with the tile it lies on.
17. No tile changes its size by closing up.
18. In rows without places, the same is done with the order alone: a tile that fits the room left in a row comes up into it; the tile in hand is never pulled up past another; nothing passes a heading.
19. It does NOT happen when a dashboard is opened, a saved view is put on, a tab is renamed, the first arrangement is brought back, on a Free canvas, or on a tab that holds a zone (a shape laid behind tiles as their ground).
20. The movement is a short glide, about a third of a second. With "less motion" asked for on the device it is at once.

### Adding
21. A new tile lands in the first free place of the tab that shows, read row by row from the top and column by column from the left.
22. Its size when added by one press (columns × rows): text 4×2, picture 4×4, shape 3×3, icon 2×2, controller 4×2, table 6×4, chart 6×5, living block 6×5.
23. The new tile is brought into view, clear of the bars at the top and the foot.

### Narrow screens
24. Under 1,000 wide the tiles stand in one column, full width, in reading order. Places are kept and come back on a wide window.
25. Small figure tiles are the exception: four in a row under 1,000 wide, two in a row at 640 wide or less.
26. Nothing is moved or sized by a drag on a narrow window. The arrows and the panel's list of tiles stay for the order.

### Presented and on paper
27. A dashboard is cut into pages between its rows. No tile is ever cut in half. A tall tile takes the tiles beside it along.
28. A heading never ends a page: it goes to the next page with what stands under it.
29. A row higher than a page has a page of its own and is made smaller to fit.
30. On a page the tiles keep the widths they have on a wide window, on a phone too.
31. Presented, no word is smaller than 9 points on the screen; a small window has a page more instead.

### Large dashboards
32. Tiles far below the window may wait and show an empty box of their width until the reader comes near (about 400 points before). Their place is held, so nothing jumps.
33. All tiles are drawn at once on the editing screen, on a Free canvas, while presenting and in a file.

### How to read the test cases
- A place is [first column, first row, columns wide, rows high].
- moves.json: `tiles` is how they stood; `inHand` the tile that was moved or sized (null: another act, such as a deletion); `letGoAt` its new place; `heading` names a full-width heading; `over` names a tile laid over another. "close up" is rule 16, "put, others move down" is rule 13.
- places.json: "clean" is rule 3 (null: no place); "add" is rule 21; "arrow" is one key press; "fill rows" is rule 18; "to rows" is rule 14.
- pages.json: heights and tops in points; `pageHolds` is the height of a page's tiles.
- Besides these, the old check makes 400 made-up dashboards, moves one tile in each and looks that: the others keep their size, none lies on another, no band is empty, no hole is left that a later tile fits, headings keep their order. A builder should write the same check.

## The awkward cases, and what happens

| Case | What happens |
|---|---|
| An empty dashboard or tab | One line across the whole page says there is nothing here yet and names the button that adds. |
| One tile alone, in the middle of the grid | After an act it comes up to the first row, as the empty band goes. When only opened, it stays. |
| A tile dragged past the right edge | It lands with its right side on the 12th column. |
| A tile dragged above the top | It lands in the first row. |
| A side pulled past the opposite side | The tile stops at 2 columns, or 1 row, from the side that stays. |
| A tile let go exactly where it was | Nothing changes and there is no step of Undo. |
| A tile made lower than its words need | It takes the rows it needs and says so; its neighbours stay. |
| A figure wider than its tile | The tile's own business (chart part); the grid gives no extra room. |
| Two tiles kept at the same place (a broken file) | Reading shows both; the first act of a person moves one away. |
| A tile without a place beside tiles with places | It stands after the others. |
| A quarter-column overlap | It counts as an overlap: the other tile moves. |
| Arrow key at the edge | The tile stays; no step of Undo. |
| Arrow up or down where closing up would give the step back | The step goes on until it changes something, past the next tile. |
| Many tiles (40 in a tab) | All acts still answer at once. The next tile is refused in words. |
| Several tabs | Closing up touches only the tab of the tile. Hidden tiles take no room. |
| By touch, on a wide tablet | The same drag and handles with a finger; the page does not scroll while a chosen tile is dragged. |
| On a phone | One column; no handles. |
| By the keys | On a Free canvas the arrows move the chosen tile. In rows the old Studio did nothing and said nothing (a fault, see below). |
| The window is made narrow while editing | The tiles stand in one column; the places are untouched. |
| Undo after a drag | One step: the tile, all that moved, and the change from an order to places. |
| A new file with more rows makes a table tile higher | The tile grows with what it holds; those under it move down. |
| A reader without the right to edit | Sees no handles and cannot drag. |

## Known faults of the old Studio: do not copy
- **A tile made lower made its neighbours grow** by 144 points, and a wider one left an empty place (B8). Right: it alone changes, the ones beside it make room and close up, one Undo, and the new sizes stand after a reload.
- **A thing dragged into a row of figures landed with gaps on both sides** and the other figures dropped below (F199). Right: a place opens in the row, with no holes.
- **Arrow keys did nothing in rows and said nothing** (B14). Right: Left and Right move a tile one place earlier or later, Up and Down to the row above or below; on a free canvas one step, a larger one with Shift; what happened is said for a screen reader; one Undo a press.
- **Several tiles could not be chosen together** (B9, B10). Right: Shift and a press adds a tile, Ctrl+A chooses the tab's tiles; they are moved, coloured and deleted together; Same width, Same height and Fill the row stand in the panel.
- **A new tile landed out of sight at the foot, under the bar** (B6, mended). Right: it is brought into view.
- **A pasted tile landed at the foot** (F204). Right: beside the original.
- **On a phone the page became 3 points too wide** by one tool (F329). Right: nothing is ever wider than the page.
- **In a printed page tiles that stood side by side were stacked** (B76, mended). Right: paper shows the arrangement of the screen.

## For each card

### Card 087. A grid of tiles
Ifs and buts, proposed:
- A tile is moved, sized, added, deleted or hidden: the others close up by themselves, none changes its size, one Undo takes it all back (from the old Studio)
- A person wants a gap to stay: they choose Free canvas in the panel, where nothing closes up (from the old Studio)
- The window is under 1,000 wide: one column in reading order, small figures two or four in a row; the places come back on a wide window (from the old Studio)
- A tile is made lower than what it holds: it takes the rows it needs and says so (from the old Studio)
- The tab holds 40 tiles already: the next one is refused in words (from the old Studio)
- Alt is held while letting go: the tile lies over the others (from the old Studio)
- An own order for the phone, or tiles left out there: the owner took this off the list in the old Studio (not there: the owner decides)
- A heading with its tiles that moves and folds as one: also taken off the list (not there: the owner decides)

## Not found
- A limit for the rows of a whole dashboard: a tile's first row is kept up to 400; no sentence for a person was found.
- How a tile's height is chosen in rows on a narrow window: it is as high as what it holds.
- Zooming the grid while editing: the old Studio has none, on purpose, until placing at a zoom is right.
- The file the lot named (the dashboard's panel) holds only the panel's rows, not the rule of the grid.
