# 5576. One rulebook, word for word the template's

## Date

22 December 2026

## Status

Accepted

## The owner's words

"Can you fix once and for all? If I give you authorization to fix [this repository] and template, go ahead and do it right away."

## The decision

`AGENTS.md` is word for word the rulebook of the project template (`madavai/madav-project-template`). What is this project's own stands
in `CLAUDE.md`, "This project's settings". Every older sentence that said the opposite of the handover rule (5575) is corrected.

## What follows

- New here with the template's text: a feature's place is decided first (the skill `add-feature`), a fix comes with a check that fails
  without it, `README.md` stays true, and the rulebook changes only on the owner's yes (`.claude/settings.json` asks him).
- The coordinator still reviews every pull request itself, now by a line of the settings.
- Next steps as a selectable prompt are a direct session's; a coordinator builds on. It narrows a line of 5536.
- A coordinator's model has a setting, which the skill `handoff` reads.
- `docs/handoff-data.md` no longer tells a coordinator to give the owner a prompt; the last one stands in `docs/history/`.
- The drafts under `docs/briefs/WR/` are deleted: the rulebook and the skill `handoff` each stand once.
- Added on 24 December 2026, on the owner's word ("Yes, add it"): every message to him starts with his first name and the session's role, so that he sees at once when a session has lost the rules.
- Tightened on 24 December 2026, on the owner's word ("Yes, approved. Tighten the existing Worker and Coordinator lines in AGENTS.md instead of adding a new section, and stay under 120 lines"): one worker session a step, ended when its work is merged; a worker's report is at most ten lines and always names what is broken, unfinished or not checked; the details go in the pull request; the hand checks stay.
