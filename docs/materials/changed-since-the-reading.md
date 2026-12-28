# Changed in the old Studio since the reading

The names of the files that differ between the reading (`1b653ab0`, 27 December 2026) and the copy (`0bb31357`, 28 December 2026), outside `private/`.
Made on 28 December 2026 with `git diff --name-status 1b653ab0 0bb31357 -- . ':!private'` in the Studio that exists, from its names alone: no file was opened.
150 lines: 85 changed (M), 49 new (A), 4 gone (D), 12 renamed (R, with how alike in percent, the old name, the new name).

```
M	.claude/rules/assist.md
M	.claude/rules/data-column.md
M	.claude/rules/data-formula.md
M	.claude/rules/data-make.md
M	.claude/rules/filters.md
M	.claude/rules/ingest.md
M	docs/assistant-interface.md
M	docs/briefs/ALONE.md
M	docs/briefs/EVERYDAY.md
A	docs/briefs/FULL1-MENDS.md
A	docs/briefs/FULL1.md
M	docs/briefs/dive/plan.json
M	docs/briefs/dive/scripts/addf.py
A	docs/briefs/dive/scripts/after.py
A	docs/briefs/dive/scripts/begin.py
M	docs/briefs/dive/scripts/docs2.sh
M	docs/briefs/dive/scripts/land.sh
M	docs/briefs/dive/scripts/mergedocs.sh
M	docs/briefs/dive/scripts/papers.sh
M	docs/briefs/dive/scripts/size.py
M	docs/briefs/dive/scripts/tracker.sh
M	docs/briefs/dive/scripts/wb.sh
M	docs/briefs/dive/track.json
A	docs/briefs/full-1-a.md
A	docs/briefs/full-1-b.md
A	docs/briefs/full-1-c.md
A	docs/briefs/full-1-d.md
A	docs/briefs/full-1-e.md
M	docs/guide/how-to.md
M	docs/handoff.md
A	docs/history/handover-coordinator-21-2026-12-27.md
M	docs/observations.md
M	docs/plan-next.md
M	docs/points.md
M	docs/reference/assist.md
M	docs/reference/data-column.md
M	docs/reference/data-formula.md
M	docs/reference/data-make.md
M	docs/reference/data-page.md
M	docs/reference/filters.md
M	docs/reference/ingest.md
M	docs/reference/kpi.md
M	engine/build/assist.py
M	engine/build/portal.py
A	madav.product.json
A	madav/README.md
A	madav/icon.png
A	madav/madav-connector.js
A	madav/plugin/.claude-plugin/plugin.json
A	madav/screenshots/1.png
M	site/assistant.json
M	site/index.html
R063	site/js/shell-app.dc5a90c68d.js	site/js/shell-app.da097504f2.js
A	site/js/shell-assist.37e1064a3b.js
D	site/js/shell-assist.7a599690f7.js
R092	site/js/shell-boxes.83b5f18f61.js	site/js/shell-boxes.102e331170.js
R083	site/js/shell-canvas.1ec616a15d.js	site/js/shell-canvas.3d10503b93.js
R084	site/js/shell-exact.69fd3a1fb8.js	site/js/shell-exact.6868198fdc.js
R063	site/js/shell-filecut.d3c39bd091.js	site/js/shell-filecut.c7c8055d09.js
D	site/js/shell-filters.5b3c93f5fa.js
A	site/js/shell-filters.e761107221.js
R068	site/js/shell-help.ebdbb0b8a4.js	site/js/shell-help.a4dcb5e6c2.js
A	site/js/shell-ingest.342bff4375.js
D	site/js/shell-ingest.d878e153ec.js
R064	site/js/shell-pivot.46707a9893.js	site/js/shell-pivot.5e3600fb60.js
R061	site/js/shell-sources.ace40235dd.js	site/js/shell-sources.3e6a234ab4.js
R089	site/js/shell-tcards.1ba4447b7f.js	site/js/shell-tcards.b72f3ed51c.js
A	site/js/shell-words.5405ddf84f.js
D	site/js/shell-words.762d7a6e14.js
R062	site/js/view-data.41b4d3d39c.js	site/js/view-data.3cf8c96b8a.js
R074	site/js/view-lib-kpi.d247ce60a0.js	site/js/view-lib-kpi.9080dd1702.js
R081	site/js/view-sheet.4081fa7e78.js	site/js/view-sheet.733d69ea84.js
A	site/madav-connector.js
M	site/sw.js
M	templates/assist.js
M	templates/assistant.json
M	templates/cells.js
M	templates/fcard.js
M	templates/filecut.js
M	templates/filters.js
M	templates/formula.js
M	templates/fpicks.js
M	templates/grid.js
M	templates/gridsheet.js
M	templates/help/manual.json
M	templates/howmade.js
M	templates/ingest.js
M	templates/names.js
M	templates/pivot.js
M	templates/pivotdraw.js
M	templates/sheetface.js
M	templates/shell/documents.js
M	templates/shell/languages.js
M	templates/shell/themes.js
M	templates/sources.js
M	templates/stand.js
M	templates/viewer.js
M	templates/views/data.js
M	templates/views/lib/kpihost.js
A	templates/views/lib/widgets/apiece.js
M	templates/views/lib/widgets/figures.js
M	templates/views/lib/widgets/forms.js
M	templates/views/lib/widgets/goals.js
M	templates/views/lib/widgets/kpi.js
M	templates/views/lib/widgets/lines.js
M	templates/views/lib/widgets/more.js
M	templates/views/lib/widgets/options.js
M	templates/views/lib/widgets/parts.txt
M	templates/views/lib/widgets/pivots.js
M	templates/views/lib/widgets/reading.js
M	templates/views/lib/widgets/ways.js
M	templates/views/sheet.js
A	tests/divided_main.json
M	tests/help_steps.json
M	tests/points.json
A	tests/rr2/codes-kept.json
A	tests/rr2/codes-old.json
A	tests/rr3/pages-kept.json
A	tests/test_apiece.py
M	tests/test_assist.py
A	tests/test_divided.py
A	tests/test_formfollow.py
A	tests/test_misread.py
A	tests/test_printed.py
A	tests/test_twice.py
A	tests/test_twotables.py
A	tests/twice/more.xlsx
A	tests/twice/rows.xlsx
A	tests/twice_main.json
A	tools/apiece-check.js
M	tools/check-assist.mjs
A	tools/check-divided.mjs
A	tools/check-formfollow.mjs
A	tools/check-kindpressed.mjs
A	tools/check-misread.mjs
M	tools/check-namesdoors.mjs
A	tools/check-nextfile.mjs
A	tools/check-printed.mjs
M	tools/check-served.js
M	tools/check-sheetface.mjs
A	tools/check-sofar.mjs
M	tools/check-sources.mjs
A	tools/check-tablepressed.mjs
A	tools/check-twice.mjs
A	tools/check-twotables.mjs
M	tools/filters-file.js
A	tools/make-formbook.mjs
M	tools/points.js
A	tools/sourcekit.mjs
M	tools/workbooks.mjs
```
