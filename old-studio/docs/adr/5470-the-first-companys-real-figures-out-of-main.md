# 5470. The first company's real figures and names out of main

## Date

22 December 2026

## Status

Accepted

## The owner's words

To the cleanup's first question, about the pictures and lines that still show the first company's real figures (`docs/briefs/CL2-list.md`,
part 7): "Delete them now". From main only: git history is not rewritten.

## The decision

- Every picture that shows a real figure is deleted, also where it stands small in a corner of a mock-up: eleven in the first folder, the
  twelve of `docs/house-audit/ht2/`, sixteen of `docs/history/build-editor/mock/`.
- A document, a check or a note in the code that something still reads keeps its place and its sense, without the real totals, projects,
  groups and people: a neutral wording, a made-up name or figure of the same shape, or Brenvo's own (the Help's "Put a live figure in a
  sentence").
- The instruction file kept from before the split (`tests/rules/claude-before-rs1.md.gz`) had one such line; it is reworded there as in
  `docs/reference/pages.md`, so that the old line stands nowhere, not even in `tests/rules/retired.txt`.
- The search went by the names and sums of the data as it stood before step NV1, read from git history into a scratch folder and never kept.

## What follows

The figures remain in git history, by the owner's choice. The company's own name stays where `tests/oldnames_allowed.json` allows it (the
records), and the counts of lines in the measurements stay: they say how large a file was, nothing of its content. The rest of the cleanup's
list is not touched.
