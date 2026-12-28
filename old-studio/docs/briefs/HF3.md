# HF3: the row of names of a file (F337, F338), begun anew

Written by the coordinator, 25 December 2026, after the fourth review. Pull request #1198, branch `claude/da-hf3`, head 619ec4bd. Decisions 9996 to 9998 (the step's own) and 10070 to 10072 (new, below).

## The two faults, in plain words
- **F337**: a file whose row of names has one empty name (`Shop,,Sales`): the reader takes the first line of data for the names. A row is lost, and the total is short.
- **F338**: a file with a line one cell too long (`Miller, Ann,Bonn,5`, a comma inside a name): the reader takes that line for the names. Everything over it is lost.

## What was learned in four reviews (read them all: `gh api "repos/dtckit/dtckit/issues/1198/comments?per_page=100"`)
- Each round made the guess cleverer, and each round read other files worse than `main`: a group row over headings that hold figures (`Product,,Size / Fabric,38,40`), a word where a figure is missing (`A2,pending,35,`). By the last comparison, of 96,000 made files 5,355 are read better and 607 worse.
- **No rule can tell every file apart by its cells alone.** `Client,,Units / Ada,Rome,1 / Ben,Oslo,2` and `Price list,,Weight / Tea,Blend,100 g / Assam,Strong,3` have the same shape and want opposite answers. A list of known heading words never ends: 68 of 82 ordinary ones were missing.
- So the way changes. A wrong figure brought in is worse than an old one left, and worse still when nothing is said.

## What is built now
1. **The reader answers otherwise than `main` only where it is proven** (decision 10070). Proven means: read `main`'s way the file contradicts itself, and read the other way it does not, whatever the words are. A list of heading words is no proof and goes out of that decision. Where both readings hold, `main`'s reading stands.
2. **Where both readings hold, the person is asked, once, in the window that already says how the file was read** (decision 10071). One line, two choices, each with what it gives: "The names are in line 1: Client, Column 2, Units (3 rows)" and "The names are in line 2: Ada, Rome, 1 (2 rows)". The one in force is chosen; a press changes it and the figures at once, before anything is kept. No new window, no new control of its own: the rows and the choice are the panel's and the window's own (`PORTAL.panel.rows`), the words in three languages.
   - The reader hands the second reading over as values in its notes (which line), nothing more. The machinery for "this row is the headings, told" stands already: `map.head`, `PORTAL.sources.headRow`, `source.head` (decision 9760): use it, never a second one.
   - The choice is kept with the source: a newer file of the same shape is read the same way, without asking again.
   - A way in that shows no window (a folder, a drive, a drop that acts at once, the inbox): `main`'s reading stands, and the source's own page says the line with the same two choices.
3. **A line too long (F338)** is joined only where exactly one join makes it fit, the joined words stand as a name does in the other lines, and the line does not end in an empty cell; a word standing where a figure belongs (`pending`, `tbd`) is that cell's word, never part of the name (decision 10072). Otherwise `main`'s reading stands, and point 2 asks.
4. Whatever of 619ec4bd is not needed for 1 to 3 is taken out: conditions, lists, exceptions. The reader ends smaller than it is now.

## What good looks like
- `Shop,,Sales / North,a, / South,b,2 / East,c,4`: 3 rows, 6, without a question.
- `Client,,Units / Ada,Rome,1 / Ben,Oslo,2 / Cara,Bonn,4`: the window says how it was read and offers the other line; one press gives 3 rows and 7; after Save, a reload, a dashboard and a newer file it is still so.
- `Product,,Size / Fabric,38,40 / Red,3,4 / Blue,5,6`: 2 rows, 8 and 10, as today.
- `Miller, Ann,Bonn,5` in a list of Shop, Town, Sales: one row, 5. `A2,pending,35,`: A2 | pending | 35, as today.
- **Beside `main`, not one made file is read worse without the question being shown.** That is the check that holds the step (`tools/check-headrow.mjs`): over fixed seeds, every file where the head differs from `main` is right by the file's own making, and every file where both hold shows the two choices, the right one among them. Its families hold the reviewers' headings: unknown words, 0, decimals, per cents, money, units, years, days.

## How it is worked
- Read first: this page, the fourth review (8055792851) whole, `docs/briefs/dive/done.md`, `.claude/rules/ingest.md`, `.claude/rules/data-make.md` (9760).
- Say back in your first message to the coordinator, in at most ten lines: what "contradicts itself" means for you, as a short list of tests, before you build it.
- `main` first (HF7, CP1a and MP1 are in it; `tests/points.json`, `tests/help_steps.json` and `site/` meet, by value and built afresh).
- The presses F337 and F338 to all six ends, with the question in them; the ten things of `done.md`, point 11; the Help's entry; French and Spanish; a phone.
- The step's targeted checks while you build; the whole unit suite once, on the last head after the join. Split what is slow into parts side by side.
- Then the head to the coordinator; a reviewer who did not build it presses it.
