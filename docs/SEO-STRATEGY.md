# SEO Strategy & Technical Verification (`software.duotek.ae`)

Commercial keyword research, on-page optimization, technical static-export verification, and Schema.org structured data specification for Duotek Software in Dubai and across the UAE.

## 1. Strategic Positioning

Duotek Software operates as the dedicated digital product and software engineering division of **Duotek Group** (`DUOTEK Information Technologies LLC`, based in Dubai, UAE) at `https://software.duotek.ae/`.  
Unlike single-channel web design agencies, Duotek Software delivers websites, iOS & Android mobile applications, e-commerce stores, and custom business software. All metadata, copy, and structured data were realigned in Phase C to reflect all three commercial pillars accurately without altering the editorial `BUILD DIFFERENT.` hero headline.

## 2. Commercial Keyword Research (Dubai and across the UAE)

Based on live web SERP analysis for UAE software and web development service buyers (strictly distinguishing observed active market search phrasing from broader suggested opportunities—without fabricated search volume, keyword difficulty, or traffic numbers):

| Service Category | Verified Market Search Phrasing (Observed in UAE Commercial SERPs) | Suggested Long-Tail & Adjacent Keyword Opportunities |
| --- | --- | --- |
| **Website Design & Development** | `website design company Dubai`, `web development agency UAE`, `custom web design services Dubai`, `responsive web design services UAE`, `SEO-friendly web design Dubai` | `bespoke website development Dubai`, `Next.js web development company Dubai`, `web design studio UAE` |
| **Business & Corporate Websites** | `corporate web design company Dubai`, `UAE corporate web development firm`, `web design services Abu Dhabi & Dubai` | `B2B corporate website development Dubai`, `company profile website design UAE`, `multilingual business website Dubai` |
| **Mobile Application Development** | `mobile app development company Dubai`, `custom mobile app development UAE`, `Flutter / React Native developers Dubai`, `iOS and Android app development UAE`, `enterprise mobile apps Dubai` | `healthcare mobile app development Dubai`, `workforce HRMS mobile app UAE`, `cross-platform booking app Dubai` |
| **Custom Software & Web Applications** | `custom software development Dubai`, `custom web development UAE`, `enterprise software CRM ERP Dubai`, `API integration services UAE` | `custom client portal development Dubai`, `business workflow automation software UAE`, `SaaS web application development Dubai` |
| **E-commerce Development** | `e-commerce website development Dubai`, `online store design UAE`, `Shopify / WooCommerce developers Dubai`, `UAE payment gateway integration (PayTabs, Tabby, Telr, Checkout.com)` | `custom e-commerce storefront Dubai`, `headless commerce development UAE`, `conversion-focused online store Dubai` |
| **Website Redesign** | `website redesign Dubai`, `CMS website redesign Dubai`, `modernize corporate website UAE` | `website migration and SEO preservation Dubai`, `UI/UX website overhaul UAE` |
| **Website Maintenance & Support** | `website maintenance services Dubai`, `ongoing technical support UAE`, `security & uptime monitoring Dubai` | `corporate website care plan UAE`, `monthly web support SLA Dubai` |

*Constraint Note: Quantitative monthly search volumes, CPCs, keyword difficulty scores, and competitor rank positions are intentionally omitted rather than estimated or fabricated. Validate exact monthly impressions post-launch using Google Search Console once `software.duotek.ae` is live.*

## 3. On-Page SEO Implementation Audit (`AUD-08` & `AUD-01`)

