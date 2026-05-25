# The Caldera Throne Phase 4 SEO, Schema, Social Preview, and Performance Report

Date: 2026-05-25

Branch: `phase-4-seo-schema-performance-strengthening`

Base commit confirmed: `f929a16 Correct translation RTL and LTR behavior`

Push status: no push performed.

## 1. Summary of Phase 4 Work Completed

Phase 4 strengthened public-facing metadata, social preview readiness, conservative JSON-LD schema, and safe image loading hints without redesigning the site, changing layout CSS, changing URL policy, rewriting translation behavior, modifying image binaries, renaming files, or altering sitemap discipline.

The public URL policy remains extensionless:

- `https://thecalderathrone.com/`
- `https://thecalderathrone.com/novels`
- `https://thecalderathrone.com/characters`
- `https://thecalderathrone.com/illustrations`
- `https://thecalderathrone.com/adaptation`
- `https://thecalderathrone.com/author`
- `https://thecalderathrone.com/rights`

## 2. Files Changed

- `index.html`
- `novels.html`
- `characters.html`
- `illustrations.html`
- `adaptation.html`
- `author.html`
- `rights.html`
- `CALDERA_THRONE_PHASE_4_SEO_SCHEMA_PERFORMANCE_REPORT_2026-05-25.md`

No image files were modified.

No source HTML files were renamed.

No CSS layout files were changed.

No JavaScript files were changed.

## 3. Page-by-Page Metadata Changes

| Page | Metadata changes |
|---|---|
| Home | Updated title, Open Graph title, and Twitter title to emphasize premium adult political war fantasy positioning. Added `og:locale`, `og:image:alt`, and `twitter:image:alt`. |
| Novels | Strengthened title and description to identify the page as the manuscript novel-series page. Aligned Open Graph and Twitter descriptions. Added image alt metadata. |
| Characters | Updated title/social title to a cleaner page-purpose pattern. Added `og:locale`, `og:image:alt`, and `twitter:image:alt`. |
| Illustrations | Updated title/social title to `Concept Art & Illustrations | The Caldera Throne`. Preserved disclaimer language that no TV/film adaptation has been produced or commissioned. Added image alt metadata. |
| Adaptation | Updated title/social title to `Screen Rights & TV Adaptation Potential | The Caldera Throne`. Strengthened description to clarify that no screen production, studio attachment, or commissioned adaptation is confirmed. |
| Author | Added `og:locale`, author portrait social image alt text, and Twitter image alt text. |
| Rights | Added `og:locale`, shared preview image alt text, and Twitter image alt text. |

All public pages still have:

- one title tag
- one meta description
- one extensionless canonical URL
- one extensionless `og:url`
- Open Graph metadata
- Twitter/X card metadata
- one H1

## 4. Structured Data Changes

Structured data was kept conservative and truthful.

| Page | Schema changes |
|---|---|
| Home | Added `inLanguage` to `WebSite` and `CreativeWorkSeries`. Added series image. Changed the home-page Person URL to the dedicated author page. |
| Novels | Rebuilt JSON-LD into an `@graph` with `WebPage` and `CreativeWorkSeries`. Added manuscript CreativeWork entries for the three visible book sections using page fragment URLs. No `Book` schema was used to avoid implying commercial publication. |
| Characters | Added `inLanguage`, author URL, and series URL to the existing `CollectionPage` schema. Full character entity modeling remains deferred. |
| Illustrations | Added `inLanguage`, representative image URLs, creator URL, series URL, and manuscript-series status. Preserved concept-art positioning. |
| Adaptation | Changed schema from `CreativeWork` to `WebPage` so the page does not imply an existing film/TV work. Added safe `about` reference to the manuscript series. |
| Author | Changed Person URL to the dedicated author page and added author portrait image. |
| Rights | Added `inLanguage`, series URL, author URL, genre, and manuscript-series status to the contact page schema. |

JSON-LD validation result: all seven public page JSON-LD blocks parse as valid JSON.

No schema claims were added for:

- publisher
- agent
- studio
- producer
- ISBN
- awards
- reviews
- commercial publication
- adaptation deal
- released film or TV production

## 5. Social Preview Changes

All seven public pages now include:

- `og:locale`
- page-specific `og:title`
- page-specific `og:description`
- extensionless `og:url`
- valid `og:image`
- `og:image:alt`
- `twitter:card`
- page-specific `twitter:title`
- page-specific `twitter:description`
- valid `twitter:image`
- `twitter:image:alt`

Local file validation confirmed all referenced social preview images exist.

Dedicated compressed Open Graph preview derivatives were not created in this phase because image generation/compression was explicitly out of scope.

## 6. Sitemap and Robots Validation

Local `sitemap.xml` already remains aligned with the Phase 1B extensionless URL policy and was not changed.

Validated local sitemap URLs:

- `https://thecalderathrone.com/`
- `https://thecalderathrone.com/novels`
- `https://thecalderathrone.com/characters`
- `https://thecalderathrone.com/illustrations`
- `https://thecalderathrone.com/adaptation`
- `https://thecalderathrone.com/author`
- `https://thecalderathrone.com/rights`

Local `robots.txt` already points to:

`https://thecalderathrone.com/sitemap.xml`

No public page is blocked.

Live comparison: the live site is reachable and live public extensionless pages return HTTP 200. However, the live deployed sitemap still contains several `.html` URLs with `lastmod` values from 2026-05-12. This appears to be a deployment lag because the Phase 1B sitemap correction has not been pushed/deployed. No push was performed in this task.

