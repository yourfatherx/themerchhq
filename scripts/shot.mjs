import { chromium } from "playwright-core";
import { mkdirSync } from "fs";

const OUT = "D:/themerchhq/.shots";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  channel: "msedge",
  headless: true,
});
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
// let scroll-reveal + fonts settle
await page.waitForTimeout(1200);

// full page
await page.screenshot({ path: `${OUT}/full.png`, fullPage: true });

// viewport-height section captures by id
const ids = [
  "top", "about", "services", "how",
  "projects", "clients", "journal", "start", "contact",
];
for (const id of ids) {
  const el = await page.$(`#${id}`);
  if (!el) { console.log(`MISS #${id}`); continue; }
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  try {
    await el.screenshot({ path: `${OUT}/sec-${id}.png` });
    console.log(`OK  #${id}`);
  } catch (e) {
    console.log(`ERR #${id}: ${e.message}`);
  }
}

// mobile pass
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await page.screenshot({ path: `${OUT}/mobile.png`, fullPage: true });

await browser.close();
console.log("DONE");
