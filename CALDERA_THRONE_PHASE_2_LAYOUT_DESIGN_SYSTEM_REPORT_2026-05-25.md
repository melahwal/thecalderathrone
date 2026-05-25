# The Caldera Throne - Phase 2 Layout and Design-System Report

Date: 2026-05-25  
Branch: `phase-2-layout-design-system-standardization`  
Base confirmed: `10e5b70 Align public URL policy with live extensionless redirects`  
Scope: controlled layout and design-system standardization only.

## 1. Summary of Work Completed

Phase 2 added a conservative design-system layer to `styles.css` without redesigning the site or changing content, routing, metadata, images, translation architecture, or page structure.

The work focused on:

- adding reusable design tokens for colors, spacing, widths, borders, typography, shadows, and transitions;
- adding reusable layout/component classes for future template conversion;
- normalizing shared frame/card/grid containment without changing the black/gold identity;
- fixing narrow mobile grid behavior so public pages do not keep cramped two-column layouts at phone widths;
- ensuring the illustrations landing title and book-selection cards are contained on narrow screens;
- preserving the Phase 1B extensionless URL policy.

## 2. Files Changed

Website code changed:

- `styles.css`

Audit artifacts added:

- `audit-screenshots/phase-2-before/` - 49 baseline screenshots
- `audit-screenshots/phase-2-after/` - 49 after screenshots
- `CALDERA_THRONE_PHASE_2_LAYOUT_DESIGN_SYSTEM_REPORT_2026-05-25.md`

No HTML files were renamed.  
No source images were modified.  
No JavaScript files were changed.  
No sitemap, robots, canonical, Open Graph, or JSON-LD URL policy files were changed.

## 3. CSS Variables / Design Tokens Added

Added a Phase 2 token layer in `styles.css`:

- colors: `--color-bg`, `--color-bg-deep`, `--color-panel`, `--color-panel-soft`, `--color-gold`, `--color-gold-soft`, `--color-text-main`, `--color-text-muted`
- spacing: `--space-xs`, `--space-sm`, `--space-md`, `--space-lg`, `--space-xl`, `--space-2xl`
- widths: `--max-page-width`, `--max-content-width`, `--max-reading-width`, `--max-wide-width`
- borders/radius: `--frame-border-width`, `--card-radius`, `--button-radius`
- typography: `--font-size-body`, `--font-size-small`, `--font-size-h1`, `--font-size-h2`, `--line-height-body`
- effects: `--shadow-panel`, `--shadow-gold-soft`, `--transition-standard`
- grid/frame helpers: `--card-grid-gap`, `--frame-padding`

These mostly alias or formalize existing values. They are intended to make later Phase 7 template work safer without forcing a redesign now.

## 4. Reusable Component Classes Added

Added reusable CSS classes for future standardization:

- `.page-shell`
- `.section-shell`
- `.hero-shell`
- `.gold-frame`
- `.text-panel`
- `.image-frame`
- `.feature-card`
- `.card-grid`
- `.card-grid.two`
- `.card-grid.three`
- `.card-grid.four`
- `.section-title`
- `.section-intro`
- `.cta-button`

Also added low-risk shared containment rules for current components:

- page headers and content rails use consistent box sizing;
- major frames/cards share `min-width: 0` and standard border-width behavior;
- existing character, illustration, pitch, season, and novel shortcut cards maintain equal-height behavior where appropriate;
- image-frame selectors preserve `max-width: 100%` and `object-fit: contain` for important covers, maps, and illustrations.

## 5. Page-by-Page Layout Changes

Home:

- Preserved the current hero, gold frame, header, and CTA appearance.
- Added only shared token/frame compatibility.

Novels:

- Preserved desktop cover shortcut and book-panel design.
- Added narrow mobile containment so novel cover shortcuts stack cleanly.
- Preserved cover/map image treatment with `object-fit: contain`.

Characters:

- Preserved desktop four-column character grid.
- Added narrow mobile one-column stacking for readable character cards.
- Kept character image treatment and card identity intact.

Illustrations:

- Preserved the current visual prototyping/book-selection design.
- Added narrow mobile containment for `VISUAL PROTOTYPING` and book-selection cards.
- Prevented narrow viewport overflow without changing the gallery/book-reader architecture.

Adaptation:

- Preserved desktop screen-rights pitch layout.
- Added narrow mobile one-column stacking for pitch cards, season timeline, and series-status panels.
- Did not change adaptation/status copy.

Author:

- Preserved author image, biography, and miniatures layout.
- Added shared shell/text containment compatibility only.

Rights:

- Preserved the contact/rights page structure and copy.
- Added shared shell/text containment compatibility only.

Legacy pages:

- `world.html` and `book-illustrations.html` were not deleted, promoted, or redesigned.
- Shared box-sizing compatibility remains safe for legacy display, but they were not made primary pages.

