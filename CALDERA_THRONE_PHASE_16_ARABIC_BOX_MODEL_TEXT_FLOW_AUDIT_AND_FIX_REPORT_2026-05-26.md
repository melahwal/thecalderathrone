# The Caldera Throne - Phase 16 Arabic Box Model Text Flow Audit and Fix

Date: 2026-05-26

Branch: `phase-16-arabic-box-model-text-flow-audit-fix`

Rollback safety point:

- Tag: `pre-live-arabic-box-model-text-flow-fix-2026-05-26`
- Branch: `backup/pre-live-arabic-box-model-text-flow-fix-2026-05-26`
- Source commit: `9b6ee4d Document live translated text alignment deployment`

## 1. Summary

Phase 16 audited the translated text layout at the box-model level and corrected the remaining Arabic alignment problem by making translated headings and paragraphs fill the same parent text box instead of independently centering inside narrower child boxes.

The implementation keeps the English layout unchanged and applies only to translated mode. It preserves the black/gold visual identity, the Phase 2 layout system, the Phase 3 translation state model, and the working illustrations viewer.

## 2. Problem Statement

Arabic text was already being given `direction: rtl` and `text-align: right`, but it still looked visually wrong because the text was aligned to inconsistent inner boundaries.

The problem was not simply text direction. The real problem was:

- heading and paragraph elements were using different child widths inside the same panel
- child elements were centered independently with `margin-inline: auto`
- some heading rules subtracted horizontal width while paragraph rules did not
- translated-mode rules were not always specific enough to override earlier cinematic page rules
- Arabic text started from the right side of its own narrower child box, not the right inner edge of the approved parent box

## 3. Box Model Audit Methodology

The audit inspected:

- `css/language-layout.css`
- `styles.css`
- `script.js`
- `index.html`
- `novels.html`
- `characters.html`
- `adaptation.html`
- `author.html`
- `rights.html`
- `illustrations.html`
- `world.html`

Computed-style checks were run locally against simulated translated URLs and against the pre-fix Google Translate proxy behavior where available.

For each relevant page section, the audit recorded:

- outer page container
- inner content container
- hero/title container
- gold framed panel/card container
- H1/H2/H3 element
- subtitle/lead paragraph
- body paragraph area
- form container and labels where applicable
- card/grid container where applicable

The recorded properties included:

- selector name
- display type
- width and max-width
- padding-left/right and padding-inline-start/end
- margin-left/right and margin-inline-start/end
- text-align
- text-align-last
- direction
- letter-spacing
- word-spacing
- line-height
- font-size
- inherited vs overridden behavior

Validation data was saved in:

- `arabic-box-model-text-flow-audit-screenshots/pre-fix-arabic-box-model-audit.json`
- `arabic-box-model-text-flow-audit-screenshots/local-box-model-validation-results.json`
- `arabic-box-model-text-flow-audit-screenshots/live-box-model-validation-results.json`
- `arabic-box-model-text-flow-audit-screenshots/actual-google-translate-proxy-validation-results.json`

## 4. Website UI Standard for Translated Text Boxes

Translated pages use a readability layout while English keeps the cinematic layout.

The translated text standard is:

- the parent panel, card, or page header defines the approved text box
- children inside that translated text box fill the full parent inner width
- headings and body text share the same inline-start and inline-end boundaries
- child headings and paragraphs must not independently center themselves
- long paragraphs can justify across the full inner text width
- navigation labels, buttons, counters, short captions, book-card labels, form values, and illustration controls must never be justified

## 5. Arabic Box Standard

For Arabic and other RTL translated pages:

- inline-start is the right edge
- inline-end is the left edge
- the parent translated text box sets padding with logical inline properties
- text begins at the right inner padding edge
- text flows toward the left inner padding edge
- headings align right and are not justified
- long body paragraphs align and justify RTL across the full parent inner width
- `text-align-last: right` is applied to body-copy blocks
- letter spacing and word spacing are normalized
- headings and paragraphs use the same child width: `width: 100%` and `max-width: 100%`

## 6. LTR Translated Box Standard

For French, Italian, Spanish, Turkish, Chinese, Hindi, German, and other LTR translated pages:

- inline-start is the left edge
- inline-end is the right edge
- headings align left and are not justified
- long body paragraphs align and justify LTR across the full parent inner width
- `text-align-last: left` is applied to body-copy blocks
- artificial letter spacing and word spacing are removed
- CJK translated text is not forced into Latin-style letter spacing
- translated child text fills the parent inner text box instead of using narrow cinematic English child widths

## 7. Exact Selectors Audited

Primary audited selectors:

- `body.is-translated`
- `body.is-translated.is-rtl`
- `body.is-translated.is-ltr`
- `main`
- `.shared-page-header`
- `.page-title`
- `.characters-subtitle`
- `.page-disclaimer`
- `.book-copy`
- `.book-copy h3`
- `.book-copy p`
- `.saga-overview`
- `.season-structure-box`
- `.rights-positioning`
- `.author-final-heading`
- `.author-final-title`
- `.author-final-name`
- `.author-final-bio`
- `.author-miniatures-frame`
- `.author-miniatures-heading`
- `.author-miniatures-copy`
- `.pitch-card`
- `.character-card`
- `.contact-form`
- `.contact-form label`
- `.direct-inquiries`
- `.book-illustrations-heading`
- `.book-select-card`

## 8. Exact Selectors Changed

The final Phase 16 block in `css/language-layout.css` changes translated-mode behavior for:

- `body.is-translated`
- translated page headers: `.shared-page-header`, `.book-illustrations-heading`, `.adaptation-hero.shared-page-header`, `.author-final-heading`
- translated text parents: `.book-copy`, `.saga-overview`, `.season-structure-box`, `.rights-positioning`, `.author-final-bio`, `.author-miniatures-frame`, `.pitch-card`, `.character-card`, `.contact-form`, `.book-select-card`
- translated child text: `.page-title`, `.author-final-title`, `.author-final-name`, `.author-miniatures-heading`, headings, paragraphs, list items, subtitles, disclaimers, intros, hook text, format text, miniature-copy text, and direct-inquiry text
- direction-specific heading rules for `.is-rtl` and `.is-ltr`
- direction-specific paragraph justification rules for `.is-rtl` and `.is-ltr`
- card text rules that keep short card labels start-aligned but not justified

## 9. Why Previous Fixes Used the Wrong Boundary

Previous translated-mode CSS still let child text elements define their own widths. The most visible pre-fix example was the translated novels page under Arabic Google Translate:

- `.book-copy` parent width: `1143.75px`
- `.book-copy h3` width: `1029.75px`
- `.book-copy p` width: `1077.75px`
- heading right edge differed from paragraph right edge by `24px`
- heading left edge differed from paragraph left edge by `24px`
- heading width was `48px` narrower than the paragraph width

This came from child-level max-width rules such as heading width calculations using `min(100% - 48px, ...)`, while paragraphs used a different full-width rule. Because both children were centered with `margin-inline: auto`, `text-align: right` only aligned text to the right edge of the heading's smaller box.

The result looked like Arabic was aligned, but it was aligned to the wrong start boundary.

## 10. How the New Fix Shares Boundaries

The new rule changes the model:

- parent containers define the approved text area
- child headings and paragraphs inside translated text containers use `width: 100%`
- child headings and paragraphs use `max-width: 100%`
- child headings and paragraphs use `margin-inline: 0`
- parent padding establishes the inner start/end boundary
- RTL and LTR text direction then align against that same shared boundary

This makes headings and paragraphs share the same right and left inner edges in Arabic and the same left and right inner edges in LTR translations.

## 11. Google Translate Wrapper Handling

The language state still relies on the existing translated-mode classes applied by `script.js`, including:

- `is-translated`
- `is-google-translate`
- `is-rtl`
- `is-ltr`
- `lang-ar`
- language-specific `lang-*` classes

The CSS does not depend on translated visible text. It targets stable site containers and element classes so Google Translate span wrappers inherit the corrected direction, alignment, and width from the parent text box.

The fix intentionally avoids changing Google Translate UI controls.

## 12. Text Flow Instructions

Translated text flow is now controlled as follows:

