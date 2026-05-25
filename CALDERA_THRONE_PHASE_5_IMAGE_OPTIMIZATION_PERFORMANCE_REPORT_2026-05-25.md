# The Caldera Throne Phase 5 Image Optimization and Performance Report

Date: 2026-05-25

Branch: `phase-5-image-optimization-performance`

Base commit confirmed: `7460c65 Strengthen SEO schema and performance foundations`

Push status: no push performed.

## 1. Summary of Phase 5 Work Completed

Phase 5 created a full pre-optimization image inventory, generated conservative optimized derivatives, updated safe public-page image references, preserved all original images, and validated that the site still renders with the existing black/gold visual identity, extensionless URL policy, Phase 3 RTL/LTR behavior, and Phase 4 metadata/schema foundation.

Scope remained limited to image optimization, image-reference updates, safe loading attributes, social preview image paths, reports, and screenshot artifacts.

## 2. Files Changed

Source/reference files changed:

- `index.html`
- `novels.html`
- `characters.html`
- `illustrations.html`
- `adaptation.html`
- `author.html`
- `rights.html`
- `world.html`
- `book-illustrations.html`
- `book-illustrations.js`

Report files created:

- `CALDERA_THRONE_IMAGE_PERFORMANCE_INVENTORY_2026-05-25.md`
- `CALDERA_THRONE_PHASE_5_IMAGE_OPTIMIZATION_PERFORMANCE_REPORT_2026-05-25.md`

Derivative/screenshot directories created:

- `images/optimized/`
- `audit-screenshots/phase-5-image-performance-before/`
- `audit-screenshots/phase-5-image-performance-after/`

No original source image was overwritten, deleted, or renamed.

No CSS layout file was changed.

No source HTML file was renamed.

## 3. Original Image Inventory Summary

The pre-optimization inventory is documented separately in `CALDERA_THRONE_IMAGE_PERFORMANCE_INVENTORY_2026-05-25.md`.

| Metric | Before optimization |
| --- | --- |
| Referenced image paths inspected | 189 |
| Missing referenced image paths | 0 |
| Referenced image payload | 464.73 MB |
| Deploy-relevant image files, excluding audit screenshots | 337 |
| Deploy-relevant image payload, excluding audit screenshots | 741.72 MB |

Major pre-optimization risks found:

- Character card images alone were about 96.08 MB.
- Author miniatures and author portrait source set was about 27.25 MB.
- Book covers and maps used on `novels.html` were about 16.80 MB.
- Illustration entry/social candidates were about 10.96 MB.
- Deep gallery images remain very large and should be handled by a future thumbnail/full-size gallery pipeline.

## 4. Images Optimized

| Optimized group | Files | Source payload | Derivative payload | Estimated savings |
| --- | --- | --- | --- | --- |
| images/optimized/author | 13 | 27.25 MB | 2.25 MB | 25.01 MB |
| images/optimized/characters | 40 | 96.08 MB | 6.26 MB | 89.82 MB |
| images/optimized/covers | 3 | 7.68 MB | 1.19 MB | 6.49 MB |
| images/optimized/illustrations | 4 | 10.96 MB | 1.06 MB | 9.90 MB |
| images/optimized/maps | 3 | 9.12 MB | 1.84 MB | 7.28 MB |
| images/optimized/social | 3 | 5.32 MB | 0.45 MB | 4.87 MB |

Total optimized derivative set:

| Metric | Value |
| --- | --- |
| Derivative files created | 66 |
| Equivalent source payload | 156.41 MB |
| Derivative payload | 13.04 MB |
| Estimated derivative-set savings | 143.37 MB |

## 5. Optimized Derivatives Created

