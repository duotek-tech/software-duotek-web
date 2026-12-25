// Renders the skyline film to JPEG frames: node render.mjs <landscape|portrait> <w> <h> <subsamples> <frames> <outDir>
import { chromium } from "playwright-core"; import fs from "node:fs";
const [v, w, h, sub, n, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: 400, height: 300 } });
await p.goto(`http://127.0.0.1:4810/film/index.html?v=${v}&w=${w}&h=${h}&sub=${sub}`); await p.waitForFunction("window.ready");
const t0 = Date.now();
for (let i = 0; i < +n; i++) { const d = await p.evaluate((t) => { renderAt(t); return grab("image/jpeg", 0.97); }, i / (n - 1)); fs.writeFileSync(`${out}/${String(i).padStart(4, "0")}.jpg`, Buffer.from(d, "base64")); }
console.log(v, n, "frames", ((Date.now() - t0) / 1000).toFixed(1) + "s"); await b.close();
