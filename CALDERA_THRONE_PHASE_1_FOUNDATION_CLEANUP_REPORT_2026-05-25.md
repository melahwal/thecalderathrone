# The Caldera Throne - Phase 1 Foundation Cleanup Report

Date: 2026-05-25  
Branch: `phase-1-website-foundation-cleanup`  
Scope: urgent foundation cleanup only. No redesign, no framework migration, no template conversion, no image compression, no file/folder restructuring.

## 1. Summary of Files Changed

Website/source files changed:

- `index.html`
- `novels.html`
- `characters.html`
- `illustrations.html`
- `adaptation.html`
- `author.html`
- `rights.html`
- `world.html`
- `book-illustrations.html`
- `script.js`
- `sitemap.xml`
- `robots.txt`

Report file added:

- `CALDERA_THRONE_PHASE_1_FOUNDATION_CLEANUP_REPORT_2026-05-25.md`

No image binary files were modified. No folders were deleted. No website files were renamed.

## 2. Issues Fixed

- Standardized public page canonicals to the requested policy: home uses `https://thecalderathrone.com/`; public pages use `https://thecalderathrone.com/page-name.html`.
- Updated Open Graph URLs to match the canonical `.html` URL policy.
- Added missing `characters.html` to `sitemap.xml`.
- Removed the extensionless `author` sitemap URL and replaced it with `author.html`.
- Updated sitemap `lastmod` values to `2026-05-25`.
- Kept `world.html` and `book-illustrations.html` out of the sitemap because they are legacy/noindex pages.
- Marked `world.html` as `noindex, follow` and canonicalized it to the current illustrations page.
- Updated `book-illustrations.html` to redirect/canonicalize to `illustrations.html`, with noindex metadata and an H1.
- Corrected public metadata naming from `Mustafa El Ahwal` to `Mustafa EL Ahwal`.
- Removed broad public JSON-LD alternate-name lists from `index.html` and `author.html`; retained the verified Arabic name `مصطفى محمد الأحول`.
- Changed existing home-page book structured data from `Book` to `CreativeWork` with `creativeWorkStatus: Manuscript` to avoid implying publication.
- Added conservative JSON-LD to `novels.html`, `characters.html`, `illustrations.html`, and `rights.html`.
- Updated `adaptation.html` JSON-LD URL to the canonical `.html` URL.
- Added visible adaptation-rights disclaimer language to `adaptation.html`.
- Strengthened concept-art/no-adaptation language in `illustrations.html` metadata and `world.html`.
- Replaced the placeholder Formspree endpoint on `rights.html` with a mailto fallback and updated `script.js` to handle `mailto:` safely.
- Added a rights/contact privacy note advising users not to submit confidential or sensitive material through the form.
- Added native `loading="lazy"` and `decoding="async"` to large image/card sets in `novels.html`, `characters.html`, and `world.html`.
- Added `Disallow: /novels_files/` to `robots.txt` to reduce indexing of saved legacy artifacts.

## 3. Issues Intentionally Deferred

- No mass deletion of keyword landing folders or legacy redirect pages.
- No full redirect architecture change, because the live host currently redirects `.html` pages to extensionless URLs.
- No translation-system rewrite, hreflang rollout, or manual translation file migration.
- No design-token conversion or CSS architecture rewrite.
- No full image compression/WebP/AVIF conversion.
- No gallery architecture rebuild.
- No CMS, database, static-site-generator, React, or Next.js conversion.
- No large copy rewrite beyond safe metadata, disclaimers, and contact/privacy clarity.

## 4. Broken Links Fixed

- `book-illustrations.html` now points to `https://thecalderathrone.com/illustrations.html` in canonical, refresh, script redirect, and visible link.
- `script.js` public URL mapping now returns `.html` URLs for public non-home pages, matching the requested canonical policy.
- Local navigation across the main public pages was checked and returned HTTP 200 locally.

## 5. Broken Image Paths Fixed

No broken image path was found in the Phase 1 validation pass. Image references were preserved and verified against local files. The only image-related changes were safe loading hints.

## 6. SEO Metadata Changes Made

- Page-specific metadata was updated on `characters.html`, `illustrations.html`, `adaptation.html`, `author.html`, `rights.html`, `world.html`, and `book-illustrations.html`.
- Canonical and Open Graph URLs were standardized.
- `characters.html` author metadata was corrected to `Mustafa EL Ahwal`.
- Legacy pages now carry noindex treatment where appropriate.

