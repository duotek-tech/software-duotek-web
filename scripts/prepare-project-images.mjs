import sharp from "sharp";
import { access, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "assets/projects-originals");
const outDir = path.join(root, "public/projects");

const specs = [
  {
    source: "Sakura Labs Neon Tech Showcase-1.png",
    slug: "sakura-labs",
    mobileCrop: { left: 745, top: 0, width: 1090, height: 841 },
  },
  {
    source: "Dr.Plus Home Healthcare Hero.png",
    slug: "drplus-healthcare",
    mobileCrop: { left: 560, top: 30, width: 1085, height: 890 },
  },
  {
    source: "Dr.Plus Team HRM Application Showcase.png",
    slug: "drplus-team",
    mobileCrop: { left: 540, top: 35, width: 1045, height: 910 },
  },
  {
    source: "Finovision Clarity Across Every Part-2.png",
    slug: "finovision",
    mobileCrop: { left: 695, top: 0, width: 1140, height: 841 },
  },
];

await mkdir(outDir, { recursive: true });

for (const item of specs) {
  const srcPath = path.join(srcDir, item.source);
  await access(srcPath);
  const meta = await sharp(srcPath).metadata();
  if (!meta.width || !meta.height) {
    throw new Error(`Unable to read image dimensions for ${item.source}`);
  }

  // Full aspect-ratio production WebP
  await sharp(srcPath)
    .webp({ quality: 90, effort: 5 })
    .toFile(path.join(outDir, `${item.slug}.webp`));

  // Compact tablet/medium full-frame WebP
  await sharp(srcPath)
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 88, effort: 5 })
    .toFile(path.join(outDir, `${item.slug}-960.webp`));

  // Device-focused mobile crop (keeps embedded UI readable on narrow phone screens)
  const crop = {
    left: Math.max(0, Math.min(item.mobileCrop.left, meta.width - 10)),
    top: Math.max(0, Math.min(item.mobileCrop.top, meta.height - 10)),
    width: Math.min(item.mobileCrop.width, meta.width - item.mobileCrop.left),
    height: Math.min(item.mobileCrop.height, meta.height - item.mobileCrop.top),
  };

  await sharp(srcPath)
    .extract(crop)
    .resize({ width: 900, withoutEnlargement: true })
    .webp({ quality: 90, effort: 5 })
    .toFile(path.join(outDir, `${item.slug}-mobile.webp`));

  console.log(
    `Generated ${item.slug}.webp (${meta.width}x${meta.height}), ${item.slug}-960.webp, and ${item.slug}-mobile.webp (${crop.width}x${crop.height} crop)`
  );
}
