# The Caldera Throne Phase 9 Hosted Preview Setup Guide

Date: 2026-05-25

Preview branch:

```text
preview/caldera-2026-05-25
```

Live website:

```text
https://thecalderathrone.com/
```

## Purpose

This guide explains safe hosted-preview options for reviewing the already pushed preview branch before any live deployment decision.

This is a setup guide only. It does not deploy live, change DNS, change hosting settings, merge branches, or change GitHub Pages settings.

## Current Confirmed Facts

- The preview branch exists on GitHub.
- `main` was not pushed.
- No live deployment happened.
- GitHub Pages is disabled for the repository.
- No GitHub Actions deployment workflow exists.
- No automatic preview URL was detected after the preview branch push.
- The live site appears to be behind Cloudflare.
- The live sitemap still contains old `.html` entries and omits `/characters`.

## Option A - Cloudflare Pages Preview

Recommended if the project is already hosted through Cloudflare Pages or if Cloudflare Pages can be connected safely without touching production.

### Safe Setup Principles

- Connect the GitHub repository to Cloudflare Pages only if you can confirm it will not replace the existing production site.
- Use the preview branch:

```text
preview/caldera-2026-05-25
```

- Do not change the production branch.
- Do not point `thecalderathrone.com` to the preview.
- Do not change DNS.
- Do not change the current production custom-domain mapping.
- Generate only a temporary preview URL.
- Test the preview URL fully before any live deployment decision.

### Cloudflare Pages Settings To Confirm

- Production branch remains the existing production branch, not the preview branch.
- Branch preview deployments are enabled.
- Preview deployments do not publish to `thecalderathrone.com`.
- Build command is blank unless the host requires one.
- Output directory is the repository root for this static site unless the current host uses a separate production artifact.
- No environment variable or worker route is changed.

### Expected Result

Cloudflare should provide a temporary preview URL for the branch. That URL should be used for Phase 9 preview validation.

Do not proceed to live deployment until the preview URL passes validation.

## Option B - GitHub Pages Preview

Use only if GitHub Pages can publish from a non-production branch or separate preview environment without affecting the live website.

Current repository inspection found GitHub Pages disabled, so this option is not active now.

### Safe Setup Principles

- Do not switch live GitHub Pages source if it would affect production.
- Do not publish from `main` or `master` for preview.
- Do not use the production custom domain for preview.
- Avoid GitHub Pages if it would overwrite or replace the live website.

### When To Avoid

Avoid this option if enabling GitHub Pages would create ambiguity about the production domain, source branch, or custom domain.

## Option C - Local-Only Review

Use this when no safe hosted preview is available yet.

### Method

Run a local server and review the site on the same machine:

```powershell
python tools\site_audit_check.py
```

For route-like review, use a host-like local server that maps extensionless routes such as `/novels` to `novels.html`.

### Limitation

A basic static server may not resolve extensionless URLs such as `/novels` unless it has fallback routing. If it does not, open the `.html` source files directly and document the limitation.

Local-only review is acceptable for continued QA, but it is not a substitute for hosted preview validation before public deployment.

## Option D - Manual Staging Folder On Hosting

Use only after confirmed hosting access is available.

### Safe Setup Principles

- Do not overwrite production files.
- Use a staging subfolder or staging subdomain.
- Back up the current production deployment first.
- Upload the runtime package as a coherent set.
- Do not point `thecalderathrone.com` to the staging folder.
- Do not change DNS.
- Do not remove production files.

### Acceptable Staging Targets

Examples:

```text
https://staging.thecalderathrone.com/
https://thecalderathrone.com/_preview/caldera-2026-05-25/
```

Only use a staging target if it is explicitly isolated from production routing.

## Safest Recommendation

Recommended order:

1. Use Cloudflare Pages branch preview if the hosting dashboard confirms it can deploy `preview/caldera-2026-05-25` without touching production.
2. If Cloudflare preview is unavailable, continue local-only review until hosting access is available.
3. Avoid GitHub Pages unless it can be proven safe and separate from production.
4. Use manual staging only with a backup and clear isolation from production.

Do not live deploy yet. First create or locate a hosted preview URL for `preview/caldera-2026-05-25`, then run preview validation.
