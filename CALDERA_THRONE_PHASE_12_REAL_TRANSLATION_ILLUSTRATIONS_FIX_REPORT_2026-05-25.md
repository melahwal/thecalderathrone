# The Caldera Throne - Phase 12 Real Translation and Illustrations Fix Report

Date: 2026-05-25
Branch: `phase-12-real-translation-illustrations-fix`
Base branch: `phase-translation-rtl-illustrations-stability-fix`
Known previous fix commit: `e3d9c49 Fix translation layout and illustrations viewer stability`

## 1. Summary

This phase corrected the remaining translated-language layout failures and made the illustrations viewer resilient under translated mode. The fix adds a dedicated translated-layout stylesheet loaded on public pages, strengthens language detection/state classes, and makes the illustrations viewer controls data-driven and protected from Google Translate DOM/text mutation.

No live deployment was performed. No main/master push was performed. No DNS or hosting setting was changed.

## 2. Branch Created

Created local branch:

`phase-12-real-translation-illustrations-fix`

## 3. Why Previous Fix Was Insufficient

The previous fix set basic RTL/LTR state but did not provide a strong enough translated-mode layout layer. Older page-specific CSS still overrode the intended translated alignment on key pages, especially:

- Arabic character and illustration intro text remained centered.
- Author page Arabic paragraphs were forced right-aligned by page-local inline styles instead of justified.
- LTR translated pages still inherited cinematic/centered layout rules in some hero and body text areas.
- The illustrations viewer worked in English but its functional controls were still vulnerable to translated text/DOM mutation because not all book/control actions used stable `data-action` handling.

## 4. Actual Translation Alignment Diagnosis

The local test URLs using `_x_tr_tl` reproduced the translated state. The document received RTL/LTR classes, but computed CSS showed older rules still winning:

- `characters.html?_x_tr_tl=ar`: `.characters-subtitle` computed as `text-align: center`.
- `rights.html?_x_tr_tl=fr`: form labels did not have explicit left alignment.
- `author.html?_x_tr_tl=ar`: `.author-final-bio p` was forced to `text-align: right` by page-local CSS.
- `illustrations.html?_x_tr_tl=ar`: book selection existed, but controls lacked full translation protection before this phase.

## 5. Arabic RTL Fix Implemented

Implemented a dedicated CSS layer in `css/language-layout.css`:

- `html/body` translated state now supports `is-translated`.
- Arabic uses `dir="rtl"`, `is-rtl`, and `lang-ar`.
- Arabic headings align right.
- Arabic body paragraphs and long subtitles use `text-align: justify` with `text-align-last: right`.
- Arabic cards and text panels align right without horizontal overflow.
- Arabic contact labels and fields align right.
- Header/navigation remains contained and stable.

## 6. LTR Translated Language Fix Implemented

LTR translations now remain LTR and do not inherit Arabic behavior:

- French, Italian, Spanish, Turkish, Chinese, and Hindi use `dir="ltr"`.
- LTR translated headings align left.
- Long translated paragraphs use `text-align: justify` with `text-align-last: left`.
- Contact labels and fields align left for LTR translated pages.
- Header/navigation remains contained.

## 7. Header/Nav Translation Fix

Translated mode now normalizes the header and navigation:

- Header remains visually balanced.
- Navigation remains contained and wraps safely.
- Language switcher remains visible.
- Brand and nav are protected from translation layout flipping.
- No horizontal overflow was detected in the final validation matrix.

## 8. Rights Form Translation Fix

The rights/contact form now has explicit translated-mode alignment:

- Arabic labels and fields: RTL and right aligned.
- LTR translated labels and fields: LTR and left aligned.
- Email fields remain LTR where appropriate.
- Form grid remains stable.

## 9. Illustrations Translated-Mode Failure Diagnosis

The viewer failure risk was caused by functional UI depending too much on text-bearing controls and direct bindings. Google Translate can replace text nodes and alter visible labels, so controls needed stable machine-readable attributes and event delegation.

## 10. Illustrations Fix Implemented

The illustrations viewer now uses a more resilient interaction model:

