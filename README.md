# Duotek Software website

Single-page Next.js App Router website for `https://software.duotek.ae/`, exported as static files for an independent Hostinger document root. Use Node.js 22 and npm.

## Local commands

- `npm ci`
- `npm run dev`
- `npm run lint`
- `npm run typecheck`
- `npm run prepare:images` (builds local WebP variants from `assets/stitch-original/`)
- `npm run build`
- `npm run check:export`

`npm run prepare:images` reads the four supplied Stitch originals in `assets/stitch-original/` and writes uncropped 480, 768, 1024 and 1376 pixel WebP variants.

The static deployable site is generated in `out/`. Copy only the contents of that directory to the subdomain's independent document root. The export includes `.htaccess`, `404.html`, `robots.txt`, `sitemap.xml`, and `RELEASE.txt` when created by CI.

## Hostinger release

Connect the `production` branch of repository `duotek-software-web` to the `software.duotek.ae` document root. Keep GitHub's repository variable `HOSTINGER_AUTODEPLOY_ENABLED` unset or false initially. Manual release requires `workflow_dispatch` from `main` and checking `approve_production`; optional GitHub Environment reviewers can provide an additional gate. This project does not deploy to `duotek.ae`.

## Release dependencies

The four website concept images are generated, optimized and integrated locally. Fontsource dependencies remain a network-blocked setup requirement; no Google Fonts runtime dependency is used.

The enquiry form uses the existing authorized Duotek Web3Forms access key. GA4 uses the existing Group property and consent behavior, restricted to the software subdomain. Verify Web3Forms accepts this new software form subject and hostname before launch.
