# Post-Launch Verification Checklist (`https://software.duotek.ae/`)

Execute immediately after deploying the `production` branch to the dedicated Hostinger `software.duotek.ae` document root. Separate completed local checks from live production domain checks.

---

## 1. Domain, Routing, SSL & `.htaccess` Smoke Checks

- [x] **Deploy Fingerprint (`2026-12-16`)**: Confirmed `https://software.duotek.ae/RELEASE.txt` matches `source_commit=9ebe91fe89d70856976645dcc8c56b289b91f127` (`workflow_run=49856758656`). Owner confirmed end-to-end GitHub Actions + Hostinger automatic deployment is operational.
- [x] **Parent Website Linking**: Parent website linking between `software.duotek.ae` and `https://duotek.ae/` verified post-launch (`2026-12-16`).
- [ ] **Parent Isolation**: Verify visually that `https://duotek.ae/` remains completely unchanged *(automated CI/deploy targets `software.duotek.ae` only)*.
- [x] **SSL & HTTPS Redirects (`2026-12-16`)**:
  - `http://software.duotek.ae/` → `301` redirect to `https://software.duotek.ae/` verified via `curl`.
  - Valid TLS certificate served cleanly (`HTTP/1.1 200 OK`, `alt-svc: h3=":443"`, `Strict-Transport-Security: max-age=31536000`).
- [x] **Primary Routes (`2026-12-16`)**:
  - `https://software.duotek.ae/` returns HTTP `200`.
  - `https://software.duotek.ae/privacy/` returns HTTP `200` with `Privacy Policy | Duotek Software`.
  - `https://software.duotek.ae/nonexistent-test-route-404/` returns genuine HTTP **`404`** status with styled `PAGE NOT FOUND.` custom 404 body (`ErrorDocument 404 /404.html`).
- [ ] **Physical Device & Manual Regression Spot-Checks**:
  - Run hands-on interactive regression check on a real physical mobile device (`Services` progression, `Process`, `Selected Work` external/store links, `FAQ`, `WhatsApp`, zero console errors, WOFF2 loading).

---

## 2. Production-Domain Enquiry Smoke Test (Web3Forms)

The access key (`ed095505-2274-421f-b147-0297765afcc6`), dashboard receipt, email delivery to `sales@duotek.ae` (`RB-04` Closed), and live production submission on `https://software.duotek.ae/#enquiry` have been confirmed (`2026-12-16`). Keep multi-chip & dark autofill spot-checks recorded:

- [x] **Live Production Enquiry Submission (`https://software.duotek.ae/#enquiry`)**: Confirmed live enquiry submission, Web3Forms acceptance, dashboard receipt, and delivery to `sales@duotek.ae` (`2026-12-16`).
- [ ] Confirm browser autofill retains dark `#1B1B1B` fill and `#F4F2EE` text in Chrome/Safari autofill testing.

---

## 3. Google Analytics 4 (`G-VCD0B7H0G0`) Verification

