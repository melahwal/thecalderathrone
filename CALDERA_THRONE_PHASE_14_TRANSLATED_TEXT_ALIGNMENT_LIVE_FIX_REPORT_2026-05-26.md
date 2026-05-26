# The Caldera Throne - Phase 14 Translated Text Alignment Live Fix Report

Date: 2026-05-26
Working branch: `phase-14-translated-text-alignment-live-fix`
Production branch: `main`
Starting production commit: `50057bc Document live Google Translate hardening deployment`

## 1. Summary

This phase corrects translated text alignment after the prior technical Google Translate and illustration fixes. English remains unchanged. Translated pages now use a readability-first layout:

- Arabic and other RTL translated pages keep RTL flow, right-aligned headings, and justified body copy with the last line aligned right.
- French, Italian, Chinese, and other LTR translated pages keep LTR flow, left-aligned headings, and justified body copy with the last line aligned left.
- Translated text uses a wider readable content area to reduce artificial early wrapping.
- The working illustration viewer is preserved.

## 2. Branch Created

Created working branch:

`phase-14-translated-text-alignment-live-fix`

Rollback safety references created before work:

- Tag: `pre-live-translation-alignment-polish-2026-05-26`
- Branch: `backup/pre-live-translation-alignment-polish-2026-05-26`

Both point to the production state before this phase: `50057bcbfd8a42022d77961fe5f28e906516bb96`.

## 3. Exact Issue Observed

Actual Google Translate proxy pages were loading and the direction detection was working, but the visual alignment policy was still incomplete:

- Body paragraphs were left/right aligned but not justified across the readable content width.
- The translated reading width was capped at `980px`, causing translated sentences to wrap earlier than necessary on desktop.
- Adaptation page `.season-format` paragraphs still inherited centered alignment.
- Older high-specificity translated-layout rules overrode newer rules for `.characters-subtitle`, `.page-disclaimer`, `.hero-subtitle`, `.tagline`, `.hero-hook`, and similar visible text blocks.

Google Translate did not block with reCAPTCHA during the checks performed before this fix.

## 4. CSS Selectors Corrected

Primary file changed:

`css/language-layout.css`

Corrected selector groups:

- `body.is-translated`
- `body.is-translated main :where(...)`
- `body.is-translated.is-rtl main :where(...)`
- `body.is-translated.is-ltr main :where(...)`
- `body.is-translated.is-rtl:is(...page classes...) main :is(...)`
- `body.is-translated.is-ltr:is(...page classes...) main :is(...)`
- `.season-format`
- `.page-disclaimer`
- `.characters-subtitle`
- `.hero-subtitle`
- `.tagline`
- `.hero-hook`
- `.author-miniatures-copy`
- `.contact-form`
- Illustration control selectors were explicitly preserved as centered where appropriate.

## 5. Arabic RTL / Right / Justified Behavior

Arabic translated mode now uses:

- `direction: rtl`
- headings aligned right
- long body paragraphs set to `text-align: justify`
- `text-align-last: right`
- normal word spacing and letter spacing
- wider readable text blocks

Short controls, book reader controls, and open-book captions are not justified.

## 6. LTR Left / Justified Behavior

LTR translated mode now uses:

- `direction: ltr`
- headings aligned left
- long body paragraphs set to `text-align: justify`
- `text-align-last: left`
- normal word spacing and letter spacing
- wider readable text blocks

Validated locally for French, Italian, and Chinese simulated translated modes. The same CSS applies to Spanish, Turkish, German, Hindi, and other non-RTL target languages.

## 7. Rights Form Behavior

Rights/contact form behavior remains direction-aware:

- Arabic: labels and fields remain RTL and right-aligned, except email inputs remain LTR.
- LTR translations: labels and fields remain LTR and left-aligned.
- No label/field overlap or horizontal overflow was detected locally.

## 8. Illustration Safety Check

Illustrations remain working after the alignment correction:

- English illustrations page works.
- Arabic simulated translated illustrations page works.
- French simulated translated illustrations page works.
- Book 1, Book 2, Book 3, and Book 4 open correctly.
- Next, Previous, First, Last, and Return controls work.
- Page counts remain 47 / 34 / 36 / 11.
- No freeze or horizontal overflow was detected locally.

## 9. Screenshots Created

Screenshot folder:

`translation-alignment-live-polish-screenshots/`

Created screenshots:

- `novels-french-left-justified.png`
- `characters-french-left-justified.png`
- `rights-french-left-justified.png`
- `characters-italian-left-justified.png`
- `rights-italian-left-justified.png`
- `adaptation-chinese-left-justified.png`
- `author-chinese-left-justified.png`
- `novels-arabic-right-justified.png`
- `characters-arabic-right-justified.png`
- `adaptation-arabic-right-justified.png`
- `author-arabic-right-justified.png`
- `rights-arabic-right-justified.png`
- `illustrations-arabic-still-working.png`
- `illustrations-french-still-working.png`

The folder also contains `local-validation-results.json`.

## 10. Tests Performed

Local simulated translated-mode tests were run through the local static server using `.html` source paths because the basic local server did not provide extensionless fallback routing.

English tested:

- `/index.html`
- `/novels.html`
- `/characters.html`
- `/adaptation.html`
- `/author.html`
- `/rights.html`
- `/illustrations.html`

