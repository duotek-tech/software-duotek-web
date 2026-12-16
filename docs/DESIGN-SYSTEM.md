# Duotek Software Design System

Single source of truth for typography, dark surfaces, accents, buttons, spacing, and visual boundaries across the website shell (`app/globals.css`).

## 1. Colour System

| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#151515` | Primary page canvas across Hero, Services, Process, Work, Why Duotek, FAQ, Enquiry, Footer |
| `--bg-surface` | `#1B1B1B` | Elevated containers, tickets, form wrapper, maintenance matrix, header compact button |
| `--bg-elevated` | `#222222` | Sub-headers inside elevated panels |
| `--text-primary` | `#F4F2EE` | Primary headings, labels, key copy |
| `--text-secondary` | `#D2CEC6` | Supporting paragraphs, descriptions, navigation links |
| `--text-muted` | `rgba(244, 242, 238, 0.62)` | Secondary captions, timestamps, scope metadata |
| `--accent` | `#EF5B24` | Primary CTA fill, eyebrow accents, active indicators, focus outline |
| `--accent-hover` | `#FF6E39` | Primary CTA hover fill |
| `--border-subtle` | `rgba(244, 242, 238, 0.12)` | Section and list rules |
| `--border-strong` | `rgba(244, 242, 238, 0.24)` | Interactive outlines and form field borders |

Light surfaces (`#FFFFFF`, `#FAF8F4`) are scoped exclusively **inside** showcased website and product interfaces (`.surface-frame`, `.svc-demo-browser`, `.svc-corp-canvas`, `.svc-compare-card.is-after`, `.svc-app-mobile-slice`) and never leak onto surrounding page sections.

## 2. Typography Tokens (Verified via `document.fonts`)

Loaded locally via `@fontsource-variable/mona-sans`, `@fontsource-variable/dm-sans`, and `@fontsource/dm-mono` in `app/layout.tsx`:

- **Display (`--font-display`)**: `"Mona Sans Variable", "Mona Sans", sans-serif`
  - Hero display (`BUILD DIFFERENT.`): `font-weight: 900`, `font-stretch: 94%`, `letter-spacing: -0.025em`
  - Major section headings (`h2` across Services, Process, Work, Why, FAQ, Enquiry): `font-weight: 900`, `font-stretch: 94%`, `line-height: 0.92`, `letter-spacing: -0.025em`
  - Service & card titles (`h3`): `font-weight: 700`, `font-stretch: 96%`, `line-height: 1.06–1.15`, `letter-spacing: -0.02em`
- **Body & UI (`--font-sans`)**: `"DM Sans Variable", "DM Sans", sans-serif` (`16px` base, `1.55` line height; navigation, buttons, forms, service descriptions)
- **Labels & Numbering (`--font-mono`)**: `"DM Mono", monospace` (`8.5px–11px`, uppercase tracking `0.06em–0.14em`)

## 3. Shared Controls & Focus States

- **Radius**: `--radius-control: 3px` for buttons, inputs, jump pills, and compact header CTA; `--radius-surface: 4px` for structural cards/forms.
- **Primary Button (`.button.button-orange` / `.hero-btn-primary`)**: `min-height: 44px`, `#EF5B24` background, `#151515` ink, `font-weight: 650`.
- **Outline / Secondary (`.hero-btn-outline` / `.site-header .nav-cta` / `.work-store-link`)**: `1px solid var(--border-strong)`, `--bg-surface` fill, `#EF5B24` hover transition.
- **Selected Work Action Links (`.work-link-primary` / `.work-store-link`)**: `min-height: 44px`, `--radius-control` (`3px`), semantic external anchors outside showcase imagery; see [SELECTED-WORK.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/SELECTED-WORK.md).
- **Focus Ring**: `2px solid var(--accent)`, `outline-offset: 3px` across all focusable elements.

## 4. Layout Grid & Spacing

- Desktop container width: `min(1360px, 100% - 100px)` (`calc(100% - 36px)` on viewports `<= 820px`).
- Vertical section spacing: `--section-space-y: clamp(42px, 5vw, 68px)` (`38px` on mobile), preserving uninterrupted borderless `#151515` charcoal flow across all homepage chapters (Hero → Services → Process → Work → Why Duotek → FAQ → Enquiry → Footer) defined by typography and spatial pacing rather than section-level horizontal dividers.

## 5. Stage 05 Modules (`#why-duotek` & `#faq`)

- **About / The Duotek Difference ([about-section.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/about-section.tsx))**: 2×2 open quadrant composition (`border-light` hairlines, no drop-shadow SaaS cards) pairing bespoke animated technical SVG motifs with 4 capability modules (`01–04`) and an integrated `duotek.ae` group statement; switches to alternating horizontal header/motif alignment on mobile (`<= 767px`).
- **FAQ ([faq-section.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/faq-section.tsx))**: 8-item single-open editorial accordion (`01–08`) synced dynamically with `FAQPage` JSON-LD in [page.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/app/page.tsx), keeping full answer DOM nodes intact via CSS Grid row transitions and keyboard arrow navigation.
- **Stage 06 Project Enquiry & Editorial Footer**: Documented in [STAGE-06-ENQUIRY-FOOTER.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/STAGE-06-ENQUIRY-FOOTER.md).
- **Hero & Navigation Entrance Choreography**: Documented in [HERO-ENTRANCE.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/HERO-ENTRANCE.md).
