Automated by `.github/workflows/growth-cycle.yml`. This PR collects the growth engine's research queue, drafts and run reports. Nothing here is live.

**How to review**
1. Read `reports/runs/` for each cycle's summary and the proposed technical/tool fixes. Those need a human decision and are not applied automatically.
2. For each draft in `content/drafts/`, check the facts against the listed sources and the `review` (AI fact-check) and `quality` blocks in its front matter.
3. To publish a draft, set `"approval": { "approved": true, "approved_by": "<your name from growth/config.json editors>" }` in its front matter, then merge. The publish workflow re-runs the quality gate and publishes it to `/guides/<slug>/`.
4. To reject a draft, delete its file in this PR.

Merging without approving keeps drafts as drafts. They are never rendered on the site.
