# The Caldera Throne - Phase 1B URL Policy Alignment Report

Date: 2026-05-25  
Branch: `phase-1b-url-policy-alignment`  
Scope: technical SEO URL-policy alignment only. No redesign, no layout work, no source HTML renaming, no legacy file deletion, no push.

## 1. Summary of the Issue

Phase 1 standardized local page canonicals to `.html` URLs. Live testing confirmed that the deployed host redirects `.html` and trailing-slash page URLs to extensionless URLs. That made the Phase 1 local SEO signals conflict with the live public URL behavior.

The fix in Phase 1B is to use extensionless public URLs for canonicals, Open Graph URLs, sitemap entries, JSON-LD page URL fields, and primary internal links while keeping local source files as `.html`.

## 2. Live URL Behavior Observed

Live behavior was confirmed by direct HTTP requests. Extensionless URLs are the live canonical behavior:

- Extensionless page URLs return `200`.
- `.html` page URLs return `308` to extensionless URLs.
- Trailing-slash page URLs return `308` to extensionless URLs.
- `index.html` returns `308` to `/`.
- No redirect loops were detected.

The live sitemap is still out of date until this branch is deployed: it currently contains mixed `.html` and extensionless entries and omits `characters`.

## 3. Redirect Matrix

| Requested URL | Initial status | Final URL | Final type | Final status | Loads | Loop |
|---|---:|---|---|---:|---|---|
| `https://thecalderathrone.com/` | 200 | `https://thecalderathrone.com/` | root | 200 | Yes | No |
| `https://thecalderathrone.com/index.html` | 308 | `https://thecalderathrone.com/` | root | 200 | Yes | No |
| `https://thecalderathrone.com/novels` | 200 | `https://thecalderathrone.com/novels` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/novels.html` | 308 | `https://thecalderathrone.com/novels` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/characters` | 200 | `https://thecalderathrone.com/characters` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/characters.html` | 308 | `https://thecalderathrone.com/characters` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/illustrations` | 200 | `https://thecalderathrone.com/illustrations` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/illustrations.html` | 308 | `https://thecalderathrone.com/illustrations` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/adaptation` | 200 | `https://thecalderathrone.com/adaptation` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/adaptation.html` | 308 | `https://thecalderathrone.com/adaptation` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/author` | 200 | `https://thecalderathrone.com/author` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/author.html` | 308 | `https://thecalderathrone.com/author` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/rights` | 200 | `https://thecalderathrone.com/rights` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/rights.html` | 308 | `https://thecalderathrone.com/rights` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/novels/` | 308 | `https://thecalderathrone.com/novels` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/characters/` | 308 | `https://thecalderathrone.com/characters` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/illustrations/` | 308 | `https://thecalderathrone.com/illustrations` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/adaptation/` | 308 | `https://thecalderathrone.com/adaptation` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/author/` | 308 | `https://thecalderathrone.com/author` | extensionless | 200 | Yes | No |
| `https://thecalderathrone.com/rights/` | 308 | `https://thecalderathrone.com/rights` | extensionless | 200 | Yes | No |

Legacy compatibility checks:

- `https://thecalderathrone.com/world` returns `200`.
- `https://thecalderathrone.com/world.html` redirects to `https://thecalderathrone.com/world`.
- `https://thecalderathrone.com/book-illustrations` returns `200`.
- `https://thecalderathrone.com/book-illustrations.html` redirects to `https://thecalderathrone.com/book-illustrations`.

## 4. Final URL Policy Selected

Selected policy: extensionless public URLs.

Public canonical URLs:

- `https://thecalderathrone.com/`
- `https://thecalderathrone.com/novels`
- `https://thecalderathrone.com/characters`
- `https://thecalderathrone.com/illustrations`
- `https://thecalderathrone.com/adaptation`
- `https://thecalderathrone.com/author`
- `https://thecalderathrone.com/rights`

## 5. Trailing Slash Policy

No trailing slash for public page canonicals. Root remains `/`.

## 6. Files Changed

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
- `CALDERA_THRONE_PHASE_1B_URL_POLICY_ALIGNMENT_REPORT_2026-05-25.md`

`robots.txt` was inspected and left unchanged because it already points to `https://thecalderathrone.com/sitemap.xml` and does not block public pages.

## 7. Canonical Changes Made

Updated public page canonical tags from `.html` to extensionless URLs.

Legacy handling:

- `world.html` remains `noindex, follow` and canonicalizes to `https://thecalderathrone.com/illustrations`.
- `book-illustrations.html` remains `noindex, follow` and canonicalizes to `https://thecalderathrone.com/illustrations`.

## 8. Open Graph URL Changes Made

Updated `og:url` values to extensionless URLs on active public pages. Image URLs were not converted to extensionless URLs; file-based image URLs remain unchanged.

## 9. Twitter/X URL Changes Made

No `twitter:url` metadata existed. Twitter image metadata was left unchanged because image file URLs remain valid and should keep their real file extensions.

## 10. JSON-LD URL Changes Made

Updated JSON-LD page URL fields to extensionless URLs:

- `novels.html`: `url`
- `characters.html`: `url`
- `illustrations.html`: `url`
- `adaptation.html`: `url`
- `author.html`: `mainEntityOfPage`
- `rights.html`: `url`

Image references and root author/site URLs were left as valid URLs.

## 11. Sitemap Changes Made

