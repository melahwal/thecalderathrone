# The Caldera Throne Phase 9 Hosting Dashboard Action Checklist

Date: 2026-05-25

Preview branch:

```text
preview/caldera-2026-05-25
```

## Purpose

Use this checklist inside the hosting, Cloudflare, or GitHub dashboard before creating or locating a hosted preview URL.

Do not change production settings unless a separate live-deployment task is explicitly approved.

## Dashboard Checklist

- [ ] Confirm current live production source.
- [ ] Confirm current production branch.
- [ ] Confirm current production deployment ID or commit.
- [ ] Confirm current custom domain mapping for `thecalderathrone.com`.
- [ ] Confirm whether branch previews are supported.
- [ ] Confirm `preview/caldera-2026-05-25` can be deployed as a preview without touching live production.
- [ ] Confirm the preview branch does not become the production branch.
- [ ] Confirm no production deploy is triggered by enabling or viewing branch previews.
- [ ] Confirm no DNS changes are required.
- [ ] Confirm no DNS changes are made.
- [ ] Confirm the production custom domain remains mapped to the existing production deployment.
- [ ] Confirm preview URL is temporary and separate from `https://thecalderathrone.com/`.
- [ ] Confirm no live cache purge is triggered unless explicitly intended.
- [ ] Confirm rollback path is known before any future live deployment.
- [ ] Record preview URL.

Preview URL:

```text
[PASTE PREVIEW URL HERE]
```

## After Preview URL Exists

- [ ] Do not announce or live deploy yet.
- [ ] Run the Phase 9 preview validation command template.
- [ ] Check `/sitemap.xml` on the preview URL.
- [ ] Check `/robots.txt` on the preview URL.
- [ ] Confirm optimized images load.
- [ ] Confirm English LTR and Arabic RTL behavior.
- [ ] Confirm no `.html` navigation regression.
- [ ] Confirm social preview metadata exists.
- [ ] Confirm live production remains unchanged.

## Stop Conditions

Stop and do not proceed if:

- the dashboard says the preview branch will replace production,
- production branch must be changed to create the preview,
- DNS must be changed to create the preview,
- the preview URL is actually `https://thecalderathrone.com/`,
- production deploy is triggered unexpectedly,
- rollback path is unknown.