## 7. Performance and Image Loading Changes

Safe performance changes only:

- Added `decoding="async"` to the author portrait.
- Added `fetchpriority="high"` to the above-the-fold author portrait.
- Added `decoding="async"` to the twelve below-the-fold author miniature images that already had `loading="lazy"`.

The author portrait was not lazy-loaded because it is a primary above-the-fold page image.

No image compression, format conversion, image renaming, image deletion, gallery rebuild, or media folder restructuring was performed.

## 8. Accessibility Quick Fixes

SEO-safe accessibility additions:

- Added Open Graph/Twitter image alt metadata for social previews.
- Preserved existing meaningful `alt` text for page images.
- Added no visual-control changes.

No broad accessibility rewrite was performed.

## 9. Items Intentionally Deferred

- Real multilingual SEO and `hreflang` tags: deferred because the site does not yet have separate `/en/` and `/ar/` public routes with translated metadata.
- Translated Arabic metadata: deferred to a future multilingual architecture phase.
- Dedicated Open Graph preview image derivatives: deferred to Phase 5 image optimization/performance work.
- Favicon replacement: deferred because creating or editing image assets was out of scope.
- Width/height attributes across all images: deferred to the image optimization phase to avoid piecemeal media handling.
- Full character entity schema: deferred until characters are data-modeled.
- Full schema generation from config/data files: deferred until template/content-model conversion.
- Live sitemap correction: local branch is correct, but deployment is required for the live sitemap to update.

## 10. Multilingual SEO Note

No `hreflang` tags were added.

Reason: the current multilingual behavior is handled by the Phase 3 translation flow, not by separate indexable language-specific URLs. Adding `hreflang` without real language routes would be misleading and could create crawl confusion.

Recommended future standard:

- create real English and Arabic URL structures
- generate translated metadata per route
- add valid `hreflang` only after those routes exist

## 11. Risks Remaining

- Live deployed sitemap is still stale until the branch is pushed and deployed.
- Social preview images reference existing large images; this is functional but not ideal for preview performance.
- The site still lacks a real favicon asset.
- Some JavaScript still contains `.html` local-route mappings by design; these are for local compatibility and route normalization, not public canonical URLs.
- A `REPLACE_WITH_MY_FORMSPREE_ID` placeholder token remains in `script.js` as form fallback logic. It was not changed because contact-form architecture is outside Phase 4.
- Large image repository size and unoptimized media remain the main performance risk.

## 12. Validation Results

Git safety:

- Working tree was clean before Phase 4 changes.
- Current branch includes Phase 3 commit `f929a16`.
- No push was performed.
- No image files were modified.
- No source files were renamed.

Metadata validation:

- All seven public pages have unique titles.
- All seven public pages have unique meta descriptions.
- All seven public pages have correct extensionless canonicals.
- All seven public pages have correct extensionless `og:url`.
- All seven public pages have Open Graph and Twitter/X card metadata.
- All seven public pages have exactly one H1.

JSON-LD validation:

- All seven public page JSON-LD blocks parse as valid JSON.
- Page URLs remain extensionless.
- Image URLs remain real image URLs with file extensions.
- No false publication or adaptation claims were added.

Sitemap/robots validation:

- Local sitemap XML parses.
- Local sitemap contains no `.html` URLs.
- Local sitemap contains no trailing-slash duplicates.
- Local sitemap contains no legacy pages.
- Local robots file points to the correct sitemap URL.

Resource validation:

- Local static reference check found zero missing local file references in the seven public pages.
- Local social preview image references exist.

Browser rendering:

- Local static server served all seven public `.html` source files with HTTP 200.
- Basic local extensionless routes return 404 on the plain Python static server, which is expected because no local fallback routing exists.
- Chrome headless rendered all seven public `.html` pages with exit code 0 and non-empty DOM output.
- Edge headless rendered all seven public `.html` pages with exit code 0 and non-empty DOM output.
- Edge emitted internal browser warnings, not site-specific page errors.

## 13. Extensionless URL Policy Confirmation

Preserved.

No canonical, `og:url`, sitemap URL, or public metadata URL was changed back to `.html`.

No primary navigation change was made.

## 14. Phase 2 Layout System Confirmation

Preserved.

No CSS layout files were changed.

No visual redesign was performed.

## 15. Phase 3 RTL/LTR Behavior Confirmation

Preserved.

No translation system files or language-state logic were changed.

No Arabic/English switching behavior was rewritten.

## 16. Recommendation for Phase 5

Proceed to Phase 5 image optimization/performance work after deployment planning.

Recommended Phase 5 scope:

- create optimized Open Graph preview derivatives
- replace placeholder favicon with a real asset
- audit largest images by byte size
- generate WebP/AVIF derivatives where safe
- add width/height attributes systematically from verified image dimensions
- preserve original source images separately from deploy-ready images
- avoid gallery architecture changes unless backed by measured performance data

## 17. Exact Git Status After Validation Before Commit

```text
## phase-4-seo-schema-performance-strengthening
 M adaptation.html
 M author.html
 M characters.html
 M illustrations.html
 M index.html
 M novels.html
 M rights.html
?? CALDERA_THRONE_PHASE_4_SEO_SCHEMA_PERFORMANCE_REPORT_2026-05-25.md
```
