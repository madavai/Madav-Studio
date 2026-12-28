# What runs at the web address: what the reading found

The part `apps/host`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `functions/api/store.js` (1,270 lines): Runs at the web address: keeps what people share and each person's own work, and cleans all that is sent.
  - Holds pieces of other parts: Keeping and sharing: joining lists (lines 44-76); Values and their cleaners: drawings, logos, settings (lines 78-506); Values and their cleaners: a theme's slides (lines 507-917); Who may see and change: roles (lines 918-976); Values and their
    cleaners: templates (lines 1023-1046); Who may see and change: who asks (lines 1064-1121).
  - Written twice: brand.js, filelook.js, core.js, dlook.js, canvas/*, icons.js (copies by hand); assist.js: who asks
  - Worth knowing: A new shape or setting must be added here too, else a save drops it.
  - Why this place: Answering is the host; two thirds of it are cleaners copied from the page.
- `functions/api/assist.js` (194 lines): Runs at the web address: takes the conversation of the assistant's panel, checks it, sends it on and gives the answer back; counts how often each person asks.
  - Holds pieces of other parts: Who may see and change: who is an editor (lines 33-41); Who may see and change: who is asking (lines 99-156); Values and their cleaners: the check of a conversation (lines 72-97).
  - Written twice: functions/api/store.js: who is asking, and who is an editor.
  - Worth knowing: A fault seen: with roles by directory groups the roles file holds no lists, and this script then takes everyone for an editor; the store has the right rule (roleOf), this one does not ask it.
- `functions/package.json` (2 lines): One line that says how the scripts at the web address are read.

## Its pieces in other files

- Names at the host, what looks like a secret: in `engine/host.py`, lines 42-159.
- Settings files and the steps: in `engine/host.py`, lines 166-270.
- The headers and the offline helper: in `engine/build/app.py`, lines 113-170.
- The talk with the sign-in service: in `engine/access.py`, lines 216-267.
- The page that shows one tile alone: in `templates/anywhere.js`, lines 82-105.
