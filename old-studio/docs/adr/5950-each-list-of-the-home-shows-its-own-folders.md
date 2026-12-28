# 5950. Each list of the home shows its own folders

## Date

24 December 2026

## Status

Proposed

## The owner's words

"Folder option is required in all pages: in dashboards, in presentation, and in data source."; "Only shows data source-related folders in data soruce page. The presentation page shows only presentation-related folders. Same for dashboards." (observation 496)

## The decision

- 5950: which folders a list shows is one pure rule, `PORTAL.homeplan.folders`: a folder that holds a thing of the list, one with such a folder in it, or an empty one made under that list. All shows those of what it lists, and every empty one but a data source's.
- 5951: a folder keeps the list it was made under as one word (`k`). One without it is one of before, or was made under All.
- 5952: a data source is filed by its tile's key, by the home's one folder code. This replaces step DA3b1's rule that a source is filed in no folder.
- 5953: a data source made while a folder of data sources is open stands in that folder; a dashboard or a presentation made there does not. A source removed for good leaves its folder.
- 5954: a folder's path shows as the folder opens, on one line; where the row is narrow, on a line of its own above it.

## What follows

Nothing kept is moved. A folder of before with dashboards and presentations shows under both. One of before that is emptied shows under All alone.
