# The Caldera Throne Maintenance Guide

Date: 2026-05-25

Purpose: practical rules for maintaining the current static site without undoing the cleanup phases.

## 1. Add Or Update A Page

- Copy structure from the closest existing public page.
- Keep `<html lang="en" dir="ltr">` for English source files.
- Include a skip link after `<body>`.
- Use `<main id="main-content" tabindex="-1">`.
- Keep one H1.
- Add unique title, description, canonical, Open Graph, Twitter/X metadata, and JSON-LD.
- Add the page to `sitemap.xml` only if it should be publicly indexed.

## 2. Update Navigation

- Use extensionless public URLs:
  - `/novels`
  - `/characters`
  - `/illustrations`
  - `/adaptation`
  - `/author`
  - `/rights`
- Do not use `.html` in primary navigation.
- Add `aria-current="page"` to the active public page link.
- Keep `aria-label="Primary navigation"` on the nav landmark.

## 3. Preserve URL Policy

Public canonical policy:

- Root: `https://thecalderathrone.com/`
- Pages: `https://thecalderathrone.com/page-name`
- No trailing slash for public pages
- No `.html` in canonical, `og:url`, sitemap, or public page schema URL fields

Local source files may remain `.html`.

## 4. Add Images

- Preserve original source images.
- Put deploy-ready derivatives under `images/optimized/`.
- Use clear derivative names that relate to the source.
- Add meaningful alt text for content images.
- Use empty alt only for genuinely decorative images.
- Add width and height when dimensions are known.
- Use `loading="lazy"` for below-the-fold images.
- Do not overwrite original images without a separate media-governance decision.

## 5. Create Optimized Derivatives

Recommended current folders:

```text
images/optimized/covers/
images/optimized/maps/
images/optimized/characters/
images/optimized/illustrations/
images/optimized/author/
images/optimized/social/
images/optimized/misc/
```

Before changing references:

- Verify derivative exists.
- Verify dimensions.
- Compare visual quality.
- Avoid changing layout or crop behavior.
- Keep original fallback strategy documented.

## 6. Update Metadata

For every public page:

- Title should identify the page purpose and The Caldera Throne.
- Description should be page-specific.
- Canonical must be extensionless.
- `og:url` must match canonical.
- `og:image` and `twitter:image` must point to existing images.
- Do not keyword-stuff.
- Do not imply publication, studio attachment, adaptation deal, awards, publisher, or agent unless confirmed.

## 7. Update Schema Safely

Preferred conservative schema:

- Home: `WebSite`, `CreativeWorkSeries`
- Novels: `WebPage`, `CreativeWorkSeries`, conservative manuscript `CreativeWork`
- Characters: `CollectionPage`
- Illustrations: `ImageGallery` or `WebPage`
- Adaptation: `WebPage`, not a TV/film work
- Author: `Person`
- Rights: `WebPage`

Rules:

- Page URLs follow the extensionless policy.
- Image URLs keep real file extensions.
- Avoid `Book` schema if it could imply commercial publication.
- Do not add false publisher, ISBN, award, review, studio, producer, agent, or release-date claims.

## 8. Preserve RTL/LTR Behavior

- English source files remain LTR.
- Arabic mode must set `lang="ar"` and `dir="rtl"`.
- Keep language selector behavior in `script.js`.
- Do not add `hreflang` until real translated routes and translated metadata exist.
- Standard English author name: `Mustafa EL Ahwal`.
- Standard Arabic author name: `مصطفى محمد الأحول`.

## 9. Update Sitemap

Include only intended public pages:

```text
https://thecalderathrone.com/
https://thecalderathrone.com/novels
https://thecalderathrone.com/characters
https://thecalderathrone.com/illustrations
https://thecalderathrone.com/adaptation
https://thecalderathrone.com/author
https://thecalderathrone.com/rights
```

Exclude:

- `world.html`
- `book-illustrations.html`
- test pages
- backup pages
- local-only pages
- duplicate keyword folders

## 10. Avoid Common Mistakes

- Do not revert canonicals to `.html`.
- Do not promote legacy pages.
- Do not overwrite original images.
- Do not add large unoptimized PNGs to public pages.
- Do not remove the skip link or main target.
- Do not remove focus-visible styles.
- Do not add visual redesign changes during maintenance patches.
- Do not add `hreflang` without real routes.
- Do not push or deploy without explicit approval and a clean checklist.
