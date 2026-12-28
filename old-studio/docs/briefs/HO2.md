# HO2: folders on every list of the home, each list showing its own (observation 496, a quick fix)

First `docs/briefs/S17-WORKER.md`, then observation 496 in docs/observations.md. Decisions 5950 to 5954. Released: "Perform this as a quick bug fix." It replaces DA3b1's rule that a data source is filed in no folder (the line in `data-page.md` goes to `tests/rules/retired.txt`).

1. **Data sources gets folders**, by the one folder code of the home, nothing beside it: New folder, a tile dragged onto a folder, Move to a folder in its three dots, open (its path above, Back), rename where it stands, colour, delete with Undo (what is inside stays, in no folder). In List, Small tiles and Big tiles; on a phone.
2. **Each list shows its own folders alone**: a folder shows under a kind when it holds a thing of that kind, or was made under that kind and is still empty; opened there it shows that kind's things. A folder of before with presentations and dashboards in it shows under both; nothing is moved, nothing is lost. A folder inside another by the
   same rule: the outer shows when the inner does. All shows the folders of what All lists. Its count and its line say what the open list sees ("3 dashboards").
3. **Kept**: a folder keeps the kind it was made under as one short value, cleaned by the workspace's rule and the store's; a folder without it is one of before. A data source is filed by its own key; a source taken away leaves its folder too. Two devices join as today (`docs/workspace-contract.md`).
4. Pinned stays as it is. Search finds as today, whatever folder is open.

**Checks**: `tools/check-workspace.mjs` (made under a kind, empty, mixed, nested, an old document, two devices), the walk's folder blocks and "the Data Factory on the home", a block of its own on both pages, with a true reload after each act; 1440, 1024, 390, light, dark, three languages; the Help's entry on folders.
**Meets**: FX29 in `templates/views/home.js` (the small bars), the data build in `templates/sources.js` (`menu`: one line, I ask it). Few lines there. The page's weight before the first screen: none to speak of.
