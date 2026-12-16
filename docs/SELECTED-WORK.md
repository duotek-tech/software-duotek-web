# Stage 04 — Selected Work Documentation

Implementation specification, verified destinations, asset pipeline, and mandatory production release blockers for `#work`.

## 1. Architecture & Components

- **Data source**: [projects.ts](file:///Users/nadeerep/my_projects/software.duotek-web/content/projects.ts)
- **Component**: [work-showcase.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/work-showcase.tsx) (exported as `Work` via [site-interactions.tsx](file:///Users/nadeerep/my_projects/software.duotek-web/components/site-interactions.tsx))
- **Styling**: `#work.work-section` in [globals.css](file:///Users/nadeerep/my_projects/software.duotek-web/app/globals.css)
- **Motion**: Natural vertical scroll using GSAP ScrollTrigger masked image reveals (`clipPath` + transform) and gentle heading/metadata entrances, with full immediate visibility under `prefers-reduced-motion: reduce`.
- **Analytics & Accessibility**: Preserves `portfolio_view` intersection tracking (`data-project-name`), semantic `<article>` landmarks, meaningful alt attributes, and external `target="_blank" rel="noopener noreferrer"` links positioned outside the artwork.
- **Navigation Note**: `Explore All Projects` is intentionally omitted until a dedicated portfolio archive destination is approved.

## 2. Project Inventory, Attribution & Verified Links

| # | Project | Category | Attribution | Verified Links |
| --- | --- | --- | --- | --- |
| 01 | **Sakura Labs** | Creative Website Development | Engineering Team Portfolio | Website: https://sakuralabs.in/ |
| 02 | **Dr. Plus Home Healthcare** | Mobile Application Development | Engineering Team Portfolio | App Store: https://apps.apple.com/in/app/dr-plus-home-healthcare/id6757393421 <br> Google Play: https://play.google.com/store/apps/details?id=com.drplus.homecare.user |
| 03 | **Dr Plus Team** | Workforce Management & HRMS | Engineering Team Portfolio | App Store: https://apps.apple.com/in/app/dr-plus-team/id6827041110 <br> Google Play: https://play.google.com/store/apps/details?id=com.drplus.staff |
| 04 | **FinoVision** | Corporate Website Development | Duotek Project | Website: https://www.finovision.net/ |

*(Reference brochure used during metadata verification: https://projects-brochure.vercel.app/)*

## 3. Artwork Pipeline & Swapping Images

Source PNGs reside in `assets/projects-originals/` (outside `public/`) and are optimized without distortion into full-resolution WebP, compact `-960.webp`, and device-focused `-mobile.webp` crops via:

```bash
npm run prepare:projects
```

To replace any showcase artwork once corrected PNGs are ready:
1. Overwrite the corresponding PNG in `assets/projects-originals/` (`Sakura Labs Neon Tech Showcase-1.png`, `Dr.Plus Home Healthcare Hero.png`, `Dr.Plus Team HRM Application Showcase.png`, `Finovision Clarity Across Every Part-2.png`).
2. Run `npm run prepare:projects`.
3. Rebuild (`npm run build && npm run check:export`). No component, layout, or animation changes are required.

## 4. Production Release Status & Blocker Log

All Selected Work release blockers are **Closed** per owner sign-off (`2026-12-16`):

- **Closed — `RB-01` (Dr. Plus Home Healthcare)**: Corrected `Dr.Plus Home Healthcare Hero.png` (`1672×941`) activated into `drplus-healthcare.webp`, `-960.webp`, and `-mobile.webp` (fixing `"doorstep"` copy and consistent `"Dr.Plus"` branding). Remaining minor `"Profele"` tab label inside angled mockup frames accepted by project owner as a non-blocking cosmetic imperfection at intended display size.
- **Closed — `RB-02` (Dr Plus Team)**: Existing artwork (`Dr.Plus Team HRM Application Showcase.png`, `1585×992`) approved by project owner at intended website display size; remaining minor UI spelling corrections tracked solely as optional post-launch cosmetic improvements when a new source is supplied.
- **Closed — `RB-03` (Sakura Labs)**: Commercial showcase and anime character artwork usage permission confirmed by project owner (`Sakura Labs Neon Tech Showcase-1.png`, `1870×841`).
- **Closed — FinoVision**: Verified panoramic artwork (`Finovision Clarity Across Every Part-2.png`, `1870×841`) with `AED 0` tax calculation and zero spelling defects.
