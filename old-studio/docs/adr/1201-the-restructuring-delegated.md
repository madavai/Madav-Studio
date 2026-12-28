# 1201. The restructuring managed end to end by the old coordinator, in a fixed order

## Date

13 December 2026

## Status

Accepted

## The owner's words

"I will let you manage end to end. It's too technical for me to say yes or no. Do what is best. Make sure other sessions are not
impacted. If it is yes, make sure to communicate to them. You are the master. Make this repo top-notch, aligned with Anthropic
and [Madav.ai]. Do everything that is required carefully to align it. Stop and ask me only absolutely if you need my decision."
(observation 105)

## The decision

The old coordinator runs steps RS2 to RS8 of `docs/plan-restructure.md`: it starts each step's session without asking, checks its
pull request and merges it, and tells the other sessions before and after anything that touches them. One step a session; nothing
the app does changes (the built page compared). A step that moves files other sessions write to (the history documents, the large
scripts, names across many files) is done only between two sections, agreed with the editor coordinator. The order: RS2 at once
(skills and decisions; it meets no other session's files); RS3 to RS7 at the boundaries between sections; RS8 after the owner's
decision on the study.

## What follows

- The owner is asked only for what is the owner's alone: anything outside the repository (its name, organization, web address,
  bindings, secrets), where the first company's real data goes, and anything that cannot be taken back.
- A step's worker does not merge its own pull request; it sends the coordinator the link, the complete list and the known limits.
- The editor rounds keep building; the editor coordinator holds its next worker while a step that touches its files is merged.
