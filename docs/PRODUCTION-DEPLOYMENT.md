# Production Deployment Guide (`software.duotek.ae`)

Reproducible build, release gating, GitHub Actions workflow setup, and Hostinger static deployment procedure for `software.duotek.ae`.

## 1. Repository & Branch Architecture

- **Framework**: Next.js `16.5.1` (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`, `poweredByHeader: false` in [next.config.ts](file:///Users/nadeerep/my_projects/software.duotek-web/next.config.ts)).
- **Target Domain**: `https://software.duotek.ae/` (dedicated subdomain document root only — completely isolated from parent `https://duotek.ae/`).
- **Configured Git Remotes (Observed Locally)**:
  - `origin` → `https://github.com/duotek-tech/software-duotek-web.git`
  - `nadeerep07` → `https://github.com/nadeerep07/software-duotek-web.git`
- **Branch Model**:
  - `main`: Full Next.js application source code, `assets/` source originals, scripts, docs, and `.github/workflows/deploy.yml`.
  - `production`: Orphan static artifact branch automatically built and populated strictly with the contents of `out/` (plus `RELEASE.txt` and `.htaccess`) by GitHub Actions.

---

## 2. GitHub Actions Deployment Pipeline ([deploy.yml](file:///Users/nadeerep/my_projects/software.duotek-web/.github/workflows/deploy.yml))

The existing workflow (`Build and publish Hostinger static site`) enforces strict verification before writing to `production`:

1. **Runtime Pinning**: Node.js `v22` + `npm@11.19.1`.
2. **Safety Gates**:
   - Triggers on `push` to `main` **ONLY IF** repository variable `HOSTINGER_AUTODEPLOY_ENABLED == 'true'`.
   - Or manual `workflow_dispatch` on `main` **ONLY IF** input `approve_production` is explicitly checked (`true`).
   - Targets GitHub Environment `hostinger-production` (supports optional required reviewers).
3. **Validation Sequence**:
   - `npm ci` (verified `package.json` & `package-lock.json` dependencies match cleanly)
   - `npm run lint`
   - `npm run typecheck`
   - `npm run prepare:images`
   - `npm run build` (`next build --webpack`)
   - `npm run check:export`
4. **Static Tree Publication**:
   - Writes build traceability metadata (`source_commit`, `workflow_run`, `workflow_run_url`) to `out/RELEASE.txt`.
   - Copies only `out/.` onto the orphan `production` branch, forces inclusion of `.htaccess` (`git add --force .htaccess`), commits cleanly, and pushes `HEAD:production`.

---

## 3. Pre-Deployment Owner Checks

1. **Source Repository (`main` on `duotek-tech/software-duotek-web`)**:
   - All approved Stage 02–Phase D code, single-page structure, WebP assets, documentation, deleted legacy assets, and removed exploratory HTML prototypes (`duotek_software_desktop_landing_page.html`, `duotek_software_mobile_landing_page.html`) are committed and pushed exclusively to `origin/main` (`duotek-tech/software-duotek-web`).
   - *(Note: `nadeerep07` personal remote is left untouched unless explicitly authorized.)*
2. **Confirm GitHub Settings on `duotek-tech/software-duotek-web`**:
   - Ensure repository variable `HOSTINGER_AUTODEPLOY_ENABLED` is unset or `false` before the first manual smoke deploy.
   - Verify `Settings → Environments → hostinger-production` reviewers if manual approval gates are desired.
   - Confirm `Settings → Actions → General → Workflow permissions` grants **Read and write permissions** so `github-actions[bot]` can push to `production`.
3. **Hostinger hPanel Git & Domain Configuration**:
   - Open Hostinger **Websites → `software.duotek.ae` Dashboard → Advanced → Git** (verify strictly that you are configuring `software.duotek.ae`, NOT `duotek.ae`).
   - **Repository**: `https://github.com/duotek-tech/software-duotek-web.git`
   - **Branch**: `production`
   - **Install Path / Document Root**: Dedicated subdomain root for `software.duotek.ae` (leave Node.js / build commands disabled — `production` contains static Apache-ready files and `.htaccess` only).
   - **Force HTTPS & SSL**: Confirm SSL certificate is active for `software.duotek.ae` in Hostinger (do **not** enable Hostinger's auto-deploy webhook until the initial manual `production` branch push and document root are verified).

---

## 4. Exact Release Execution Sequence

1. Confirm clean `main` push at `https://github.com/duotek-tech/software-duotek-web`.
2. In GitHub → **Actions** → **Build and publish Hostinger static site** → **Run workflow** (`Branch: main`, check **`approve_production = true`**).
3. Wait for all CI checks (`lint`, `typecheck`, `prepare:images`, `build`, `check:export`, publish to `production`) to pass green.
4. Inspect `origin/production` commit on GitHub to confirm it contains `index.html`, `.htaccess`, `404.html`, `robots.txt`, `sitemap.xml`, `llms.txt`, `RELEASE.txt`, `privacy/`, `images/`, `services/`, `projects/`, `film/`, `icons/`, and `_next/` — and zero source files (`assets/`, `components/`, `app/`, `.env*`).
5. Trigger manual **Deploy** in Hostinger hPanel specifically inside **`software.duotek.ae` → Advanced → Git** (`production` branch).
6. Execute the complete verification in [POST-LAUNCH-CHECKLIST.md](file:///Users/nadeerep/my_projects/software.duotek-web/docs/POST-LAUNCH-CHECKLIST.md).