## 6. Before / After Screenshot Status

Baseline screenshots:

- Location: `audit-screenshots/phase-2-before/`
- Count: 49
- Pages: `/`, `/novels`, `/characters`, `/illustrations`, `/adaptation`, `/author`, `/rights`
- Viewports: `1440x900`, `1366x768`, `1920x1080`, `1024x768`, `768x1024`, `390x844`, `430x932`

After screenshots:

- Location: `audit-screenshots/phase-2-after/`
- Count: 49
- Same pages and viewport sizes.
- After screenshots were regenerated using explicit browser device metrics after command-line screenshots showed narrow-width viewport ambiguity on Windows headless Chrome.

Note:

- The baseline mobile screenshots remain useful as pre-change artifacts, but the final mobile validation used explicit browser metrics because that is more reliable for true 390px and 430px viewport behavior.

## 7. Desktop Validation Results

Tested desktop viewports:

- `1440x900`
- `1366x768`
- `1920x1080`

Results:

- All seven public pages returned HTTP 200 from the local static server.
- Browser validation reported no horizontal overflow on all pages.
- Header/nav remained visually consistent.
- Black/gold identity remained intact.
- No console/runtime exceptions were captured during browser validation.
- No visible redesign from scratch occurred.

## 8. Tablet Validation Results

Tested tablet viewports:

- `1024x768`
- `768x1024`

Results:

- All seven public pages rendered.
- Browser validation reported no horizontal overflow on all pages.
- Existing tablet page rhythm and visual identity were preserved.
- No URL-policy regressions were found.

## 9. Mobile Validation Results

Tested mobile viewports:

- `390x844`
- `430x932`

Results:

- All seven public pages rendered.
- Browser validation reported `scrollWidth` equal to `clientWidth` for every page at both mobile sizes.
- Public grids now stack safely at narrow widths where needed.
- Page titles and framed content are contained at phone widths.
- Mobile navigation remains the existing hamburger behavior.
- No console/runtime exceptions were captured during browser validation.

## 10. Issues Intentionally Deferred

Deferred to later phases:

- full CSS architecture cleanup and consolidation of older fix sections;
- removal or migration of inline page-level styles in `novels.html`, `author.html`, and other pages;
- consolidation of `layout-fix.css` and `book-mobile-fix.css`;
- full translation-system and RTL/LTR rewrite;
- full image compression and responsive image workflow;
- conversion to reusable partials/components/templates;
- data-model extraction for books, characters, galleries, and metadata;
- legacy page retirement decisions;
- full visual regression testing workflow;
- Safari/Firefox/mobile-device manual testing.

## 11. Risks Remaining

- `styles.css` still contains multiple historical hardening passes. Phase 2 added a governed layer, but did not perform a full CSS refactor.
- Screenshot artifacts add about 71 MB of audit files to the repository. They are useful for audit traceability but should be reviewed before long-term repository retention.
- Some page-specific inline CSS remains. It is stable enough for now but should be moved into a governed stylesheet before template conversion.
- Cross-browser validation was performed with Chromium-based rendering in this environment. Safari and Firefox remain unverified.

## 12. URL Policy Confirmation

The Phase 1B extensionless URL policy was preserved.

Confirmed:

- canonical tags remain extensionless;
- Open Graph URLs remain extensionless;
- sitemap/robots were not changed;
- primary navigation remains extensionless;
- no public page was renamed;
- no source `.html` file was renamed.

Search note:

- `script.js` still contains `.html` local-source mappings for local development compatibility. These are intentional from Phase 1B and were not changed.

## 13. No Redesign Confirmation

No visual redesign from scratch occurred.

Preserved:

- black/gold cinematic identity;
- header and navigation style;
- hero frame design;
- book cover treatment;
- character card visual treatment;
- illustration book-selection treatment;
- adaptation pitch framing;
- author and rights page structure;
- footer identity.

The visible changes are limited to safer layout containment and narrow mobile stacking.

## 14. Recommendation for Phase 3

Proceed to Phase 3 translation RTL/LTR correction next.

Recommended focus:

- page-level `dir` and `lang` behavior;
- Arabic text alignment and reading flow;
- translated string containment in cards/buttons;
- mobile Arabic title and paragraph wrapping;
- language selector behavior consistency;
- avoiding Google-translation artifacts where possible without a full rewrite.

Do not start template conversion until Phase 3 and Phase 4 are complete.

## 15. Exact Git Status at Report Creation

Pre-commit status at report creation:

```text
 M styles.css
?? audit-screenshots/
?? CALDERA_THRONE_PHASE_2_LAYOUT_DESIGN_SYSTEM_REPORT_2026-05-25.md
```

Expected post-commit status:

```text
clean working tree on phase-2-layout-design-system-standardization
```

