# 5575. A coordinator hands over by itself

## Date

22 December 2026

## Status

Accepted

## The owner's words

"I always ask the coordinator to start a new coordinator autonomously". Asked whether to make it the rule here and in the project
template: "yes".

## The decision

A coordinator hands over without the owner. At 60% of its context window it brings the status file up to date and carries on. At 70%
it stops at a clean point, starts the new coordinator itself, checks that it has taken over, passes the running workers on, stops, and
tells the owner in one short message.

## What follows

- `AGENTS.md` (the coordinator's lines), the skill `handoff`, and `merge-and-report`, step 7, say so.
- It replaces one part of 5536: that the owner is asked at 60% when to hand over. The marks of 60% and 70% stay.
- The new coordinator starts and merges nothing until the old one has answered that it has stopped, so two never work on one build.
- The owner still starts the session himself where a session cannot: on another Claude account, when the chain of sessions started by
  sessions is nearly at its limit, or when starting one fails.
