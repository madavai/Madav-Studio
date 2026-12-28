// Scenario 4's browsers (step SC-load): n real browsers open the page at a slow phone's speed and report when the first drawing
// came (first-contentful-paint). A phone: 393 by 851 points, a touch screen, a processor four times slower than this one. At the copy (`origin` given) they open its address; dry (no origin) they open site/index.html
// served from disk at a stand-in address, with nothing sent anywhere. Needs Playwright (npm ci).
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const SITE = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "..", "site");
const STANDIN = "https://copy.standin.invalid";
export async function phones(origin, n) {
  const { chromium } = createRequire(import.meta.url)("playwright");
  const browser = await chromium.launch(), times = [];
  try {
    await Promise.all(Array.from({ length: n }, async () => {
      const ctx = await browser.newContext({ viewport: { width: 393, height: 851 }, deviceScaleFactor: 2.75, isMobile: true, hasTouch: true, serviceWorkers: "block" });
      if (!origin) await ctx.route("**/*", (route) => { const u = new URL(route.request().url());
        if (u.origin !== STANDIN) return route.fulfill({ status: 404, body: "" });
        const p = path.join(SITE, u.pathname === "/" ? "index.html" : decodeURIComponent(u.pathname));
        if (u.pathname.startsWith("/api/") || !fs.existsSync(p) || fs.statSync(p).isDirectory()) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, body: fs.readFileSync(p), contentType: p.endsWith(".js") ? "text/javascript" : p.endsWith(".html") ? "text/html" : undefined }); });
      const page = await ctx.newPage(), cdp = await ctx.newCDPSession(page);
      await cdp.send("Network.enable");   // a slow phone's network: 400 ms, 1.6 Mbit/s down, 750 kbit/s up
      await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 400, downloadThroughput: 200000, uploadThroughput: 94000 });
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await page.goto((origin || STANDIN) + "/", { waitUntil: "load", timeout: 120000 }).catch(() => {});
      const t = await page.evaluate(() => { const e = performance.getEntriesByName("first-contentful-paint")[0]; return e ? e.startTime : null; }).catch(() => null);
      times.push(t == null ? 120000 : t); await ctx.close();
    }));
  } finally { await browser.close(); }
  const s = times.slice().sort((a, b) => a - b);
  return { n: s.length, p75: Math.round(s[Math.min(s.length - 1, Math.ceil(0.75 * s.length) - 1)]) };
}
