import { chromium } from "playwright-core";
const OUT = "D:/themerchhq/.shots";
const browser = await chromium.launch({ channel: "msedge", headless: true });

// mobile header + hero (viewport only, reveal already visible at top)
const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
await m.goto("http://localhost:3000", { waitUntil: "networkidle" });
await m.waitForTimeout(800);
await m.screenshot({ path: `${OUT}/m-top.png` }); // viewport only

// scroll mobile through to trigger reveals, then full page
for (let y = 0; y < 6000; y += 700) {
  await m.evaluate((yy) => window.scrollTo(0, yy), y);
  await m.waitForTimeout(180);
}
await m.evaluate(() => window.scrollTo(0, 0));
await m.waitForTimeout(400);
await m.screenshot({ path: `${OUT}/m-full.png`, fullPage: true });

await browser.close();
console.log("DONE");
