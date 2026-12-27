# SC-sign build: roles from the company's directory groups; the page gets its own role only (section 17.2)

Brief: `docs/briefs/SC-sign.md` (on the coordinator's branch). Branch `claude/s17-SC-sign` from `origin/main` after #415.
Decisions 4640 to 4659.

## The owner's words
Observation 340: **sign-in** "Directory groups" (today's sign-in driven by the company's directory groups, a seat contract from the host).
The scale review, section 2.7 and decision 4543: roles come from the company's directory groups in the signed token; `roles.json` and
`access.json` stay for small companies.

## Where things are
- `engine/company.py`: the company's settings; the new key `signin` (`signin()`), cleaned by one rule.
- `engine/access.py`: the job that writes the sign-in's policy. With `signin` set it writes group rules, never addresses.
- `engine/build/roles.py`: what the page holds (`data()`, block `ro-data`) and what is served beside it for the store (`served()`,
  `site/roles.json`).
- `functions/api/store.js`: `who` (the verified token) gives the token's groups too; `roleOf` the one rule of a role; `?who=1` the page's
  question; `maySave` asks `roleOf`.
- `templates/shell/shared.js`: the page's role (`who`), asked of `/api/store?who=1` when groups are set.
- `tools/check-store.mjs`, `tests/test_access.py`, `tests/test_roles.py`, `tests/test_company.py`: the checks.
- `docs/access.md`, `docs/company-settings.md`, `docs/briefs/SEC-build.md` (the HOST list): the owner's steps.

## The setting (agreed name for SC-co: `signin` in the company's settings)
```json
"signin": { "groups": [ { "name": "studio-editors", "role": "editor" },
                        { "name": "studio-readers", "role": "viewer" } ],
            "claim": "groups", "kind": "oidc" }
```
- `groups`: one to three, each a group's name as the company's directory names it and a role (`editor` or `viewer`); at least one editor;
  a name twice refused. A third group is any third name the company wants (for example a second team of editors).
- `claim`: the name of the token's claim that lists a person's groups (letters, digits, `_`, `-`, `.`, `:`, `/`); `groups` when left out.
- `kind`: how the sign-in's policy names a group: `oidc` (a claim of the directory's sign-in) or `saml` (an attribute); `oidc` when left out.
- Left out, or with no editor's group: no groups, everything exactly as today (decision 4640).

## Decisions
- **4640** No `signin`, or a `signin` that the rule refuses: everything as today (the lists of `roles.json` and `access.json`). A refused
  `signin` fails the build in words (a company that meant groups must not fall back to lists silently).
- **4641** The setting names groups and roles only; the identity provider's id is a host id like the application's and the policy's: one
  more repository variable, `CF_ACCESS_IDP_ID`, asked only when groups are set.
- **4642** With groups the policy's single-email include rules and its rules of this claim and identity provider are replaced by one rule
  a group; every other rule is kept and said, as today. A policy left with no editors' group is never written.
- **4643** With groups `access.json` and `roles.json` are not read; `--apply` sets the policy and writes nothing in the repository.
- **4644** What the store reads beside the page (`site/roles.json`) with groups: `{ "by": "groups", "claim", "groups": { <SHA-256 of
  the group's name, lower case>: role } }`: never a group's name or an address in clear, as the lists before.
- **4645** The page's block `ro-data` with groups holds `{ "on": true, "by": "groups" }`: no list, no group, no claim.
- **4646** The role from the token: the verified token's claim (`claim`, at the top or under `custom`), each entry a text or an object
  with `name` (or `id`); a person in several groups is an editor if any of them is. A token with no known group is a viewer (reads,
  never saves). One rule, `roleOf`, for a save and for the page's question.
- **4647** Groups need the verified token (PF0's two settings): with groups set and the two settings not set, every save is refused
  (503, in words) and the page is told "viewer"; reads are answered. Nobody is taken for an editor by a header.
- **4648** The page asks `/api/store?who=1` (answered before the store's binding is looked at, no read of the store): `{ ok, you, role,
  by }`. The store's other answers are unchanged (a role there would cost a read of `roles.json` on every call; nobody needs it).
- **4649** The page starts as a viewer when groups are set (the store is the lock; the page only shows tools), and takes the role the
  store answers within the same 1.2 seconds as today's sign-in question; the offline copy's owner is told by `you` (`signedAs`).
- **4650** Without groups the page and the store behave byte for byte as today (`roles.json`'s lists, `get-identity`).
- **4651** No row of the core table: roles are the store's lock, not a capability of a surface; Admin Control must never switch a lock off.
- **4652** Nothing new shows in the app (the same tools hidden for a viewer, the same refusal sentences in three languages), so no Help entry.
- **4654** The page shows an answer that comes after the 1.2 seconds' wait when it comes (`whoLate`), so a slow store never leaves
  an editor with a viewer's tools.
- **4655** A page built by `--company` with groups needs `roles.served()` written beside it as `roles.json` for its store; that is
  SC-co's script's to write (its folder), told to the coordinator. Without it the store refuses saves in words (503), never lets one
  through.
- **4653** The load test's scenario 6 is prepared as `tools/load/roles.md` (what it runs, its pass marks), not run (observation 340:
  "Once at the end").

## What is built (progress)
- [x] 1. `signin` in the company's settings (`engine/company.py`, tests)
- [x] 2. The policy by groups (`engine/access.py`, tests with the stand-in server)
- [x] 3. `roles.py`: `data()` and `served()`; the build writes `site/roles.json` from `served()`
- [x] 4. The store: groups from the token, `roleOf`, `?who=1`, `role` beside `you`, `maySave` by group (`tools/check-store.mjs`)
- [x] 5. The page asks its role (`templates/shell/shared.js`)
- [x] 6. Docs: `docs/access.md`, `docs/company-settings.md`, SEC-build's HOST list, rules (`company.md` both), load scenario 6
- [x] 7. Light checks; merge `origin/main`; report. Unit tests 579 OK (3 skipped; 591 s, past the 500 s cap here, so run once
  without it); `tools/tokens.py --check` clean; `node --check` on the joined shell and both functions; `tools/check-store.mjs` all
  passed (104, ten new), `tools/check-assist.mjs` all passed, `tools/check-help.mjs` all passed; the walk's block "Teamwork" (main
  company) passed with its two new checks; a fresh build equals `site/`.

## What is not built
- The host's side: connecting the directory to the sign-in, naming the groups, the claim in the token (the owner's, at the host).
- The load test (scenario 6 prepared only).
- Figures per reader's groups (F8, after section 19).