Arabic simulated:

- `/novels.html?_x_tr_tl=ar`
- `/characters.html?_x_tr_tl=ar`
- `/adaptation.html?_x_tr_tl=ar`
- `/author.html?_x_tr_tl=ar`
- `/rights.html?_x_tr_tl=ar`
- `/illustrations.html?_x_tr_tl=ar`

French simulated:

- `/novels.html?_x_tr_tl=fr`
- `/characters.html?_x_tr_tl=fr`
- `/adaptation.html?_x_tr_tl=fr`
- `/rights.html?_x_tr_tl=fr`
- `/illustrations.html?_x_tr_tl=fr`

Italian simulated:

- `/characters.html?_x_tr_tl=it`
- `/rights.html?_x_tr_tl=it`

Chinese simulated:

- `/adaptation.html?_x_tr_tl=zh-CN`
- `/author.html?_x_tr_tl=zh-CN`
- `/rights.html?_x_tr_tl=zh-CN`

Local validation results:

- Page alignment failures: none.
- Illustration interaction failures: none.
- Console-blocking site errors: none.
- Horizontal overflow: none detected.
- English translated-mode regression: none detected.

## 11. Google Translate Limitations

Google Translate is an external proxy and may alter DOM structure or caching behavior over time. This fix targets both local simulated translation mode and actual Google Translate proxy classes already detected by the site.

Perfect "no wrapping" is impossible because translated text length and viewport width vary by language. This fix removes artificial early wrapping from narrow translated text containers; natural wrapping remains.

## 12. Rollback Safety Tag / Branch

Rollback tag:

`pre-live-translation-alignment-polish-2026-05-26`

Rollback branch:

`backup/pre-live-translation-alignment-polish-2026-05-26`

Both point to:

`50057bcbfd8a42022d77961fe5f28e906516bb96`

## 13. Whether Live Deployment Was Performed

Yes.

Deployment path:

- Pushed traceability branch: `preview/caldera-translated-text-alignment-polish-2026-05-26`
- Switched to `main`
- Pulled `origin/main` with fast-forward only
- Fast-forward merged `phase-14-translated-text-alignment-live-fix`
- Pushed `main` to GitHub

No force push was used. No DNS or Cloudflare settings were changed manually.

## 14. Production Commit

Code production commit:

`e2ff91e0d043a79296086daad2f952dfc0db7248 Polish translated text alignment across languages`

Production branch:

`main`

Cloudflare production confirmation:

- The live domain began serving the updated `css/language-layout.css` content after propagation.
- The deployed CSS contains the Phase 14 translated-page alignment rules.
- Dashboard-level Cloudflare confirmation was not performed from this environment. No Cloudflare settings were changed.

## 15. Post-Live Checks

Live production URLs tested:

- `https://thecalderathrone.com/novels`
- `https://thecalderathrone.com/characters`
- `https://thecalderathrone.com/adaptation`
- `https://thecalderathrone.com/author`
- `https://thecalderathrone.com/rights`
- `https://thecalderathrone.com/illustrations`

Live simulated translation URLs tested:

- Arabic: `/novels?_x_tr_tl=ar`, `/characters?_x_tr_tl=ar`, `/adaptation?_x_tr_tl=ar`, `/author?_x_tr_tl=ar`, `/rights?_x_tr_tl=ar`, `/illustrations?_x_tr_tl=ar`
- French: `/novels?_x_tr_tl=fr`, `/characters?_x_tr_tl=fr`, `/rights?_x_tr_tl=fr`, `/illustrations?_x_tr_tl=fr`
- Italian: `/characters?_x_tr_tl=it`, `/rights?_x_tr_tl=it`
- Chinese: `/rights?_x_tr_tl=zh-CN`

Actual Google Translate production proxy URLs tested:

- Arabic novels: passed
- Arabic characters: passed
- Arabic rights: passed
- French novels: passed
- French characters: passed
- French rights: passed
- Italian characters: passed
- Chinese rights: passed

Post-live results:

- English pages remained un-translated and visually stable.
- Arabic pages used `dir="rtl"`, right-aligned headings, justified body text, and `text-align-last: right`.
- LTR translated pages used `dir="ltr"`, left-aligned headings, justified body text, and `text-align-last: left`.
- Translated reading blocks widened compared with the previous `980px` cap, reducing artificial early wrapping.
- No horizontal overflow was detected.
- Rights/contact form remained readable and direction-aware.
- Illustration viewer still worked in English, Arabic simulated mode, and French simulated mode.
- Book 1, Book 2, Book 3, and Book 4 still opened correctly.
- Open-book images loaded and the viewer did not freeze.

Google Translate limitation:

The actual proxy may still vary cache and DOM mutation behavior over time because it is externally controlled by Google. The tested production proxy pages passed after the live CSS propagated.

## 16. Exact Git Status

Pre-fix-commit status:

```text
## phase-14-translated-text-alignment-live-fix
 M css/language-layout.css
?? CALDERA_THRONE_PHASE_14_TRANSLATED_TEXT_ALIGNMENT_LIVE_FIX_REPORT_2026-05-26.md
?? translation-alignment-live-polish-screenshots/
```

Final status is recorded after the live documentation update commit.
