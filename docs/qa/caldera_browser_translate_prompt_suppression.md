# Caldera Browser Translate Prompt Suppression QA

Date: 2026-06-09 19:31:29 +03:00
Branch: main
Repository: C:\Users\DELL\Documents\GitHub\thecalderathrone

## Reason For Fix

The Caldera site uses native `?lang=` language switching. Browser/Google automatic translation prompts are not needed and can confuse users after they switch to German, Arabic, French, Portuguese, or other native site languages.

## Files Changed

- index.html
- novels.html
- characters.html
- illustrations.html
- adaptation.html
- author.html
- rights.html
- script.js

## Implementation

- Added `<meta name="google" content="notranslate">` to each active public page head.
- Added `<meta name="googlebot" content="notranslate">` to each active public page head.
- Added `class="notranslate"` and `translate="no"` to the root `<html>` element on each active public page.
- Updated `script.js` so runtime language switching preserves `html.notranslate`, `translate="no"`, and body `translate="no"` while still updating `document.documentElement.lang` and `document.documentElement.dir`.
- Adjusted internal text-repair skip logic so the root `html.notranslate` signal does not cause the native translation repair code to skip the whole document.

## Validation

Local server used: http://127.0.0.1:8066/

Checked:

- /index.html
- /index.html?lang=de
- /index.html?lang=ar
- /index.html?lang=fr
- /index.html?lang=pt
- /novels.html?lang=ar
- /characters.html?lang=ar
- /rights.html?lang=ar

Results:

- Native language switching still works.
- Arabic remains RTL.
- German, French, and Portuguese render with native language state.
- Language button remains visible.
- German can switch back to English through the menu.
- No horizontal overflow detected in the checked mobile viewport.
- No layout zoom, transform scaling, header change, footer change, hero change, or translate.goog URL was introduced.
- HTML head contains the notranslate meta tags.
- The root html element keeps `notranslate` and `translate="no"` after language switching.

## Browser UI Note

Chrome translation prompts are browser UI, not page DOM. The site-side suppression signals are implemented. If a prompt still appears for a user, it may be caused by Chrome profile settings, extensions, or cached browser behavior rather than missing site metadata.

## Deployment

Deployment method detected before commit: static site pushed to `origin/main`. Public validation is reported in the task final response after push.

