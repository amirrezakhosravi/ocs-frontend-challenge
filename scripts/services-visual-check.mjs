import { chromium } from "playwright";

const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1512, height: 2050 }, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
await page.goto(process.env.BASE_URL ?? "http://127.0.0.1:4100", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.locator(".service-card__art img").evaluateAll((images) => Promise.all(images.map((image) => image.decode())));
const bounds = await page.locator(".service-card").evaluateAll((cards) => cards.map((card) => {
  const rect = (element) => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return { x, y, width, height };
  };
  return {
    card: rect(card),
    photo: rect(card.querySelector(".service-card__art")),
    body: rect(card.querySelector(".service-card__body")),
    title: rect(card.querySelector(".service-card__body h3")),
  };
}));
await page.screenshot({ path: "artifacts/visual-checks/services-after-1512.png", clip: { x: 116, y: 890, width: 1280, height: 916 } });
const responsive = [];
for (const width of [1440, 1280, 1024, 768, 390, 375]) {
  await page.setViewportSize({ width, height: 1200 });
  responsive.push(await page.evaluate(() => ({ width: innerWidth, documentWidth: document.documentElement.scrollWidth, cards: document.querySelectorAll(".service-card").length })));
  if (width === 768 || width === 390) {
    await page.locator(".services").screenshot({ path: `artifacts/visual-checks/services-after-${width}.png` });
  }
}
await browser.close();
if (errors.length) throw new Error(errors.join("; "));
console.log(JSON.stringify({ bounds, responsive }, null, 2));
