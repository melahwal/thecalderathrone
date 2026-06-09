# Caldera Novels Translation Integrity Fix

Date: 2026-06-09
Branch: main

## Scope

- Corrected Arabic visible series title to `مملكة فوهة البركان`.
- Corrected Arabic visible book titles for the novels and illustrations reader.
- Added targeted Arabic protected-term cleanup for known series, book, and character names.
- Preserved the existing design, layout, images, colors, header/footer structure, and typography.
- Did not add Google Translate or translate.goog behavior.

## Files Changed

- `data/translation/site-translations.js`: Arabic translation-value normalization, Arabic reader book-title map, Arabic novels alt labels, version bump.
- `script.js`: Arabic protected-term display names, rendered Arabic visible-text cleanup, localized novels image labels.
- `book-illustrations.js`: Arabic reader book-title and image-label localization.
- HTML pages: cache-token updates for the changed translation/runtime scripts.
- `tools/translation_integrity_check.js`: lightweight native translation integrity validation.

## Validation

- JavaScript syntax checks passed for `data/translation/site-translations.js`, `script.js`, `book-illustrations.js`, and `tools/translation_integrity_check.js`.
- `tools/translation_integrity_check.js` passed for Arabic titles, book titles, required Arabic name map, placeholder cleanup, home parity, and novels parity across exposed native language data.
- `tools/site_audit_check.py` passed.
- Local rendered browser checks passed at 390px, 412px, 430px, and 1366px widths.
- Arabic rendered pages had `dir="rtl"`, Arabic novels paragraph text aligned RTL/justified, and no horizontal overflow in the checked viewports.

## Deployment Notes

The changed HTML cache tokens point to the updated scripts so the live site can load the pushed fix without stale browser cache. Live URLs are validated after pushing `main`.
