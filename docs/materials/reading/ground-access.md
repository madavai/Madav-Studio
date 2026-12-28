# Who may see and change: what the reading found

The part `packages/ground-access`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `engine/access.py` (376 lines): Reads the list of who may sign in (or the company's directory groups), compares it with the sign-in service in front of the web address and, when told to, sets it there and writes the roles file.
  - Holds pieces of other parts: What runs at the web address: the talk with the sign-in service (lines 216-267); Running by itself: the command, dry run or apply (lines 270-375).
  - Worth knowing: After writing the roles it builds the whole app. The same address pattern is written in the email report.
  - Why this place: The rules of who is an editor are access; asking and writing at the sign-in service is the host.

## Its pieces in other files

- Roles: in `functions/api/store.js`, lines 918-976.
- Who is asking: in `functions/api/assist.js`, lines 99-156.
- Who asks: in `functions/api/store.js`, lines 1064-1121.
- Groups: in `engine/company.py`, lines 412-458.
- Who reads: in `templates/shell/shared.js`, lines 46-89.
- Reading the roles and the groups: in `engine/build/roles.py`, lines 26-57.
- Who is an editor: in `functions/api/assist.js`, lines 33-41.