## 7. Sitemap and Robots Changes Made

`sitemap.xml` now includes only:

- `https://thecalderathrone.com/`
- `https://thecalderathrone.com/novels.html`
- `https://thecalderathrone.com/characters.html`
- `https://thecalderathrone.com/illustrations.html`
- `https://thecalderathrone.com/adaptation.html`
- `https://thecalderathrone.com/author.html`
- `https://thecalderathrone.com/rights.html`

`robots.txt` still points to `https://thecalderathrone.com/sitemap.xml` and now disallows `/novels_files/`.

## 8. Canonical URL Changes Made

- Home remains canonical to `https://thecalderathrone.com/`.
- Public pages now use `https://thecalderathrone.com/page-name.html`.
- `world.html` and `book-illustrations.html` canonicalize to `https://thecalderathrone.com/illustrations.html`.

## 9. Structured Data Changes Made

- `index.html`: changed book entries to conservative manuscript `CreativeWork` entries.
- `novels.html`: added a conservative `WebPage` schema with `CreativeWorkSeries` and manuscript status.
- `characters.html`: added `CollectionPage` schema.
- `illustrations.html`: added `ImageGallery` schema with concept-art wording.
- `adaptation.html`: updated schema URL and retained no-produced-screen-production language.
- `author.html`: updated `mainEntityOfPage` URL and narrowed alternate name to the Arabic official name.
- `rights.html`: added `ContactPage` schema with a rights inquiry contact point.

No schema claims publication, awards, publishers, agents, studios, sold rights, or commissioned adaptations.

## 10. Accessibility Quick Fixes Made

- Added an H1 to the legacy `book-illustrations.html` redirect page.
- Verified each public page has an H1.
- Preserved existing meaningful alt text and corrected legacy alt text author naming.
- Added lazy/async image hints without changing visual presentation.

## 11. Translation / RTL-LTR Quick Fixes Made

- No translation engine rewrite was performed.
- Public metadata and JSON-LD now use the required English name `Mustafa EL Ahwal`.
- Arabic official name `مصطفى محمد الأحول` is retained in public schema.
- No RTL layout changes were made in this phase.

## 12. Concept Art / Adaptation Disclaimer Changes Made

- `adaptation.html` now states that rights are for discussion only and that no television series, film, screen production, studio attachment, or commissioned adaptation has been produced or confirmed.
- `illustrations.html` metadata now clearly says no television or film adaptation has been produced or commissioned.
- `world.html` now identifies itself as a legacy illustration archive and states that the images are conceptual only.

## 13. Public Page Validation Matrix

| Page name | File name | Navigation link works | Main images load | Canonical tag present | Title tag present | Meta description present | Open Graph tags present | H1 present | Included in sitemap | Should be indexed | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| Home | `index.html` | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Passed local validation |
| Novels | `novels.html` | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Passed local validation |
| Characters | `characters.html` | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Passed local validation |
| Illustrations | `illustrations.html` | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Passed local validation |
| Adaptation | `adaptation.html` | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Passed local validation |
| Author | `author.html` | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Passed local validation |
| Rights | `rights.html` | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Passed local validation |
| Legacy World | `world.html` | Yes | Yes | Yes | Yes | Yes | Yes | Yes | No | No | `noindex, follow`; canonical to `illustrations.html` |
| Legacy Book Illustrations Redirect | `book-illustrations.html` | Yes | Yes | Yes | Yes | Yes | Yes | Yes | No | No | `noindex, follow`; redirects to `illustrations.html` |

## 14. Known Risk Search Findings

Code-focused search results, excluding audit/report Markdown, README, AGENTS, and `novels_files` saved artifacts:

