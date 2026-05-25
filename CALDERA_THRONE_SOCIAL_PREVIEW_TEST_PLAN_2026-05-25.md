# The Caldera Throne Social Preview Test Plan

Date: 2026-05-25

Branch: `phase-7-controlled-preview-deployment-prep`

Push status: no push performed.

## Purpose

This is a manual test plan for social previews after a future preview or live deployment. It does not call posting APIs and does not change live social caches.

Important: live social previews will not reflect local branch changes until the branch is deployed to a preview or live URL.

## URLs To Test

Use the extensionless public URL policy:

```text
https://thecalderathrone.com/
https://thecalderathrone.com/novels
https://thecalderathrone.com/characters
https://thecalderathrone.com/illustrations
https://thecalderathrone.com/adaptation
https://thecalderathrone.com/author
https://thecalderathrone.com/rights
```

Do not test `.html` URLs as canonical public previews.

## Open Graph Preview Checklist

For each URL:

- [ ] `og:title` is page-specific.
- [ ] `og:description` is page-specific.
- [ ] `og:url` is extensionless and matches canonical.
- [ ] `og:image` loads successfully.
- [ ] `og:image` points to a real image file path with an extension.
- [ ] The preview does not imply the books are commercially published unless confirmed.
- [ ] The adaptation page preview does not imply a TV/film adaptation exists.

Expected local branch image policy:

- Default pages use `https://thecalderathrone.com/images/optimized/social/og-default.jpg`.
- Author uses `https://thecalderathrone.com/images/optimized/social/og-author.jpg`.
- Illustrations uses `https://thecalderathrone.com/images/optimized/social/og-illustrations.jpg`.

## Twitter / X Card Checklist

For each URL:

- [ ] `twitter:card` is present.
- [ ] `twitter:title` is page-specific.
- [ ] `twitter:description` is page-specific.
- [ ] `twitter:image` loads successfully.
- [ ] Preview image is not cropped in a misleading way.
- [ ] The displayed URL is extensionless.

## LinkedIn Preview Checklist

- [ ] Paste each extensionless URL into a private draft or LinkedIn preview tool.
- [ ] Confirm title, description, and image match the page.
- [ ] If stale data appears, clear or refresh LinkedIn's preview cache after deployment.

## WhatsApp / Messaging Preview Checklist

- [ ] Send each deployed extensionless URL in a private test chat.
- [ ] Confirm the card title and image appear.
- [ ] Confirm there is no `.html` canonical preview shown.
- [ ] Confirm the image is not broken or blank.

## Browser Tab Title Check

Open each deployed URL directly and verify:

- [ ] Browser tab title is page-specific.
- [ ] Title uses `The Caldera Throne` and appropriate page context.
- [ ] Author naming uses `Mustafa EL Ahwal` where relevant.

## Cache Refresh Warning

Social platforms cache previews aggressively. After deployment:

- [ ] Expect stale previews until the platform cache refreshes.
- [ ] Use official sharing debugger tools where available.
- [ ] Retest after cache refresh before public announcement.

Do not change metadata repeatedly to chase cached previews; first confirm the deployed page source is correct.
