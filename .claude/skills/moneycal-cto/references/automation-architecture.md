# Automation architecture

## Suggested components

- `discovery`: source feeds, GSC queries, trend signals, site feedback.
- `research`: primary-source verification and citation ledger.
- `opportunity_store`: dedupe, scoring, status, idempotency.
- `content`: briefs, drafts, metadata, internal-link suggestions.
- `tool_audit`: formula registry, test vectors, freshness metadata.
- `technical_audit`: crawl, indexability, performance, schema, sitemap.
- `gsc`: OAuth, Search Analytics, sitemaps, URL Inspection.
- `approval`: owner review queue and audit trail.
- `scheduler`: two-hour trigger, locking, retries, kill switch.
- `reporting`: run summaries and monthly KPI analysis.

## Safety model

Use separate credentials for read-only research and write actions. The default scheduled job must be read-only plus draft generation. Publishing and production deploy are separate approval-gated jobs. Store secrets in GitHub Actions Secrets / environment protection or the hosting provider's secret manager. Never print tokens.

## Example environment variables

```dotenv
MONEYCAL_AUTOMATION_ENABLED=false
MONEYCAL_BASE_URL=https://moneycal.in
GSC_PROPERTY=sc-domain:moneycal.in
GOOGLE_OAUTH_CLIENT_ID=
GOOGLE_OAUTH_CLIENT_SECRET=
GOOGLE_OAUTH_REFRESH_TOKEN=
GA4_PROPERTY_ID=
CONTENT_MODE=draft
MAX_OPPORTUNITIES_PER_RUN=10
MAX_DRAFTS_PER_RUN=3
```

Do not commit `.env`. Add it to `.gitignore`. Prefer short-lived credentials/workload identity where supported.

## Scheduler

GitHub Actions cron uses UTC and can be delayed. A two-hour schedule can be expressed as `17 */2 * * *` (example minute offset only); choose a low-contention minute and verify actual runs. Prevent overlap with workflow concurrency and an application-level lock. A skill file alone is not a daemon or scheduler.

## Example GitHub Actions skeleton

Adapt runtime, package manager, commands, and test scripts only after inspecting the repo.

```yaml
name: MoneyCal growth cycle
on:
  schedule:
    - cron: "17 */2 * * *"
  workflow_dispatch:

concurrency:
  group: moneycal-growth-cycle
  cancel-in-progress: false

jobs:
  research-and-draft:
    if: ${{ vars.MONEYCAL_AUTOMATION_ENABLED == 'true' }}
    runs-on: ubuntu-latest
    permissions:
      contents: read
    timeout-minutes: 20
    steps:
      - uses: actions/checkout@v4
      - name: Set up runtime
        run: echo "Configure the detected runtime here"
      - name: Install dependencies
        run: echo "Use the repo lockfile and frozen install"
      - name: Run tests
        run: echo "Run existing tests"
      - name: Run read-only discovery and draft cycle
        env:
          MONEYCAL_BASE_URL: ${{ vars.MONEYCAL_BASE_URL }}
          GSC_PROPERTY: ${{ vars.GSC_PROPERTY }}
          GOOGLE_OAUTH_CLIENT_ID: ${{ secrets.GOOGLE_OAUTH_CLIENT_ID }}
          GOOGLE_OAUTH_CLIENT_SECRET: ${{ secrets.GOOGLE_OAUTH_CLIENT_SECRET }}
          GOOGLE_OAUTH_REFRESH_TOKEN: ${{ secrets.GOOGLE_OAUTH_REFRESH_TOKEN }}
          CONTENT_MODE: draft
        run: echo "Replace with the verified project command"
```

Pin third-party actions to reviewed commit SHAs in production. This skeleton intentionally does not deploy or publish.

## Data model minimum

`opportunities`: id, topic, intent, primary_keyword, evidence_json, sources_json, score, confidence, risk, target_url, status, created_at, updated_at.

`source_evidence`: id, opportunity_id, url, publisher, title, published_at, retrieved_at, effective_at, fact_supported, excerpt_or_section.

`content_drafts`: id, opportunity_id, slug, title, body, citations_json, author_id, reviewer_id, status, approved_by, approved_at, published_url.

`runs`: id, started_at, finished_at, status, opportunities_found, drafts_created, fixes_proposed, fixes_applied, errors_json.

Keep user financial inputs out of these tables.