| Source | Derivative | Format | Source size | Derivative size | Derivative dimensions |
| --- | --- | --- | --- | --- | --- |
| assets/book-1-cover.png | images/optimized/covers/book-1-cover.webp | WEBP | 2.36 MB | 0.36 MB | 1023x1537 |
| assets/book-2-cover.png | images/optimized/covers/book-2-cover.webp | WEBP | 2.74 MB | 0.43 MB | 1023x1537 |
| assets/book-3-cover.png | images/optimized/covers/book-3-cover.webp | WEBP | 2.58 MB | 0.40 MB | 1055x1491 |
| assets/novel-map-book-1.png | images/optimized/maps/novel-map-book-1.webp | WEBP | 3.44 MB | 0.74 MB | 1025x1534 |
| assets/novel-map-book-2.png | images/optimized/maps/novel-map-book-2.webp | WEBP | 2.94 MB | 0.58 MB | 1055x1491 |
| assets/novel-map-book-3.png | images/optimized/maps/novel-map-book-3.webp | WEBP | 2.74 MB | 0.52 MB | 1055x1491 |
| images/characters/adrian.png | images/optimized/characters/adrian.webp | WEBP | 2.62 MB | 0.13 MB | 1200x960 |
| images/characters/akira.png | images/optimized/characters/akira.webp | WEBP | 2.28 MB | 0.18 MB | 960x1200 |
| images/characters/arash.png | images/optimized/characters/arash.webp | WEBP | 2.81 MB | 0.15 MB | 799x1200 |
| images/characters/arvand.png | images/optimized/characters/arvand.webp | WEBP | 2.41 MB | 0.13 MB | 799x1200 |
| images/characters/asbourne.png | images/optimized/characters/asbourne.webp | WEBP | 1.90 MB | 0.10 MB | 799x1200 |
| images/characters/aurlius.png | images/optimized/characters/aurlius.webp | WEBP | 2.52 MB | 0.16 MB | 1200x931 |
| images/characters/azadeh.png | images/optimized/characters/azadeh.webp | WEBP | 2.90 MB | 0.15 MB | 799x1200 |
| images/characters/babak.png | images/optimized/characters/babak.webp | WEBP | 2.35 MB | 0.19 MB | 799x1200 |
| images/characters/bahram.png | images/optimized/characters/bahram.webp | WEBP | 2.88 MB | 0.16 MB | 799x1200 |
| images/characters/cassandra.png | images/optimized/characters/cassandra.webp | WEBP | 3.16 MB | 0.18 MB | 1200x928 |
| images/characters/draven.png | images/optimized/characters/draven.webp | WEBP | 2.57 MB | 0.19 MB | 900x1200 |
| images/characters/drosan.png | images/optimized/characters/drosan.webp | WEBP | 2.22 MB | 0.12 MB | 800x1200 |
| images/characters/elara.png | images/optimized/characters/elara.webp | WEBP | 2.45 MB | 0.18 MB | 962x1200 |
| images/characters/elyanna.png | images/optimized/characters/elyanna.webp | WEBP | 2.43 MB | 0.13 MB | 878x1200 |
| images/characters/giv.png | images/optimized/characters/giv.webp | WEBP | 2.26 MB | 0.15 MB | 799x1200 |
| images/characters/greger.png | images/optimized/characters/greger.webp | WEBP | 2.78 MB | 0.14 MB | 960x1200 |
| images/characters/helena.png | images/optimized/characters/helena.webp | WEBP | 2.71 MB | 0.18 MB | 900x1200 |
| images/characters/ilva.png | images/optimized/characters/ilva.webp | WEBP | 2.32 MB | 0.14 MB | 1007x1200 |
| images/characters/jian.png | images/optimized/characters/jian.webp | WEBP | 2.25 MB | 0.19 MB | 1200x960 |
| images/characters/kael.png | images/optimized/characters/kael.webp | WEBP | 2.42 MB | 0.20 MB | 960x1200 |
| images/characters/kaito.png | images/optimized/characters/kaito.webp | WEBP | 2.36 MB | 0.22 MB | 960x1200 |
| images/characters/kelus.png | images/optimized/characters/kelus.webp | WEBP | 2.16 MB | 0.18 MB | 799x1200 |
| images/characters/livia.png | images/optimized/characters/livia.webp | WEBP | 2.21 MB | 0.16 MB | 1200x960 |
| images/characters/mai.png | images/optimized/characters/mai.webp | WEBP | 2.44 MB | 0.21 MB | 960x1200 |
| images/characters/marcus.png | images/optimized/characters/marcus.webp | WEBP | 2.16 MB | 0.11 MB | 1200x800 |
| images/characters/mira.png | images/optimized/characters/mira.webp | WEBP | 2.15 MB | 0.12 MB | 960x1200 |
| images/characters/namik.png | images/optimized/characters/namik.webp | WEBP | 2.03 MB | 0.13 MB | 1007x1200 |
| images/characters/narseh.png | images/optimized/characters/narseh.webp | WEBP | 2.07 MB | 0.14 MB | 1006x1200 |
| images/characters/oru.png | images/optimized/characters/oru.webp | WEBP | 2.39 MB | 0.13 MB | 800x1200 |
| images/characters/rellin.png | images/optimized/characters/rellin.webp | WEBP | 2.01 MB | 0.13 MB | 900x1200 |
| images/characters/rhia.png | images/optimized/characters/rhia.webp | WEBP | 2.53 MB | 0.15 MB | 927x1200 |
| images/characters/rorik.png | images/optimized/characters/rorik.webp | WEBP | 2.90 MB | 0.19 MB | 927x1200 |
| images/characters/rustom.png | images/optimized/characters/rustom.webp | WEBP | 2.43 MB | 0.12 MB | 799x1200 |
| images/characters/saburo.png | images/optimized/characters/saburo.webp | WEBP | 2.17 MB | 0.13 MB | 900x1200 |
| images/characters/shen.png | images/optimized/characters/shen.webp | WEBP | 2.44 MB | 0.23 MB | 1200x960 |
| images/characters/sorush.png | images/optimized/characters/sorush.webp | WEBP | 2.32 MB | 0.13 MB | 800x1200 |
| images/characters/tomas.png | images/optimized/characters/tomas.webp | WEBP | 2.18 MB | 0.18 MB | 1200x960 |
| images/characters/turgut-turan.png | images/optimized/characters/turgut-turan.webp | WEBP | 2.46 MB | 0.17 MB | 960x1200 |
| images/characters/varric.png | images/optimized/characters/varric.webp | WEBP | 2.13 MB | 0.16 MB | 900x1200 |
| images/characters/varyn.png | images/optimized/characters/varyn.webp | WEBP | 2.30 MB | 0.14 MB | 799x1200 |
| images/author/author.jpg | images/optimized/author/author.webp | WEBP | 0.24 MB | 0.09 MB | 960x1200 |
| images/minitures/mustafa-miniature-01.png | images/optimized/author/mustafa-miniature-01.webp | WEBP | 2.48 MB | 0.25 MB | 1200x900 |
| images/minitures/mustafa-miniature-02.png | images/optimized/author/mustafa-miniature-02.webp | WEBP | 2.09 MB | 0.17 MB | 1200x1200 |
| images/minitures/mustafa-miniature-03.png | images/optimized/author/mustafa-miniature-03.webp | WEBP | 2.15 MB | 0.15 MB | 1200x675 |
| images/minitures/mustafa-miniature-04.png | images/optimized/author/mustafa-miniature-04.webp | WEBP | 2.40 MB | 0.17 MB | 1200x800 |
| images/minitures/mustafa-miniature-05.png | images/optimized/author/mustafa-miniature-05.webp | WEBP | 2.17 MB | 0.18 MB | 1200x900 |
| images/minitures/mustafa-miniature-06.png | images/optimized/author/mustafa-miniature-06.webp | WEBP | 2.33 MB | 0.21 MB | 1200x1200 |
| images/minitures/mustafa-miniature-07.png | images/optimized/author/mustafa-miniature-07.webp | WEBP | 2.34 MB | 0.17 MB | 1200x900 |
| images/minitures/mustafa-miniature-08.png | images/optimized/author/mustafa-miniature-08.webp | WEBP | 2.17 MB | 0.16 MB | 1200x900 |
| images/minitures/mustafa-miniature-09.png | images/optimized/author/mustafa-miniature-09.webp | WEBP | 2.18 MB | 0.17 MB | 1200x1200 |
| images/minitures/mustafa-miniature-10.png | images/optimized/author/mustafa-miniature-10.webp | WEBP | 2.40 MB | 0.21 MB | 1200x900 |
| images/minitures/mustafa-miniature-11.png | images/optimized/author/mustafa-miniature-11.webp | WEBP | 2.26 MB | 0.18 MB | 960x1200 |
| images/minitures/mustafa-miniature-12.png | images/optimized/author/mustafa-miniature-12.webp | WEBP | 2.04 MB | 0.13 MB | 1200x900 |
| images/book 1/book1-001-title-page.png | images/optimized/illustrations/book1-001-title-page.webp | WEBP | 2.72 MB | 0.26 MB | 960x1200 |
| images/book 2/b2_main_01.png | images/optimized/illustrations/b2_main_01.webp | WEBP | 2.90 MB | 0.29 MB | 1200x900 |
| images/book 3/b3_main.png | images/optimized/illustrations/b3_main.webp | WEBP | 2.50 MB | 0.21 MB | 1200x900 |
| images/Book 4/b4_main_01.png | images/optimized/illustrations/b4_main_01.webp | WEBP | 2.84 MB | 0.30 MB | 960x1200 |
| assets/book-1-cover.png | images/optimized/social/og-default.jpg | JPEG | 2.36 MB | 0.18 MB | 1200x630 |
| images/author/author.jpg | images/optimized/social/og-author.jpg | JPEG | 0.24 MB | 0.09 MB | 1200x630 |
| images/book 1/book1-001-title-page.png | images/optimized/social/og-illustrations.jpg | JPEG | 2.72 MB | 0.18 MB | 1200x630 |

