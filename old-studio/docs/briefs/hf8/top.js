const fs = require("fs"), p = JSON.parse(fs.readFileSync(process.argv[2])), by = {}, self = {}, incl = {};
p.nodes.forEach((n) => { by[n.id] = n; n.self = 0; });
p.samples.forEach((id, i) => { by[id].self += p.timeDeltas[i] || 0; });
const name = (n) => (n.callFrame.functionName || "(anon)") + ":" + (n.callFrame.lineNumber + 1);
const walk = (n, stack) => { const k = name(n); self[k] = (self[k] || 0) + n.self; let t = n.self; (n.children || []).forEach((c) => { t += walk(by[c], stack.concat(k)); }); if (stack.indexOf(k) < 0) incl[k] = (incl[k] || 0) + t; return t; };
walk(p.nodes[0], []);
const show = (o, n) => Object.keys(o).sort((a, b) => o[b] - o[a]).slice(0, n).map((k) => k + " " + Math.round(o[k] / 1000)).join("\n");
console.log("SELF\n" + show(self, 28) + "\n\nINCLUSIVE\n" + show(incl, 40));
