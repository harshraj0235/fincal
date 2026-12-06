# Approval matrix

| Action | Who / how | Automated? |
|---|---|---|
| Read repo, public feeds, GSC (read-only) | Engine | Yes |
| Score opportunities, write research briefs | Engine | Yes |
| Write drafts + AI fact-check + quality gate | Engine | Yes |
| Commit/push queue, drafts, reports to `growth-engine/queue`; open review PR | Engine (growth-cycle workflow) | **Yes, auto-push** |
| Publish a guide to `/guides/<slug>/` | Editor sets `approval.approved_by` (must be in `growth/config.json` → `editors`); publish workflow re-runs the gate | **Auto-publish after approval** |
| Publish without review | Only kinds in `publishing.auto_publish_without_review.allowed_kinds` (empty by default). Never for news, tax, investment or loan content. | Off |
| Apply an "update" draft to an existing page | Human merges the text into the page | No |
| Change a tax rule, rate, limit or formula | Owner approval + primary source + test vectors (`formula-review-queue.md`) | No |
| Delete / redirect / noindex pages | Owner approval with impact analysis | No |
| Change canonical, robots or sitemap *rules* | Owner approval | No |
| Production deploy of code | Existing Cloudflare deploy on merge to `main` | Existing CI/CD |
| Spend money, buy tools, outreach, social posts | Owner | No |
