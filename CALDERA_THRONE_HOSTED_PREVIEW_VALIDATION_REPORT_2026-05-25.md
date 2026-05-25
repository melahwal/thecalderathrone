# The Caldera Throne Hosted Preview Validation Report

Date: 2026-05-25  
Preview branch: `preview/caldera-2026-05-25`  
Preview URL tested: `https://e1ded1e2.thecalderathrone-github.pages.dev`  
Live website: `https://thecalderathrone.com/`  
Validation scope: hosted preview only. No live deployment, DNS change, hosting setting change, merge, or main/master push was performed.

## 1. Preview URL Tested

The Cloudflare Pages hosted preview URL loaded successfully:

`https://e1ded1e2.thecalderathrone-github.pages.dev`

The preview was tested as a temporary hosted review environment for the already-pushed branch `preview/caldera-2026-05-25`.

## 2. Preview Branch Confirmed

Remote preview branch confirmed:

`preview/caldera-2026-05-25`

Remote main branch was inspected separately. No main/master push, merge, or production deployment was performed during this validation.

Note: local documentation/report commits created after the preview branch push are not runtime website changes and are not part of the hosted preview branch unless pushed later. They do not affect this preview validation.

## 3. Page-by-Page Status

| Page | Preview URL | HTTP Status | Final URL | Extensionless Works | Result |
|---|---:|---|---|---|---|
| Home | `/` | 200 | `/` | Yes | Pass |
| Novels | `/novels` | 200 | `/novels` | Yes | Pass |
| Characters | `/characters` | 200 | `/characters` | Yes | Pass |
| Illustrations | `/illustrations` | 200 | `/illustrations` | Yes | Pass |
| Adaptation | `/adaptation` | 200 | `/adaptation` | Yes | Pass |
| Author | `/author` | 200 | `/author` | Yes | Pass |
| Rights | `/rights` | 200 | `/rights` | Yes | Pass |
| Sitemap | `/sitemap.xml` | 200 | `/sitemap.xml` | N/A | Pass |
| Robots | `/robots.txt` | 200 | `/robots.txt` | N/A | Pass |

No tested URL redirected to a `.html` page. No unexpected `.html` fallback appeared.

## 4. Desktop/Mobile Validation Summary

Browser rendering checks were run in headless Chrome across:

- Desktop: 1440 x 900
- Laptop: 1366 x 768
- Tablet: 768 x 1024
- Mobile: 390 x 844

Both English and simulated Arabic mode using `?tl=ar` were checked across the seven public pages.

| Validation Area | Result | Evidence |
|---|---|---|
| CSS loading | Pass | Stylesheets loaded on all pages. |
| JavaScript loading | Pass | Scripts loaded on all pages. |
| Header/navigation | Pass | Header and primary navigation present on every public page. |
| Footer | Pass | Footer present on every public page. |
| Language selector | Pass | Persistent language switcher visible on every public page. |
| Horizontal overflow | Pass | No horizontal overflow detected at tested viewport sizes. |
| H1 structure | Pass | One H1 detected on every public page. |
| `.html` navigation regression | Pass | No `.html` links detected in primary nav, footer, or CTA-style links. |
| Runtime/console errors | Pass | No runtime exceptions, failed resources, or browser log errors detected in the automated pass. |
| Visual identity | Pass | Black/gold layout system, header, navigation, frames, and page shells rendered without visible structural regression in browser checks. |

No pixel-level screenshot diff against the approved local branch was performed in this command. The browser checks covered rendering, layout overflow, resource loading, language state, and runtime errors.

## 5. Sitemap Validation

Preview sitemap URL:

`https://e1ded1e2.thecalderathrone-github.pages.dev/sitemap.xml`

Result: Pass.

The sitemap parses as XML and contains only the intended production canonical URLs:

