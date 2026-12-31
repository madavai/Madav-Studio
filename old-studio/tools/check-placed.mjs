// A chart's sentences on its scale and a person's names that read like them (step WO1, F529): node tools/check-placed.mjs
// The rules of templates/shell/speak.js with the lists of templates/shell/languages.js, read alone: a frame of `PLACED` speaks French and Spanish in its own
// place, and is laid on no name that reads like it, wherever the name is shown: a text elsewhere, a hover, a part of another sentence. Every frame has its case
// here; one added without fails. Run by tests/test_placed.py.
import fs from "fs"; import path from "path"; import vm from "vm"; import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (n) => fs.readFileSync(path.join(ROOT, "templates", "shell", n), "utf8"), bad = [];
const ok = (yes, what, saw) => { console.log((yes ? "  ok    " : "  FAIL  ") + what + (yes ? "" : "  (" + JSON.stringify(saw) + ")")); if (!yes) bad.push(what); };
const src = read("speak.js"), end = src.indexOf("  try { var l0 = "); if (end < 0) throw new Error("the languages' part of speak.js was not found");
const kept = {}, g = { PORTAL: { shell: {}, words: (t) => t, company: { short: "Example", product: "Example" } }, FILE: false, I18N_SRC: new WeakMap(), hosts: {}, setTimeout, MutationObserver: class { observe() {} }, WeakMap, Set, Object,
  localStorage: { getItem: (k) => kept[k] || null, setItem: (k, v) => { kept[k] = v; }, removeItem: (k) => { delete kept[k]; } }, document: { documentElement: { setAttribute() {} }, body: null } };
g.window = g; vm.createContext(g); vm.runInContext(read("../shell-speak-rules.js"), g); vm.runInContext(src.slice(0, end), g);
let placed = null; const give = g.PORTAL.shell.lang.give; g.PORTAL.shell.lang.give = (w, p, n, l) => { placed = l; give(w, p, n, l); }; vm.runInContext(read("languages.js") + read("../shell-words.js"), g);
const L = g.PORTAL.shell.lang;
// a text as it stands on the page, its element fitting `sel` alone; and a hover
const text = (t, sel) => { const e = { nodeType: 1, nodeName: "SPAN", getAttribute: () => null, matches: (q) => !!sel && q.split(",").indexOf(sel) >= 0 }, n = { nodeType: 3, nodeValue: t, parentNode: e, parentElement: e }; L.root(n); return n.nodeValue; };
const hover = (t, sel) => { const at = { title: t }, e = { nodeType: 1, nodeName: "SPAN", firstChild: null, parentNode: null, hasAttribute: (k) => k in at, getAttribute: (k) => (k in at ? at[k] : null), setAttribute: (k, v) => { at[k] = v; }, matches: (q) => !!sel && q.split(",").indexOf(sel) >= 0 }; L.root(e); return at.title; };
// [the sentence, its place, French, Spanish]: money written by its letters among them
const S = [["904 Sales · Month: Jan 2025 · Town: 3 chosen", ".wg-fig > span", "904 Sales · Mois : janv. 2025 · Town : 3 choisis", "904 Sales · Mes: ene 2025 · Town: 3 elegidos"], ["Town: 3 chosen", ".wg-fig > span", "Town : 3 choisis", "Town: 3 elegidos"], ["by n, tags", ".sh-t > small", "par n, tags", "por n, tags"], ["Fee (CHF), up to CHF 936", ".wg-yl", "Fee (CHF), jusqu’à CHF 936", "Fee (CHF), hasta CHF 936"], ["Children, up to 5", ".wg-yl", "Children, jusqu’à 5", "Children, hasta 5"], ["Fee, from CHF -90 to CHF 70", ".wg-yl", "Fee, de CHF -90 à CHF 70", "Fee, de CHF -90 a CHF 70"],
  ["From CHF 100 to CHF 500", ".wg-scales span", "De CHF 100 à CHF 500", "De CHF 100 a CHF 500"], ["Walk across", ".wg-xl > span", "Walk, à l’horizontale", "Walk, en horizontal"], ["More (up to CHF 5)", ".wg-body > .scale", "Plus (jusqu’à CHF 5)", "Más (hasta CHF 5)"],
  ["95% of the target CHF 10", ".wg-fig > span", "95% de l’objectif CHF 10", "95% del objetivo CHF 10"], ["80% of the limit CHF 10", ".wg-fig > span", "80% de la limite CHF 10", "80% del límite CHF 10"],
  ["up 12% on 2025 (CHF 3)", ".wg-fig > span", "en hausse de 12% sur 2025 (CHF 3)", "un 12% más que en 2025 (CHF 3)"], ["down 12% on 2025 (CHF 3)", ".wg-fig > span", "en baisse de 12% sur 2025 (CHF 3)", "un 12% menos que en 2025 (CHF 3)"],
  ["The scale runs from -1 to 5; what lies far from the rest is counted in the hint, not drawn.", ".wg-hint", "L’échelle va de -1 à 5 ; ce qui est loin des autres est compté sous le pointeur, pas dessiné.", "La escala va de -1 a 5; lo que queda lejos del resto se cuenta bajo el puntero, no se dibuja."],
  ["goal CHF 60", ".wg-sc-g", "objectif CHF 60", "objetivo CHF 60"], ["limit CHF 60", ".wg-sc-g", "limite CHF 60", "límite CHF 60"], ["no goal set", ".wg-sc-g", "aucun objectif fixé", "sin objetivo fijado"],
  ["On track", ".wg-sc-s", "En bonne voie", "Por buen camino"], ["Close", ".wg-sc-s", "Presque", "Casi"],
  ["W12", ".axis.ax-m > span", "S12", "S12"], ["Q3 26", ".axis.ax-m > span", "T3 26", "T3 26"]];      // a week and a quarter on an axis of time (step CP1b)
