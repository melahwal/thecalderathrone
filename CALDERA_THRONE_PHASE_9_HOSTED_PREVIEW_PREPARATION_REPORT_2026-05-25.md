# The Caldera Throne Phase 9 Hosted Preview Preparation Report

Date: 2026-05-25

Branch:

```text
phase-9-hosted-preview-validation-prep
```

## 1. Summary Of Phase 9 Work

Phase 9 prepared the next hosted-preview step without pushing, merging, deploying live, changing DNS, changing hosting settings, changing GitHub Pages settings, or modifying runtime website files.

Created:

- hosted preview setup guide
- hosting dashboard action checklist
- preview validation command template
- Phase 9 preparation report

## 2. Current Branch

Created from the clean Phase 8 documentation state:

```text
phase-9-hosted-preview-validation-prep
```

Phase 8 report commit confirmed:

```text
a758058 Document controlled preview deployment results
```

## 3. Preview Branch Status

Remote preview branch confirmed:

```text
preview/caldera-2026-05-25
```

Remote branch points to:

```text
21ca41a7a2115e96bc16e0ba79e5c76b2bf89b4a
```

The preview branch remains the already pushed review branch. No additional push was performed in Phase 9.

## 4. Safety Tag Status

Local safety tag confirmed:

```text
pre-preview-caldera-2026-05-25
```

The tag remains local. It was not pushed in Phase 9.

## 5. Hosted Preview Options

Documented options:

| Option | Status | Recommendation |
| --- | --- | --- |
| Cloudflare Pages preview | Requires dashboard access | Safest hosted route if branch preview can be enabled without touching production |
| GitHub Pages preview | GitHub Pages currently disabled | Avoid unless a non-production preview source can be proven safe |
| Local-only review | Available now | Acceptable until hosting dashboard access exists |
| Manual staging folder/subdomain | Requires hosting access and backup | Use only if isolated from production |

## 6. Recommended Safest Preview Method

Recommended method:

1. Open Cloudflare or the actual hosting dashboard.
2. Confirm current production source and production branch.
3. Confirm branch previews can deploy `preview/caldera-2026-05-25` without changing production.
4. Generate a temporary preview URL.
5. Run the Phase 9 preview validation command template against that URL.

Do not live deploy yet.

## 7. Dashboard Checklist Created

Created:

```text
CALDERA_THRONE_PHASE_9_HOSTING_DASHBOARD_ACTION_CHECKLIST_2026-05-25.md
```

It includes the required blank field:

```text
Preview URL:
[PASTE PREVIEW URL HERE]
```

## 8. Preview Validation Template Created

Created:

```text
CALDERA_THRONE_PHASE_9_PREVIEW_VALIDATION_COMMAND_TEMPLATE_2026-05-25.md
```

The template includes:

```text
PREVIEW_URL = [PASTE PREVIEW URL HERE]
```

It covers public routes, sitemap, robots, extensionless URLs, canonicals, optimized images, CSS, JavaScript, language selector, English LTR, Arabic RTL, navigation, horizontal overflow, broken images, console errors, social metadata, and live-untouched checks.

## 9. Local Smoke Check Result

Local smoke check was run again on `127.0.0.1:8131` with temporary host-like extensionless route mapping.

Results:

| Check | Result |
| --- | --- |
| Static audit script | Passed |
| Public routes returned 200 locally | Passed |
| Source `.html` fallback available | Passed |
| CSS loaded | Passed |
| JavaScript loaded | Passed |
| Optimized images loaded | Passed |
| No loaded broken images | Passed |
| No browser console/runtime errors captured | Passed |
| No horizontal overflow at 1366 x 768 | Passed |
| Primary nav `.html` regression | None found |
| Language selector visible | Passed |
| English LTR | Passed |
| Arabic RTL simulation | Passed |
| Local sitemap contains `.html` public URLs | No |
| Local sitemap includes `/characters` | Yes |
| Local robots points to sitemap | Yes |

Note: the temporary route mapper is not a repository change. It exists only to simulate the live host's extensionless behavior during local testing.

## 10. Deployment Blockers

Current blockers before live deployment:

1. No hosted preview URL exists yet.
2. Hosting dashboard source and branch-preview behavior must be confirmed.
3. Live sitemap remains stale until a future deployment.
4. Production package/exclude policy is still unresolved if the host deploys the full repository root.
5. Hosted preview validation has not yet been run.

## 11. Remaining Risks

| Risk | Severity | Status |
| --- | --- | --- |
| Branch preview may require Cloudflare/hosting dashboard access | Medium | unresolved |
| Accidentally changing production branch while creating preview | High | prevent with dashboard checklist |
| Live sitemap remains stale | High | must verify after preview/live deployment |
| Audit reports/screenshots may be public if repo root is deployed | Medium | production package policy needed |
| Social previews may show cached production data | Medium | validate source first, refresh cache later |

## 12. Exact Git Status

Expected after committing Phase 9 documentation:

```text
## phase-9-hosted-preview-validation-prep
```

## Recommended Conclusion

Do not live deploy yet. First create or locate a hosted preview URL for `preview/caldera-2026-05-25`, then run preview validation.
