# The Caldera Throne Phase 7 Controlled Preview Deployment Prep Report

Date: 2026-05-25

Branch: `phase-7-controlled-preview-deployment-prep`

Push status: no push performed.

Deployment status: no deployment performed.

Live website status: not modified.

## 1. Summary Of Phase 7 Work

Phase 7 prepared the project for a later controlled preview or live deployment decision. This phase created release inventory, production package, social preview, rollback, and deployment decision documentation.

No website runtime code was changed. No push, deployment, DNS change, hosting change, redesign, translation rewrite, content rewrite, URL-policy change, or image optimization was performed.

## 2. Branch Created

Created from Phase 6:

```text
phase-7-controlled-preview-deployment-prep
```

## 3. Latest Commit Confirmed

Confirmed Phase 6 commit at branch creation:

```text
9125ea6 Add accessibility testing and maintenance documentation
```

The local `main` / `origin/main` baseline is:

```text
646a2fa Harden shared counter display against upstream throttling
```

## 4. Local Final Preview Results

Validation performed:

- `python tools\site_audit_check.py`
- local host-like preview server mapping extensionless routes to `.html` source files
- Chrome headless render pass at `1366 x 768`
- English default routes and Arabic simulation routes using `?tl=ar`

Results:

| Check | Result |
| --- | --- |
| Static site audit script | Passed |
| Public route count tested | 7 routes in English, 7 routes in Arabic simulation |
| Extensionless local route mapping | Passed through host-like local preview server |
| H1 count | One H1 on each public route |
| Main landmark / skip link | Present |
| Language selector | Present |
| English LTR | `lang="en"`, `dir="ltr"` confirmed |
| Arabic RTL simulation | `lang="ar"`, `dir="rtl"` confirmed |
| Primary nav `.html` regression | None found |
| Horizontal overflow | None detected |
| Loaded broken images | None detected |
| Browser console / runtime errors | None captured |
| Optimized image references | Present on image-bearing public pages |

Note: a basic `python -m http.server` does not naturally resolve `/novels` to `novels.html`. The Phase 7 local preview used a temporary host-like route mapper so the public extensionless URL policy could be tested locally without adding a new routing system to the repository.

## 5. Live Comparison Results

Live URLs checked without modifying live:

| Live URL | Status | Final URL | Notes |
| --- | ---: | --- | --- |
| `https://thecalderathrone.com/` | 200 | `https://thecalderathrone.com/` | Loads |
| `https://thecalderathrone.com/novels` | 200 | `https://thecalderathrone.com/novels` | Loads |
| `https://thecalderathrone.com/characters` | 200 | `https://thecalderathrone.com/characters` | Loads |
| `https://thecalderathrone.com/illustrations` | 200 | `https://thecalderathrone.com/illustrations` | Loads |
| `https://thecalderathrone.com/adaptation` | 200 | `https://thecalderathrone.com/adaptation` | Loads |
| `https://thecalderathrone.com/author` | 200 | `https://thecalderathrone.com/author` | Loads |
| `https://thecalderathrone.com/rights` | 200 | `https://thecalderathrone.com/rights` | Loads |
| `https://thecalderathrone.com/sitemap.xml` | 200 | `https://thecalderathrone.com/sitemap.xml` | Loads but still contains old `.html` URLs |
| `https://thecalderathrone.com/robots.txt` | 200 | `https://thecalderathrone.com/robots.txt` | Points to sitemap |

Live comparison findings:

- Live public pages are reachable at extensionless URLs.
- Live robots file points to `https://thecalderathrone.com/sitemap.xml`.
- Live sitemap still contains `.html` URLs for several pages and omits `characters`.
- Live page canonicals are extensionless, but live metadata is older than the local branch in several places.
- Live social images still point to older original assets such as `assets/book-1-cover.png`, `images/book 1/book1-001-title-page.png`, and `images/author/author.jpg`.
- Live pages do not show local Phase 5 optimized social image references.
- Live pages do not show local Phase 6 skip-link evidence in source.
- Live `characters` metadata still uses `Mustafa El Ahwal` rather than the local standard `Mustafa EL Ahwal`.

Interpretation: live is usable, but it is behind the local release candidate. The sitemap remains the clearest deployment blocker to verify after preview deployment.

## 6. Production Package Recommendation

Created:

```text
CALDERA_THRONE_PRODUCTION_PACKAGE_RECOMMENDATION_2026-05-25.md
```

Recommendation: deploy runtime files as a coherent package. Do not partially deploy only selected HTML files.

Runtime-critical files include:

- public HTML files
- legacy compatibility files if kept
- `styles.css`
- `script.js`
- `book-illustrations.js`
- `sitemap.xml`
- `robots.txt`
- `assets/`
- `images/`
- `images/optimized/`

