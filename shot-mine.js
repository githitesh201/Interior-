const { chromium } = require("playwright");
const fs = require("fs");
const OUT = "/tmp/shots";
fs.mkdirSync(OUT, { recursive: true });
const PAGES = [
  { name: "home", path: "/" },
  { name: "collection", path: "/collections/furniture" },
  { name: "product", path: "/products/timbra" },
  { name: "about", path: "/pages/about" },
  { name: "project", path: "/pages/project/lupine" },
  { name: "partnership", path: "/pages/partnership/edelweiss" },
  { name: "faq", path: "/pages/faq" },
  { name: "interior", path: "/pages/interior-projects" },
  { name: "press", path: "/pages/press" },
  { name: "brand", path: "/pages/brand-campaign" },
];
(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox','--disable-dev-shm-usage'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  for (const { name, path } of PAGES) {
    const page = await ctx.newPage();
    try {
      await page.goto("http://localhost:3000" + path, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.waitForTimeout(3000);
      await page.screenshot({ path: `${OUT}/mine-${name}-top.png`, clip: { x: 0, y: 0, width: 1440, height: 900 } });
      await page.screenshot({ path: `${OUT}/mine-${name}-full.png`, fullPage: true });
      console.log(`ok mine-${name}`);
    } catch (e) { console.log(`FAIL mine-${name}: ${e.message.split("\n")[0]}`); }
    await page.close();
  }
  await browser.close();
})();
