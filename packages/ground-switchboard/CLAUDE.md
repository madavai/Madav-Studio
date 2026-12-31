# ground-switchboard

What this part does: the one table of what the app can do and where each capability is switched on, and what every capability says of itself. Values in, values out: no screen, no network, no files, no clock.

- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3) and uses no part of a higher tier. What it needs of the others is handed in and asked each time: the company as it shows (the switches in use), the cleaner of a design theme's section, the words of the register's sentences.
- `switchboard` makes the table's rules (`src/core.ts`), `descriptions` the holder of the descriptions (`src/register.ts`). Nothing stands at the top of a file that remembers something: what is remembered is the table in `tab` and the register in `reg`, each in what was made.
- The app makes each of them once. A second one would know nothing of the first one's table.
- The table itself is `src/register-table.json`: its groups, and a row a capability. `take` lays them into a register that brings none before it cleans. The descriptions and the theme's own sections still stand in `old-studio/templates/register.json`.
- Whether a capability is offered is asked of `allowed`, never worked out a second time. A row is one entry, and its switch works by itself.
- A key pressed on a slide asks for the switches some 400 times, and the calls of a press have a ceiling (`old-studio/tests/test_budgets.py`). So `now` makes one call and no other. Who adds a call on the way of `allowed` runs that check.
- The cleaner of the switches (`clean`) is written in three places that are changed together: here, `old-studio/engine/company.py` (`admin`) and `old-studio/functions/api/store.js`.
- No capability is on or off anywhere else without the owner: `test/old/` holds what the old Studio answered, value by value, with the stand-ins of `test/handed.ts`.
- Its checks: `node --test "packages/ground-switchboard/test/*.test.ts"`