- `https://thecalderathrone.com/`
- `https://thecalderathrone.com/novels`
- `https://thecalderathrone.com/characters`
- `https://thecalderathrone.com/illustrations`
- `https://thecalderathrone.com/adaptation`
- `https://thecalderathrone.com/author`
- `https://thecalderathrone.com/rights`

Confirmed absent:

- `.html` URLs
- trailing-slash duplicate page URLs
- `world.html`
- `book-illustrations.html`
- test pages
- local-only pages

## 6. Robots Validation

Preview robots URL:

`https://e1ded1e2.thecalderathrone-github.pages.dev/robots.txt`

Result: Pass.

Observed robots content:

```txt
User-agent: *
Allow: /
Disallow: /novels_files/

Sitemap: https://thecalderathrone.com/sitemap.xml
```

The robots file points to the production sitemap URL and does not block intended public pages.

## 7. Canonical URL Validation

Result: Pass.

Canonical tags use the production extensionless URL policy:

| Preview Page | Canonical |
|---|---|
| `/` | `https://thecalderathrone.com/` |
| `/novels` | `https://thecalderathrone.com/novels` |
| `/characters` | `https://thecalderathrone.com/characters` |
| `/illustrations` | `https://thecalderathrone.com/illustrations` |
| `/adaptation` | `https://thecalderathrone.com/adaptation` |
| `/author` | `https://thecalderathrone.com/author` |
| `/rights` | `https://thecalderathrone.com/rights` |

No canonical tag used `.html`.

Using production canonicals on the preview is acceptable for this review because the preview is not intended as a public indexed duplicate site. The preview URL should still not be broadly shared before deployment.

## 8. Open Graph/Twitter Metadata Validation

Result: Pass.

Each public preview page includes:

- `og:title`
- `og:description`
- `og:url`
- `og:image`
- `og:image:alt`
- `twitter:card`
- `twitter:title`
- `twitter:description`
- `twitter:image`
- `twitter:image:alt`

All checked `og:url` values use production extensionless URLs and do not use `.html`.

Social image URLs resolved successfully. Social preview cache refresh should be tested after any future live deployment because external platforms may cache old metadata.

## 9. JSON-LD Validation

Result: Pass.

Each public page contains parseable JSON-LD. Structured data remained conservative and did not introduce false claims.

Observed schema coverage:

| Page | JSON-LD Result |
|---|---|
| Home | Parseable graph/site-level structured data |
| Novels | Parseable graph/series-level structured data |
| Characters | Parseable `CollectionPage` style structured data |
| Illustrations | Parseable `ImageGallery` style structured data |
| Adaptation | Parseable `WebPage` style structured data |
| Author | Parseable `Person` structured data |
| Rights | Parseable `ContactPage` structured data |

Safety checks:

- Author name remains `Mustafa EL Ahwal`.
- Arabic author name remains `مصطفى محمد الأحول`.
- No publisher, agent, studio, award, ISBN, release-date, or adaptation-deal claim was found.
- Adaptation and illustrations wording remains conservative; negative/disclaimer wording about no produced or commissioned screen adaptation is appropriate and not a false claim.

## 10. Optimized Image Validation

Result: Pass.

Image validation found no broken referenced images on the hosted preview.

Browser DOM image counts during the 1440px English pass:

| Page | DOM Images | Optimized Images Detected | Broken Images |
|---|---:|---:|---:|
| Home | 0 | 0 | 0 |
| Novels | 10 | 9 | 0 |
| Characters | 41 | 40 | 0 |
| Illustrations | 4 | 4 | 0 |
| Adaptation | 0 | 0 | 0 |
| Author | 14 | 13 | 0 |
| Rights | 0 | 0 | 0 |

Additional image checks confirmed referenced optimized WebP paths and social preview images loaded successfully.

No visible image quality regression, obvious image distortion, or image-driven layout shift was detected in the browser pass.

## 11. RTL/LTR Validation

Result: Pass.

English state:

- `html lang="en"`
- `html dir="ltr"`
- `body dir="ltr"`
- computed body direction: `ltr`
- no leftover RTL state detected

