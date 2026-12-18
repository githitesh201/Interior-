const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const mp = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mp.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await mp.waitForTimeout(3200);
  await mp.screenshot({ path: '/tmp/shots/mine4-mobile.png' });
  await browser.close();
  console.log('done');
})();
