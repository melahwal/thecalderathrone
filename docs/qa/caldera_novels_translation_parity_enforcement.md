# Caldera Novels Translation Parity Enforcement

Date/time: 2026-06-09 23:26:17 +03:00
Branch: main
Commit before work: ab2295b

## Scope

- Enforced full novels-page translation parity for every currently exposed native language: `ar`, `fr`, `es`, `de`, `it`, `pt`, `tr`, `ja`, `zh-cn`, and `hi`.
- Preserved the existing website layout, header, footer, images, colors, typography, and artwork.
- Did not add Google Translate, translate.goog, APK output, or runtime translation widgets.

## Files Changed

- `data/translation/site-translations.js`
- `tools/translation_integrity_check.js`
- `adaptation.html`
- `author.html`
- `characters.html`
- `illustrations.html`
- `index.html`
- `novels.html`
- `rights.html`
- `docs/qa/caldera_novels_translation_parity_enforcement.md`
- `evidence/novels-translation-parity-enforcement/*`

## Arabic Decisions

Visible Arabic series title:

`مملكة فوهة البركان`

Arabic book-title glossary:

- `THE STILL AND THE BURNING` -> `السكون والاحتراق`
- `THE EMPIRE OF LEDGERS` -> `إمبراطورية الدفاتر`
- `WHAT THE MOUNTAIN KEPT` -> `ما احتفظ به الجبل`
- `THE IMPERIAL CAPITAL` -> `العاصمة الإمبراطورية`

Arabic name cleanup was validated for the requested names, including Marcus, Adrian, Greger, Tomas, King Aurelius, Helena, Livia, Varyn, Ashbourne, Rhia, Rorik, Marya, Maryan, Mai, Darya, Kaito, Akira, Mehrakan, Azadeh, Arvand, Babak, Jian, Shen, Greyhook, Mor Vallas, Tyrellos, Varkans, Arash, Giv, Varric, and Elyanna.

## Non-Arabic Book Titles

- French: `Le Silence et l’Incendie`, `L’Empire des registres`, `Ce que la montagne a gardé`
- Spanish: `La Quietud y el Ardor`, `El Imperio de los Registros`, `Lo que guardó la montaña`
- German: `Die Stille und das Brennen`, `Das Reich der Register`, `Was der Berg bewahrte`
- Italian: `La quiete e l’incendio`, `L’impero dei registri`, `Ciò che la montagna custodiva`
- Portuguese: `A Quietude e o Ardor`, `O Império dos Registros`, `O que a montanha guardou`
- Turkish: `Sessizlik ve Yanış`, `Defterlerin İmparatorluğu`, `Dağın Sakladığı`

## Paragraph Parity Method

`tools/translation_integrity_check.js` now extracts the English source directly from `novels.html` and asserts the translated novels data matches the English source structure:

- Book 1: 19 visible synopsis paragraphs
- Book 2: 31 visible synopsis paragraphs
- Book 3: 39 visible synopsis paragraphs

The checker also verifies word-count values, rights/enquiries labels, alt-label coverage, page title and intro selectors, language-switcher coverage, Arabic title/name cleanup, placeholder absence, and no exact English paragraph fallback.

Rendered horizontal overflow is validated with browser checks, not the static checker.

## Local Validation

Commands run:

- `node --check data/translation/site-translations.js`
- `node --check tools/translation_integrity_check.js`
- `node tools/translation_integrity_check.js`
- `python tools/site_audit_check.py`
- `git diff --check`

Local browser URLs checked:

- `http://127.0.0.1:8065/novels.html`
- `http://127.0.0.1:8065/novels.html?lang=ar`
- `http://127.0.0.1:8065/novels.html?lang=de`
- `http://127.0.0.1:8065/novels.html?lang=fr`
- `http://127.0.0.1:8065/novels.html?lang=es`
- `http://127.0.0.1:8065/novels.html?lang=pt`
- `http://127.0.0.1:8065/novels.html?lang=it`
- `http://127.0.0.1:8065/novels.html?lang=tr`

Mobile widths checked: 390px, 412px, 430px.
Desktop sanity width checked: 1366px.

## Limitations

Embedded book-cover artwork text can remain English because it is image artwork. Visible HTML titles, book text, word-count lines, rights/enquiries lines, page intro/title text, and runtime replacement data were updated.

Final commit hash, push result, and live validation are generated after this QA file is committed and are reported in the final deployment response.
