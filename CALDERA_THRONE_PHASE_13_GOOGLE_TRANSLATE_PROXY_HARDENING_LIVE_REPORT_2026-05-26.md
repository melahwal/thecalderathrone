# The Caldera Throne - Phase 13 Google Translate Proxy Hardening and Live Deployment Report

Date: 2026-05-26
Branch: `phase-13-google-translate-proxy-hardening-live`
Production branch: `main`
Starting production commit: `646a2fa Harden shared counter display against upstream throttling`
Previous fix commit: `bae4a30 Fix translated layout alignment and translated illustrations viewer`

## 1. Summary

This phase hardens translated-page readability for actual Google Translate proxy pages and prepares the fix for live deployment through the production GitHub branch. The work keeps the English cinematic site intact while applying a more readable layout only when translated mode is active.

The hardening changes:

- Reduce translated page-title dominance without changing English page-title design.
- Make Arabic text right-aligned rather than fully justified, preventing stretched Arabic word gaps.
- Make French, Chinese, and other LTR translated paragraphs left-aligned rather than cinematic/centered.
- Keep rights/contact form labels and fields directionally correct.
- Preserve the open-book illustrations viewer and data-driven controls under translated mode.

## 2. Branch Created

Created local branch:

`phase-13-google-translate-proxy-hardening-live`

Safety references created before production work:

- Local rollback tag: `pre-live-google-translate-hardening-2026-05-26`
- Local backup branch: `backup/pre-live-google-translate-hardening-2026-05-26`

Both point to `origin/main` before this phase.

## 3. Why Previous Fix Was Still Insufficient

The previous fix corrected direction and made the viewer stable in simulated translated mode, but real Google Translate proxy pages still showed readability issues:

- Arabic paragraphs were technically RTL but still used aggressive justification in several places.
- Large translated title and hero blocks retained too much of the English cinematic scale.
- LTR translated pages were readable but still too influenced by the English art-directed layout.
- The code had `is-google-translated` and `google-proxy-page`, but not the clearer `is-google-translate` alias requested for robust proxy targeting.

## 4. Actual Google Translate Proxy Behavior Issue

Actual proxy URLs were reachable on the current preview. Example tested proxy host:

`2ddbe43f-thecalderathrone--github-pages-dev.translate.goog`

The proxy did not block with reCAPTCHA during preview testing. It translated and loaded pages, but it confirmed that readability needed hardening:

- Arabic content rendered RTL but large text blocks were still too justified.
- LTR translated pages rendered LTR but still benefited from stronger left-aligned reading rules.
- Illustration book cards were present, but the translated viewer needed to remain protected from text mutation.

## 5. Arabic Readability Fix

Arabic translated mode now uses:

- `direction: rtl`
- right-aligned headings and body text
- normal word spacing
- controlled readable widths
- capped translated page-title sizing
- no broad paragraph justification that creates large Arabic word gaps

This applies to local simulated translated pages and actual `translate.goog` pages through translated-mode body/html classes.

## 6. LTR Translated Readability Fix

LTR translated mode now uses:

- `direction: ltr`
- left-aligned headings and body text
- controlled readable widths
- capped translated page-title sizing
- normal spacing for Chinese and other non-Latin scripts

Validated for French and Chinese locally; the same selectors apply to Italian, Spanish, Turkish, Hindi, and other LTR languages.

## 7. Rights / Contact Form Behavior

The rights form keeps direction-specific alignment:

- Arabic: labels and fields right-aligned; email fields remain LTR where appropriate.
- LTR translations: labels and fields left-aligned.
- No horizontal overflow was detected.

## 8. Illustrations Translated-Mode Behavior

The full open-book viewer remains active. No fallback viewer was needed.

Validated locally:

- English: Book 1, Book 2, Book 3, Book 4 open correctly.
- Arabic simulated: Book 1, Book 2, Book 3, Book 4 open correctly.
- French simulated: Book 1, Book 2, Book 3, Book 4 open correctly.
- Next / Previous / First / Last / Return all work.
- Page totals remain correct: 47 / 34 / 36 / 11.
- No freeze, console error, or horizontal overflow detected.

## 9. Functional Controls / Data Attributes / Notranslate Behavior

The illustrations viewer continues to use stable functional attributes:

- `data-book`
- `data-select-book`
- `data-action`
- `data-control`
- `translate="no"`
- `notranslate`
- `skiptranslate`

JavaScript uses event delegation rather than visible translated text. This protects controls from Google Translate DOM/text mutation.

## 10. Screenshots Created

Screenshot folder:

`translation-google-proxy-hardening-screenshots/`

Created screenshots:

- `adaptation-arabic-rtl-readable.png`
- `characters-arabic-rtl-readable.png`
- `novels-arabic-rtl-readable.png`
- `rights-arabic-rtl-readable.png`
- `adaptation-french-ltr-readable.png`
- `rights-french-ltr-readable.png`
- `adaptation-chinese-ltr-readable.png`
- `rights-chinese-ltr-readable.png`
- `illustrations-arabic-selection-clickable.png`
- `illustrations-arabic-open-book.png`
- `illustrations-french-selection-clickable.png`
- `illustrations-french-open-book.png`
- `illustrations-english-open-book.png`

Additional post-live validation screenshots were captured during production testing, but the required committed evidence for this phase is the screenshot set above.

## 11. Tests Performed

Local simulated translation validation:

