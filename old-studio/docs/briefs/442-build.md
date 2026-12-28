# 442 build document · The show's corner keys off the slide on a tablet

Worker for observation 442 of section 17 (part 9), on `claude/s17-OB442`. Coordinator: `session_01Axkzwa9QKeJzBVSHkBQuX4`.
Decisions 5100 to 5109 (5100 to 5102 used).

## The owner's words (21 December 2026)
Chosen **"Off the slide"** (with 443, "Off the slide, pager up"): while presenting on a tablet the slides' list and Home keys stand in
the screen's corner beside the slide, never on it (as on a phone).

## What was found
`placeNav` (`templates/present/mode.js`) laid `.pz-nav` on the slide's title band; only at 640 and narrower did a stylesheet rule move it
to the screen's corner (step PHN5). A tablet (`PORTAL.phoneNav`, wider than 640) kept it on the slide: measured at 1024 by 1366, 1366 by
1024 and 820 by 1180, the keys stood inside the slide.

## What changed
- `templates/shell.css`: the corner rule of `.pz-nav` stands under `PORTAL.phoneNav`'s own query (a phone, or a touch screen to 1366).
- `templates/present/mode.js`: `navCorner()`; `placeNav` lays no place of its own there.
- `templates/present/pages.js`: `fitOf()`, the slide's one fit, asked by `placeStage` and `frame`; where neither the band above the slide
  nor the one beside it holds the keys, the slide is made just small enough (the band that costs it less).
- `templates/present/map.js`: `mpStage` asks `fitOf`, so the endless canvas lands where the slide stands.
- Decisions 5100 to 5102: `docs/reference/present.md`, "The show's corner keys on a tablet"; the rule in `.claude/rules/present.md`.
- Walk block "Observation 442" in `tools/check-served.js`.

## Left
- The Organization block's check "slide list: every page of the portal has a tick box…" fails on main too (counts of the test company).
- `docs/adr/index.md` has no row for 5100 to 5109 (left to the coordinator, so the six workers' rows do not conflict).
