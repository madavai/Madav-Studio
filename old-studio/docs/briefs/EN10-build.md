# EN10: the record (section 17, part 11; brief `docs/briefs/EN10.md`; decisions 5655 to 5661)

## What a person sees
- **One drag everywhere.** Take a thing and a line between two things shows where it lands: above or below in a list, left or right among
  tiles. What is dragged follows as a faint copy; nothing makes way and nothing lights up. A folder's card still lights as a tile is held over it.
- **Alt and an arrow move it in every list**, again and again: what was chosen stays chosen. The small arrows are where they were.
- **What was moved is said** at the foot, with Undo beside it, in lists that said nothing before too (slides, folders, pages to present).
- **A finger**: a small grip drags at once; anything else once the finger has rested on it a moment. A finger that moves at once scrolls. Escape lets go.
- **One list of pages to present**: the window Present shows the presentations' section names, and has the pencil for names. The list while
  presenting is the same list.

## Every place, and what it keeps
| Place | Before: the mark, Alt and an arrow | Now | What else it does, all kept |
|---|---|---|---|
| A presentation's page of slides (the sorter) | a line; yes | the same | several chosen go together; a click opens; the three dots; Delete, Ctrl+D, C, V, A, Z |
| The charts proposed for a dashboard (the sorter) | a line; yes | the same | ticks, "First" in the three dots |
| The strip while editing: slides | a line; yes | the same | several together; first of a section when dropped on its heading |
| The strip: sections | a line; yes | the same; the line stands after the whole section when dropped on a slide | its slides go with it; fold, rename, its menu's Move up and Move down |
| The list of everything while editing (slide, dashboard, theme) | a line; yes | the same; said "Moved: ..." | among its own level or tab; the theme's own rows stay; eye, rename |
| The list of everything read (presentation, dashboard, Arrange Home Page, a downloaded dashboard) | the whole row lit; no | a line; yes | small arrows, eye, the window's Undo; among its own tab |
| The timeline of the steps (not in the audit) | the rows made way; an arrow alone | a line; an arrow alone or with Alt | Earlier, Later, In reading order |
| A dashboard's tiles in rows | the tile's edge lit; no | a line; yes, also with the tile chosen while editing | Earlier and Later in the three dots; its width dragged by its edge |
| A dashboard's tabs | a line; yes | the same | Main stays first; rename, Move left and right, Remove |
| The home's tiles while arranging | the others made way; yes | a line; yes | onto a folder's card; Your order |
| The home's pinned tiles | made way; yes | a line; yes | said "Your order" (nothing was said) |
| A tile onto a folder's card (not arranging) | the card lit | the same | the document is not opened; also in the three dots |
| Folders | made way; yes | a line; yes; said, with Undo (it had none) | |
| The front page's blocks, a tile's blocks, a block's figures (not in the audit) | made way; yes | a line; yes | small arrows of the blocks |
| The pages to present (window), the pages to download | a line; no | a line; yes; said, with Undo (it had none) | switches, all and none, Reset order, Start from this page |
| The list while presenting | a line; no | the same as the window's | goes to a page, at least one page stays on, Reset order |

Not lists, left: a tile put at a place on a free dashboard, things on a slide, guides, handles, dividers, sheets. In the table's files, left
alone and not looked into further: a column or a row of a table moved.

## The window Present and the show, side by side
The same maker (`pageList`): grip, switch, number, name, arrows; the sections named over their first slides; the pencil. The number wears the
show's small square in both. The Download window is the same list too and names the sections; it has no pencil, as before. A presentation's
heading can now be dragged as well as moved by its arrows.

## Calls for the owner to confirm
1. **A finger rests a moment before it drags** (built, recommended), but by a small grip it drags at once: so a list still scrolls.
2. **The Download window has no pencil** (built, recommended): it chooses what goes into a file; the owner's word named the window Present and the show.
3. **A presentation's heading can be dragged** (built): Alt and an arrow had to move it, the drag came with it.
4. **A tile of the home is no longer carried out of the page** by the mouse, for example onto the browser's tabs (Ctrl and a click opens it there, as before).

## Found on the way and mended
- **A slide dropped on a section's heading took the section away** (on main as well: the section started at the presentation's first slide and
  was dropped as a second one there). The shell is now told which slides were dropped (`opOrder(…, go)`), and the slide just above a heading
  can be dropped on it.
- In the window Present a section's name would have stood squeezed to nothing, as the show's did before FX4: its rows have their own height now.

## Where the code is
`templates/reorder.js` (new, `shell-reorder` in `templates/shell.html`; carried by a downloaded file, `engine/build/slice.py`); `templates/present/deck.js`
(`pageList`), `present/show.js`; the callers `sorter.js`, `eyelist.js`, `editor/screen.js` (`stripDrags`), `editor/gestures.js`, `editor/timeline.js`,
`views/home.js`, `views/lib/widgets/hand.js` (`hands`), `views/lib/widgets/kpi.js` (`tabStrip`); `editor/steps.js` (Alt with a tile chosen); `shell/decks.js`.
Gone: `frDrag`, `tlDrag`, `tlMove`, `secDropOn`, `flowMove`, `unitMove`, `unitHead`, `dragId`, `LIVE.tabDrag`, every `draggable`, and their styles.

**Lines changed in the data build's files**: none. **In the table's files**: none.

## The checks
On the branch with main merged in (EN2, TE1a2, TE1b and DC1 among it):
- **The step's own block** `// ---- EN10` (1440 light and dark, 1024 by touch in dark, 390 by touch in light): 60 of 60 on `.test/index.html` and on
  `site/index.html`; on main's page it fails at its first check. A finger is a real touch sent to the browser. One check more in the block of a
  downloaded dashboard (a row dragged in the file's own list).
- **The guard**: rule (b) fails on a second drag in a list (six older ones planted, each as it stood) and on a second maker of a page's row. No
  entry of the allow-list. `tools/check-reorder.mjs` (5), run by `tests/test_reorder.py`.
- **The neighbours' blocks**, each alone, before EN2 came in: the 84 that name a list (what failed is mended or listed below); after it the 25 nearest again on the test page (24 pass)
  and the 31 of the app's short list on `site/index.html` (all pass). Two hold many blocks in one and run ten minutes each: "a downloaded
  HTML presentation" passes to its end (101); "Under the pointer" was run to its end in parts, after a slip of this step it showed was mended.
  One check brought to the step: U1 faked the browser's own drag of a tab; it drags by the mouse now.
- **Failing on main as well, not of this step**: RN1c on a phone; "A table's formulas", its last check, now and then when the machine is busy
  (seen on main's page too: one run of two side by side); `tests.test_budgets` (`dash.addBlock`: `cube0` and `sums` 18 over 16).
- **The unit suite**, once on the merged code: 685 tests, two failing: the budget above, and `tests.test_inplace`, which looked for the naming in
  `present/show.js` (it is in the shared list now): mended, passes.
- **The page before the first screen**: 6,527.9 KB against main's 6,528.5 when built on the same main; the step takes away more than it brings.
- Screens looked at beside the mocks, light, dark and at 390.
- **After EN6 (one window) came in**: the pages to present stand in the one window, the pencil among its head's keys; on a phone the pencil
  stands beside the line under the title, because five keys in one row covered the title (checked in the step's block at 390). EN10 60 of 60, EN6 25 of 25.

## Not done
- Not tried on a real tablet or phone: a finger's rest and the browser's own menu there were tried in the browser's touch emulation alone.
- The message's Undo is a press outside a window: it shuts the window Present as it takes the move back (the rule of observation 457, unchanged).
- The rows of the show's options (EN8).
