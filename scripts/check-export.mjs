import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");

for (const file of ["index.html", "404.html", "sitemap.xml", "robots.txt", "llms.txt", "google813758c08800d8a7.html", ".htaccess", "privacy/index.html"]) {
  await access(path.join(root, file));
}

const gscVerification = await readFile(path.join(root, "google813758c08800d8a7.html"), "utf8");
if (gscVerification !== "google-site-verification: google813758c08800d8a7.html") {
  throw new Error("out/google813758c08800d8a7.html contents do not match the original Google Search Console verification token");
}

const html = await readFile(path.join(root, "index.html"), "utf8");
for (const text of [
  "company runs on.",
  "Build different.",
  "Software, mobile app &amp; website development in Dubai, UAE",
  "Duotek designs and builds customer portals, booking systems, mobile apps and websites for businesses in Dubai and across the UAE.",
  "Duotek International LLC",
  "FinoVision",
  "Dr. Plus Home Healthcare",
  "Dr Plus Team",
  "Built by our software engineer",
  "Dr. Plus app, built by our software engineer",
  "Our software development process",
  "Mobile apps and websites, built for the real world.",
  "Software, app and web development services",
  "Will I own the website or software after development?",
  "Software, app and website FAQs",
  "build your software.",
  "Good things start with a conversation.",
  "DUOTEK",
  "Website Design &amp; Development",
  "Business &amp; Corporate Websites",
  "Custom Software Development",
  "Mobile App Development",
]) {
  if (!html.includes(text)) {
    throw new Error(`Export is missing expected content: ${text}`);
  }
}

if (!html.includes('"@type":"FAQPage"')) {
  throw new Error("Static export HTML is missing FAQPage structured data");
}
if (!html.includes('"@type":"OfferCatalog"') || !html.includes('"@type":"BreadcrumbList"')) {
  throw new Error("Static export HTML is missing OfferCatalog or BreadcrumbList structured data");
}
if (!html.includes("https://software.duotek.ae/images/og-software.jpg")) {
  throw new Error("Static export HTML is missing dedicated https://software.duotek.ae/images/og-software.jpg metadata");
}
if (!html.includes("Duotek Software builds custom software, iOS &amp; Android apps, websites and online stores for businesses in Dubai and across the UAE. Part of Duotek Group.")) {
  throw new Error("Static export HTML is missing the shared page, Open Graph and Twitter description");
}
const llmsBuf = await readFile(path.join(root, "llms.txt"));
const llmsText = llmsBuf.toString("utf8");
if ([...llmsBuf].some((byte) => byte > 127)) {
  throw new Error("out/llms.txt must contain strictly ASCII/UTF-8 safe characters");
}
if (!/\[[^\]]+\]\(https:\/\/[^)]+\)/.test(llmsText)) {
  throw new Error("out/llms.txt must contain valid Markdown links for AI discovery");
}
const htaccessText = await readFile(path.join(root, ".htaccess"), "utf8");
if (!htaccessText.includes("AddDefaultCharset UTF-8") || !htaccessText.includes("AddCharset utf-8")) {
  throw new Error("out/.htaccess is missing UTF-8 charset directives for static text files");
}
if (html.includes("og-parent.jpg")) {
  throw new Error("Obsolete og-parent.jpg reference found in exported HTML");
}
if (html.includes("lh3.googleusercontent.com") || html.includes("fonts.googleapis.com")) {
  throw new Error("Temporary Google-hosted image or font URL found in production HTML");
}
if (/sakura/i.test(html) || /sakura/i.test(llmsText)) {
  throw new Error("Removed Sakura Labs reference found in exported HTML or llms.txt");
}

async function assertNoSakuraInOut(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (/sakura/i.test(entry.name)) {
      throw new Error(`Removed Sakura asset found in build output: ${path.join(dir, entry.name)}`);
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await assertNoSakuraInOut(full);
    } else if (/\.(html|txt|xml|js|css|json)$/i.test(entry.name)) {
      const content = await readFile(full, "utf8");
      if (/sakura/i.test(content)) {
        throw new Error(`Removed Sakura reference found in build output file: ${full}`);
      }
    }
  }
}
await assertNoSakuraInOut(root);

const privacyHtml = await readFile(path.join(root, "privacy/index.html"), "utf8");
if (!privacyHtml.includes("Privacy Policy | Duotek Software") || !privacyHtml.includes("PRIVACY")) {
  throw new Error("Privacy page static export missing updated Privacy Policy identity");
}
if (/sakura/i.test(privacyHtml)) {
  throw new Error("Removed Sakura Labs reference found in exported privacy/index.html");
}

const notFoundHtml = await readFile(path.join(root, "404.html"), "utf8");
if (!notFoundHtml.includes("PAGE NOT") || !notFoundHtml.includes("FOUND.")) {
  throw new Error("404 static export missing unified editorial identity");
}
if (/sakura/i.test(notFoundHtml)) {
  throw new Error("Removed Sakura Labs reference found in exported 404.html");
}

const source = await readFile("lib/analytics.ts", "utf8");
if (!source.includes('"generate_lead"')) {
  throw new Error("Confirmed enquiry conversion event is missing from analytics source");
}

