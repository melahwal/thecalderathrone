# The Caldera Throne Rollback Plan

Date: 2026-05-25

Branch: `phase-7-controlled-preview-deployment-prep`

Push status: no push performed.

## 1. Current Live Branch Assumption

The local repository shows `main` and `origin/main` at:

```text
646a2fa Harden shared counter display against upstream throttling
```

This is treated as the current pre-cleanup deployment baseline unless the hosting provider proves otherwise.

Do not assume the live host is identical to local `main` without checking the deployment provider before a real deployment.

## 2. Current Local Branch

```text
phase-7-controlled-preview-deployment-prep
```

This branch includes Phase 1 through Phase 6 changes plus Phase 7 deployment-prep documentation.

## 3. Latest Safe Commit Before Deployment

Before any future deployment, record:

- current live commit or deployment ID
- approved release commit
- hosting provider rollback method
- deployment timestamp

Known local pre-Phase-7 release candidate commit:

```text
9125ea6 Add accessibility testing and maintenance documentation
```

After Phase 7 is committed, the Phase 7 commit should be recorded as documentation-only.

## 4. How To Identify The Pre-Deployment Commit

Before pushing or deploying:

```powershell
git log --oneline -10
git status --short --branch
```

Record the commit currently deployed live from the hosting dashboard or deployment logs. Do not rely only on local branch names.

## 5. How To Revert If Live Deployment Causes Problems

Preferred rollback path depends on hosting:

1. Use the hosting provider's rollback to the previous successful deployment.
2. If deployment is Git-based, redeploy the known previous live commit or branch.
3. If the problem is limited to a single static file, restore only that file from the previous live commit after confirming the dependency chain.

Do not use destructive git history commands during an emergency unless the exact rollback operation is approved.

## 6. How To Restore Old Sitemap / Robots If Needed

If search or crawl behavior breaks unexpectedly:

1. Restore `sitemap.xml` and `robots.txt` from the previous live commit.
2. Recheck:
   - `https://thecalderathrone.com/sitemap.xml`
   - `https://thecalderathrone.com/robots.txt`
3. Confirm public pages are not accidentally blocked.
4. Re-submit sitemap only after the corrected version is live.

Important: the intended new policy is extensionless. Restoring old `.html` sitemap entries should be emergency-only and temporary.

## 7. How To Restore Old Images If Optimized Paths Fail

If optimized images fail live:

1. Confirm whether `images/optimized/` deployed.
2. Confirm case-sensitive paths match exactly.
3. If the optimized folder is missing, deploy it rather than reverting HTML.
4. If optimized derivatives are corrupt, temporarily revert affected HTML image references to original images from the previous live commit.
5. Keep original images available; they were not deleted in Phase 5.

## 8. How To Test After Rollback

Run live smoke tests:

- [ ] Home loads.
- [ ] `/novels`, `/characters`, `/illustrations`, `/adaptation`, `/author`, and `/rights` load.
- [ ] Sitemap loads.
- [ ] Robots loads.
- [ ] Navigation works.
- [ ] Main images load.
- [ ] No obvious console errors.
- [ ] Canonical policy is understood and documented.

## 9. Who Should Approve Rollback

Rollback should be approved by the project owner or the person responsible for the live website. Emergency rollback may be justified if:

- public pages are down,
- navigation is broken,
- images are missing across major pages,
- sitemap/robots blocks important public pages,
- a rights/legal wording issue is discovered live.

## 10. Emergency Checklist

- [ ] Stop any further deployments.
- [ ] Capture the live problem with URL and screenshot.
- [ ] Identify the deployed commit or deployment ID.
- [ ] Roll back using hosting provider tools if available.
- [ ] Verify public pages.
- [ ] Verify sitemap and robots.
- [ ] Record what failed.
- [ ] Do not delete optimized images or legacy pages during emergency recovery.
- [ ] Plan a small fix branch after the site is stable.