- `direction`: RTL for Arabic and other RTL languages, LTR for all other translated languages
- `text-align`: right for RTL headings, left for LTR headings
- `text-align`: justify for long translated paragraphs and body-copy areas
- `text-align-last`: right for RTL paragraphs, left for LTR paragraphs
- `width`: translated child headings/paragraphs fill `100%` of their parent text box
- `max-width`: translated child headings/paragraphs use `100%`, not independent narrow max-widths
- `padding-inline`: parent headers receive consistent logical inline padding
- `margin-inline`: translated child text uses `0`, preventing child self-centering
- `word-spacing`: normalized
- `letter-spacing`: normalized
- `font-size`: inherited from existing translated sizing rules; no English sizing changes were made

## 13. Page-by-Page Results

Novels:

- Arabic book headings and synopsis paragraphs now share the same right and left boundaries.
- Post-fix local measurement: first book heading vs first book paragraph boundary deltas were `0px` for x, right edge, and width.
- French translated book headings and paragraphs also share matching LTR boundaries.

Characters:

- Arabic page title and subtitle share the same RTL text boundary.
- French title and subtitle share the same LTR text boundary.
- Character cards remain intact and card text is start-aligned, not justified.

Adaptation:

- Arabic page heading and hero/body text share the same right-led content width.
- Chinese and French translated modes keep left-led readable text boxes.
- No false adaptation implication was introduced.

Author:

- Arabic bio text fills the author bio panel's inner padding box instead of behaving like a centered caption.
- Author image layout remains intact.
- Chinese translated author content remains LTR and readable.

Rights:

- Arabic direct-inquiry text and labels align to the contact form's RTL inner padding.
- LTR translated rights form labels align left and fields remain paired.
- The rights page header and the contact form use separate intentional containers; the form text is validated against the form's own inner box.

Illustrations:

- Arabic intro/disclaimer text shares the same RTL page-header boundary.
- Book cards remain clickable.
- The open-book viewer continues to work in English, Arabic simulated mode, and French simulated mode.
- Visible Book 1 through Book 4 cards use stable zero-based `data-book` values `0` through `3`; validation accounts for that implementation detail.

## 14. Screenshots Created

Screenshots were created under:

`arabic-box-model-text-flow-audit-screenshots/`

Files:

- `novels-arabic-box-alignment.png`
- `characters-arabic-box-alignment.png`
- `adaptation-arabic-box-alignment.png`
- `author-arabic-box-alignment.png`
- `rights-arabic-box-alignment.png`
- `illustrations-arabic-box-alignment.png`
- `novels-french-box-alignment.png`
- `characters-french-box-alignment.png`
- `rights-french-box-alignment.png`
- `adaptation-chinese-box-alignment.png`
- `author-chinese-box-alignment.png`
- `illustrations-still-working.png`

## 15. English Regression Check

English pages were checked locally:

- `/index.html`
- `/novels.html`
- `/characters.html`
- `/adaptation.html`
- `/author.html`
- `/rights.html`
- `/illustrations.html`

Result: no translated-mode classes are applied to normal English pages, and the new CSS selectors are scoped to `body.is-translated`. The English cinematic layout remains unchanged.

## 16. Illustrations Safety Check

Illustration validation passed in:

- English
- Arabic simulated translated mode
- French simulated translated mode

Validated behavior:

- four visible book cards remain available
- book cards open the viewer
- open-book images load
- Next, Previous, First, Last, and Return controls remain available
- disabled boundary controls remain safely disabled
- Return restores the book-selection view
- no horizontal overflow was detected

The viewer intentionally exposes both edge-arrow and toolbar Next/Previous controls, so validation checks the toolbar controls directly and treats the extra edge buttons as expected.

## 17. Tests Performed

Local computed-style validation:

- Arabic: novels, characters, adaptation, author, rights, illustrations
- LTR translated: novels/fr, characters/fr, rights/fr, characters/it, rights/it, adaptation/zh-CN, author/zh-CN, rights/zh-CN
- English: home, novels, characters, adaptation, author, rights, illustrations

Local illustration interaction validation:

- English
- Arabic simulated translated mode
- French simulated translated mode

Validation artifact:

- `arabic-box-model-text-flow-audit-screenshots/local-box-model-validation-results.json`

Local validation result: passed with zero recorded failures.

