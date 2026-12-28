# EVERYDAY: the small steps of rounds 2 and 3 on dashboards and slides

Written 27 December 2026 by the twenty-first coordinator (look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observations 582, 587) and his yes to the new sequence (597, 598). Your message names your one step below. You are its **worker** (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/ALONE.md` (its first part first) and `REVIEW.md`; your points in `tests/points.json`; `docs/history/check-points-1-2026-12-26.md` where it names them; the rule file of each area you touch, and the part of its reference file you change.

**None of these starts before every step of round 1, "Wrong results", is in (the owner, 28 December 2026, observation 609).**

## The steps

### W-Daily-P: slides, every day (P1 with F195, P56 with F192, P76). Decisions 6157 to 6159. Branch `claude/step-w-daily-p`
1. **F195**: New, New presentation, Blank, Create: it opens for reading and typed words go nowhere (`templates/shell/templates.js`, `make`). Done when it opens in Edit with the caret in the first slide's title, and what is typed stands there after Done and a reload. Every other way a presentation is made (from a template, from a file, a copy) opens as on `main`, unless it is a blank one too.
2. **F192**: the colour dropper leaves the window and its dark veil over the slide, so white is picked as grey (`templates/shell/head.js`). Done when window and veil are gone while one picks and back, with the colour in it, after the pick or Escape; everywhere the one colour window opens (slide, dashboard, theme, data). A browser without a dropper shows what it shows on `main`.
3. **P76**: Present offers "From the start" and "From this slide", on the presentation's page and while editing; F5 and Shift+F5 do the same there alone (recommended, to review: elsewhere F5 loads the page again as ever; Ctrl+R does so everywhere). The first press starts it, Escape comes back to the slide last shown. What is typed and not yet kept is kept first.

### L-Words: words in a diagram, and stickers (P66 with F188, B62 with F198). Decisions 6160 to 6162. Branch `claude/step-l-words`
1. **F188 (lost work)**: Process chain, a double click on part 2, a word typed: it lands in part 1 and the other parts lose theirs (`templates/editor/typing.js`, `templates/canvas/ownforms.js`: read, not proven). Done when the words stand in the part double-clicked and no other part changes, for every ready diagram there is, count them all: after Tab, Enter, Escape, Undo and Redo, a part added or taken out, the diagram made wider, a copy, Done and a reload, the show, the downloaded page. A ready diagram is placed in free room where there is some, as other things are, and its drawing stays in its card.
2. **F198 (lost work)**: while reading a dashboard, "+ Sticker" on a tile or its chart's form changed: gone after a reload or Edit, unsaid; a note stays (`templates/views/lib/widgets/`). Done when what is changed there is kept as the note is (recommended, to review), or, where a reader may not change the page, the control says so before it is used. Say in your first message which of a tile's controls while reading are kept today and which are not.

**What its first worker had found when it was stopped (28 December, 05:51 UTC, `main` 128bd1b; nothing built)**, for the next one:
- F188 is confirmed: "Build" typed in part 2 gives "1Build" in part 1, parts 2 to 4 are empty. Its rule: a double click types in the part under the pointer, and only that part's line changes; a part that still shows its own number is chosen whole, so the first letter replaces it; Enter and Escape end the typing, Tab goes to the next part; all 13 ready diagrams, on a slide and on a dashboard tile. The answer: 1 / Build / 3 / 4. Placing: shapes count as taken room too (`main` skips them).
- F198, today while reading (read, not pressed). Kept: a note, a built-in tile's form, an idea applied. Not kept: + Sticker and its peel; on a chart of one's own its form, Measure, By, Back to the chart as designed; a living block's kind; filters, From and To, Stands apart, Leave this out, the two sides compared, a pivot's boxes. Its rule: what changes the chart itself is kept as a note is, with Undo; what only narrows the view stays the visit's (decision 10067). Its question: are Measure and By kept too? It says yes; the walk's U5 check "read, a change in the head ... is not kept" then goes red.
- Its lines: typing.js (typeStart, bindType, caretAt, onType, onTypeKey, typeEnd, grow), ownforms.js (rooms), shapeart.js, insert.js (freeAt, addAt), markmenu.js (headSet), heads.js, window.js.

### W-Daily-B1: resize a tile (B8). Decisions 10268 and 10269. Branch `claude/step-w-daily-b1`
Eight handles. Today wider leaves an empty place in the row, and shorter leaves the tile and grows its neighbours. Done when a tile gets wider, narrower, higher or lower by its edges and it alone changes; those beside it make room and close up, none grows by itself, no gap stays; the sizes stand after a reload, on a phone in one column; Undo is one step back. A tile that cannot be lower than what it holds stops there and says why on hover. Dashboards kept by `main` open to the pixel as before.

### W-Daily-B2: the rest, last year, 24 months (B28 with F200, B48 with F201, F207). Decisions 10270 to 10272. Branch `claude/step-w-daily-b2`
1. **F200**: the ten largest with the rest: "All others" stands on a second page ("1 to 10 of 11"), in the presentation file too. Done when it is the last bar, in sight, on a tile, a slide, the downloaded page and the file; a list longer than the page still turns pages.
2. **F201**: a figure with its trend, "+ Sticker", Against last year: nothing happens. Done when it works, or is greyed with the reason; a chart turned into a change says in its title what it shows, a title typed by hand stays.
3. **F207**: the names of 24 months under columns are cut to "Ma", "Ju". Done when fewer names stand, each whole, also in Edit, on a small tile, on a slide, in the downloaded page, in French and Spanish.
It meets R-Filter-3 (`widgets/lines.js`, `kpi.js`) and starts once that is on `main`.

### L-Table: typing in a table on a dashboard (F89, F91, F279). Decisions 10273 to 10275. Branch `claude/step-l-table`
1. **F89 (lost work)**: a long formula in the last row, the next click writes one row too high and overwrites the heading. Done when what is pressed is what is written in.
2. **F91 (lost work)**: a column's bar pressed while a formula is typed ends the formula and the next letters overwrite the heading. Done when the column's name goes into the formula, as in a source's sheet, on a slide and a dashboard.
3. **F279 (lost work)**: a table taller than its tile, in Edit: the frame stands half a row too low, what is typed in the last row can be lost. Done when the frame stands on its cell and nothing typed is lost.
It meets R-Twice and R-Form-2 (`cells.js`, `sheetface.js`) and starts once these are on `main`.

## How you work
- **Press each point first, on `main`.** What is right by now gets its press and nothing else.
- First message, at most ten lines: the rule you will build in one sentence a point, the answers worked out beforehand, which functions you take, what is unclear. Then carry on with what waits for no answer. A choice that is the owner's: the recommended answer is built and named.
- From `main` alone, on your own branch; a draft pull request from the first push, with "Where this stands". No other decision number than yours.
- **One rule, not one place**: go through every way that leads to the same thing (each ready diagram, each door that makes a presentation, each edge of a tile) and put the list into the pull request. Lost work and a wrong figure are proved by a check that counts the ways through, about a minute, red on `main`.
- Outside your points nothing changes: hold what stood before beside `main`. A fault outside the step is named to the coordinator in one line and left alone; no new point.
- **An older check is never changed by you**: name it under a heading of its own, its reviewer decides.
- Before "ready": the newest `main` taken in; a fresh build equal to `site/`; each point's press kept in `tests/points.json`, red on `main`; the ten things of `done.md`, point 11, answered in the pull request; the targeted checks alone, side by side (never the whole suite, every point or the full walk: the reviewer's one run); the rule in full in its reference file and in one line in its rule file; Help in three languages where a person can do or see something new.
- Everything new on the screen is Madav's own, in the house theme: light, dark, a phone at 390, English, French, Spanish.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names. At most ten lines, what is broken, unfinished or not checked first. Then end your turn.