## 6. Pages Updated to Use Optimized Images

| Page/File | Updates |
| --- | --- |
| index.html | Updated social/schema image references to `images/optimized/social/og-default.jpg`. |
| novels.html | Updated social/schema images, visible book covers, cover shortcut images, and map images to optimized derivatives. Added intrinsic image dimensions. |
| characters.html | Updated 40 character card images to optimized WebP derivatives with intrinsic dimensions. First visible row is no longer lazy-loaded. |
| illustrations.html | Updated social preview image and ImageGallery representative image URLs to optimized derivatives. |
| adaptation.html | Updated social preview image to optimized default social derivative. |
| author.html | Updated social preview image, Person schema image, author portrait, and 12 miniature images to optimized derivatives with intrinsic dimensions. |
| rights.html | Updated social preview image to optimized default social derivative. |
| world.html | Updated legacy social preview image to optimized default social derivative only. Visible legacy gallery images were left unchanged. |
| book-illustrations.html | Updated legacy redirect page social preview image to optimized illustration social derivative. |
| book-illustrations.js | Updated book-selection `entryImage` paths only. Deep gallery page images remain original. |

## 7. Image Loading Attributes Added or Corrected

- Added intrinsic `width` and `height` attributes to optimized novel cover/map images, 40 character images, the author portrait, and 12 author miniature images.
- Preserved `loading="lazy"` for below-the-fold repeated novel panels, character images after the first row, and author miniatures.
- Removed `loading="lazy"` from the first visible character row because the after screenshot showed above-fold lazy images could appear blank in immediate paint.
- Kept one high-priority image on image-heavy pages where appropriate: first novel cover, first character card image, and author portrait.
- Did not add high fetch priority to many images.