| Search term | Result | Action |
|---|---:|---|
| `world.html` | 4 matches | Kept for legacy/noindex handling and URL normalization. |
| `book-illustrations.html` | 2 matches | Kept for legacy redirect normalization. |
| `illustrations.html` | 24 matches | Expected current public page/nav URL. |
| `assets/` | 31 matches | Expected current asset path. |
| `/assets/` | 12 matches | Expected absolute metadata/image URLs. |
| `images/` | 146 matches | Expected gallery/media references. |
| `/images/` | 79 matches | Expected absolute image URLs. |
| `Mustafa M. EL Ahwal` | 0 matches | No action needed. |
| `Mustafa El Ahwal` | 0 matches in active site code | Fixed in active public HTML. Remaining instances exist only in reports/README/saved artifacts. |
| `Mustafa EL Ahwal` | 391 matches | Expected canonical name across pages and keyword landing folders. |
| `مصطفى محمد الأهوال` | 0 matches | No action needed. |
| `مصطفى محمد الأحول` | 2 matches | Expected official Arabic name in schema. |
| `index.html canonical` | 0 matches | No action needed. |
| `localhost` | 2 matches | Existing local-environment detection in `script.js`; deferred. |
| `127.0.0.1` | 2 matches | Existing local-environment detection in `script.js`; deferred. |
| `file://` | 0 matches | No action needed. |
| `TODO` | 0 matches | No action needed. |
| `placeholder` | 17 matches | Placeholder SVG assets; not Phase 1 deletion scope. |
| `coming soon` | 0 matches | No action needed. |
| `lorem` | 0 matches | No action needed. |
| `undefined` | 0 matches in active site code | No action needed. |
| `null` | 9 matches | Normal JavaScript logic in `script.js`, `book-illustrations.js`, and `functions/counter.js`; deferred. |
| `broken` | 4 matches | Natural prose in page copy, not broken-code indicators. |
| `test page` | 0 matches | No action needed. |

## 15. Remaining Risks

- Live hosting currently redirects `.html` pages such as `/characters.html` to extensionless URLs such as `/characters`. This conflicts with the user-requested Phase 1 canonical `.html` policy and should be resolved at hosting/deployment level before final production SEO decisions.
- Keyword landing folders still exist and remain a future crawl-bloat risk.
- `novels_files/` remains in the repository as a saved legacy artifact folder; robots now disallows it, but it should be reviewed for archival/removal in a later phase.
- The contact form now uses a mailto fallback. A proper form provider or privacy page should be added later if the site collects inquiries through a backend/provider.
- Translation remains script/widget-based and is not yet a professional manual i18n system.
- Visual regression testing is still manual/headless only; no automated screenshot baseline exists.

## 16. Testing Completed

- Local static server started on `127.0.0.1:8123`.
- All public pages returned HTTP 200 locally.
- Local navigation links returned HTTP 200.
- Local image/file references were checked; no broken local references were found.
- `sitemap.xml` returned HTTP 200 and parsed as XML.
- `robots.txt` returned HTTP 200.
- JSON-LD blocks parsed successfully on all pages that include them.
- Chrome headless rendered all public pages without logged `ERR_`, 404, failed-load, `Uncaught`, `ReferenceError`, or `TypeError` output.
- Live site was reachable at `https://thecalderathrone.com/`, `sitemap.xml`, and `robots.txt`.

Browser-console limitation: the Codex in-app browser tool was not exposed in this session, and the Node environment did not include Playwright. Chrome headless was used instead for local render/log checks.

## 17. Live Website Comparison

Live access was available.

Observed differences:

- Live `sitemap.xml` still uses the old `2026-05-12` dates, omits `characters.html`, and includes extensionless `author`.
- Live `robots.txt` does not yet disallow `/novels_files/`.
- Live `.html` public pages currently redirect to extensionless URLs.
- Live home source still includes the older broad `alternateName` schema list and `Book` schema entries. Local Phase 1 changes make those more conservative.

These are expected until the Phase 1 branch is deployed.

## 18. Recommended Next Phase

Proceed to Phase 2 layout/design-system standardization only after deciding the final public URL policy with the hosting setup. Do not begin layout work until the `.html` versus extensionless redirect conflict is resolved.

## 19. Exact Git Status at Phase 1 Commit Gate

Before committing this Phase 1 work, the intended changed files are:

```text
 M adaptation.html
 M author.html
 M book-illustrations.html
 M characters.html
 M illustrations.html
 M index.html
 M novels.html
 M rights.html
 M robots.txt
 M script.js
 M sitemap.xml
 M world.html
?? CALDERA_THRONE_PHASE_1_FOUNDATION_CLEANUP_REPORT_2026-05-25.md
```

No binary image files are intentionally changed. No large folders are deleted. No unrelated app/project files are intentionally changed.
