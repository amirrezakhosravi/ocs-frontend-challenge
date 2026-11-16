import { chromium } from "playwright";
import { readFile } from "node:fs/promises";

const outDir = "artifacts/visual-checks";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1512, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
await page.goto(process.env.BASE_URL ?? "http://127.0.0.1:3000", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const bounds = await page.locator(".topbar").boundingBox();
if (!bounds || bounds.x !== 116 || bounds.y !== 24 || bounds.width !== 1280 || bounds.height !== 64) {
  throw new Error(`Unexpected Figma header bounds: ${JSON.stringify(bounds)}`);
}
const expectedControls = [
  [".login-link", 152, 40, 121, 32],
  [".topbar__consult", 289, 45, 62, 22],
  [".topbar__home", 1202, 45, 49, 22],
  [".topbar__brand-menu .brand-logo", 1267, 44, 93, 24],
];
for (const [selector, x, y, width, height] of expectedControls) {
  const actual = await page.locator(selector).boundingBox();
  if (!actual || actual.x !== x || actual.y !== y || actual.width !== width || actual.height !== height) {
    throw new Error(`${selector}: ${JSON.stringify(actual)}`);
  }
}
await page.locator(".topbar img").evaluateAll((images) => Promise.all(images.map((image) => image.decode())));
await page.screenshot({ path: `${outDir}/header-after-1512.png`, clip: { x: 0, y: 0, width: 1512, height: 112 } });
for (const width of [1440, 1280, 1024, 768, 390, 375]) {
  await page.setViewportSize({ width, height: 900 });
  const overflow = await page.evaluate(() => {
    const header = document.querySelector(".site-header");
    return header.scrollWidth > header.clientWidth;
  });
  if (overflow) throw new Error(`Header overflow at ${width}px`);
}
if (errors.length) throw new Error(`Browser errors: ${errors.join("; ")}`);
await browser.close();

const reference = `data:image/png;base64,${(await readFile(`${outDir}/1-3553.png`)).toString("base64")}`;
const local = `data:image/png;base64,${(await readFile(`${outDir}/header-after-1512.png`)).toString("base64")}`;
const comparisonBrowser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const comparisonPage = await comparisonBrowser.newPage({ viewport: { width: 3024, height: 112 }, deviceScaleFactor: 1 });
await comparisonPage.setContent('<html><body style="margin:0"><canvas id="comparison"></canvas></body></html>');
const difference = await comparisonPage.locator("#comparison").evaluate(async (canvas, { reference, local }) => {
  const load = (src) => new Promise((resolve) => { const image = new Image(); image.onload = () => resolve(image); image.src = src; });
  const [figma, website] = await Promise.all([load(reference), load(local)]);
  canvas.width = 3024;
  canvas.height = 112;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, 3024, 112);
  ctx.drawImage(figma, 0, 0);
  ctx.drawImage(website, 1512, 0);
  const a = ctx.getImageData(0, 0, 1512, 112).data;
  const b = ctx.getImageData(1512, 0, 1512, 112).data;
  let sum = 0;
  for (let i = 0; i < a.length; i += 4) sum += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]);
  return sum / (1512 * 112 * 3);
}, { reference, local });
await comparisonPage.screenshot({ path: `${outDir}/header-side-by-side-1512.png` });
console.log(JSON.stringify({ bounds, meanAbsoluteRgbDifference: difference }, null, 2));
await comparisonBrowser.close();
