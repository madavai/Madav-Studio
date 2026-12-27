# DH3: a data source whose chart stands on a slide is in use (a small fix; the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Found by DC1's worker. Decision
9299. Branch `claude/da-dh3`. Read `AGENTS.md` (worker), `docs/briefs/DA.md`, `.claude/rules/data-page.md`, `.claude/rules/data.md`.

## What is wrong

`pgFar(id)` in `templates/shell/documents.js` counts the charts of a data source shown elsewhere by searching the kept text of
`portal.widgets…` and `portal.slides…`. A slide's own objects are kept in `portal.canvas` (`CV_KEY` in `templates/shell/slides.js`)
since the canvas. So a source whose only chart stands on a slide reads "Draft", and its rows can be edited freely although a slide
draws on it: against the owner's word (22 December, D-18: edited freely until something draws on it).

## What to build

1. **One answer to "what else draws on this source"**: slides (canvas charts and tables linked to it), dashboards' cards and
   anything else kept that names it. DC1's card says where a column is used and walks the same places: one rule, asked by both,
   never a second search. Read what is kept as values (the documents' own cleaned records), not as text; say if a place can only be
   read as text and why.
2. **Fast**: nothing is searched at a scroll or a key; asked once as the page or the list is drawn, and again after a change.
3. **What was read as Draft becomes "in use" by itself**, with the sentence that exists; nothing else changes on the page.

## Checks

A check that fails without the fix (a source with one chart, on a slide only: in use, the Edit button greyed with its reason; the
slide's chart removed: Draft again), in the unit or Node checks and one line of the walk; a table on a slide linked to the source
likewise. Tokens, `check-sources`, `check-core`, the unit tests, the walk's blocks DA4c1, DC1, DH1; a picture of the page before and
after. `beforeAppKB` stays under 6,600.

## Done when

The pull request from `claude/da-dh3` is open, ready, mergeable, the rule in one line in the rule file it belongs to and in its
reference, and reported to the coordinator. Do not merge.
