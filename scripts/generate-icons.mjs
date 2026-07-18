import sharp from "sharp";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const svg = readFileSync(join(__dirname, "../public/icons/icon.svg"));

const icons = [
  { name: "icon-72.png", size: 72 },
  { name: "icon-96.png", size: 96 },
  { name: "icon-128.png", size: 128 },
  { name: "icon-144.png", size: 144 },
  { name: "icon-152.png", size: 152 },
  { name: "icon-192.png", size: 192 },
  { name: "icon-384.png", size: 384 },
  { name: "icon-512.png", size: 512 },
  { name: "apple-touch-icon.png", size: 180 },
];

for (const { name, size } of icons) {
  await sharp(svg)
    .resize(size, size)
    .png()
    .toFile(join(__dirname, "../public/icons", name));

  console.log(`Generated ${name}`);
}

// Maskable icon with safe zone padding (~10%)
await sharp(svg)
  .resize(410, 410)
  .extend({
    top: 51,
    bottom: 51,
    left: 51,
    right: 51,
    background: { r: 245, g: 197, b: 24, alpha: 1 },
  })
  .png()
  .toFile(join(__dirname, "../public/icons/icon-maskable-512.png"));

console.log("Generated icon-maskable-512.png");
