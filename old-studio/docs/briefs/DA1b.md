# DA1b: the profile in Bring your figures, and the suggestion's shape (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **A short session.** DA1a is merged:
`templates/profile.js` (`PORTAL.profile`: `of`, `quality`, `say`, `line`, `shape`, `empty`) and `tools/check-profile.mjs` exist, with
`line`'s words in French and Spanish already in `WORDS`; read them first (the table it takes is the reader's result as it is: no
adapter is needed for `st.got.data`; the profile is asked through the ledger's `once`, by the identity of the rows; decisions from
9008 on), then `CLAUDE.md`, the rule files `.claude/rules/data.md`, `ingest.md`, `everywhere.md`, `checks.md`, `languages.md`,
`docs/briefs/DA.md` (the step DA1 and the three sections above the steps), and the mock `docs/briefs/mocks/data-journey.html`,
moment 3. This file wins over the group brief. What DA1a's worker reported that you must know is in `docs/handoff-data.md`, "Steps
built", DA1a.

## What the owner sees after DA1b

**Bring your figures** (the window after a file is chosen from New, or a file is dropped; `brOpen` in
`templates/shell/documents.js`): each column's line says **one fact from the profile**, beside its sample (the mock, moment 3: "unique
on every row", "212 empty · 14 values", "0 to 22,480", "3 below 0"). The rest of the window is as today: the kinds' rail, the
filter's switch, the search, the facts at the top. No row of Admin Control (the owner's rule: data core).

## What to build

- **The fact on each column's line** (`documents.js`, the list `.br-cols`, about lines 706 to 722): one `small` with
  `PORTAL.profile.line(...)` of that column, worked out from the result the reader already gave (`st.got.data`; the profile is asked
  once per read, when the list is drawn, never while a kind is being switched before the new read is in). A column left out ("off")
  has no fact. At 390 px the line stays readable (the fact under the sample, or the sample gives way: look at it). Not in the Column
  kinds window (`pgKinds`), which a later step (DA4) turns into a step.
- **The suggestion's shape from the profile**: find who makes the `shape` handed to `PORTAL.register.suggest` today
  (`templates/ideas.js`, `templates/phrase.js` and their callers) and let it come from `PORTAL.profile.shape`, with the same answers
  as today (prove it: the same suggestions before and after on Brenvo's files, in `tools/check-profile.mjs` or the walkthrough).
  Where the place has no table at hand and reads a page's description instead, leave it and say so.
- **Help** (`templates/help/manual.json`): Bring your figures' entry says the fact. **Words** in French and Spanish. **Rules**: the
  area `data`'s two files gain the line (the fact comes from the one profile).

## Shared files you touch, and how

`templates/shell/documents.js` (the column's line only), `templates/ideas.js` or `templates/phrase.js` (the shape's maker only),
`templates/help/manual.json`, `templates/shell/languages.js`, a stylesheet's new block if needed. Small changes; say each in your
report.

## Checks

The unit tests (in the background, once); `python3 tools/tokens.py --check`; `node tools/check-profile.mjs`, `check-bringin.mjs`,
`check-register.mjs`, `check-help.mjs`, `make-guide.mjs --check`; **its own walkthrough block** "The profile in Bring your figures
(plan step DA1b ...)" in `tools/check-served.js` (brings `sample/brenvo/files/sales-orders.xlsx` in through the page's own Bring in,
as a person does: a fact on every column's line, equal to what `PORTAL.profile.line` answers; none on a column left out; the
suggestions as before); rerun unchanged: **"Bring your figures"** and **"Your data sources"**. Screenshots of the window in light,
dark and at 390 px.

## Done when

Each column's line says its fact from the one profile; the window opens as fast as before on Sales (say the times); the guards pass;
a fresh build equals `site/`; the pull request is ready, with `main` merged in.
