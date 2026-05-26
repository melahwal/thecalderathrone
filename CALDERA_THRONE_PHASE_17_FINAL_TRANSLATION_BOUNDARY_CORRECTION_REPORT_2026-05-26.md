# The Caldera Throne - Phase 17 Final Translation Boundary Correction

Date: 2026-05-26

Branch: `phase-17-final-translation-boundary-correction-live`

Rollback safety point:

- Tag: `pre-live-final-translation-boundary-correction-2026-05-26`
- Branch: `backup/pre-live-final-translation-boundary-correction-2026-05-26`
- Source commit: `8acce95 Document live Arabic box model validation`

## 1. Summary

Phase 17 fixes the remaining translated-language visual alignment problem by enforcing a stricter boundary contract for translated page headers and reading panels.

The previous fix made headings and paragraphs match each other, but page headers still had an artificial translated-only inline inset. That made Arabic and LTR translated text technically aligned but still visually anchored to the wrong internal boundary.

This phase removes that artificial inset from unframed page headers, keeps padding inside true framed/gold panels, tightens translated heading sizes, bumps the translated layout stylesheet cache key, validates computed boundaries, and prepares the change for preview and live deployment.

## 2. Why Previous Phases Still Failed Visually

The Phase 16 CSS correctly forced child headings and paragraphs to the same child width, but it also left this rule active:

```css
body.is-translated:is(...) main :is(.shared-page-header, ...) {
  padding-inline: var(--translated-flow-padding-inline) !important;
}
```

Because `.shared-page-header`, `.book-illustrations-heading`, `.adaptation-hero.shared-page-header`, and `.author-final-heading` are not framed boxes, that padding created a false inner text box. Arabic text started from the right edge of that false box instead of from the right edge of the actual page-header container.

The selector also used `:is(...)`, which gave it higher specificity than a later `:where(...)` override. The first attempt in this phase failed until the final override used equal/higher specificity.

## 3. Actual Boundary Measurements Before Fix

Measurements were taken from live Google Translate proxy pages and saved in:

`final-translation-boundary-correction-screenshots/pre-fix-live-google-translate-boundary-audit.json`

Representative pre-fix values:

| Page | Direction | Parent Width | Heading Width | Paragraph Width | Parent vs Paragraph | Ratio |
| --- | --- | ---: | ---: | ---: | --- | ---: |
| Arabic novels header | RTL | 1163.48 | 1091.38 | 1091.38 | right +36.05 / left -36.06 | 0.938 |
| Arabic characters header | RTL | 1163.48 | 1091.38 | 1091.38 | right +36.05 / left -36.06 | 0.938 |
| Arabic adaptation header | RTL | 1163.48 | 1091.38 | 1091.38 | right +36.05 / left -36.06 | 0.938 |
| Arabic rights header | RTL | 1163.48 | 1091.38 | 1091.38 | right +36.05 / left -36.06 | 0.938 |
| Arabic illustrations header | RTL | 1163.48 | 1091.38 | 1091.38 | right +36.05 / left -36.06 | 0.938 |
| French characters header | LTR | 1115.48 | 1043.38 | 1043.38 | left -36.06 / right +36.05 | 0.935 |
| Italian rights header | LTR | 1115.48 | 1043.38 | 1043.38 | left -36.06 / right +36.05 | 0.935 |

The heading and paragraph matched each other, but both were inset from the parent by roughly `36px` on each side. This is the visual boundary failure.

## 4. Actual Boundary Measurements After Fix

Local acceptance measurements were saved in:

`final-translation-boundary-correction-screenshots/local-after-boundary-acceptance.json`

Representative after-fix values:

