import { access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const requiredActiveAssets = [
  "public/images/hero-panel-arch.webp",
  "public/images/hero-panel-craft.webp",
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
