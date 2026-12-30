// Notes which of the moved files a check reads.
const fs = require('fs'), path = require('path'), F = /(^|\/)((notice|sortcard|thennow|timeplay|versdiff|versions|sources|beside)\.js|(notice-counts|sortcard-order|thennow-years|timeplay-months|versdiff-two|versions-rows|sources-columns|widgets-beside)[\w-]*\.js)$/, seen = new Set();
const note = (p) => { try { p = String(p); if (F.test(p) && !/\/site\//.test(p) && !seen.has(p)) { seen.add(p); fs.appendFileSync(process.env.READS, path.basename(p) + '\n'); } } catch {} };
for (const k of ['readFileSync', 'readFile']) { const was = fs[k]; fs[k] = function (p) { note(p); return was.apply(this, arguments); }; }
const rp = fs.promises.readFile; fs.promises.readFile = function (p) { note(p); return rp.apply(this, arguments); };
require('module').syncBuiltinESMExports();
