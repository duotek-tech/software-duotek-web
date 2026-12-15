# Image assets

Production source images are the four supplied Stitch originals in `assets/stitch-original/`: `hero_agency_showcase.jpg.jpeg`, `concept_hospitality.jpg.jpeg`, `concept_commerce.jpg.jpeg`, and `concept_studio_platform.jpg.jpeg`. The image preparation script maps them to the hero, Alcove, Artisanal Coffee Co., and The New Vernacular sections. Each source is 1376×768.

Run `npm run prepare:images` to create uncropped responsive 480, 768, 1024, and 1376 pixel WebP variants in `public/images/`. The hero is prioritized and below-the-fold project images load lazily. The project cards are explicitly labeled Concept Project.

The earlier generated PNGs remain preserved in `assets/generated-concepts/` as requested. They are not used as production sources.
