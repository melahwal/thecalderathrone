# The Caldera Throne Translation and Illustrations Fix Report

Date: 2026-05-25  
Branch: `phase-translation-rtl-illustrations-stability-fix`  
Scope: Translation layout stability and illustrations viewer stability only.  
Live site: Not modified.  
Push/deploy: Not performed.

## 1. Summary of Fixes

This phase fixed two public-facing stability problems:

- Translation layout now applies explicit RTL/LTR state from Google Translate proxy/query behavior and from page language attributes.
- Arabic is treated as RTL with right/justified content flow where appropriate.
- Non-RTL translations such as French, Hindi, and Chinese remain LTR and no longer inherit Arabic-specific behavior.
- Header, navigation, and the language switcher remain visually contained and usable under translated page states.
- The illustrations page no longer freezes when opening the book viewer on desktop.
- Book selection, page navigation, return-to-selection, and page counts now work reliably.
- Viewer images now use optimized WebP derivatives with original PNG/JPG fallbacks.

## 2. Branch Created

Created and worked on:

`phase-translation-rtl-illustrations-stability-fix`

## 3. Files Changed

Runtime/code files:

- `script.js`
- `styles.css`
- `book-illustrations.js`
- `index.html`
- `novels.html`
- `characters.html`
- `illustrations.html`
- `adaptation.html`
- `author.html`
- `rights.html`
- `world.html`

New optimized illustration viewer derivatives:

- `images/optimized/illustrations/viewer/`
- 129 WebP files
- Total optimized viewer derivative size: about 34.52 MB

New validation evidence:

- `translation-illustrations-fix-screenshots/rights-arabic-rtl.png`
- `translation-illustrations-fix-screenshots/rights-french-ltr.png`
- `translation-illustrations-fix-screenshots/rights-hindi-ltr.png`
- `translation-illustrations-fix-screenshots/characters-arabic-rtl.png`
- `translation-illustrations-fix-screenshots/characters-french-ltr.png`
- `translation-illustrations-fix-screenshots/illustrations-book-selection.png`
- `translation-illustrations-fix-screenshots/illustrations-book-open.png`
- `translation-illustrations-fix-screenshots/illustrations-arabic-rtl.png`
- `translation-illustrations-fix-screenshots/illustrations-mobile.png`
- `translation-illustrations-fix-screenshots/validation-summary.json`

## 4. Translation Layout Issue Found

The existing translation handling was too narrow and fragile.

Observed causes:

- Language detection focused mainly on `_x_tr_tl`, `tl`, and `html lang`.
- It did not consistently inspect `hl` or `lang` query parameters.
- It did not apply the requested `is-rtl`, `is-ltr`, or language-specific state classes to both `html` and `body`.
- Arabic-specific layout rules could affect translated layouts inconsistently.
- The mutation observer watched broad page changes and could be triggered by unrelated DOM work, including the illustrations viewer.
- Header, navigation, and language switcher layout needed explicit guardrails so translated text would not push them out of frame.

## 5. Translation Layout Solution Implemented

Implemented a conservative language-state layer in `script.js` and CSS guardrails in `styles.css`.

Detection now checks:

- `_x_tr_tl`
- `tl`
- `hl`
- `lang`
- `translate.goog` hostnames
- existing `html lang`
- fallback to English/LTR

State now applies to both `document.documentElement` and `body`:

- `dir="rtl"` or `dir="ltr"`
- active `lang`
- `is-rtl` or `is-ltr`
- language class such as `lang-ar`, `lang-fr`, `lang-hi`, or `lang-zh-cn`

The translation repair observer was also guarded so it ignores the illustrations viewer, book reader DOM, language switcher internals, scripts, styles, and non-content mutations.

## 6. RTL Languages Supported

The explicit RTL language set now includes:

- `ar`
- `fa`
- `ur`
- `he`
- `ps`

Arabic uses `lang="ar"` and `dir="rtl"` when detected.

## 7. LTR Languages Tested

The validation pass tested:

- English default
- French: `_x_tr_tl=fr`
- Hindi: `_x_tr_tl=hi`
- Chinese simplified: `_x_tr_tl=zh-CN`

All tested non-RTL modes remained LTR.

## 8. Arabic RTL Behavior

Validated pages:

- `rights.html?_x_tr_tl=ar`
- `characters.html?_x_tr_tl=ar`
- `illustrations.html?_x_tr_tl=ar`

Results:

- `html dir="rtl"` applied.
- `body dir="rtl"` applied.
- `is-rtl` and `lang-ar` applied.
- Main text blocks align right and justify where appropriate.
- Header and navigation remain inside viewport.
- Language selector remains visible.
- No horizontal overflow was reported.
- Illustrations viewer controls remain usable.

## 9. French/Hindi/Chinese LTR Behavior

Validated pages:

- `rights.html?_x_tr_tl=fr`
- `rights.html?_x_tr_tl=hi`
- `rights.html?_x_tr_tl=zh-CN`
- `characters.html?_x_tr_tl=fr`
- `characters.html?_x_tr_tl=hi`
- `characters.html?_x_tr_tl=zh-CN`
- `illustrations.html?_x_tr_tl=fr`

Results:

- `html dir="ltr"` applied.
- `body dir="ltr"` applied.
- `is-ltr` and language-specific classes applied.
- Arabic-only rules did not apply to LTR languages.
- Header/navigation stayed contained.
- No horizontal overflow was reported.
- Main text remained readable with LTR flow.

## 10. Illustrations Freeze Cause

