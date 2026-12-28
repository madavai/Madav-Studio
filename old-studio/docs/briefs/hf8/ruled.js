const fs = require("fs"); globalThis.PORTAL = {}; new Function(fs.readFileSync(process.argv[2], "utf8"))();
const IN = PORTAL.ingest, bytes = new Uint8Array(fs.readFileSync(process.argv[3]));
(async () => { const t = Date.now(), g = await IN.any("Sales.csv", bytes), r = IN.ruled(), cells = g.data.rows.length * g.data.cols.length; console.log(JSON.stringify({ ms: Date.now() - t, cells, worked: r.worked, asked: r.asked, workedACell: +(r.worked / cells).toFixed(2), askedACell: +(r.asked / cells).toFixed(2) })); })();
