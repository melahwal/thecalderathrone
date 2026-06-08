# Caldera Full Translation Review

Date/time: 2026-06-08T23:26:42+03:00

Branch: main

Latest commit before work: be047cd

## Website Structure Detected

The project is a static HTML/CSS/JavaScript website with no package manifest or build step. Active public pages were confirmed from README.md, sitemap.xml, navigation, and tools/site_audit_check.py:

- index.html
- novels.html
- characters.html
- illustrations.html
- adaptation.html
- author.html
- rights.html

Legacy pages and SEO/topic folders were left unchanged.

## Supported Languages Detected

The site supports English, Arabic, French, Spanish, German, Italian, Portuguese, Turkish, Japanese, Chinese, and Hindi.

## Translation System

The previous non-English flow routed language choices to Google Translate. This pass adds a local controlled translation layer:

- data/translation/site-translations.js
- data/translation/protected-names.json

Language links now stay on the site using `?lang=LANG`. The existing language button, header, visual identity, layout, images, cards, and buttons were not redesigned.

## Protected Glossary

No standalone saved glossary existed before this work. The source protected-name library was the in-code `protectedTerms` and Arabic repair logic in script.js. A standalone protected glossary was created:

- docs/translation/caldera_protected_glossary.md
- docs/translation/caldera_translation_glossary_summary.md

Handling:

- Mustafa EL Ahwal preserved in LTR languages.
- Arabic author visible form follows existing site note: مصطفى محمد الأحول.
- Required Arabic home phrase: مصطفى الأحول يقدم.
- Required German home phrase: Mustafa EL Ahwal präsentiert.
- The Caldera Throne stays in English.
- Book titles, character names, place names, factions, and worldbuilding terms stay protected.

## Pages Translated

Controlled data covers all seven active public pages for every supported non-English language:

- Home
- Novels
- Characters
- Illustrations
- Adaptation
- Author
- Rights

The Novels page uses controlled localized synopsis panels inside the existing book-panel structure, preserving the covers, map figures, buttons, and protected titles.

## Arabic RTL Review

Result: PASS

- html/body switch to `dir="rtl"` for Arabic.
- Arabic paragraphs and intro copy render with RTL direction, justified alignment, and `text-align-last: right`.
- Arabic headings remain RTL and right aligned, except intentionally centered home hero/title controls.
- Header shell remains stable.
- No horizontal overflow was found at 390px, 412px, or 430px on Arabic Novels, Adaptation, Author, or Rights.

## German Known-Issue Review

Result: PASS

- Home eyebrow renders: Mustafa EL Ahwal präsentiert.
- No “Geschenke” or gift-meaning wording was introduced.
- German adaptation copy now uses “Bildschirmrechte” instead of English “Screen Rights.”

## Fallback Detection

Result: PASS with cognate warnings

No Google Translate links remain in localized language choices. Raw data scans can flag internal selector keys and true cognates such as French “adaptation,” “contact,” and “illustrations”; these are not visible fallback failures.

## SEO / Metadata

Runtime controlled translations update:

- document title
- meta description
- og:title
- og:description
- og:locale
- twitter:title
- twitter:description
- parseable JSON-LD name/description/inLanguage

sitemap.xml and hreflang were not expanded because the project does not have real per-language canonical URLs. Localized views use `?lang=LANG`.

## Validation

Local preview:

- Requested 8065 was occupied.
- Used http://127.0.0.1:8066/

Checks run:

- JavaScript syntax check for script.js
- JavaScript syntax check for book-illustrations.js
- JavaScript syntax check for data/translation/site-translations.js
- Browser checks for English, Arabic, German, and Home/Novels in all other supported languages
- Arabic mobile width checks at 390px, 412px, and 430px
- `python tools/site_audit_check.py`

Static audit result: PASS

## Known Limitations

This is a controlled localization pass implemented in site data and runtime DOM application. It should receive final human literary review by native speakers before public launch, especially for Japanese, Chinese, Hindi, and Turkish nuance.

The project still has extensionless live routing while local static preview uses `.html` files. The translation URLs intentionally keep local/static compatibility by using the current active page plus `?lang=LANG`.
