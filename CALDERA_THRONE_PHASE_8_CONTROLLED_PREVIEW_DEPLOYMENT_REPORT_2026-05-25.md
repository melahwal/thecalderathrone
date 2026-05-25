# The Caldera Throne Phase 8 Controlled Preview Deployment Report

Date: 2026-05-25

Task: controlled preview branch deployment only.

Live website: `https://thecalderathrone.com/`

## 1. Summary Of Phase 8

Phase 8 created a controlled remote preview branch for review without merging into `main`, without pushing `main`, without changing DNS, without changing hosting settings, and without deploying to the live production domain.

The preview branch was pushed to GitHub:

```text
preview/caldera-2026-05-25
```

No automatic preview deployment URL was detected from GitHub after the branch push. The branch is available for review and for any external preview/deployment provider to use if configured.

## 2. Branch Before Work

Starting branch:

```text
phase-7-controlled-preview-deployment-prep
```

Starting HEAD:

```text
21ca41a Prepare controlled preview deployment documentation
```

Working tree before work:

```text
## phase-7-controlled-preview-deployment-prep
```

The working tree was clean before starting.

## 3. Safety Tag Created

Created local annotated safety tag:

```text
pre-preview-caldera-2026-05-25
```

Tag message:

```text
Pre-preview safety point before controlled preview deployment
```

The tag points to:

```text
21ca41a7a2115e96bc16e0ba79e5c76b2bf89b4a
```

The safety tag was kept local. It was not pushed.

## 4. Remote And Deployment Configuration Inspection

Remote:

```text
origin https://github.com/melahwal/thecalderathrone.git
```

Findings:

- GitHub repository default branch is `main`.
- GitHub API reports `has_pages: false`.
- `GET /repos/melahwal/thecalderathrone/pages` returned `404`, confirming GitHub Pages is not configured for this repository.
- No `.github/workflows` files were found locally.
- GitHub API reports zero workflows.
- GitHub API reports zero deployment records.
- No `CNAME`, `netlify.toml`, `vercel.json`, `_redirects`, `package.json`, `firebase.json`, `web.config`, `render.yaml`, or `app.yaml` deployment config was found locally.
- Live response headers show the production site is behind Cloudflare.

Decision:

- Pushing a non-main GitHub branch does not appear to update production based on local repo config, GitHub repository state, and GitHub API data.
- There is no evidence that pushing `preview/caldera-2026-05-25` updates the live production domain.
- Because production appears to be external/Cloudflare-backed, a separate hosting dashboard may still be needed to create or locate a preview URL.

## 5. Preview Branch Created

Created local preview branch:

```text
preview/caldera-2026-05-25
```

The preview branch was created from the tested Phase 7 state:

```text
21ca41a Prepare controlled preview deployment documentation
```

No merge into `main` was performed.

## 6. Whether Preview Branch Was Pushed

Yes. The allowed preview branch push was performed:

```text
git push origin preview/caldera-2026-05-25
```

Remote branch after push:

```text
21ca41a7a2115e96bc16e0ba79e5c76b2bf89b4a refs/heads/preview/caldera-2026-05-25
```

Remote `main` remains unchanged:

```text
646a2fa040f92015d81ee7103edc505aaff78100 refs/heads/main
```

No force push was used.

No tag was pushed.

No `main` or `master` push was performed.

## 7. Whether A Preview URL Was Detected

No preview URL was detected.

Evidence:

- The Git push response only provided a GitHub pull request creation URL.
- GitHub API still reports zero deployments.
- GitHub API still reports zero workflows.
- GitHub Pages is disabled for the repository.
- No Netlify/Vercel/Cloudflare Pages config file was available locally to infer a preview URL.

GitHub branch review URL:

```text
https://github.com/melahwal/thecalderathrone/tree/preview/caldera-2026-05-25
```

Pull request creation URL shown by GitHub, not used:

```text
https://github.com/melahwal/thecalderathrone/pull/new/preview/caldera-2026-05-25
```

No pull request was opened because this task requested a preview branch, not a PR.

## 8. Local Smoke Test Results

Local smoke testing used a temporary host-like static server on:

```text
http://127.0.0.1:8131/
```

The temporary server mapped extensionless routes such as `/novels` to local source files such as `novels.html`. No routing files were added to the repository.

Local URLs tested:

- `http://127.0.0.1:8131/`
- `http://127.0.0.1:8131/novels`
- `http://127.0.0.1:8131/characters`
- `http://127.0.0.1:8131/illustrations`
- `http://127.0.0.1:8131/adaptation`
- `http://127.0.0.1:8131/author`
- `http://127.0.0.1:8131/rights`
- `http://127.0.0.1:8131/sitemap.xml`
- `http://127.0.0.1:8131/robots.txt`

Results:

| Check | Result |
| --- | --- |
| Public routes returned 200 locally | Passed |
| `.html` source file fallback tested | Passed |
| CSS loaded | Passed |
| JavaScript loaded | Passed |
| Optimized images loaded | Passed |
| No loaded broken images | Passed |
| No browser console/runtime errors captured | Passed |
| No horizontal overflow at 1366 x 768 | Passed |
| Primary navigation `.html` regression | None found |
| Language selector visible | Passed |
| English LTR | Passed |
| Arabic RTL simulation via `?tl=ar` | Passed |
| Static audit script | Passed |

Static validator result:

```text
Static site audit checks passed.
Checked 7 public pages, sitemap.xml, robots.txt, and legacy noindex pages.
```

## 9. Preview Validation Results

No preview deployment URL was detected, so browser validation of a deployed preview URL could not be performed.

Validated instead:

- remote preview branch exists
- remote preview branch points to `21ca41a`
- no GitHub deployment record appeared
- no GitHub workflow run source exists
- live production site remained on the old deployed state

Deferred:

- hosted preview smoke test
- hosted preview sitemap check
- hosted preview optimized-image check
- hosted preview social preview check

## 10. Sitemap / Robots Status

Local branch status:

- `sitemap.xml` contains only extensionless public URLs.
- `sitemap.xml` includes `/characters`.
- `sitemap.xml` contains no `.html` public page URLs.
- `robots.txt` points to `https://thecalderathrone.com/sitemap.xml`.

Local sitemap URLs:

```text
https://thecalderathrone.com/
https://thecalderathrone.com/novels
https://thecalderathrone.com/characters
https://thecalderathrone.com/illustrations
https://thecalderathrone.com/adaptation
https://thecalderathrone.com/author
https://thecalderathrone.com/rights
```

Live production status after preview branch push:

- Live `robots.txt` still loads.
- Live `sitemap.xml` still contains old `.html` entries.
- Live `sitemap.xml` still omits `/characters`.

This confirms the preview branch push did not update the live production domain.

## 11. Optimized Image Status

Local smoke test confirmed optimized image references load on image-bearing public pages:

- novels: optimized covers/maps loaded
- characters: optimized character images loaded
- illustrations: optimized illustration cards loaded
- author: optimized author images loaded

Live production still does not reference `images/optimized/` in the checked source. This confirms the production site remains unchanged.

## 12. RTL / LTR Status

Local browser validation confirmed:

- English routes use `lang="en"` and `dir="ltr"`.
- Arabic simulation routes use `lang="ar"` and `dir="rtl"`.
- Language selector remains visible.
- No horizontal overflow was detected.
- No primary navigation `.html` regression occurred.

No translation behavior was changed in Phase 8.

## 13. Social Preview Testing Notes

No social preview posting or external preview-cache API was used.

Manual social preview testing should happen only after a hosted preview or live deployment URL is available.

Use:

- `CALDERA_THRONE_SOCIAL_PREVIEW_TEST_PLAN_2026-05-25.md`

Manual checks should cover:

- LinkedIn preview
- Twitter/X card preview
- WhatsApp preview
- browser tab title
- extensionless URL usage
- page-specific preview images

Social preview caches may need refreshing after a future live deployment.

## 14. Deployment Blockers

Current blockers before live deployment:

1. No hosted preview URL was detected automatically.
2. Production hosting configuration is not fully visible from the local repository.
3. Live sitemap remains stale until a real deployment happens.
4. Live social previews will remain stale until deployment and cache refresh.
5. A production package/exclude policy is still recommended if the host serves the whole repository root.

## 15. Remaining Risks

| Risk | Severity | Status |
| --- | --- | --- |
| External Cloudflare/hosting preview URL not visible from GitHub | Medium | Deferred to hosting dashboard |
| Live sitemap stale | High | Confirmed unchanged; must verify after deployment |
| Documentation/screenshots may be public if repo root is deployed | Medium | Deferred to production package/exclude decision |
| Social previews may cache old metadata | Medium | Deferred to post-deployment cache refresh |
| Branch preview may require manual Cloudflare Pages setup | Medium | No local evidence available |

## 16. Whether It Is Safe To Proceed To Live Deployment Later

Not yet directly.

It is safe to proceed to the next review step:

- locate or create a hosted preview environment for `preview/caldera-2026-05-25`, or
- open a draft PR for review if the project uses PR-based preview tooling.

It is not recommended to deploy live until:

- a hosted preview or equivalent controlled review is completed,
- the production package policy is confirmed,
- sitemap/robots/canonicals are verified on the preview,
- optimized images are verified on the preview,
- RTL/LTR behavior is verified on the preview,
- rollback method is confirmed.

## 17. Exact Git Status After Completion

Expected clean status after committing this report locally:

```text
## phase-7-controlled-preview-deployment-prep
```

No runtime website files are intentionally changed in Phase 8.

No live deployment was performed.

No production branch was pushed.
