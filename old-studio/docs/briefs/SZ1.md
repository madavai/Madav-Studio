# SZ1: room before the first screen, without raising the limit (F555)

Written 25 December 2026 by the coordinator (`session_01R7sWUNDvgXoFuxyDpivLBa`). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Why.** What must arrive before the first screen is drawn (`beforeAppKB`, `tests/test_split.py`) stands at 6,408.4 KB on `main`; the ceiling is 6,430, and only the owner raises it. Measured on 25 December, each step beside its own `main`: HF4 17.2, SV2 8.3, HF9 23.3, MN2 11.2, WB1b 38.7, PN2a 1.3. Together 6,508. After HF4 nothing more fits, so **this step merges right after HF4 and before all the others: be quick, and small in what you touch.**

## Read, in this order
`AGENTS.md`, `CLAUDE.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/TEN.md`, "How every one of the ten works" (it holds for you, with the session above as the coordinator); `.claude/rules/build.md` and its parts in `docs/reference/build.md` on PF6b, PF12 and WL1 (what stands after the shell, what may never move there, `PORTAL.late`); `docs/briefs/WL1.md` (the last step that made room, 366 KB); `tools/perf/budgets.json`, "page"; `tests/test_split.py`; `tools/check-late.mjs`; the point F555.

## The step
1. **Measure first**: every script and block before `shell-app`, its KB, and what the first screen asks of it: the home, a dashboard, a presentation and a data source opened directly by their address, the empty start, a phone. `python3 docs/briefs/dive/scripts/size.py <ref>` prints the sizes of a ref (set `R` at its top to your clone). The largest on `main`: shell-app 1,467, shell-canvas 853, view-lib-kpi 761, shell-register 377, shell-blocks 321, shell-ingest 133, view-data 111, view-home 94, shell-brand 85, shell-sources 81.
2. **Move what the first screen never asks for behind it**, by the ways that stand: a script after `shell-app`, a block in `PORTAL.late`'s list, a folder's part cut into a script of its own (its `parts.txt`). Whoever asks for it asks `PORTAL.late` (`comes`, `of`, `ask`, `due`): never a guard, a timer or a `DOMContentLoaded` of a place's own. Where a large block is only read as text (words, drawings, descriptions), look at that first.
3. **What the rules forbid stays**: a script what is kept is cleaned by, one drawn with a dashboard, `shell-bringin` (`.claude/rules/build.md`). A record read before its script has come may never lose a part.
4. No code is thrown away, rewritten or made cleverer to be smaller: this step moves.

## Done when (F555)
- `beforeAppKB` on the joined head is **at most 6,230** with HF4 in it: 200 KB of room. `tools/perf/budgets.json` keeps its 6,430; the floors of what comes after may be raised to what they now measure.
- The first screen stands no later than on `main`: the home, a dashboard, a presentation, a data source, on a computer and on a phone with the processor slowed four times, five loads each, side by side, the middle of the five. On a slow line too (WL1's measure: what stands in the same place of the file shares the line).
- Every thing moved works when it is pressed at the very first moment the screen stands (on a slowed line, before it has come): it waits and then does what was pressed, once. Pressed by hand for each of them.
- What was kept is read whole: a presentation, a dashboard and a data source with everything in them, kept on `main`, opened directly by their address on a slowed line: record for record the same.
- The one file (the artifact, a snapshot, a download), the offline copy and another company's build work as before.

## Your branch, files and numbers
Branch `claude/step-room`, from `main`. Your files: `engine/build/` (the order and the split), `templates/shell.html`, boot, the `parts.txt` of a folder you cut, `tools/check-late.mjs`, `tools/perf/budgets.json` (never `beforeAppKB`), `tests/test_split.py` where it names what stands where. Everybody else works in the scripts themselves: **move whole parts, change few lines inside them**, so that the others' joins stay easy. `docs/points.md` stays as `main` has it. Decisions 10080 to 10089. Nothing from outside.

## Report
Say the step back first, in at most ten lines, with the pieces you mean to move and their KB (`send_message` to the session above): that list comes before you build. A draft pull request from the first push, with "Where this stands". Before "ready": the ten things of `done.md`, point 11; the budgets; the walk's blocks of what was moved; the whole unit suite once on the last head. Never the full walk. Take `main` in when HF4 (#1204) has merged. A reviewer that did not build it presses every moved thing; your session ends at the merge.
