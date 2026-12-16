# Rollback Procedure (`software.duotek.ae`)

Safe recovery procedure in case a production deployment on `software.duotek.ae` introduces an unexpected routing, header, form, or runtime issue.

## 1. Fast GitHub + Hostinger Static Rollback (`production` Branch)

Because the `production` branch contains self-contained built static files (`out/`), rolling back requires **zero rebuild time** when reverting to an earlier tested `production` commit — or a clean deterministic revert on `main` triggering GitHub Actions:

### Option A — Instant Static Artifact Revert (~1–2 minutes)
The `production` branch is updated via linear commits (`deploy.yml` never force-pushes), retaining the full chronological tree history of every published release. To restore any exact prior deployment **including removing obsolete or newly introduced files** cleanly:

1. Locate the target known-good commit SHA (`<good-prod-sha>`) on `origin/production` (each commit message logs `Deploy static site from <GITHUB_SHA>` and `RELEASE.txt`).
2. Clean the working tree before checking out `<good-prod-sha>` so files added in later deploys are deleted automatically (preserving `.htaccess` explicitly):
   ```bash
   git fetch origin production
   git checkout -B rollback-prod origin/production
   git rm -rf --ignore-unmatch .
   git clean -fdx
   git checkout <good-prod-sha> -- .
   git add --all
   git add --force .htaccess
   git commit -m "Rollback production static export to <good-prod-sha>"
   git push origin rollback-prod:production
   ```
   *(If rolling back only the most recent deploy commit cleanly, `git revert --no-edit HEAD` also reverses added/deleted/modified files atomically.)*
3. In Hostinger hPanel → `software.duotek.ae` → **Git** → click **Deploy** to pull the restored `production` commit into the subdomain document root.
4. Clear any Hostinger CDN / LiteSpeed cache if enabled.
5. Verify `https://software.duotek.ae/RELEASE.txt` shows the restored commit hash and confirm HTML/routes load cleanly (`Cache-Control: max-age=0, must-revalidate`).

### Option B — Source Revert on `main` (Reproducible CI Rebuild)
1. Identify the offending commit on `main` and revert it locally:
   ```bash
   git revert <bad-main-sha>
   git push origin main
   ```
2. Trigger **GitHub Actions → Build and publish Hostinger static site → `workflow_dispatch` (`approve_production = true`)** so `lint`, `typecheck`, `prepare:images`, `build`, and `check:export` verify the reverted build before overwriting `production`.
3. Pull/deploy in Hostinger hPanel for `software.duotek.ae`.

---

## 2. Targeted `.htaccess` Isolation Recovery (Hostinger Apache 500 Errors)

If Apache returns `500 Internal Server Error` immediately after deploying (for instance due to an unexpected Hostinger Shared Hosting `mod_headers` or CSP directive restriction):

1. Inspect Hostinger **Error Logs** for `software.duotek.ae`.
2. Verify in Hostinger File Manager (`domains/software.duotek.ae/public_html/.htaccess`) whether any `<IfModule mod_headers.c>` or `ErrorDocument` rule triggered a syntax error.
3. Temporarily isolate the offending directive in `.htaccess` on `main`, test cleanly, and redeploy via Option B.
4. Confirm `https://duotek.ae/` continues operating independently (its root directory and `.htaccess` remain untouched).
