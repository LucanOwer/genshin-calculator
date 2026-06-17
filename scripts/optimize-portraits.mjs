// Optimize raw portrait images into small WebP files for the character cards.
//
// Usage:
//   1. Drop raw images (any size/format) into portraits-src/, named by the
//      character id, eg portraits-src/cyno.png
//   2. Run: npm run portraits
//   3. Optimized files appear in public/portraits/<id>.webp
//
// Tune SIZE / QUALITY below if you want crisper or smaller images.

import { readdirSync, mkdirSync, statSync } from "node:fs";
import { join, parse } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SIZE = 256; // max width/height in pixels; cards display ~150px
const QUALITY = 82; // WebP quality, 0-100

const root = fileURLToPath(new URL("..", import.meta.url));
const srcDir = join(root, "portraits-src");
const outDir = join(root, "public", "portraits");

const INPUT_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"]);

mkdirSync(outDir, { recursive: true });

let inputs;
try {
  inputs = readdirSync(srcDir).filter((f) => INPUT_EXTS.has(parse(f).ext.toLowerCase()));
} catch {
  console.error(`No portraits-src/ folder found. Create it and add raw images.`);
  process.exit(1);
}

if (inputs.length === 0) {
  console.log("portraits-src/ has no images to optimize.");
  process.exit(0);
}

let totalIn = 0;
let totalOut = 0;

for (const file of inputs) {
  const id = parse(file).name;
  const inPath = join(srcDir, file);
  const outPath = join(outDir, `${id}.webp`);

  const inSize = statSync(inPath).size;
  await sharp(inPath)
    .resize(SIZE, SIZE, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(outPath);
  const outSize = statSync(outPath).size;

  totalIn += inSize;
  totalOut += outSize;
  const kb = (n) => `${(n / 1024).toFixed(0)}KB`;
  console.log(`${id.padEnd(18)} ${kb(inSize).padStart(7)} -> ${kb(outSize).padStart(7)}`);
}

const mb = (n) => `${(n / 1024 / 1024).toFixed(1)}MB`;
console.log(`\nOptimized ${inputs.length} image(s): ${mb(totalIn)} -> ${mb(totalOut)}`);