## 8. Social Preview Image Handling

Created three JPG social preview derivatives from existing artwork only:

- `images/optimized/social/og-default.jpg`
- `images/optimized/social/og-author.jpg`
- `images/optimized/social/og-illustrations.jpg`

Updated Open Graph/Twitter image references to these optimized social derivatives. No fake, AI-generated, or unrelated preview image was created.

## 9. Before/After Performance Impact Estimate

| Metric | Before | After | Estimated savings |
| --- | --- | --- | --- |
| Initial public-page referenced image set | 151.09 MB | 13.04 MB | 138.05 MB |
| Optimized derivative set source equivalent | 156.41 MB | 13.04 MB | 143.37 MB |

Interpretation: the first-load public page image references now use optimized derivatives. Deep gallery images are intentionally still original full-size files until a thumbnail/full-size media pipeline is introduced.

## 10. Visual QA Results

Screenshots created:

- Before: `audit-screenshots/phase-5-image-performance-before/`
- After: `audit-screenshots/phase-5-image-performance-after/`

Screenshot coverage:

- 7 public pages
- Desktop `1440x900`
- Mobile `390x844`
- 14 before screenshots
- 14 after screenshots

Validation results:

- All seven public `.html` source pages returned HTTP 200 from the local static server.
- Public-page image reference validation found 62 image references, 62 optimized references, and 0 missing files.
- Chrome headless rendered all seven public pages with exit code 0 and non-empty DOM output.
- Edge headless rendered all seven public pages with exit code 0 and non-empty DOM output.
- Screenshot sanity checks confirmed all before/after screenshots are nonblank and have expected dimensions.
- Manual visual review of the after `novels` and `characters` desktop screenshots confirmed the premium black/gold identity and main imagery remain intact.
- An initial after screenshot showed two first-row character images not painted quickly enough; this was corrected by removing lazy loading from the first visible character row.

