// The lines as columns, a model (the deep review, docs/history/performance-deep-review.md, part 5, D2): the loop of the engine's `cube`
// (templates/views/lib/widgets/lines.js) for a measure that adds up, today's way (lines as arrays, running sums in objects under text keys)
// beside the same sums over columns (typed arrays, whole-number keys), in the same line order. It times both and checks that every total is
// the same number, bit for bit (Object.is). Not the engine itself: plan step PF4 measures the engine.
//
//   node tools/perf/columns.js data/chargeback.json
const fs = require("fs"), zlib = require("zlib");
const raw = fs.readFileSync(process.argv[2], "utf8");
const t = (f, n = 15) => { const a = []; let r; for (let i = 0; i < n; i++) { const t0 = process.hrtime.bigint(); r = f(); a.push(Number(process.hrtime.bigint() - t0) / 1e6); } a.sort((x, y) => x - y); return [a[Math.floor(n / 2)], r]; };
const [tParse, D] = t(() => JSON.parse(raw), 9);
const C = {}; D.cols.forEach((c, i) => { C[c] = i; });
const rows = D.rows, N = rows.length, MI = {}; D.months.forEach((m, i) => { MI[m] = i; });
console.log("lines", N, "columns", D.cols.length, "block", (raw.length / 1e6).toFixed(2) + " MB", "JSON.parse", tParse.toFixed(1) + " ms");
// ---- today's way (templates/views/lib/widgets/lines.js `cube`, the measure `amount`): one pass for the members to keep, one for the cells
function cubeNow(rows, k1c, k2c, keep) {
  const add = (a, r) => (a || 0) + r[C.amount]; let i, r, a, b, all, r1 = {}, r2 = {}, cell = {}, n1 = {};
  let t1 = null;
  if (keep) { const acc = {}; for (i = 0; i < rows.length; i++) { const k = rows[i][k1c]; acc[k] = add(acc[k], rows[i]); } const list = Object.keys(acc).map((k) => [k, acc[k]]).sort((x, y) => y[1] - x[1]); if (list.length > keep + 1) { t1 = {}; list.slice(0, keep).forEach((x) => { t1[x[0]] = 1; }); } }
  for (i = 0; i < rows.length; i++) { r = rows[i]; a = r[k1c]; b = k2c == null ? "" : r[k2c]; n1[a] = 1; if (t1 && !t1[a]) a = "~"; all = add(all, r); r1[a] = add(r1[a], r); if (k2c != null) { r2[b] = add(r2[b], r); cell[a + "|" + b] = add(cell[a + "|" + b], r); } }
  return { v1: r1, v2: r2, cell, total: all };
}
// ---- the same sums over columns: one typed array a column, keys as whole numbers, accumulators in Float64Array; the same order of adding
const [tCols, COL] = t(() => { const o = {}; D.cols.forEach((c, j) => { if (c === "amount" || c === "hours") { const f = new Float64Array(N); for (let i = 0; i < N; i++) f[i] = rows[i][j]; o[c] = f; } else if (c === "month") { const u = new Uint8Array(N); for (let i = 0; i < N; i++) u[i] = MI[rows[i][j]]; o[c] = u; } else { const u = new Uint16Array(N); for (let i = 0; i < N; i++) u[i] = rows[i][j]; o[c] = u; } }); return o; }, 9);
const card = {}; D.cols.forEach((c) => { card[c] = c === "month" ? D.months.length : c === "person" ? D.personIds.length : (D.dims[c] || []).length; });
function cubeCols(k1, k2, keep, sel) {
  const A = COL.amount, K1 = COL[k1], n1 = card[k1], K2 = k2 ? COL[k2] : null, n2 = k2 ? card[k2] : 0, M = sel ? sel.length : N;
  let t1 = null;
  if (keep) { const acc = new Float64Array(n1), seen = new Uint8Array(n1); for (let x = 0; x < M; x++) { const i = sel ? sel[x] : x; acc[K1[i]] += A[i]; seen[K1[i]] = 1; } const list = []; for (let k = 0; k < n1; k++) if (seen[k]) list.push([k, acc[k]]); list.sort((x, y) => y[1] - x[1]); if (list.length > keep + 1) { t1 = new Uint8Array(n1); list.slice(0, keep).forEach((x) => { t1[x[0]] = 1; }); } }
  const r1 = new Float64Array(n1 + 1), s1 = new Uint8Array(n1 + 1), r2 = k2 ? new Float64Array(n2) : null, s2 = k2 ? new Uint8Array(n2) : null, cell = k2 ? new Float64Array((n1 + 1) * n2) : null, sc = k2 ? new Uint8Array((n1 + 1) * n2) : null; let all = 0, any = false;
  for (let x = 0; x < M; x++) { const i = sel ? sel[x] : x, v = A[i]; let a = K1[i]; if (t1 && !t1[a]) a = n1; all += v; any = true; r1[a] += v; s1[a] = 1; if (k2) { const b = K2[i]; r2[b] += v; s2[b] = 1; cell[a * n2 + b] += v; sc[a * n2 + b] = 1; } }
  return { r1, s1, r2, s2, cell, sc, n1, n2, total: any ? all : undefined };
}
const same = (now, col) => { let bad = 0, n = 0; for (const k of Object.keys(now.v1)) { const i = k === "~" ? col.n1 : +k; n++; if (!col.s1[i] || !Object.is(now.v1[k], col.r1[i])) bad++; } if (col.r2) { for (const k of Object.keys(now.v2)) { n++; if (!Object.is(now.v2[k], col.r2[+k])) bad++; } for (const k of Object.keys(now.cell)) { const p = k.split("|"), i = p[0] === "~" ? col.n1 : +p[0]; n++; if (!Object.is(now.cell[k], col.cell[i * col.n2 + +p[1]])) bad++; } } n++; if (!Object.is(now.total, col.total)) bad++; return bad + " of " + n + " figures differ"; };
const Q = [["amount by month", "month", null, 0], ["by CoE", "coe", null, 0], ["by CoE and month", "coe", "month", 0], ["top 10 projects and the rest", "project", null, 10], ["by project and month", "project", "month", 0], ["by person and month", "person", "month", 0], ["top 12 cost centres by type", "cc", "type", 12]];
console.log("columns made from the lines once:", tCols.toFixed(1), "ms");
let sumNow = 0, sumCol = 0;
for (const [name, a, b, keep] of Q) {
  // today's month key is a text ("2026-01"); the rows are used as they are
  const [tn, rn] = t(() => cubeNow(rows, C[a], b ? C[b] : null, keep)), [tc, rc] = t(() => cubeCols(a, b, keep, null));
  // month keys differ in kind (text against index): compare through the month's index
  const fix = (o) => { const out = {}; for (const k of Object.keys(o)) { const p = String(k).split("|").map((x) => (MI[x] != null ? MI[x] : x)); out[p.join("|")] = o[k]; } return out; };
  const now = { v1: a === "month" ? fix(rn.v1) : rn.v1, v2: b === "month" ? fix(rn.v2) : rn.v2, cell: b === "month" || a === "month" ? fix(rn.cell) : rn.cell, total: rn.total };
  sumNow += tn; sumCol += tc;
  console.log(name.padEnd(34), "today", tn.toFixed(2).padStart(7), "ms   columns", tc.toFixed(2).padStart(6), "ms   x" + (tn / tc).toFixed(1).padStart(5), "  ", same(now, rc));
}
console.log("seven questions together: today", sumNow.toFixed(1), "ms, columns", sumCol.toFixed(1), "ms");
// ---- a filter: today a new array of rows per filter (rows.filter), then the cube; columns: a list of line numbers, then the same sums
const coe0 = 0; const [tf1, fr] = t(() => rows.filter((r) => r[C.coe] === coe0)), [tf2, sel] = t(() => { const K = COL.coe, out = new Uint32Array(N); let n = 0; for (let i = 0; i < N; i++) if (K[i] === coe0) out[n++] = i; return out.subarray(0, n); });
const [tfn, rfn] = t(() => cubeNow(fr, C.project, C.month, 0)), [tfc, rfc] = t(() => cubeCols("project", "month", 0, sel));
const fixm = (o) => { const out = {}; for (const k of Object.keys(o)) { const p = String(k).split("|").map((x) => (MI[x] != null ? MI[x] : x)); out[p.join("|")] = o[k]; } return out; };
console.log("one CoE picked (" + fr.length + " lines): filter", tf1.toFixed(2), "->", tf2.toFixed(2), "ms; by project and month", tfn.toFixed(2), "->", tfc.toFixed(2), "ms  ", same({ v1: rfn.v1, v2: fixm(rfn.v2), cell: fixm(rfn.cell), total: rfn.total }, rfc));
// ---- people counted once (a set a group): today an object a group, columns a stamp array (person -> the last group it was counted in is not enough for several groups: a bitset a group)
const [tpn, rpn] = t(() => { const acc = {}; for (let i = 0; i < N; i++) { const r = rows[i], k = r[C.coe]; const a = acc[k] || (acc[k] = {}); if (D.personIds[r[C.person]]) a[r[C.person]] = 1; } const out = {}; for (const k of Object.keys(acc)) out[k] = Object.keys(acc[k]).length; return out; });
const [tpc, rpc] = t(() => { const K = COL.coe, P = COL.person, n1 = card.coe, np = card.person, W = (np + 31) >>> 5, bits = new Uint32Array(n1 * W), out = new Uint32Array(n1), ok = new Uint8Array(np); for (let p = 0; p < np; p++) ok[p] = D.personIds[p] ? 1 : 0; for (let i = 0; i < N; i++) { const p = P[i]; if (!ok[p]) continue; const at = K[i] * W + (p >>> 5), bit = 1 << (p & 31); if (!(bits[at] & bit)) { bits[at] |= bit; out[K[i]]++; } } return out; });
let badp = 0; for (const k of Object.keys(rpn)) if (rpn[k] !== rpc[+k]) badp++;
console.log("people counted once, by CoE: today", tpn.toFixed(2), "ms, columns", tpc.toFixed(2), "ms  x" + (tpn / tpc).toFixed(1), " ", badp, "counts differ");
// ---- the order of adding matters: the same lines added in another order, or through sub-totals, are not always the same number
const byMonth = cubeCols("month", null, 0, null), cm = cubeCols("coe", "month", 0, null); let drift = 0, worst = 0, cents = 0;
for (let m = 0; m < card.month; m++) { let s = 0; for (let k = 0; k < card.coe; k++) s += cm.cell[k * card.month + m]; if (!Object.is(s, byMonth.r1[m])) { drift++; worst = Math.max(worst, Math.abs(s - byMonth.r1[m])); if (Math.round(s * 100) !== Math.round(byMonth.r1[m] * 100)) cents++; } }
console.log("a month's total made from its CoE sub-totals instead of its lines:", drift, "of", card.month, "differ in their last digits (largest difference", worst.toExponential(2) + "); differ once rounded to cents:", cents);
// whole numbers of cents add up the same in any order
const cents0 = new Float64Array(N); let notCents = 0; for (let i = 0; i < N; i++) { const c = Math.round(COL.amount[i] * 100); cents0[i] = c; if (Math.abs(COL.amount[i] * 100 - c) > 1e-6) notCents++; }
let exact = 0, off = 0, worstC = 0; { const acc = new Float64Array(card.month), K = COL.month; for (let i = 0; i < N; i++) acc[K[i]] += cents0[i]; for (let m = 0; m < card.month; m++) { const f = byMonth.r1[m], e = acc[m] / 100; if (Math.round(f * 100) === acc[m]) exact++; else { off++; } worstC = Math.max(worstC, Math.abs(f - e)); } }
console.log("amounts that are not whole cents:", notCents, "of", N, "; a month's total today against the exact sum in cents: the same to the cent in", exact, "of", card.month, "(largest difference", worstC.toExponential(2) + ")");
// ---- sizes: the block as it is, and as columns
const gz = (s) => zlib.gzipSync(Buffer.from(s), { level: 6 }).length;
const rowsJson = JSON.stringify(D.rows), colsObj = {}; D.cols.forEach((c, j) => { colsObj[c] = c === "month" ? Array.from(COL.month) : Array.from(COL[c]); });
const colsJson = JSON.stringify(colsObj), [tpr] = t(() => JSON.parse(rowsJson), 9), [tpc2] = t(() => JSON.parse(colsJson), 9);
const bin = Buffer.concat(D.cols.map((c) => Buffer.from(COL[c].buffer, COL[c].byteOffset, COL[c].byteLength))), b64 = bin.toString("base64");
const [tb64] = t(() => { const u = Uint8Array.from(Buffer.from(b64, "base64")); return u.length; }, 9);
console.log("the lines as rows:   ", (rowsJson.length / 1e6).toFixed(2), "MB,", (gz(rowsJson) / 1e3).toFixed(0), "KB gzipped, parsed in", tpr.toFixed(1), "ms");
console.log("the lines as columns:", (colsJson.length / 1e6).toFixed(2), "MB,", (gz(colsJson) / 1e3).toFixed(0), "KB gzipped, parsed in", tpc2.toFixed(1), "ms");
console.log("columns as bytes in base64:", (b64.length / 1e6).toFixed(2), "MB,", (gz(b64) / 1e3).toFixed(0), "KB gzipped, decoded in", tb64.toFixed(1), "ms");
// memory: rows as arrays against typed columns
const mem = () => { global.gc && global.gc(); return process.memoryUsage().heapUsed + process.memoryUsage().arrayBuffers; };
console.log("typed columns hold", (D.cols.reduce((s, c) => s + COL[c].byteLength, 0) / 1e6).toFixed(2), "MB; the rows as arrays about", ((N * (16 * 8 + 16 + 24)) / 1e6).toFixed(1), "MB (16 slots, a header and the array each)");
