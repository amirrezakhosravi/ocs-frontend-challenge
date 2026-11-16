import { chromium } from "playwright";

const phase = process.argv[2] ?? "after";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1512, height: 3000 }, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
await page.goto(process.env.BASE_URL ?? "http://127.0.0.1:3000", { waitUntil: "domcontentloaded" });
await page.evaluate(() => document.fonts.ready);
await page.locator(".price-section img").evaluateAll((images) => Promise.all(images.map((image) => image.decode())));
const bounds = await page.evaluate(() => {
  const rect = (element) => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return { x, y, width, height };
  };
  return {
    section: rect(document.querySelector(".price-section")),
    rows: [...document.querySelectorAll(".listing-row")].map(rect),
    cards: [...document.querySelectorAll(".vehicle-card")].map(rect),
    promos: [...document.querySelectorAll(".price-promo")].map(rect),
  };
});
await page.screenshot({ path: `artifacts/visual-checks/prices-${phase}-1512.png`, clip: { x: 116, y: 1862, width: 1280, height: 812 } });
const responsive = [];
for (const width of [1440, 1280, 1024, 768, 390, 375]) {
  await page.setViewportSize({ width, height: 1200 });
  responsive.push(await page.evaluate(() => ({ width: innerWidth, documentWidth: document.documentElement.scrollWidth })));
  if (phase === "after" && (width === 768 || width === 390)) {
    await page.locator(".price-section").screenshot({ path: `artifacts/visual-checks/prices-after-${width}.png` });
  }
}
await browser.close();
if (errors.length) throw new Error(errors.join("; "));
console.log(JSON.stringify({ bounds, responsive }, null, 2));