| Page | Direction | Heading vs Paragraph | Parent vs Paragraph | Paragraph / Parent Width | Result |
| --- | --- | --- | --- | ---: | --- |
| Arabic novels header | RTL | 0 / 0 / 0 | 0 / 0 / 0 | 1.0000 | Pass |
| Arabic characters header | RTL | 0 / 0 / 0 | 0 / 0 / 0 | 1.0000 | Pass |
| Arabic adaptation header | RTL | 0 / 0 / 0 | 0 / 0 / 0 | 1.0000 | Pass |
| Arabic author heading | RTL | 0 / 0 / 0 | 0 / 0 / 0 | 1.0000 | Pass |
| Arabic rights header | RTL | 0 / 0 / 0 | 0 / 0 / 0 | 1.0000 | Pass |
| Arabic illustrations header | RTL | 0 / 0 / 0 | 0 / 0 / 0 | 1.0000 | Pass |
| French characters header | LTR | 0 / 0 / 0 | 0 / 0 / 0 | 1.0000 | Pass |
| Italian rights header | LTR | 0 / 0 / 0 | 0 / 0 / 0 | 1.0000 | Pass |

Framed panels intentionally keep inner padding:

| Panel | Direction | Parent vs Paragraph | Paragraph / Parent Width | Result |
| --- | --- | --- | ---: | --- |
| Arabic author bio | RTL | right +31.39 / left -31.38 | 0.9199 | Pass |
| Arabic rights form | RTL | right +32.67 / left -32.66 | 0.9414 | Pass |
| Italian rights form | LTR | left -32.66 / right +32.67 | 0.9414 | Pass |

These framed-panel values pass because the text fills the panel's approved inner padding box and uses more than 85% of the parent width.

## 5. Exact Selectors Causing Wrong Boxes

The primary problematic selector was:

```css
body.is-translated:is(.novels-page, .characters-page, .illustrations-page, .adaptation-page, .author-page, .rights-page) main :is(
  .shared-page-header,
  .book-illustrations-heading,
  .adaptation-hero.shared-page-header,
  .author-final-heading
) {
  padding-inline: var(--translated-flow-padding-inline) !important;
}
```

The older translated CSS also retained several historical centering/narrowing patterns:

- `--translated-shell-width`
- `--translated-reading-width`
- `margin-inline: auto` on individual translated text children
- page-specific Arabic centering rules in `styles.css`
- `text-wrap: balance` / `text-wrap: pretty` on translated headings and intros

The final loaded stylesheet needed a stronger, later translated-mode rule to make the intended boundary explicit.

## 6. Exact Selectors Changed

Primary changed file:

- `css/language-layout.css`

New Phase 17 selectors:

- `body.is-translated:is(...pages...) main :is(.shared-page-header, .book-illustrations-heading, .adaptation-hero.shared-page-header, .author-final-heading)`
- `body.is-translated main :where(.shared-page-header, .book-illustrations-heading, .adaptation-hero.shared-page-header, .author-final-heading) > :where(...)`
- `body.is-translated main :where(.book-copy, .saga-overview, .season-structure-box, .rights-positioning, .author-final-bio, .author-miniatures-frame, .contact-form) :where(...)`
- direction-specific RTL and LTR rules for the same containers
- non-justified UI exclusions for nav, buttons, counters, card labels, captions, and form status text

Cache-busting stylesheet links were updated from:

`css/language-layout.css?v=real-translation-fix-20260525`

to:

`css/language-layout.css?v=final-boundary-fix-20260526`

in:

- `index.html`
- `novels.html`
- `characters.html`
- `illustrations.html`
- `adaptation.html`
- `author.html`
- `rights.html`
- `world.html`

## 7. Arabic Boundary Contract

Arabic translated pages now follow this contract:

- page-header text uses the full unframed page-header container
- no artificial padding is applied to unframed page headers
- heading and paragraph/right-edge deltas must be no more than `8px`
- long body paragraphs justify RTL inside their approved text box
- `text-align-last: right` is used on justified Arabic body copy
- gold/framed panels keep their own padding, and text is measured against the inner panel box
- short UI items are not justified

## 8. LTR Boundary Contract

LTR translated pages now follow this contract:

- page-header text uses the full unframed page-header container
- no artificial padding is applied to unframed page headers
- heading and paragraph/left-edge deltas must be no more than `8px`
- long body paragraphs justify LTR inside their approved text box
- `text-align-last: left` is used on justified LTR body copy
- gold/framed panels keep their own padding
- short UI items are not justified

## 9. Page-by-Page Validation

Novels:

- Arabic title and subtitle now use the same full page-header boundary.
- Arabic parent-vs-paragraph delta changed from about `36px` to `0px`.
- French translated title/subtitle also pass.

