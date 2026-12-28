# 5380. Inside the artifact, one place for the browser's records; a newer example keeps every change

## Date

21 December 2026

## Status

Accepted

## The owner's words

"when I change something on my browser, why is it getting replaced with default every time something is getting merged?"; asked which: "My band
colour reset"

## The decision

**5380.** Inside the Claude artifact the records of the browser's database are kept under `<kind>|artifact`, one place for the origin, as
the browser's small store is, and no longer under the address of the version that wrote them (`TAIL`, `templates/ingest.js`). As the
database opens, the newest copy of a kind found under an address is moved there; an older one is left where it is, and only the person's
own removal or a restored backup reaches it. This replaces step BX7's rule, which carried the newest copy to each new version's address
and deleted every other address's copy unread: a tab of an older version still open lost what it kept afterwards.

**5381.** The mark that says whether the person changed a piece of the example reads every name the browser keeps the piece under, not only
the names the example holds it in (`PORTAL.workspace.mark`). Before, a dashboard whose only change was a tile's name or icon, a saved
filter, a column's look or a comment was taken for unchanged, and a newer example replaced it and dropped that change.

**5382.** The app no longer draws its first page before the home's band and the default theme are read from the browser's database. The
owner on what came back: "My band colour reset". The band's colour is kept in that database (the kind `hero`), never in the small store.
It was carried to every new version, but after a second and a half the app began once the dashboards alone were read; the first opening
of a new version moves every record and takes longer, so the home showed the band's default until it was opened again, and a change of the
band made meanwhile replaced the one kept. Both `begin`'s wait and the band's own late arrival are mended.

## What follows

No address is read to tell one artifact from another: the runtime does not say, and the platform gives each artifact an origin of its own.
Two links are therefore two stores: a change made at one is not at the other. The walk block "FX3: a new version of the artifact never
puts anything back" holds 5380 and every kind of thing a person changes; the block "Observation 436" holds 5381.