Audit reports, screenshots, tools, and checklists are safe repository artifacts but should be excluded from the public production artifact if the host supports clean production packaging.

## 7. Social Preview Plan Created

Created:

```text
CALDERA_THRONE_SOCIAL_PREVIEW_TEST_PLAN_2026-05-25.md
```

The plan covers Open Graph, Twitter/X, LinkedIn, WhatsApp, browser tab titles, extensionless URL use, and preview cache refresh after deployment.

## 8. Rollback Plan Created

Created:

```text
CALDERA_THRONE_ROLLBACK_PLAN_2026-05-25.md
```

The plan covers identifying the deployed commit, reverting via hosting rollback, restoring old sitemap/robots in an emergency, restoring original image references if optimized paths fail, and post-rollback smoke testing.

## 9. Files Created

- `CALDERA_THRONE_PHASE_7_RELEASE_INVENTORY_2026-05-25.md`
- `CALDERA_THRONE_PRODUCTION_PACKAGE_RECOMMENDATION_2026-05-25.md`
- `CALDERA_THRONE_SOCIAL_PREVIEW_TEST_PLAN_2026-05-25.md`
- `CALDERA_THRONE_ROLLBACK_PLAN_2026-05-25.md`
- `CALDERA_THRONE_PHASE_7_CONTROLLED_PREVIEW_DEPLOYMENT_PREP_REPORT_2026-05-25.md`

## 10. Files Changed

Phase 7 changed documentation only. No runtime website files were changed.

## 11. Items Intentionally Deferred

- No push.
- No deployment.
- No DNS or hosting changes.
- No hosting exclude configuration.
- No production artifact build system.
- No live social cache refresh.
- No social-platform preview API calls.
- No sitemap resubmission.
- No deep gallery optimization.
- No multilingual route architecture.
- No template conversion.

## 12. Deployment Blockers

Current blockers before live deployment:

1. Explicit owner approval is still required before push or deployment.
2. A preview environment should be used if available.
3. If the host serves the whole repository root, audit reports and screenshots may become publicly accessible unless excluded.
4. The live sitemap is currently stale and must be rechecked immediately after any preview or live deployment.
5. Social previews will remain stale until deployment and possibly until social cache refresh.

## 13. Deployment Risks

| Risk | Severity | Practical mitigation |
| --- | --- | --- |
| Partial deploy misses `images/optimized/` | High | deploy runtime files as one set |
| Live sitemap remains old after deploy | High | verify `/sitemap.xml` immediately |
| Host serves documentation and screenshots publicly | Medium | use production artifact or host excludes later |
| Social preview cache stays stale | Medium | refresh platform caches after deployment |
| Google Translate behavior differs live | Medium | smoke test language selector after preview deploy |
| Legacy pages behave unexpectedly | Low | confirm noindex and non-promotion after deploy |

## 14. Recommendation

Recommendation: safe to prepare a controlled preview deployment, but not safe to deploy live blindly.

Use a preview deployment first if the hosting workflow supports it. If no preview environment exists, perform a tightly controlled live deployment only after explicit approval, a backup/rollback point, and immediate smoke tests.

## Suggested Future Command: Controlled Preview Deployment

Do not execute this now. Use only after explicit approval.

```text
Use GPT-5.5 Thinking with high reasoning.

Project: The Caldera Throne official website
Local folder: C:\Users\DELL\Documents\GitHub\thecalderathrone

Task: Perform a controlled preview deployment only, not a live deployment, unless I explicitly approve live deployment.

Before pushing or deploying:
1. Confirm git status is clean.
2. Confirm the current branch is the approved deployment branch.
3. Confirm the latest commit hash.
4. Create a deployment backup tag or record the current pre-deploy live commit.
5. Run python tools\site_audit_check.py.
6. Confirm no source files were renamed and no original images were overwritten.
7. Push only after explicit approval.
8. Deploy to preview URL if available.
9. Verify preview URL routes: /, /novels, /characters, /illustrations, /adaptation, /author, /rights.
10. Verify sitemap.xml, robots.txt, canonicals, og:url, optimized images, mobile rendering, language selector, English LTR, Arabic RTL, and browser console.
11. Test social previews after preview deployment.
12. If smoke test fails, stop and roll back using CALDERA_THRONE_ROLLBACK_PLAN_2026-05-25.md.

Do not change DNS. Do not deploy live without explicit approval.
```

## 15. Validation Summary

Confirmed:

- no push performed
- no deployment performed
- no live website changes made
- no DNS changes made
- no hosting config changed
- extensionless URL policy preserved
- RTL/LTR behavior preserved
- SEO/schema validation passed locally
- optimized image references remain valid locally
- documentation created

## 16. Exact Git Status After Completion

Final expected clean status after the Phase 7 documentation commit:

```text
## phase-7-controlled-preview-deployment-prep
```

No tracked runtime site files are intentionally changed in this phase.
