import sharp from "sharp";
import { access, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const input = path.join(root, "assets/stitch-original");
const output = path.join(root, "public/images");
const originals = {
  hero: ["hero_agency_showcase.jpg.jpeg", "concept-hero"],
  alcove: ["concept_hospitality.jpg.jpeg", "concept-alcove"],
  coffee: ["concept_commerce.jpg.jpeg", "concept-coffee"],
  vernacular: ["concept_studio_platform.jpg.jpeg", "concept-vernacular"],
};
const widths = [480, 768, 1024, 1376];

for (const [key, [filename, outputBase]] of Object.entries(originals)) {
  const source = path.join(input, filename);
  await access(source);
  const metadata = await sharp(source).metadata();
  if (metadata.width !== 1376 || metadata.height !== 768) {
    throw new Error(`${source} is ${metadata.width}×${metadata.height}; expected the supplied 1376×768 Stitch original.`);
  }
  await mkdir(output, { recursive: true });
  for (const width of widths) {
    await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 88, effort: 5 })
      .toFile(path.join(output, `${outputBase}-${width}.webp`));
  }
  console.log(`Optimized ${key} from ${filename}: 1376×768 → ${widths.join("/")}px WebP.`);
}