const sitemap = await readFile(path.join(root, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
if (urls.length !== 1 || urls[0] !== "https://software.duotek.ae/") {
  throw new Error("Sitemap must contain only the canonical homepage");
}

// Verify active project WebP assets & reject raw PNGs
const projectDir = path.join(root, "projects");
const projectFiles = await readdir(projectDir);
const requiredProjectAssets = ["drplus-healthcare", "drplus-team", "finovision"].flatMap((slug) => [
  `${slug}.webp`,
  `${slug}-960.webp`,
  `${slug}-mobile.webp`,
]);
const missingProjectAssets = requiredProjectAssets.filter((name) => !projectFiles.includes(name));
if (missingProjectAssets.length) {
  throw new Error(`Optimized project WebP files are missing from out/projects: ${missingProjectAssets.join(", ")}`);
}
const forbiddenProjectAssets = projectFiles.filter((name) => /sakura/i.test(name));
if (forbiddenProjectAssets.length) {
  throw new Error(`Removed Sakura assets must not be exported to out/projects: ${forbiddenProjectAssets.join(", ")}`);
}
const rawProjectPngs = projectFiles.filter((name) => name.toLowerCase().endsWith(".png"));
if (rawProjectPngs.length) {
  throw new Error(`Unoptimized source PNGs must not be exported to out/projects: ${rawProjectPngs.join(", ")}`);
}

// Verify the opening film: three encodes, plus the stills that stand in for it
const filmFiles = await readdir(path.join(root, "film"));
const requiredFilmAssets = [
  "skyline-wide-1080.mp4",
  "skyline-wide-720.mp4",
  "skyline-tall-720.mp4",
  "still-night-wide.webp",
  ...["open", "discover", "design", "develop", "launch", "close"].flatMap((beat) => [
    `still-${beat}-wide.webp`,
    `still-${beat}-tall.webp`,
  ]),
];
const missingFilmAssets = requiredFilmAssets.filter((name) => !filmFiles.includes(name));
if (missingFilmAssets.length) {
  throw new Error(`Film assets missing from out/film: ${missingFilmAssets.join(", ")}`);
}

// Verify active service WebP assets
const servicesDir = path.join(root, "services");
const serviceFiles = await readdir(servicesDir);
const requiredServiceAssets = [
  "service-01-website",
  "service-02-corporate",
  "service-03-ecommerce",
  "service-04-webapps",
  "service-05-redesign",
  "service-06-maintenance",
  "service-07-mobile",
].flatMap((slug) => [`${slug}.webp`, `${slug}-768.webp`]);
const missingServiceAssets = requiredServiceAssets.filter((name) => !serviceFiles.includes(name));
if (missingServiceAssets.length) {
  throw new Error(`Service WebP files missing from out/services: ${missingServiceAssets.join(", ")}`);
}

// Verify active hero/meta imagery & reject unrelated/deprecated exports
const imageDir = path.join(root, "images");
const imageFiles = await readdir(imageDir);
for (const reqImg of [
  "hero-panel-arch.webp",
  "hero-panel-arch-480.webp",
  "hero-panel-craft.webp",
  "hero-panel-craft-320.webp",
  "og-software.jpg",
]) {
  if (!imageFiles.includes(reqImg)) {
    throw new Error(`Required image missing from out/images: ${reqImg}`);
  }
}
const forbiddenImages = imageFiles.filter(
  (name) => /tevvit|aurora|og-parent|^concept-|^hero-hardware|^hero-approved/i.test(name)
);
if (forbiddenImages.length) {
  throw new Error(`Obsolete or unrelated images must not be exported to out/images: ${forbiddenImages.join(", ")}`);
}

// Verify bundled Fontsource packages & CSS/WOFF2 emission
const packageJson = JSON.parse(await readFile("package.json", "utf8"));
const packageLock = JSON.parse(await readFile("package-lock.json", "utf8"));
const fontPackages = ["@fontsource-variable/mona-sans", "@fontsource-variable/dm-sans", "@fontsource/dm-mono"];
const missingFontPackages = fontPackages.filter(
  (name) => !packageJson.dependencies?.[name] || !packageLock.packages?.["node_modules/" + name]
);
const layout = await readFile("app/layout.tsx", "utf8");
const missingImports = fontPackages.filter((name) => !layout.includes(name));
if (!layout.includes("@fontsource-variable/mona-sans/wdth.css")) {
  missingImports.push("@fontsource-variable/mona-sans/wdth.css (variable width axis)");
}
if (missingFontPackages.length || missingImports.length) {
  throw new Error(
    `Fontsource integration incomplete. Missing packages: ${missingFontPackages.join(", ") || "none"}. Missing CSS imports: ${missingImports.join(", ") || "none"}.`
  );
}

const cssFiles = await readdir(path.join(root, "_next/static/css"));
const css = (
  await Promise.all(cssFiles.filter((file) => file.endsWith(".css")).map((file) => readFile(path.join(root, "_next/static/css", file), "utf8")))
).join("\n");
const mediaDir = path.join(root, "_next/static/media");
const media = await readdir(mediaDir);
const woffFiles = media.filter((file) => file.endsWith(".woff2"));
for (const family of ["Mona Sans Variable", "DM Sans Variable", "DM Mono"]) {
  if (!css.includes(family)) {
    throw new Error(`Local Fontsource CSS is missing ${family}`);
  }
}
if (woffFiles.length < 3) {
  throw new Error(`Expected local Fontsource WOFF2 assets in out/_next/static/media; found ${woffFiles.length}.`);
}

console.log("Static export structure, active optimized WebP assets, internal pages, and Fontsource assets verified.");
