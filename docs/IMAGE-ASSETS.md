# Image Assets

Active production images served from `public/`:

- **Opening film**: `public/film/skyline-*.mp4` (wide 1080, wide 720, tall 720) and `public/film/still-*.webp`, rendered from `assets/film/`. `still-night-wide.webp` is the enquiry backdrop. See [HERO-ENTRANCE.md](HERO-ENTRANCE.md).
- **Previous hero surfaces**: `public/images/hero-panel-arch.webp`, `public/images/hero-panel-craft.webp`. The page no longer shows them; `prepare:images` and `check:export` still expect them.
- **Services showcases (`01`–`06`)**: `public/services/service-01-website.webp` through `service-06-maintenance.webp` and `-768.webp` mobile variants (generated from `assets/services-originals/`)
- **Selected Work showcases**: `public/projects/*.webp`, `-960.webp`, and `-mobile.webp` device-focused crops generated from `assets/projects-originals/` via `npm run prepare:projects` (`scripts/prepare-project-images.mjs`). See [SELECTED-WORK.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/SELECTED-WORK.md) for replacement instructions and pre-release artwork blockers.
- **Metadata & Brand Marks**: `public/images/og-software.jpg`, `public/icons/duotek-mark.png`, `public/icons/apple-touch-icon.png`

Unreferenced legacy mockups (`Tevvit`, `Aurora`, deprecated `concept-*` and `hero-approved` images) and source PNGs are kept outside `public/` so `out/` ships only active production assets. Run `npm run prepare:images` to verify active image assets before building.
