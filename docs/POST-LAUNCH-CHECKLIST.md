# Post-Launch Verification Checklist (`https://software.duotek.ae/`)

Execute immediately after deploying the `production` branch to the dedicated Hostinger `software.duotek.ae` document root. Separate completed local checks from live production domain checks.

---

## 1. Domain, Routing, SSL & `.htaccess` Smoke Checks

- [ ] **Deploy Fingerprint**: Confirm `https://software.duotek.ae/RELEASE.txt` matches the expected GitHub Actions `source_commit` and `workflow_run`.
- [x] **Parent Website Linking**: Parent website linking between `software.duotek.ae` and `https://duotek.ae/` verified post-launch (`2026-12-16`).
- [ ] **Parent Isolation**: Verify `https://duotek.ae/` remains completely unchanged.
- [ ] **SSL & HTTPS Redirects**:
  - `http://software.duotek.ae/` → `301` redirect to `https://software.duotek.ae/`.
  - `http://www.software.duotek.ae/` / `https://www.software.duotek.ae/` (if DNS configured) → `301` redirect to `https://software.duotek.ae/`.
  - Valid TLS certificate without mixed-content warnings.
- [ ] **Primary Routes**:
  - `https://software.duotek.ae/` returns HTTP `200`.
  - `https://software.duotek.ae/privacy/` returns HTTP `200` with `Privacy Policy | Duotek Software`.
  - `https://software.duotek.ae/this-route-does-not-exist/` returns genuine HTTP **`404`** status with styled `PAGE NOT FOUND.` custom 404 body (`ErrorDocument 404 /404.html`).
- [ ] **Assets & Interactive Regression**:
  - Zero console errors or 404 network failures in Chrome DevTools across desktop (`1440×900`) and real mobile (`390×844` / physical device).
  - Verify all WOFF2 fonts (`Mona Sans Variable`, `DM Sans Variable`, `DM Mono`) load locally from `_next/static/media/`.
  - Verify Hero entrance animation, scroll trajectories, `Services` interactive step progression, `Process` wave/spine animations, `Selected Work` external links (`Sakura Labs`, `Dr. Plus Home Healthcare` App Store + Google Play, `Dr Plus Team` App Store + Google Play, `FinoVision`), `FAQ` keyboard/touch toggles, `WhatsApp` multi-service link, and dark browser autofill styling on `#enquiry`.

---

## 2. Production-Domain Enquiry Smoke Test (Web3Forms)

The access key (`ed095505-2274-421f-b147-0297765afcc6`), dashboard receipt, email delivery to `sales@duotek.ae` (`RB-04` Closed), and live production submission on `https://software.duotek.ae/#enquiry` have been confirmed (`2026-12-16`). Keep multi-chip & dark autofill spot-checks recorded:

- [x] **Live Production Enquiry Submission (`https://software.duotek.ae/#enquiry`)**: Confirmed live enquiry submission, Web3Forms acceptance, dashboard receipt, and delivery to `sales@duotek.ae` (`2026-12-16`).
- [ ] Confirm browser autofill retains dark `#1B1B1B` fill and `#F4F2EE` text in Chrome/Safari autofill testing.

---

## 3. Google Analytics 4 (`G-VCD0B7H0G0`) Verification