## 11. Issues Intentionally Deferred

- Full deep gallery optimization for `book-illustrations.js` page images.
- Full `world.html` legacy gallery optimization.
- Responsive `srcset`/`sizes` architecture across all media.
- AVIF generation.
- Full source/deploy media separation.
- Renaming mixed-case or space-containing image folders.
- Removing duplicate original image files.
- Replacing the placeholder favicon.
- Adding an image sitemap.

## 12. Risks Remaining

- Deep gallery images remain large when users open full illustration pages.
- Direct WebP references assume modern browser support; this is acceptable for current Chrome/Edge validation but should be formalized in browser support docs.
- Original source images still remain in the deployable repository, so repository size is not reduced yet.
- Image folders still contain spaces, mixed case, and spelling issues; renaming requires a redirect/deployment plan and was out of scope.
- Some visual QA is screenshot-based and headless-browser-based; manual Safari/mobile-device review is still recommended later.

## 13. Originals Preserved

Confirmed. Originals were not overwritten, deleted, or renamed. Optimized images were created only under `images/optimized/`.

Git status check found no modified tracked original image files.

## 14. URL Policy Preserved

Confirmed. Canonical URLs and `og:url` values remain extensionless. `sitemap.xml` still contains seven extensionless public URLs and no `.html` URLs.

## 15. Phase 2 Layout Preserved

Confirmed. No CSS layout files were changed. After screenshots show the same black/gold visual system, header, cards, and page rhythm.

## 16. Phase 3 RTL/LTR Behavior Preserved

Confirmed. `script.js` and `styles.css` translation/RTL layers were not changed. The image reference updates do not alter language state, Arabic direction, or English LTR behavior.

## 17. Phase 4 SEO/Schema Remained Valid

Confirmed. All seven public page JSON-LD blocks parse as valid JSON after image URL updates. Title, description, canonical, `og:url`, and H1 checks remain valid.

## 18. Recommendation for Phase 6

Proceed to Phase 6 accessibility/testing/documentation with focus on:

- keyboard and focus behavior for lightbox/gallery interactions;
- alt text quality review for characters and gallery images;
- automated link/image/reference checker;
- visual regression checklist for desktop/mobile/RTL;
- media workflow documentation for future optimized derivatives;
- deployment checklist for keeping optimized assets and sitemap in sync.

## 19. Exact Git Status After Completion Before Commit

```text
## phase-5-image-optimization-performance
 M adaptation.html
 M author.html
 M book-illustrations.html
 M book-illustrations.js
 M characters.html
 M illustrations.html
 M index.html
 M novels.html
 M rights.html
 M world.html
?? CALDERA_THRONE_IMAGE_PERFORMANCE_INVENTORY_2026-05-25.md
?? CALDERA_THRONE_PHASE_5_IMAGE_OPTIMIZATION_PERFORMANCE_REPORT_2026-05-25.md
?? audit-screenshots/phase-5-image-performance-after/
?? audit-screenshots/phase-5-image-performance-before/
?? images/optimized/
```
