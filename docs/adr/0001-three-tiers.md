# 1. The Studio is sorted into three tiers

- Decided: 25 December 2026, in the talk about the framework. His exact words of that day are not kept here.

## What it was about

The Studio grew quickly. The same thing was built two or three times, once for a slide, once for a dashboard and once for a sheet, and a change in one place broke another.

## What we decided

Three tiers. A tier is a floor of a building: each floor has one job, and a floor only uses the floor under it.

- Tier 1, the processes: what a person comes to do. Data source, Dashboard, Presentation, later Documents.
- Tier 2, the common objects: the layouts, the things, what every thing wears, and the tools. Every process uses the same ones.
- Tier 3, the ground: what nobody sees. It has no screen inside it, so it also works in a downloaded file and at the web address.

Six rules hold them. They stand in `docs/blueprint.md`, chapter 3, "What is always true".

## Why

The larger the common middle, the smaller each new process is to build. A fault is mended once and is mended everywhere.

## What we turned down, and why

- Two tiers, with no ground: what is worked out and what is shown would stay in one piece, and a downloaded file could not use it.
- One engine that does everything for every process: it would again be one large knot.

## What follows from it

Every file of the old Studio got its place by three questions, in this order: does a person see it or press it; could another process want it; is it only this process's own.
The details: `docs/reference/the-framework.md`.
