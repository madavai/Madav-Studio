# 5510. A dashboard chart's button says Data Factory

## Date

22 December 2026

## Status

Accepted

## The owner's words

"Reword it", chosen when asked: "On a dashboard's editing screen, a typed chart's panel button still reads 'Its figures / Edit the
figures', though it now opens the Data Factory. Reword it?"

## The decision

On a dashboard's editing screen, the chart panel's button beside "Its figures" reads "Edit the figures in Data Factory", the very words
of the chart's three dots (step DA4h), in the three languages through the one entry of the app's words.

## What follows

The longer words wrap in the panel, so a panel button's icon keeps its size beside them (`templates/shell.css`). The button, its id, its place, when it stands and what it does are as before. A slide's chart keeps "Edit the figures", since it opens
its own window. This replaces the last words of decision 9187 ("its words stay the editing screen's"). `docs/reference/editor.md`,
step FX7.
