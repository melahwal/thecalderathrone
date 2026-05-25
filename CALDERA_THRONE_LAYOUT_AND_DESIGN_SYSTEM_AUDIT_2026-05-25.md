# The Caldera Throne - Layout and Design System Audit

Date: 2026-05-25  
Audit type: read-only.

## Summary

Layout consistency score: 62/100.  
Design system maturity score: 50/100.

The website has a strong visual identity: dark cinematic background, gold framing, serif/display typography, and premium fantasy tone. However, it does not yet have a mature design system. It has some variables at the top of `styles.css`, but many visual decisions are embedded in page-specific CSS, inline styles, and fix layers.

## Current Token Foundation

Existing `:root` variables include:

- Colors: `--obsidian`, `--black`, `--charcoal`, `--ash`, `--smoke`, `--gold`, `--gold-frame`, `--bright-gold`, `--bronze`, `--ember`, `--line`, `--panel`.
- Fonts: `--serif`, `--display`, `--sans`.
- Layout: `--header-height`, `--page-edge`, `--page-top-gap`, `--content-rail`.

This is a useful start, but it is not enough for template reuse.

## Findings

Finding: Design tokens are incomplete.  
Location: `styles.css` `:root`.  
Severity: Medium  
Category: Design System  
Why it matters: A reusable template needs named tokens for spacing, type scale, radius, borders, shadows, width, z-index, and transitions.  
Evidence: Existing tokens cover only basic color/font/layout values. Many spacing and component values are hardcoded throughout CSS.  
Recommended fix: Define full token families before refactoring components.  
Template impact: High.  
Priority: Phase 2/7.

Finding: Page-specific styling is mixed into global CSS.  
Location: `styles.css`.  
Severity: Medium  
Category: Maintainability  
Why it matters: Future sites will inherit unrelated page rules and may break when a single component changes.  
Evidence: `styles.css` includes global base styles, home page, book page, character page, translation, mobile, gallery, and overrides in one file.  
Recommended fix: Split later into tokens, base, layout, components, utilities, and page-specific modules.  
Template impact: High.  
Priority: Phase 7.

Finding: Additional fix stylesheets indicate accumulated layout patches.  
Location: `layout-fix.css`, `book-mobile-fix.css`.  
Severity: Medium  
Category: Layout Standardization  
Why it matters: Fix layers make it difficult to know which style is authoritative.  
Evidence: `layout-fix.css` is linked on pages; `book-mobile-fix.css` exists in root and contains many `!important` mobile rules.  
Recommended fix: Audit usage, merge valid rules into the component system, archive stale fixes later.  
Template impact: High.  
Priority: Phase 2.

Finding: Inline style blocks exist on content pages.  
Location: `author.html`, `characters.html`, `novels.html`.  
Severity: Medium  
Category: Design System  
Why it matters: Inline page styles prevent reusable component governance.  
Evidence: inventory detected inline style blocks on these pages.  
Recommended fix: Move into named component/page modules during later refactor.  
Template impact: High.  
Priority: Phase 2/7.

Finding: Gold frames and cards need formal sizing rules.  
Location: site-wide page components.  
Severity: Medium  
Category: Layout Consistency  
Why it matters: The gold-frame look is a core visual device; inconsistent thickness, padding, and glow weaken polish.  
Evidence: CSS contains many border, box-shadow, and frame-like styles rather than one standard frame component.  
Recommended fix: Define frame variants: `frame-thin`, `frame-panel`, `frame-hero`, `frame-media`, `frame-card`.  
Template impact: High.  
Priority: Phase 2.

Finding: Typography scale is visually strong but not standardized enough.  
Location: `styles.css`.  
Severity: Medium  
Category: Typography  
Why it matters: A template must avoid page-by-page font-size tuning.  
Evidence: Many `clamp(...)` values and page-specific text classes exist.  
Recommended fix: Define type tokens and component-specific type roles.  
Template impact: High.  
Priority: Phase 2.

Finding: Responsive behavior is patched rather than governed.  
Location: `styles.css`, `book-mobile-fix.css`.  
Severity: Medium  
Category: Responsive Layout  
Why it matters: Future pages need predictable breakpoints for desktop, laptop, tablet, and mobile.  
Evidence: Many media queries and emergency mobile overrides exist, including 430px and 380px special cases.  
Recommended fix: Define breakpoint standards and test each component against them.  
Template impact: High.  
Priority: Phase 2/8.

