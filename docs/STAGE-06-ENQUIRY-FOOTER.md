# Stage 06 — Project Enquiry & Footer Documentation

Complete technical specification for the Stage 06 conversational Project Enquiry form (`#enquiry`), editorial Footer, validation, analytics, privacy alignment, and launch verification blockers.

## 1. Enquiry Architecture ([enquiry-section.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/enquiry-section.tsx))

- **Service Interest Chips (`"I'm interested in..."`)**:
  - Multi-select pill toggles covering 8 categories: `Website Design & Development`, `Business & Corporate Websites`, `Mobile Application Development`, `E-commerce Development`, `Custom Software / Web Applications`, `Website Redesign`, `Maintenance & Support`, `Something Else`.
  - **Initial state**: zero services preselected.
  - **Services CTA integration**: Listens for `"duotek:select-service"` custom event and idempotently adds the mapped service chip without deselecting existing choices or clearing user input.
- **Removed Budget Section**: Estimated budget options and state are intentionally omitted to lower initial enquiry friction.
- **Validation Rules** (`noValidate` with explicit accessible client validation):
  - `Full name`: required (trimmed non-empty).
  - `Company name`: optional (`"Not provided"` when blank in submission payload).
  - `Email address`: required + format check (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`).
  - `Phone number`: optional; validated only if non-empty (`^[+\d\s()-]{7,24}$` and 7–16 digits).
  - `Tell us about your project.`: required (trimmed non-empty).
  - Error feedback sets `aria-invalid`, `aria-describedby`, and inline `role="alert"` messages; entered form values and selected chips are preserved across failed submissions and only reset upon confirmed Web3Forms acceptance.
- **Submission & Spam Protection**:
  - Client `POST` of `FormData` to `https://api.web3forms.com/submit` using public key `site.web3formsKey`, with double-submission ref guard (`submittingRef`) and CSS-hidden `botcheck` honeypot field.
  - Serializes all selected services cleanly under `service` (comma-separated string or `"Not specified"`).
- **Analytics Events** ([analytics.ts](file:///Users/nadeerep/my_projects/software.duotek-web/lib/analytics.ts)):
  - `form_start` (`{ form_type: "software_project_enquiry" }`) fired once on first interaction.
  - `generate_lead` (`{ service_type, form_type: "software_project_enquiry" }`) fired strictly on Web3Forms `response.ok && result.success`. Zero PII is passed to analytics.
  - `whatsapp_click` / `email_click` (`{ cta_location: "enquiry" }`) preserved on the compact Dubai direct-contact strip.
- **Privacy Alignment**: [privacy/page.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/app/privacy/page.tsx#L8) accurately describes collected fields without budget references.

## 2. Editorial Footer ([footer-section.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/footer-section.tsx))

- **Opening Bar**: Duotek Software mark + `DUBAI · UNITED ARAB EMIRATES` + `Good things start with a conversation.` + circular `#enquiry` anchor button.
- **Navigation & Contact Groups**:
  - `Explore`: Services (`#services`), Our Work (`#work`), Process (`#process`), About (`#why-duotek`), FAQ (`#faq`).
  - `Connect`: `mailto:sales@duotek.ae`, `tel:+971505049838`, `WhatsApp`, `Instagram`, `Facebook`.
  - `Company`: `Duotek Group` (`https://duotek.ae/`), `Privacy Policy` (`/privacy/`), `Dubai, UAE`.
- **Brand Typography**: Responsive full-width `DUOTEK` display wordmark (`Mona Sans Variable` `900`) over burnt-orange letterspaced `SOFTWARE` sub-label.
- **Legal & Control Row**: Copyright notice, Duotek Group attribution, and accessible `Back to top` button honoring `prefers-reduced-motion: reduce`.

## 3. Release Status (`RB-04` — Closed)

- **Closed (`2026-12-16`)**: Web3Forms access key (`ed095505-2274-421f-b147-0297765afcc6`) is configured, dark-theme browser autofill overrides were implemented in Phase B, and the project owner confirmed submission, Web3Forms dashboard receipt, and email delivery to `sales@duotek.ae`.
- **Post-Launch Verification**: Production-domain live form smoke testing on `https://software.duotek.ae/` is tracked cleanly in [POST-LAUNCH-CHECKLIST.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/POST-LAUNCH-CHECKLIST.md).
- **Selected Work Blockers**: `RB-01`, `RB-02`, and `RB-03` closed in [SELECTED-WORK.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/SELECTED-WORK.md#L38-L45).
