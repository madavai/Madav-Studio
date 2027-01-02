// a dashboard and a presentation downloaded the way a person gets them, from each build: node files.mjs <old|now>
import path from 'node:path'; import fs from 'node:fs'; import { chromium, open, ROOT } from './lib.mjs';
const which = process.argv[2], b = await chromium.launch(), a = await open(b, which, { goto: 'https://portal.test/index.html#home' }), p = a.page, f = () => p.mainFrame();
await a.ready(f()); for (let i = 0; i < 200 && !await p.evaluate(() => PORTAL.shell.decks.list().length > 0).catch(() => false); i++) await p.waitForTimeout(100); await p.waitForTimeout(1200); await p.reload(); await a.ready(f()); await p.waitForTimeout(800);
const keys = await p.evaluate(() => PORTAL.assist.read().then((r) => r.documents.map((d) => [d.key, d.kind, d.name])));
const dash = keys.find((k) => k[1] === 'dashboard')[0], slide = await p.evaluate(() => 'slide-' + PORTAL.shell.decks.list()[0].slides[0]); console.log(which, dash, slide);
for (const [name, key] of [['dashboard', dash], ['presentation', slide]]) {
  await p.evaluate((k) => { location.hash = '#' + k; }, key); await p.waitForTimeout(3000);
  await p.click('#portal-save'); await p.waitForSelector('#dl-go'); await p.waitForTimeout(500); const kinds = await p.evaluate(() => [...document.querySelectorAll('[id^="dl-as-"]')].map((x) => x.id)); await p.click('#dl-as-html').catch(() => console.log('no html')); await p.waitForTimeout(300);
  const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 60000 }), p.click('#dl-go')]), to = path.join(ROOT[which], '../' + name + '.html'); await dl.saveAs(to); console.log(which, name, dl.suggestedFilename(), fs.statSync(to).size, kinds.join()); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
}
console.log('errors', a.errors); await b.close();