Note: the local static server used for validation does not provide extensionless fallback, so local tests used `.html` paths. Production Cloudflare routing supports extensionless URLs.

## 18. Known Limitations

- Natural line wrapping cannot be eliminated for long translated text, especially on smaller viewports.
- Google Translate can inject extra span/font wrappers, but those wrappers inherit from the corrected stable site containers.
- Actual Google Translate proxy pages can emit Google-controlled browser console warnings unrelated to site JavaScript.
- Viewport width still affects line wrapping.

## 19. Rollback Safety

Rollback tag:

- `pre-live-arabic-box-model-text-flow-fix-2026-05-26`

Rollback branch:

- `backup/pre-live-arabic-box-model-text-flow-fix-2026-05-26`

Both point to the production state before this Phase 16 work.

## 20. Live Deployment Status

Live deployment was performed after local validation passed.

Deployment sequence:

- local fix branch committed: `0aa081e Fix translated text box model and Arabic reading flow`
- preview branch pushed: `preview/caldera-arabic-box-model-text-flow-2026-05-26`
- `main` was fast-forwarded from `9b6ee4d` to `0aa081e`
- `main` was pushed to GitHub
- Cloudflare production was confirmed by the live domain serving the Phase 16 CSS marker from `https://thecalderathrone.com/css/language-layout.css`

No force push was used. DNS and Cloudflare settings were not changed.

## 21. Production Commit

Runtime production fix commit:

- `0aa081e Fix translated text box model and Arabic reading flow`

This commit contains:

- the translated text box-model CSS correction
- the Phase 16 report
- local audit screenshots
- local computed-style validation data

## 22. Post-Live Validation Results

Post-live validation passed.

Live production simulated-language checks:

- English: `/novels`, `/characters`, `/adaptation`, `/author`, `/rights`, `/illustrations`
- Arabic simulated: `/novels?_x_tr_tl=ar`, `/characters?_x_tr_tl=ar`, `/adaptation?_x_tr_tl=ar`, `/author?_x_tr_tl=ar`, `/rights?_x_tr_tl=ar`, `/illustrations?_x_tr_tl=ar`
- LTR simulated: `/novels?_x_tr_tl=fr`, `/characters?_x_tr_tl=fr`, `/rights?_x_tr_tl=fr`, `/adaptation?_x_tr_tl=zh-CN`, `/author?_x_tr_tl=zh-CN`

Result:

- no horizontal overflow detected
- English stayed LTR
- Arabic simulated pages stayed RTL
- French/Chinese simulated pages stayed LTR
- Arabic heading/paragraph boundary checks passed for novels, characters, adaptation, and illustrations
- Arabic author bio text filled the author bio panel inner box
- Arabic rights text filled the contact form inner box
- illustrations viewer opened all four visible books in English, Arabic simulated mode, and French simulated mode

Actual Google Translate proxy spot checks:

- `ar` novels
- `ar` characters
- `ar` adaptation
- `ar` author
- `fr` novels
- `fr` characters
- `zh-CN` rights

Result:

- Google did not present a reCAPTCHA during this validation pass
- pages resolved through `thecalderathrone-com.translate.goog`
- Arabic proxy pages reported `html dir="rtl"` and RTL body direction
- French and Chinese proxy pages reported LTR direction
- sampled translated text-boundary checks passed

Validation artifacts:

- `arabic-box-model-text-flow-audit-screenshots/live-box-model-validation-results.json`
- `arabic-box-model-text-flow-audit-screenshots/actual-google-translate-proxy-validation-results.json`

## 23. Exact Git Status

Status before the initial fix commit:

```text
## phase-16-arabic-box-model-text-flow-audit-fix
 M css/language-layout.css
?? arabic-box-model-text-flow-audit-screenshots/
?? CALDERA_THRONE_PHASE_16_ARABIC_BOX_MODEL_TEXT_FLOW_AUDIT_AND_FIX_REPORT_2026-05-26.md
```

Status after live validation and before this report update commit:

```text
## main...origin/main
?? arabic-box-model-text-flow-audit-screenshots/actual-google-translate-proxy-validation-results.json
?? arabic-box-model-text-flow-audit-screenshots/live-box-model-validation-results.json
```