- Book cards use stable `data-book`, `data-select-book`, `data-action="select-book"`, and `data-control`.
- Viewer controls use stable `data-action` values for `first`, `previous`, `next`, `last`, and `return`.
- Book/control click handling uses event delegation from `[data-book-reader]`.
- Keyboard Enter/Space support remains available for non-button controls.
- Controls are protected with `translate="no"`, `notranslate`, and `skiptranslate`.
- Repeated initialization is still guarded by `data-book-reader-initialized`.
- Existing lazy/idle image loading strategy is preserved.

## 11. Notranslate / Data Attributes Used

Yes. The fix uses:

- `data-book`
- `data-select-book`
- `data-action`
- `data-control`
- `translate="no"`
- `notranslate`
- `skiptranslate`

This keeps functional controls stable even when visible page text is translated.

## 12. Full Viewer vs Fallback

No fallback viewer was needed. Translated pages continue to use the full open-book viewer.

## 13. Tests Performed

Local server tested on `http://127.0.0.1:8131`.

Translated layout matrix tested:

- English: `/`, `/novels`, `/characters`, `/illustrations`, `/adaptation`, `/author`, `/rights`
- Arabic: `/novels`, `/characters`, `/illustrations`, `/adaptation`, `/author`, `/rights`
- French: `/novels`, `/characters`, `/illustrations`, `/adaptation`, `/rights`
- Italian: `/illustrations`
- Spanish: `/adaptation`
- Turkish: `/author`, `/characters`, `/novels`
- Chinese: `/rights`, `/novels`
- Hindi: `/rights`, `/characters`

Final layout validation results:

- Failures: none
- Console errors: none
- Horizontal overflow: none detected
- Navigation containment: passed
- Arabic RTL: passed
- LTR translated languages: passed

Illustrations interaction matrix tested:

- English: Book 1, Book 2, Book 3, Book 4, next, previous, first, last, return
- Arabic simulated: Book 1, Book 2, Book 3, Book 4, next, previous, first, last, return
- French simulated: Book 1, Book 2, Book 3, Book 4, next, previous, first, last, return
- Italian simulated: Book 1, Book 2, Book 3, Book 4, next, previous, first, last, return

Illustration page totals confirmed:

- Book 1: 47 pages
- Book 2: 34 pages
- Book 3: 36 pages
- Book 4: 11 pages

Validation commands also included:

- `node --check script.js`
- `node --check book-illustrations.js`
- `git diff --check`

## 14. Screenshots Created

Screenshot folder:

`translation-illustrations-real-fix-screenshots/`

Created screenshots:

- `adaptation-arabic-rtl-fixed.png`
- `adaptation-french-ltr-fixed.png`
- `adaptation-chinese-ltr-fixed.png`
- `characters-arabic-rtl-fixed.png`
- `characters-french-ltr-fixed.png`
- `novels-arabic-rtl-fixed.png`
- `novels-french-ltr-fixed.png`
- `rights-arabic-rtl-fixed.png`
- `rights-french-ltr-fixed.png`
- `illustrations-selection-arabic-fixed.png`
- `illustrations-open-book-arabic-fixed.png`
- `illustrations-selection-french-fixed.png`
- `illustrations-open-book-french-fixed.png`
- `illustrations-open-book-english-fixed.png`

## 15. Remaining Risks

- Real Google Translate proxy validation must be repeated after this branch is pushed to a hosted preview URL, because Google cannot translate a local `127.0.0.1` page.
- Functional illustration controls are intentionally protected from translation. This favors stability over translating labels such as Book 1 / Next / Previous.
- The project still contains older translation CSS in `styles.css`; this phase adds a controlled override layer rather than performing a full CSS cleanup.

## 16. Exact Git Status

Status before commit:

```text
## phase-12-real-translation-illustrations-fix
 M adaptation.html
 M author.html
 M book-illustrations.js
 M characters.html
 M illustrations.html
 M index.html
 M novels.html
 M rights.html
 M script.js
 M world.html
?? CALDERA_THRONE_PHASE_12_REAL_TRANSLATION_ILLUSTRATIONS_FIX_REPORT_2026-05-25.md
?? css/
?? translation-illustrations-real-fix-screenshots/
```

Temporary local server helper `tools/local_static_server_8131.py` was removed and was not committed.

## 17. Ready to Push to New Preview Branch

Yes, after committing this fix locally, it is ready to push only to:

`preview/caldera-real-translation-illustrations-fix-2026-05-25`

Do not push main/master. Do not deploy live until hosted preview validation passes.
