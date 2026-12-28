// counts alone, never a name: each tab as main and as this head read it with nothing pressed
import fs from "fs"; import crypto from "crypto";
const [root, book] = process.argv.slice(2); globalThis.PORTAL = {}; new Function(fs.readFileSync(root + "/templates/ingest.js", "utf8"))();
const b = new Uint8Array(fs.readFileSync(book)), H = (x) => crypto.createHash("sha1").update(JSON.stringify(x)).digest("hex").slice(0, 8);
const l = await PORTAL.ingest.sheets("book.xlsx", b);
l.forEach((g, i) => { const d = g.data; console.log(i, d ? [d.rows.length, d.cols.length, (d.sums || []).length, H(Object.values(d.labels)), H(d.rows)].join(" ") : "no table", g.notes && g.notes.tables ? "offers " + g.notes.tables.list.length + (g.notes.tables.sure ? " sure" : " asked") : ""); });