Arabic simulated state using `?tl=ar`:

- `html lang="ar"`
- `html dir="rtl"`
- `body dir="rtl"`
- computed body direction: `rtl`
- main sample text direction: `rtl`
- paragraph/card alignment: right where expected on content pages
- language selector remained visible
- no horizontal overflow detected

The current translation approach remains intact. No translation architecture change was made.

## 12. Console/Runtime Error Results

Result: Pass.

The hosted preview was checked in headless Chrome across 56 page/viewport/language combinations:

- 7 public pages
- 4 viewport sizes
- English and simulated Arabic states

Automated result:

- Runtime exceptions: 0
- Failed resource requests: 0
- Browser log errors: 0
- Broken loaded images: 0
- Horizontal overflow findings: 0
- H1 count issues: 0
- Missing language switcher findings: 0

## 13. Live Website Safety Check

Result: Pass. The live site appears untouched.

Live checks:

| Live URL | Status | Result |
|---|---:|---|
| `https://thecalderathrone.com/` | 200 | Production home page loads normally. |
| `https://thecalderathrone.com/sitemap.xml` | 200 | Still contains the old sitemap state. |
| `https://thecalderathrone.com/robots.txt` | 200 | Points to `https://thecalderathrone.com/sitemap.xml`. |

The live sitemap still contains old `.html` URLs and omits `/characters`:

- `https://thecalderathrone.com/`
- `https://thecalderathrone.com/author`
- `https://thecalderathrone.com/novels.html`
- `https://thecalderathrone.com/illustrations.html`
- `https://thecalderathrone.com/adaptation.html`
- `https://thecalderathrone.com/rights.html`

This confirms no accidental production deployment occurred during preview validation. It also confirms that sitemap/robots must be checked immediately after any future live deployment.

## 14. Issues Found

| Severity | Page/Area | Issue | Evidence | Recommended Fix | Blocks Live Deployment |
|---|---|---|---|---|---|
| Low | Hosted preview environment | Preview URL is publicly accessible and robots allows crawling. Canonicals point to production, which reduces duplicate-index risk, but the temporary preview should not be broadly shared. | Preview robots allows `/`; page canonicals point to production URLs. | Keep preview private in practice. Optional future improvement: configure preview noindex headers if Cloudflare workflow supports it safely. | No |
| Low | Live production sitemap | Live sitemap remains stale until deployment. | Live sitemap still contains `.html` entries and omits `/characters`. | After approved deployment, immediately verify production sitemap contains only extensionless public URLs. | No, because this is expected before deployment |
| Low | Visual comparison | No pixel-level visual diff was performed in this hosted validation command. | Browser checks found no overflow or runtime/resource failures, but no screenshot diff artifact was produced. | Before live deployment, optionally run one final human visual review of preview pages on desktop and mobile. | No |

No Critical or High blockers were found.

## 15. Blockers Before Live Deployment

No preview validation blockers were found.

Before any live deployment, still complete the normal controlled deployment checklist:

- Confirm final approved branch/commit.
- Confirm backup or rollback point.
- Deploy only after explicit approval.
- Immediately verify production sitemap, robots, canonicals, optimized images, navigation, RTL/LTR behavior, and social metadata.
- Refresh/check social preview caches after production deployment.

## 16. Recommendation

Recommendation: Safe to proceed toward a controlled live deployment decision after explicit approval.

The hosted preview itself is technically clean enough to consider a future live deployment. Do not deploy automatically. The next step should be an approval gate followed by a controlled production deployment with immediate post-deploy smoke testing.

## Exact Git Status

Git status before creating this report was clean:

```txt
## phase-9-hosted-preview-validation-prep
```

Expected status after adding this report and before commit:

```txt
## phase-9-hosted-preview-validation-prep
?? CALDERA_THRONE_HOSTED_PREVIEW_VALIDATION_REPORT_2026-05-25.md
```

Final post-commit status should be clean and is reported in the chat completion output.
