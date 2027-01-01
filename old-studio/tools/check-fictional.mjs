// The fictional company's eight spreadsheets read by the app's own reader of a file of any shape (templates/ingest.js), as a
// page from a file reads them: node tools/check-fictional.mjs [<folder>]   (default sample/brenvo/files/)
// For each file: the rows read against the rows in the file, and each column with the kind the reader gave it against the kind
// sample/brenvo/requirement.md means (month: the date first; dim: a grouping; sum: a figure added up; avg: a figure averaged;
// off: left out). Every column must get its kind, nothing else may be left out and no row may be dropped.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { inflateRawSync } from "zlib";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.resolve(process.argv[2] || path.join(ROOT, "sample", "brenvo", "files"));
globalThis.PORTAL = {};
new Function(fs.readFileSync(path.join(ROOT, "templates", "ingest-file-plain-values.js"), "utf8") + "\n" + fs.readFileSync(path.join(ROOT, "templates", "ingest.js"), "utf8"))();
const IN = PORTAL.ingest;

// what the requirement means: the month, the figures averaged, the figures added up, what is left out; every other column groups
const MEANT = {
  "sales-orders": { avg: ["List price (EUR)", "Days to deliver"], sum: ["Units", "Revenue (EUR)", "Discount (EUR)", "Cost of goods (EUR)", "Gross profit (EUR)"] },
  "marketing": { avg: [], sum: ["Spend (EUR)", "Impressions", "Website visits", "Leads", "Test rides booked", "Test rides done", "Orders", "Revenue from orders (EUR)"] },
  "production": { avg: ["Unit cost (EUR)"], sum: ["Units planned", "Units built", "Units passed first time", "Defects", "Reworked", "Scrapped", "Downtime hours", "Overtime hours", "Labour cost (EUR)"] },
  "supplier-deliveries": { avg: ["Average days late", "Lead time in days", "Unit price (EUR)"], sum: ["Quantity ordered", "Quantity delivered", "Quantity rejected", "Value (EUR)"] },
  "service-tickets": { avg: ["Hours to first reply", "Days to resolve", "Customer rating score"], sum: ["Warranty cost (EUR)", "Parts cost (EUR)", "Reopened"] },
  "people": { avg: ["Tenure in years (average)"], sum: ["Yearly salary (EUR)"] },      // "Leave date", a second date, is a grouping since plan step U10
  "people-by-month": { avg: ["Engagement score"], sum: ["Headcount", "Joined", "Left", "Training hours", "Sick days", "Overtime hours", "Salary cost (EUR)"] },
  "finance": { avg: [], sum: ["Budget (EUR)", "Actual (EUR)", "Forecast (EUR)", "Twelve months earlier (EUR)"] },
};

// the rows in the file, counted from the workbook itself (not by the reader)
function sheetRows(bytes) {
  const buf = Buffer.from(bytes);
  let at = 0;
  while (at < buf.length - 30 && buf.readUInt32LE(at) === 0x04034b50) {
    const method = buf.readUInt16LE(at + 8), size = buf.readUInt32LE(at + 18), nlen = buf.readUInt16LE(at + 26), xlen = buf.readUInt16LE(at + 28);
    const name = buf.toString("utf8", at + 30, at + 30 + nlen), data = buf.subarray(at + 30 + nlen + xlen, at + 30 + nlen + xlen + size);
    if (name === "xl/worksheets/sheet1.xml") { const xml = (method ? inflateRawSync(data) : data).toString("utf8"); return (xml.match(/<row /g) || []).length - 1; }
    at += 30 + nlen + xlen + size;
  }
  return -1;
}

let bad = 0;
const total = { rows: 0, bytes: 0 };
for (const stem of Object.keys(MEANT)) {
  const file = path.join(DIR, stem + ".xlsx"), bytes = new Uint8Array(fs.readFileSync(file)), want = MEANT[stem];
  const t0 = Date.now();
  const got = await IN.any(stem + ".xlsx", bytes);
  const ms = Date.now() - t0, notes = got.notes, data = got.data, inFile = sheetRows(bytes);
  total.rows += notes.rows; total.bytes += bytes.length;
  const rowsOk = notes.rows === inFile && data.rows.length === inFile && !notes.totals;
  console.log("\n" + stem + ".xlsx  " + (bytes.length / 1048576).toFixed(2) + " MB  rows in the file " + inFile + ", read " + notes.rows +
    (notes.totals ? ", left out as totals " + notes.totals : "") + "  (" + ms + " ms)" + (rowsOk ? "" : "  FAIL"));
  if (!rowsOk) bad++;
  let first = true;
  for (const c of notes.cols) {
    const meant = first ? "month" : (want.off || []).includes(c.label) ? "off" : want.avg.includes(c.label) ? "avg" : want.sum.includes(c.label) ? "sum" : "dim";
    first = false;
    const ok = c.kind === meant;
    if (!ok) bad++;
    console.log("  " + (ok ? "ok    " : "FAIL  ") + c.label.padEnd(30) + c.kind.padEnd(6) + (ok ? "" : "meant " + meant + (c.why ? " (" + c.why + ")" : "")));
  }
  console.log("  groupings " + notes.dims.length + "/16, figures " + notes.sums.length + "/12, month column: " + (notes.month || "none") +
    ", rows with no month " + notes.nomonth + ", cells not a number in a figure " + notes.notnum + ", currency " + (data.source.currency || "-"));
  if (notes.nomonth || notes.notnum) bad++;
}
console.log("\nthe eight files: " + total.rows + " rows, " + (total.bytes / 1048576).toFixed(2) + " MB");
console.log(bad ? bad + " check(s) failed" : "all passed");
process.exit(bad ? 1 : 0);
