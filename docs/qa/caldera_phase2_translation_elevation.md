# Caldera Phase 2 Translation Elevation QA

Date/time: 2026-06-09 00:54:33 +03:00

Branch: `main`

Latest commit before work: `e99ddd2c87f7456a71c9a331d40fe7ffb4098c6a`

Project path: `C:\Users\DELL\Documents\GitHub\thecalderathrone`

## Active Site Structure Detected

Active public pages are the seven pages listed in `README.md` and `sitemap.xml`:

- `/` -> `index.html`
- `/novels` -> `novels.html`
- `/characters` -> `characters.html`
- `/illustrations` -> `illustrations.html`
- `/adaptation` -> `adaptation.html`
- `/author` -> `author.html`
- `/rights` -> `rights.html`

Legacy pages and topic/SEO folders were not edited except for active shared assets referenced by the public pages.

## Supported Languages Detected

English, Arabic, French, Spanish, German, Italian, Portuguese, Turkish, Japanese, Chinese, and Hindi are represented in `data/translation/site-translations.js`.

## Files Changed

- Active HTML cache-busting references for the seven public pages.
- `css/language-layout.css`
- `script.js`
- `data/translation/site-translations.js`
- `data/translation/protected-names.json`
- `docs/translation/caldera_protected_glossary.md`
- `docs/translation/caldera_translation_glossary_summary.md`
- `docs/translation/caldera_phase2_literary_glossary.md`
- This QA report and the evidence files under `evidence/phase2-translation-elevation/`

## Protected Glossary Source

The existing glossary was used and updated rather than overwritten. The machine-readable glossary now includes an `arabicTransliteration` table. The series title and visible book titles remain in English by current brand decision.

## Arabic Transliteration Decisions

Arabic narrative prose now uses consistent Arabic script for recurring names where readability benefits from it, including أدريان، ماركوس، ماي، إليانا، أوريليا، مور فالاس، غريهوك، تيريلوس، كايشو، مهركان، ساركاث، أرفاند، بابك، and فاريك. Character headings remain protected English headings.

## Arabic Landing Alignment

Arabic Home was validated at desktop plus 390px, 412px, and 430px widths. The hero title area, eyebrow, subtitle, tagline, and attached intro frame are centered with no horizontal overflow. Non-home Arabic prose remains RTL reading text.

## Translation Problems Fixed

- Arabic novel summaries no longer leave recurring Latin names jammed into Arabic grammar.
- Arabic character descriptions were completed for all active character cards.
- Arabic adaptation wording now uses ساركاث in prose.
- Arabic rights/contact labels now use الشركة أو الجهة and إرسال.
- German Home now renders `Mustafa El Ahwal präsentiert`; no `Geschenke` wording is visible.

## Validation

- `node --check data/translation/site-translations.js`: passed with bundled Node runtime.
- `node --check script.js`: passed with bundled Node runtime.
- `node --check book-illustrations.js`: passed with bundled Node runtime.
- `python tools/site_audit_check.py`: passed.
- Browser validation used local preview `http://127.0.0.1:8066/`.

## Pages Checked

- English: Home, Novels, Characters, Illustrations, Adaptation, Author, Rights.
- Arabic: Home, Novels, Characters, Illustrations, Adaptation, Author, Rights.
- German: Home, Novels, Author, Rights.
- Other language spot checks: French, Spanish, Turkish, Italian, Portuguese, Japanese, Chinese, Hindi Home.

## Known Limitations

- This pass elevated Arabic as the priority and fixed obvious German and other-language issues; it is not a full human literary review of every long paragraph in every non-Arabic language.
- Final publication should still include a human literary review by native speakers before major launch or rights outreach.
- No screenshots were saved because the rendered browser checks directly recorded alignment, overflow, labels, and phrases.

## Evidence

Evidence folder: `evidence/phase2-translation-elevation/`
