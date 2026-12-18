/* Side-by-side verification: live kellywearstler.com vs local build.
   Usage: node shot5.js [name path ...]  (default set below) */
const { chromium } = require("playwright");
const fs = require("fs");

const OUT = "/tmp/shots";
fs.mkdirSync(OUT, { recursive: true });

const PAGES = process.argv.length > 2
  ? process.argv.slice(2).reduce((acc, v, i, a) => {
      if (i % 2 === 0) acc.push({ name: v, path: a[i + 1] });
      return acc;
    }, [])
  : [
      { name: "home", path: "/" },
      { name: "collection", path: "/collections/furniture" },
      { name: "product", path: "/products/timbra" },
      { name: "about", path: "/pages/about" },
      { name: "project", path: "/pages/project/lupine" },
      { name: "partnership", path: "/pages/partnership/edelweiss" },
      { name: "faq", path: "/pages/faq" },
      { name: "interior", path: "/pages/interior-projects" },
    ];

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36",
  });

  for (const { name, path } of PAGES) {
    for (const [tag, base] of [
      ["orig", "https://www.kellywearstler.com"],
      ["mine", "http://localhost:3000"],
    ]) {
      const page = await ctx.newPage();
      try {
        await page.goto(base + path, {
          waitUntil: "domcontentloaded",
          timeout: 45000,
        });
        // let intro/video settle
        await page.waitForTimeout(3500);
        // dismiss newsletter modal on orig if present (it needs scroll; skip)
        await page.screenshot({
          path: `${OUT}/${tag}-${name}-top.png`,
          clip: { x: 0, y: 0, width: 1440, height: 900 },
        });
        // full page (cap height)
        await page.screenshot({
          path: `${OUT}/${tag}-${name}-full.png`,
          fullPage: true,
        });
        console.log(`ok ${tag}-${name}`);
      } catch (e) {
        console.log(`FAIL ${tag}-${name}: ${e.message.split("\n")[0]}`);
      }
      await page.close();
    }
  }
  await browser.close();
})();
