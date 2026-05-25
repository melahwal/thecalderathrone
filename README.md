# The Caldera Throne Website

Official static website for **The Caldera Throne**, a premium adult political war fantasy series by **Mustafa EL Ahwal**.

This repository currently contains a static HTML/CSS/JavaScript site. It does not use a database, CMS, framework, package manifest, or build step.

## Local Folder

```text
C:\Users\DELL\Documents\GitHub\thecalderathrone
```

## Run Locally

Recommended local preview:

```powershell
python -m http.server 8126 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:8126/index.html
```

Local source files remain `.html`. The live host resolves public pages as extensionless URLs, so a basic local static server may not resolve `/novels` unless the host provides fallback routing.

## Public URL Policy

Live public canonical URLs are extensionless with no trailing slash, except the root:

```text
https://thecalderathrone.com/
https://thecalderathrone.com/novels
https://thecalderathrone.com/characters
https://thecalderathrone.com/illustrations
https://thecalderathrone.com/adaptation
https://thecalderathrone.com/author
https://thecalderathrone.com/rights
```

Do not change canonical URLs, Open Graph URLs, sitemap URLs, or primary navigation back to `.html`.

## Main Public Pages

- `index.html` - home
- `novels.html` - manuscript novel series
- `characters.html` - character gallery
- `illustrations.html` - conceptual visual prototyping
- `adaptation.html` - screen-rights potential, with no claim of an existing adaptation
- `author.html` - author profile
- `rights.html` - rights and contact inquiry

## Legacy Pages

- `world.html` remains a legacy noindex illustration gallery.
- `book-illustrations.html` remains a noindex redirect to `/illustrations`.

Do not add legacy pages to `sitemap.xml` or primary navigation.

## Image Policy

Original images are preserved in their existing folders. Optimized derivatives live under:

```text
images/optimized/
```

Use optimized derivatives for public-page display where they already exist. Do not overwrite, rename, or delete originals without a separate media-governance plan.

## Translation Notes

The source HTML pages are English with `lang="en"` and `dir="ltr"`. JavaScript manages the current translation flow and Arabic RTL state. Arabic visible author name standard:

```text
مصطفى محمد الأحول
```

English visible author name standard:

```text
Mustafa EL Ahwal
```

Do not add `hreflang` until real language-specific URLs and translated metadata exist.

## SEO And Schema Notes

Each public page should keep:

- unique title and meta description
- extensionless canonical URL
- extensionless `og:url`
- Open Graph and Twitter/X metadata
- conservative JSON-LD with no false publication, adaptation, publisher, agent, studio, award, or release claims
- one H1

## Validation

Run the static validation script before deployment decisions:

```powershell
python tools\site_audit_check.py
```

Manual QA checklist:

```text
CALDERA_THRONE_MANUAL_TEST_CHECKLIST_2026-05-25.md
```

Pre-deployment checklist:

```text
CALDERA_THRONE_PRE_DEPLOYMENT_CHECKLIST_2026-05-25.md
```

Maintenance guide:

```text
CALDERA_THRONE_MAINTENANCE_GUIDE_2026-05-25.md
```

## Deployment Rule

No push or deployment should happen until explicitly approved. Before any push, confirm a clean branch, run validation, inspect screenshots, and verify that the live sitemap warning in the pre-deployment checklist has been handled.
