# The Caldera Throne - Translation, RTL, and LTR Audit

Date: 2026-05-25  
Audit type: read-only.

## Summary

Translation readiness score: 46/100.  
RTL/LTR correctness score: 52/100.

The site has made a serious attempt to support Arabic. It protects important names, has Arabic localized strings in JavaScript, and includes many RTL CSS rules. However, the implementation is fragile for a professional site because English remains the only true HTML source, Arabic depends heavily on client-side behavior, and metadata/hreflang are not multilingual.

## Required Standard vs Current State

| Requirement | Current state | Result |
|---|---|---|
| Arabic should use `dir="rtl"` | Some runtime spans/classes use RTL; base HTML remains `lang="en"` | Partial |
| Arabic paragraphs align right | CSS attempts this via translated classes and `!important` | Partial, fragile |
| English should use `dir="ltr"` | Base pages are English and LTR | Pass |
| Arabic should not look like English forced into LTR boxes | Several special RTL layers attempt to fix this | Partial |
| Language selector on all pages | Created by shared JS, likely site-wide | Partial because JS-dependent |
| Metadata translates | Not present as static translated metadata | Fail |
| `hreflang` exists | 0 found | Fail |
| Future languages easy to add | No; logic is embedded in JS/CSS | Fail |

## Findings

Finding: There are no true Arabic pages.  
Location: all root HTML pages.  
Severity: High  
Category: Internationalization  
Why it matters: Professional Arabic SEO, accessibility, and layout QA require actual Arabic HTML documents or generated language routes.  
Evidence: root pages use `<html lang="en">`; no `/ar/` pages or `hreflang` tags found.  
Recommended fix: Generate static Arabic pages with `lang="ar"` and `dir="rtl"`.  
Template impact: Critical.  
Priority: Phase 3.

Finding: Translation depends heavily on JavaScript DOM rewriting.  
Location: `script.js`.  
Severity: High  
Category: Translation Architecture  
Why it matters: DOM rewriting is fragile, hard to test, and difficult to scale beyond a small page set.  
Evidence: `script.js` contains Arabic text replacement functions, protected-name markup, Google Translate proxy detection, and `innerHTML` updates.  
Recommended fix: Move copy to `translations/en.json` and `translations/ar.json` or page frontmatter.  
Template impact: Critical.  
Priority: Phase 3/7.

Finding: No multilingual metadata or `hreflang`.  
Location: page `<head>` blocks.  
Severity: High  
Category: Multilingual SEO  
Why it matters: Arabic users and search engines will not receive first-class titles, descriptions, canonical alternates, or social previews.  
Evidence: no `hreflang`; page titles/descriptions are English.  
Recommended fix: Generate language-specific head metadata.  
Template impact: Critical.  
Priority: Phase 3/4.

Finding: CSS RTL support relies on broad override layers.  
Location: `styles.css`.  
Severity: Medium  
Category: RTL Layout  
Why it matters: Many broad selectors and `!important` rules are difficult to reason about and can regress when new components are added.  
Evidence: many `translated-rtl`, `lang-ar`, `is-google-translated`, `direction: rtl !important`, and alignment override blocks.  
Recommended fix: Use CSS logical properties (`margin-inline-start`, `text-align: start`, `padding-inline`) and component-level RTL states.  
Template impact: High.  
Priority: Phase 3.

Finding: Arabic copy is not governed as editorial content.  
Location: `script.js`.  
Severity: Medium  
Category: Content Governance  
Why it matters: Arabic should be reviewed, versioned, and updated like primary content, not hidden in behavior code.  
Evidence: Arabic strings for navigation, contact form, adaptation, and author copy are embedded in JS.  
Recommended fix: Move Arabic content into language files with review notes.  
Template impact: High.  
Priority: Phase 3.

Finding: Mixed Arabic/English protected names are handled manually.  
Location: `script.js`, HTML spans with `notranslate`.  
Severity: Medium  
Category: Bidirectional Text  
Why it matters: Names, titles, and numbers inside Arabic text need predictable bidi behavior.  
Evidence: protected inline spans include explicit `lang`/`dir` in generated markup.  
Recommended fix: Keep this concept, but move it into a reusable `LocalizedTerm` component or shortcode.  
Template impact: High.  
Priority: Phase 7.

Finding: Arabic image captions and alt text are not first-class.  
Location: image-heavy pages and JS galleries.  
Severity: Medium  
Category: Accessibility / Translation  
Why it matters: Arabic users and screen readers need translated captions and meaningful alt text.  
Evidence: image alt text in HTML is English; gallery data is JS-based.  
Recommended fix: Store alt/caption fields per language in media manifest.  
Template impact: High.  
Priority: Phase 3/6.

## Arabic Standard Recommendation

For a professional future version:

- `/en/` pages should use `<html lang="en" dir="ltr">`.
- `/ar/` pages should use `<html lang="ar" dir="rtl">`.
- Paragraphs should use `text-align: start`, not hardcoded left/right where avoidable.
- Cards should use logical ordering when content is primarily text.
- Visual galleries can preserve visual order if intentional.
- Names and titles should use protected inline terms with explicit `lang` and `dir`.
- Numbers in Arabic paragraphs should be tested for bidi flow.
- Arabic metadata, Open Graph, Twitter card, and schema should be translated or localized.
- `hreflang` should connect Arabic and English equivalents.

## Future Translation Data Model

Recommended files:

```text
content/
  translations/
    en.json
    ar.json
  pages/
    home.en.md
    home.ar.md
    author.en.md
    author.ar.md
  books.json
  characters.json
  galleries.json
```

Recommended fields per page:

```json
{
  "slug": "adaptation",
  "lang": "ar",
  "dir": "rtl",
  "title": "...",
  "metaDescription": "...",
  "ogTitle": "...",
  "ogDescription": "...",
  "sections": []
}
```

## Testing Requirements

Before any RTL fix is considered complete, test:

- English desktop and mobile.
- Arabic desktop and mobile.
- Navigation open/close in Arabic.
- Language switcher position.
- Rights form labels and validation in Arabic.
- Long Arabic paragraphs inside cards.
- Mixed Arabic/English book titles.
- Numbers and book order labels.
- Gallery captions and buttons.
- Browser zoom at 125% and 150%.

Final verdict: Arabic support is ambitious but not professionally architected yet. It should be converted from runtime patching into first-class language content before this site becomes a template.