Characters:

- Arabic page title and subtitle are right-led from the same container edge.
- French and Italian title/subtitle are left-led from the same container edge.

Adaptation:

- Arabic title and first body paragraph use the same full page-header boundary.
- The translated H1 maximum size is reduced for readability without touching English.

Author:

- Arabic author heading/name use the same full heading boundary.
- Arabic biography text fills the gold bio panel's inner text box and remains above the 85% width threshold.
- The author photo layout remains intact.

Rights:

- Arabic page title/subtitle use the same full header boundary.
- The form keeps framed-panel padding, and inquiry text fills the form's inner text box.
- Italian translated rights header and form pass the same rules.

Illustrations:

- Arabic title/disclaimer use the same full header boundary.
- The open-book viewer and book selection remain working.

## 10. Mandatory Acceptance Gate Results

Local measured acceptance gate: passed.

Gate artifact:

`final-translation-boundary-correction-screenshots/local-after-boundary-acceptance.json`

Acceptance summary:

- Arabic header start/end boundary deltas: `0px` on novels, characters, adaptation, author heading, rights, and illustrations.
- LTR translated header start/end boundary deltas: `0px` on French/Italian tested pages.
- Framed author/form panels: passed with `0.9199` and `0.9414` text-width ratios.
- Required threshold: paragraph width must be at least `0.85` of parent text box unless intentionally narrow.
- Result: passed.

## 11. Boundary Assertion Results

The assertion script checked:

- direction
- heading direction
- paragraph direction
- heading vs paragraph start edge
- parent vs paragraph edge for page headers
- paragraph/parent width ratio
- text-align
- text-align-last for justified paragraphs
- horizontal overflow

No assertion failures remained after the specificity correction.

## 12. Screenshots Created

Screenshots were saved under:

`final-translation-boundary-correction-screenshots/`

Files:

- `novels-arabic-boundary-pass.png`
- `characters-arabic-boundary-pass.png`
- `adaptation-arabic-boundary-pass.png`
- `author-arabic-boundary-pass.png`
- `rights-arabic-boundary-pass.png`
- `illustrations-arabic-boundary-pass.png`
- `characters-french-boundary-pass.png`
- `characters-italian-boundary-pass.png`
- `rights-italian-boundary-pass.png`
- `illustrations-still-working.png`

## 13. English Regression Result

English local checks passed for:

- `/novels.html`
- `/characters.html`
- `/adaptation.html`
- `/author.html`
- `/rights.html`
- `/illustrations.html`

Result:

- no translated state was applied to English pages
- English remained LTR
- no horizontal overflow was detected

Artifact:

`final-translation-boundary-correction-screenshots/local-english-illustrations-safety.json`

Post-live English checks also passed on:

- `https://thecalderathrone.com/novels`
- `https://thecalderathrone.com/characters`
- `https://thecalderathrone.com/adaptation`
- `https://thecalderathrone.com/author`
- `https://thecalderathrone.com/rights`
- `https://thecalderathrone.com/illustrations`

Post-live artifact:

`final-translation-boundary-correction-screenshots/post-live-english-regression-safety.json`

## 14. Illustrations Safety Result

Illustrations passed in:

- English
- Arabic simulated translated mode
- French simulated translated mode
- hosted preview English
- hosted preview Arabic `translate.goog`
- hosted preview French `translate.goog`
- live English
- live Arabic `translate.goog`
- live French `translate.goog`

Validated:

- four book cards present
- each book opens
- viewer displays progress
- return control works
- no horizontal overflow

Hosted preview artifact:

`final-translation-boundary-correction-screenshots/preview-illustrations-interaction-safety.json`

Post-live artifact:

`final-translation-boundary-correction-screenshots/post-live-illustrations-interaction-safety.json`

## 14A. Hosted Preview Validation

Preview branch pushed:

`preview/caldera-final-translation-boundary-correction-2026-05-26`

Cloudflare preview URLs:

- `https://50609058.thecalderathrone-github.pages.dev`
- `https://preview-caldera-final-transl.thecalderathrone-github.pages.dev`

Preview deployment result:

