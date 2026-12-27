# SC-load · The load test's scripts and the copy's steps: working document

Step SC-load of section 17.2, branch `claude/s17-SC-load` from `origin/main` c2ac2dfd (after #429). Brief `docs/briefs/SC-load.md` on
the shared branch. Decisions **4700 to 4719**. Read this again at the start of each stretch of work.

## The owner's words
- 19 December 2026, part 7: "As I said, I am targeting more than 100,000 users. Will it handle that?"
- Observation 340: the load test runs "Once at the end", on a **copy** of the app, never the live one.
- Part 8 (the coordinator, the owner away): "SEC2 minus the switch", "Load-test scripts", "Fix known walk failures".

## Where things are
- The plan: `docs/history/scale-review.md` section 4 (six scenarios, the pass marks) and section 1 (the rates); scenario 6 in detail:
  `tools/load/roles.md` (SC-sign).
- The store: `functions/api/store.js` (`onRequest`, `who`, `roleOf`); its objects: `objects/rules.js` (`run`); the assistant:
  `functions/api/assist.js` (`meter`, `ASSIST_PER_DAY`). The stand-ins they are proved on: `tools/check-store.mjs`, `tools/check-objects.mjs`.
- The copy: `python3 -m engine host <settings.json>` (SC-co, `engine/host.py`), the steps it writes in `HOST-STEPS.md`.

## What is built (this step)
- `tools/load/run.mjs`: one runner, scenarios 1 to 6. `--dry` runs every call in this process against the stand-in host
  (`tools/load/standin.mjs`: the store and the assistant themselves, on a stand-in of the host's key-value store that holds the
  one-write-a-second-per-key limit, a stand-in of the per-object store, a stand-in sign-in that signs tokens, a stand-in provider).
  Without `--dry` it needs `--copy https://<the copy's address>` and refuses, in words and before any call, the live address (the
  company's settings `address`, the report's link, the main company's project names).
- `docs/load-test.md`: the copy's steps for the owner, where to run the scripts, what each number means.
- `tests/test_load.py`: the dry mode passes its marks (scaled down) and the live address is refused.

## Not built (and why)
- The assistant's stand-in **at the copy** (a setting of the copy that points the assistant at a stand-in provider): not built; the
  live scenario 5 refuses in words until it is (decision 4705). The company budget a day (SC-ai) is not built: its mark is skipped in words.
- Nothing is run against any host (the brief).

## Order of work and progress
- [x] This note
- [x] `tools/load/standin.mjs` and `tools/load/run.mjs`, scenarios 1 to 6, dry (`tools/load/phones.mjs` for scenario 4's browsers)
- [x] the refusal of the live address (`tools/load/guard.mjs`)
- [x] `tests/test_load.py`
- [x] `docs/load-test.md`; rules (`.claude/rules/checks.md`, `docs/reference/checks.md`); `tests/help_steps.json`; decisions
- [ ] light checks, merge `origin/main`, report

## Decisions (4700 to 4719)
- **4700** One runner with a scenario argument, Node with no new package (the load tool of section 4 stays optional: the runner is
  what is proved here; the same scenarios may later be written for another tool).
- **4701** The dry mode calls the store's and the assistant's own `onRequest` in this process, never a socket: what is proved is the
  script's counting and the rules' answers, not the host's speed. Its times are this computer's, not the host's.
- **4702** The stand-in key-value store holds the host's published limit (one write a second to one key; a second write within the
  second throws "429 Too Many Requests", which the host's function turns into a 500), and reads and writes take a little time, so the
  read-then-write race of the one key shows as lost saves (risk 2 of the review), as it would at the host.
- **4703** The live address is refused before anything is sent: the copy's address must be https, must not be the company's settings
  `address` (portal.config.json), the report's `link` (report.json), nor any of the main company's host names as `engine host` makes
  them (project, store, objects, files, sign-in); the main names are read from those files, never typed in the scripts.
- **4704** Secrets for the copy (its service tokens) are read only from environment variables by name, never a flag, never printed.
- **4705** Scenario 5 at a copy needs the assistant's stand-in at the copy, not built: refused in words; dry it runs.
- **4706** A fresh stand-in host for each scenario, one key pair for all (the functions keep the sign-in's keys an hour, as at the host);
  the store is read once before a scenario is measured (a copy's store is carried in from the one key at its first call).
- **4707** Action ids of fixed width (`<prefix><8 base-36 digits>`): two numbers never make one id.
- **4708** A lost save is an action answered 200 and not in the store when read back (60 s later at the copy; at once dry); the objects
  are read back page by page with `before`.
- **4709** Scenario 6 at the copy needs tokens the copy's sign-in signed for test addresses (a service token names no person, and the
  store answers such a token 401); how to sign 100,000 is the owner's choice, not built (`docs/load-test.md` section 4).
- **4710** Found dry: the assistant's meter is a read then a write, so one person's 31 questions at once are all answered with the limit
  at 30 (the same on the one key and the objects). Reported, not changed here (SC-ai's counter).
- **4711** Found dry: on a fresh object store the first concurrent calls each write the key `objects-seeded` (`seedOnce`), and those past
  one a second are refused (500); after one read it holds. Reported, not changed here.
- **4712** Found by reading: paging the actions back with `before` (a time) skips an action whose change time equals, to the millisecond,
  the last one of the page before. The runner gives each action its own time. Reported, not changed here.
- **4713** The phone of scenario 4 is named by its sizes (393 by 851 points, touch, a processor four times slower), never a maker's model.

