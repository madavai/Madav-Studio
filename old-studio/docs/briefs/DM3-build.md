# DM3: build notes (section 17.2)

Brief: `docs/briefs/DM3.md` (on the shared branch). Branch `claude/s17-DM3` from `origin/main`. Decisions 4630 to 4639 (below).

## Where things are
- `templates/workspace.js`: `PORTAL.workspace.keeps`, the one rule of what is kept of one's own sources (pure, the clock handed in).
- `templates/shell/documents.js`: `pgRoom`, `pgFull` (the cap), `pgUsed` (what still uses a source), `pgSweep` (set aside as the app
  opens), `pgSeen` (a source opened or changed), `pgKeepOn` (the core row), the Sources window's Older sources (`srcOpen`).
- `templates/shell/mine.js`: the person's object carries a source set aside with its `aside` (the same rule's `typed` and `older`).
- `templates/register.json`: the core row `older` in a new group `keep` (Keep and tidy), on both surfaces.
- `engine/company.py` `keep` and `templates/brand.js` (the build's `keep` carried in the company as it shows).
- Words: `templates/shell/languages.js` (`WORDS`, five `PATS`); Help: `templates/help/manual.json` entry `older-sources`,
  `tests/help_steps.json` `DM3`, `docs/guide/how-to.md` regenerated.
- Checks: `tools/check-workspace.mjs` (the rule, seven checks), walk block "Older sources (step DM3" in `tools/check-served.js`.
- Rules: `.claude/rules/workspace.md`, `docs/reference/workspace.md`; settings: `docs/company-settings.md`.

## The owner's words
The plan row: "Old pasted sources cleaned (the 50 per browser), a rule for what is kept".

## Built / not built
Built: the rule; the cap counts only sources in use (the list is no longer cut at 50); set aside on opening, said once; Older sources
in Your data sources with Open, Bring back, Remove (two clicks); the person's object carries `aside`; a company setting; Admin Control
row; Help in three languages; backup carries it (it lives on `portal.pages`).
Not built: a Settings screen to change the days (a settings-file value only); the home does not mark a set-aside dashboard; the person's
object does not bring an older list down to another device (sources go up only, SC-store).

## Decisions 4630 to 4639
- 4630 The rule lives in the workspace (`PORTAL.workspace.keeps`), beside the shelf's: one text for the shell, `mine.js` and the checks.
- 4631 Defaults: 90 days, typed or pasted figures only (`which: "typed"`); `"all"` takes files' sources too; 0 never sets aside.
- 4632 "Used" is wide on purpose: any value under a name of the portal's own that names `page-<id>` (its own dashboard's tiles, the trail,
  ideas, icons, labels, recent, the workspace head and this device's names left out), or a dashboard drawn from it or linked to it.
- 4633 A source's last use: the latest of brought in (`when`), opened or changed (`seen`, once a day), brought back (`back`).
- 4634 Set aside is a mark (`aside`) on the list's entry: the record and the dashboard stay whole and open at their address.
- 4635 Only sources in use count against the 50; `pgList` is never cut (before, an entry past the fiftieth was dropped, used or not).
- 4636 Bring back is refused while the 50 in use are full (said); it waits a whole span again from that day.
- 4637 Nothing is removed by the rule; Remove asks two clicks and removes the source and the dashboards drawn from it (`pgRemove`).
- 4638 Admin Control: row `older`, new group `keep` (the `data` group is the Bring in window's ways alone); off on either surface:
  nothing set aside, every source among Your figures.
- 4639 The person's object: a source set aside is carried with `aside`; nothing is dropped from the object by the rule.

## Order of work
1. the rule and its checks. 2. the shell: cap, sweep, Sources. 3. mine.js, core row, company setting. 4. words, Help. 5. walk block,
rules, report.

## Progress
- [x] 1 (`tools/check-workspace.mjs` all passed)
- [x] 2, 3 (walk block 6 of 6)
- [x] 4 (`tools/check-help.mjs` all passed)
- [x] 5
