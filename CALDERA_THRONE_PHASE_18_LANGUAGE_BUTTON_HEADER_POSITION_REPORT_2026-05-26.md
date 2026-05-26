# The Caldera Throne — Phase 18 Language Button Header Position Report

Date: 2026-05-26  
Branch: `phase-18-language-button-header-position-live`

## 1. Summary

Phase 18 moved the persistent language selector from its separate floating page position into the fixed site header. The same language switcher component is preserved, but it now mounts as a direct child of `.site-header`, after the primary navigation, so it sits beside the `Rights` menu button on desktop.

No content, translation text-boundary logic, illustration data, image assets, DNS settings, or Cloudflare settings were changed.

## 2. Branch Created

Created from current `main`:

`phase-18-language-button-header-position-live`

Rollback safety was created before edits:

- Tag: `pre-live-language-button-header-position-2026-05-26`
- Branch: `backup/pre-live-language-button-header-position-2026-05-26`

## 3. Existing Language Button Structure

Observed structure before the fix:

- The language selector is injected by `script.js`.
- The selector id is `#persistent-language-switcher`.
- The visible button class is `.translate-floating-button`.
- The dropdown menu class is `.translate-floating-menu`.
- The switcher was appended to `document.body`.
- CSS positioned it separately with fixed positioning below the header:
  - `#persistent-language-switcher`
  - `.translate-floating-control`
- Several translated/mobile rules also forced fixed positioning.

Result: the button was technically visible and clickable, but it sat below the main navigation row instead of belonging to the header controls.

## 4. What Was Changed

JavaScript:

- Added a header mount helper in `script.js`.
- New language switchers mount to `[data-header]` instead of `document.body`.
- Existing switchers are moved into `[data-header]` if found outside it.
- Existing language links, labels, menu state, and Google Translate URL behavior are preserved.

CSS:

- Added a Phase 18 block at the end of `css/language-layout.css`.
- The switcher is now `position: relative` when it is inside `.site-header`.
- Old fixed/floating positioning is overridden only for the header-mounted switcher.
- Header order is controlled:
  - brand: order `1`
  - navigation: order `2`
  - language selector: order `3`
  - mobile nav toggle: order `4`
- Desktop button height and spacing are harmonized with nav pills.
- Mobile keeps the selector visible in the header beside the hamburger control.

Cache-busting:

- Updated public page references to `css/language-layout.css?v=language-button-header-20260526`.
- Updated public page references to `script.js?v=language-button-header-20260526`.

## 5. CSS/HTML/JS Files Changed

- `script.js`
- `css/language-layout.css`
- `index.html`
- `novels.html`
- `characters.html`
- `illustrations.html`
- `adaptation.html`
- `author.html`
- `rights.html`
- `world.html`

## 6. Desktop Header Result

Local desktop validation passed.

Measured result on `index.html` at 1440px:

- selector parent: `.site-header`
- language button visible: yes
- language button contained inside header: yes
- language button sits after `/rights`: yes
- vertical center aligned with nav buttons: yes
- horizontal overflow: no

## 7. Arabic/RTL Header Result

Local simulated Arabic validation passed on:

- `/novels.html?_x_tr_tl=ar`
- `/characters.html?_x_tr_tl=ar`
- `/adaptation.html?_x_tr_tl=ar`
- `/author.html?_x_tr_tl=ar`
- `/rights.html?_x_tr_tl=ar`
- `/illustrations.html?_x_tr_tl=ar`

Result:

- LANG/Arabic language button remains in the header.
- It remains visible and clickable.
- It does not drop into the page hero/content area.
- It does not create horizontal overflow.
- Existing Arabic text boundary behavior remains intact.

## 8. LTR Translated Header Result

Local simulated LTR validation passed on:

- `/characters.html?_x_tr_tl=fr`
- `/rights.html?_x_tr_tl=it`

Result:

- Language selector remains in the header row.
- Header remains stable.
- LTR translated text boundary behavior remains intact.

## 9. Mobile/Tablet Behavior

Mobile validation at 390px passed.

Result:

