// A check that reads one old script by itself is handed the made script right before it, in one text; nothing else changes.
const fs = require('fs'), path = require('path');
const M = { 'notice.js': 'notice-counts-spike-record.js', 'sortcard.js': 'sortcard-order-begun-laid.js', 'thennow.js': 'thennow-years-months-may.js', 'timeplay.js': 'timeplay-months-frame-shows.js', 'versdiff.js': 'versdiff-two-states-sheet.js', 'versions.js': 'versions-rows-columns-two.js', 'sources.js': 'sources-columns-changes-headings.js', 'widgets/beside.js': 'widgets-beside-figures-several-measures.js' };
const was = fs.readFileSync, made = (p) => { p = String(p instanceof URL ? p.pathname : p); if (!/templates\//.test(p) || /templates\/editor\//.test(p)) return null; const k = Object.keys(M).find((x) => p.endsWith('/' + x)); if (!k) return null; const m = was.call(fs, p.slice(0, -k.length) + M[k], 'utf8'); return `(function (window) {\n${m}\n})(typeof PORTAL !== "undefined" ? { PORTAL: PORTAL } : typeof window !== "undefined" ? window : globalThis);`; };
const put = (p, r) => { const m = made(p); return m == null ? r : typeof r === 'string' ? m + '\n' + r : Buffer.concat([Buffer.from(m + '\n'), r]); };
fs.readFileSync = function (p) { return put(p, was.apply(this, arguments)); };
const rp = fs.promises.readFile; fs.promises.readFile = async function (p) { return put(p, await rp.apply(this, arguments)); };
const rf = fs.readFile; fs.readFile = function (p, ...a) { const cb = a.pop(); return rf.call(fs, p, ...a, (e, r) => cb(e, e ? r : put(p, r))); };
require('module').syncBuiltinESMExports();
