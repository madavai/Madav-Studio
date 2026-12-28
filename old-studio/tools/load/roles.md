# The load test's scenario 6: roles by group (prepared by step SC-sign, not run)

The scale review (`docs/history/scale-review.md`, section 4) lists six scenarios, run once at the end of 17.2 (observation 340:
"Once at the end"), on a **copy** of the app (its own host project, store and sign-in application), never the live one. This is
scenario 6, written so that the load test's step only runs it.

## What it needs on the copy
- The copy's company settings with `signin` (two groups: an editors' group and a readers' group; `docs/access.md`).
- The copy's two sign-in settings of PF0 set (the token verified).
- **Service tokens** of the copy's sign-in application for the load machines (they take no person's seat), one in the editors'
  group and one in the readers' group, each with the groups' claim; or a stand-in sign-in on the copy that signs tokens with
  100,000 test addresses (`load-<n>@example.com`), each in one of the two groups (1 in 20 an editor).

## What it runs
1. **The question**: 100,000 distinct test people ask `GET /api/store?who=1` once each over 10 minutes (about 170 a second, the
   peak of section 1). Each answer's `role` must be the one its group gives.
2. **The saves**: 2,000 of them (1,000 editors, 1,000 readers) each `POST /api/store` one action at once. Every editor's save
   answers 200 and is read back after 60 seconds; every reader's answers 403 with its sentence and is never read back.
3. **A token with no known group**: 100 requests with a group the settings do not name: every save 403, every `?who=1` "viewer".
4. **Size**: `site/roles.json` stays the same few hundred bytes whatever the number of people (the groups, never a list), and the
   page's block `ro-data` is `{"by":"groups","on":true}`.

## Pass marks (section 4)
- `?who=1` p95 under 300 ms, p99 under 1 s; errors under 0.1%.
- Zero editor's saves lost; zero reader's saves kept.
- No address and no token in any log of the copy.

## Where the calls are checked today
`tools/check-store.mjs`, the part "roles by the company's directory groups", runs the same rule against a stand-in store on
this computer (one editor, one reader, a token with no known group, the fallback to the lists, `?who=1`).