const NAMES = S.map((x) => x[0]).filter((t) => t !== "Close").concat(["Teams working across", "What we do across", "goal 60"]);      // "Close" is the app's own word for shutting a window, as before
const LONG = "Forecast for 2026 · 2026 to date CHF 11,000,000 in 10 months · 2 months to come at CHF 1,100,000, the average of the last 3 months · 94% of the limit CHF 14,000,000 · up 10% on 2025 (CHF 12,000,000)";
ok(placed.every((f) => S.some((x) => x[1] === f[2] && f[0].test(x[0]))) && placed.every((f) => f[2]), "every sentence of a scale has its place and its case here", placed.filter((f) => !S.some((x) => x[1] === f[2] && f[0].test(x[0]))).map(String));
[["fr", 2, "Choisir la couleur de "], ["es", 3, "Elegir el color de "]].forEach(([l, i, of]) => {
  L.set(l, true); const said = S.map((x) => text(x[0], x[1])); ok(said.every((t, k) => t === S[k][i]), l + ": each says its words in its own place", said.filter((t, k) => t !== S[k][i]));
  const out = NAMES.flatMap((n) => [text(n), hover(n), hover(n, ".wg-yl"), L.t(n)].filter((t) => t !== n).concat([hover("Choose the colour of " + n)].filter((t) => t !== of + n)));
  ok(!out.length, l + ": a name that reads like one stays as it is written, in a text, on hover, in another sentence", out);
  const other = S.filter((x) => x[0] !== "Close" && x[1] !== ".wg-sc-g").map((x) => text(x[0], ".wg-sc-g")).filter((t) => S.some((x) => x[i] === t)); ok(!other.length, l + ": nor in a place that is another's", other);
  const f = text(LONG, ".wg-fig > span"); ok(LONG.length > 170 && !/ to date|to come|average|of the| on 2025|Forecast/.test(f) && /CHF 12,000,000/.test(f), l + ": a forecast's line is said whole however long its figures make it", f); ok(text(LONG) === LONG, l + ": a text as long elsewhere is left alone", text(LONG)); });
console.log(bad.length ? "FAILED: " + bad.join(" | ") : "All checks passed"); process.exit(bad.length ? 1 : 0);
