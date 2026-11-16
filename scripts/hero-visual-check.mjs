import { chromium } from "playwright";
import { readFile } from "node:fs/promises";

const dir = "artifacts/visual-checks";
const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 1512, height: 900 }, deviceScaleFactor: 1 });
await page.goto(process.env.BASE_URL ?? "http://127.0.0.1:3000", { waitUntil: "networkidle" });
await page.addStyleTag({ content: ".services { visibility: hidden !important; }" });
await page.locator(".hero img").evaluateAll((images) => Promise.all(images.map((img) => img.decode())));
const hero = await page.locator(".hero").boundingBox();
if (!hero || hero.x !== 0 || hero.y !== 112 || hero.width !== 1512 || hero.height !== 712) {
  throw new Error(`Unexpected Hero bounds: ${JSON.stringify(hero)}`);
}
await page.screenshot({ path: `${dir}/hero-after-1512.png`, clip: hero });

const reference = `data:image/png;base64,${(await readFile(`${dir}/1-3556.png`)).toString("base64")}`;
const local = `data:image/png;base64,${(await readFile(`${dir}/hero-after-1512.png`)).toString("base64")}`;
await page.setViewportSize({ width: 3024, height: 712 });
await page.setContent(`<!doctype html><html><body style="margin:0"><canvas id="result"></canvas></body></html>`);
const stats = await page.evaluate(async ({ reference, local }) => {
  const load = (url) => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
  const [figma, website] = await Promise.all([load(reference), load(local)]);
  const canvas = document.querySelector("#result");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  canvas.width = 3024;
  canvas.height = 712;
  ctx.drawImage(figma, 0, 0);
  ctx.drawImage(website, 1512, 0);
  const a = ctx.getImageData(0, 0, 1512, 712).data;
  const b = ctx.getImageData(1512, 0, 1512, 712).data;
  let total = 0;
  for (let i = 0; i < a.length; i += 4) {
    total += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]);
  }
  return { meanAbsoluteRgbDifference: total / (1512 * 712 * 3) };
}, { reference, local });
await page.screenshot({ path: `${dir}/hero-side-by-side-1512.png` });
await page.locator("#result").evaluate(async (canvas, { reference, local }) => {
  const load = (url) => new Promise((resolve) => { const img = new Image(); img.onload = () => resolve(img); img.src = url; });
  const [figma, website] = await Promise.all([load(reference), load(local)]);
  canvas.width = 1512;
  canvas.height = 712;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(figma, 0, 0);
  ctx.globalAlpha = 0.5;
  ctx.drawImage(website, 0, 0);
}, { reference, local });
await page.setViewportSize({ width: 1512, height: 712 });
await page.screenshot({ path: `${dir}/hero-overlay-1512.png` });
console.log(JSON.stringify({ hero, ...stats }, null, 2));
await browser.close();
