---
name: capture-observation
description: Write down an observation, a requirement or feedback the owner gives (often from a phone, often a screenshot marked in red) as a numbered point of the one list and in docs/observations.md, in the owner's words, ask its open questions as selectable prompts, and answer with its number. Use whenever the owner describes something to change or add and has not said "start building"; nothing is built.
---

# Capture an observation

The owner's rule (`AGENTS.md`, "Capture session" and "Direct session", 9 December 2026): "Do not start building. Capture all
requirements. Once I say 'start building,' only then start." Until those words, this skill is the whole of the work.

**One list holds everything the owner wants: `tests/points.json`, a numbered point for one thing.** Never a second one. `docs/observations.md`
keeps the talk: his words whole, the questions and his choices. What is to be built stands on the point.

1. **Look at what was sent.** A screenshot marked in red: look at what the mark shows, not only at the words.
2. **Look first whether it is there already**: `python3 tools/points-list.py --find "<his words>"`, and once more with other words. It finds
   finished points and those he left out too. Something like it is there: show him that point, its number, its name and where it stands,
   and ask whether it is the same, as a selectable prompt.
3. **Write it down**, one point for one thing; something big is several points:
   - **New**: `python3 tools/points-list.py --new <letter> "<what a person does>" --today "<how it is now>" --good "<what good looks like>" --says "<his words>"`.
     The letters: D data sources, B dashboards, P presentations, C charts, V the pivot table, F a fault found by hand, W how the work is done.
     What good looks like is what he does and what he then sees, in plain words, on the point itself (never "as it should be" or "by the report"). Is it not clear yet, leave `--good` out: a wish may stand
     without it, and it is written before its step is built.
   - **He changes his mind, and it is not done**: `--change <number> --says "<his words>"`, with `--good`, `--today` or `--wanted` where they change.
     His older words stay above the new ones. Is it being built, its worker is told at once. One he had left out is open again this way.
   - **It is done, and he wants something else now**: a new point.
   - **It is done, and it does not work as the point says**: `--back <number> --says "<his words>"`: it is open again.

   "main's list ends at ... already" means another session took that number: take `main` in and do it again. The command writes the page
   `docs/points.md` too. A new point, and one that is open again, needs its step in `docs/briefs/dive/plan.json`: a coordinator writes it there; another session says so to the coordinator.
4. **Write the talk down**, in `docs/observations.md`: the next number after the last observation, a heading with the date, the
   owner's own words (quoted), what a red mark shows, the part of the app it touches (the file and function once found), and the
   number of its point ("On the list: D128"). Nothing is dropped: each observation is written whole, also when it repeats or changes an
   earlier one (a later choice wins over an earlier one; say which it replaces).
5. **Answer the owner's questions** in plain words.
6. **Ask the open questions as selectable prompts** (the question tool), never as a list in text: each question standing on its own,
   its options short, the recommended option first. Do not ask what `CLAUDE.md`, `.claude/rules/` or an earlier choice already
   decides. Say what will be visible in the app with each option.
7. **Write the owner's choices in**, under the observation, in the owner's words ("chosen: ..."), and what they settle onto the point (`--change`).
8. **Answer him with its number, always**: "Point D128 is new: a darker evening mode." or "This is D41, a saved view. I changed it: it keeps
   the colours too." Without a number he takes it as not saved.
9. **Build nothing**: no code changed, no worker or step session started, until the owner says "start building". While capturing,
   one observation at a time (`AGENTS.md`, "Capture session"): written down, its open questions asked, then the next. After "start
   building", by role: a direct session builds them one at a time, each built, checked (the `check-step` skill) and merged (the
   `merge-and-report` skill), then the next; a coordinator builds in parallel, one worker per step, where their files do not meet.

Commit `docs/observations.md`, `tests/points.json`, `docs/briefs/dive/track.json` and `docs/points.md` together, on their own, and bring them to `main` the same
turn where the session may: a number holds once it is there. They change no code and no built page. Run `python3 -m unittest tests.test_points_list tests.test_points.Points.test_the_list_is_whole` first.
