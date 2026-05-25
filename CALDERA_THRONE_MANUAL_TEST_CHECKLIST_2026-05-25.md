# The Caldera Throne Manual Test Checklist

Date: 2026-05-25

Purpose: practical regression checklist for the static website before preview, deployment, or future template work.

## 1. Pre-Launch Visual Testing

Test browsers:

- [ ] Chrome desktop
- [ ] Microsoft Edge desktop
- [ ] Chrome or Safari on mobile where possible
- [ ] At least one real mobile device before public deployment if available

Test viewports:

- [ ] 1920 x 1080 desktop
- [ ] 1440 x 900 desktop
- [ ] 1366 x 768 laptop
- [ ] 768 x 1024 tablet portrait
- [ ] 390 x 844 mobile portrait
- [ ] Normal zoom / Ctrl+0

Visual checks:

- [ ] Header and navigation remain consistent across pages
- [ ] Black/gold identity is preserved
- [ ] Gold frames are not clipped
- [ ] No horizontal scrolling
- [ ] No overlapping text
- [ ] Cards remain readable
- [ ] Footer remains consistent
- [ ] Language selector remains visible

## 2. Link Testing

Primary navigation:

- [ ] `/`
- [ ] `/novels`
- [ ] `/characters`
- [ ] `/illustrations`
- [ ] `/adaptation`
- [ ] `/author`
- [ ] `/rights`

Footer and CTAs:

- [ ] Return-to-top link works
- [ ] Home CTA opens novels page
- [ ] Novel page rights links open rights page
- [ ] Contact/direct email behavior is understood before deployment

URL policy:

- [ ] Public links use extensionless URLs
- [ ] No primary nav link uses `.html`
- [ ] `/index.html` and page `.html` redirects are understood on the live host
- [ ] Legacy `world.html` and `book-illustrations.html` are not promoted

## 3. Image Testing

Public-page images:

- [ ] Book covers load
- [ ] Novel maps load
- [ ] Character images load
- [ ] Illustration selection cards load
- [ ] Author portrait loads
- [ ] Author miniatures load
- [ ] Social preview images exist locally

Interaction:

- [ ] Image lightbox opens by mouse
- [ ] Image lightbox opens by keyboard where images are focusable
- [ ] Escape closes lightbox
- [ ] Lightbox focus returns to the triggering image
- [ ] Book illustration viewer controls work
- [ ] Deep gallery images remain acceptable for deferred optimization status

## 4. SEO Testing

For each public page:

- [ ] Title is unique
- [ ] Meta description is unique
- [ ] Canonical URL is extensionless
- [ ] `og:url` is extensionless
- [ ] `og:image` exists
- [ ] Twitter/X card metadata exists
- [ ] JSON-LD parses
- [ ] One H1 exists

Site files:

- [ ] `sitemap.xml` contains only seven intended extensionless public URLs
- [ ] `robots.txt` points to `https://thecalderathrone.com/sitemap.xml`
- [ ] Legacy pages are noindex and absent from sitemap

## 5. Translation Testing

English:

- [ ] `html lang="en"` and `dir="ltr"`
- [ ] Paragraphs read LTR
- [ ] Navigation remains usable
- [ ] Switching back from Arabic restores LTR

Arabic:

- [ ] `html lang="ar"` and `dir="rtl"` when Arabic is active
- [ ] Paragraphs align right
- [ ] Cards remain readable
- [ ] Mobile Arabic layout has no horizontal overflow
- [ ] Language selector remains visible
- [ ] English titles and names do not break layout

Deferred:

- [ ] Do not add `hreflang` until real `/en/` and `/ar/` routes exist
- [ ] Do not treat Google Translate output as final professional Arabic metadata

## 6. Accessibility Testing

Keyboard:

- [ ] Tab starts with skip link
- [ ] Skip link moves focus to main content
- [ ] Primary navigation is keyboard reachable
- [ ] CTA buttons are keyboard reachable
- [ ] Contact form fields are keyboard reachable
- [ ] Language selector opens and closes by keyboard
- [ ] Image lightbox closes with Escape
- [ ] Book reader supports arrow keys, Home, End, and Escape

Screen reader basics:

- [ ] Primary nav has a label
- [ ] One H1 per public page
- [ ] Important images have meaningful alt text
- [ ] Decorative images are not announced unnecessarily
- [ ] Icon-only controls have labels
- [ ] Form fields have labels

Readability:

- [ ] Gold-on-dark contrast is acceptable in normal viewing
- [ ] Muted text remains readable
- [ ] Focus outline is visible
- [ ] Reduced motion setting removes major animation timing

## 7. Deployment Testing

Before deployment:

- [ ] Confirm correct branch
- [ ] Confirm clean git status
- [ ] Confirm no push has happened without approval
- [ ] Run `python tools\site_audit_check.py`
- [ ] Capture or review fresh screenshots
- [ ] Confirm no source HTML files were renamed
- [ ] Confirm original images were not overwritten
- [ ] Confirm optimized images still load

Preview/live smoke test:

- [ ] Home loads
- [ ] Public pages load
- [ ] Sitemap loads
- [ ] Robots file loads
- [ ] Social preview images return HTTP 200
- [ ] Contact method is acceptable
- [ ] Rollback branch/commit is known
