# The Caldera Throne Phase 7 Release Inventory

Date: 2026-05-25

Branch: `phase-7-controlled-preview-deployment-prep`

Inventory base: `main` / `origin/main` at `646a2fa Harden shared counter display against upstream throttling`

Latest confirmed pre-Phase-7 commit: `9125ea6 Add accessibility testing and maintenance documentation`

Push status: no push performed.

## 1. Latest Commit

The branch was created from the completed Phase 6 commit:

```text
9125ea6 Add accessibility testing and maintenance documentation
```

The release candidate includes all local Phase 1 through Phase 6 commits that have not been pushed in this task.

## 2. Current Branch

```text
phase-7-controlled-preview-deployment-prep
```

## 3. Public Pages Affected

The following public pages have changed since `main` and must be deployed together if the site is approved:

| Public route | Source file | Main release changes |
| --- | --- | --- |
| `/` | `index.html` | metadata/schema, extensionless URL policy, accessibility landmarks, Phase 2/3/4/5/6 compatibility |
| `/novels` | `novels.html` | metadata/schema, optimized covers/maps, layout guardrails, RTL/LTR, accessibility landmarks |
| `/characters` | `characters.html` | optimized character images, metadata/schema, RTL/LTR, accessibility landmarks |
| `/illustrations` | `illustrations.html` | concept-art disclaimer clarity, optimized preview images, metadata/schema, accessibility landmarks |
| `/adaptation` | `adaptation.html` | safer rights/adaptation wording, metadata/schema, RTL/LTR, accessibility landmarks |
| `/author` | `author.html` | optimized author/miniature images, metadata/schema, RTL/LTR, accessibility landmarks |
| `/rights` | `rights.html` | rights/contact metadata, extensionless URL policy, RTL/LTR, accessibility landmarks |

Legacy files affected but not promoted:

- `world.html`
- `book-illustrations.html`

Both remain legacy/noindex or compatibility pages and should not be added to the sitemap or primary navigation.

## 4. Technical Files Affected

Required technical files changed since `main`:

- `styles.css`
- `script.js`
- `book-illustrations.js`
- `sitemap.xml`
- `robots.txt`
- `tools/site_audit_check.py`

Important note: `tools/site_audit_check.py` is useful for validation but is not required for runtime site functionality.

## 5. Image Optimization Changes

Phase 5 added optimized derivatives under:

```text
images/optimized/
```

Derivative groups:

| Folder | Purpose |
| --- | --- |
| `images/optimized/covers/` | public novel cover display |
| `images/optimized/maps/` | public novel map display |
| `images/optimized/characters/` | public character grid display |
| `images/optimized/illustrations/` | illustration selection cards |
| `images/optimized/author/` | author portrait and miniatures |
| `images/optimized/social/` | Open Graph and Twitter/X preview images |

All original image files were preserved. The optimized derivatives must be deployed with the HTML changes, because the public pages now reference them.

## 6. SEO / Schema Changes

The release candidate includes:

- extensionless canonical URLs
- extensionless `og:url` values
- sitemap with only seven public canonical URLs
- stronger page-specific title and description metadata
- Open Graph and Twitter/X metadata
- conservative JSON-LD schema
- no `hreflang`, because there are no real separate language routes yet

## 7. RTL / LTR Changes

Phase 3 corrected language direction behavior:

- English source pages use `lang="en"` and `dir="ltr"`.
- Arabic simulation sets `lang="ar"` and `dir="rtl"`.
- CSS guardrails protect Arabic paragraph flow and prevent common translated-layout overflow.
- The existing Google Translate-based flow remains in place.

## 8. Accessibility Changes

Phase 6 added:

- skip links
- main landmarks with `id="main-content"`
- primary navigation labels
- focus-visible guardrails
- reduced-motion guardrails
- better lightbox focus management
- better book-viewer control focus behavior

## 9. Documentation Added

The branch includes audit, phase, maintenance, checklist, screenshot, and deployment-prep documentation. These files are valuable for project governance but are not required for public site runtime.

