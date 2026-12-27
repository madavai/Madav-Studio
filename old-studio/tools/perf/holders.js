// Who holds what a gesture left behind (plan step PF7; the deep review's P13): the gesture done a few times, the garbage collected,
// then a heap snapshot read here: every detached element (an element off the page that something still holds) is counted, and for a
// sample of them the shortest path of references from a root of the heap is written out, so the holder is named before anything is
// let go.
//
//   node tools/perf/holders.js <gesture> [rounds=4]      gesture: editor, dashedit, gallery, present
//
// Build first (python3 -m engine build) and serve (node tools/perf/serve.js); PERF_URL names another address.
const { URL0, chromium, SETTLE, homeReady, dashReady, WD } = require("./lib.js");      // the dashboard of `dashedit`: the walk's own (step CL8), Chargeback before
const K = require("./slidekit.js");
const WHICH = process.argv[2] || "editor", N = +(process.argv[3] || 4);

async function snapshot(cdp) {
  const parts = []; const on = (m) => parts.push(m.chunk); cdp.on("HeapProfiler.addHeapSnapshotChunk", on);
  await cdp.send("HeapProfiler.enable"); await cdp.send("HeapProfiler.collectGarbage"); await cdp.send("HeapProfiler.collectGarbage");
  await cdp.send("HeapProfiler.takeHeapSnapshot", { reportProgress: false, captureNumericValue: false });
  cdp.off("HeapProfiler.addHeapSnapshotChunk", on); return JSON.parse(parts.join(""));
}
// the snapshot's nodes and edges, the paths from the roots to the detached elements (breadth first, weak edges left out)
function holders(s, sample) {
  const m = s.snapshot.meta, nf = m.node_fields.length, ef = m.edge_fields.length, NT = m.node_types[0], ET = m.edge_types[0];
  const N = s.nodes, E = s.edges, S = s.strings, count = N.length / nf;
  const iT = m.node_fields.indexOf("type"), iN = m.node_fields.indexOf("name"), iE = m.node_fields.indexOf("edge_count"), iD = m.node_fields.indexOf("detachedness");
  const eT = m.edge_fields.indexOf("type"), eN = m.edge_fields.indexOf("name_or_index"), eTo = m.edge_fields.indexOf("to_node");
  const first = new Uint32Array(count + 1); for (let i = 0, e = 0; i < count; i++) { first[i] = e; e += N[i * nf + iE] * ef; } first[count] = E.length;
  const name = (i) => { const t = NT[N[i * nf + iT]], n = S[N[i * nf + iN]]; return t === "string" ? "'" + n.slice(0, 30) + "'" : n.slice(0, 80); };
  const detached = []; for (let i = 0; i < count; i++) { const n = S[N[i * nf + iN]]; if ((iD >= 0 && N[i * nf + iD] === 2 && NT[N[i * nf + iT]] === "native") || /^Detached /.test(n)) detached.push(i); }
  const byName = {}; detached.forEach((i) => { const k = S[N[i * nf + iN]].replace(/^Detached /, ""); byName[k] = (byName[k] || 0) + 1; });
  // breadth first from the root (node 0): the parent and the edge that reached each node
  const par = new Int32Array(count).fill(-1), via = new Int32Array(count).fill(-1); par[0] = 0; const q = [0];
  for (let h = 0; h < q.length; h++) { const i = q[h]; for (let e = first[i]; e < first[i + 1]; e += ef) { const t = ET[E[e + eT]]; if (t === "weak" || t === "shortcut") continue; if (/^Weak(Map|Set)$/.test(S[N[i * nf + iN]]) && S[E[e + eN]] === "table") continue; if (t === "internal" && typeof S[E[e + eN]] === "string" && /part of key/.test(S[E[e + eN]])) continue;      /* a weak table holds nothing */ const to = E[e + eTo] / nf; if (par[to] >= 0) continue; par[to] = i; via[to] = e; q.push(to); } }
  const edgeName = (e) => { const t = ET[E[e + eT]], v = E[e + eN]; return t === "element" || t === "hidden" ? "[" + v + "]" : t === "internal" && typeof v === "number" ? "<" + v + ">" : S[v]; };
  const paths = {}; let shown = 0;
  for (const i of detached) {
    if (par[i] < 0) continue; const chain = []; let x = i, guard = 0;
    while (x !== 0 && guard++ < 60) { chain.push(name(x) + (via[x] >= 0 ? " <-" + edgeName(via[x]) + "-" : "")); x = par[x]; }
    // the part of the path nearest the root names the holder: the last JS objects before the DOM
    const key = chain.slice(-24).reverse().join("  ");
    paths[key] = (paths[key] || 0) + 1; if (++shown > 4000) break;
  }
  const top = Object.entries(paths).sort((a, b) => b[1] - a[1]).slice(0, sample);
  return { detached: detached.length, byName: Object.entries(byName).sort((a, b) => b[1] - a[1]).slice(0, 12), paths: top };
}

(async () => {
  const browser = await chromium.launch(); const o = await K.start(browser, "laptop", { dash: true }); const { pg, cdp } = o; const wait = (ms) => pg.waitForTimeout(ms);
  await pg.goto(URL0 + "#home"); await SETTLE(pg, 0, homeReady);
  let round;
  if (WHICH === "dashedit") {
    await pg.evaluate((k) => { location.hash = "#" + k; }, WD.key); await SETTLE(pg, await pg.evaluate(() => performance.now()), dashReady());
    round = async () => { await pg.evaluate(() => document.getElementById("portal-edit").click()); await (await pg.waitForSelector("#ed-done")).dispose(); await wait(350); await pg.click("#ed-done"); await wait(350); };
  } else {
    const D = await K.deck30(pg), sid = D.slides[1];
    await K.fill(pg, sid, [{ id: "oq000000", k: "shape", p: "rect", x: 0.5, y: 1.5, w: 2, h: 1, t: "A shape" }, { id: "oq000001", k: "text", x: 3, y: 1.5, w: 3, h: 1, paras: [{ t: "Some words" }] }]);
    if (WHICH === "editor") { await pg.evaluate((k) => { location.hash = "#slide-" + k; }, sid); await wait(1200); round = async () => { await K.edit(pg, sid); await wait(150); await K.done(pg); }; }
    else if (WHICH === "gallery") { await K.edit(pg, sid); round = async () => { await pg.click("#ed-tool-steps"); await (await pg.waitForSelector("#ed-sg-make")).dispose(); await wait(250); await pg.keyboard.press("Escape"); await wait(250); }; }
    else { const dk = D.slides.map((s) => "slide-" + s); round = async () => { await pg.evaluate((k) => PORTAL.shell.present.deck(k, k[0]), dk); await wait(500); await pg.keyboard.press("ArrowRight"); await wait(250); await pg.keyboard.press("Escape"); await wait(500); }; }
  }
  for (let i = 0; i < N; i++) await round(i);
  await wait(2000);
  const r = holders(await snapshot(cdp), 12);
  console.log(JSON.stringify(Object.assign({ gesture: WHICH, rounds: N, errors: o.errors.slice(0, 5) }, r), null, 1));
  await browser.close();
})();