Note: [lib/analytics.ts](file:///Users/nadeerep/my_projects/software.duotek-web/lib/analytics.ts) restricts tracking strictly to `hostname === "software.duotek.ae"`, excludes `navigator.webdriver`, waits for explicit user consent (`Essential only` vs `Allow analytics`), and queues native `Arguments` objects (`window.dataLayer.push(arguments)` — see [ANALYTICS-REMEDIATION.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/ANALYTICS-REMEDIATION.md)).

- [x] Verified locally (`out/` mapped to `software.duotek.ae`): initial/rejected consent loads **zero** Google requests; accepted consent loads single `gtag.js?id=G-VCD0B7H0G0` and dispatches outgoing `analytics.google.com/g/collect` payloads (`page_view`, `service_select`, `portfolio_view`) without duplicate `page_view`s.
- [ ] On live `https://software.duotek.ae/` after redeploy, confirm **Tag Assistant** reports transmitted hits (`page_view`, `service_select`, `portfolio_view`, `form_start`, `generate_lead`) and no longer shows `"No hits were sent by this tag."`
- [ ] Clear site storage, reload, click **Essential only** → confirm analytics remains unmounted and `duotek-analytics-consent = "rejected"` persists.
- [ ] Click **Allow analytics** and check **GA4 (`Duotek UAE`) → Reports → Realtime** and **Admin → DebugView** (owner login required; also check GA4 **Data Filters** / IP exclusions and **Google Tag Destination Settings** if Realtime lags).
- [ ] Confirm `generate_lead` (`service_type`, `form_type: "software_project_enquiry"`) fires **only after** Web3Forms success response, containing zero PII.

---

## 4. Production SEO, Structured Data & Open Graph Checks

- [ ] Verify `https://software.duotek.ae/robots.txt`, `https://software.duotek.ae/sitemap.xml`, and `https://software.duotek.ae/llms.txt` return HTTP `200`, and confirm `llms.txt` serves `Content-Type: text/plain; charset=utf-8` with clean hyphenated text after redeploying the UTF-8 fix.
- [ ] Test `https://software.duotek.ae/` in **Google Rich Results Test** (confirm valid `Organization`, `WebSite`, `OfferCatalog`, `Service`, `BreadcrumbList`, and `FAQPage` parsing with zero errors).
- [x] **Open Graph Preview Verification**: Verified dedicated `1200×630` card [og-software.jpg](file:///Users/nadeerep/my_projects/software.duotek-web/public/images/og-software.jpg) on `https://software.duotek.ae/` (`2026-12-16`). Recheck shortened OG/Twitter description after redeploy (`"Custom websites, mobile apps, e-commerce and business software in Dubai and the UAE. Part of Duotek Group."`).
- [ ] Verify `https://software.duotek.ae/google813758c08800d8a7.html` returns HTTP `200` with exact `google-site-verification: google813758c08800d8a7.html` content and confirm ownership in **Google Search Console** as a dedicated property for `https://software.duotek.ae/` (separate from `duotek.ae`).
- [ ] Submit `https://software.duotek.ae/sitemap.xml` and run URL Inspection on `https://software.duotek.ae/`. *(Submitting a sitemap requests discovery and does not itself confirm indexing; monitor Search Console coverage separately.)*

---

## 5. Production Security Headers & Live Performance Audit

Inspect live headers via `curl -I https://software.duotek.ae/` and one hashed WOFF2/CSS URL:

- [ ] **Security Headers (`public/.htaccess`)**:
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Frame-Options: SAMEORIGIN`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Strict-Transport-Security: max-age=31536000`
  - `Content-Security-Policy: base-uri 'self'; frame-ancestors 'self'; object-src 'none'; form-action 'self' https://api.web3forms.com https://wa.me; upgrade-insecure-requests`
- [ ] **Confirm No CSP Interference**: Verify Web3Forms POST, GA4 consented script load, local WOFF2 fonts, Next.js hydration, and GSAP animations run with zero CSP console violations.
- [ ] **Compression, Protocol & Cache-Control**:
  - Verify HTTP/2 or HTTP/3 + `br` or `gzip` encoding on HTML, CSS, and JS responses.
  - HTML (`/` & `/privacy/`): `Cache-Control: public, max-age=0, must-revalidate`.
  - Hashed `_next/static/` CSS, JS & `.woff2`: `Cache-Control: public, max-age=31536000, immutable`.
- [ ] **Live Lighthouse & PageSpeed Insights (`https://software.duotek.ae/`)**:
  - Run Mobile and Desktop Lighthouse / PSI checks after Hostinger compression & HTTP/2 are active.
  - Record live lab FCP, LCP (confirm actual LCP element & effect of server compression vs offline `5.6s`/`3.588s` un-gzipped lab benchmark), CLS, and TBT — clearly separating lab audits from 28-day real-user CrUX field Core Web Vitals once traffic accumulates.