- Source commit: `ee5fc2d`
- Cloudflare Pages check: success
- Actual translated proxy host checked: `https://50609058-thecalderathrone--github-pages-dev.translate.goog`

Mandatory hosted preview boundary gate:

| Page/check | Language | Result |
|---|---:|---:|
| novels header | Arabic RTL | Pass |
| characters header | Arabic RTL | Pass |
| adaptation header | Arabic RTL | Pass |
| author heading | Arabic RTL | Pass |
| author bio paragraphs | Arabic RTL | Pass |
| rights header | Arabic RTL | Pass |
| illustrations intro | Arabic RTL | Pass |
| characters header | French LTR | Pass |
| characters header | Italian LTR | Pass |
| rights header | Italian LTR | Pass |

All mandatory hosted preview boundary checks passed. Heading/paragraph edge differences were `0px` for unframed section headers. Framed paragraph panels retained intentional inner padding while sibling paragraph boundaries matched.

Hosted preview boundary artifact:

`final-translation-boundary-correction-screenshots/preview-google-translate-boundary-acceptance.json`

## 14B. Post-Live Validation

Production deployment:

- Production branch: `main`
- Source commit deployed first: `bdbb791`
- Cloudflare Pages production check: success
- Live domain checked: `https://thecalderathrone.com`
- Actual translated proxy host checked: `https://thecalderathrone-com.translate.goog`

Mandatory post-live boundary gate:

| Page/check | Language | Result |
|---|---:|---:|
| novels header | Arabic RTL | Pass |
| characters header | Arabic RTL | Pass |
| adaptation header | Arabic RTL | Pass |
| author heading | Arabic RTL | Pass |
| author bio paragraphs | Arabic RTL | Pass |
| rights header | Arabic RTL | Pass |
| illustrations intro | Arabic RTL | Pass |
| characters header | French LTR | Pass |
| characters header | Italian LTR | Pass |
| rights header | Italian LTR | Pass |

Post-live measured result:

- Unframed translated section headers: heading/paragraph edge difference `0px`.
- Framed panels: sibling paragraph edges matched; inner readable width remained above the `85%` acceptance threshold.
- Arabic direction: `rtl`.
- LTR translated direction: `ltr`.
- No post-live horizontal overflow was detected in the checked pages.

Post-live boundary artifact:

`final-translation-boundary-correction-screenshots/post-live-google-translate-boundary-acceptance.json`

## 15. Remaining Limitations

- Google Translate may inject wrappers around text nodes.
- Natural line wrapping cannot be eliminated for long translated text.
- Short decorative UI labels, book controls, counters, and nav items are intentionally not justified.
- Basic local static server validation used `.html` routes because it does not provide Cloudflare-style extensionless fallback.

## 16. Production Deployment Status

Live deployment was performed after local and hosted preview acceptance gates passed.

Deployment details:

- Code fix commit: `ee5fc2d Force translated text to shared reading boundaries`
- Preview evidence commit: `bdbb791 Document final translation boundary preview validation`
- `main` push: completed by fast-forward only
- Cloudflare production deployment: success for `bdbb791`
- DNS settings: untouched
- Cloudflare production settings: untouched
- Force push: not used

This report was then updated with post-live validation evidence.

## 17. Exact Git Status

Status at report creation before the first commit:

```text
## phase-17-final-translation-boundary-correction-live
 M adaptation.html
 M author.html
 M characters.html
 M css/language-layout.css
 M illustrations.html
 M index.html
 M novels.html
 M rights.html
 M world.html
?? CALDERA_THRONE_PHASE_17_FINAL_TRANSLATION_BOUNDARY_CORRECTION_REPORT_2026-05-26.md
?? final-translation-boundary-correction-screenshots/
```

Status after post-live validation update, before the final report-evidence commit:

```text
## main...origin/main
 M CALDERA_THRONE_PHASE_17_FINAL_TRANSLATION_BOUNDARY_CORRECTION_REPORT_2026-05-26.md
?? final-translation-boundary-correction-screenshots/post-live-english-regression-safety.json
?? final-translation-boundary-correction-screenshots/post-live-google-translate-boundary-acceptance.json
?? final-translation-boundary-correction-screenshots/post-live-illustrations-interaction-safety.json
```