| Signal | Phase C Implementation (`out/index.html` Verified) |
| --- | --- |
| **Page Title** | `Websites, Mobile Apps & Software Dubai \| Duotek Software` (56 characters — covers Websites, Mobile Apps, Custom Software, Dubai, and Brand concisely without SERP truncation) |
| **Meta Description** | `Duotek Software engineers custom websites, iOS & Android mobile apps, e-commerce stores and business software in Dubai and across the UAE—part of Duotek Group.` (159 characters — accurate commercial summary spanning mobile apps, custom software, e-commerce, Dubai/UAE, and parent relationship) |
| **Open Graph & Twitter Cards (`AUD-01` / `RB-05`)** | Dedicated `1200×630` card generated at [og-software.jpg](file:///Users/nadeerep/my_projects/software.duotek-web/public/images/og-software.jpg) matching the approved hero identity; referenced via absolute URL `https://software.duotek.ae/images/og-software.jpg`. Obsolete `og-parent.jpg` deleted. |
| **Canonical & Indexability** | Homepage: `https://software.duotek.ae/` (`index, follow`). Privacy Policy ([privacy/index.html](file:///Users/nadeerep/my_projects/software.duotek-web/app/privacy/page.tsx)): canonical `https://software.duotek.ae/privacy/` with `noindex, follow` (non-commercial legal notice kept out of organic search competition). `404.html`: `noindex, nofollow`. |
| **Heading Hierarchy (`H1`–`H3`)** | Single `H1` (`BUILD DIFFERENT.`), sequential `H2` chapter titles (`WHAT WE BUILD.`, `FROM IDEA TO EXPERIENCE.`, `BUILT FOR THE REAL WORLD.`, `CREATIVE THINKING. SERIOUS ENGINEERING.`, `QUESTIONS. ANSWERED.`, `LET'S BUILD WHAT'S NEXT.`), sr-only footer `H2` landmark heading + `H3` footer utility columns (`AUD-14`), semantic `H3` project names, capabilities, process stages, and FAQ questions. |
| **Visuals & Alt Attributes** | Purely decorative background mockups use `alt=""` inside `aria-hidden` stages; meaningful portfolio and service showcases use descriptive domain-specific `alt` text (`Sakura Labs`, `Dr. Plus Home Healthcare`, `Dr Plus Team`, `FinoVision`). |
| **Primary Copy Representation** | Hero subcopy, FAQ items 01/04/06, Selected Work (`Dr. Plus Home Healthcare`, `Dr Plus Team`, `FinoVision`), Enquiry chips (`Mobile Application Development`, `Custom Software / Web Applications`), and default WhatsApp message represent web, mobile, and software equally. |

## 4. Technical SEO & Static Export Verification

Verified directly against compiled static output (`out/`):

- **Server-Rendered Critical Content**: Hero H1, subcopy, all 6 service titles/descriptions, all 4 process stages, all 4 projects, all 4 capability groups, all 8 FAQs, and enquiry intro copy render directly into static HTML (`out/index.html`) without waiting for client JavaScript.
- **`robots.txt`**: `Allow: /` with explicit `Sitemap: https://software.duotek.ae/sitemap.xml`. Zero blocking of CSS, JS, fonts, or images.
- **`sitemap.xml`**: Contains `https://software.duotek.ae/` cleanly (`lastmod: 2026-12-16`). Trailing slash configuration matches `trailingSlash: true` in [next.config.ts](file:///Users/nadeerep/my_projects/software.duotek-web/next.config.ts) and Apache rewrite rules in [public/.htaccess](file:///Users/nadeerep/my_projects/software.duotek-web/public/.htaccess).
- **HTTPS & Canonical Host Redirects**: Configured in `.htaccess` (`301` redirect forcing `https://software.duotek.ae`), isolated strictly to `software.duotek.ae` without altering parent `duotek.ae`.
- **Google Search Console Verification (`software.duotek.ae` Only)**: Verified via static HTML ownership file [google813758c08800d8a7.html](file:///Users/nadeerep/my_projects/software.duotek-web/public/google813758c08800d8a7.html) (`google-site-verification: google813758c08800d8a7.html`), exported verbatim to `out/google813758c08800d8a7.html` and guarded on every build by [check-export.mjs](file:///Users/nadeerep/my_projects/software.duotek-web/scripts/check-export.mjs) so future releases preserve Search Console ownership cleanly.
- **Custom 404 Handling**: `ErrorDocument 404 /404.html` renders styled dark-theme `out/404.html`.

## 5. Structured Data (`JSON-LD @graph`)

Verified in [app/page.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/app/page.tsx) and exported `out/index.html`:

- **`Organization` (`#organization`)**: `Duotek Software`, `legalName: DUOTEK Information Technologies LLC`, official logo ImageObject (`/icons/duotek-mark.png`), `og-software.jpg` image, `areaServed` (Dubai & United Arab Emirates), `contactPoint` (`sales`), verified `sameAs` links, `parentOrganization` (`Duotek Group`), and `hasOfferCatalog`.
- **`WebSite` (`#website`) & `WebPage` (`#webpage`)**: Linked cleanly to `Organization` and `primaryImageOfPage`.
- **`BreadcrumbList` (`#breadcrumb`)**: Canonical homepage trail.
- **`OfferCatalog` (`#offer-catalog`) & 8 `Service` nodes**: Covers all 6 visible web services **plus** `Mobile Application Development` (iOS & Android) and `Custom Software Development & API Integrations`, matching visible Hero, FAQ, Selected Work, and Enquiry content 1-to-1.
- **`FAQPage` (`#faq`)**: Dynamically mapped directly from `faqs` in [content/services.ts](file:///Users/nadeerep/my_projects/software.duotek-web/content/services.ts) so visible accordion text and JSON-LD never drift.
- *Disclosure*: Structured data improves machine readability and does not guarantee rich search results. Zero fabricated reviews, ratings, pricing tiers, street addresses, or founding dates are emitted.
