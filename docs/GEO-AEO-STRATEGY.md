# GEO & AEO Strategy (`software.duotek.ae`)

Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) readiness report for AI-assisted discovery across search assistants and LLM platforms.

## 1. Entity Clarity & Machine-Readable Truths

AI answer engines extract factual entity triples directly from semantic HTML and structured data. The exported website establishes unambiguous verified entity facts:

| Entity Attribute | Verified Public Statement |
| --- | --- |
| **Name & Legal Entity** | **Duotek Software**, operating under `Duotek International LLC`. Duotek Software is not a separately registered company, so never describe it as one. The copyright line names the legal entity. |
| **Relationship** | Software division of **Duotek Group** (`https://duotek.ae/`), based in Dubai, UAE. |
| **Core Services** | Custom Software Development (web applications, portals, booking systems, API/CRM/ERP integrations), Mobile App Development (iOS & Android), Business & Corporate Websites, Website Design & Development, E-commerce Development, Website Redesign, and Website Maintenance & Support. |
| **Target Markets** | Businesses and organizations in Dubai and across the United Arab Emirates. |
| **Primary Contact** | `sales@duotek.ae`, `+971 50 504 9838` (phone & multi-service WhatsApp), conversational project enquiry at `#enquiry`. |

## 2. Attribution Integrity (Zero Entity Conflation)

A critical GEO requirement is keeping portfolio credentials strictly truthful so answer engines never misattribute independent developer history as commissioned Duotek Group contracts:

- **`Duotek Project`**: Explicitly attributed to *FinoVision* (`https://www.finovision.net/` — Corporate Website Development with an interactive panel that illustrates UAE corporate tax and VAT).
- **`Built by our software engineer`**: Explicitly attributed to *Dr. Plus Home Healthcare* (iOS & Android patient app), and *Dr Plus Team* (iOS & Android workforce/HRMS app), representing verified prior engineering experience of our development team.

## 3. Answer-Ready FAQ Structure (AEO)

Every FAQ answer in [content/services.ts](file:///Users/nadeerep/my_projects/software.duotek-web/content/services.ts) was authored as a direct, concise, self-contained factual statement free of filler hype:

1. **Project Cost (Dubai)**: Explains variable scope/integration pricing and tailored quotations.
2. **Delivery Timelines**: Explains schedule mapping from page/screen counts, reviews, and API integrations.
3. **Website Redesign & Migration**: Covers UX/UI upgrades alongside URL redirect & SEO preservation planning.
4. **Mobile Apps (iOS & Android)**: Asked as "Do you develop iOS and Android mobile apps in Dubai?", which the answer addresses directly. Covers customer-facing booking apps and workforce management tools integrated with backend APIs.
5. **SEO-Friendly Foundations**: Documents semantic HTML, logical headings, descriptive metadata/alt text, and fast responsive assets without ranking guarantees.
6. **Custom Business Software & Integrations**: Covers portals, booking engines, payment gateways, CRMs, and ERPs.
7. **Hosting Guidance, Maintenance & Support**: Explains post-launch updates and scoped support agreements.
8. **Code & Asset Ownership**: States clearly that source code, design assets, licensing, and handover terms are defined contractually before development begins.

All 8 answers live in pre-rendered DOM (`out/index.html`) AND exact 1-to-1 `FAQPage` JSON-LD so JavaScript-disabled crawlers and LLM retrieval pipelines parse the full text identically.

## 4. Evaluation of Optional AI Discovery File (`public/llms.txt`)

- **Decision**: Implemented a concise, strictly factual 32-line [public/llms.txt](file:///Users/nadeerep/my_projects/software.duotek-web/public/llms.txt) (`< 1.3 KB`, cached `max-age=0, must-revalidate` alongside `.txt` in `.htaccess`).
- **Justification**: Provides an optional, low-maintenance summary of Duotek Software's verified identity, service categories, contact details, and exact portfolio attribution boundaries for tools that inspect `/llms.txt`.
- **Realistic Expectation**: No discovery file (`llms.txt` or `JSON-LD`) guarantees citations or recommendations by third-party AI systems; authority and citations over time continue to depend on consistent entity references, real client launches, and search index visibility.
