// node bench.js <ingest.js> <file> [hash]  -> the time of IN.any and of IN.retyped on the file's own text, and a print of both results
const fs = require("fs"), crypto = require("crypto");
globalThis.PORTAL = {};
new Function(fs.readFileSync(process.argv[2], "utf8"))();
const IN = PORTAL.ingest, f = process.argv[3], bytes = new Uint8Array(fs.readFileSync(f));
const print = (o) => crypto.createHash("sha1").update(JSON.stringify(o)).digest("hex").slice(0, 12);
(async () => {
  let t = Date.now(); const got = await IN.any("Sales.csv", bytes); const tAny = Date.now() - t;
  const d = got.data, light = {}; Object.keys(d).forEach((q) => { if (q !== "rows" && q !== "dims" && q !== "typed" && q !== "sheet") light[q] = d[q]; });
  const map = { old: light, head: 0 }; if (d.month) map.month = d.labels[d.month];
  t = Date.now(); const al = await IN.retyped("Sales.csv", bytes, map); const tRe = Date.now() - t;
  console.log(JSON.stringify({ file: f.split("/").pop(), rows: d.rows.length, cols: d.cols.length, anyMs: tAny, retypedMs: tRe, any: print(got), retyped: print(al), kinds: d.cols.map((k) => k[0]).join("") }));
})();
