# The Caldera Throne Production Package Recommendation

Date: 2026-05-25

Branch: `phase-7-controlled-preview-deployment-prep`

Push status: no push performed.

## Purpose

This document classifies what should be included in a future production deployment package. It does not delete, move, push, deploy, or change hosting settings.

## A. Required Production Files

These files are required for the current public website to function correctly after the Phase 1 through Phase 6 work.

### Public HTML

- `index.html`
- `novels.html`
- `characters.html`
- `illustrations.html`
- `adaptation.html`
- `author.html`
- `rights.html`

### Legacy Compatibility HTML

Recommended to include unless the host has a confirmed redirect policy that replaces them:

- `world.html`
- `book-illustrations.html`

These files are not primary public pages, but they preserve compatibility and noindex behavior.

### Runtime CSS / JavaScript

- `styles.css`
- `script.js`
- `book-illustrations.js`

### Crawl Files

- `sitemap.xml`
- `robots.txt`

### Runtime Media

- `assets/`
- `images/`
- `images/optimized/`

Important: `images/optimized/` must be deployed because public pages now reference optimized derivatives.

## B. Safe But Not Required Production Files

These files are useful for maintainers, reviewers, or future development. They are safe to keep in the repository but not required for visitor-facing runtime.

- `README.md`
- `CALDERA_THRONE_MANUAL_TEST_CHECKLIST_2026-05-25.md`
- `CALDERA_THRONE_PRE_DEPLOYMENT_CHECKLIST_2026-05-25.md`
- `CALDERA_THRONE_MAINTENANCE_GUIDE_2026-05-25.md`
- `tools/site_audit_check.py`

If the static host serves every repository file publicly, these files may become accessible by URL. That is not a runtime bug, but it is not ideal for a polished production package.

## C. Should Be Excluded From Production If Possible

These files are development, audit, screenshot, or diagnostic artifacts. They should remain in the repository for traceability but do not need to be served publicly.

### Audit And Phase Reports

- `CALDERA_THRONE_FULL_WEBSITE_AUDIT_2026-05-25.md`
- `CALDERA_THRONE_TEMPLATE_READINESS_REPORT_2026-05-25.md`
- `CALDERA_THRONE_TECHNICAL_DEBT_REGISTER_2026-05-25.md`
- `CALDERA_THRONE_SEO_AND_METADATA_AUDIT_2026-05-25.md`
- `CALDERA_THRONE_LAYOUT_AND_DESIGN_SYSTEM_AUDIT_2026-05-25.md`
- `CALDERA_THRONE_TRANSLATION_RTL_LTR_AUDIT_2026-05-25.md`
- `CALDERA_THRONE_PHASED_FIX_ROADMAP_2026-05-25.md`
- `CALDERA_THRONE_PHASE_1_FOUNDATION_CLEANUP_REPORT_2026-05-25.md`
- `CALDERA_THRONE_PHASE_1B_URL_POLICY_ALIGNMENT_REPORT_2026-05-25.md`
- `CALDERA_THRONE_PHASE_2_LAYOUT_DESIGN_SYSTEM_REPORT_2026-05-25.md`
- `CALDERA_THRONE_PHASE_3_TRANSLATION_RTL_LTR_REPORT_2026-05-25.md`
- `CALDERA_THRONE_PHASE_4_SEO_SCHEMA_PERFORMANCE_REPORT_2026-05-25.md`
- `CALDERA_THRONE_IMAGE_PERFORMANCE_INVENTORY_2026-05-25.md`
- `CALDERA_THRONE_PHASE_5_IMAGE_OPTIMIZATION_PERFORMANCE_REPORT_2026-05-25.md`
- `CALDERA_THRONE_PHASE_6_ACCESSIBILITY_TESTING_DOCUMENTATION_REPORT_2026-05-25.md`
- Phase 7 deployment-prep reports created in this phase

### Screenshot Evidence

- `audit-screenshots/`

### Local Validation Tools

- `tools/`

## Recommended Production Package

For a clean production artifact, include only:

```text
index.html
novels.html
characters.html
illustrations.html
adaptation.html
author.html
rights.html
world.html
book-illustrations.html
styles.css
script.js
book-illustrations.js
sitemap.xml
robots.txt
assets/
images/
```

Because `images/optimized/` is inside `images/`, it is included in the media package.

## Static Host Warning

If the live host deploys the repository root directly, then audit reports, screenshots, and tools may be publicly accessible. That does not break the website, but it is not the cleanest production posture.

Recommended later improvement: introduce a controlled production artifact, deployment allowlist, or hosting exclude configuration after confirming the hosting provider and deployment workflow. Do not add that configuration without a separate controlled task.

## Partial Deployment Warning

Do not deploy only selected HTML files. The current branch relies on coordinated changes across HTML, CSS, JavaScript, sitemap, robots, and optimized image derivatives.
