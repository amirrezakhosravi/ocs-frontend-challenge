import { chromium } from "playwright";
import { readFile } from "node:fs/promises";

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 1512, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
await page.goto(process.env.BASE_URL ?? "http://127.0.0.1:3000", { waitUntil: "networkidle" });
await page.addStyleTag({ content: ".services { visibility: hidden !important; }" });

const variants = [
  ["امور گمرکی", "4-7552"],
  ["خودرو", "4-7555"],
  ["کشنده", "4-7558"],
  ["حمل بین‌الملل", "4-7561"],
];
for (const [label, node] of variants) {
  const tab = page.getByRole("tab", { name: label });
  await tab.click();
  await page.waitForFunction((name) => [...document.querySelectorAll('[role="tab"]')].some((button) => button.textContent === name && button.getAttribute("aria-selected") === "true"), label);
  if (await tab.getAttribute("aria-selected") !== "true") throw new Error(`${label} did not activate`);
  await page.locator(".hero__visual img").evaluate((image) => image.decode());
  const slider = page.locator(".hero__inner");
  const bounds = await slider.boundingBox();
  if (!bounds || bounds.width !== 1280 || bounds.height !== 504) throw new Error(`${label}: ${JSON.stringify(bounds)}`);
  await slider.screenshot({ path: `artifacts/visual-checks/slider-${node}.png` });
  console.log(JSON.stringify({ label, bounds, image: await page.locator(".hero__visual img").getAttribute("src"), heading: await page.locator("#hero-title").innerText() }));
}
await page.getByRole("tab", { name: "کشنده" }).focus();
await page.keyboard.press("ArrowLeft");
if (await page.getByRole("tab", { name: "حمل بین‌الملل" }).getAttribute("aria-selected") !== "true") {
  throw new Error("RTL keyboard navigation failed");
}
await page.locator(":focus").evaluate((element) => element.blur());
for (const width of [1440, 1280, 1024, 768, 390, 375]) {
  await page.setViewportSize({ width, height: 900 });
  const overflow = await page.evaluate(() => {
    const slider = document.querySelector(".hero__inner");
    const tabs = document.querySelector(".hero__tabs");
    return {
      slider: slider?.scrollWidth > slider?.clientWidth,
      tabs: tabs?.scrollWidth > tabs?.clientWidth,
    };
  });
  console.log(JSON.stringify({ width, overflow }));
  if (width === 375) await page.locator(".hero").screenshot({ path: "artifacts/visual-checks/slider-mobile-375.png" });
}
const autoPage = await browser.newPage({ viewport: { width: 1512, height: 900 }, deviceScaleFactor: 1 });
await autoPage.goto(process.env.BASE_URL ?? "http://127.0.0.1:3000", { waitUntil: "networkidle" });
await autoPage.waitForTimeout(5250);
if (await autoPage.getByRole("tab", { name: "کشنده" }).getAttribute("aria-selected") !== "true") {
  throw new Error("Five-second automatic advance failed");
}
await autoPage.close();
if (errors.length) throw new Error(`Browser errors: ${errors.join("; ")}`);
await browser.close();

const comparisonBrowser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const comparisonPage = await comparisonBrowser.newPage({ viewport: { width: 2560, height: 504 }, deviceScaleFactor: 1 });
for (const [, node] of variants) {
  const reference = `data:image/png;base64,${(await readFile(`artifacts/visual-checks/${node}.png`)).toString("base64")}`;
  const local = `data:image/png;base64,${(await readFile(`artifacts/visual-checks/slider-${node}.png`)).toString("base64")}`;
  await comparisonPage.setContent('<html><body style="margin:0"><canvas id="comparison"></canvas></body></html>');
  await comparisonPage.locator("#comparison").evaluate(async (canvas, { reference, local }) => {
    const load = (url) => new Promise((resolve) => { const image = new Image(); image.onload = () => resolve(image); image.src = url; });
    const [figma, website] = await Promise.all([load(reference), load(local)]);
    canvas.width = 2560;
    canvas.height = 504;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, 0, 504);
    gradient.addColorStop(0, "#f8fdff");
    gradient.addColorStop(1, "#e1f4ff");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1280, 504);
    ctx.drawImage(figma, 0, 0);
    ctx.drawImage(website, 1280, 0);
  }, { reference, local });
  await comparisonPage.screenshot({ path: `artifacts/visual-checks/slider-side-by-side-${node}.png` });
}
await comparisonBrowser.close();
