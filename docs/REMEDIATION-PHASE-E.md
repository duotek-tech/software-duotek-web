# Post-Audit Remediation — Phase E: Performance, Accessibility & AI Readiness Report

Controlled performance, accessibility, CLS, responsive media, and Agentic Browsing remediation based on the December 16, 2026 PageSpeed Insights findings and Lighthouse `13.8.0` diagnostics for `https://software.duotek.ae/`.

---

## 1. Production Baseline (Dec 16, 2026)

### Owner-Captured Production PageSpeed Insights Baseline
- **Mobile**: Performance `88`, Accessibility `97`, Best Practices `100`, SEO `100`, Agentic Browsing `2/4` (`FCP 1.1s`, `LCP 3.7s`, `TBT 0ms`, `CLS 0.027`, `Speed Index 3.6s`).
- **Desktop**: Performance `96`, Accessibility `100`, Best Practices `100`, SEO `100`, Agentic Browsing `1/4` (`FCP 0.4s`, `LCP 0.8s`, `TBT 0ms`, `CLS 0.001`, `Speed Index 1.9s`).

### Comparable Controlled Local Lighthouse `13.8.0` Baseline (Gzipped `out/`, Pre-Phase E)
*(Note: Google PageSpeed Insights v5 API returned `HTTP 429` daily quota exhausted without key, and Hostinger WAF returned `403` to Lighthouse CLI's default headless User-Agent against live `software.duotek.ae`; therefore, controlled 3-run median comparisons were executed identically via official Lighthouse `13.8.0` against gzip-compressed `out/`.)*

- **Mobile Baseline**: Performance `85`, Accessibility `97`, Best Practices `100`, SEO `100`, Agentic Browsing `67%` (`FCP 1.21s`, `LCP 4.36s` on `p.hero-subcopy`, `CLS 0.0267`, `TBT 31.5ms`, `SI 1.88s`, image savings `123 KiB`).
- **Desktop Baseline**: Performance `99`, Accessibility `100`, Best Practices `100`, SEO `100`, Agentic Browsing `33%` (`FCP 0.33s`, `LCP 0.86s`, `CLS 0.0008`, `TBT 0ms`, `SI 0.63s`, image savings `213 KiB`).

---

## 2. Root Causes Identified

1. **Mobile LCP Delay (`4.36s` / `3.7s` PSI)**:
   - Both `p.hero-subcopy` (`opacity: 0` in `data-hero-prep="1"` and GSAP `0.48s` stagger delay) and foreground mobile hero surface `.hero-m-slot-center .hero-m-enter` (`hero-panel-craft.webp`, `opacity: 0` until `0.24s -> 0.92s` GSAP entrance) prevented Chrome from registering above-the-fold LCP at initial paint—plus slow-4G React hydration reset hero elements back to `opacity: 0` after CSS fallback (`heroPrepFallback` at `1.35s`) had already begun revealing them.
2. **Oversized Image Variants (`123 KiB` Mobile / `213 KiB` Desktop)**:
   - Hero mockup photos shipped full `720×960` (`73 KB` `hero-panel-craft.webp`) and `1024×576` (`64.7 KB` `hero-panel-arch.webp`) into `130–220px` UI frames across Hero and Process.
   - `ServiceVisualSurface` used `<picture media="(max-width: 767px)">`, forcing 1× `1350px` Desktop browsers to download `1448×1086` (`112 KB`) instead of `768w` (`36 KB`).
3. **Mobile CLS (`0.0267`)**:
   - `body:has(.consent) .floating-whatsapp` modified CSS `bottom` (`12px` -> `--consent-height + 20px`) when `<ConsentBanner />` mounted asynchronously, causing layout shifts (`0.0267` on Mobile).
4. **Mobile Accessibility (`97 -> 100`) & Desktop Accessibility Tree (`label-content-name-mismatch` & `aria-allowed-role`)**:
   - `.svc-mob-tab span` (`#EF5B24`) over active tab background (`#382017`) measured `4.46:1` (missed `4.5:1` WCAG AA threshold).
   - `.nav-brand-pill` and `.footer-brand-mark` had `aria-label` attributes omitting visible location text (`DUBAI · UAE` / `DUBAI · UNITED ARAB EMIRATES`), failing `label-content-name-mismatch`.
   - Desktop `Services` panels used `<article role="tabpanel">` (`aria-allowed-role` failure in `agent-accessibility-tree`), dropping Desktop Agentic Browsing to `1/3` scored.
5. **Agentic Browsing `llms.txt` (`0`)**:
   - Bare URLs (`- Homepage: https://...`) failed Lighthouse `13.8.0`'s `llms-txt` recommendation (`"File does not appear to contain any links."`); `llmstxt.org` expects Markdown `- [Title](url)` links.
6. **Legacy JS (`~12 KiB`) & Forced Reflow Checks**:
   - Verified `12 KiB` originates inside Next.js framework chunk `794` (`polyfill-module.js`), unchanged even with modern `.browserslistrc`; left untouched to avoid risky Next internals modification.
   - Verified `forced-reflow-insight` passed (`1.0`), and batched `SiteHeader` scroll + `getBoundingClientRect()` section measurements into a single `requestAnimationFrame`-throttled listener.

---

## 3. Exact Files Modified & Optimizations Implemented

- [scripts/prepare-site-images.mjs](file:///Users/nadeerep/my_projects/software.duotek-web/scripts/prepare-site-images.mjs) & [scripts/check-export.mjs](file:///Users/nadeerep/my_projects/software.duotek-web/scripts/check-export.mjs) — Generate & validate `hero-panel-craft-320.webp` (`320×427`, `~17 KB` vs `73 KB`) and `hero-panel-arch-480.webp` (`480×270`, `~13 KB` vs `65 KB`), plus validate Markdown links in `out/llms.txt`.
- [components/hero/hero-screens.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/hero/hero-screens.tsx) & [components/process-showcase.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/process-showcase.tsx) — Serve responsive `srcSet` + `sizes` with `hero-panel-craft-320.webp` (`fetchPriority="high"` on foreground craft panel) and `hero-panel-arch-480.webp` (clean `0`-warning native `<img>` markup).
- [components/services-showcase.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/services-showcase.tsx) — Use width-based `srcSet` (`768w, 1448w`) + `sizes` so 1× desktop & 2× mobile receive optimal sizes while 2× desktop retains `1448w`; change desktop `<article role="tabpanel">` to `<div role="tabpanel">` (`agent-accessibility-tree` pass).
- [components/hero-stage.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/hero-stage.tsx) & [app/globals.css](file:///Users/nadeerep/my_projects/software.duotek-web/app/globals.css) — Guard slow-network hydration (`performance.now() > 1300`) against re-hiding hero typography; animate `p.hero-subcopy` & `.hero-m-slot-center .hero-m-enter` via `transform` + `scale` without `opacity: 0` paint blocking (preserving mask reveal and surrounding card glides); switch `.floating-whatsapp` consent offset from CSS `bottom` to compositor `--wa-consent-y` `translate3d`; raise `.svc-mob-tab span` (`#FF7845` / `#FF8759`) to `> 5.8:1` contrast.
- [components/site-header.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/site-header.tsx) & [components/footer-section.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/footer-section.tsx) — Batch header scroll/scrollspy reads inside one `requestAnimationFrame` callback; fix `label-content-name-mismatch` cleanly via `aria-hidden` decorative subtitles and `.sr-only` labels.
- [public/llms.txt](file:///Users/nadeerep/my_projects/software.duotek-web/public/llms.txt) — Add clean Markdown `[Title](url)` links cleanly in pure ASCII.
- *(Tested & deliberately reverted: Next.js `experimental.inlineCss: true` eliminated external CSS requests but duplicated `99 KB` CSS in RSC payload, increasing Mobile TBT `30ms -> 160ms`; external gzipped CSS performed better.)*

---

## 4. Before-and-After Lighthouse `13.8.0` Median Measurements (3 Runs Each, Gzipped `out/`)

*(Laboratory simulations reflect consistent test conditions rather than real-user CrUX field Core Web Vitals.)*

| Metric / Category | Mobile Baseline | Mobile Phase E Median (Runs) | Desktop Baseline | Desktop Phase E Median (Runs) |
| --- | --- | --- | --- | --- |
| **Performance** | `85` | **`100`** (`99, 100, 100`) | `99` | **`99`** (`99, 99, 99`) |
| **Accessibility** | `97` | **`100`** (`100, 100, 100`) | `100` | **`100`** (`100, 100, 100`) |
| **Best Practices** | `100` | **`100`** | `100` | **`100`** |
| **SEO** | `100` | **`100`** | `100` | **`100`** |
| **Agentic Browsing** | `67` (`2/3` scored) | **`100` (`3/3` scored)** | `33` (`1/3` scored) | **`100` (`3/3` scored)** |
| **FCP** | `1,209 ms` | **`1,219 ms`** | `335 ms` | **`332 ms`** |
| **LCP** | `4,363 ms` | **`1,294 ms`** (`-3.07s`) | `859 ms` | **`851 ms`** |
| **CLS** | `0.0267` | **`0.0054`** (`-80%`) | `0.0008` | **`0.0008`** |
| **TBT** | `31.5 ms` | **`36 ms`** (`28.5, 36, 99.5`) | `0 ms` | **`0 ms`** |
| **Speed Index** | `1,879 ms` | **`1,822 ms`** | `629 ms` | **`639 ms`** |
| **Image Delivery Savings** | `123 KiB` | **`14 KiB`** (`service-01-768` at mobile width) | `213 KiB` | **`0 KiB` (Passed)** |

---

## 5. Production Security, Compliance & Regression Verification

- **`npm audit`**: `0` vulnerabilities across `info`, `low`, `moderate`, `high`, `critical`.
- **Build & Static Gates**: `prepare:images` (`31` assets), `eslint` (`0` errors, `0` warnings), `tsc --noEmit`, `next build --webpack`, and `check:export` all exited `0`.
- **9-Viewport Chromium Sweep (`out/`)**: `320×640` through `1920×1080` passed with `overflowX: false`, `brokenVisible: 0`, `consoleIssues: []`, `pageErrors: []`, plus verified hero compositions (`phase-e-desktop-1440.png`, `phase-e-mobile-390.png`).
- **Live Security, Headers & Routes Verified (`https://software.duotek.ae/`)**: Checked `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`, HTTP->HTTPS `301` redirect, Brotli (`Content-Encoding: br`) + HTTP/3 (`alt-svc: h3`), `Cache-Control` `max-age=0` on HTML/TXT vs `immutable` on hashed WOFF2/CSS/JS, and fixed a live Apache rewrite infinite-loop bug in [public/.htaccess](file:///Users/nadeerep/my_projects/software.duotek-web/public/.htaccess) (which returned `HTTP 500` on nonexistent routes when unconditional `$1/index.html` rewriting looped instead of falling back to `ErrorDocument 404 /404.html`).

---

## 6. Agentic Browsing & Remaining Limitations

- All applicable scored Agentic Browsing audits (`agent-accessibility-tree`, `cumulative-layout-shift`, `llms-txt`) now pass (`100%` / `3/3`). Optional emerging experimental specs (`WebMCP` form/tool registration, `ARD` manifests) remain intentionally omitted until formal standards stabilize and require no backend endpoints.
- **Google Indexing vs Request**: Search Console verification (`google813758c08800d8a7.html`), sitemap submission, and homepage indexing requests are complete; actual Google search indexing progresses asynchronously over Googlebot's crawl cycle.
- **Unmodifiable Framework Polyfill (`~12 KiB`)**: Next.js framework chunk `794` bundles `polyfill-module.js` unconditionally; left untouched per safety guidelines.

---

## 7. Live Production Verification & Owner Sign-Off (`2026-12-16`, Commit `9ebe91f`)

After deploying commit `9ebe91fe89d70856976645dcc8c56b289b91f127` (`workflow_run=49856758656`) via automated GitHub Actions → Hostinger CI/CD, live PageSpeed Insights and production routing/analytics checks confirmed the following results on `https://software.duotek.ae/`:

### Owner-Confirmed Live PageSpeed Insights Results (vs Pre-Phase E PSI Baseline)

| Metric / Category | Mobile Baseline | Mobile Post-Phase E | Desktop Baseline | Desktop Post-Phase E |
| --- | --- | --- | --- | --- |
| **Performance** | `88` | **`98`** | `96` | **`98`** |
| **Accessibility** | `97` | **`100`** | `100` | **`100`** |
| **Best Practices** | `100` | **`100`** | `100` | **`100`** |
| **SEO** | `100` | **`100`** | `100` | **`100`** |
| **Agentic Browsing** | `2/4` | **`3/3`** | `1/4` | **`3/3`** |
| **FCP** | `1.1s` | **`1.1s`** | `0.4s` | **`0.3s`** |
| **LCP** | `3.7s` | **`1.1s`** | `0.8s` | **`0.7s`** |
| **TBT** | `0ms` | **`0ms`** | `0ms` | **`40ms`** |
| **CLS** | `0.027` | **`0`** | `0.001` | **`0.001`** |
| **Speed Index** | `3.6s` | **`4.0s`** | `1.9s` | **`1.4s`** |

- **Live Routing & Protocol Verification (`9ebe91f`)**: Verified `https://software.duotek.ae/privacy/` (`HTTP 200`), `https://software.duotek.ae/nonexistent-test-route-404/` (genuine `HTTP 404` with `PAGE NOT FOUND` body), `llms.txt` (`Content-Type: text/plain; charset=UTF-8` with Markdown links), `robots.txt` (`200`), `sitemap.xml` (`200`), `google813758c08800d8a7.html` (`200`), and live Chromium `verify_live_prod.mjs` (`0` pre-consent/rejected GA requests, `200`/`204` consented `/g/collect`, `0` console warnings or page errors).
- **Additional Owner Sign-Offs**: Google Rich Results Test (`3` valid items; optional address warning accepted non-blocking), Schema.org Validator (`0` errors, `0` warnings), GA4 Realtime + `generate_lead` Key Event, Web3Forms submission & email delivery, Search Console verification + sitemap submission + indexing request (actual crawl indexing pending), and automated CI/CD → Hostinger deployment. See full sign-off in [FINAL-PRODUCTION-REPORT.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/FINAL-PRODUCTION-REPORT.md).