`sitemap.xml` now contains only intended extensionless public canonical URLs:

- `https://thecalderathrone.com/`
- `https://thecalderathrone.com/novels`
- `https://thecalderathrone.com/characters`
- `https://thecalderathrone.com/illustrations`
- `https://thecalderathrone.com/adaptation`
- `https://thecalderathrone.com/author`
- `https://thecalderathrone.com/rights`

No `.html` page URLs, trailing-slash duplicates, `world`, or `book-illustrations` entries remain in the sitemap.

## 12. Robots.txt Changes Made

No change was needed. `robots.txt` still contains:

- `Sitemap: https://thecalderathrone.com/sitemap.xml`
- `Disallow: /novels_files/`

No intended public page is blocked.

## 13. Internal Link Changes Made

Primary navigation and public CTAs now use root-relative extensionless URLs:

- `/`
- `/novels`
- `/characters`
- `/illustrations`
- `/adaptation`
- `/author`
- `/rights`

The old internal page links such as `href="novels.html"` were removed from active public HTML.

## 14. Legacy Page Handling

`world.html`:

- Kept in the repository for compatibility.
- Not included in sitemap.
- Kept `noindex, follow`.
- Canonicalized to the current illustrations page.
- Public URL references aligned to extensionless behavior where present.

`book-illustrations.html`:

- Kept in the repository for compatibility.
- Not included in sitemap.
- Kept `noindex, follow`.
- Redirect/meta refresh points to `https://thecalderathrone.com/illustrations`.

No legacy file was deleted or renamed.

## 15. Local Development Note

Local source files remain `.html` files:

- `index.html`
- `novels.html`
- `characters.html`
- `illustrations.html`
- `adaptation.html`
- `author.html`
- `rights.html`

Direct local file testing should still open the `.html` files. Public/live URLs use extensionless paths. A basic local static server such as `python -m http.server` does not automatically resolve `/novels` to `novels.html`; that local route limitation should not be treated as a broken source file.

## 16. Validation Results

- Current branch was created from clean Phase 1 branch.
- Phase 1 commit `b603b8c Phase 1 foundation cleanup for website audit findings` is present.
- Live extensionless URL behavior was confirmed.
- No redirect loops were detected.
- All required source `.html` files still exist.
- Public page canonicals match extensionless live final URLs.
- Public page `og:url` values match extensionless live final URLs.
- JSON-LD blocks parsed successfully.
- JSON-LD contains no `.html` page URL conflicts for active public pages.
- `sitemap.xml` parses as XML.
- `sitemap.xml` contains no `.html` URLs.
- `sitemap.xml` contains no trailing-slash duplicates.
- Primary navigation links are extensionless.
- Chrome headless rendered `index.html`, `novels.html`, `characters.html`, `illustrations.html`, `adaptation.html`, `author.html`, and `rights.html` locally without logged missing-file or JavaScript errors.
- No CSS layout file was changed.
- No image binary was changed.
- No source file was renamed.
- No visual redesign occurred.

## 17. Codebase Search Findings

Active site-code findings after cleanup:

| Pattern group | Active result | Action |
|---|---:|---|
| Absolute `.html` public URLs for main pages | 0 active matches | Fixed. |
| `href="index.html"` / main page `.html` hrefs | 0 active matches | Fixed. |
| `href="./page.html"` variants | 0 active matches | No action needed. |
| `book-illustrations.html` | 2 active matches in `script.js` | Kept for legacy URL normalization only. |
| `world.html` | 3 active matches in `script.js` | Kept for legacy URL normalization only. |
| `localhost` / `127.0.0.1` | Existing local-preview detection in `script.js` | Intentionally left unchanged. |
| `file://` | 0 active matches | No action needed. |
| `twitter:url` | 0 matches | No action needed. |
| `mainEntityOfPage` | 1 active match in `author.html` | Updated to extensionless URL. |

Historical audit/report Markdown files still mention the former `.html` policy and Phase 1 findings. Those were intentionally left unchanged because they document previous audit and cleanup states.

## 18. Items Intentionally Deferred

- No hosting redirect/config file was added. The live host already performs the extensionless redirects.
- No keyword landing folder cleanup was performed.
- No translation routing/i18n change was performed.
- No local fallback router was added.
- No visual, CSS, or layout standardization was performed.
- No legacy page deletion was performed.

## 19. Risks Remaining

- Local static server extensionless paths do not resolve without hosting-style fallback routing.
- Live sitemap will remain outdated until this branch is deployed.
- Legacy pages still exist for compatibility and should be reviewed in a later archival/redirect phase.
- Keyword landing folders still create future crawl-governance work.

## 20. Recommendation Before Phase 2

Deploy or preview this branch in the same hosting environment and confirm that the generated/live sitemap now exposes only extensionless public URLs. After that, Phase 2 layout/design-system work can proceed without carrying the `.html` versus extensionless SEO conflict forward.

## 21. Exact Git Status After Completion

At the Phase 1B commit gate, the intended working tree changes are:

```text
 M adaptation.html
 M author.html
 M book-illustrations.html
 M characters.html
 M illustrations.html
 M index.html
 M novels.html
 M rights.html
 M script.js
 M sitemap.xml
 M world.html
?? CALDERA_THRONE_PHASE_1B_URL_POLICY_ALIGNMENT_REPORT_2026-05-25.md
```

No push was performed.
