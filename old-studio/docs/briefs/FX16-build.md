# FX16: older actions of the very same millisecond; a tool that never waited; the notes that wait for room (section 17, 23 December 2026)

Asked by section 17's coordinator after FX15. Begun on `main` (a8bce94). Decision 5780 (`docs/adr/5780-the-next-page-goes-on-from-the-action-itself.md`).

## What was built
- **Show older ones lists every action**: an older page is asked from the last action itself, its stamp with its id (`place` in `objects/rules.js`; `shOlder`; the load
  test's `readAll`). By the stamp alone the page listed 299 of 640 actions of one millisecond, then said there were no more. A plain stamp means what it meant.
- **`tools/perf/calls.js`** waits for the board's first tile: its wait was handed over as text, which resolved at once (the fault FX15 mended in `late-check.js`).
- **A page at rest fires no timer**: the shell's last resort (the app begins after half a minute though the browser's store never answered) was set, and fired, also when the app had long begun. It did nothing then, but where
  the three seconds of rest that `tests/test_budgets.py` ("How to is a measured case") measures crossed it, the test failed: "timers 1 > 0", on `main` too. It is set only while the app has not begun, and let go as it begins (`templates/shell/shared.js`).
- Checks: `tools/check-store.mjs` (620 actions, 300, 300 and 20), `tools/check-objects.mjs` (the page itself, 640), both failing before.
- At the host the object is published with the store: until then paging there stays as it was.

## A tile's notes still in English, their words ready
Left out by FX15 for the page's size before the first screen (`beforeAppKB`); to be put into `WORDS` (the last two into `PATS`) of `templates/shell/languages.js` once CL7 has made room, about 1.6 KB.
FX15's rule takes a note apart sentence by sentence, so each stands by itself.
```js
["A resource in two groups counts in both.", "Une ressource dans deux groupes compte dans les deux.", "Un recurso en dos grupos cuenta en ambos."],
["Amount divided by hours; lines without hours are left out.", "Montant divisé par les heures ; les lignes sans heures sont laissées de côté.", "Importe dividido por horas; las líneas sin horas se dejan fuera."],
["A plan, not data: the marks poured from one to another, the total kept.", "Un plan, pas des données : les marques versées de l’une à l’autre, le total gardé.", "Un plan, no datos: las marcas vertidas de una a otra, el total se mantiene."],
["A what-if, not data: the marks dragged by hand.", "Une simulation, pas des données : les marques déplacées à la main.", "Una simulación, no datos: las marcas arrastradas a mano."],
["A board to decide at: each column a rule on the figure.", "Un tableau pour décider : chaque colonne est une règle sur le chiffre.", "Un tablero para decidir: cada columna es una regla sobre la cifra."],
[/^Only the budget's (.+?) (“.+”)\.$/, ["Seulement $1 $2 du budget.", "Solo $1 $2 del presupuesto."]],      // before "Only (.+)."
[/^Not set against the budget: (.+)\.$/, ["Non comparé au budget : $1.", "No se compara con el presupuesto: $1."], "all"],      // its reasons need their words too
```
The first two are said by the built-in pages alone and may leave with them (CL8). "Showing every record." is a filter's line, not a note, and has no words yet:
"Affiche tous les enregistrements.", "Se muestran todos los registros.".