The desktop freeze was traced to the open-book viewer, not to page metadata or routing.

Likely technical cause:

- The open-book spread used nested grid/image layout with `height: 100%`, max-height calculations, and transform-based scale behavior.
- When the viewer rendered two large illustration pages, the browser could enter expensive layout/paint work and lock the page.
- The original viewer also loaded heavy original images directly and had resize/render behavior that could amplify work.
- The broad translation repair observer was another risk because it could react to large book-viewer DOM updates.

The freeze was reproduced locally on desktop by clicking Book 1 before the fix. After the CSS containment and viewer-loading changes, the same click flow completed without locking.

## 11. Illustrations Performance Fixes

Implemented in `book-illustrations.js` and `styles.css`:

- Added a single-initialization guard for the book reader.
- Created optimized WebP viewer derivatives under `images/optimized/illustrations/viewer/`.
- Viewer now prefers optimized WebP pages and falls back to original files if a derivative fails.
- Viewer no longer loads every illustration at page load.
- Only the selected/current spread is rendered.
- Adjacent pages are prefetched after idle time.
- Resize handling is debounced.
- Re-rendering is avoided unless the spread size actually changes.
- CSS containment was added to the book page area.
- Image height rules were changed to avoid the desktop nested-height layout loop.

## 12. Illustration Click/Navigation Fixes

Validated controls:

- Book 1 selection
- Book 2 selection
- Book 3 selection
- Book 4 selection
- First page
- Previous page
- Next page
- Last page
- Return to book selection
- Keyboard-safe book selection through native button behavior
- Arrow/Home/End keyboard navigation while viewer is open

Results:

- Book cards are clickable.
- Viewer opens reliably.
- Page controls update the current spread.
- Disabled first/previous and next/last states update at boundaries.
- Return-to-selection works.
- Reopening after return remains stable.

## 13. Page Count/Image Loading Behavior

Validated page counts:

| Book | Validated Progress Behavior |
|---|---|
| Book 1 | `1-2 of 47`, next `3-4 of 47`, last `47 of 47` |
| Book 2 | `1-2 of 34`, next `3-4 of 34`, last `33-34 of 34` |
| Book 3 | `1-2 of 36`, next `3-4 of 36`, last `35-36 of 36` |
| Book 4 | `1-2 of 11`, next `3-4 of 11`, last `11 of 11` |

Arabic Book 1 progress was also validated with Arabic wording:

- `1-2 من 47`
- `3-4 من 47`
- `47 من 47`

The source image arrays remain the source of truth. No original illustration source images were deleted or overwritten.

## 14. Tests Performed

Static/local checks:

- Local server responded with HTTP 200 for:
  - `/`
  - `/novels.html`
  - `/characters.html`
  - `/illustrations.html`
  - `/adaptation.html`
  - `/author.html`
  - `/rights.html`
  - simulated Arabic/French/Hindi/Chinese query URLs
- JavaScript syntax check passed for:
  - `script.js`
  - `book-illustrations.js`

Rendered validation evidence in `translation-illustrations-fix-screenshots/validation-summary.json`:

- 11 language layout tests
- 7 public page tests
- 6 book interaction tests
- 9 screenshots
- 0 broken-image findings after the lightbox placeholder correction
- 0 horizontal overflow findings
- 0 recorded runtime exceptions in the validated flows
- 0 recorded network-failure findings in the validated flows

Note: The system `node` shim was blocked by the shell, so syntax checks used the bundled Codex runtime Node executable.

## 15. Screenshots Created

Created under:

`translation-illustrations-fix-screenshots/`

Screenshots:

- `rights-arabic-rtl.png`
- `rights-french-ltr.png`
- `rights-hindi-ltr.png`
- `characters-arabic-rtl.png`
- `characters-french-ltr.png`
- `illustrations-book-selection.png`
- `illustrations-book-open.png`
- `illustrations-arabic-rtl.png`
- `illustrations-mobile.png`

## 16. Remaining Risks

- Google Translate can still rewrite text length unpredictably. The layout now has stronger guardrails, but real Google proxy testing should still be done on a hosted preview before live deployment.
- The site still depends on automatic translation behavior rather than a full professional manual multilingual content model.
- The illustration viewer now avoids the freeze locally, but hosted preview validation should confirm Cloudflare asset delivery for all optimized WebP derivatives.
- One extra optimized derivative, `b2_main_01.webp`, exists in the viewer folder. It is harmless and related to Book 2 source material, but it is not required by the current viewer array.

## 17. Items Intentionally Deferred

- No live deployment.
- No push.
- No merge.
- No DNS or Cloudflare setting changes.
- No visual redesign.
- No rewrite of the translation architecture into manual language routes.
- No `/ar/` route creation.
- No changes to sitemap, robots, canonical policy, or production URL policy.
- No deletion of legacy pages.
- No deletion or overwriting of original illustration images.

## 18. Exact Git Status

Status at report creation, before final commit:

```text
## phase-translation-rtl-illustrations-stability-fix
 M adaptation.html
 M author.html
 M book-illustrations.js
 M characters.html
 M illustrations.html
 M index.html
 M novels.html
 M rights.html
 M script.js
 M styles.css
 M world.html
?? images/optimized/illustrations/viewer/
?? translation-illustrations-fix-screenshots/
?? CALDERA_THRONE_TRANSLATION_AND_ILLUSTRATIONS_FIX_REPORT_2026-05-25.md
```

Expected after committing this phase:

```text
## phase-translation-rtl-illustrations-stability-fix
```

Final post-commit status should be confirmed in the final response.
