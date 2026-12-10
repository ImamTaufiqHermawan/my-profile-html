/**
 * Render assets/og-image.html to assets/og-image.png at 1200x627.
 *
 * From the repo root, with Chrome installed:
 *   npm install --no-save playwright-core
 *   node scripts/render-og-image.mjs
 *
 * CHROME_PATH overrides the Chrome executable. The script checks that the
 * bundled fonts loaded, that no text line overflows the card, and that the
 * PNG is exactly 1200x627 and under 1 MB.
 */
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = path.join(root, "assets", "og-image.html");
const outPath = path.join(root, "assets", "og-image.png");
const width = 1200;
const height = 627;
const maxBytes = 1024 * 1024;

const executablePath =
  process.env.CHROME_PATH || "/usr/bin/google-chrome";

const browser = await chromium.launch({
  executablePath,
  args: ["--disable-dev-shm-usage", "--font-render-hinting=none"],
});

try {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });

  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "load" });

  const check = await page.evaluate(async () => {
    await document.fonts.ready;
    const faces = [...document.fonts].map((face) => ({
      family: face.family,
      weight: face.weight,
      status: face.status,
    }));

    const lines = [...document.querySelectorAll(".role .line, h1, .where, .logo")].map(
      (el) => ({
        text: el.textContent.replace(/\s+/g, " ").trim(),
        clientWidth: el.clientWidth,
        scrollWidth: el.scrollWidth,
      }),
    );

    return {
      faces,
      lines,
      docWidth: document.documentElement.scrollWidth,
      docHeight: document.documentElement.scrollHeight,
    };
  });

  const failedFaces = check.faces.filter((face) => face.status !== "loaded");
  if (failedFaces.length > 0) {
    throw new Error(`Fonts did not load: ${JSON.stringify(failedFaces)}`);
  }

  const overflow = check.lines.filter((line) => line.scrollWidth > line.clientWidth + 1);
  if (overflow.length > 0) {
    throw new Error(`Text overflows its box: ${JSON.stringify(overflow)}`);
  }

  if (check.docWidth !== width || check.docHeight !== height) {
    throw new Error(
      `Document is ${check.docWidth}x${check.docHeight}, expected ${width}x${height}`,
    );
  }

  await page.screenshot({
    path: outPath,
    type: "png",
    clip: { x: 0, y: 0, width, height },
  });
} finally {
  await browser.close();
}

const png = readFileSync(outPath);
if (png.length < 24 || png.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("Output is not a PNG");
}

const pngWidth = png.readUInt32BE(16);
const pngHeight = png.readUInt32BE(20);
if (pngWidth !== width || pngHeight !== height) {
  throw new Error(`PNG is ${pngWidth}x${pngHeight}, expected ${width}x${height}`);
}

if (png.length > maxBytes) {
  throw new Error(`PNG is ${png.length} bytes, over the 1 MB limit`);
}

console.log(
  `Wrote ${outPath} (${pngWidth}x${pngHeight}, ${png.length} bytes)`,
);
