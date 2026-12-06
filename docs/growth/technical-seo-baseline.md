# Technical SEO baseline: 2026-12-06 (repository-derived)

Regenerate with `node growth/audit.mjs`. The latest machine-readable snapshot is in `growth/data/audit-latest.json` (refreshed every cycle).

| Metric | Baseline | Target (90 days) |
|---|---|---|
| App Router routes | 800 (+2 guides) | — |
| Previously-live URLs with no route (`live-urls.json`) | 3,653 / 6,741 (`/hi` 3,039 · `/news/<cat>/<slug>` 366 · `/learn` 100) | 0 unhandled (301 or rebuilt) |
| Canonicals missing trailing slash (`trailingSlash: true`) | 796 in 794 files | 0 |
| Sitemap URLs missing trailing slash | all | 0 |
| Sitemap sections missing (blog, news, schemes, IPO, learn) | 5 | 0 |
| Sitemap lastmod = build time | static + calculators | real dates only |
| Root-layout canonical inherited by pages without their own | yes | no |
| Calculator/tax files with tax years older than FY 2025-26 | 23 | 0 |
| Off-topic Discover items / clickbait titles | 91 / 13 | reviewed and classified |
| Unverified first-person credential claims | 1 | 0 |
| Automated tests for formulas/SEO | 0 (+24 engine/reference tests added) | every core calculator |
| Live HTTP status, CWV, GSC coverage | **not measured** (sandbox had no network access to moneycal.in) | measured weekly |
