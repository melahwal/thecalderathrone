# The Caldera Throne Pre-Deployment Checklist

Date: 2026-05-25

This checklist is for a future controlled preview/deployment decision. No push or deployment has been performed as part of Phase 6.

## 1. Completed Local Phases

- [x] Phase 1 audit baseline reports
- [x] Phase 1 foundation cleanup
- [x] Phase 1B URL policy alignment
- [x] Phase 2 layout/design-system standardization
- [x] Phase 3 translation RTL/LTR correction
- [x] Phase 4 SEO/schema/social preview foundations
- [x] Phase 5 image optimization/performance loading
- [x] Phase 6 accessibility/testing/documentation

## 2. Current Latest Commit To Confirm

Before deployment, confirm the latest local commit is the approved Phase 6 commit:

```powershell
git log --oneline -5
```

## 3. Branch Status

Before deployment:

- [ ] Confirm current branch is intended for deployment or merged into the intended deployment branch
- [ ] Confirm working tree is clean
- [ ] Confirm no unreviewed files are staged
- [ ] Confirm no generated scratch files are in the root

## 4. What Has Changed Since Live

Local branch includes:

- audit reports
- foundation cleanup
- extensionless URL policy
- layout/design-system standardization
- RTL/LTR correction
- metadata/schema/social preview strengthening
- optimized image derivatives under `images/optimized/`
- accessibility guardrails
- testing and maintenance documentation

## 5. Required Checks Before Push Or Deploy

- [ ] Run `python tools\site_audit_check.py`
- [ ] Review `git diff --stat` against live branch
- [ ] Confirm no original image files were overwritten
- [ ] Confirm optimized derivatives are committed
- [ ] Confirm no source HTML files were renamed
- [ ] Confirm no URL policy regression
- [ ] Confirm no `.html` URLs in sitemap, canonicals, or `og:url`
- [ ] Confirm no false publication or adaptation claims
- [ ] Confirm contact/privacy wording remains acceptable

## 6. Live Sitemap Warning

The live deployed sitemap may still expose old `.html` URLs until this branch is pushed and deployed.

Before public announcement or indexing review:

- [ ] Check `https://thecalderathrone.com/sitemap.xml`
- [ ] Confirm it contains only extensionless public URLs
- [ ] Confirm it excludes `world.html` and `book-illustrations.html`
- [ ] Resubmit sitemap in search tools if appropriate

## 7. Extensionless URL Policy

Expected public URLs:

```text
https://thecalderathrone.com/
https://thecalderathrone.com/novels
https://thecalderathrone.com/characters
https://thecalderathrone.com/illustrations
https://thecalderathrone.com/adaptation
https://thecalderathrone.com/author
https://thecalderathrone.com/rights
```

Avoid page trailing slashes and `.html` URLs in public-facing metadata.

## 8. Translation Behavior

- [ ] English loads as `lang="en"` and `dir="ltr"`
- [ ] Arabic local simulation or translated mode sets `lang="ar"` and `dir="rtl"`
- [ ] Language selector remains visible
- [ ] Arabic mobile pages have no horizontal overflow
- [ ] Do not add `hreflang` until real language URLs exist

## 9. Optimized Image Behavior

- [ ] Optimized public images load from `images/optimized/`
- [ ] Social preview images load from `images/optimized/social/`
- [ ] Original images remain preserved
- [ ] Deep gallery optimization remains deferred and documented

## 10. Browser Testing

- [ ] Chrome desktop smoke test
- [ ] Edge desktop smoke test
- [ ] Mobile browser test where possible
- [ ] Safari/Firefox check before premium public rollout if available

## 11. Mobile Testing

- [ ] 390 x 844 mobile portrait
- [ ] 430 x 932 mobile portrait
- [ ] No clipped gold frames
- [ ] No horizontal scroll
- [ ] Contact form usable
- [ ] Language selector usable

## 12. SEO And Social Preview Testing

- [ ] Titles and descriptions appear correct
- [ ] Social preview image is not broken
- [ ] JSON-LD parses
- [ ] No misleading Book/published/adaptation claims
- [ ] No stale `.html` canonical or Open Graph URLs

## 13. Backup And Rollback Plan

- [ ] Record pre-deploy commit hash
- [ ] Record deployed commit hash
- [ ] Keep previous live branch/commit available
- [ ] Know the host rollback method before deploying
- [ ] Do not delete legacy files during deployment

## 14. Recommended Deployment Sequence

1. Confirm clean working tree.
2. Run static validation.
3. Review screenshots and manual checklist.
4. Push approved branch only after explicit approval.
5. Deploy to preview environment if available.
6. Smoke test preview URLs.
7. Deploy live.
8. Re-check live sitemap, robots, public pages, images, and console.
9. Keep rollback path open until live smoke test passes.

## 15. Do-Not-Deploy Blockers

- Broken public page
- Missing optimized image referenced by public page
- Sitemap contains `.html` public URLs
- Canonical or `og:url` points to `.html`
- JSON-LD parse failure
- Arabic RTL regression
- Major mobile overflow
- Missing Phase 6 accessibility/focus guardrails
- Unreviewed image binary changes
- Dirty git status
- Any push/deploy not explicitly approved
