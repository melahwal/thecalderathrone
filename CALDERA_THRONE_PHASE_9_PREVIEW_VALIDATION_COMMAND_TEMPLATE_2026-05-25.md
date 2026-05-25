# The Caldera Throne Phase 9 Preview Validation Command Template

Date: 2026-05-25

Use this only after a hosted preview URL is available.

```text
Use GPT-5.5 Thinking with high reasoning.

Project:
The Caldera Throne official website

Local project folder:
C:\Users\DELL\Documents\GitHub\thecalderathrone

Live website:
https://thecalderathrone.com/

Preview branch:
preview/caldera-2026-05-25

PREVIEW_URL = [PASTE PREVIEW URL HERE]

Task:
Validate the hosted preview URL for The Caldera Throne without deploying live, without pushing main/master, without merging, without changing DNS, and without changing hosting settings.

Important:
This is preview validation only.
Do not deploy live.
Do not push main.
Do not merge.
Do not change DNS.
Do not change hosting settings.
Do not rewrite website code.

Validation targets:
1. PREVIEW_URL/
2. PREVIEW_URL/novels
3. PREVIEW_URL/characters
4. PREVIEW_URL/illustrations
5. PREVIEW_URL/adaptation
6. PREVIEW_URL/author
7. PREVIEW_URL/rights
8. PREVIEW_URL/sitemap.xml
9. PREVIEW_URL/robots.txt

Check:
- page status codes
- extensionless URLs work
- no redirect loops
- canonical URLs
- Open Graph URLs
- Twitter/X metadata
- sitemap contains only extensionless public URLs
- sitemap includes /characters
- sitemap contains no .html public URLs
- robots points to sitemap.xml
- optimized images load
- CSS loads
- JavaScript loads
- language selector appears
- English LTR works
- Arabic RTL simulation works if possible
- primary navigation has no .html regression
- no horizontal overflow on desktop and mobile
- no broken images
- no browser console errors
- social preview metadata is present
- no false TV/film adaptation or publication claims are introduced
- live website remains unchanged
- main/master was not pushed

Also compare live production only to confirm it remains untouched:
- https://thecalderathrone.com/
- https://thecalderathrone.com/sitemap.xml
- https://thecalderathrone.com/robots.txt

Create a report:
CALDERA_THRONE_PHASE_9_HOSTED_PREVIEW_VALIDATION_REPORT_2026-05-25.md

The report must include:
1. Preview URL tested
2. Page status matrix
3. Metadata/canonical results
4. Sitemap/robots results
5. Optimized image results
6. RTL/LTR results
7. Console/broken image results
8. Social preview metadata results
9. Live untouched confirmation
10. Deployment blockers
11. Recommendation: safe for live deployment later, not safe, or safe only after fixes

Do not push unless explicitly instructed.
```

## Notes

- If the preview URL lives under a provider subdomain, canonical tags may still intentionally point to `https://thecalderathrone.com/`.
- Do not treat production-domain canonicals as a bug unless the preview validation policy says previews must self-canonicalize.
- If social preview tools show stale production previews, confirm the preview page source first before changing metadata.
