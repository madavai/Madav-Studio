// Accessibility basics at run time: controls without a name, pictures without words, text contrast below 4.5:1 (3:1 large), light and dark.
// The dashboard: the walk's own (step CL8; lib.js `WD`), where Chargeback, the Ops KPIs and People stood before the built-in pages left the code.
const { URL0, chromium, SETTLE, open, homeReady, dashReady, WD } = require("./lib.js");
(async () => {
  const browser = await chromium.launch(); const out = {};
  for (const scheme of ["light", "dark"]) for (const view of ["home", WD.key]) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: "reduce" });
    const o = await open(browser, "laptop", { ctx, dash: true }); const { pg } = o;
    await pg.goto(URL0 + "#" + view); await SETTLE(pg, 0, view === "home" ? homeReady : dashReady(view), 800);
    out[scheme + ":" + view] = await pg.evaluate(() => {
      const all = []; const walk = (r) => { r.querySelectorAll("*").forEach((e) => { all.push(e); if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document);
      const vis = (e) => { const r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false; const s = getComputedStyle(e); return s.visibility !== "hidden" && s.display !== "none" && +s.opacity > 0.05; };
      const name = (e) => (e.getAttribute("aria-label") || e.getAttribute("title") || e.textContent || e.getAttribute("alt") || "").trim() || (e.getAttribute("aria-labelledby") ? "x" : "") || (e.labels && e.labels.length ? "x" : "") || (e.querySelector && e.querySelector("img[alt]:not([alt=''])") ? "x" : "");
      const unnamed = all.filter((e) => e.matches("button, a[href], input:not([type=hidden]), select, textarea, [role=button]") && vis(e) && !name(e)).map((e) => (e.tagName + "#" + e.id + "." + String(e.className).slice(0, 30)));
      const imgs = all.filter((e) => e.tagName === "IMG" && vis(e) && !e.hasAttribute("alt")).length;
      const rgb = (c) => { const m = c.match(/[\d.]+/g); return m ? m.map(Number) : null; };
      const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
      const bgOf = (e) => { let n = e; while (n) { if (n.nodeType === 1) { const s = getComputedStyle(n); if (s.backgroundImage !== "none") return null; const c = rgb(s.backgroundColor); if (c && (c.length < 4 || c[3] > 0.95)) return c; } n = n.parentNode || n.host; } return [255, 255, 255]; };
      let checked = 0; const low = [];
      all.forEach((e) => { if (!vis(e)) return; const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()); if (!own) return; const s = getComputedStyle(e); const fg = rgb(s.color); const bg = bgOf(e); if (!fg || !bg || (fg.length > 3 && fg[3] < 0.95)) return; checked++;
        const L1 = lum(fg), L2 = lum(bg), cr = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05); const big = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && +s.fontWeight >= 700);
        if (cr < (big ? 3 : 4.5)) low.push(cr.toFixed(2) + " " + e.tagName + "." + String(e.className).slice(0, 24) + " '" + e.textContent.trim().slice(0, 24) + "'"); });
      const anim = all.filter((e) => { const s = getComputedStyle(e); return s.animationName !== "none" && s.animationPlayState === "running" && parseFloat(s.animationDuration) > 0.01 && vis(e); }).length;
      return { elements: all.length, unnamed: unnamed.length, unnamedEx: [...new Set(unnamed)].slice(0, 5), imgsNoAlt: imgs, textChecked: checked, lowContrast: low.length, lowEx: low.slice(0, 6), runningAnimationsUnderReducedMotion: anim };
    });
    console.error(scheme, view, JSON.stringify(out[scheme + ":" + view]).slice(0, 600));
    await ctx.close();
  }
  console.log(JSON.stringify(out)); await browser.close();
})();
