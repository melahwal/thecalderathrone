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

Post-live Google Translate checks must still be repeated after production deployment because Google Translate can cache or vary proxy output by URL.

## 13. Remaining Risks

- Google Translate is an external proxy and can mutate DOM differently over time.
- Social/SEO metadata remains production-domain based; this is intentional.
- The older translation CSS in `styles.css` remains in place. This phase hardens with `css/language-layout.css` rather than rewriting the full CSS architecture.

## 14. Exact Git Status

Pre-commit status:

```text
## phase-13-google-translate-proxy-hardening-live
 M css/language-layout.css
 M script.js
?? CALDERA_THRONE_PHASE_13_GOOGLE_TRANSLATE_PROXY_HARDENING_LIVE_REPORT_2026-05-26.md
?? translation-google-proxy-hardening-screenshots/
```

## 15. Whether Live Deployment Was Performed

Pending at the time this report was first created. This section must be updated after the production push and Cloudflare deployment verification.

## 16. Production Deployment Details

Pending at the time this report was first created.

## 17. Post-Live Verification Results

Pending at the time this report was first created.
