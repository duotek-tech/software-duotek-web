# Hostinger deployment

This project exports a static site for the independent `software.duotek.ae` document root. It does not change the existing `duotek.ae` website.

## Before the first release

1. The four original Stitch images are stored in `assets/stitch-original/`; run `npm run prepare:images` to create the local responsive WebP files.
2. Use Node.js 22 and run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run prepare:images`, `npm run build`, and `npm run check:export`.
3. Create or connect the GitHub repository `duotek-software-web`. Keep complete source on `main`; the workflow writes only `out/` contents to `production`.
4. Keep repository variable `HOSTINGER_AUTODEPLOY_ENABLED` unset or set to `false`. A manual workflow run from `main` requires the `approve_production` checkbox. The workflow also supports GitHub Environment review rules for `hostinger-production`.
5. Run that explicitly approved workflow to create the first `production` release. No remote repository has been created or pushed by this implementation.

## Connect Hostinger

In Hostinger Git deployment, select this repository, branch `production`, and the dedicated document root for `software.duotek.ae`. Do not point it at the root website directory or change the existing `duotek.ae` deployment. The production branch contains static HTML and assets only; Hostinger does not need Node.js or a build command.

After the first release, verify `index.html`, `.htaccess`, `404.html`, `robots.txt`, `sitemap.xml`, and the local responsive concept WebP variants in the subdomain document root. Check HTTPS and hostname redirects, the homepage, a genuine 404, the privacy notice, mobile layouts, and the enquiry integration. Enable automatic GitHub or Hostinger deployment only after the production branch and subdomain root are confirmed.
