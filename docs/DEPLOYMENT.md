# Hostinger Deployment (`software.duotek.ae`)

This project exports a standalone static site (`output: "export"`) for the dedicated `https://software.duotek.ae/` subdomain document root. It never touches the separate `duotek.ae` parent website or its deployment root.

> **Live Status (`2026-12-16`)**: Initial release and automated GitHub Actions (`production`) → Hostinger deployment are live and signed off in [FINAL-PRODUCTION-REPORT.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/FINAL-PRODUCTION-REPORT.md). Keep `HOSTINGER_AUTODEPLOY_ENABLED = true` only when `main` auto-deploys are explicitly intended.

## Before Triggering Release

1. Source artwork originals live outside `public/` under `assets/projects-originals/` and `assets/services-originals/`. Active production WebP/JPEG/PNG assets reside in `public/` (`public/images/`, `public/services/`, `public/projects/`, `public/icons/`).
2. With Node.js `v22` (`npm@11.19.1`), run clean CI gates: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run prepare:images`, `npm run build`, and `npm run check:export`.
3. Repository: **`duotek-tech/software-duotek-web`** (`https://github.com/duotek-tech/software-duotek-web.git`). Complete Next.js source resides on `main`; GitHub Actions ([deploy.yml](file:///Users/nadeerep/my_projects/software.duotek-web/.github/workflows/deploy.yml)) builds cleanly and commits only `out/` artifacts (plus `.htaccess` and `RELEASE.txt`) to the orphan `production` branch.
4. Keep repository variable `HOSTINGER_AUTODEPLOY_ENABLED` unset or set to `false` for the initial release. Manual `workflow_dispatch` on `main` requires explicitly checking `approve_production = true` (plus any configured `hostinger-production` environment reviewers).
5. Detailed Git, GitHub Actions, Hostinger hPanel, rollback, and post-launch checks are documented in:
   - [PRODUCTION-DEPLOYMENT.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/PRODUCTION-DEPLOYMENT.md)
   - [POST-LAUNCH-CHECKLIST.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/POST-LAUNCH-CHECKLIST.md)
   - [ROLLBACK-PROCEDURE.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/ROLLBACK-PROCEDURE.md)

## Connect Hostinger (`software.duotek.ae` Only)

In Hostinger hPanel → **Websites → `software.duotek.ae` → Advanced → Git**, configure repository `https://github.com/duotek-tech/software-duotek-web.git`, branch **`production`**, and the dedicated `software.duotek.ae` subdomain document root (`public_html` of `software.duotek.ae` — **never** parent `duotek.ae`). No Node.js runtime or build command is needed on Hostinger.

After deploying, complete every live-domain check in [POST-LAUNCH-CHECKLIST.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/POST-LAUNCH-CHECKLIST.md) before enabling any automatic deployment triggers.