Key documentation files:

- `CALDERA_THRONE_FULL_WEBSITE_AUDIT_2026-05-25.md`
- `CALDERA_THRONE_PHASED_FIX_ROADMAP_2026-05-25.md`
- `CALDERA_THRONE_PHASE_1_FOUNDATION_CLEANUP_REPORT_2026-05-25.md`
- `CALDERA_THRONE_PHASE_1B_URL_POLICY_ALIGNMENT_REPORT_2026-05-25.md`
- `CALDERA_THRONE_PHASE_2_LAYOUT_DESIGN_SYSTEM_REPORT_2026-05-25.md`
- `CALDERA_THRONE_PHASE_3_TRANSLATION_RTL_LTR_REPORT_2026-05-25.md`
- `CALDERA_THRONE_PHASE_4_SEO_SCHEMA_PERFORMANCE_REPORT_2026-05-25.md`
- `CALDERA_THRONE_PHASE_5_IMAGE_OPTIMIZATION_PERFORMANCE_REPORT_2026-05-25.md`
- `CALDERA_THRONE_PHASE_6_ACCESSIBILITY_TESTING_DOCUMENTATION_REPORT_2026-05-25.md`
- `CALDERA_THRONE_PRE_DEPLOYMENT_CHECKLIST_2026-05-25.md`
- `CALDERA_THRONE_MANUAL_TEST_CHECKLIST_2026-05-25.md`
- `CALDERA_THRONE_MAINTENANCE_GUIDE_2026-05-25.md`
- `README.md`

Phase 7 adds deployment-decision documents only.

## 10. Files That Should Not Be Deployed If Deployment Excludes Documentation / Screenshots

If the host allows a production artifact or exclude list, these are safe to keep out of the public web root:

- `CALDERA_THRONE_*_AUDIT_2026-05-25.md`
- `CALDERA_THRONE_PHASE_*_REPORT_2026-05-25.md`
- `CALDERA_THRONE_*_CHECKLIST_2026-05-25.md`
- `CALDERA_THRONE_MAINTENANCE_GUIDE_2026-05-25.md`
- `CALDERA_THRONE_IMAGE_PERFORMANCE_INVENTORY_2026-05-25.md`
- `audit-screenshots/`
- `tools/`
- local diagnostic or validation-only files

These files are not unsafe by themselves, but they are not needed for the public visitor experience and may expose internal audit detail if the entire repository is served as a static site.

## 11. Files That Must Be Deployed For Website Functionality

Minimum required production set:

- `index.html`
- `novels.html`
- `characters.html`
- `illustrations.html`
- `adaptation.html`
- `author.html`
- `rights.html`
- `world.html` only if legacy compatibility is intentionally preserved
- `book-illustrations.html` only if legacy compatibility is intentionally preserved
- `styles.css`
- `script.js`
- `book-illustrations.js`
- `sitemap.xml`
- `robots.txt`
- `assets/`
- `images/`
- `images/optimized/`

The optimized image folder is now runtime-critical because current public pages reference those derivatives.

## 12. Risks If Partial Deployment Is Attempted

| Partial deployment problem | Risk |
| --- | --- |
| Deploy HTML without `images/optimized/` | public image breakage across novels, characters, author, illustrations, and social previews |
| Deploy HTML without `styles.css` | layout, accessibility focus, RTL/LTR, and responsive guardrails fail |
| Deploy HTML without `script.js` | language selector, RTL/LTR switching, visitor counter behavior, and lightbox behavior may fail |
| Deploy sitemap but not page metadata | search engines receive mixed signals |
| Deploy pages but not sitemap | old `.html` sitemap URLs may remain live and indexed |
| Deploy optimized images but not updated HTML | performance gains are not used |
| Deploy documentation/screenshots into public root | not a functional failure, but it exposes internal audit artifacts |
| Deploy only some public pages | navigation and metadata consistency can regress |

Recommendation: deploy the production runtime files as a coherent set, or use a preview environment first.
