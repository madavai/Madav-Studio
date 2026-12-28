# 5910. A home tile says something a person knows, and the example's rows are full

## Date

24 December 2026

## Status

Proposed

## The owner's words

None of the owner's own: the coordinator's (24 December 2026), looking at the example's home: "the bars of How to, People, People roster and Suppliers name single rows by their number (SO-134583, P10001,
DL-015258)"; "People roster's tile shows 'Yearly salary (EUR) 36.0M', a figure that stands nowhere on that dashboard"; the Executive overview's first tab one tile to a row,
"so half the page stands empty beside them" (`docs/briefs/FX29.md`).

## The decision

- 5910: a tile's small bars are named by the first grouping whose values are few and repeat: more than one, no value of its own on more than half of the rows (the
  engine's own rule of what a chart made by itself groups by) and at most 60, the most members one chart shows. None is left: the last twelve months as small
  columns; no month either: the figure alone. A typed table of a few rows keeps its names, as the engine's rule does up to eight values. The other way, the
  grouping of the fewest values, would name most tiles by Yes and No.
- 5911: a tile's large figure is the measure of the first tile its dashboard shows (tab by tab, the view it opens with) that is added up or counted. An average, a
  figure of another dashboard, words and a filter are passed over; a figure divided or compared gives way to a plain one. None: the rows counted, said as
  "1,473 rows from …". It is the file's own total of that measure: a tile's filter is not laid on it, which needs the rows.
- 5912: the summary kept beside a source's head holds the total and the bars of every figure that is added up (forty at most) and of the rows, so the tile follows
  its dashboard without reading a row. A summary kept before is not read: the tile says the rows counted, no bars, until its source is next read, which writes
  the new one. The other way, reading every source once at the start, makes everyone wait for it.
- 5913: the example's rows are values (`sample/brenvo/build/rows.json`: each row's tiles with their widths, in the order they read), laid by
  `tools/make-example.py`; places set by hand on those tabs are let go. A text tile nobody wrote in leaves the example. No chart, sentence or figure changes.
- 5914: where one key has two translations, one stays: "1 of 23 columns" and the panel's "Left" each said two things in French, by which script came last.

## What follows

A new way to add a tile to a dashboard needs nothing here: the home reads the tiles as they are kept. A change of the example's dashboards writes their rows into
`rows.json`; `tests/test_example_rows.py` fails on a row that does not fill the twelve columns.
