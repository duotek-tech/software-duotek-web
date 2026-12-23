# Final Production Report & Sign-Off (`https://software.duotek.ae/`)

Consolidated engineering, SEO/GEO/AEO, live performance, analytics, security, deployment, and production sign-off record for **Duotek Software** (`DUOTEK Information Technologies LLC`).

**Sign-Off Date**: December 16, 2026  
**Production URL**: `https://software.duotek.ae/`  
**Verified Live Deploy Commit**: `9ebe91fe89d70856976645dcc8c56b289b91f127` (`workflow_run=49856758656`)  
**Release Blocker Status**: **All 6 Release Blockers (`RB-01`–`RB-06`) Closed** — Zero blocking technical, visual, legal-page, or integration defects.

---

## 1. Project Overview

Duotek Software is the digital product and software engineering division of **Duotek Group** (`https://duotek.ae/`), based in Dubai, United Arab Emirates.

This project transformed `https://software.duotek.ae/` from a conventional agency template into a single-page editorial flagship showcase (`/`), complemented by a matching [Privacy Policy](file:///Users/nadeerep/my_projects/software.duotek-web/app/privacy/page.tsx) (`/privacy/`) and styled custom [404 page](file:///Users/nadeerep/my_projects/software.duotek-web/app/not-found.tsx) (`404.html`). All deployment artifacts, `.htaccess` routing rules, and Search Console/analytics configurations operate strictly on the `software.duotek.ae` subdomain and leave the parent `duotek.ae` website untouched.

---

## 2. Final Technology Stack & Architecture

| Layer | Implementation & Locked Versions |
| --- | --- |
| **Framework & Export Mode** | Next.js `^16.5.1` (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`, `poweredByHeader: false` in [next.config.ts](file:///Users/nadeerep/my_projects/software.duotek-web/next.config.ts)), React `^19.3.1`, TypeScript `^6.0.3`, Node.js `v22`, `npm@11.19.1` |
| **Styling & Design System** | Tailwind CSS `^4.3.5` (`@tailwindcss/postcss`), unified dark charcoal shell (`#151515`), warm off-white text (`#F4F2EE`), burnt orange accent (`#EF5B24`) & elevated contrast tab accent (`#FF7845` / `#FF8759`) in [app/globals.css](file:///Users/nadeerep/my_projects/software.duotek-web/app/globals.css) and [DESIGN-SYSTEM.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/DESIGN-SYSTEM.md) |
| **Self-Hosted Typography** | `@fontsource-variable/mona-sans` (`wdth.css`), `@fontsource-variable/dm-sans`, `@fontsource/dm-mono` (`^5.3.1`), served locally from `_next/static/media/*.woff2` with zero external font requests |
| **Motion & Choreography** | GSAP + ScrollTrigger (`gsap` `^3.15.1`), hardware-composited transforms, pre-paint entrance script (`data-hero-prep="1"` in [app/layout.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/app/layout.tsx)) paired with a `performance.now() > 1300` slow-network hydration safeguard and `prefers-reduced-motion` bypass |
| **Asset Pipeline** | `sharp` (`^0.35.6`) generation scripts ([prepare-site-images.mjs](file:///Users/nadeerep/my_projects/software.duotek-web/scripts/prepare-site-images.mjs), [prepare-project-images.mjs](file:///Users/nadeerep/my_projects/software.duotek-web/scripts/prepare-project-images.mjs)) managing `31` verified production assets in `public/` while isolating source originals under `assets/` |
| **Build & Export Validation** | `eslint app components config content lib scripts`, `tsc --noEmit`, `npm run prepare:images`, `npm run build` (`next build --webpack`), and [check-export.mjs](file:///Users/nadeerep/my_projects/software.duotek-web/scripts/check-export.mjs) |

---

## 3. Implemented Features

1. **Minimal Split Navigation** ([site-header.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/site-header.tsx)): Floating 3-part desktop header (brand pill, pill links to `Work`, `Services`, `Process`, `FAQ`, plus `Start a Project` CTA), `requestAnimationFrame`-throttled passive scrollspy, full-screen mobile drawer, and clean internal-page routing from `/privacy/` and `404.html`.
2. **Approved Interactive Hero** ([hero-stage.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/hero-stage.tsx), [hero-desktop.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/hero/hero-desktop.tsx), [hero-mobile.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/hero/hero-mobile.tsx), [hero-screens.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/hero/hero-screens.tsx)): Oversized `BUILD DIFFERENT.` display lockup with separate desktop (MacBook, iPad, iPhone frames) and mobile (3 responsive portrait interfaces with outward fan scroll exit) compositions, served with responsive WebP `srcSet` variants (`hero-panel-craft-320.webp`, `hero-panel-arch-480.webp`).
3. **Interactive Services Showcase** ([services-showcase.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/services-showcase.tsx)): Covers all 6 commercial offerings (*Website Design & Development*, *Business & Corporate Websites*, *E-commerce Development*, *Custom Web Applications*, *Website Redesign*, *Website Maintenance & Support*) with interactive selection, width-based responsive WebP `srcSet` (`768w` / `1448w`), progress bar, and idempotent `"Discuss this service"` chip pre-selection.
4. **Connected Process Journey** ([process-showcase.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/process-showcase.tsx)): `FROM IDEA TO EXPERIENCE.` narrative (`01 Discover` → `02 Design` → `03 Develop` → `04 Launch`) with progressive viewport reveal without extra pinned scrolling.
5. **Selected Engineering Work** ([work-showcase.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/work-showcase.tsx), [content/projects.ts](file:///Users/nadeerep/my_projects/software.duotek-web/content/projects.ts)): Full-width / 2-column / full-width portfolio showcase displaying *Sakura Labs* (`Engineering Team Portfolio`), *Dr. Plus Home Healthcare* (`Engineering Team Portfolio`, iOS App Store + Google Play), *Dr Plus Team* (`Engineering Team Portfolio`, iOS App Store + Google Play), and *FinoVision* (`Duotek Project`). *Update: Sakura Labs was removed from the site on `2026-12-23`; FinoVision now leads, and the Dr. Plus apps are credited `Built by our software engineer`.*
6. **Capabilities & Structured FAQ** ([about-section.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/about-section.tsx), [faq-section.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/faq-section.tsx)): `CREATIVE THINKING. SERIOUS ENGINEERING.` overview with direct Duotek Group link (`https://duotek.ae/`) and 8 accessible accordion FAQs synchronized 1-to-1 with `FAQPage` structured data.
7. **Conversational Enquiry & Editorial Footer** ([enquiry-section.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/enquiry-section.tsx), [footer-section.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/footer-section.tsx)): Multi-select service chips, required/optional validation, dark-theme browser autofill CSS overrides, Web3Forms API submission (`sales@duotek.ae`), dynamic WhatsApp CTA positioned via GPU compositor `translate3d` above mobile consent prompts, and oversized `DUOTEK SOFTWARE` editorial footer.

---

## 4. SEO, GEO & AEO Strategy

- **On-Page & Technical SEO** ([SEO-STRATEGY.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/SEO-STRATEGY.md)):
  - Unified title (`Websites, Mobile Apps & Software Dubai | Duotek Software`), canonical metadata, commercial positioning spanning websites, mobile apps, e-commerce, and custom business software, plus dedicated `1200×630` social card ([og-software.jpg](file:///Users/nadeerep/my_projects/software.duotek-web/public/images/og-software.jpg)).
  - Verified live crawl & verification assets: `robots.txt` (`HTTP 200`), `sitemap.xml` (`HTTP 200`), Privacy Policy (`noindex, follow`, `HTTP 200`), custom `404.html` (`noindex, nofollow`, genuine `HTTP 404`), and Google Search Console ownership file [google813758c08800d8a7.html](file:///Users/nadeerep/my_projects/software.duotek-web/public/google813758c08800d8a7.html) (`HTTP 200`).
- **Owner-Confirmed Structured Data Verification (`2026-12-16`)**:
  - **JSON-LD `@graph`** ([app/page.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/app/page.tsx)): `Organization` (`DUOTEK Information Technologies LLC`, parent `Duotek Group`), `WebSite`, `WebPage`, `BreadcrumbList`, `OfferCatalog` (`8` `Service` nodes covering web, e-commerce, mobile apps, and custom software), and 1-to-1 `FAQPage`.
  - **Google Rich Results Test**: **3 valid items**; optional `address` warning accepted as non-blocking until an applicable official street address is confirmed.
  - **Schema.org Validator**: **0 errors, 0 warnings**.
- **Search Console Status**:
  - **Completed (`2026-12-16`)**: Dedicated `https://software.duotek.ae/` Search Console property verified, `sitemap.xml` submitted, and homepage indexing requested.
  - **Pending Crawl Confirmation**: Actual Google index coverage remains pending until confirmed in Search Console URL Inspection / Pages.
- **GEO & AEO Readiness** ([GEO-AEO-STRATEGY.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/GEO-AEO-STRATEGY.md)):
  - Pre-rendered factual entity copy in `out/index.html`, strict separation between `Duotek Project` (*FinoVision*) and `Engineering Team Portfolio` (*Sakura Labs*, later removed from the site on `2026-12-23`, *Dr. Plus Home Healthcare*, *Dr Plus Team*), and pure-ASCII Markdown discovery file [public/llms.txt](file:///Users/nadeerep/my_projects/software.duotek-web/public/llms.txt) (`Content-Type: text/plain; charset=UTF-8`).

---

## 5. Before-and-After Production Performance (Dec 16, 2026)

### Live Production PageSpeed Insights Comparison (Owner-Confirmed)

| Metric / Category | Mobile Before | Mobile Final | Desktop Before | Desktop Final |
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

*(Supplementary controlled local Lighthouse `13.8.0` 3-run median verification on gzipped `out/` recorded Mobile `100` / Desktop `99` Performance, `100`/`100` Accessibility, `100%` Agentic Browsing `3/3`, Mobile LCP `4,363 ms -> 1,294 ms`, and Mobile CLS `0.0267 -> 0.0054`; see [REMEDIATION-PHASE-E.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/REMEDIATION-PHASE-E.md). Laboratory scores remain distinct from future 28-day real-user CrUX field metrics.)*

---

## 6. Analytics & Conversion Tracking

- **Implementation** ([lib/analytics.ts](file:///Users/nadeerep/my_projects/software.duotek-web/lib/analytics.ts)):
  - Shared Measurement ID `G-VCD0B7H0G0` (`Duotek UAE`), isolated strictly to `window.location.hostname === "software.duotek.ae"`, excluding `navigator.webdriver`.
  - Explicit opt-in consent gating (`duotek-analytics-consent === "accepted"` — `0` Google requests when unset or rejected).
  - Native `function gtag() { window.dataLayer?.push(arguments); }` (`[object Arguments]` queueing fix from [ANALYTICS-REMEDIATION.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/ANALYTICS-REMEDIATION.md)) with `send_page_view: false` + manual non-duplicated `page_view`.
  - Non-PII custom events tagged with `business_division: "software"` & `page_hostname`: `page_view`, `start_project_click`, `service_select`, `portfolio_view`, `form_start`, `generate_lead`, `whatsapp_click`, `phone_click`, `email_click`, `parent_website_click`.
- **Owner-Confirmed Production Status (`2026-12-16`)**:
  - GA4 Realtime tracking confirmed operational.
  - `generate_lead` conversion event verified.
  - `generate_lead` Key Event configured in GA4.
  - Live Web3Forms enquiry submission and email receipt to `sales@duotek.ae` verified operational.

---

## 7. Security & HTTP Verification

Verified live against `https://software.duotek.ae/` and source/dependency checks:

- **Transport & Canonical Host**: `http://software.duotek.ae/` returns `HTTP/1.1 301` → `https://software.duotek.ae/`, served over HTTP/3 (`alt-svc: h3=":443"`) with Brotli (`Content-Encoding: br`).
- **Live Security Headers** ([public/.htaccess](file:///Users/nadeerep/my_projects/software.duotek-web/public/.htaccess)):
  - `Strict-Transport-Security: max-age=31536000`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Content-Security-Policy: base-uri 'self'; frame-ancestors 'self'; object-src 'none'; form-action 'self' https://api.web3forms.com https://wa.me; upgrade-insecure-requests`
- **Caching & Routing Integrity**:
  - HTML, `sitemap.xml`, `robots.txt`, and `llms.txt`: `Cache-Control: public, max-age=0, must-revalidate`.
  - Hashed `_next/static/` CSS, JS, and local WOFF2 fonts: `Cache-Control: public, max-age=31536000, immutable`.
  - `/privacy/` returns `HTTP 200`; unknown paths (verified via `/nonexistent-test-route-404/`) return genuine `HTTP 404` rendered via `/404.html`.
- **Application & Data Hygiene**: `npm audit` reports `0` vulnerabilities across all severities; `poweredByHeader: false`; zero `.env*` secrets committed; personal enquiry inputs are never forwarded to GA4.

---

## 8. Deployment Architecture

- **Repositories & Branches**:
  - Primary organization repository (`origin`): `https://github.com/duotek-tech/software-duotek-web.git` (`main` source branch + orphan `production` static artifact branch synced via [deploy.yml](file:///Users/nadeerep/my_projects/software.duotek-web/.github/workflows/deploy.yml)).
  - Secondary personal remote (`nadeerep07`): `https://github.com/nadeerep07/software-duotek-web.git` (`main` synced manually when authorized).
- **Automated Pipeline ([deploy.yml](file:///Users/nadeerep/my_projects/software.duotek-web/.github/workflows/deploy.yml))**:
  - Enforces Node.js `v22`, `npm@11.19.1`, `npm ci`, `npm run lint`, `npm run typecheck`, `npm run prepare:images`, `npm run build`, `npm run check:export`, stamps `out/RELEASE.txt`, and publishes only `out/` + `.htaccess` to `origin/production`.
  - Hostinger pulls strictly from `production` into the isolated `software.duotek.ae` subdomain document root.
  - **Owner-Confirmed (`2026-12-16`)**: End-to-end automatic GitHub Actions + Hostinger deployment confirmed working.
- **Rollback**: Reproducible single-commit static restore or CI source revert documented in [ROLLBACK-PROCEDURE.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/ROLLBACK-PROCEDURE.md).

---

## 9. Remaining Maintenance Recommendations

1. **Search Console Index Confirmation**: Monitor Search Console **Pages / URL Inspection** until `https://software.duotek.ae/` transitions from *indexing requested* to *indexed*, and review real UAE commercial search query impressions after 4–8 weeks.
2. **Manual Hardware & Autofill Spot-Checks**: Complete the still-open real physical mobile QA pass and Chrome/Safari browser autofill styling check on `#enquiry` recorded in [POST-LAUNCH-CHECKLIST.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/POST-LAUNCH-CHECKLIST.md).
3. **Field Core Web Vitals Review**: Monitor 28-day CrUX field LCP/CLS/INP in Search Console / PSI once live organic traffic accumulates.
4. **Optional Post-Launch Content Polish**: If a permanent official street address is designated for Duotek Software in Dubai, add it to the `Organization` JSON-LD node to clear Google Rich Results' optional address warning; optionally refresh `Dr. Plus` mockup screenshots if stricter internal label spelling polish is desired later.

---

## 10. Known Non-Critical Limitations

- **Google Rich Results Optional `address` Notice**: Flagged as optional in Rich Results Test (`3 valid items`); formally accepted as non-blocking until an applicable official street address is confirmed.
- **Next.js Framework Polyfill (`~12 KiB`)**: Standard framework polyfill module bundled inside Next.js runtime chunks remains untouched to preserve framework stability.
- **Experimental Agentic Features**: Optional emerging specs (`WebMCP` / `ARD`) remain omitted without formal browser standardization or backend endpoints; all `3/3` applicable Agentic Browsing checks pass.
- **Unverified Manual/Pending Items**: Actual Google search indexing remains pending Googlebot crawl confirmation, and physical mobile device + live Chrome/Safari autofill checks remain unverified/open.

---

## 11. Final Production Readiness Assessment

**Assessment: PRODUCTION SIGNED OFF & OPERATIONAL (`2026-12-16`).**

All technical remediation phases (`Phase A`–`Phase E`) and all release blockers (`RB-01`–`RB-06`) are closed. Live `https://software.duotek.ae/` passes PageSpeed Insights (`98` Mobile / `98` Desktop Performance, `100`/`100` Accessibility, `100`/`100` Best Practices, `100`/`100` SEO, `3/3` Agentic Browsing), Schema.org (`0` errors / `0` warnings) & Rich Results (`3` valid items), GA4 Realtime + `generate_lead` Key Event tracking, Web3Forms delivery to `sales@duotek.ae`, `.htaccess` security/cache/404 enforcement, Search Console verification/sitemap submission, and automated CI/CD → Hostinger deployment with complete isolation from `duotek.ae`.
