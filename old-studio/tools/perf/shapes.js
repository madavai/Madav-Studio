// What the reader looks at to find a cell's record (step HF8, decision 10018; templates/ingest.js `fact`, `factRun`), on columns of every shape a workbook hands over: figures and words in long runs, by
// turns, the first word again far down, words that repeat, empty cells between. Held by counts, never by seconds: a look is one place compared or walked over; a few a question, whatever the shape.
// (Found by a review: a column of a word, 47,000 figures, the same word, then codes walked the figures again for every code: a file read in 62 s for 14.)
//
//   node tools/perf/shapes.js [cells] [<another ingest.js>]     one line a shape, then { over }; exit 1 where a shape is over. Run by tests/test_budgets.py
const fs = require("fs"), path = require("path"), N = +process.argv[2] || 20000, CEIL = JSON.parse(fs.readFileSync(path.join(__dirname, "budgets.json"), "utf8")).shapes;
globalThis.PORTAL = {}; new Function((process.argv[3] ? "" : fs.readFileSync(path.join(__dirname, "..", "..", "templates", "ingest-file-plain-values.js"), "utf8") + "\n") + fs.readFileSync(process.argv[3] || path.join(__dirname, "..", "..", "templates", "ingest.js"), "utf8"))();
const IN = PORTAL.ingest, H = N / 2, code = (i) => "ORD-" + i, SHAPES = {
  "a word, figures, the word again, codes": (i) => (i === 0 || i === H ? "TBC" : i < H ? i : code(i)), "figures, then codes": (i) => (i < H ? i : code(i)), "codes, then figures": (i) => (i < H ? code(i) : i),
  "a figure and a code by turns": (i) => (i % 2 ? i : code(i)), "the first word at every tenth": (i) => (i % 10 ? code(i) : "TBC 1"), "the first word at every tenth, figures between": (i) => (i % 10 ? i : i % 100 ? code(i) : "TBC 1"),
  "each code three times": (i) => code(Math.floor(i / 3)), "two codes by turns": (i) => code(i % 2), "written figures": (i) => String(i * 1.5), "figures with a unit, a word first": (i) => (i ? i + " kg" : "none yet"),
  "days written, a word far down": (i) => (i === H ? "soon" : "2026-01-" + String(i % 28 + 1).padStart(2, "0")), "per cents and codes": (i) => (i % 3 ? (i % 100) + "%" : code(i)), "empty, figures, one code at the end": (i) => (i === N - 1 ? code(i) : i % 2 ? i : "") };
const over = [];
Object.keys(SHAPES).forEach((k) => {
  const v = Array.from({ length: N }, (x, i) => SHAPES[k](i)), a = IN.ruled(), t = process.hrtime.bigint(); IN.page.kindOf("Order", v); const ms = Number(process.hrtime.bigint() - t) / 1e6, b = IN.ruled() || {}, asked = (b.asked - a.asked) || 0, looked = (b.looked - a.looked) || 0;
  const per = asked ? looked / asked : 0; console.log(k.padEnd(50) + " asked " + String(asked).padStart(8) + "  looked " + String(looked).padStart(11) + "  " + per.toFixed(2) + " a question  " + ms.toFixed(0) + " ms");
  if (!(b.looked >= 0)) over.push(k + ": nothing is counted"); else if (per > CEIL.looked) over.push(k + ": " + per.toFixed(2) + " looks a question, " + CEIL.looked + " at most");
});
console.log(JSON.stringify({ over })); process.exit(over.length ? 1 : 0);
