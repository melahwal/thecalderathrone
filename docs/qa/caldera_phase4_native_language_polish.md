# Caldera Phase 4 Native Language Polish QA

Date/time: 2026-06-09, Asia/Qatar

## Files changed

- `script.js`
- `data/translation/site-translations.js`
- `data/translation/protected-names.json`
- `index.html`
- `novels.html`
- `characters.html`
- `author.html`
- `rights.html`
- `adaptation.html`
- `illustrations.html`

## Language persistence fix

- `?lang=` is now the primary language source.
- `localStorage` key `caldera:selected-language` is used only when no `?lang=` exists.
- The page applies `document.documentElement.lang` and `document.documentElement.dir` before controlled translations run.
- Internal page links are rewritten to preserve the selected language. Local static preview uses `.html` URLs; public routes remain extensionless.
- The language menu stores the chosen language before navigation, so English can return to clean no-query URLs without falling back to a previous Arabic selection.
- Google Translate entry URLs, cookies, and proxy target-language parameters are no longer used to decide the active language.

## Arabic Home centering result

- Arabic Home hero center delta was `0` at 390px, 412px, and 430px.
- Hero presentation text remains centered only on Arabic Home.
- Long-form Arabic page prose remains RTL and justified/right aligned.

## Body bold cleanup result

- Arabic body/prose checks returned `font-weight: 400` on novels, characters, adaptation, author, and rights paragraphs.
- Headings and character names remain bold and right aligned.

## Arabic character-name result

- Arabic Characters page rendered visible character headings in Arabic.
- The Varyn card now displays `فارين` per the requested map.
- No visible Latin character names were found in the checked character headings.

## Placeholder cleanup result

- No bracketed placeholder tokens, `TODO`, `TBD`, `undefined`, or `null` placeholder text was found in visible Arabic validation.
- Source scan found only code-level `null` usage and the normal Spanish/Portuguese words `Todos/Todo`, not placeholder text.

## Rights/Contact cleanup result

- Arabic labels render as `الاسم`, `البريد الإلكتروني`, `الشركة أو الجهة`, `نوع الاستفسار`, and `الرسالة`.
- Arabic options render cleanly, including `اختر نوع الاستفسار`, `الوكلاء الأدبيون`, `النشر`, `الاقتباس التلفزيوني أو السينمائي`, `الرسوم والتطوير البصري`, `التواصل العام`, and `استفسار آخر`.
- Send button renders as `إرسال`.

## Local validation results

- Port 8065 was serving xVami, so Caldera was validated on the active local Caldera preview at `http://127.0.0.1:8066/`.
- Checked Arabic Home, Characters, Novels, Author, Rights, and Adaptation.
- Checked French, Italian, Portuguese, and English Home routes.
- Checked viewport widths 1440, 1366, 1024, 430, 412, and 390 where applicable.
- No positive horizontal overflow was reported at the checked widths.
- `tools/site_audit_check.py` passed.
- `node --check script.js` passed.
- `node --check data/translation/site-translations.js` passed.
- `git diff --check` passed.

## Public deployment result

- Deployment method detected: push to `origin/main`.
- Public activation and live-domain validation are performed after this committed QA file is pushed.

## Known limitations

- Python `http.server` does not provide the production extensionless rewrite, so subpage local checks use `.html` paths. The pushed site is checked on extensionless public URLs.