Note: [lib/analytics.ts](file:///Users/nadeerep/my_projects/software.duotek-web/lib/analytics.ts) restricts tracking strictly to `hostname === "software.duotek.ae"`, excludes `navigator.webdriver`, waits for explicit user consent (`Essential only` vs `Allow analytics`), and queues native `Arguments` objects (`window.dataLayer.push(arguments)` — see [ANALYTICS-REMEDIATION.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/ANALYTICS-REMEDIATION.md)).

- [x] Verified locally & live on `https://software.duotek.ae/`: initial/rejected consent loads **zero** Google requests; accepted consent loads single `gtag.js?id=G-VCD0B7H0G0` and dispatches outgoing `analytics.google.com/g/collect` payloads (`page_view`, `service_select`, `portfolio_view`) returning `HTTP 204` with zero duplicate `page_view`s.
- [x] **Owner-Confirmed GA4 Realtime, `generate_lead` & Key Event (`2026-12-16`)**: GA4 Realtime confirmed tracking active users/events on `Duotek UAE` (`G-VCD0B7H0G0`), `generate_lead` event receipt was verified, and the **`generate_lead` Key Event** is configured.
- [ ] Optional: Keep periodic spot-checks in **Admin → DebugView** when adding new custom CTA events.

---

## 4. Production SEO, Structured Data & Open Graph Checks

- [x] **Crawl Manifests Verified Live (`2026-12-16`)**: Verified `https://software.duotek.ae/robots.txt` (`200`), `https://software.duotek.ae/sitemap.xml` (`200`), and `https://software.duotek.ae/llms.txt` (`200`, `Content-Type: text/plain; charset=UTF-8`, Markdown `[Title](url)` links live on commit `9ebe91f`).
- [x] **Structured Data Verified Live (`2026-12-16`)**:
  - **Google Rich Results Test**: **3 valid items** verified by owner; optional `address` warning accepted as non-blocking until an applicable official street address is confirmed.
  - **Schema.org Validator**: **0 errors, 0 warnings** verified by owner.
- [x] **Open Graph Preview Verification**: Verified dedicated `1200×630` card [og-software.jpg](file:///Users/nadeerep/my_projects/software.duotek-web/public/images/og-software.jpg) and shortened OG/Twitter description live on `https://software.duotek.ae/` (`2026-12-16`).
- [x] **Search Console Ownership Verified (`2026-12-16`)**: `https://software.duotek.ae/google813758c08800d8a7.html` returns HTTP `200` (`google-site-verification: google813758c08800d8a7.html`), and dedicated Search Console property ownership for `https://software.duotek.ae/` (separate from `duotek.ae`) is confirmed.
- [x] **Sitemap Submitted & Homepage Indexing Requested (`2026-12-16`)**: `https://software.duotek.ae/sitemap.xml` submitted and homepage URL Inspection indexing requested by owner.
- [ ] **Confirmed Google Indexing (Pending Crawl)**: *Note: Submitting a sitemap and requesting indexing queues URLs for Googlebot crawl and does **not** constitute confirmed index coverage. Re-check Search Console Pages / URL Inspection until indexed status is confirmed.*

---

## 5. Production Security Headers & Live Performance Audit

Inspect live headers via `curl -I https://software.duotek.ae/` and one hashed WOFF2/CSS URL:

- [x] **Security Headers (`public/.htaccess`, Verified Live `2026-12-16`)**:
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Frame-Options: SAMEORIGIN`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Strict-Transport-Security: max-age=31536000`
  - `Content-Security-Policy: base-uri 'self'; frame-ancestors 'self'; object-src 'none'; form-action 'self' https://api.web3forms.com https://wa.me; upgrade-insecure-requests`
- [x] **Confirm No CSP Interference (`2026-12-16`)**: Verified Web3Forms submission, consented GA4 `200`/`204` payloads, local WOFF2 fonts, Next.js hydration, and scroll animations execute with zero CSP or page errors on live `https://software.duotek.ae/`.
- [x] **Compression, Protocol & Cache-Control (`2026-12-16`)**:
  - Live HTTP/3 (`alt-svc: h3=":443"`) + Brotli (`Content-Encoding: br`).
  - HTML, `llms.txt`, `robots.txt`, `sitemap.xml`: `Cache-Control: public, max-age=0, must-revalidate`.
  - Hashed `_next/static/` CSS (`20e81b420e6b5094.css`): `Cache-Control: public, max-age=31536000, immutable`.
- [x] **Live PageSpeed Insights Verified (`2026-12-16`, Owner-Confirmed)**:
  - **Mobile PSI**: Performance **`98`**, Accessibility **`100`**, Best Practices **`100`**, SEO **`100`**, Agentic Browsing **`3/3`**, FCP **`1.1s`**, LCP **`1.1s`**, TBT **`0ms`**, CLS **`0`**, Speed Index **`4.0s`**.
  - **Desktop PSI**: Performance **`98`**, Accessibility **`100`**, Best Practices **`100`**, SEO **`100`**, Agentic Browsing **`3/3`**, FCP **`0.3s`**, LCP **`0.7s`**, TBT **`40ms`**, CLS **`0.001`**, Speed Index **`1.4s`**.
  - *(Note: 28-day real-user CrUX field Core Web Vitals remain separate and should be monitored as traffic accrues; see [FINAL-PRODUCTION-REPORT.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/FINAL-PRODUCTION-REPORT.md).)*
