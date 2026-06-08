# Caldera Translation Glossary Summary

Date: 2026-06-08

## Protected Library Source

No standalone saved glossary existed before this pass. The existing source was the protected-name and Arabic repair logic in `script.js`. A standalone glossary was created at `docs/translation/caldera_protected_glossary.md`, with a machine-readable companion at `data/translation/protected-names.json`.

## Author Handling

- Mustafa EL Ahwal is preserved for LTR languages.
- Arabic author page/footer use the existing approved Arabic visible form: مصطفى محمد الأحول.
- The required Arabic home phrase is: مصطفى الأحول يقدم.
- German home phrase is: Mustafa EL Ahwal präsentiert.

## Title Handling

The Caldera Throne and all visible book titles are intentionally kept in English. The legacy Arabic title substitution was disabled for the controlled translation path.

## Terms Kept In English

Book titles, character names, place names, faction/world terms, and the series title are kept in English unless already represented by an approved Arabic author-name form.

## Controlled Languages

English source plus Arabic, French, Spanish, German, Italian, Portuguese, Turkish, Japanese, Chinese, and Hindi are represented in `data/translation/site-translations.js`.
