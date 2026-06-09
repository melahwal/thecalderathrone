# Caldera Language Switcher Visibility Fix QA

Date: 2026-06-09 16:49:49 +03:00
Branch: main
Repository: C:\Users\DELL\Documents\GitHub\thecalderathrone

## Scope

Targeted website bug fix only. No APK was produced. No xVami or Everest files were touched.

## Files Changed

- index.html
- novels.html
- characters.html
- illustrations.html
- adaptation.html
- author.html
- rights.html
- script.js
- css/language-layout.css
- data/translation/site-translations.js

## Root Cause

- German home pages hit a script exception because a German-only text-protection condition called `isHomePage()`, which was scoped inside the visitor counter block and not available to the language repair code.
- Older translated-page CSS narrowed the translated header shell and allowed the language control to shrink, so long translated labels could crowd or hide the selector.
- Older translated-home selectors had higher specificity than the final stability layer, so translated home title sizing could still look smaller than English.

## Fix Summary

- Added a language-module home-page helper and mounted the language switcher before nonessential text repair work runs.
- Kept the header full width for translated states and protected the language switcher with non-shrinking flex sizing.
- Shortened only navigation/control labels where needed for compact translated headers.
- Preserved native `?lang=` routing and updated internal links with the active language.
- Added higher-specificity home-title overrides so translated home pages keep the same frame and title scale as English without zoom or transform scaling.
- Added targeted RTL rules for Arabic body/intro text and kept Arabic page titles right aligned.

## Local Validation

Local server used: http://127.0.0.1:8066/

Checks passed:

- Visible languages checked on home at 1366px and 390px: en, ar, de, fr, it, pt, es, tr.
- Full width sweep for en, ar, de: 1440, 1366, 1280, 1024, 820, 430, 412, 390.
- Targeted pages checked at 430, 412, 390, and 1366: adaptation ar, novels ar, author ar, rights ar, characters de, rights de.
- German and Arabic menu flows both returned to English through the visible language menu.
- No horizontal overflow was detected in the local checks.
- Body/html transform remained `none`; body zoom remained `1`.
- Arabic title alignment stayed RTL/right; Arabic body, intro, and direct inquiry text used RTL justified alignment with last line right.

## Checks Run

- `node --check script.js`
- `node --check data\translation\site-translations.js`
- `python tools\site_audit_check.py`
- `git diff --check`

The Windows git line-ending warnings were informational only.

## Deployment

Deployment method detected before commit: static site with no package manifest or deployment config in the repository. README identifies this as a static HTML/CSS/JavaScript site; remote is `origin https://github.com/melahwal/thecalderathrone.git`. Live activation is expected from pushing the committed branch.

Post-push public URL validation is recorded in the final operator report for this task.

## Evidence

Evidence folder: evidence/language-switcher-visibility-fix

