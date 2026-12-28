---
name: add-feature
description: Decide where a new feature lands before any code is written. Use at the start of every feature request, before a brief is written or a file is changed.
---

# Where a feature lands

The layout is in `CLAUDE.md`, under "Where things are". It is followed, never improvised.

1. **Read** the layout, "Rules that hold everywhere", and the row of "The rules by area" the feature belongs to, with its rule file.
2. **Reuse first.** Find the central component that already does this kind of thing. A feature extends it before it adds one.
3. **Say where it lands**: which area, which files, and which existing file it follows as its example. Name that file.
4. **A capability** is one row in the core engine's table (`templates/register.json`, the list `core`) and is built once for every surface (`.claude/rules/everywhere.md`).
   **A new page, section or data source** follows the skill `add-section`.
5. **A new area, or anything new at the top of the repository, needs the owner's yes.** Ask it as a selectable prompt, the
   recommended option first, with what speaks for and against. Then it gets its rule file, its reference file, its row in `CLAUDE.md` and a decision page.
6. **Never** a second way of doing what a component already does, a folder outside the layout, or a file that belongs to another area.
7. Then write the step's brief in `docs/briefs/`, or build.
