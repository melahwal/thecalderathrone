# The Caldera Throne - Phased Fix Roadmap

Date: 2026-05-25  
Scope: future work plan only. No code changes were made for this audit.

## Phase 0 - Safety Baseline

Objective: protect the current live site before cleanup.  
Risk level: Low.  
Estimated complexity: Low.  
Recommended order: first.

Tasks:

- Confirm current branch and working tree status.
- Create a backup branch or tag.
- Capture baseline screenshots for desktop/tablet/mobile.
- Export current live sitemap/robots/page HTML for comparison.
- Document current live redirects from `.html` to extensionless URLs.

Files likely affected later:

- none during baseline, except optional audit artifacts.

Expected result:

- Safe rollback point and visual baseline before any fixes.

## Phase 1 - Critical Hygiene, URLs, Links, Images, Sitemap

Objective: fix high-risk crawl, deployment, and broken-reference issues without redesigning.  
Risk level: Medium.  
Estimated complexity: Medium.  
Recommended order: after Phase 0.

Tasks:

- Decide canonical URL policy: recommended extensionless public URLs.
- Update sitemap to match canonicals and include all intended public pages.
- Decide the future of `world.html` vs `illustrations.html`.
- Inventory keyword/redirect folders and document which are legitimate.
- Move host redirects into deployment config in a future patch rather than keeping hundreds of duplicate pages.
- Audit `novels_files`; archive/exclude if unused.
- Verify all image references and internal links.
- Add lazy loading to below-fold images on image-heavy pages.
- Do not rename image folders yet unless redirects are ready.

Files likely affected:

- `sitemap.xml`
- `robots.txt`
- redirect/deployment config if added later
- `characters.html`
- `world.html`
- `novels.html`
- possibly README/deployment notes

Expected result:

- Cleaner crawl surface, fewer production artifacts, reduced immediate performance risk.

## Phase 2 - Layout Standardization

Objective: make current pages visually consistent without changing the brand direction.  
Risk level: Medium.  
Estimated complexity: Medium to High.

Tasks:

- Define layout standards for section rails, reading width, page gutters, cards, frames, and galleries.
- Normalize header height, page top spacing, footer spacing, and button alignment.
- Consolidate valid `layout-fix.css` rules into a governed layout plan.
- Identify stale or unused fix CSS.
- Document component sizing standards before editing.

Files likely affected:

- `styles.css`
- `layout-fix.css`
- `book-mobile-fix.css` if still used
- root HTML pages if class hooks need cleanup

Expected result:

- Pages no longer visually jump between sections or rely on scattered emergency overrides.

## Phase 3 - Translation and RTL/LTR Correction

Objective: make Arabic/English support professional, stable, and scalable.  
Risk level: High.  
Estimated complexity: High.

Tasks:

- Decide language URL strategy: recommended `/en/` and `/ar/`.
- Move Arabic strings out of `script.js` into translation files.
- Use `lang` and `dir` at the document level.
- Replace broad RTL overrides with logical CSS where practical.
- Translate metadata and schema.
- Add `hreflang`.
- Test Arabic mobile layout, long strings, buttons, cards, and forms.

Files likely affected:

- `script.js`
- `styles.css`
- all HTML pages or generated templates
- future `translations/*.json`
- sitemap

Expected result:

- Arabic becomes a first-class language experience rather than a runtime adaptation.

## Phase 4 - SEO and Metadata Strengthening

Objective: improve discoverability and professional entity signals.  
Risk level: Medium.  
Estimated complexity: Medium.

Tasks:

- Standardize title and description patterns.
- Add generated structured data to novels, characters, illustrations, rights, and world/legacy decision.
- Add dedicated social preview images.
- Add favicon and app icons.
- Add author alternate names in schema, while keeping visible English name `Mustafa EL Ahwal`.
- Include Arabic visible name `مصطفى محمد الأحول` in language/schema strategy.

Files likely affected:

- all HTML `<head>` blocks or generated SEO templates
- `sitemap.xml`
- social preview assets

Expected result:

- Better search and social sharing quality for readers, agents, publishers, and producers.

## Phase 5 - Performance and Media Optimization

Objective: reduce payload and prepare the site for image-heavy growth.  
Risk level: Medium.  
Estimated complexity: High.

Tasks:

- Separate source images from deploy images.
- Generate optimized WebP/AVIF/JPEG derivatives.
- Create thumbnails for galleries and characters.
- Add explicit width/height or aspect ratio for images.
- Use `srcset`/`sizes` for responsive images.
- Lazy-load below-fold media.
- Remove duplicate deploy assets after redirects and references are safe.

Files likely affected:

- `images`
- `assets`
- HTML image references
- `book-illustrations.js`
- future media manifest

Expected result:

- Lower LCP/FCP risk, smaller deploy size, scalable galleries.

## Phase 6 - Accessibility Improvements

Objective: meet a practical WCAG-style baseline.  
Risk level: Medium.  
Estimated complexity: Medium.

Tasks:

- Add skip link.
- Verify heading hierarchy on every page.
- Improve alt text strategy.
- Confirm keyboard navigation and focus states.
- Add/review ARIA for lightbox and gallery controls.
- Check gold-on-dark contrast.
- Add reduced-motion handling where needed.
- Test touch target sizes.

Files likely affected:

- HTML pages
- `styles.css`
- `script.js`
- gallery JS

Expected result:

- More accessible site for keyboard, screen reader, mobile, and low-vision users.

## Phase 7 - Template Conversion

Objective: turn the current site into a reusable source architecture.  
Risk level: High.  
Estimated complexity: High.

Tasks:

- Choose static site generator or simple data-driven build.
- Create shared components/partials for header, footer, hero, cards, frames, galleries, rights/contact, SEO head, structured data.
- Move books, characters, galleries, navigation, SEO, legal, and translations into data files.
- Create design tokens.
- Remove project-specific keyword pages from template source.
- Build deploy output separately from source.

Files likely affected:

- most source files after migration
- new `src/` or equivalent structure
- generated `public/` output

Expected result:

- The site becomes a clean, repeatable premium website template.

## Phase 8 - Testing and Documentation System

Objective: prevent regressions and make future updates safe.  
Risk level: Low to Medium.  
Estimated complexity: Medium.

Tasks:

- Add README that matches the real structure.
- Add folder and media naming rules.
- Add page creation rules.
- Add SEO metadata rules.
- Add translation and RTL test rules.
- Add deployment checklist.
- Add manual QA checklist.
- Add link/image checker.
- Add Lighthouse/accessibility checks.
- Add visual regression screenshots for main breakpoints.

Files likely affected:

- `README.md`
- docs folder
- optional test/config files

Expected result:

- Future development can proceed without rediscovering the same risks.

## Recommended Order

1. Phase 0
2. Phase 1
3. Phase 2
4. Phase 3
5. Phase 4
6. Phase 5
7. Phase 6
8. Phase 7
9. Phase 8

Reason: fix public/deployment risks first, stabilize layout and language behavior second, then invest in template architecture.