- Arabic: `/novels`, `/characters`, `/adaptation`, `/author`, `/rights`, `/illustrations`
- French: `/adaptation`, `/rights`, `/illustrations`
- Chinese: `/adaptation`, `/rights`
- English: `/`, `/novels`, `/characters`, `/illustrations`, `/adaptation`, `/author`, `/rights`

Local illustration interaction validation:

- English: all books and controls passed.
- Arabic simulated: all books and controls passed.
- French simulated: all books and controls passed.

Static checks:

- `node --check script.js`
- `node --check book-illustrations.js`
- `git diff --check`

All passed before commit.

## 12. Google Translate reCAPTCHA Limitations

During pre-commit preview testing, Google Translate did not block with reCAPTCHA. Actual proxy pages loaded for Arabic, French, and Chinese preview checks.

During post-live production testing, Google Translate also did not block with reCAPTCHA for the tested Arabic and French production proxy URLs.

Google Translate proxy pages did emit browser console messages from Google-controlled framing/storage behavior, including storage-access denial and report-only CSP notices. These were external proxy/browser messages, not site JavaScript failures. Functional interaction on the translated illustrations page still passed.

## 13. Remaining Risks

- Google Translate is an external proxy and can mutate DOM differently over time.
- Social/SEO metadata remains production-domain based; this is intentional.
- The older translation CSS in `styles.css` remains in place. This phase hardens with `css/language-layout.css` rather than rewriting the full CSS architecture.

## 14. Exact Git Status

Pre-fix-commit status:

```text
## phase-13-google-translate-proxy-hardening-live
 M css/language-layout.css
 M script.js
?? CALDERA_THRONE_PHASE_13_GOOGLE_TRANSLATE_PROXY_HARDENING_LIVE_REPORT_2026-05-26.md
?? translation-google-proxy-hardening-screenshots/
```

Post-deployment status is recorded in the final response after the documentation update commit.

## 15. Whether Live Deployment Was Performed

Yes.

The fix was merged into local `main` with a fast-forward merge and pushed to GitHub `origin/main`.

Commands performed:

- `git switch main`
- `git pull --ff-only origin main`
- `git merge --ff-only phase-13-google-translate-proxy-hardening-live`
- `git push origin main`

No force push was used. No `master` push was performed. No DNS or Cloudflare production settings were changed.

## 16. Production Deployment Details

Production code commit:

`7d6d7debb85583ed1b407303c622fc787d603d51 Harden Google Translate proxy layout and illustration controls`

GitHub production branch:

`main`

Production push result:

`origin/main` advanced from `646a2fa040f92015d81ee7103edc505aaff78100` to `7d6d7debb85583ed1b407303c622fc787d603d51`.

Cloudflare production deployment confirmation:

- The live production domain began serving the updated `script.js` and `css/language-layout.css` content after propagation.
- Live response headers confirmed the site is served through Cloudflare.
- Dashboard-level visual confirmation inside Cloudflare Workers & Pages was not performed from this environment. No Cloudflare settings were changed.

## 17. Post-Live Verification Results

Production URLs tested:

- `https://thecalderathrone.com/`
- `https://thecalderathrone.com/novels`
- `https://thecalderathrone.com/characters`
- `https://thecalderathrone.com/illustrations`
- `https://thecalderathrone.com/adaptation`
- `https://thecalderathrone.com/author`
- `https://thecalderathrone.com/rights`
- `https://thecalderathrone.com/sitemap.xml`
- `https://thecalderathrone.com/robots.txt`

Simulated production translation URLs tested:

- Arabic: `/novels?_x_tr_tl=ar`, `/characters?_x_tr_tl=ar`, `/adaptation?_x_tr_tl=ar`, `/rights?_x_tr_tl=ar`, `/illustrations?_x_tr_tl=ar`
- French: `/adaptation?_x_tr_tl=fr`, `/rights?_x_tr_tl=fr`, `/illustrations?_x_tr_tl=fr`
- Chinese: `/adaptation?_x_tr_tl=zh-CN`, `/rights?_x_tr_tl=zh-CN`

Actual Google Translate production proxy URLs tested:

- Arabic adaptation: passed
- Arabic illustrations: passed
- French adaptation: passed
- French illustrations: passed

Post-live validation findings:

- English pages loaded successfully.
- Arabic simulated and actual proxy pages used RTL direction and right-aligned readable body text.
- French and Chinese simulated pages used LTR direction and left-aligned readable body text.
- Actual Google Translate French pages used LTR direction and left-aligned readable body text.
- Header/navigation remained contained.
- Rights/contact form alignment remained readable.
- No horizontal overflow was detected in tested pages.
- Sitemap now contains only extensionless canonical production URLs and includes `characters`.
- Robots points to `https://thecalderathrone.com/sitemap.xml`.
- No live `.html` sitemap regression was detected.

Illustrations post-live validation:

- English, Arabic simulated, French simulated, actual Google Translate Arabic, and actual Google Translate French all exposed four selectable books.
- Visible Book 1 opened with `47` pages.
- Visible Book 2 opened with `34` pages.
- Visible Book 3 opened with `36` pages.
- Visible Book 4 opened with `11` pages.
- Next, Previous, First, Last, and Return controls worked in the live tested modes.
- Open-book images loaded.
- No viewer freeze was detected.

Remaining caution:

Google Translate remains an external proxy and can change DOM mutation behavior over time. The current production implementation is data-attribute driven and protected against the observed proxy behavior.