- Brand remains visible.
- Language selector remains visible in the header.
- Hamburger toggle remains visible.
- No header overlap.
- No horizontal overflow.

The full navigation remains controlled by the existing hamburger menu. The language selector remains available without opening the nav drawer.

## 10. Translation Alignment Regression Check

Phase 17 boundary checks still pass locally.

Validated:

- Arabic novels boundary: pass
- Arabic characters boundary: pass
- Arabic adaptation boundary: pass
- Arabic author heading boundary: pass
- Arabic rights boundary: pass
- Arabic illustrations boundary: pass
- French characters boundary: pass
- Italian rights boundary: pass

Artifact:

`language-button-header-position-screenshots/local-full-page-sweep.json`

## 11. Illustrations Regression Check

Illustrations were checked in Arabic simulated mode.

Result:

- Book selection remains clickable.
- Book 1 opens.
- Open-book viewer displays images.
- No horizontal overflow.
- Header language selector remains in the header while the viewer is open.

Artifact:

`language-button-header-position-screenshots/local-validation-results.json`

## 12. Screenshots Created

Created under:

`language-button-header-position-screenshots/`

Screenshots:

- `header-english-desktop.png`
- `header-arabic-desktop.png`
- `header-french-desktop.png`
- `header-mobile.png`
- `novels-arabic-boundary-still-correct.png`
- `illustrations-arabic-still-working.png`

Validation JSON:

- `local-validation-results.json`
- `local-full-page-sweep.json`
- `preview-validation-results.json`
- `post-live-validation-results.json`

## 13. Rollback Tag and Branch

- Rollback tag: `pre-live-language-button-header-position-2026-05-26`
- Rollback branch: `backup/pre-live-language-button-header-position-2026-05-26`

## 14. Production Deployment Status

Live deployment completed after local and hosted preview validation passed.

Preview branch:

`preview/caldera-language-button-header-position-2026-05-26`

Cloudflare preview URLs:

- `https://39b06b8b.thecalderathrone-github.pages.dev`
- `https://preview-caldera-language-but.thecalderathrone-github.pages.dev`

Preview deployment:

- Source commit: `bf8758f`
- Cloudflare Pages check: success

Hosted preview validation passed:

- English pages: `/`, `/novels`, `/characters`, `/illustrations`, `/adaptation`, `/author`, `/rights`
- Actual Google Translate Arabic preview: `/novels`, `/illustrations`
- Actual Google Translate French preview: `/characters`
- LANG button in header: pass
- LANG button beside `Rights` on desktop: pass
- No horizontal overflow: pass
- Arabic/French boundary checks: pass

Production deployment:

- Production branch: `main`
- Production commit: `3c48800`
- Cloudflare Pages production check: success
- DNS settings: untouched
- Cloudflare project settings: untouched
- Force push: not used

Post-live validation passed:

- English live pages: `/`, `/novels`, `/characters`, `/illustrations`, `/adaptation`, `/author`, `/rights`
- Actual Google Translate Arabic live: `/novels`, `/illustrations`
- Actual Google Translate French live: `/characters`
- LANG button in header: pass
- LANG button beside `Rights` on desktop: pass
- Arabic/French translation boundaries: pass
- Illustrations English and Arabic translated viewer: pass

Post-live artifact:

`language-button-header-position-screenshots/post-live-validation-results.json`

## 15. Exact Git Status

Status at report creation:

```text
## phase-18-language-button-header-position-live
 M adaptation.html
 M author.html
 M characters.html
 M css/language-layout.css
 M illustrations.html
 M index.html
 M novels.html
 M rights.html
 M script.js
 M world.html
?? CALDERA_THRONE_PHASE_18_LANGUAGE_BUTTON_HEADER_POSITION_REPORT_2026-05-26.md
?? language-button-header-position-screenshots/
```

Status after live validation evidence update, before final documentation commit:

```text
## main...origin/main
 M CALDERA_THRONE_PHASE_18_LANGUAGE_BUTTON_HEADER_POSITION_REPORT_2026-05-26.md
?? language-button-header-position-screenshots/post-live-validation-results.json
```