## Recommended Design Tokens

```css
:root {
  --color-bg: #030302;
  --color-bg-elevated: #070605;
  --color-panel: rgba(12, 11, 10, 0.88);
  --color-panel-strong: rgba(3, 3, 2, 0.94);
  --color-gold: #d8b766;
  --color-gold-soft: rgba(216, 183, 102, 0.32);
  --color-gold-bright: #f0d488;
  --color-bronze: #8b5c2f;
  --color-ember: #b64b25;
  --color-text-main: #eee3d2;
  --color-text-muted: #c0b7aa;
  --color-line: rgba(216, 183, 102, 0.32);

  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 20px;
  --space-lg: 32px;
  --space-xl: 56px;
  --space-2xl: 88px;
  --space-section: clamp(76px, 10vw, 128px);

  --font-display: "Cinzel", Georgia, serif;
  --font-serif: "Cormorant Garamond", Georgia, serif;
  --font-sans: "Inter", Arial, sans-serif;
  --text-sm: 0.875rem;
  --text-md: 1rem;
  --text-lg: 1.25rem;
  --text-xl: 1.6rem;
  --text-page-title: clamp(2.4rem, 6vw, 5rem);

  --max-page-width: 1180px;
  --max-reading-width: 780px;
  --max-wide-width: 1500px;
  --page-gutter: clamp(18px, 4vw, 56px);

  --card-radius: 8px;
  --panel-radius: 8px;
  --pill-radius: 999px;
  --frame-border-width: 1px;
  --shadow-panel: 0 18px 60px rgba(0, 0, 0, 0.35);
  --shadow-gold-soft: 0 0 26px rgba(216, 183, 102, 0.24);
  --z-header: 20;
  --z-overlay: 40;
  --z-modal: 60;
  --transition-base: 180ms ease;
}
```

## Recommended Layout Standards

| Component | Recommended standard |
|---|---|
| Full-width section | `padding-block: var(--space-section)`, `padding-inline: var(--page-gutter)` |
| Reading section | max width `780px`, left aligned for English, right aligned for Arabic |
| Main content rail | max width `1180px` |
| Wide gallery rail | max width `1500px` |
| Two-column section | grid `minmax(0, 1fr) minmax(320px, 0.8fr)`, gap `48px`, collapse below `900px` |
| Three-card grid | `repeat(3, minmax(0, 1fr))`, gap `24px`, collapse to 2 then 1 |
| Four-card grid | `repeat(4, minmax(0, 1fr))`, gap `20px`, use only above `1200px` |
| Book cover frame | fixed aspect ratio `2 / 3`, max width `320px` |
| Map frame | aspect ratio `16 / 9` or data-defined image ratio |
| Text panel | max width `780px`, padding `32-48px`, border `1px` gold soft |
| CTA box | max width `860px`, centered, one primary action |
| Gallery card | fixed media aspect ratio, caption outside image, lazy-loaded thumbnail |
| Character card | fixed image ratio, equal-height text area, data-driven role/faction |
| Rights/contact panel | max width `900px`, form/privacy status visibly grouped |

## Breakpoint Standards

| Range | Use |
|---|---|
| `>=1440px` | Large desktop, allow wide galleries and four-card rows. |
| `1200-1439px` | Standard desktop, max page rail. |
| `1024-1199px` | Laptop, reduce nav/button padding. |
| `768-1023px` | Tablet, collapse two-column layouts. |
| `600-767px` | Large mobile/tablet portrait, single-column cards. |
| `430-599px` | Mobile portrait, compact header and controls. |
| `<430px` | Small mobile, avoid fixed-height text/buttons and long labels. |

## Browser Compatibility Risks

- `backdrop-filter` may differ across browsers.
- `:has()` selectors can behave differently in older browsers.
- Fixed header plus dynamic language widget can overlap on small screens.
- `vh`-based gallery/page heights can behave differently on mobile browser chrome.
- RTL layout differences are likely unless tested in Chrome, Edge, Safari, Firefox, and mobile browsers.

## Final Layout Verdict

The site looks premium, but the design system is not mature. Keep the visual direction. Standardize the system underneath it before adding more pages or using it as a template.

