---
name: swap-in-data
description: Take the owner's fictional data, prepared in the session "Fictional data with the owner" on the branch claude/fictional-data, into the app in place of the first company's real data (restructuring steps RS5 second half and RS6). Use when that session reports the owner approved the data; never before, and never with data the owner did not approve.
---

# Swap the owner's fictional data into the app

**Done by step NV1 (20 December 2026, decision 4910)**: the fictional company, renamed Brenvo, is in (`sample/brenvo/`,
`tools/make-example.py`) and the first company's real data is out; the built-in pages are off the app and walked on the made-up test
company (`.test/`). A later refresh of the example runs the fictional company's scripts and `tools/make-example.py`, not this skill.

The owner (13 December 2026, observations 103 to 107): the app is to show fictional data, "so that users can visualize what this
application is capable of doing"; "I will create and give you data later"; the session preparing it "will coordinate with you
once the data is ready, so that you can take it forward on uploading it to application". A full copy of the real data is kept in
the private repository `madavai/DTC-kit` (commit c573ff8): nothing real is lost by the swap.

## Read first: the shape changed (13 December 2026, the data session's "Observation F1" on its branch)

The owner does not bring files of the first company's shapes: the owner chose a made-up premium electric-bicycle maker (2026 by
quarter against 2025) and asked for "multiple presentations and multiple dashboards that kind of cover all chart capabilities",
made only with what a user of the studio can do. Its requirement is `sample/fictional/requirement.md` on `claude/fictional-data`:
eight line-level files of the company's own shapes (about 210,000 rows), read as pages from files (Bring your figures), not by
the engine's fixed readers. What the built-in pages (Chargeback, People, Projects, Ops KPIs, Organization) show is asked of the
owner by that session (the made-up company of `tools/make-sample.py`, a second set shaped from the bicycle maker, or empty).
**So when the hand-over comes, read the session's README and the owner's answer first, and plan the swap with the owner on that
basis**: steps 3 to 6 below hold whatever the shape; steps 1 and 2 follow what was actually approved. Two gaps the data session
found, to be planned (not built without the owner): a page from a file cannot be drawn as a map (the map form needs a grouping
keyed `country`; a file's groupings are `d0`, `d1`…), and nothing yet carries a ready-made page from a file or a finished
presentation into a user's first open (the owner: "Decide later").

## What arrives (as first planned)

The data session messages the coordinator with: the branch `claude/fictional-data`, the folder `sample/fictional/`, the list of
files and what the owner approved. Expect, each optional where the owner said so: the chargeback lines, the people roster, the
project plan, the change requests, the tickets, the Organization pages' texts (one file per page, the shapes of
`data/*.json`, see `docs/data-contract.md`), a company settings file (name, short name, colours, currency, words of the trade,
`sample/sample.config.json`'s shape), a logo, people's photographs or none (the app shows initials).

## Steps (one worker session, Opus; the coordinator checks and merges)

1. **Check before taking anything**: every file read by the app's own readers (`python3 -m engine ingest <kind> <file>` into a
   scratch folder); no real company, person, logo or product name (`tests/test_names.py`, `tests/test_oldnames.py`); a build
   with them in a scratch copy draws every page. Anything wrong goes back to the data session in plain words, never fixed here
   by guessing.
2. **Swap, in one pull request**: the fictional files into `inbox/<kind>/` and through `python3 -m engine inbox`, so `data/` is
   built by the usual readers; the Organization pages' texts into `data/`; `sources/` emptied of the real files (the real export,
   the leadership deck) and given the fictional export where a check needs one; `assets/people/` replaced by the fictional
   photographs or emptied; `assets/template/` and `assets/brand/` of the first company removed; `sample/sample.config.json` made
   the fictional company's; `site/chargeback-detail.html` and `site/snapshots/` of the real data removed.
3. **The nightly refresh stops reading real files**: `.github/workflows/refresh-data.yml` no longer checks out the real data
   repository (`DTCKit/OpsData`); it reads this repository's `inbox/` only, so a night cannot put real data back.
4. **The checks follow the new data**: the tests and walkthrough checks tied to the real data (the sample file named in
   `tests/messy.py`, `tests/test_portal.py`, `tools/check-served.js`; the leader photos, benchmark titles, typed titles and paged
   lists RS5 listed in its report) are brought to the fictional data, each said in the report; the entries of
   `tests/oldnames_allowed.json` with the reason "sample" are removed where the files they allowed are gone.
5. **Build, unit tests, then one full walk** (the skill full-walk: who runs it, by role), fix what it finds, **republish the shared link** (the
   skill publish; a worker leaves both to its coordinator), and update part 3 of `docs/plan-restructure.md` (RS5 and RS6 done).
6. **Tell the owner** (a worker: its coordinator) in plain words what changed in the app, and that the real data is in `madavai/DTC-kit`.

## Known and said
The git history of this repository still holds the real data; while the repository is private that is left as it is (the plan's
advice). The move to `madavai/madav-studio` (RS8) is separate and does not depend on this.
