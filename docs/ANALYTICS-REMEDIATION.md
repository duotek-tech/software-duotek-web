# Google Analytics 4 Debugging & Remediation Report (`software.duotek.ae`)

Root-cause investigation, remediation details, verification proof, and remaining GA4 dashboard validation steps for `G-VCD0B7H0G0`.

---

## 1. Root Cause Analysis

### Primary Cause — `Array` vs `Arguments` Queueing Bug in `lib/analytics.ts`
In the previous [lib/analytics.ts](file:///Users/nadeerep/my_projects/software.duotek-web/lib/analytics.ts):

```ts
window.gtag = (...args: unknown[]) => window.dataLayer?.push(args);
```

Because ES6 rest parameters (`...args`) convert call arguments into a standard JS `Array` (`[object Array]`), calling `gtag(...)` pushed nested **Array** elements into `window.dataLayer` (`[["js", Date], ["config", "G-VCD0B7H0G0", ...], ["event", "page_view", ...]]`) instead of native **`Arguments`** objects (`window.dataLayer.push(arguments)`).

Google Tag (`gtag.js`) explicitly inspects each queued command entry and requires **`[object Arguments]`** (standard `function gtag(){ dataLayer.push(arguments); }`). Arrays in `dataLayer` are ignored as invalid commands, explaining every observed symptom simultaneously:
1. Consent acceptance set `localStorage` and loaded `https://www.googletagmanager.com/gtag/js?id=G-VCD0B7H0G0` (`HTTP 200`), `window.__duotekAnalyticsLoaded === true`, and `typeof window.gtag === "function"`.
2. `window.dataLayer` showed `js`, `config`, `page_view`, and `portfolio_view` entries — **all as `[object Array]`**, verified directly on live `https://software.duotek.ae/`.
3. `gtag.js` ignored every queued entry and sent **zero `/g/collect` hits**, causing Tag Assistant to report `"No hits were sent by this tag."` and GA4 Realtime to show `0` active users.

*(Note: Tag Assistant also displays `"restricted container access"` on standalone `gtag.js` implementations when inspected without admin/edit Tag Destination permissions in Google Tag — that is an account-permission notice on Google's Tag container UI rather than a code error.)*

### Eliminated Secondary Hypotheses (Verified Non-Issues)
- **Consent Gating & Consent Mode**: Confirmed `duotek-analytics-consent === "accepted"` loads analytics cleanly without setting `analytics_storage: denied` (`gcd=13l3l3l3l1l1`, `npa=0`). Rejected/unset consent strictly emits zero Google requests.
- **`send_page_view: false` Configuration**: Correct manual `page_view` dispatch immediately follows `config` so zero duplicate `page_view` hits occur.
- **Security Headers & CSP (`public/.htaccess`)**: Live CSP (`base-uri 'self'; frame-ancestors 'self'; object-src 'none'; form-action ...; upgrade-insecure-requests`) imposes no `script-src` or `connect-src` blocks on `googletagmanager.com` or `analytics.google.com`.

### Secondary Console Warning Fixed — `ProcessShowcase`
During Phase B consolidation of `ProcessShowcase` into `.proc-desktop-journey`, the mobile ScrollTrigger hook in [components/process-showcase.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/process-showcase.tsx#L269) still referenced `.proc-mobile-timeline`, triggering GSAP console warning `"Element not found: .proc-mobile-timeline"` on viewports `< 960px`. Updated the trigger selector to `.proc-desktop-journey` cleanly without changing design or scroll choreography.

---

## 2. Implemented Changes

1. **[lib/analytics.ts](file:///Users/nadeerep/my_projects/software.duotek-web/lib/analytics.ts)**:
   - Replaced rest-parameter arrow wrapper with standard native `function gtag() { window.dataLayer?.push(arguments); }` (guarded if `window.gtag` already exists), retaining `G-VCD0B7H0G0`, strict `hostname === "software.duotek.ae"`, `navigator.webdriver` exclusion, consent-gated loading, non-PII parameters (`business_division: "software"`, `page_hostname`), and `send_page_view: false` + manual `page_view`.
2. **[components/process-showcase.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/process-showcase.tsx)**:
   - Replaced `trigger: ".proc-mobile-timeline"` with `trigger: ".proc-desktop-journey"` for the mobile timeline spine (`< 960px`).

---

## 3. Verification Evidence (`out/` Mapped to `software.duotek.ae` in Chromium)

- **Consent Rejection / Pre-Consent (`Essential only`)**:
  - `preConsentReqs: 0`, `afterReject: { consent: "rejected" }`, `afterRejectReqs: 0`, zero `gtag.js` or `/g/collect` calls.
- **Consent Acceptance (`Allow analytics`) & Outgoing GA4 `collect` Payloads**:
  - Single `<script src="https://www.googletagmanager.com/gtag/js?id=G-VCD0B7H0G0">` mounted (`gtagCount: 1`).
  - `window.dataLayer` entries verified as **`[object Arguments]`** (`js`, `config`, `event/page_view`, `event/service_select`, `event/portfolio_view`).
  - Captured **real outgoing HTTP `POST` requests** to `https://analytics.google.com/g/collect?v=2&tid=G-VCD0B7H0G0...`:
    - Initial hit: single `en=page_view` (`ep.page_hostname=software.duotek.ae`, `ep.business_division=software`) — zero duplicate `page_view`s.
    - Batched custom event hit (`5` queued events): `service_select` + 4× `portfolio_view` — zero PII included.
- **Mobile Process Animation (`390×844`)**:
  - `.proc-m-spine-fill` scrubbed (`scaleY(0.4779)` mid-scroll) with **`[]` console warnings/errors** (`"Element not found: .proc-mobile-timeline"` eliminated).
- **Build & Static Export Gates**: Passed `eslint`, `tsc --noEmit`, `prepare:images`, `next build --webpack`, and `check:export`.

---

## 4. Remaining Checks Requiring Redeployment & GA4 Dashboard Access

After dispatching [deploy.yml](file:///Users/nadeerep/my_projects/software.duotek-web/.github/workflows/deploy.yml) (`approve_production = true`) and pulling `production` in Hostinger hPanel:

1. **Browser Network Tab on Live `https://software.duotek.ae/`**: Clear consent, click `"Allow analytics"`, and verify `https://analytics.google.com/g/collect?v=2&tid=G-VCD0B7H0G0` returns HTTP `204`/`200` for `page_view`, `service_select`, `portfolio_view`, `form_start`, and `generate_lead`.
2. **Tag Assistant Verification**: Confirm `"No hits were sent by this tag."` is resolved and events appear under Tag `G-VCD0B7H0G0`.
3. **GA4 Admin & Dashboard Checks (Owner Account Required)**:
   - Open **GA4 (`Duotek UAE`) → Reports → Realtime** to verify active user count increments and events appear.
   - Open **GA4 → Admin → DebugView** (with GA Debugger extension) to verify `business_division: "software"` & `page_hostname: "software.duotek.ae"` event parameters.
   - Verify **Data Filters** (ensure internal traffic filters are not excluding the tester's IP while testing) and **Google Tag Destination Settings** under Admin → Data Streams (`G-VCD0B7H0G0`).

---

## 5. Production Sign-Off Update (`2026-12-16`)

Owner verification on live `https://software.duotek.ae/` confirmed **GA4 Realtime tracking is working**, the **`generate_lead` event is verified**, and the **`generate_lead` Key Event is configured** (see [FINAL-PRODUCTION-REPORT.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/FINAL-PRODUCTION-REPORT.md) and [POST-LAUNCH-CHECKLIST.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/POST-LAUNCH-CHECKLIST.md)).
