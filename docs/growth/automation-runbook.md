# Growth engine runbook

## 1. What runs, and when

| Workflow | Trigger | Does | Never does |
|---|---|---|---|
| `growth-cycle.yml` | every 2 h at :17 UTC (when enabled) + manual | Audit the repo, pull official RSS + GSC, score ≤10 opportunities, research ≤3, draft ≤2, AI fact-check, quality gate; **commit and push** to `growth-engine/queue`; keep one review PR open | Touch `main`, publish, edit formulas or SEO rules |
| `growth-publish.yml` | push to `main` touching `content/drafts/**` + manual (slug + editor) | Re-run the gate; publish drafts approved by a configured editor to `/guides/<slug>/`; **push to `main`** (Cloudflare deploys) | Publish unapproved drafts, or apply `update` drafts to hand-built pages |
| `growth-tests.yml` | PRs touching `growth/**` or drafts | Engine and reference-formula tests; shows what would publish | — |

Code: `growth/cycle.mjs` (orchestrator), `growth/publish.mjs`, `growth/lib/*` (feeds, gsc, claude, scoring, quality gate, repo audit). Config: `growth/config.json`.

## 2. Turn it on (one-time)

1. Merge this branch into `main` (scheduled workflows only run from the default branch).
2. GitHub → Settings → Secrets and variables → Actions:
   - **Variables:** `MONEYCAL_AUTOMATION_ENABLED` = `true` (kill switch), `GSC_PROPERTY` = `sc-domain:moneycal.in` (or the exact URL-prefix property).
   - **Secrets:** `ANTHROPIC_API_KEY` (from console.anthropic.com → API keys), `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, `GOOGLE_OAUTH_REFRESH_TOKEN` (see §3).
3. Settings → Actions → General → Workflow permissions: allow "Read and write" and "Allow GitHub Actions to create and approve pull requests" (needed to open the review PR).
4. If `main` has branch protection that blocks pushes from GitHub Actions, either allow the Actions bot or change the publish workflow to open a PR instead.
5. Edit `growth/config.json → editors` so it lists the real people allowed to approve publication.
6. Actions → "MoneyCal growth cycle" → Run workflow with **dry run** ticked to check the feeds; then run it without dry run.

**Kill switch:** set `MONEYCAL_AUTOMATION_ENABLED` to `false`. The scheduled job then does not start, and a manual run exits without changes.

## 3. Google Search Console (read-only OAuth)

1. Google Cloud Console → new project "moneycal-growth" → enable **Google Search Console API**.
2. OAuth consent screen: External, add your Google account (the one with access to the verified moneycal.in property) as a test user. Scope: `https://www.googleapis.com/auth/webmasters.readonly`.
3. Credentials → OAuth client ID → type **Desktop app**. Note the client ID and secret.
4. Get a refresh token once on your own computer, for example with Google's OAuth 2.0 Playground (gear icon → "Use your own OAuth credentials", scope above, Authorize, then "Exchange authorization code for tokens"). Copy the refresh token.
   - While the consent screen is in "Testing", Google expires refresh tokens after 7 days. Publish the consent screen (it is fine unverified for your own account) so the token lasts.
5. Save the three values as repository secrets (never commit them). Check locally:
   ```
   GOOGLE_OAUTH_CLIENT_ID=… GOOGLE_OAUTH_CLIENT_SECRET=… GOOGLE_OAUTH_REFRESH_TOKEN=… GSC_PROPERTY=sc-domain:moneycal.in node growth/gsc-check.mjs
   ```
6. Revoke anytime at myaccount.google.com → Security → Third-party access.

Notes: Search Analytics returns top rows only and lags about 3 days; the engine queries a 28-day India window once per cycle. URL Inspection is quota-limited and is not used every cycle. **Privacy:** the repository is public, so raw GSC data goes to `growth/data/private/` (gitignored) and a 30-day workflow artifact. Committed files keep only the query, page and signal (`config.privacy.commit_gsc_metrics = false`).

## 4. Reviewing and publishing

1. Open the PR "Growth engine: research queue, drafts and reports".
2. `reports/runs/<date>.md` has a summary of each run: the top 10 opportunities, the technical and tool proposals, and errors.
3. For each `content/drafts/<slug>.md`, read the body and check its `sources`, `fact_ledger`, `review` (AI fact-check issues) and `quality.checks`. `status: needs-fixes` means the gate failed; fix the text or delete the draft.
4. To publish, edit the front matter: `"approval": { "approved": true, "approved_by": "Harsh Raj", ... }`, then merge the PR. `growth-publish.yml` re-runs the gate and publishes. If it refuses, the job log lists the failed checks.
   - Or run "MoneyCal publish approved guides" manually with the slug and your editor name.
5. Published guides live in `src/data/guides/published.json` and render at `/guides/<slug>/`. They are added to the sitemap automatically.

## 5. Costs and limits

- Per cycle: ≤3 research calls (≤8 web searches each), ≤2 drafts, ≤2 fact-checks (≤10 searches each) on `claude-opus-5-5`. At 12 cycles a day, watch spend in the Anthropic Console during the first week, and lower `max_research_per_run` / `max_drafts_per_run` or the effort settings in `growth/config.json` if needed.
- Items already researched are never re-researched (dedupe by stable ID); the queue is pruned after 45 days.

## 6. Local commands

```
npm ci --prefix growth
npm test --prefix growth
node growth/audit.mjs                 # read-only audit summary
node growth/cycle.mjs --dry-run       # no writes, no Claude calls
node growth/publish.mjs --check       # what would publish
```
