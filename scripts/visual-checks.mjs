import { chromium } from "playwright";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const viewportWidths = [1512, 1440, 1280, 1024, 768, 390, 375];
const output = "artifacts/visual-checks";
await mkdir(output, { recursive: true });

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 1512, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
const badResponses = [];
page.on("console", (message) => {
  if (message.type() === "error") errors.push(`console: ${message.text()}`);
});
page.on("pageerror", (error) => errors.push(`page: ${error.message}`));
page.on("response", (response) => {
  if (response.status() >= 400) badResponses.push(`${response.status()} ${response.url()}`);
});

await page.goto(baseUrl, { waitUntil: "networkidle" });
await page.locator("img").evaluateAll((nodes) => nodes.forEach((image) => { image.loading = "eager"; }));
await page.waitForFunction(
  () => [...document.images].every((image) => image.complete && image.naturalWidth > 0),
  { timeout: 60000 },
);
await page.locator("img").evaluateAll((nodes) => Promise.all(nodes.map((image) => image.decode().catch(() => undefined))));
await page.screenshot({ path: `${output}/homepage-1512.png`, fullPage: true });

// Keep direct visual evidence alongside the capture. Both images are rendered
// at the exact Figma canvas width before they are composed in Chromium.
const [figmaPng, localPng] = await Promise.all([
  readFile(`${output}/1-3552.png`),
  readFile(`${output}/homepage-1512.png`),
]);
const figmaDataUrl = `data:image/png;base64,${figmaPng.toString("base64")}`;
const localDataUrl = `data:image/png;base64,${localPng.toString("base64")}`;
const comparison = await browser.newPage({ viewport: { width: 3024, height: 900 }, deviceScaleFactor: 1 });
await comparison.setContent(`<!doctype html><html><head><style>
  * { box-sizing: border-box; } body { margin: 0; background: #fff; }
  .side-by-side { display: flex; width: 3024px; }
  .side-by-side img { display: block; width: 1512px; height: auto; }
  .overlay { position: relative; width: 1512px; }
  .overlay img { display: block; width: 1512px; height: auto; }
  .overlay img:last-child { position: absolute; inset: 0; opacity: .5; }
  .difference { position: relative; width: 1512px; background: #fff; }
  .difference img { display: block; width: 1512px; height: auto; }
  .difference img:last-child { position: absolute; inset: 0; mix-blend-mode: difference; }
</style></head><body><div id="mount"></div></body></html>`);
const comparisonViews = [
  ["figma-vs-local-side-by-side.png", "side-by-side"],
  ["figma-vs-local-overlay.png", "overlay"],
  ["figma-vs-local-difference.png", "difference"],
];
for (const [filename, className] of comparisonViews) {
  await comparison.locator("#mount").evaluate((mount, payload) => {
    mount.innerHTML = `<div class="${payload.className}"><img src="${payload.figma}" alt="Figma reference"><img src="${payload.local}" alt="Local implementation"></div>`;
  }, { className, figma: figmaDataUrl, local: localDataUrl });
  await comparison.screenshot({ path: `${output}/${filename}`, fullPage: true });
}
await comparison.close();

const widths = [];
for (const width of viewportWidths) {
  await page.setViewportSize({ width, height: 900 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(150);
  if (width !== 1512) {
    await page.screenshot({ path: `${output}/homepage-${width}.png`, fullPage: true });
  }
  widths.push(await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    height: document.documentElement.scrollHeight,
  })));
}

await page.setViewportSize({ width: 1512, height: 900 });
await page.evaluate(() => window.scrollTo(0, 0));
await page.keyboard.press("Tab");
const firstKeyboardTarget = await page.evaluate(() => ({
  tag: document.activeElement?.tagName,
  label: document.activeElement?.getAttribute("aria-label") || document.activeElement?.textContent?.trim(),
}));
await page.locator(".primary-button").click();
const ctaHash = await page.evaluate(() => window.location.hash);
await page.evaluate(() => window.scrollTo(0, 0));
const images = await page.locator("img").evaluateAll((nodes) => nodes.map((image) => ({
  src: image.currentSrc,
  loaded: image.complete && image.naturalWidth > 0,
})));

const result = {
  baseUrl,
  viewportWidths: widths,
  firstKeyboardTarget,
  ctaHash,
  imageCount: images.length,
  brokenImages: images.filter((image) => !image.loaded),
  consoleErrors: errors,
  badResponses,
};
await writeFile(`${output}/check-results.json`, `${JSON.stringify(result, null, 2)}\n`);
await browser.close();
console.log(JSON.stringify(result, null, 2));
