import { access, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Generate compact 2x-ready hero UI variants cleanly from active WebP masters
async function ensureHeroVariants() {
  const targets = [
    {
      src: "public/images/hero-panel-craft.webp",
      out: "public/images/hero-panel-craft-320.webp",
      width: 320,
      height: 427,
      quality: 78,
    },
    {
      src: "public/images/hero-panel-arch.webp",
      out: "public/images/hero-panel-arch-480.webp",
      width: 480,
      height: 270,
      quality: 75,
    },
  ];

  for (const item of targets) {
    const outPath = path.join(root, item.out);
    try {
      await access(outPath);
    } catch {
      const buf = await sharp(path.join(root, item.src))
        .resize(item.width, item.height, { fit: "cover" })
        .webp({ quality: item.quality, effort: 6 })
        .toBuffer();
      await writeFile(outPath, buf);
    }
  }
}

await ensureHeroVariants();

const requiredActiveAssets = [
  "public/images/hero-panel-arch.webp",
  "public/images/hero-panel-arch-480.webp",
  "public/images/hero-panel-craft.webp",
  "public/images/hero-panel-craft-320.webp",
  "public/images/og-software.jpg",
  "public/icons/duotek-mark.png",
  "public/icons/apple-touch-icon.png",
  "public/services/service-01-website.webp",
  "public/services/service-01-website-768.webp",
  "public/services/service-02-corporate.webp",
  "public/services/service-02-corporate-768.webp",
  "public/services/service-03-ecommerce.webp",
  "public/services/service-03-ecommerce-768.webp",
  "public/services/service-04-webapps.webp",
  "public/services/service-04-webapps-768.webp",
  "public/services/service-05-redesign.webp",
  "public/services/service-05-redesign-768.webp",
  "public/services/service-06-maintenance.webp",
  "public/services/service-06-maintenance-768.webp",
  "public/services/service-07-mobile.webp",
  "public/services/service-07-mobile-768.webp",
  "public/projects/sakura-labs.webp",
  "public/projects/sakura-labs-960.webp",
  "public/projects/sakura-labs-mobile.webp",
  "public/projects/drplus-healthcare.webp",
  "public/projects/drplus-healthcare-960.webp",
  "public/projects/drplus-healthcare-mobile.webp",
  "public/projects/drplus-team.webp",
  "public/projects/drplus-team-960.webp",
  "public/projects/drplus-team-mobile.webp",
  "public/projects/finovision.webp",
  "public/projects/finovision-960.webp",
  "public/projects/finovision-mobile.webp",
];

for (const rel of requiredActiveAssets) {
  await access(path.join(root, rel));
}

console.log(`Verified ${requiredActiveAssets.length} active production website image assets.`);
